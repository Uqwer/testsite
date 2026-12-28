import { createEngagement } from './engagement.mjs?v=streak-1';
import { createSoundPlayer } from './sound.mjs?v=streak-1';

export const TOPIC_EXAM_KEY = 'mgn-learn-topic-exams-v1';
const GRADE_LABELS = ['Sehr gut (1)', 'Gut (2)', 'Befriedigend (3)', 'Genügend (4)'];
const RATING_OPTIONS = [
  { value: 4, label: 'erfüllt (4 Punkte)' },
  { value: 3, label: 'überwiegend erfüllt (3 Punkte)' },
  { value: 2, label: 'teilweise erfüllt (2 Punkte)' },
  { value: 0, label: 'nicht erfüllt (0 Punkte)' }
];

const $ = id => document.getElementById(id);
const storage = (() => { try { return window.localStorage; } catch { return null; } })();
const engagement = createEngagement({ storage, now: () => new Date() });
const sound = createSoundPlayer();

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function button(label, onClick, className = 'button') {
  const element = node('button', className, label);
  element.type = 'button';
  element.addEventListener('click', onClick);
  return element;
}

function renderMath(element) {
  try {
    globalThis.renderMathInElement?.(element, {
      delimiters: [
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false,
      trust: false
    });
  } catch {}
}

function syncTheme() {
  const themeButton = document.querySelector('.theme-btn');
  if (!themeButton) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', 'Dunkles Design');
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.title = dark ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln';
}
document.querySelector('.theme-btn')?.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('mgn-theme', theme); } catch {}
  syncTheme();
});
syncTheme();

const engagementBar = $('engagement-bar');
function renderEngagement() {
  if (!engagementBar) return;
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
  engagementBar.replaceChildren(chip, soundToggle);
}

export function readTopicAttempts(storageRef, key = TOPIC_EXAM_KEY) {
  try {
    const parsed = JSON.parse(storageRef?.getItem(key) ?? 'null');
    if (parsed?.version === 1 && Array.isArray(parsed.attempts)) return parsed;
  } catch {}
  return { version: 1, attempts: [] };
}

export function gradeFor(ratio, thresholds = [0.875, 0.75, 0.625, 0.5]) {
  for (let i = 0; i < thresholds.length; i += 1) {
    if (ratio >= thresholds[i]) return { index: i, label: GRADE_LABELS[i], passed: true };
  }
  return { index: thresholds.length, label: 'Nicht genügend (5)', passed: false };
}

function saveAttempt(storageRef, exam, result, key = TOPIC_EXAM_KEY) {
  const data = readTopicAttempts(storageRef, key);
  data.attempts.push({
    examId: exam.id,
    completedAt: Date.now(),
    points: result.points,
    max: result.max,
    ratio: result.ratio,
    grade: result.grade.label,
    answers: result.answers
  });
  data.attempts = data.attempts.slice(-25);
  try { storageRef?.setItem(key, JSON.stringify(data)); } catch {}
  return data;
}

async function loadExam() {
  const response = await fetch(new URL('./content/topic-exam-cauchy.json', import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw new Error('Themenprüfung konnte nicht geladen werden');
  return response.json();
}

function feedbackItem(item, entry) {
  const box = node('section', 'exam-review-item ' + (entry.correct ? 'ok' : 'bad'));
  const earned = entry.pointsEarned ?? 0;
  box.append(node('h3', '', `${item.title} · ${earned} / ${item.points} Punkte`));
  const verdict = item.type === 'quiz'
    ? (entry.correct ? 'Richtig.' : 'Falsch.')
    : `Selbsteinschätzung: ${entry.ratingLabel ?? 'nicht bewertet'}.`;
  box.append(node('p', '', verdict));
  if (item.type === 'quiz' && !entry.correct) {
    box.append(node('p', '', 'Richtige Antwort: ' + item.options[item.correct].label));
    box.append(node('p', 'muted', item.options[item.correct].feedback));
  } else if (item.type === 'quiz') {
    box.append(node('p', 'muted', item.options[item.correct].feedback));
  }
  const solution = node('div', 'solution');
  solution.append(node('h4', '', 'Lösung'));
  for (const paragraph of item.solution ?? []) solution.append(node('p', '', paragraph));
  if (item.checks?.length) {
    const list = node('ul', 'checks');
    for (const check of item.checks) list.append(node('li', '', check));
    solution.append(node('h4', '', 'Prüfpunkte'), list);
  }
  box.append(solution);
  renderMath(box);
  return box;
}

function renderExam(exam, container) {
  const state = { answers: new Map(), proofRatings: new Map(), submitted: false };
  const form = node('form', 'exam-form');
  form.noValidate = true;
  const questionBoxes = [];

  for (const [index, item] of exam.items.entries()) {
    const box = node('fieldset', 'exam-question');
    const legend = node('legend', '', '');
    const points = node('span', 'points', `${item.points} ${item.points === 1 ? 'Punkt' : 'Punkte'}`);
    legend.append(points, node('span', '', `Aufgabe ${index + 1} · ${item.title}`));
    box.append(legend, node('p', 'task-question', item.question));

    if (item.type === 'quiz') {
      const options = node('div', 'quiz-options');
      item.options.forEach((option, optionIndex) => {
        const radio = node('input');
        radio.type = 'radio';
        radio.name = 'exam-' + item.id;
        radio.value = String(optionIndex);
        radio.addEventListener('change', () => state.answers.set(item.id, optionIndex));
        const label = node('label', 'option');
        label.append(radio, node('span', '', option.label));
        options.append(label);
      });
      box.append(options);
    } else {
      const textarea = node('textarea');
      textarea.id = 'answer-' + item.id;
      textarea.setAttribute('aria-label', 'Deine Antwort zu: ' + item.title);
      textarea.placeholder = 'Schreibe deinen Beweis oder deine Argumentation hier auf (oder auf Papier und vergleiche danach).';
      const label = node('label', 'muted', 'Deine Antwort (freiwillig, wird nur zur Selbsteinschätzung genutzt)');
      label.htmlFor = textarea.id;
      box.append(label, textarea);
      const details = node('details', 'task-help');
      details.append(node('summary', '', 'Lösung und Prüfpunkte anzeigen (erst nach eigenem Versuch)'));
      const solution = node('div', 'solution');
      for (const paragraph of item.solution ?? []) solution.append(node('p', '', paragraph));
      if (item.checks?.length) {
        const list = node('ul', 'checks');
        for (const check of item.checks) list.append(node('li', '', check));
        solution.append(node('h4', '', 'Prüfpunkte'), list);
      }
      details.append(solution);
      const rating = node('div', 'proof-selfrating');
      rating.setAttribute('role', 'radiogroup');
      rating.setAttribute('aria-label', 'Selbsteinschätzung zur Beweisaufgabe');
      for (const option of RATING_OPTIONS.filter(entry => entry.value <= item.points)) {
        const radio = node('input');
        radio.type = 'radio';
        radio.name = 'rating-' + item.id;
        radio.value = String(option.value);
        radio.addEventListener('change', () => state.proofRatings.set(item.id, option.value));
        const optionLabel = node('label');
        optionLabel.append(radio, node('span', '', option.label));
        rating.append(optionLabel);
      }
      box.append(details, node('p', 'muted', 'Selbsteinschätzung nach dem Vergleich mit den Prüfpunkten:'), rating);
      renderMath(details);
    }
    questionBoxes.push(box);
    form.append(box);
  }

  const notice = node('p', 'notice');
  notice.setAttribute('role', 'status');
  notice.hidden = true;
  const actions = node('div', 'exam-actions');
  const submit = node('button', 'button primary', 'Prüfung abgeben');
  submit.type = 'submit';
  actions.append(submit, button('Eingaben zurücksetzen', () => renderExam(exam, container), 'button'));
  form.append(actions, notice);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (state.submitted) return;
    const missingQuiz = exam.items.filter(item => item.type === 'quiz' && !state.answers.has(item.id));
    if (missingQuiz.length) {
      notice.hidden = false;
      notice.textContent = `Bitte beantworte zuerst alle Quizfragen (${missingQuiz.length} offen).`;
      return;
    }
    const missingProof = exam.items.filter(item => item.type === 'proof' && !state.proofRatings.has(item.id));
    if (missingProof.length) {
      notice.hidden = false;
      notice.textContent = 'Bitte vergleiche die Beweisaufgabe mit der Lösung und wähle eine Selbsteinschätzung.';
      return;
    }
    state.submitted = true;
    notice.hidden = true;
    submit.disabled = true;
    const answers = [];
    let points = 0;
    let max = 0;
    let soundDelay = 0;
    for (const item of exam.items) {
      max += item.points;
      if (item.type === 'quiz') {
        const chosen = state.answers.get(item.id);
        const correct = chosen === item.correct;
        const earned = correct ? item.points : 0;
        points += earned;
        answers.push({ id: item.id, chosen, correct, pointsEarned: earned });
        const info = engagement.record({ correct });
        const kind = info.milestone ? 'milestone' : correct ? 'correct' : 'incorrect';
        setTimeout(() => sound.play(kind), soundDelay);
        soundDelay += 220;
      } else {
        const rating = state.proofRatings.get(item.id);
        const label = RATING_OPTIONS.find(option => option.value === rating)?.label ?? String(rating);
        points += rating;
        answers.push({ id: item.id, proofRating: rating, ratingLabel: label, correct: rating >= item.points * 0.75, pointsEarned: rating });
        const info = engagement.record({ correct: rating > 0 });
        setTimeout(() => sound.play(info.milestone ? 'milestone' : rating > 0 ? 'correct' : 'incorrect'), soundDelay);
        soundDelay += 220;
      }
    }
    renderEngagement();
    const ratio = max ? points / max : 0;
    const grade = gradeFor(ratio, exam.gradeThresholds);
    const result = { points, max, ratio, grade, answers };
    saveAttempt(storage, exam, result);
    renderResult(exam, result, container);
  });

  container.replaceChildren();
  const formHeader = node('div', 'exam-intro');
  formHeader.append(node('p', '', `Feste Themenprüfung · ${exam.items.length} Aufgaben · ${exam.items.reduce((sum, item) => sum + item.points, 0)} Punkte erreichbar. Quizfragen werden automatisch gewertet, die Beweisaufgabe stufst du selbst anhand der Prüfpunkte ein. Der Versuch wird getrennt vom Lernstand gespeichert und verändert keine Wiederholungsfälligkeiten.`));
  container.append(formHeader, form);
  renderMath(container);
}

function renderResult(exam, result, container) {
  const box = node('section', 'exam-result');
  box.setAttribute('tabindex', '-1');
  box.append(node('h2', '', 'Ergebnis der Themenprüfung'));
  box.append(node('p', 'exam-score', `${result.points} von ${result.max} Punkten · ${result.grade.label}`));
  box.append(node('p', 'muted', `Quote: ${Math.round(result.ratio * 100)} % · Bestanden: ${result.grade.passed ? 'ja' : 'nein'}`));
  const actions = node('div', 'exam-actions');
  actions.append(button('Prüfung wiederholen', () => renderExam(exam, container), 'button primary'));
  const back = node('a', 'button', 'Zur Lektion § 3.5');
  back.href = '../';
  actions.append(back);
  box.append(actions);
  const review = node('div', 'exam-review');
  for (const item of exam.items) {
    const entry = result.answers.find(answer => answer.id === item.id);
    if (entry) review.append(feedbackItem(item, entry));
  }
  box.append(node('h2', '', 'Auswertung'), review);
  renderMath(box);
  container.replaceChildren(box);
  box.focus({ preventScroll: true });
  box.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

try {
  const exam = await loadExam();
  document.title = exam.title + ' · math.grazer.net';
  $('exam-title').textContent = exam.title;
  $('exam-subtitle').textContent = exam.description;
  renderEngagement();
  const container = $('exam');
  renderExam(exam, container);
  container.hidden = false;
  $('exam-status').hidden = true;
} catch (error) {
  $('exam-status').textContent = 'Die Themenprüfung konnte nicht geladen werden. Lade die Seite erneut.';
  console.error(error);
}
