import { STORAGE_KEY, RATINGS, recordAttempt, masteryLevel, allowedRatings } from './study-state.mjs?v=lernstand-2';
import { createEngagement } from './engagement.mjs?v=streak-1';
import { createSoundPlayer } from './sound.mjs?v=streak-1';
import {
  SERIES, blockSum, infiniteTail, requiredN, violatingBlock
} from './models/cauchy-series-explorer.mjs?v=modell-1';

const $ = id => document.getElementById(id);
const storage = (() => { try { return window.localStorage; } catch { return null; } })();
const engagement = createEngagement({ storage, now: () => new Date() });
const sound = createSoundPlayer();
const typeLabels = { card: 'Karte', quiz: 'Quiz', proof: 'Beweis' };
const masteryLabels = { open: 'Offen', practice: 'Üben', building: 'Im Aufbau', secure: 'Sicher' };
const themeButton = document.querySelector('.theme-btn');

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
  if (!themeButton) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', 'Dunkles Design');
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.title = dark ? 'Zu hellem Design wechseln' : 'Zu dunklem Design wechseln';
}

themeButton?.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('mgn-theme', theme); } catch {}
  syncTheme();
});
syncTheme();

// --- Lernstand: ausschließlich die Einträge dieses Abschnitts, übrige Felder bleiben erhalten ---
function loadStore() {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data?.version === 1 && data.records && data.drafts) return data;
    }
  } catch {}
  return { version: 1, records: {}, drafts: {}, lastId: null, lastByArea: {}, lastArea: null, format: 'mixed' };
}

function recordById(id) {
  try { return loadStore().records[id]; } catch { return undefined; }
}

function saveAttempt(id, rating) {
  const store = loadStore();
  store.records[id] = recordAttempt(rating, new Date(), store.records[id]);
  delete store.drafts[id];
  try {
    if (!storage) return false;
    storage.setItem(STORAGE_KEY, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

function masteryBadge(level) {
  return node('span', 'mastery-badge mastery-' + level, masteryLabels[level]);
}

// --- Serie, Klang und lokale Statistik ---
const engagementBar = $('engagement-bar');
const engagementStatus = node('p', 'sr-only');
engagementStatus.setAttribute('role', 'status');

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
  engagementBar.replaceChildren(chip, soundToggle, details);
}

function recordTurn(correct) {
  const info = engagement.record({ correct });
  sound.play(info.milestone ? 'milestone' : correct ? 'correct' : 'incorrect');
  renderEngagement();
  if (info.milestone) {
    engagementStatus.textContent = `Meilenstein: ${info.answerStreak} richtige Antworten in Folge.`;
  } else {
    engagementStatus.textContent = correct ? 'Richtig.' : 'Noch nicht richtig.';
  }
  return info;
}

// --- Beweis-Schritte ---
function renderProof(block) {
  const section = node('section', 'lesson-box proof');
  section.id = block.id;
  section.append(node('h3', '', block.title));
  if (block.intro) section.append(node('p', 'muted', block.intro));
  const steps = block.steps ?? [];
  let current = 0;
  const caption = node('p', 'model-caption', block.caption ?? 'Veranschaulichung des Beweisgangs, kein Ersatz für den Beweis.');
  const walker = node('div', 'proof-walker');
  const status = node('p', 'proof-walker-status');
  status.setAttribute('role', 'status');
  const prev = button('‹ Vorheriger Schritt', () => setStep(current - 1), 'button');
  const next = button('Nächster Schritt ›', () => setStep(current + 1), 'button primary');
  const controls = node('div', 'proof-walker-controls');
  controls.append(prev, status, next);
  const list = node('ol', 'proof-steps');
  const items = steps.map((step, index) => {
    const li = node('li', 'proof-step');
    li.id = step.id;
    if (step.uses) {
      const uses = node('span', 'proof-step-uses', 'Verwendet: ' + step.uses);
      li.append(uses);
    }
    const text = node('p', '', step.text);
    li.append(text);
    li.addEventListener('click', () => setStep(index));
    list.append(li);
    return li;
  });
  function setStep(index) {
    if (index < 0 || index >= steps.length) return;
    current = index;
    items.forEach((li, i) => {
      li.classList.toggle('active', i === current);
      if (i === current) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    prev.disabled = current === 0;
    next.disabled = current === steps.length - 1;
    status.textContent = `Schritt ${current + 1} von ${steps.length}` + (steps[current].uses ? ` · Verwendet: ${steps[current].uses}` : '');
  }
  walker.append(controls);
  section.append(caption, walker, list);
  if (block.source) {
    const p = node('p', 'lesson-source');
    const link = node('a', '', block.source.label);
    link.href = '/analysis-1/#' + block.source.anchor;
    p.append(link);
    section.append(p);
  }
  setStep(0);
  return section;
}

// --- Interaktives Modell: Blöcke gegen ε ---
function renderModel(block) {
  const section = node('section', 'lesson-box model');
  section.id = block.id;
  section.append(node('h3', '', block.title));
  if (block.caption) section.append(node('p', 'muted', block.caption));

  const state = { series: 'geometric', eps: 0.1, n: 5, m: 5 };
  const controls = node('div', 'model-controls');
  const seriesField = node('label', 'model-field');
  const seriesSelect = node('select');
  for (const entry of Object.values(SERIES)) {
    const option = node('option', '', entry.label);
    option.value = entry.id;
    seriesSelect.append(option);
  }
  seriesField.append(node('span', '', 'Reihe'), seriesSelect);

  const epsField = node('label', 'model-field');
  const epsSelect = node('select');
  for (const value of [0.5, 0.25, 0.1, 0.05, 0.01]) {
    const option = node('option', '', 'ε = ' + value.toLocaleString('de-AT'));
    option.value = String(value);
    epsSelect.append(option);
  }
  epsField.append(node('span', '', 'Schranke ε'), epsSelect);

  const nField = node('label', 'model-field');
  const nInput = node('input');
  nInput.type = 'range'; nInput.min = '0'; nInput.max = '60'; nInput.step = '1';
  const nOutput = node('output', 'model-value');
  nField.append(node('span', '', 'Startindex n'), nInput, nOutput);

  const mField = node('label', 'model-field');
  const mInput = node('input');
  mInput.type = 'range'; mInput.min = '0'; mInput.max = '40'; mInput.step = '1';
  const mOutput = node('output', 'model-value');
  mField.append(node('span', '', 'Blocklänge m'), mInput, mOutput);

  controls.append(seriesField, epsField, nField, mField);

  const svgBox = node('div', 'model-svg');
  const readout = node('p', 'model-readout');
  readout.setAttribute('aria-live', 'polite');
  const verdict = node('p', 'model-verdict');
  verdict.setAttribute('aria-live', 'polite');
  const actions = node('div', 'model-actions');
  const findN = button('N für ε bestimmen', () => {
    const N = requiredN(state.series, state.eps);
    verdict.className = 'model-verdict ' + (N === null ? 'bad' : 'ok');
    verdict.textContent = N === null
      ? 'Kein N: Die harmonische Reihe ist divergent. Für jedes N gibt es einen Block mit Betrag ≥ ε.'
      : `Kleinste Schwelle N = ${N}: Für alle n ≥ ${N} und alle m ∈ ℕ₀ ist der Block betragsmäßig kleiner als ε.`;
  }, 'button');
  const findBlock = button('Verletzenden Block suchen', () => {
    const res = violatingBlock(state.series, state.n, state.eps);
    if (!res) {
      verdict.className = 'model-verdict ok';
      verdict.textContent = `Ab n = ${state.n} wurde kein Block mit Betrag ≥ ε gefunden — für dieses n gilt die Blockbedingung (bei nach unten beschränkter Restgröße).`;
      return;
    }
    state.n = Math.max(SERIES[state.series].start, Math.min(60, res.n));
    state.m = Math.max(0, Math.min(40, res.m));
    verdict.className = 'model-verdict bad';
    verdict.textContent = `Verletzender Block: n = ${res.n}, m = ${res.m}, Blocksumme ≈ ${format(res.value)} ≥ ε = ${format(state.eps)}.`;
    update();
  }, 'button');
  actions.append(findN, findBlock);
  const tableDetails = node('details', 'model-table');
  tableDetails.append(node('summary', '', 'Zahlenwerte als Tabelle'));
  const tableBox = node('div');
  tableDetails.append(tableBox);

  const format = value => {
    if (!Number.isFinite(value)) return '∞';
    const abs = Math.abs(value);
    if (abs !== 0 && (abs < 1e-4 || abs >= 10000)) return value.toExponential(3).replace('.', ',');
    return value.toLocaleString('de-AT', { maximumFractionDigits: 5 });
  };

  function update() {
    const entry = SERIES[state.series];
    nInput.min = String(entry.start);
    state.n = Math.max(entry.start, state.n);
    nInput.value = String(state.n);
    mInput.value = String(state.m);
    nOutput.textContent = String(state.n);
    mOutput.textContent = String(state.m);
    const value = blockSum(state.series, state.n, state.m);
    const holds = value < state.eps;
    readout.textContent = `${entry.label}: ∑ von k = ${state.n} bis ${state.n + state.m} a_k ≈ ${format(value)} · ε = ${format(state.eps)}.`;
    verdict.className = 'model-verdict ' + (holds ? 'ok' : 'bad');
    verdict.textContent = holds
      ? 'Dieser Block ist betragsmäßig kleiner als ε.'
      : 'Dieser Block ist betragsmäßig ≥ ε — die Cauchy-Bedingung ist für dieses Paar (n, m) verletzt.';

    const terms = [];
    for (let k = state.n; k <= state.n + state.m && terms.length < 24; k += 1) terms.push(k);
    const allTerms = state.n + state.m - state.n + 1;
    const termValues = terms.map(k => Math.max(0, 1 / (state.series === 'geometric' ? 2 ** k : state.series === 'harmonic' ? k : k * k)));
    const maxScale = Math.max(state.eps, value, ...termValues, 1e-9);
    const height = 170;
    const scale = height / maxScale;
    const bars = termValues.map((term, index) => {
      const h = Math.max(1, term * scale);
      return `<rect x="${24 + index * 19}" y="${200 - h}" width="14" height="${h}" class="model-term"></rect>`;
    }).join('');
    const epsY = (200 - state.eps * scale).toFixed(1);
    const blockHeight = Math.max(1, Math.min(height, value * scale));
    svgBox.innerHTML = `<svg viewBox="0 0 640 230" role="img" aria-label="Balkendiagramm der Blockglieder und der Blocksumme im Vergleich zu epsilon">` +
      `<line x1="16" y1="200" x2="624" y2="200" class="model-axis"/>` +
      `${bars}` +
      `<line x1="16" y1="${epsY}" x2="624" y2="${epsY}" class="model-eps"/>` +
      `<text x="520" y="${Math.max(14, Number(epsY) - 6)}" class="model-label">ε = ${format(state.eps)}</text>` +
      `<rect x="548" y="${200 - blockHeight}" width="52" height="${blockHeight}" class="${holds ? 'model-block ok' : 'model-block bad'}"></rect>` +
      `<text x="548" y="218" class="model-label">Blocksumme</text>` +
      `${allTerms > terms.length ? `<text x="${24 + terms.length * 19 + 4}" y="196" class="model-label">… ${allTerms - terms.length} weitere</text>` : ''}` +
      `</svg>`;

    const rows = [];
    let running = 0;
    const shown = Math.min(state.m + 1, 12);
    for (let i = 0; i < shown; i += 1) {
      const k = state.n + i;
      const term = Math.max(0, 1 / (state.series === 'geometric' ? 2 ** k : state.series === 'harmonic' ? k : k * k));
      running += term;
      rows.push(`<tr><td>${k}</td><td>${format(term)}</td><td>${format(running)}</td></tr>`);
    }
    tableBox.innerHTML = `<table class="model-data"><thead><tr><th>k</th><th>a_k</th><th>Blocksumme bis k</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
    renderMath(section);
  }

  seriesSelect.addEventListener('change', () => {
    state.series = seriesSelect.value;
    state.n = SERIES[state.series].start;
    state.m = state.series === 'geometric' ? 5 : 4;
    update();
  });
  epsSelect.addEventListener('change', () => { state.eps = Number(epsSelect.value); update(); });
  nInput.addEventListener('input', () => { state.n = Number(nInput.value); state.m = Math.min(state.m, 40); update(); });
  mInput.addEventListener('input', () => { state.m = Number(mInput.value); update(); });
  seriesSelect.value = state.series;
  epsSelect.value = String(state.eps);
  section.append(controls, svgBox, readout, verdict, actions, tableDetails);
  update();
  return section;
}

// --- Checkpoints (gleiche Lernlogik wie im Lernbereich) ---
function renderCheckpoint(item, index) {
  const section = node('section', 'lesson-box checkpoint');
  section.id = 'checkpoint-' + item.id;
  const head = node('div', 'checkpoint-head');
  const eyebrow = node('p', 'eyebrow', `Checkpoint ${index} · ${typeLabels[item.type] ?? item.type}`);
  const badgeSlot = node('span', 'checkpoint-badge');
  const badge = masteryBadge(masteryLevel(recordById(item.id)));
  badgeSlot.append(badge);
  head.append(eyebrow, badgeSlot);
  section.append(head, node('h3', '', item.title), node('p', 'task-question', item.question));

  const hintsUsed = { count: 0 };
  const hintBox = node('div', 'hint');
  hintBox.hidden = true;
  const hintButton = button('Hinweis anzeigen', () => {
    if (hintsUsed.count >= (item.hints?.length ?? 0)) return;
    hintsUsed.count += 1;
    hintBox.replaceChildren();
    for (const [i, hint] of item.hints.slice(0, hintsUsed.count).entries()) {
      hintBox.append(node('p', '', (item.hints.length > 1 ? `Hinweis ${i + 1}: ` : '') + hint));
    }
    hintBox.hidden = false;
    hintButton.textContent = hintsUsed.count < item.hints.length ? 'Nächster Hinweis' : 'Alle Hinweise angezeigt';
    if (hintsUsed.count >= item.hints.length) { hintButton.disabled = true; hintButton.textContent = 'Hinweise ausgeblendet lassen'; hintButton.hidden = true; }
    hintBox.querySelectorAll('p').forEach(p => renderMath(p));
  }, 'button hint-toggle');
  hintButton.setAttribute('aria-expanded', 'false');
  hintBox.id = `hint-${item.id}`;
  hintButton.setAttribute('aria-controls', hintBox.id);

  const result = node('div', 'checkpoint-result');

  if (item.type === 'quiz') {
    const form = node('form', 'choice-form');
    const fieldset = node('fieldset');
    const options = node('div', 'quiz-options');
    fieldset.append(node('legend', '', 'Wähle die passendste Antwort.'), options);
    const radios = [];
    item.options.forEach((option, i) => {
      const radio = node('input');
      radio.type = 'radio'; radio.name = 'answer-' + item.id; radio.value = String(i);
      const label = node('label', 'option');
      label.append(radio, node('span', '', option.label));
      options.append(label);
      radios.push(radio);
    });
    const guess = node('input');
    guess.type = 'checkbox';
    const guessLabel = node('label', 'guess');
    guessLabel.append(guess, node('span', '', 'Ich habe geraten'));
    const actions = node('div', 'task-actions');
    const submit = node('button', 'button primary', 'Antwort prüfen');
    submit.type = 'submit';
    actions.append(hintButton, submit);
    form.append(fieldset, guessLabel, actions);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const chosen = radios.findIndex(r => r.checked);
      if (chosen < 0) return;
      const correct = chosen === item.correct;
      const guessed = guess.checked;
      const rating = !correct || guessed ? 'repeat' : hintsUsed.count > 0 ? 'assisted' : 'independent';
      saveAttempt(item.id, rating);
      const info = recordTurn(correct);
      for (const r of radios) r.disabled = true;
      guess.disabled = true;
      submit.disabled = true;
      hintButton.disabled = true;
      badgeSlot.replaceChildren(masteryBadge(masteryLevel(recordById(item.id))));

      const box = node('div', 'answer-feedback');
      box.append(node('h4', '', correct ? 'Richtig' : 'Falsch'));
      if (info.milestone) box.append(node('p', 'milestone-note', `Meilenstein: ${info.answerStreak} richtige Antworten in Folge!`));
      const chosenFeedback = item.options[chosen].feedback;
      box.append(node('p', '', chosenFeedback));
      if (!correct) {
        const right = node('p', '', 'Richtig wäre: ' + item.options[item.correct].label);
        box.append(right);
        box.append(node('p', 'muted', item.options[item.correct].feedback));
      }
      const solution = node('div', 'solution');
      solution.append(node('h4', '', 'Lösung'));
      for (const paragraph of item.solution ?? []) solution.append(node('p', '', paragraph));
      box.append(solution);
      const link = node('a', 'text-button', 'Im Lernbereich öffnen');
      link.href = '../../#lernen/3.5/' + encodeURIComponent(item.id);
      box.append(link);
      result.append(box);
      renderMath(result);
      result.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    section.append(form);
  } else {
    const stage = node('div', 'open-checkpoint');
    const actions = node('div', 'task-actions');
    const compare = node('button', 'button primary', 'Mit Lösung vergleichen');
    compare.type = 'button';
    const direct = button('Lösung direkt ansehen', () => reveal('direct'), 'text-button');
    const help = node('details', 'task-help');
    help.append(node('summary', '', 'Weitere Hilfe'), direct);
    actions.append(hintButton);
    if (item.type === 'proof') compare.textContent = 'Mit Lösung vergleichen';
    let revealed = false;
    function reveal(kind) {
      if (revealed) return;
      revealed = true;
      hintButton.disabled = true;
      compare.disabled = true;
      direct.disabled = true;
      hintBox.hidden = true;
      const solution = node('div', 'solution');
      solution.append(node('h4', '', 'Lösung und Prüfpunkte'));
      for (const paragraph of item.solution ?? []) solution.append(node('p', '', paragraph));
      if (item.checks?.length) {
        const list = node('ul', 'checks');
        for (const check of item.checks) list.append(node('li', '', check));
        solution.append(node('h5', '', 'Prüfpunkte'), list);
      }
      result.append(solution);
      const assessment = node('div', 'assessment');
      assessment.append(node('h4', '', 'Wie lief dein Versuch?'));
      const ratings = allowedRatings({ reveal: kind, hints: hintsUsed.count, source: false });
      const ratingActions = node('div', 'rating-actions');
      for (const rating of ratings) {
        ratingActions.append(button(RATINGS[rating], () => {
          saveAttempt(item.id, rating);
          const info = recordTurn(rating !== 'repeat');
          badgeSlot.replaceChildren(masteryBadge(masteryLevel(recordById(item.id))));
          for (const control of ratingActions.querySelectorAll('button')) control.disabled = true;
          const saved = node('p', 'rating-saved', `Bewertung gespeichert: ${RATINGS[rating]}.` + (info.milestone ? ` Meilenstein: ${info.answerStreak} richtige Antworten in Folge!` : ''));
          assessment.append(saved);
          const link = node('a', 'text-button', 'Im Lernbereich öffnen');
          link.href = '../../#lernen/3.5/' + encodeURIComponent(item.id);
          assessment.append(link);
          renderMath(assessment);
        }));
      }
      assessment.append(ratingActions);
      result.append(assessment);
      renderMath(result);
    }
    compare.addEventListener('click', () => reveal('compare'));
    actions.append(compare);
    stage.append(actions, help);
    section.append(stage);
  }
  section.append(hintBox, result);
  return section;
}

// --- Seite aufbauen ---
async function loadContent(filename) {
  const response = await fetch(new URL('./content/' + filename, import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw new Error('Inhalt konnte nicht geladen werden: ' + filename);
  return response.json();
}

try {
  const [lesson, items] = await Promise.all([
    loadContent('lesson-cauchy-kriterium.json'),
    loadContent('analysis-1-3-5-vo.json')
  ]);
  const itemById = new Map(items.map(item => [item.id, item]));
  const article = $('lesson');
  document.title = lesson.title + ' · Analysis 1a · math.grazer.net';
  $('lesson-title').textContent = lesson.title;
  $('lesson-subtitle').textContent = lesson.subtitle;
  article.dataset.part = lesson.part;
  article.dataset.section = lesson.voSection;

  renderEngagement();
  document.body.append(engagementStatus);
  let checkpointIndex = 0;
  for (const block of lesson.blocks ?? []) {
    let section;
    if (block.type === 'p') {
      section = node('p', 'lesson-paragraph');
      if (block.id) section.id = block.id;
      section.innerHTML = block.text;
    } else if (block.type === 'formula') {
      section = node('div', 'lesson-formula');
      section.textContent = '\\[' + block.tex + '\\]';
    } else if (block.type === 'theorem') {
      section = node('section', 'lesson-box theorem');
      section.id = block.id;
      section.append(node('h3', '', `${block.number} · ${block.title}`));
      for (const paragraph of block.body ?? []) section.append(node('p', '', paragraph));
      if (block.source) {
        const p = node('p', 'lesson-source');
        const link = node('a', '', block.source.label);
        link.href = '/analysis-1/#' + block.source.anchor;
        p.append(link);
        section.append(p);
      }
    } else if (block.type === 'remark') {
      section = node('section', 'lesson-box remark');
      if (block.id) section.id = block.id;
      section.append(node('h3', '', block.title));
      for (const paragraph of block.body ?? []) section.append(node('p', '', paragraph));
    } else if (block.type === 'intuition') {
      section = node('section', 'lesson-box intuition');
      if (block.id) section.id = block.id;
      section.append(node('h3', '', block.title));
      for (const paragraph of block.body ?? []) section.append(node('p', '', paragraph));
    } else if (block.type === 'proof') {
      section = renderProof(block);
    } else if (block.type === 'model') {
      section = renderModel(block);
    } else if (block.type === 'checkpoint') {
      const item = itemById.get(block.itemId);
      if (!item) continue;
      checkpointIndex += 1;
      section = renderCheckpoint(item, checkpointIndex);
    } else {
      continue;
    }
    article.append(section);
  }
  renderMath(article);
  article.hidden = false;
  $('lesson-status').hidden = true;
} catch (error) {
  $('lesson-status').textContent = 'Die Lektion konnte nicht geladen werden. Lade die Seite erneut oder öffne die Mitschrift.';
  console.error(error);
}
