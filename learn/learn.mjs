import { createExamMode } from './exam-mode.mjs?v=probe-2';
import { STORAGE_KEY, LEARNING_FORMATS, RATINGS, readProgress, recordAttempt, masteryLevel, dueItems, nextItem, itemsForFormat, allowedRatings } from './study-state.mjs?v=lernstand-2';
import { createEngagement } from './engagement.mjs?v=streak-1';
import { createSoundPlayer } from './sound.mjs?v=streak-1';

const $ = id => document.getElementById(id);
const { curriculum: curriculumFile = 'vo-kapitel.json', sourcePath = '/analysis-1/',
  storageKey = STORAGE_KEY } = document.documentElement.dataset;
const pageTitle = document.title;
const examLabel = $('learn-nav').querySelector('[data-mode="exam"]').textContent;
const typeNames = { card: 'Karte', quiz: 'Quiz', proof: 'Beweis' };
const masteryLabels = { open: 'Offen', practice: 'Üben', building: 'Im Aufbau', secure: 'Sicher' };
const masteryCountLabels = { practice: 'zum Üben', building: 'im Aufbau', secure: 'sicher' };
const panel = $('study-panel');
const catalog = $('chapter-list');
const status = $('study-status');
const themeButton = document.querySelector('.theme-btn');
const navigation = new Map();
const practiceAttempts = new Map();
const pendingProgress = [];
let curriculum;
let areaByNumber;
let areaByRoute;
let allItems;
let itemById;
let progress;
let storage;
let active;
let round;
let selectedArea;
let mode = 'learn';
let examMode;
let mockExams;
let examQuestionIds;
let engagement;
let sound;
let engagementStatus;
const chapterBars = new Map();

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}

function button(label, onClick, className = 'button') {
  const element = node('button', className, label);
  element.type = 'button';
  element.addEventListener('click', onClick);
  return element;
}

function displayNumber(number) {
  return areaByNumber.get(number)?.displayNumber ?? number;
}

function areaRoute(area) {
  // The original numbers remain the keys used by saved progress and older links.
  return area.displayNumber ? 'kapitel-' + area.displayNumber : area.number;
}

function areaHref(number = selectedArea, item) {
  const route = areaRoute(areaByNumber.get(number));
  return '#lernen/' + route + (item ? '/' + encodeURIComponent(item.id) : '');
}

function handleCurrentLink(event) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (event.currentTarget.hash !== location.hash) return;
  event.preventDefault();
  renderLocation();
}

function navLink(label, href, className) {
  const link = node('a', className, label);
  link.href = href;
  link.addEventListener('click', handleCurrentLink);
  return link;
}

function sourceLink(item, onOpen) {
  const link = node('a', '', item.sourceLabel ?? 'Mitschrift öffnen');
  const path = item.sourcePath ?? areaByNumber?.get(item.voSection)?.sourcePath ?? curriculum?.sourcePath ?? sourcePath;
  link.href = item.source ? path + '#' + encodeURIComponent(item.source) : path;
  link.target = '_blank';
  link.rel = 'noopener';
  if (onOpen) {
    link.addEventListener('click', onOpen);
    link.addEventListener('auxclick', event => { if (event.button === 1) onOpen(); });
  }
  return link;
}

function comparisonHeading(item) {
  if (!item.bank) return 'Lösung';
  return item.voCheck ? 'Fachlicher Vergleich' : 'Vergleich aus der VO';
}

function focusElement(element) {
  if (element.tabIndex < 0) element.tabIndex = -1;
  element.focus({ preventScroll: true });
  if (element.getBoundingClientRect().top < 0 || element.getBoundingClientRect().bottom > innerHeight) {
    element.scrollIntoView({ block: 'center' });
  }
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  const heading = panel.querySelector('h2');
  focusElement(heading ?? $('main'));
});

function syncTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', 'Dunkles Design');
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.title = dark ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln';
}

themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('mgn-theme', theme); } catch {}
  syncTheme();
});
syncTheme();

function setupEngagement() {
  const intro = $('intro');
  const toolbar = intro?.querySelector('.learn-toolbar');
  if (!toolbar) return;
  const bar = node('div', 'engagement-bar');
  bar.id = 'learn-engagement';
  bar.setAttribute('aria-label', 'Serie, Klang und Pilot-Statistik');
  toolbar.after(bar);
  engagementStatus = node('p', 'sr-only');
  engagementStatus.setAttribute('role', 'status');
  document.body.append(engagementStatus);
  renderEngagement();
}

function renderEngagement() {
  const bar = $('learn-engagement');
  if (!bar || !engagement) return;
  const stats = engagement.stats();
  const chip = node('span', 'streak-chip');
  chip.append(node('span', '', `Tageserie: ${stats.current} ${stats.current === 1 ? 'Tag' : 'Tage'}`),
    node('span', 'streak-sep', '·'),
    node('span', '', `Antworten in Folge: ${engagement.answerStreak}`));
  const soundToggle = button(engagement.soundOn() ? 'Klang: an' : 'Klang: aus', () => {
    engagement.setSound(!engagement.soundOn());
    renderEngagement();
  }, 'text-button sound-toggle');
  soundToggle.setAttribute('aria-pressed', String(engagement.soundOn()));
  const details = node('details', 'pilot-stats');
  details.append(node('summary', '', 'Pilot-Statistik'));
  const list = node('dl', 'stats-grid');
  const accuracy = stats.accuracy === null ? '–' : Math.round(stats.accuracy * 100) + ' %';
  for (const [label, value] of [
    ['Gelernte Tage', String(stats.daysStudied)],
    ['Versuche', String(stats.attempts)],
    ['Trefferquote', accuracy],
    ['Beste Tageserie', String(stats.best)],
    ['Beste Antwortserie', String(stats.answerBest)]
  ]) {
    list.append(node('dt', '', label), node('dd', '', value));
  }
  details.append(list);
  bar.replaceChildren(chip, soundToggle, details);
}

function recordTurn(correct) {
  if (!engagement) return null;
  const info = engagement.record({ correct });
  sound?.play(info.milestone ? 'milestone' : correct ? 'correct' : 'incorrect');
  renderEngagement();
  if (engagementStatus) {
    engagementStatus.textContent = info.milestone
      ? `Meilenstein: ${info.answerStreak} richtige Antworten in Folge.`
      : correct ? 'Richtig.' : 'Noch nicht richtig.';
  }
  return info;
}

function restoreProgress() {
  const empty = () => readProgress({ getItem: () => null }, allItems, storageKey);
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
    progress = empty();
    showStorageNotice('Der Browser erlaubt hier keinen Speicher. Dein Fortschritt bleibt nur bis zum Verlassen der Seite erhalten.');
    return;
  }
  try {
    progress = readProgress(storage, allItems, storageKey);
  } catch {
    progress = empty();
    try {
      // Keep the unreadable value for recovery and continue with a fresh, saved state.
      storage.setItem(storageKey + '-defekt', storage.getItem(storageKey));
      storage.removeItem(storageKey);
      showStorageNotice('Der gespeicherte Lernstand war nicht lesbar. Du beginnst mit einem leeren Lernstand, neue Versuche werden wieder gespeichert.');
    } catch {
      storage = null;
      showStorageNotice('Der gespeicherte Lernstand konnte nicht geladen werden. Dein Fortschritt bleibt nur bis zum Verlassen der Seite erhalten.');
    }
  }
}

let saveFailed = false;

function showStorageNotice(text) {
  $('storage-status').textContent = text;
  $('storage-status').hidden = false;
}

function recordVersion(record) {
  return record ? `${record.completedAt}/${record.rating}/${record.due}/${record.independentStreak}` : null;
}

function applyProgressChange(target, { record, draft, resume, ...preferences }) {
  const attempt = record ?? draft;
  if (attempt && attempt.version !== recordVersion(target.records[attempt.id])) return false;
  Object.assign(target, preferences);
  if (record) {
    target.records[record.id] = recordAttempt(record.rating, record.now, target.records[record.id]);
    delete target.drafts[record.id];
  }
  if (draft) target.drafts[draft.id] = mergeDraft(target.drafts[draft.id], draft.value);
  if (resume) target.lastByArea[resume.area] = resume.id;
  return true;
}

// Help used for the same unfinished attempt in another tab still counts: hints, source and an
// opened solution are only ever added until the attempt is rated.
function mergeDraft(saved, draft) {
  if (!saved) return draft;
  const reveal = [saved.reveal, draft.reveal].includes('direct') ? 'direct' : draft.reveal ?? saved.reveal ?? null;
  return { ...draft, hints: Math.max(saved.hints ?? 0, draft.hints ?? 0), source: Boolean(saved.source || draft.source), reveal };
}

function readSharedProgress() {
  const saved = readProgress(storage, allItems, storageKey);
  for (const change of pendingProgress) applyProgressChange(saved, change);
  return saved;
}

function useSharedProgress(saved) {
  progress.records = saved.records;
  progress.drafts = saved.drafts;
  progress.lastByArea = saved.lastByArea;
}

function refreshSharedProgress() {
  if (storage) {
    try { useSharedProgress(readSharedProgress()); } catch {}
  }
}

function saveProgress(changes) {
  let accepted = applyProgressChange(progress, changes);
  if (!storage) return accepted;
  try {
    const saved = readSharedProgress();
    accepted = applyProgressChange(saved, changes);
    useSharedProgress(saved);
    storage.setItem(storageKey, JSON.stringify(saved));
    pendingProgress.length = 0;
    if (saveFailed) $('storage-status').hidden = true;
    saveFailed = false;
  } catch {
    if (accepted) pendingProgress.push(changes);
    saveFailed = true;
    showStorageNotice('Dein Fortschritt bleibt für diese Sitzung verfügbar. Der Browser speichert ihn nicht über das Verlassen der Seite hinaus.');
  }
  return accepted;
}

function inArea(item, number) {
  return item.voSection === number || item.voSection?.startsWith(number + '.');
}

function itemsInArea(number = selectedArea) {
  return allItems.filter(item => !item.reserved && inArea(item, number))
    .sort((a, b) => a.voSection.localeCompare(b.voSection, 'de', { numeric: true }));
}

function partForArea(area) {
  const chapter = Number(area.split('.')[0]);
  return curriculum.parts.findLast(part => chapter >= part.fromChapter);
}

function partForItem(item) {
  if (item.voSection) return partForArea(item.voSection);
  return curriculum.parts.find(part => part.id === item.coursePart);
}

function buildCatalog() {
  const picker = $('chapter-select');
  for (const [index, part] of curriculum.parts.entries()) {
    const list = node('ul', 'chapter-list');
    const nextPart = curriculum.parts[index + 1];
    const range = part.rangeLabel ?? (nextPart
      ? `Kapitel ${part.fromChapter}–${nextPart.fromChapter - 1}`
      : `ab Kapitel ${part.fromChapter}`);
    const band = node('div', 'chapter-band');
    band.append(node('h3', 'chapter-band-title', part.title), node('p', 'chapter-band-range', range));
    const options = node('optgroup');
    options.label = part.title;
    for (const chapter of curriculum.chapters.filter(entry => partForArea(entry.number)?.id === part.id)) {
      const row = node('li', 'chapter-row');
      const control = navLink('', areaHref(chapter.number), 'chapter-button');
      control.append(node('span', 'number-label', displayNumber(chapter.number)), node('span', '', chapter.title));
      const slot = node('span', 'chapter-progress');
      control.append(slot);
      chapterBars.set(chapter.number, slot);
      navigation.set(chapter.number, control);
      row.append(control);
      list.append(row);
      const option = node('option', '', `${displayNumber(chapter.number)} · ${chapter.title}`);
      option.value = chapter.number;
      options.append(option);
    }
    band.append(list);
    catalog.append(band);
    picker.append(options);
  }
  picker.addEventListener('change', () => {
    history.pushState(null, '', areaHref(picker.value));
    renderLocation(false);
    status.textContent = panel.querySelector('h2').textContent;
  });
}

function refreshOverview() {
  updateProgressBars();
  const count = dueItems(allItems, progress).length;
  $('due-count').textContent = count;
  $('due-count').hidden = count === 0;
  for (const link of $('learn-nav').querySelectorAll('[data-mode]')) {
    if (link.dataset.mode === mode) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const neutral = Boolean(active?.item.reserved);
  const hideChapters = mode !== 'learn' || neutral;
  $('outline').hidden = hideChapters;
  $('chapter-picker').hidden = hideChapters;
  $('learn-layout').classList.toggle('single-view', mode !== 'learn');
  const chapter = selectedArea.split('.')[0];
  $('chapter-select').value = chapter;
  for (const [number, control] of navigation) {
    if (mode === 'learn' && number === chapter) control.setAttribute('aria-current', 'location');
    else control.removeAttribute('aria-current');
  }
}

function setNeutral(neutral) {
  $('intro').hidden = neutral;
  $('learn-nav').hidden = neutral;
  $('learn-layout').classList.toggle('neutral', neutral);
  document.title = neutral ? 'Transferprobe · math.grazer.net' : pageTitle;
}

function showOverview(title, message, focus = true) {
  panel.querySelector('.question-picker[open]')?.close();
  status.textContent = '';
  active = null;
  setNeutral(false);
  const heading = node('h2', '', title);
  panel.replaceChildren(heading);
  if (message) panel.append(node('p', '', message));
  if (focus) focusElement(heading);
  refreshOverview();
}

function renderLocation(focus = true) {
  status.textContent = '';
  const [route, number, itemId] = location.hash.slice(1).split('/');
  round = null;
  examMode.stop();
  if (route === 'probeklausur') {
    const group = examGroups().find(entry => entry.id === (number || curriculum.exams[0]?.id));
    location.replace(group?.items.length ? examURL(group.items, group.title) : '#altfragen');
    return;
  }
  if (route === 'selbsttest') {
    mode = 'exam';
    active = null;
    setNeutral(false);
    refreshOverview();
    const examId = number || examMode.active?.examId || mockExams[0]?.id;
    if (mockExams.some(exam => exam.id === examId)) {
      examMode.open(examId);
    } else {
      history.replaceState(null, '', '#altfragen');
      showExamOverview(focus);
    }
    return;
  }
  if (route === 'altfragen' || route === 'wiederholen') {
    mode = route === 'altfragen' ? 'exam' : 'review';
    const saved = history.state?.learningRound;
    if ((number === 'runde' || number === 'zusatzrunde') && saved?.ids?.length &&
        saved.attempts instanceof Map && saved.ids.every(id => itemById.has(id)) && saved.ids[saved.index]) {
      round = saved;
      if (round.completed) showRoundSummary(focus);
      else startItem(itemById.get(round.ids[round.index]), true, focus);
      return;
    }
    if (number) history.replaceState(null, '', '#' + route);
    if (mode === 'exam') showExamOverview(focus);
    else showReviewOverview(focus);
    return;
  }
  if (route && route !== 'lernen') return;

  mode = 'learn';
  const areaNumber = areaByRoute.get(number) ?? number;
  if (areaByNumber.has(areaNumber)) {
    selectedArea = areaNumber;
    if (areaNumber !== progress.lastArea) saveProgress({ lastArea: areaNumber });
  }
  const item = itemById.get(itemId);
  const belongsToArea = item && inArea(item, selectedArea);
  if (areaByNumber.get(areaNumber)?.displayNumber) {
    const href = areaHref(areaNumber, belongsToArea ? item : undefined);
    if (location.hash !== href) history.replaceState(history.state, '', href);
  }
  if (belongsToArea) startItem(item, false, focus);
  else showAreaOverview(focus);
}

function formatPicker() {
  const field = node('div', 'format-picker');
  const label = node('label', '', 'Lernformat');
  const select = node('select');
  const control = node('div', 'select-control');
  select.id = 'learning-format';
  label.htmlFor = select.id;
  for (const [value, name] of Object.entries(LEARNING_FORMATS)) {
    const option = node('option', '', name);
    option.value = value;
    select.append(option);
  }
  select.value = progress.format;
  select.addEventListener('change', () => setFormat(select.value));
  control.append(select);
  field.append(label, control);
  return field;
}

function setFormat(format, focusFormat = true) {
  saveProgress({ format });
  showAreaOverview(false);
  focusElement(focusFormat ? $('learning-format') : panel.querySelector('.study-start .primary'));
  const count = itemsForFormat(itemsInArea(), format).length;
  status.textContent = count ? `${count} ${count === 1 ? 'passende Frage' : 'passende Fragen'}` : 'Keine Fragen in diesem Lernformat.';
}

function questionCount(count) {
  return `${count} ${count === 1 ? 'Frage' : 'Fragen'}`;
}

function masteryBadge(level, text = masteryLabels[level]) {
  return node('span', 'mastery mastery-' + level, text);
}

function masterySummary(items) {
  const counts = { open: 0, practice: 0, building: 0, secure: 0 };
  for (const item of items) counts[masteryLevel(progress.records[item.id])] += 1;
  const summary = node('span', 'mastery-summary');
  for (const level of Object.keys(masteryCountLabels)) {
    if (counts[level]) summary.append(masteryBadge(level, counts[level] + ' ' + masteryCountLabels[level]));
  }
  return summary.childElementCount ? summary : null;
}

function progressBar(items, { label = true, className = '' } = {}) {
  const counts = { secure: 0, building: 0, practice: 0, open: 0 };
  for (const item of items) counts[masteryLevel(progress.records[item.id])] += 1;
  const total = items.length;
  const wrap = node('div', ('progress ' + className).trim());
  const bar = node('div', 'progress-bar');
  bar.setAttribute('role', 'img');
  const done = total - counts.open;
  const pct = total ? Math.round(counts.secure / total * 100) : 0;
  bar.setAttribute('aria-label', `${counts.secure} sicher, ${counts.building} im Aufbau, ${counts.practice} zum Üben, ${counts.open} offen`);
  for (const level of ['secure', 'building', 'practice']) {
    if (!counts[level]) continue;
    const seg = node('span', 'seg seg-' + level);
    seg.style.width = (counts[level] / total * 100).toFixed(2) + '%';
    bar.append(seg);
  }
  wrap.append(bar);
  if (label) wrap.append(node('span', 'progress-label', `${pct} % sicher · ${done} von ${total} bearbeitet`));
  return wrap;
}

function learnableItems() {
  return allItems.filter(item => !item.reserved);
}

function updateProgressBars() {
  const overall = $('overall-progress');
  if (overall) overall.replaceChildren(progressBar(learnableItems(), { className: 'progress-overall' }));
  for (const [number, slot] of chapterBars) {
    const items = itemsInArea(number);
    slot.replaceChildren(items.length ? progressBar(items, { label: false, className: 'progress-mini' }) : '');
  }
}

function renderStudyStart(items, allInArea) {
  if (!allInArea.length) return;
  const controls = node('div', 'study-start');
  controls.append(formatPicker());
  const next = nextItem(items, progress, selectedArea);
  const first = next ?? items[0];
  let resume;
  if (first) {
    const started = first.id === progress.lastByArea[selectedArea] || first.id === progress.lastId ||
      Boolean(progress.drafts[first.id]) || items.some(item => progress.records[item.id]);
    const action = next ? (started ? 'Weiterlernen' : 'Lernen starten') : 'Noch einmal üben';
    const start = navLink(action, areaHref(selectedArea, first), 'button primary');
    if (!next) {
      start.addEventListener('click', event => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        for (const item of items) {
          if (practiceAttempts.get(item.id)?.result) practiceAttempts.delete(item.id);
        }
      });
    }
    controls.append(start);
    if (action === 'Weiterlernen') {
      resume = node('p', 'muted resume-question', 'Nächste Frage · ' + first.title);
    }
  } else {
    controls.append(button('Alle Fragen anzeigen', () => setFormat('mixed', false), 'button primary'));
  }
  panel.append(controls);
  if (resume) panel.append(resume);
  if (!first) panel.append(node('p', 'muted', 'Für dieses Lernformat gibt es hier keine Fragen.'));
}

function showAreaOverview(focus = true) {
  const area = areaByNumber.get(selectedArea);
  const allInArea = itemsInArea();
  const items = itemsForFormat(allInArea, progress.format);
  const completed = items.filter(item => progress.records[item.id]).length;
  const section = selectedArea.includes('.');
  const label = (section ? '§ ' : 'Kapitel ') + displayNumber(selectedArea);
  showOverview(`${label} · ${area.title}`, '', focus);
  if (section) {
    const chapter = selectedArea.split('.')[0];
    panel.prepend(navLink(`‹ Kapitel ${displayNumber(chapter)} · ${areaByNumber.get(chapter).title}`, areaHref(chapter), 'back-link'));
  }
  const meta = node('div', 'area-meta');
  meta.append(node('span', 'area-part', partForArea(selectedArea)?.title));
  if (items.length) {
    const hasAltfragen = items.some(item => item.bank);
    const singular = items.length === 1;
    let label = singular ? 'Frage' : 'Fragen';
    if (hasAltfragen) {
      label = items.some(item => !item.bank) ? 'VO- und Altfragen' : singular ? 'Altfrage' : 'Altfragen';
    }
    meta.append(node('span', 'muted', `${completed} von ${items.length} ${label} bearbeitet`));
  }
  meta.append(sourceLink({ source: area.anchor, sourceLabel: 'Mitschrift öffnen', sourcePath: area.sourcePath }));
  panel.append(meta);
  if (items.length) panel.append(progressBar(items, { className: 'progress-area' }));
  const summary = masterySummary(items);
  if (summary) {
    summary.classList.add('area-mastery');
    panel.append(summary);
  }

  renderStudyStart(items, allInArea);
  const lesson = (curriculum.lessons ?? []).find(entry => entry.voSection === selectedArea);
  if (lesson) {
    const lessonLinks = node('div', 'lesson-links');
    lessonLinks.append(navLink('Lektion lesen: ' + lesson.title.replace(/^§ [\d.]+\s*·\s*/, ''), lesson.href, 'button primary'));
    if (lesson.examHref) lessonLinks.append(navLink('Themenprüfung § ' + lesson.voSection, lesson.examHref, 'button'));
    panel.append(lessonLinks);
  }
  const oldQuestions = items.filter(item => item.bank || examQuestionIds.has(item.id));
  if (oldQuestions.length) panel.append(examLink(oldQuestions, label + ' · ' + area.title));
  if (!allInArea.length) panel.append(node('p', 'muted', 'Hier ist bisher die Mitschrift verfügbar.'));

  if (!section) {
    const entries = node('ul', 'item-list');
    for (const part of area.sections) {
      const content = itemsInArea(part.number);
      const sectionItems = itemsForFormat(content, progress.format);
      const count = sectionItems.length;
      const status = count ? questionCount(count) : content.length ? 'Andere Formate' : 'Mitschrift';
      appendRow(entries, areaHref(part.number), part.title, {
        status, number: displayNumber(part.number), mastery: masterySummary(sectionItems)
      });
    }
    if (entries.childElementCount) panel.append(node('h3', 'list-heading', 'Abschnitte'), entries);
    appendQuestionList('Fragen zum ganzen Kapitel', items.filter(item => item.voSection === selectedArea));
    return;
  }

  appendQuestionList('VO-Lernfragen', items.filter(item => !item.bank));
  appendQuestionList('Altfragen zum Abschnitt', items.filter(item => item.bank));
  for (const item of allItems.filter(item => item.reserved && inArea(item, selectedArea))) {
    panel.append(navLink(item.title, areaHref(selectedArea, item), 'text-button'));
  }
}

function appendRow(entries, href, title, { status, number, mastery }) {
  const row = node('li');
  const entry = navLink('', href, 'item-row');
  const name = node('span', 'item-name');
  if (number) name.append(node('span', 'number-label', number));
  name.append(node('span', '', title));
  const aside = node('span', 'item-aside');
  const arrow = node('span', 'row-arrow', '›');
  arrow.setAttribute('aria-hidden', 'true');
  aside.append(node('span', 'item-meta', status));
  if (mastery) aside.append(mastery);
  aside.append(arrow);
  entry.append(name, aside);
  row.append(entry);
  entries.append(row);
}

function appendQuestionList(title, list) {
  if (!list.length) return;
  const entries = node('ul', 'item-list');
  for (const item of list) {
    appendRow(entries, areaHref(selectedArea, item), item.title, {
      status: typeNames[item.type], mastery: masteryBadge(masteryLevel(progress.records[item.id]))
    });
  }
  panel.append(node('h3', 'list-heading', title), entries);
}

function examURL(items, title) {
  const url = new URL('./probeklausur.html', import.meta.url);
  if (curriculumFile === 'lineare-algebra-1.json') url.searchParams.set('fach', 'la');
  url.searchParams.set('ids', items.map(item => item.id).join(','));
  url.searchParams.set('gruppe', title);
  return url.href;
}

function examLink(items, title) {
  const link = node('a', 'button primary', 'Probeklausur');
  link.href = examURL(items, title);
  link.setAttribute('aria-label', link.textContent + ' · ' + title);
  return link;
}

function examGroups() {
  const exams = curriculum.exams;
  const examIds = new Set(exams.map(exam => exam.id));
  const anki = allItems.filter(item => item.bank && !examIds.has(item.bank));
  return [
    ...exams.map(exam => ({
      ...exam,
      items: exam.itemIds ? exam.itemIds.map(id => itemById.get(id)).filter(Boolean)
        : allItems.filter(item => item.bank === exam.id)
    })),
    ...curriculum.parts.flatMap(part => {
      const cards = anki.filter(item => partForItem(item)?.id === part.id);
      return [
        { title: part.title + ' · Anki-Fragen', items: cards.filter(item => item.voSection)
          .sort((a, b) => a.voSection.localeCompare(b.voSection, 'de', { numeric: true })) },
        { title: part.title + ' · Weitere Anki-Fragen', description: 'Diese Fragen sind noch keinem Kapitel der VO zugeordnet.',
          items: cards.filter(item => !item.voSection) }
      ];
    }),
    { title: 'Altfragen ohne Kursteil', items: anki.filter(item => !partForItem(item)) }
  ];
}

function showExamOverview(focus = true) {
  showOverview(examLabel, '', focus);
  const groups = node('ul', 'exam-groups');
  for (const group of examGroups()) {
    const { items } = group;
    if (!items.length) continue;
    const remaining = items.filter(item => !progress.records[item.id]);
    const row = node('li');
    const label = node('h3', '', group.title);
    const status = node('p', 'muted', [
      group.description,
      `${items.length - remaining.length} von ${items.length} bearbeitet.`
    ].filter(Boolean).join(' '));
    const action = remaining.length === items.length ? 'Fragen starten' :
      remaining.length ? 'Offene Fragen fortsetzen' : 'Erneut abfragen';
    const start = button(action,
      () => startRound((remaining.length ? remaining : items).map(item => item.id), 'exam', group.title));
    start.setAttribute('aria-label', start.textContent + ' · ' + group.title);
    row.append(label, status, progressBar(items, { label: false, className: 'progress-mini' }));
    const summary = masterySummary(items);
    if (summary) row.append(summary);
    row.append(start, examLink(items, group.title));
    if (mockExams.some(exam => exam.id === group.id)) {
      const last = examMode.lastResult(group.id);
      if (last) row.append(node('p', 'muted probe-last', `Letzte Probeklausur: ${String(last.total).replace('.', ',')} von ${last.max} Punkten`));
    }
    groups.append(row);
  }
  panel.append(groups);
}

function showReviewOverview(focus = true) {
  showOverview('Wiederholen', '', focus);
  panel.append(node('div', 'review-details'));
  updateReviewDetails();
}

function updateReviewDetails() {
  const details = panel.querySelector('.review-details');
  if (!details) return;
  const due = dueItems(allItems, progress);
  const nextDue = due.length ? null : allItems.map(item => progress.records[item.id]?.due).filter(Boolean).sort()[0];
  const summary = nextDue ?? String(due.length);
  if (details.dataset.summary === summary) return;
  details.dataset.summary = summary;
  const message = due.length
    ? (due.length === 1 ? 'Heute ist 1 Frage fällig.' : `Heute sind ${due.length} Fragen fällig.`)
    : 'Heute ist keine Frage zur Wiederholung fällig.';
  const action = due.length
    ? button('Wiederholung starten', () => startRound(dueItems(allItems, progress).map(item => item.id), 'due'), 'button primary')
    : navLink('Zum Lernen', areaHref(), 'button');
  const hadFocus = details.contains(document.activeElement);
  details.replaceChildren(node('p', '', message));
  if (nextDue) details.append(node('p', 'muted', 'Nächste Wiederholung am ' + formatDueDate(nextDue)));
  details.append(action);
  if (hadFocus) focusElement(action);
}

function refreshReview() {
  refreshOverview();
  updateReviewDetails();
}

function refreshMasteryView() {
  if (active) {
    const badge = panel.querySelector('.question-meta .mastery');
    if (badge) {
      const level = masteryLevel(progress.records[active.item.id]);
      badge.className = 'mastery mastery-' + level;
      badge.textContent = masteryLabels[level];
    }
    return;
  }
  if (round || mode === 'review' || location.hash.startsWith('#selbsttest')) return;
  const focused = document.activeElement;
  const hadFocus = panel.contains(focused);
  const buttons = [...panel.querySelectorAll('button')];
  const buttonIndex = buttons.indexOf(focused);
  const formatFocused = focused === $('learning-format');

  if (mode === 'exam') showExamOverview(false);
  else showAreaOverview(false);
  if (!hadFocus) return;

  const matchingLink = focused.hash
    ? [...panel.querySelectorAll('a')].find(link => link.hash === focused.hash)
    : null;
  const replacement = formatFocused ? $('learning-format') : matchingLink ?? panel.querySelectorAll('button')[buttonIndex];
  focusElement(replacement ?? panel.querySelector('h2'));
}

function startItem(item, inRound = false, focus = true) {
  status.textContent = '';
  if (!inRound) round = null;
  const attempts = round?.attempts ?? practiceAttempts;
  if (!attempts.has(item.id)) {
    refreshSharedProgress();
    const saved = round?.kind === 'extra' ? null : progress.drafts[item.id];
    const previous = !round && history.state?.learningResult;
    attempts.set(item.id, {
      item,
      draft: { ...(saved ?? { hints: 0, source: false, reveal: null }) },
      result: previous?.id === item.id ? previous.result : null,
      version: recordVersion(progress.records[item.id])
    });
  }
  active = attempts.get(item.id);
  active.item = item;
  if (active.version === undefined) active.version = recordVersion(progress.records[item.id]);
  if (!round && !item.reserved) {
    saveProgress({ lastId: item.id, resume: { area: selectedArea, id: item.id } });
  }
  active.showAnswer = false;
  active.showHints = false;
  if (round) saveRound();
  else if (active.result && history.state?.learningResult?.id !== item.id) saveLearningResult();
  renderItem(focus ? 'h2' : null);
  refreshOverview();
}

function startRound(ids, kind, title = '') {
  round = { ids, kind, title, index: 0, errors: [], attempts: new Map() };
  const route = mode === 'exam' ? '#altfragen' : '#wiederholen';
  history.pushState(null, '', route + (kind === 'extra' ? '/zusatzrunde' : '/runde'));
  startItem(itemById.get(ids[0]), true);
}

function saveRound() {
  const { attempts, ...state } = round;
  const savedAttempts = new Map([...attempts].map(([id, { draft, result, version, superseded }]) =>
    [id, { draft, result, version, superseded }]));
  history.replaceState({ learningRound: { ...state, attempts: savedAttempts } }, '');
}

function saveLearningResult() {
  const { item, result } = active;
  history.replaceState({ learningResult: { id: item.id, result } }, '');
}

function moveRound(step) {
  const index = round.index + step;
  if (index >= 0 && index < round.ids.length) {
    round.index = index;
    startItem(itemById.get(round.ids[index]), true);
  }
}

function finishRound() {
  round.completed = true;
  saveRound();
  showRoundSummary();
}

function showRoundSummary(focus = true) {
  const { errors, kind, ids, attempts } = round;
  const total = ids.length;
  const answered = [...attempts.values()].filter(attempt => attempt.result).length;
  const count = `${answered} von ${questionCount(total)} beantwortet.`;
  showOverview('Runde abgeschlossen', answered === total ? count :
    count + ' Übersprungene Fragen behalten ihren bisherigen Lernstand.', focus);
  const actions = node('div', 'task-actions');
  actions.append(navLink(mode === 'exam' ? `Zu den ${examLabel}` : 'Zur Wiederholung', mode === 'exam' ? '#altfragen' : '#wiederholen', 'button primary'));
  if (kind !== 'extra' && errors.length) actions.append(button('Fehler noch einmal üben', () => startRound(errors, 'extra')));
  panel.append(actions);
}

function supersedeAttempt() {
  active.superseded = true;
  if (round) saveRound();
  renderItem('.attempt-superseded');
  refreshOverview();
  return false;
}

function storeDraft() {
  if (round?.kind !== 'extra') {
    const { id } = active.item;
    const saved = saveProgress({ draft: { id, version: active.version, value: { ...active.draft } } });
    if (!saved) return supersedeAttempt();
    Object.assign(active.draft, progress.drafts[id]);
  }
  if (round) saveRound();
  return true;
}

// Bewertet wird mit der bis zu diesem Klick genutzten Hilfe, auch aus anderen Tabs.
function syncAttemptHelp() {
  if (round?.kind === 'extra') return true;
  refreshSharedProgress();
  const { id } = active.item;
  if (active.version !== recordVersion(progress.records[id])) return supersedeAttempt();
  Object.assign(active.draft, mergeDraft(progress.drafts[id], active.draft));
  return true;
}

function finish(rating, feedback = null) {
  if (active.result) return;
  status.textContent = '';
  const { item } = active;
  const previousLevel = masteryLevel(progress.records[item.id]);
  const extra = round?.kind === 'extra';
  let kept = false;
  if (!extra) {
    const before = JSON.stringify(progress.records[item.id] ?? null);
    const saved = saveProgress({ record: { id: item.id, rating, now: new Date(), version: active.version } });
    if (!saved) { supersedeAttempt(); return; }
    kept = before !== 'null' && JSON.stringify(progress.records[item.id]) === before;
    if (round) {
      practiceAttempts.delete(item.id);
      if (rating === 'repeat') round.errors.push(item.id);
    }
  }
  active.result = { rating, feedback, kept };
  active.showAnswer = true;
  const quizCorrect = feedback && typeof feedback === 'object' && 'correct' in feedback ? Boolean(feedback.correct) : null;
  recordTurn(quizCorrect !== null ? quizCorrect : rating !== 'repeat');
  if (round) saveRound();
  else saveLearningResult();
  renderItem('.attempt-result');
  refreshOverview();
  const level = masteryLevel(progress.records[item.id]);
  if (!item.reserved && level !== previousLevel) status.textContent = 'Lernstand · ' + masteryLabels[level];
}

function addParagraphs(container, paragraphs) {
  for (const text of paragraphs) container.append(node('p', '', text));
}

function answerHeader(heading) {
  const header = node('div', 'answer-header');
  header.append(heading, button('Lösung ausblenden', () => {
    active.showAnswer = false;
    renderItem('.reopen-answer');
  }, 'text-button'));
  return header;
}

function renderSolution(item) {
  const solution = node('div', 'solution');
  solution.append(answerHeader(node('h3', '', comparisonHeading(item))));
  if (item.voCheck) solution.append(node('p', 'notice', item.voCheck));
  addParagraphs(solution, item.solution ?? []);
  if (item.checks?.length) {
    solution.append(node('h3', '', 'Prüfpunkte'));
    const list = node('ul', 'checks');
    item.checks.forEach(check => list.append(node('li', '', check)));
    solution.append(list);
  }
  if (item.origin) solution.append(node('p', 'muted', item.origin));
  if (item.source) {
    const source = node('p');
    source.append(sourceLink(item));
    solution.append(source);
  }
  panel.append(solution);
}

function revealSolution(kind) {
  status.textContent = '';
  active.draft.reveal = kind;
  if (!storeDraft()) return;
  active.showAnswer = true;
  renderItem('.solution h3');
}

function appendHintControls(item, actions) {
  const total = item.hints?.length ?? 0;
  if (!total) return;
  const { showHints, draft } = active;
  const toggle = button(showHints ? 'Hinweis ausblenden' : 'Hinweis anzeigen', () => {
    active.showHints = !showHints;
    if (active.showHints && !draft.hints) {
      draft.hints = 1;
      if (!storeDraft()) return;
    }
    status.textContent = active.showHints ? item.hints[draft.hints - 1] : '';
    renderItem('.hint-toggle');
  }, 'button hint-toggle');
  const box = node('div', 'hint');
  box.id = 'question-hints';
  box.hidden = !showHints;
  toggle.setAttribute('aria-controls', box.id);
  toggle.setAttribute('aria-expanded', String(showHints));
  if (showHints) {
    for (const [index, hint] of item.hints.slice(0, draft.hints).entries()) {
      const title = total === 1 ? 'Hinweis' : `Hinweis ${index + 1}`;
      box.append(node('h3', '', title), node('p', '', hint));
    }
    if (draft.hints < total) {
      box.append(button('Nächster Hinweis', () => {
        draft.hints += 1;
        if (!storeDraft()) return;
        status.textContent = item.hints[draft.hints - 1];
        renderItem(draft.hints < total ? '.next-hint' : '[data-answer-action]');
      }, 'text-button next-hint'));
    }
  }
  actions.append(toggle, box);
}

function reopenAnswer(focusSelector) {
  active.showAnswer = true;
  renderItem(focusSelector);
}

function renderOpen(item, draft) {
  if (draft.reveal && !active.showAnswer) {
    panel.append(node('p', 'muted', 'Du hast die Lösung schon geöffnet. Eine Bewertung steht noch aus.'));
    panel.append(button('Lösung erneut ansehen', () => reopenAnswer('.solution h3'), 'button primary reopen-answer'));
    return;
  }

  panel.append(node('p', 'muted', item.type === 'card' ? 'Formuliere deine Antwort aus dem Kopf.' : 'Notiere Ziel, Ansatz und Begründung auf Papier.'));

  if (!draft.reveal) {
    const actions = node('div', 'task-actions');
    appendHintControls(item, actions);
    const compare = button('Mit Lösung vergleichen', () => revealSolution('compare'), 'button primary');
    compare.dataset.answerAction = '';
    actions.append(compare);

    const help = node('details', 'task-help');
    help.append(node('summary', '', 'Weitere Hilfe'));
    const helpActions = node('div', 'help-actions');
    helpActions.append(button('Lösung direkt ansehen', () => revealSolution('direct'), 'text-button'));
    if (item.source) {
      const reference = sourceLink({ ...item, sourceLabel: 'Mitschrift öffnen' }, () => {
        draft.source = true;
        storeDraft();
      });
      reference.className = 'text-button';
      helpActions.append(reference);
    }
    help.append(helpActions);
    panel.append(actions, help);
    return;
  }

  renderSolution(item);
  const assessment = node('div', 'assessment');
  const controls = node('div', 'rating-actions');
  for (const rating of allowedRatings(draft)) {
    controls.append(button(RATINGS[rating], () => {
      if (!syncAttemptHelp()) return;
      if (allowedRatings(active.draft).includes(rating)) {
        finish(rating);
        return;
      }
      renderItem('.rating-actions button');
      const message = 'In einem anderen Tab wurde Hilfe verwendet. Wähle eine passende Einstufung.';
      panel.querySelector('.assessment').prepend(node('p', 'notice', message));
      status.textContent = message;
    }));
  }
  assessment.append(node('h3', '', 'Wie lief dein Versuch?'),
    node('p', 'muted rating-help', draft.reveal === 'direct'
      ? 'Mit „Wiederholen“ merkst du die Frage für morgen vor.'
      : 'Stufe deine Antwort anhand der Prüfpunkte und der genutzten Hilfe ein. „Wiederholen“ merkt die Frage für morgen vor.'),
    controls);
  panel.append(assessment);
}

function renderQuiz(item) {
  const { draft } = active;
  const form = node('form', 'choice-form');
  const choices = node('fieldset');
  const options = node('div', 'quiz-options');
  choices.append(node('legend', '', 'Wähle die passendste Antwort.'), options);
  item.options.forEach((option, index) => {
    const radio = node('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.value = String(index);
    radio.required = true;
    radio.checked = draft.choice === index;
    radio.addEventListener('change', () => {
      draft.choice = index;
      storeDraft();
    });
    const label = node('label', 'option');
    label.append(radio, node('span', '', option.label));
    options.append(label);
  });
  const guess = node('input');
  guess.type = 'checkbox';
  guess.name = 'guessed';
  guess.checked = draft.guessed === true;
  guess.addEventListener('change', () => {
    draft.guessed = guess.checked;
    storeDraft();
  });
  const guessLabel = node('label', 'guess');
  guessLabel.append(guess, node('span', '', 'Ich habe geraten'));
  const submit = node('button', 'button primary', 'Antwort prüfen');
  submit.type = 'submit';
  submit.dataset.answerAction = '';
  const actions = node('div', 'task-actions');
  appendHintControls(item, actions);
  actions.append(submit);
  form.append(choices, guessLabel, actions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const selection = new FormData(form);
    if (!selection.has('answer')) return;
    if (!syncAttemptHelp()) return;
    const index = Number(selection.get('answer'));
    const correct = index === item.correct;
    const guessed = selection.has('guessed');
    const usedHint = active.draft.hints > 0;
    finish(!correct || guessed ? 'repeat' : usedHint ? 'assisted' : 'independent', { index, correct, guessed, usedHint });
  });
  panel.append(form);
}

function formatDueDate(due) {
  return new Intl.DateTimeFormat('de-AT', { dateStyle: 'medium' }).format(new Date(due + 'T12:00:00'));
}

function renderResult(item, result) {
  const feedback = node('div', 'answer-feedback');
  const quiz = result.feedback;
  const heading = node('h3', 'attempt-result', quiz ? (quiz.correct ? 'Richtig' : 'Falsch') : RATINGS[result.rating]);
  if (quiz) {
    feedback.classList.add(quiz.correct ? 'is-correct' : 'is-incorrect');
    const icon = node('span', 'verdict-icon', quiz.correct ? '✓' : '×');
    icon.setAttribute('aria-hidden', 'true');
    heading.prepend(icon);
  }
  feedback.append(quiz ? answerHeader(heading) : heading);

  if (quiz) {
    const chosen = item.options[quiz.index];
    const answers = node('dl', 'quiz-answers');
    answers.append(node('dt', '', 'Deine Antwort'), node('dd', '', chosen.label));
    if (!quiz.correct) answers.append(node('dt', '', 'Richtige Antwort'), node('dd', '', item.options[item.correct].label));
    feedback.append(answers, node('p', 'quiz-explanation', chosen.feedback));
    if (quiz.correct && quiz.guessed) feedback.append(node('p', 'muted', 'Richtig geraten.'));
    else if (quiz.correct && quiz.usedHint) feedback.append(node('p', 'muted', 'Mit Hinweis gelöst.'));
    const details = node('details', 'quiz-details');
    details.append(node('summary', '', 'Begründung und Mitschrift'));
    addParagraphs(details, item.solution.filter(text => text !== chosen.feedback));
    const source = node('p');
    source.append(sourceLink(item));
    details.append(source);
    feedback.append(details);
  }
  const due = progress.records[item.id]?.due;
  if (!item.reserved && round?.kind !== 'extra' && !result.kept && result.rating === 'independent' &&
      masteryLevel(progress.records[item.id]) === 'building') {
    feedback.append(node('p', 'muted', 'Ein weiterer selbstständiger Erfolg in Folge ergibt „Sicher“.'));
  }
  if (result.kept) {
    feedback.append(node('p', 'muted', 'Heute zählt dein erster Versuch. Die Einstufung bleibt „' +
      RATINGS[progress.records[item.id].rating] + '“.'));
  }
  if (due) feedback.append(node('p', 'muted', 'Nächste fällige Wiederholung am ' + formatDueDate(due)));
  panel.append(feedback);
  if (!quiz) renderSolution(item);

  appendRetry();
}

function appendRetry(destination = panel, className = 'text-button') {
  if (round || active.item.reserved) return;
  const { item } = active;
  destination.append(button('Erneut versuchen', () => {
    practiceAttempts.delete(item.id);
    history.replaceState(null, '');
    startItem(item);
  }, className));
}

function renderCompletedQuestion() {
  panel.append(node('p', 'muted', 'Diese Frage hast du schon bearbeitet.'));
  const actions = node('div', 'task-actions');
  const canRetry = !round && !active.item.reserved;
  if (canRetry) appendRetry(actions, 'button primary');
  actions.append(button('Antwort ansehen', () => reopenAnswer('.attempt-result'),
    canRetry ? 'button reopen-answer' : 'button primary reopen-answer'));
  panel.append(actions);
}

function questionPosition(item) {
  if (round) {
    return { sequence: round.ids.map(id => itemById.get(id)), index: round.index, total: round.ids.length };
  }
  const format = progress.format === 'mixed' || progress.format === item.type ? progress.format : item.type;
  const sequence = itemsForFormat(itemsInArea(), format);
  return { sequence, index: sequence.indexOf(item), total: sequence.length };
}

function searchKey(value) {
  return value.trim().toLocaleLowerCase('de').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss');
}

function openQuestionPicker({ sequence, index }) {
  const dialog = node('dialog', 'question-picker');
  const header = node('div', 'question-picker-header');
  const heading = node('h2', '', 'Fragenübersicht');
  heading.id = 'question-picker-title';
  dialog.setAttribute('aria-labelledby', heading.id);
  header.append(heading, button('Schließen', () => dialog.close()));

  const form = node('form', 'question-picker-search');
  const search = node('input');
  search.type = 'search';
  search.id = 'question-picker-search';
  search.setAttribute('enterkeyhint', 'go');
  search.setAttribute('autocomplete', 'off');
  const label = node('label', '', 'Nummer oder Titel');
  label.htmlFor = search.id;
  const message = node('p', 'muted question-picker-message');
  message.setAttribute('role', 'status');
  form.append(label, search, message);
  const results = node('div', 'question-picker-results');
  const entries = sequence.map((item, position) => ({ item, position, title: searchKey(item.title) }));
  const sections = new Map();
  if (!round && !selectedArea.includes('.')) {
    for (const entry of entries) {
      const section = entry.item.voSection;
      if (!sections.has(section)) sections.set(section, []);
      sections.get(section).push(entry);
    }
  }
  const sectionPicker = node('div', 'question-picker-section');
  const sectionSelect = node('select');
  if (sections.size > 1) {
    sectionSelect.id = 'question-picker-section';
    const sectionLabel = node('label', '', 'Abschnitt');
    sectionLabel.htmlFor = sectionSelect.id;
    for (const [section, group] of sections) {
      const sectionInfo = areaByNumber.get(section);
      const start = group[0].position + 1;
      const end = group.at(-1).position + 1;
      const range = start === end ? String(start) : `${start}–${end}`;
      const title = section === selectedArea ? `${range} · Fragen zum ganzen Kapitel` :
        `${displayNumber(section)} · ${range} · ${sectionInfo?.title ?? 'Abschnitt'}`;
      const option = node('option', '', title);
      option.value = section;
      sectionSelect.append(option);
    }
    sectionSelect.value = sequence[index].voSection;
    const control = node('div', 'select-control');
    control.append(sectionSelect);
    sectionPicker.append(sectionLabel, control);
    sectionSelect.addEventListener('change', showResults);
  }

  function jump(position) {
    dialog.close();
    if (position === index) return;
    if (round) moveRound(position - index);
    else location.hash = areaHref(selectedArea, sequence[position]);
  }

  function matchingEntries() {
    const query = searchKey(search.value);
    if (!query) return sections.get(sectionSelect.value) ?? entries;
    if (/^\d+$/.test(query)) return entries.filter(entry => entry.position + 1 === Number(query));
    const words = query.split(/\s+/).map(word => [word, word.replace(/([aou])e/g, '$1')]);
    return entries.filter(entry => words.every(variants => variants.some(word => entry.title.includes(word))));
  }

  function showResults() {
    const searching = Boolean(search.value.trim());
    sectionPicker.hidden = searching;
    const matches = matchingEntries();
    results.replaceChildren();
    results.scrollTop = 0;
    if (!matches.length) {
      message.textContent = /^\d+$/.test(search.value.trim())
        ? `Gib eine Nummer von 1 bis ${entries.length} ein.`
        : 'Keine passende Frage.';
      return;
    }
    message.textContent = searching ? questionCount(matches.length) + ' gefunden.' : '';
    const list = node('ul', 'question-picker-list');
    for (const { item, position } of matches) {
      const row = node('li');
      const link = button('', () => jump(position), 'question-picker-row');
      const number = node('span', 'number-label', String(position + 1));
      const title = node('span', 'question-picker-name', item.title);
      if (position === index) {
        link.setAttribute('aria-current', 'step');
        title.append(' ', node('span', 'question-picker-current', 'Aktuell'));
      }
      link.append(number, title, masteryBadge(masteryLevel(progress.records[item.id])));
      row.append(link);
      list.append(row);
    }
    results.append(list);
  }

  search.addEventListener('input', showResults);
  search.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.isComposing) return;
    event.preventDefault();
    dialog.close();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!search.value.trim()) return;
    const [match, other] = matchingEntries();
    if (match && !other) jump(match.position);
    else if (match) message.textContent = 'Wähle eine Frage aus der Liste.';
  });
  const viewport = window.visualViewport;
  const updateViewport = () => {
    dialog.style.setProperty('--picker-visible-height', viewport.height + 'px');
    dialog.classList.toggle('short-viewport', viewport.height < 340);
    const inset = Math.max(0, innerHeight - viewport.height - viewport.offsetTop);
    dialog.style.setProperty('--picker-keyboard-inset', inset + 'px');
  };
  dialog.addEventListener('close', () => {
    viewport?.removeEventListener('resize', updateViewport);
    viewport?.removeEventListener('scroll', updateViewport);
    dialog.remove();
  }, { once: true });
  dialog.append(header, form);
  if (sections.size > 1) dialog.append(sectionPicker);
  dialog.append(results);
  panel.append(dialog);
  if (viewport) {
    updateViewport();
    viewport.addEventListener('resize', updateViewport);
    viewport.addEventListener('scroll', updateViewport);
  }
  showResults();
  dialog.showModal();
  if (!matchMedia('(max-width: 600px), (pointer: coarse)').matches) search.focus({ preventScroll: true });
  const currentQuestion = results.querySelector('[aria-current="step"]');
  if (currentQuestion) {
    results.scrollTop = Math.max(0, currentQuestion.getBoundingClientRect().bottom - results.getBoundingClientRect().bottom);
  }
}

function questionNavigation(item, position) {
  if (item.reserved && !round) {
    panel.append(navLink('Zurück zum Lernbereich', areaHref(), 'button'));
    return;
  }
  const { sequence, index, total } = position;
  const navigationBar = node('nav', 'question-nav');
  navigationBar.setAttribute('aria-label', 'Fragen wechseln');
  const nextStyle = active.result && active.showAnswer ? 'button primary' : 'button';
  const unrated = Boolean(active.draft.reveal && !active.result);
  if (index === 0) {
    const previous = node('button', 'button', 'Vorherige Frage');
    previous.type = 'button';
    previous.disabled = true;
    navigationBar.append(previous);
  } else {
    navigationBar.append(round ? button('Vorherige Frage', () => moveRound(-1)) :
      navLink('Vorherige Frage', areaHref(selectedArea, sequence[index - 1]), 'button'));
  }
  if (index + 1 < total) {
    const next = unrated ? 'Ohne Bewertung weiter' : 'Nächste Frage';
    navigationBar.append(round ? button(next, () => moveRound(1), nextStyle) :
      navLink(next, areaHref(selectedArea, sequence[index + 1]), nextStyle));
  } else {
    const destination = selectedArea.includes('.') ? 'Abschnitt' : 'Kapitel';
    const back = unrated ? 'Ohne Bewertung zum ' + destination : 'Zum ' + destination;
    navigationBar.append(round ? button(unrated ? 'Ohne Bewertung abschließen' : 'Runde abschließen', finishRound, nextStyle) :
      navLink(back, areaHref(), nextStyle));
  }
  panel.append(navigationBar);
}

function renderItem(focusSelector = 'h2') {
  const { item, draft, result } = active;
  // A transfer question should not expose the current section or the expected method.
  setNeutral(Boolean(item.reserved && !round));
  panel.querySelector('.question-picker[open]')?.close();
  panel.replaceChildren();
  const position = questionPosition(item);
  if (item.reserved && !round) {
    panel.append(navLink('‹ Zum Lernbereich', areaHref(), 'back-link'));
  } else {
    if (round) {
      const exam = mode === 'exam';
      panel.append(navLink(exam ? `‹ Zu den ${examLabel}` : '‹ Zur Wiederholung', exam ? '#altfragen' : '#wiederholen', 'back-link'));
      if (round.title) panel.append(node('p', 'round-title', round.title));
    } else {
      const chapter = (selectedArea.includes('.') ? 'Abschnitt ' : 'Kapitel ') + displayNumber(selectedArea);
      panel.append(navLink('‹ ' + chapter, areaHref(), 'back-link'));
    }
    const type = typeNames[item.type] + (item.bank ? ' · Altfrage' : '');
    const meta = node('div', 'question-meta');
    const counter = `Frage ${position.index + 1} von ${position.total}`;
    if (position.total > 1) {
      const jump = button(counter, () => openQuestionPicker(position), 'button question-picker-trigger');
      jump.setAttribute('aria-haspopup', 'dialog');
      jump.setAttribute('aria-label', counter + ' · Fragenübersicht öffnen');
      meta.append(jump, node('p', 'eyebrow', type));
    } else {
      meta.append(node('p', 'eyebrow', counter + ' · ' + type));
    }
    if (!item.reserved) meta.append(masteryBadge(masteryLevel(progress.records[item.id])));
    panel.append(meta);
  }

  panel.append(node('h2', '', item.title));
  if (item.points) panel.append(node('p', 'muted exam-points', `${item.points} ${item.points === 1 ? 'Punkt' : 'Punkte'} in der Altklausur`));
  panel.append(node('p', 'task-question', item.question));
  if (active.superseded) {
    panel.append(node('p', 'notice attempt-superseded', 'Diese Frage wurde inzwischen in einem anderen Tab bewertet.'));
    appendRetry(panel, 'button primary');
  } else if (result && active.showAnswer) renderResult(item, result);
  else if (result) renderCompletedQuestion();
  else if (item.type === 'quiz') renderQuiz(item);
  else renderOpen(item, draft);
  questionNavigation(item, position);
  globalThis.renderMathInElement?.(panel, { trust: false });
  globalThis.renderMathInElement?.(status, { trust: false });
  updateFormulaFocus();

  const focus = focusSelector && panel.querySelector(focusSelector);
  if (focus) focusElement(focus);
}

function updateFormulaFocus() {
  for (const formula of panel.querySelectorAll('.katex-display')) {
    if (formula.scrollWidth > formula.clientWidth) {
      formula.tabIndex = 0;
      formula.setAttribute('role', 'group');
      formula.setAttribute('aria-label', 'Formel, horizontal verschiebbar');
    } else {
      formula.removeAttribute('tabindex');
      formula.removeAttribute('role');
      formula.removeAttribute('aria-label');
    }
  }
}

async function loadContent(filename) {
  const response = await fetch(new URL('./content/' + filename, import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw new Error('Lerninhalte konnten nicht geladen werden: ' + filename);
  return response.json();
}

try {
  curriculum = await loadContent(curriculumFile);
  areaByNumber = new Map(curriculum.chapters.flatMap(chapter => [
    chapter,
    ...chapter.sections.map(section => ({ ...section, sourcePath: section.sourcePath ?? chapter.sourcePath }))
  ]).map(entry => [entry.number, entry]));
  areaByRoute = new Map([...areaByNumber.values()].map(area => [areaRoute(area), area.number]));
  const collections = await Promise.all(curriculum.contentFiles.map(loadContent));
  allItems = collections.flatMap(collection => Array.isArray(collection) ? collection :
    collection.items.map(item => ({ ...item, voSection: item.voSection ?? collection.voSection })));
  itemById = new Map(allItems.map(item => [item.id, item]));
  if (itemById.size !== allItems.length) throw new Error('Doppelte Lernfragen-ID');
  restoreProgress();
  engagement = createEngagement({ storage: storage ?? null, now: () => new Date() });
  sound = createSoundPlayer();
  setupEngagement();
  examQuestionIds = new Set(curriculum.exams.flatMap(exam => exam.itemIds || []));
  const examItems = id => allItems.filter(item => item.bank === id);
  mockExams = curriculum.exams.filter(exam => {
    const items = examItems(exam.id);
    return items.length > 0 && items.every(item => Number.isFinite(item.points) && item.points > 0);
  });
  examMode = createExamMode({
    panel, status, node, button, focusElement, storage: mockExams.length ? storage : null, exams: mockExams,
    itemsFor: examItems,
    renderMath: element => { globalThis.renderMathInElement?.(element, { trust: false }); updateFormulaFocus(); },
    onLeave: () => { location.hash = '#altfragen'; }
  });
  selectedArea = areaByNumber.has(progress.lastArea) ? progress.lastArea : curriculum.defaultArea;
  buildCatalog();
  for (const link of $('learn-nav').querySelectorAll('a')) link.addEventListener('click', handleCurrentLink);
  window.addEventListener('hashchange', () => renderLocation());
  window.addEventListener('focus', refreshReview);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshReview();
  });
  window.addEventListener('resize', updateFormulaFocus);
  document.fonts?.ready.then(updateFormulaFocus);
  window.addEventListener('storage', event => {
    if (event.key !== storageKey || event.storageArea !== storage) return;
    try {
      const saved = readSharedProgress();
      const changed = allItems.some(({ id }) =>
        saved.records[id]?.completedAt !== progress.records[id]?.completedAt ||
        saved.records[id]?.rating !== progress.records[id]?.rating ||
        saved.records[id]?.independentStreak !== progress.records[id]?.independentStreak);
      useSharedProgress(saved);
      refreshReview();
      if (changed) refreshMasteryView();
    } catch {}
  });
  if (!/^#(?:lernen|altfragen|wiederholen|probeklausur|selbsttest)(?:\/|$)/.test(location.hash)) {
    history.replaceState(null, '', areaHref());
  }
  $('learn-layout').hidden = false;
  $('load-status').hidden = true;
  renderLocation(false);
} catch (error) {
  $('load-status').textContent = 'Die Lerneinheit konnte nicht geladen werden. Lade die Seite erneut oder nutze die Mitschrift.';
  $('load-status').append(' ', sourceLink({ source: document.documentElement.dataset.sourceAnchor }));
  console.error(error);
}
