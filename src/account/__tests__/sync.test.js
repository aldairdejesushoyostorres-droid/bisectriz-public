import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SAT_SKILLS } from '../../data/satSkills';
import { recordAttempt, emptyProgress } from '../../practice/progress';
import { loadProgress, saveProgress } from '../../practice/storage';
import { saveDiagnostic } from '../../practice/diagnostic';
import { saveExam } from '../../practice/olimpiadaExam';
import { loadMocks, saveMock } from '../../practice/mock';
import { isEmptyDoc, localDoc, mergeDocs, sameDoc } from '../cloudDoc';
import { OFFLINE_RETRY_MS, SYNC_DELAY_MS, createSync } from '../sync';

const NOW = new Date('2026-11-07T12:00:00');
const answered = (id, correct = true, base = emptyProgress()) => recordAttempt(base, { questionId: id, correct, now: NOW });
const MOCK = { score: 600, route: 'harder', right1: 15, right2: 12 };

// The cloud as the app sees it: rows per module, and every write recorded.
function fakeCloud(rows = {}) {
  const versions = new Map(Object.keys(rows).map((module) => [module, 1]));
  const cloud = {
    rows,
    pushes: [],
    pull: vi.fn(async (_user, modules) => modules.filter((m) => cloud.rows[m]).map((module) => ({
      module, data: cloud.rows[module], updated_at: versions.get(module),
    }))),
    push: vi.fn(async (_user, module, data, expectedVersion) => {
      if ((versions.get(module) ?? null) !== expectedVersion) return false;
      versions.set(module, (expectedVersion ?? 0) + 1);
      cloud.pushes.push(module);
      cloud.rows[module] = JSON.parse(JSON.stringify(data));
      return true;
    }),
  };
  return cloud;
}

const startSync = (cloud, onState) => {
  const sync = createSync({ api: cloud, userId: 'u1', onState });
  return { sync, ready: sync.start() };
};

let running;

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers({ now: NOW });
  running = [];
});

afterEach(() => {
  running.forEach((s) => s.stop());
  vi.useRealTimers();
});

const go = async (cloud, onState) => {
  const { sync, ready } = startSync(cloud, onState);
  running.push(sync);
  await ready;
  return sync;
};

describe('joining the device and the cloud', () => {
  it.each([false, true])('keeps both devices’ answers after competing writes (existing row: %s)', async (existing) => {
    const cloud = fakeCloud(existing ? { sat: answered('previous') } : {});
    sessionStorage.clear();
    const devices = [localStorage, sessionStorage];
    saveProgress('sat', answered('laptop'), devices[0]);
    saveProgress('sat', answered('phone'), devices[1]);
    const states = [[], []];
    const connect = (storage, i) => {
      const sync = createSync({ api: cloud, userId: 'u1', storage, onState: ({ status }) => states[i].push(status) });
      running.push(sync);
      return sync;
    };
    const sessions = devices.map(connect);
    // Both pulls take their snapshots before either conditional write finishes.
    await Promise.all(sessions.map((sync) => sync.start()));
    expect(cloud.pushes).toEqual(['sat']);
    expect(states[1]).not.toContain('saved');
    expect(loadProgress('sat', devices[1]).answers.phone).toBeDefined();

    await vi.advanceTimersByTimeAsync(SYNC_DELAY_MS);
    expect(states[1].at(-1)).toBe('saved');
    const expected = existing ? ['laptop', 'phone', 'previous'] : ['laptop', 'phone'];
    expect(Object.keys(cloud.rows.sat.answers).sort()).toEqual(expected);
    sessions.forEach((sync) => sync.stop());
    for (const [i, storage] of devices.entries()) {
      await connect(storage, i).start();
      expect(Object.keys(loadProgress('sat', storage).answers).sort()).toEqual(expected);
      expect(loadProgress('sat', storage).answers.phone.tries).toBe(1);
    }
  });

  it('converges same-day diagnostics and separate identical exam results across two devices', async () => {
    const cloud = fakeCloud();
    sessionStorage.clear();
    for (const [i, storage] of [localStorage, sessionStorage].entries()) {
      const now = new Date(NOW.getTime() + 1000 * i);
      saveDiagnostic({ circles: Boolean(i) }, { now, storage });
      saveMock(MOCK, { now, storage });
      saveExam({ grade: 'p5', right: 0, wrong: 0, blank: 30, max: 150, score: 30, extra: true }, { now, storage });
    }
    for (const storage of [sessionStorage, localStorage, sessionStorage]) {
      const sync = createSync({ api: cloud, userId: 'u1', storage });
      await sync.start();
      sync.stop();
    }
    for (const path of ['sat', 'olympiad']) {
      expect(localDoc(path, localStorage)).toEqual(localDoc(path, sessionStorage));
      expect(localDoc(path, localStorage)).toEqual(cloud.rows[path]);
    }
    expect(cloud.rows.sat.diagnostic.skills.circles).toBe(true);
    for (const runs of [cloud.rows.sat.mocks, cloud.rows.olympiad.exams]) {
      expect(runs).toHaveLength(2);
      expect(runs[0].attemptId).not.toEqual(runs[1].attemptId);
      expect(runs[0].completedAt).toBeGreaterThan(runs[1].completedAt);
    }
    expect(cloud.rows.olympiad.exams[0].extra).toBe(true);
  });

  it('sends what the device has to an empty account', async () => {
    saveProgress('sat', answered('q1'));
    const cloud = fakeCloud();
    await go(cloud);
    expect(cloud.rows.sat.answers.q1.best).toBe(1);
  });

  it('brings what the cloud has, and loses neither side', async () => {
    saveProgress('sat', answered('local'));
    const cloud = fakeCloud({ sat: answered('remote') });
    await go(cloud);
    expect(Object.keys(loadProgress('sat').answers).sort()).toEqual(['local', 'remote']);
    expect(Object.keys(cloud.rows.sat.answers).sort()).toEqual(['local', 'remote']);
  });

  it('brings mocks and results too, without repeating one', async () => {
    saveMock(MOCK, { now: NOW });
    const cloud = fakeCloud({ sat: { ...emptyProgress(), mocks: [{ ...MOCK, date: '2026-11-07' }, { ...MOCK, score: 500, date: '2026-11-01' }] } });
    await go(cloud);
    expect(loadMocks().map((r) => r.score)).toEqual([600, 500]);
  });

  it('creates no rows for paths never practiced', async () => {
    const cloud = fakeCloud();
    await go(cloud);
    expect(cloud.push).not.toHaveBeenCalled();
  });

  it('writes nothing when both copies already match', async () => {
    saveProgress('sat', answered('q1'));
    const cloud = fakeCloud();
    await go(cloud);
    cloud.push.mockClear();
    const second = createSync({ api: cloud, userId: 'u1' });
    running.push(second);
    await second.start();
    expect(cloud.push).not.toHaveBeenCalled();
  });

  it.each([
    { v: 2, answers: {}, shiny: true },
    { ...emptyProgress(), diagnostic: { v: 2, shiny: true } },
  ])('keeps unsent work pending for a newer cloud format %#', async (newer) => {
    saveProgress('sat', answered('q1'));
    const cloud = fakeCloud({ sat: newer });
    const states = [];
    const sync = await go(cloud, ({ status }) => states.push(status));
    expect(await sync.flush()).toBe(false);
    expect(cloud.pushes).toEqual([]);
    saveProgress('olympiad', answered('q2'));
    await vi.advanceTimersByTimeAsync(SYNC_DELAY_MS);
    expect(cloud.pushes).toEqual(['olympiad']);
    expect(states).not.toContain('saved');
    expect(states.at(-1)).toBe('updateRequired');
    expect(cloud.rows.sat).toEqual(newer);
    expect(loadProgress('sat').answers.q1).toBeTruthy();
    cloud.rows.sat = emptyProgress();
    expect(await sync.flush()).toBe(true);
    expect(cloud.rows.sat.answers.q1.best).toBe(1);
    expect(states.at(-1)).toBe('saved');
  });
});

describe('following changes', () => {
  it('waits, then sends a burst of saves as one write', async () => {
    const cloud = fakeCloud();
    await go(cloud);
    saveProgress('sat', answered('q1'));
    await vi.advanceTimersByTimeAsync(1000);
    saveProgress('sat', answered('q2', true, loadProgress('sat')));
    expect(cloud.push).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(SYNC_DELAY_MS);
    expect(cloud.push).toHaveBeenCalledTimes(1);
    expect(Object.keys(cloud.rows.sat.answers)).toEqual(['q1', 'q2']);
  });

  it('merged data does not set off another pass', async () => {
    const cloud = fakeCloud({ sat: answered('remote') });
    await go(cloud);
    cloud.pull.mockClear();
    await vi.advanceTimersByTimeAsync(SYNC_DELAY_MS * 3);
    expect(cloud.pull).not.toHaveBeenCalled();
  });

  it('keeps an answer saved while the cloud was answering', async () => {
    const cloud = fakeCloud({ sat: answered('remote') });
    const pull = cloud.pull.getMockImplementation();
    cloud.pull.mockImplementationOnce(async (...args) => {
      saveProgress('sat', answered('meanwhile'));
      return pull(...args);
    });
    await go(cloud);
    await vi.advanceTimersByTimeAsync(SYNC_DELAY_MS);
    expect(Object.keys(loadProgress('sat').answers).sort()).toEqual(['meanwhile', 'remote']);
    expect(Object.keys(cloud.rows.sat.answers).sort()).toEqual(['meanwhile', 'remote']);
  });

  it('stops listening after stop()', async () => {
    const cloud = fakeCloud();
    const sync = await go(cloud);
    sync.stop();
    saveProgress('sat', answered('q1'));
    await vi.advanceTimersByTimeAsync(SYNC_DELAY_MS * 2);
    expect(cloud.push).not.toHaveBeenCalled();
  });
});

describe('when it fails', () => {
  it('keeps sign-out pending during a conflict and includes newly answered questions on retry', async () => {
    const cloud = fakeCloud();
    const states = [];
    const sync = await go(cloud, ({ status }) => states.push(status));
    saveProgress('sat', answered('one'));
    cloud.push.mockResolvedValueOnce(false);
    expect(await sync.flush()).toBe(false);
    expect(states.at(-1)).toBe('syncing');
    saveProgress('sat', answered('two', true, loadProgress('sat')));
    expect(await sync.flush()).toBe(true);
    expect(Object.keys(cloud.rows.sat.answers).sort()).toEqual(['one', 'two']);
    expect(states.at(-1)).toBe('saved');
  });

  it('retries after the database refuses a write too soon', async () => {
    saveProgress('sat', answered('q1'));
    const cloud = fakeCloud();
    const push = cloud.push.getMockImplementation();
    cloud.push.mockImplementationOnce(async () => {
      throw Object.assign(new Error('too_many_writes'), { code: '54000' });
    });
    await go(cloud);
    expect(cloud.rows.sat).toBeUndefined();
    cloud.push.mockImplementation(push);
    await vi.advanceTimersByTimeAsync(SYNC_DELAY_MS);
    expect(cloud.rows.sat.answers.q1).toBeTruthy();
  });

  it('says it is offline, keeps the work and retries', async () => {
    saveProgress('sat', answered('q1'));
    const states = [];
    const cloud = fakeCloud();
    const pull = cloud.pull.getMockImplementation();
    cloud.pull.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await go(cloud, (s) => states.push(s.status));
    expect(states.at(-1)).toBe('offline');
    cloud.pull.mockImplementation(pull);
    await vi.advanceTimersByTimeAsync(OFFLINE_RETRY_MS);
    expect(states.at(-1)).toBe('saved');
    expect(cloud.rows.sat.answers.q1).toBeTruthy();
  });

  it('flush says when the cloud could not be reached', async () => {
    const cloud = fakeCloud();
    const sync = await go(cloud);
    saveProgress('sat', answered('q1'));
    cloud.pull.mockRejectedValue(new TypeError('Failed to fetch'));
    expect(await sync.flush()).toBe(false);
    expect(loadProgress('sat').answers.q1).toBeTruthy();
  });

  it('flush sends pending work at once', async () => {
    const cloud = fakeCloud();
    const sync = await go(cloud);
    saveProgress('sat', answered('q1'));
    expect(await sync.flush()).toBe(true);
    expect(cloud.rows.sat.answers.q1).toBeTruthy();
  });
});

describe('cloud documents', () => {
  it('compare by content, not by key order', () => {
    expect(sameDoc({ a: 1, b: { c: 2, d: 3 } }, { b: { d: 3, c: 2 }, a: 1 })).toBe(true);
    expect(sameDoc({ a: 1 }, { a: 2 })).toBe(false);
    expect(sameDoc({ a: 1 }, null)).toBe(false);
  });

  it('know when there is nothing to save', () => {
    expect(isEmptyDoc(localDoc('sat'))).toBe(true);
    saveMock(MOCK, { now: NOW });
    expect(isEmptyDoc(localDoc('sat'))).toBe(false);
  });

  it('drop whatever is not valid in the cloud copy', () => {
    const merged = mergeDocs('olympiad', emptyProgress(), { ...emptyProgress(), exams: [{ nonsense: true }], evil: 1 });
    expect(merged.exams).toEqual([]);
    expect(merged.evil).toBeUndefined();
  });

  it('breaks same-day ties consistently even for old records and the ten-result cutoff', () => {
    const date = '2026-11-07';
    const side = (right) => ({
      ...emptyProgress(), diagnostic: { v: 1, date, skills: { circles: right } },
      mocks: Array.from({ length: 8 }, (_, i) => ({ ...MOCK, date, score: 200 + 10 * i + (right ? 100 : 0) })),
    });
    const a = side(true);
    const b = side(false);
    const merged = mergeDocs('sat', a, b);
    expect(merged.mocks).toHaveLength(10);
    expect(merged).toEqual(mergeDocs('sat', b, a));
    expect(merged).toEqual(mergeDocs('sat', merged, b));
  });

  it('keep the newer diagnostic', () => {
    const skills = { [SAT_SKILLS[0].id]: true };
    const older = { v: 1, date: '2026-10-01', skills };
    const newer = { v: 1, date: '2026-11-01', skills };
    expect(mergeDocs('sat', { ...emptyProgress(), diagnostic: older }, { ...emptyProgress(), diagnostic: newer }).diagnostic.date).toBe('2026-11-01');
  });
});
