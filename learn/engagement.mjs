// Tages- und Antwortserie, Klang-Einstellung und lokale Pilot-Statistik.
// Eigener Speicherschlüssel, damit das Schema von mgn-learn-v1 unverändert bleibt.
export const ENGAGEMENT_KEY = 'mgn-learn-streak-v1';
const MAX_DAYS = 366;

export function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function emptyEngagement() {
  return {
    version: 1,
    current: 0,
    best: 0,
    lastDay: null,
    soundOn: true,
    answerBest: 0,
    attempts: 0,
    correct: 0,
    days: []
  };
}

function count(value) {
  return Number.isSafeInteger(value) && value > 0 ? value : 0;
}

function normalize(raw) {
  const base = emptyEngagement();
  if (!raw || typeof raw !== 'object' || raw.version !== 1) return base;
  const days = Array.isArray(raw.days)
    ? [...new Set(raw.days.filter(day => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day)))].slice(-MAX_DAYS)
    : [];
  return {
    version: 1,
    current: count(raw.current),
    best: count(raw.best),
    lastDay: typeof raw.lastDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastDay) ? raw.lastDay : null,
    soundOn: raw.soundOn !== false,
    answerBest: count(raw.answerBest),
    attempts: count(raw.attempts),
    correct: Math.min(count(raw.correct), count(raw.attempts)),
    days
  };
}

export function readEngagement(storage, key = ENGAGEMENT_KEY) {
  try {
    const raw = storage?.getItem(key);
    if (!raw) return emptyEngagement();
    return normalize(JSON.parse(raw));
  } catch {
    return emptyEngagement();
  }
}

export function writeEngagement(storage, state, key = ENGAGEMENT_KEY) {
  try {
    if (!storage) return false;
    storage.setItem(key, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function shiftDay(day, delta) {
  const date = new Date(day + 'T12:00:00');
  date.setDate(date.getDate() + delta);
  return dateKey(date);
}

// Die Tageserie bleibt auch an einem Tag ohne Übung noch aktiv, solange sie am Vortag erfüllt wurde.
export function dailyStreakFor(state, now = new Date()) {
  const today = dateKey(now);
  if (state.lastDay === today) return state.current;
  if (state.lastDay && shiftDay(today, -1) === state.lastDay) return state.current;
  return 0;
}

export function applyStudyDay(state, now = new Date()) {
  const today = dateKey(now);
  if (state.lastDay === today) return state;
  const continued = Boolean(state.lastDay) && shiftDay(state.lastDay, 1) === today;
  const current = continued ? state.current + 1 : 1;
  const days = [...new Set([...(state.days ?? []), today])].slice(-MAX_DAYS);
  return { ...state, current, best: Math.max(state.best, current), lastDay: today, days };
}

export function applyAnswer(state, { correct, now = new Date() }) {
  const next = applyStudyDay(state, now);
  return {
    ...next,
    attempts: next.attempts + 1,
    correct: next.correct + (correct ? 1 : 0)
  };
}

export function accuracy(state) {
  return state.attempts ? state.correct / state.attempts : null;
}

export function createEngagement({ storage, now = () => new Date(), key = ENGAGEMENT_KEY } = {}) {
  let state = readEngagement(storage, key);
  let answerStreak = 0;
  let lastAnswerDay = null;

  return {
    get state() { return state; },
    get answerStreak() { return answerStreak; },
    dailyStreak() { return dailyStreakFor(state, now()); },
    soundOn() { return state.soundOn !== false; },
    setSound(on) {
      state = { ...state, soundOn: Boolean(on) };
      writeEngagement(storage, state, key);
    },
    record({ correct }) {
      const when = now();
      const today = dateKey(when);
      if (lastAnswerDay !== today) {
        answerStreak = 0;
        lastAnswerDay = today;
      }
      answerStreak = correct ? answerStreak + 1 : 0;
      state = applyAnswer(state, { correct, now: when });
      state.answerBest = Math.max(state.answerBest, answerStreak);
      const milestone = Boolean(correct && answerStreak > 0 && (answerStreak % 5 === 0 || state.current % 7 === 0));
      writeEngagement(storage, state, key);
      return { answerStreak, dailyStreak: state.current, milestone, state };
    },
    stats() {
      return {
        daysStudied: (state.days ?? []).length,
        current: dailyStreakFor(state, now()),
        best: state.best,
        attempts: state.attempts,
        correct: state.correct,
        accuracy: accuracy(state),
        answerBest: state.answerBest
      };
    }
  };
}
