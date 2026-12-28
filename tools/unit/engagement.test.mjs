import test from 'node:test';
import assert from 'node:assert/strict';
import { createEngagement, readEngagement, writeEngagement, emptyEngagement, applyStudyDay, dailyStreakFor, shiftDay, dateKey } from '../../learn/engagement.mjs';

function memoryStorage() {
  const map = new Map();
  return { getItem: k => map.has(k) ? map.get(k) : null, setItem: (k, v) => map.set(k, String(v)), removeItem: k => map.delete(k) };
}

test('daily streak grows on consecutive days and resets after a gap', () => {
  let state = emptyEngagement();
  state = applyStudyDay(state, new Date(2026, 11, 30, 10));
  assert.equal(state.current, 1);
  state = applyStudyDay(state, new Date(2026, 11, 31, 10));
  assert.equal(state.current, 2);
  state = applyStudyDay(state, new Date(2027, 0, 1, 9));
  assert.equal(state.current, 3);
  assert.equal(state.best, 3);
  // Same day does not double count
  assert.equal(applyStudyDay(state, new Date(2027, 0, 1, 20)).current, 3);
  // Missed day resets
  const missed = applyStudyDay(state, new Date(2027, 0, 3, 8));
  assert.equal(missed.current, 1);
  assert.equal(missed.best, 3);
});

test('dailyStreakFor stays alive on the following day and expires afterwards', () => {
  let state = applyStudyDay(emptyEngagement(), new Date(2026, 11, 28, 12));
  assert.equal(dailyStreakFor(state, new Date(2026, 11, 28, 23)), 1);
  assert.equal(dailyStreakFor(state, new Date(2026, 11, 29, 8)), 1);
  assert.equal(dailyStreakFor(state, new Date(2026, 11, 30, 8)), 0);
});

test('shiftDay handles month and year boundaries', () => {
  assert.equal(shiftDay('2026-12-31', 1), '2027-01-01');
  assert.equal(shiftDay('2027-01-01', -1), '2026-12-31');
  assert.equal(dateKey(new Date(2026, 0, 5)), '2026-01-05');
});

test('engagement session tracks answer streak, accuracy, milestone and sound toggle', () => {
  const storage = memoryStorage();
  let now = new Date(2026, 11, 28, 9);
  const session = createEngagement({ storage, now: () => now });
  for (let i = 0; i < 5; i++) {
    const result = session.record({ correct: i !== 3 });
    if (i === 3) assert.equal(result.answerStreak, 0);
    if (i === 4) { assert.equal(result.answerStreak, 1); }
  }
  const stats = session.stats();
  assert.equal(stats.attempts, 5);
  assert.equal(stats.correct, 4);
  assert.ok(Math.abs(stats.accuracy - 0.8) < 1e-12);
  assert.equal(stats.current, 1);
  assert.equal(stats.daysStudied, 1);
  session.setSound(false);
  assert.equal(session.soundOn(), false);
  assert.equal(readEngagement(storage).soundOn, false);
  // milestone at fifth consecutive correct answer
  const s2 = createEngagement({ storage: memoryStorage(), now: () => now });
  let last;
  for (let i = 0; i < 5; i++) last = s2.record({ correct: true });
  assert.equal(last.answerStreak, 5);
  assert.equal(last.milestone, true);
});

test('blocked or corrupt storage falls back to in-memory state', () => {
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  const session = createEngagement({ storage: blocked, now: () => new Date(2026, 11, 28, 9) });
  const result = session.record({ correct: true });
  assert.equal(result.answerStreak, 1);
  assert.equal(result.dailyStreak, 1);
  const corrupt = memoryStorage();
  corrupt.setItem('mgn-learn-streak-v1', '{bad json');
  assert.deepEqual(readEngagement(corrupt), emptyEngagement());
  writeEngagement(corrupt, emptyEngagement());
  assert.equal(JSON.parse(corrupt.getItem('mgn-learn-streak-v1')).version, 1);
});
