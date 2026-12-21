export const STORAGE_KEY = 'mgn-learn-v1';
export const LEARNING_FORMATS = {
  mixed: 'Gemischt',
  card: 'Karteikarten',
  quiz: 'Quiz',
  proof: 'Beweise'
};
export const RATINGS = {
  repeat: 'Wiederholen',
  assisted: 'Mit Hilfe',
  independent: 'Selbstständig'
};

const isObject = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));

export function readProgress(storage, items, storageKey = STORAGE_KEY) {
  const progress = { version: 1, records: {}, drafts: {}, lastId: null, lastByArea: {}, lastArea: null, format: 'mixed' };
  const raw = storage.getItem(storageKey);
  if (!raw) return progress;
  const stored = JSON.parse(raw);
  if (stored?.version !== 1 || !isObject(stored.records) || !isObject(stored.drafts)) {
    throw new Error('Unbekannter Lernstand');
  }

  // Keep records for entries that are temporarily absent from the question bank.
  progress.records = Object.fromEntries(Object.entries(stored.records).filter(([, record]) =>
    Object.hasOwn(RATINGS, record?.rating) && Number.isFinite(record.completedAt) && /^\d{4}-\d{2}-\d{2}$/.test(record.due)));
  progress.drafts = Object.fromEntries(Object.entries(stored.drafts).filter(([, draft]) => isObject(draft)));
  for (const item of items) {
    const draft = progress.drafts[item.id];
    if (isObject(draft)) {
      const hints = Number.isInteger(draft.hints) ? draft.hints : 0;
      progress.drafts[item.id] = {
        hints: Math.min(item.hints?.length ?? 0, Math.max(hints, 0)),
        source: draft.source === true,
        reveal: draft.reveal === 'compare' || draft.reveal === 'direct' ? draft.reveal : null
      };
      if (item.type === 'quiz') {
        if (Number.isInteger(draft.choice) && item.options?.[draft.choice]) progress.drafts[item.id].choice = draft.choice;
        progress.drafts[item.id].guessed = draft.guessed === true;
      }
    }
  }

  if (items.some(item => item.id === stored.lastId && !item.reserved)) progress.lastId = stored.lastId;
  if (isObject(stored.lastByArea)) {
    for (const [area, id] of Object.entries(stored.lastByArea)) {
      if (/^\d+(?:\.\d+)*$/.test(area) && items.some(item => item.id === id && !item.reserved &&
          (item.voSection === area || item.voSection?.startsWith(area + '.')))) {
        progress.lastByArea[area] = id;
      }
    }
  }
  if (typeof stored.lastArea === 'string') progress.lastArea = stored.lastArea;
  if (typeof stored.format === 'string' && Object.hasOwn(LEARNING_FORMATS, stored.format)) progress.format = stored.format;
  return progress;
}

export function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function independentStreak(record) {
  if (record?.rating !== 'independent') return 0;
  return Number.isSafeInteger(record.independentStreak) && record.independentStreak > 0
    ? record.independentStreak
    : 1;
}

export function masteryLevel(record) {
  if (!record) return 'open';
  if (record.rating === 'repeat') return 'practice';
  return independentStreak(record) >= 2 ? 'secure' : 'building';
}

const ratingRank = { repeat: 0, assisted: 1, independent: 2 };

export function recordAttempt(rating, now = new Date(), previous) {
  // On the same calendar day the first attempt counts. A later retry, usually after seeing the
  // solution, is a short-term correction: it may lower the rating but neither raises the level
  // nor postpones the next-day check.
  if (previous && Number.isFinite(previous.completedAt) &&
      dateKey(new Date(previous.completedAt)) === dateKey(now) &&
      ratingRank[rating] >= ratingRank[previous.rating]) {
    return previous;
  }
  const due = new Date(now);
  due.setDate(due.getDate() + (rating === 'independent' ? 3 : 1));
  return {
    rating,
    completedAt: now.getTime(),
    due: dateKey(due),
    independentStreak: rating === 'independent' ? independentStreak(previous) + 1 : 0
  };
}

export function dueItems(items, progress, today = new Date()) {
  const date = dateKey(today);
  return items.filter(item => progress.records[item.id]?.due <= date)
    .sort((a, b) => progress.records[a.id].due.localeCompare(progress.records[b.id].due));
}

export function nextItem(items, progress, area) {
  const open = items.filter(item => !item.reserved && (!progress.records[item.id] || progress.drafts[item.id]));
  return open.find(item => item.id === progress.lastByArea?.[area]) ??
    open.find(item => item.id === progress.lastId) ?? open[0];
}

export function itemsForFormat(items, format) {
  return format === 'mixed' ? items : items.filter(item => item.type === format);
}

export function allowedRatings(draft) {
  if (draft.reveal === 'direct') return ['repeat'];
  if (draft.reveal !== 'compare') return [];
  return draft.source || draft.hints > 0 ? ['assisted', 'repeat'] : ['independent', 'assisted', 'repeat'];
}
