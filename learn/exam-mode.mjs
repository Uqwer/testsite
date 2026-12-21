// Probeklausur: eine Altklausur unter Prüfungsbedingungen schreiben und selbst bewerten.
// Der Stand liegt getrennt vom Lernstand unter mgn-learn-exams-v1.
export const EXAM_KEY = 'mgn-learn-exams-v1';
export const TIME_OPTIONS = [0, 60, 90, 120];

const empty = () => ({ version: 1, active: null, history: [] });

export function readExams(storage) {
  try {
    const data = JSON.parse(storage?.getItem(EXAM_KEY) ?? 'null');
    if (data?.version !== 1 || !Array.isArray(data.history)) return empty();
    if (data.active && (typeof data.active.examId !== 'string' || !Number.isFinite(data.active.startedAt))) data.active = null;
    return data;
  } catch {
    return empty();
  }
}

export function writeExams(storage, data) {
  if (!storage) return false;
  try { storage.setItem(EXAM_KEY, JSON.stringify(data)); return true; } catch { return false; }
}

export function gradeFor(value, thresholds = [.875, .75, .625, .5]) {
  const [excellent, good, satisfactory, sufficient] = thresholds;
  if (value >= excellent) return 'Sehr gut (1)';
  if (value >= good) return 'Gut (2)';
  if (value >= satisfactory) return 'Befriedigend (3)';
  if (value >= sufficient) return 'Genügend (4)';
  return 'Nicht genügend (5)';
}

export function formatClock(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600), m = Math.floor(total % 3600 / 60), s = total % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0');
}

export function createExamMode({ panel, status, node, button, focusElement, renderMath, storage, exams, itemsFor, onLeave }) {
  let data = readExams(storage);
  let persistent = Boolean(storage);
  let tick = null;
  // Ein im Tab fortgeführter Stand darf später keine neueren Punkte eines anderen Tabs ersetzen.
  const save = () => { if (persistent) persistent = writeExams(storage, data); };
  const refresh = () => { if (persistent) data = readExams(storage); };
  const examById = id => exams.find(exam => exam.id === id);
  const sum = values => values.reduce((a, b) => a + b, 0);

  function stopTick() { clearInterval(tick); tick = null; }

  function currentAttempt(expected) {
    refresh();
    const current = data.active;
    return current?.examId === expected.examId && current.startedAt === expected.startedAt &&
      current.phase === expected.phase ? current : null;
  }

  function moveTo(expected, index, focusSelector) {
    const current = currentAttempt(expected);
    if (current) { current.index = index; save(); }
    render(focusSelector);
  }

  function header(exam, items) {
    const head = node('div', 'probe-head');
    head.append(node('h2', '', 'Probeklausur · ' + exam.title));
    const max = sum(items.map(item => item.points ?? 0));
    head.append(node('p', 'muted', `${items.length} Aufgaben · ${max} Punkte`));
    if (!persistent) {
      head.append(node('p', 'notice', 'Die Probeklausur bleibt nur in dieser Sitzung verfügbar. Beim Neuladen geht der aktuelle Stand verloren.'));
    }
    return head;
  }

  function showStart(exam, focus = true) {
    stopTick();
    const items = itemsFor(exam.id);
    panel.replaceChildren(header(exam, items));
    panel.prepend(button('‹ Zu den Altfragen', onLeave, 'back-link text-button'));
    panel.append(node('p', '', 'Schreibe die Klausur auf Papier, ohne Hinweise, Lösungen und Mitschrift. ' +
      'Die Seite zeigt nur die Aufgaben und auf Wunsch die Zeit. Nach dem Abgeben vergleichst du jede Aufgabe mit der Musterlösung und vergibst deine Punkte selbst.'));
    const field = node('fieldset', 'probe-time');
    field.append(node('legend', '', 'Zeitlimit'));
    for (const minutes of TIME_OPTIONS) {
      const label = node('label', 'probe-option');
      const input = node('input');
      input.type = 'radio'; input.name = 'probe-time'; input.value = String(minutes);
      input.checked = minutes === 90;
      label.append(input, ' ' + (minutes ? minutes + ' Minuten' : 'ohne Zeitlimit'));
      field.append(label);
    }
    panel.append(field);
    panel.append(button('Probeklausur starten', () => {
      refresh();
      if (data.active?.examId === exam.id) { render(); return; }
      const minutes = Number(panel.querySelector('input[name=probe-time]:checked')?.value ?? 0);
      const now = Date.now();
      data.active = { examId: exam.id, startedAt: now, deadline: minutes ? now + minutes * 60000 : null, index: 0, phase: 'write', points: {} };
      save();
      render();
    }, 'button primary'));
    appendHistory(exam);
    if (focus) focusElement(panel.querySelector('h2'));
  }

  function appendHistory(exam) {
    const past = data.history.filter(entry => entry.examId === exam.id).slice(-5).reverse();
    if (!past.length) return;
    panel.append(node('h3', 'list-heading', 'Bisherige Versuche'));
    const list = node('ul', 'probe-history');
    for (const entry of past) {
      const date = new Date(entry.finishedAt).toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' });
      list.append(node('li', '', `${date}: ${entry.total} von ${entry.max} Punkten (${Math.round(entry.total / entry.max * 100)} %) · ${formatClock(entry.durationMs)}`));
    }
    panel.append(list);
  }

  function clock(active) {
    const el = node('p', 'probe-clock');
    el.setAttribute('role', 'timer');
    const update = () => {
      const now = Date.now();
      if (active.deadline) {
        const left = active.deadline - now;
        el.textContent = 'Restzeit ' + formatClock(left);
        el.classList.toggle('probe-late', left < 5 * 60000);
        if (left <= 0 && data.active?.phase === 'write') { submit(active, true); }
      } else el.textContent = 'Zeit ' + formatClock(now - active.startedAt);
    };
    update();
    stopTick();
    tick = setInterval(update, 1000);
    return el;
  }

  function submit(expected, timeUp = false) {
    const active = currentAttempt(expected);
    if (!active) { render(); return; }
    active.phase = 'grade';
    active.index = 0;
    active.submittedAt = Date.now();
    active.timeUp = timeUp;
    save();
    stopTick();
    render();
    if (timeUp) status.textContent = 'Die Zeit ist abgelaufen. Die Probeklausur wurde abgegeben.';
  }

  function taskNav(items, active, labelFor) {
    const nav = node('nav', 'probe-tasks');
    nav.setAttribute('aria-label', 'Aufgaben');
    items.forEach((item, i) => {
      const b = button(labelFor(item, i), () => moveTo(active, i), 'probe-task');
      if (i === active.index) b.setAttribute('aria-current', 'step');
      if (active.phase === 'grade' && Number.isFinite(active.points[item.id])) b.classList.add('probe-done');
      nav.append(b);
    });
    return nav;
  }

  function renderWrite(exam, items, active) {
    const item = items[active.index];
    panel.replaceChildren(header(exam, items), clock(active));
    panel.append(taskNav(items, active, i => i.title.split(' · ')[0]));
    const task = node('article', 'probe-task-view');
    task.append(node('h3', '', item.title), node('p', 'muted exam-points', `${item.points} ${item.points === 1 ? 'Punkt' : 'Punkte'}`), node('p', 'task-question', item.question));
    panel.append(task);
    const actions = node('div', 'actions');
    if (active.index > 0) actions.append(button('Vorherige Aufgabe', () => moveTo(active, active.index - 1, '.probe-task-view h3')));
    if (active.index < items.length - 1) actions.append(button('Nächste Aufgabe', () => moveTo(active, active.index + 1, '.probe-task-view h3'), 'button primary'));
    actions.append(button('Abgeben und bewerten', () => {
      if (confirm('Probeklausur jetzt abgeben? Danach siehst du die Musterlösungen.')) submit(active);
    }, active.index === items.length - 1 ? 'button primary' : 'button'));
    actions.append(button('Abbrechen', () => {
      if (!confirm('Probeklausur abbrechen? Der Versuch wird nicht gespeichert.')) return;
      if (!currentAttempt(active)) { render(); return; }
      data.active = null; save(); stopTick(); showStart(exam);
    }, 'text-button'));
    panel.append(actions);
  }

  function renderGrade(exam, items, active) {
    const item = items[active.index];
    const max = sum(items.map(entry => entry.points ?? 0));
    panel.replaceChildren(header(exam, items));
    const graded = items.filter(entry => Number.isFinite(active.points[entry.id]));
    panel.append(node('p', 'muted', `Bewertet: ${graded.length} von ${items.length} Aufgaben · bisher ${sum(graded.map(entry => active.points[entry.id]))} von ${max} Punkten`));
    panel.append(taskNav(items, active, entry => entry.title.split(' · ')[0] + (Number.isFinite(active.points[entry.id]) ? ' ✓' : '')));
    const view = node('article', 'probe-task-view');
    view.append(node('h3', '', item.title), node('p', 'task-question', item.question));
    const solution = node('div', 'solution');
    solution.append(node('h4', '', 'Musterlösung'));
    for (const text of item.solution ?? []) solution.append(node('p', '', text));
    if (item.checks?.length) {
      solution.append(node('h4', '', 'Prüfpunkte'));
      const list = node('ul', 'checks');
      item.checks.forEach(check => list.append(node('li', '', check)));
      solution.append(list);
    }
    view.append(solution);
    const scale = node('fieldset', 'probe-score');
    scale.append(node('legend', '', `Deine Punkte für ${item.title.split(' · ')[0]} (von ${item.points})`));
    const row = node('div', 'probe-score-row');
    for (let p = 0; p <= item.points; p += .5) {
      const b = button(String(p).replace('.', ','), () => {
        const current = currentAttempt(active);
        if (!current) { render(); return; }
        current.points[item.id] = p;
        const next = items.findIndex((entry, i) => i > active.index && !Number.isFinite(current.points[entry.id]));
        const first = items.findIndex(entry => !Number.isFinite(current.points[entry.id]));
        if (first < 0) {
          finishGrading(exam, items, current);
        } else {
          current.index = next >= 0 ? next : first;
          save();
          render('.probe-task-view h3');
        }
      }, 'probe-point');
      b.setAttribute('aria-pressed', String(active.points[item.id] === p));
      row.append(b);
    }
    scale.append(row);
    view.append(scale);
    panel.append(view);
    const actions = node('div', 'actions');
    if (active.index > 0) actions.append(button('Vorherige Aufgabe', () => moveTo(active, active.index - 1, '.probe-task-view h3')));
    if (active.index < items.length - 1) actions.append(button('Nächste Aufgabe', () => moveTo(active, active.index + 1, '.probe-task-view h3')));
    if (graded.length === items.length) actions.append(button('Ergebnis anzeigen', () => {
      const current = currentAttempt(active);
      if (current && items.every(entry => Number.isFinite(current.points[entry.id]))) finishGrading(exam, items, current);
      else render();
    }, 'button primary'));
    panel.append(actions);
  }

  function finishGrading(exam, items, active) {
    const total = sum(items.map(item => active.points[item.id] ?? 0));
    const max = sum(items.map(item => item.points ?? 0));
    const entry = { examId: exam.id, startedAt: active.startedAt, finishedAt: Date.now(),
      durationMs: (active.submittedAt ?? Date.now()) - active.startedAt, timeUp: Boolean(active.timeUp),
      total, max, points: { ...active.points } };
    data.history.push(entry);
    data.history = data.history.slice(-30);
    data.active = null;
    save();
    showResult(exam, items, entry);
  }

  function showResult(exam, items, entry, focus = true) {
    stopTick();
    panel.replaceChildren(header(exam, items));
    const share = entry.total / entry.max;
    const box = node('div', 'probe-result');
    box.append(node('p', 'probe-total', `${String(entry.total).replace('.', ',')} von ${entry.max} Punkten`));
    const bar = node('div', 'progress-bar probe-bar');
    const fill = node('span', 'seg seg-secure');
    fill.style.width = (share * 100).toFixed(1) + '%';
    bar.append(fill);
    box.append(bar);
    const grade = exam.gradeThresholds
      ? 'Note laut Klausurschlüssel: ' + gradeFor(entry.total, exam.gradeThresholds)
      : 'Orientierung: ' + gradeFor(share);
    box.append(node('p', '', `${Math.round(share * 100)} % · ${grade} · Bearbeitungszeit ${formatClock(entry.durationMs)}${entry.timeUp ? ' (Zeit abgelaufen)' : ''}`));
    panel.append(box);
    const table = node('table', 'probe-table');
    const headRow = node('tr');
    ['Aufgabe', 'Punkte'].forEach(t => headRow.append(node('th', '', t)));
    table.append(headRow);
    for (const item of items) {
      const tr = node('tr');
      const got = entry.points[item.id] ?? 0;
      tr.append(node('td', '', item.title), node('td', got < item.points / 2 ? 'probe-weak' : '', `${String(got).replace('.', ',')} / ${item.points}`));
      table.append(tr);
    }
    panel.append(table);
    const weak = items.filter(item => (entry.points[item.id] ?? 0) < item.points / 2);
    if (weak.length) panel.append(node('p', 'muted', `Unter der Hälfte der Punkte: ${weak.map(item => item.title.split(' · ')[0]).join(', ')}. Diese Aufgaben kannst du unter „Altfragen“ einzeln mit Hinweisen üben.`));
    const actions = node('div', 'actions');
    actions.append(button('Noch einmal schreiben', () => showStart(exam), 'button primary'), button('Zu den Altfragen', onLeave));
    panel.append(actions);
    appendHistory(exam);
    renderMath(panel);
    if (focus) focusElement(panel.querySelector('h2'));
  }

  function render(focusSelector = 'h2') {
    refresh();
    const active = data.active;
    const exam = active && examById(active.examId);
    if (!exam) { data.active = null; save(); onLeave(); return; }
    const items = itemsFor(exam.id);
    if (active.phase === 'grade') renderGrade(exam, items, active);
    else {
      if (active.deadline && Date.now() >= active.deadline) { submit(active, true); return; }
      renderWrite(exam, items, active);
    }
    renderMath(panel);
    const target = panel.querySelector(focusSelector);
    if (target) focusElement(target);
  }

  return {
    get active() { refresh(); return data.active; },
    lastResult(examId) { refresh(); return [...data.history].reverse().find(entry => entry.examId === examId) ?? null; },
    open(examId) {
      refresh();
      const exam = examById(examId);
      if (!exam) return;
      if (data.active?.examId === examId) render();
      else showStart(exam);
    },
    render,
    stop: stopTick
  };
}
