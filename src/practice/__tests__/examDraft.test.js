import { afterEach, expect, it, vi } from 'vitest';
import { clearLocalProgress } from '../../account/device';
import { loadDraft, retainDraftOwner, saveDraft } from '../examDraft';

const bank = [{ id: 'q', choiceOrder: 'dcba' }];
const save = (owner = 'a') => saveDraft({ owner, scope: 'sat', phase: 'module1', extra: false, first: bank },
  { index: 0, deadline: Date.now() + 60000, given: { q: 'a' }, flagged: ['q'] });
const read = (owner = 'a', rows = bank) => loadDraft('sat', owner, rows, 1, 35);

afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
});

it('isolates owners and removes drafts when the device is cleared or claimed', () => {
  save();
  retainDraftOwner('a');
  expect(read().active.given).toEqual({ q: 'a' });
  expect(read('b')).toBeNull();
  expect(read()).toBeNull();
  save(null);
  retainDraftOwner('b');
  expect(read(null)).toBeNull();
  save();
  clearLocalProgress();
  expect(read()).toBeNull();
});

it('discards corrupt, stale or reordered snapshots and handles blocked storage', () => {
  save();
  expect(read('a', [{ id: 'q', choiceOrder: 'abcd' }])).toBeNull();
  save();
  expect(read('a', [])).toBeNull();
  sessionStorage.setItem('timed-draft:sat', '{');
  expect(read()).toBeNull();
  save();
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('full'); });
  expect(save()).toBe(false);
  expect(read()).toBeNull();
});
