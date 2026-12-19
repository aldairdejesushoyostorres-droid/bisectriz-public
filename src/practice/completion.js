// Local calendar date remains the display label. The instant orders attempts
// within a day, and the ID distinguishes separate runs with identical results.
import { dayKey } from './review';

export function completion(now) {
  const attemptId = globalThis.crypto?.randomUUID?.() ?? now.getTime() + '-' + Math.random().toString(36).slice(2);
  return { date: dayKey(now), completedAt: now.getTime(), attemptId };
}

export function completionFields({ completedAt, attemptId }) {
  const fields = {};
  if (Number.isSafeInteger(completedAt) && completedAt > 0 && completedAt <= 1e15) fields.completedAt = completedAt;
  if (typeof attemptId === 'string' && /^[a-zA-Z0-9-]{1,64}$/.test(attemptId)) fields.attemptId = attemptId;
  return fields;
}
