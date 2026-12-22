#!/usr/bin/env node
// Headless-Ende-zu-Ende-Test für den Lernbereich learn/ mit Schwerpunkt Lernstand.
// Aufruf: node tools/learn-e2e/learn-progress.test.mjs [--only <Teil des Testnamens>]
// Nutzt einen laufenden Server auf http://127.0.0.1:8001 oder startet selbst einen
// (python3 -m http.server 8001 --directory .). Exit-Code 1, sobald ein Test scheitert.
// Voraussetzung: Playwright mit Chromium (über NODE_PATH oder lokal installiert).
// LEARN_TEST_BROWSER kann auf eine andere Chromium-Installation zeigen.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const docs = root;
const PORT = Number(process.env.LEARN_PORT ?? 8001);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const BASE = `${ORIGIN}/learn/`;
const KEY = 'mgn-learn-v1';
const TZ = 'Europe/Vienna';

// ---------- Inhalte wie die App laden ----------
const curriculum = JSON.parse(readFileSync(join(docs, 'learn/content/vo-kapitel.json'), 'utf8'));
const allItems = curriculum.contentFiles.flatMap(file => {
  const data = JSON.parse(readFileSync(join(docs, 'learn/content', file), 'utf8'));
  return Array.isArray(data) ? data : data.items.map(item => ({ ...item, voSection: item.voSection ?? data.voSection }));
});
const byId = new Map(allItems.map(item => [item.id, item]));
const pilotFile = JSON.parse(readFileSync(join(docs, 'learn/content/analysis-1-4-1.json'), 'utf8'));

// ---------- Server ----------
async function serverUp() {
  try { return (await fetch(BASE)).ok; } catch { return false; }
}
let server;
async function ensureServer() {
  if (await serverUp()) return;
  server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', docs], { stdio: 'ignore' });
  for (let i = 0; i < 50; i += 1) {
    if (await serverUp()) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('Server auf Port ' + PORT + ' startet nicht');
}

// ---------- Hilfen ----------
const at = (day, time = '10:00') => new Date(`${day}T${time}:00+01:00`);
const atSummer = (day, time = '10:00') => new Date(`${day}T${time}:00+02:00`);

async function newContext(browser, { time = at('2026-12-14'), viewport, init } = {}) {
  const context = await browser.newContext({ timezoneId: TZ, locale: 'de-AT', viewport });
  // Externe Gestaltungsmittel sollen den lokalen Funktionstest nicht verzögern.
  await context.route(/fonts\.(googleapis|gstatic)\.com|media\.grazer\.net\/assets\//, route => route.abort());
  await context.clock.setFixedTime(time);
  if (init) await context.addInitScript(init);
  const errors = [];
  context.on('page', page => watchErrors(page, errors));
  return { context, errors };
}

function watchErrors(page, errors) {
  page.on('pageerror', error => errors.push('pageerror: ' + error.message));
  page.on('console', message => {
    if (message.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(message.text() + message.location().url)) {
      errors.push('console: ' + message.text());
    }
  });
}

async function ready(page) {
  await page.waitForFunction(() => document.getElementById('load-status')?.hidden ||
    /nicht geladen/.test(document.getElementById('load-status')?.textContent ?? ''));
  await page.waitForSelector('#study-panel h2');
}

async function open(page, hash = '') {
  // about:blank davor erzwingt ein echtes Laden statt eines reinen Hash-Wechsels.
  await page.goto('about:blank');
  await page.goto(BASE + hash);
  await ready(page);
}

async function reload(page) {
  await page.reload();
  await ready(page);
}

async function go(page, hash) {
  await page.evaluate(h => { location.hash = h; }, hash);
  await page.waitForFunction(h => location.hash === h || location.hash.startsWith(h), hash);
  await page.waitForTimeout(30);
}

const stored = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
const panelText = page => page.locator('#study-panel').innerText();
const btn = (page, name) => page.locator('#study-panel').getByRole('button', { name, exact: true });
const link = (page, name) => page.locator('#study-panel').getByRole('link', { name, exact: true });
const heading = page => page.locator('#study-panel h2').first().innerText();

async function setDay(page, time) {
  await page.clock.setFixedTime(time);
}

async function compareAndRate(page, rating) {
  await btn(page, 'Mit Lösung vergleichen').click();
  await btn(page, rating).click();
  await page.locator('.attempt-result').waitFor();
}

// In derselben Sitzung steht nach einem Versuch „Erneut versuchen“ bereit; nach einem
// Neuladen beginnt die Frage direkt mit einem neuen Versuch.
async function retry(page) {
  const again = btn(page, 'Erneut versuchen');
  if (await again.count()) await again.first().click();
}

async function ratingOptions(page) {
  return page.locator('.rating-actions button').allInnerTexts();
}

async function dueCount(page) {
  const badge = page.locator('#due-count');
  return (await badge.isHidden()) ? 0 : Number(await badge.innerText());
}

async function answerQuiz(page, index, { guessed = false } = {}) {
  await page.locator('.choice-form input[type=radio]').nth(index).check();
  if (guessed) await page.locator('.choice-form input[name=guessed]').check();
  await btn(page, 'Antwort prüfen').click();
  await page.locator('.attempt-result').waitFor();
}

function record(rating, day, due, streak = rating === 'independent' ? 1 : 0) {
  return { rating, completedAt: at(day).getTime(), due, independentStreak: streak };
}

async function seed(page, state) {
  await page.evaluate(([key, value]) => localStorage.setItem(key, JSON.stringify(value)), [KEY,
    { version: 1, records: {}, drafts: {}, lastId: null, lastByArea: {}, lastArea: null, format: 'mixed', ...state }]);
}

// ---------- Testlauf ----------
const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('Einstufung bleibt nach Neuladen erhalten (alle drei Stufen)', async ({ page }) => {
  await open(page, '#lernen/4.1/continuity-definition');
  await compareAndRate(page, 'Selbstständig');
  await open(page, '#lernen/4.1/delta-dependence');
  await btn(page, 'Hinweis anzeigen').click();
  await compareAndRate(page, 'Mit Hilfe');
  await open(page, '#lernen/4.1/lipschitz');
  await compareAndRate(page, 'Wiederholen');
  await reload(page);
  const state = await stored(page);
  assert.equal(state.records['continuity-definition'].rating, 'independent');
  assert.equal(state.records['continuity-definition'].due, '2026-12-17');
  assert.equal(state.records['delta-dependence'].rating, 'assisted');
  assert.equal(state.records['delta-dependence'].due, '2026-12-15');
  assert.equal(state.records.lipschitz.rating, 'repeat');
  assert.equal(state.records.lipschitz.due, '2026-12-15');
  await open(page, '#lernen/4.1');
  const rows = page.locator('.item-row');
  const badgeFor = async title => rows.filter({ hasText: title }).locator('.mastery').innerText();
  assert.equal(await badgeFor('Die ε-δ-Definition'), 'Im Aufbau');
  assert.equal(await badgeFor('Was darf δ beeinflussen?'), 'Im Aufbau');
  assert.equal(await badgeFor('Von Lipschitz-Stetigkeit zu Stetigkeit'), 'Üben');
  assert.equal(await badgeFor('Ein δ für welche Punkte?'), 'Offen');
  assert.match(await panelText(page), /3 von \d+ VO- und Altfragen bearbeitet/);
  // Neue Sitzung: Frage zeigt die gespeicherte Einstufung, ein neuer Versuch ist möglich.
  await open(page, '#lernen/4.1/continuity-definition');
  assert.equal(await page.locator('.question-meta .mastery').innerText(), 'Im Aufbau');
});

test('Fälligkeit 1 bzw. 3 Kalendertage, Monats-, Jahres- und Schaltjahrwechsel', async ({ page }) => {
  const cases = [
    ['2026-12-31', 'Mit Hilfe', '2027-01-01'],
    ['2026-12-30', 'Selbstständig', '2027-01-02'],
    ['2026-01-30', 'Selbstständig', '2026-02-02'],
    ['2026-02-28', 'Wiederholen', '2026-03-01'],
    ['2028-02-27', 'Selbstständig', '2028-03-01'],
    ['2026-03-29', 'Selbstständig', '2026-04-01'] // Sommerzeitbeginn
  ];
  for (const [day, rating, due] of cases) {
    await setDay(page, day === '2026-03-29' ? at(day, '00:30') : at(day, '23:30'));
    await open(page, '#lernen/4.1/countersequence-card');
    await page.evaluate(key => localStorage.removeItem(key), KEY);
    await reload(page);
    await compareAndRate(page, rating);
    const state = await stored(page);
    assert.equal(state.records['countersequence-card'].due, due, `${day} ${rating}`);
  }
});

test('Fällige Einträge: Abnahmeablauf 1 (Mo Hilfe → Di fällig → Fr erneut), ausgelassene Tage, Versuch vor Fälligkeit', async ({ page }) => {
  await setDay(page, at('2026-12-14')); // Montag
  await open(page, '#lernen/4.1/sequence-forward');
  await btn(page, 'Hinweis anzeigen').click();
  await btn(page, 'Mit Lösung vergleichen').click();
  assert.deepEqual(await ratingOptions(page), ['Mit Hilfe', 'Wiederholen']);
  await btn(page, 'Mit Hilfe').click();
  await open(page, '#wiederholen');
  assert.equal(await dueCount(page), 0);
  assert.match(await panelText(page), /Nächste Wiederholung am 15\.12\.2026/);

  await setDay(page, at('2026-12-15')); // Dienstag
  await reload(page);
  assert.equal(await dueCount(page), 1);
  assert.match(await panelText(page), /Heute ist 1 Frage fällig/);
  await btn(page, 'Wiederholung starten').click();
  assert.equal(await heading(page), 'Hinrichtung mit Hinweisen');
  await btn(page, 'Mit Lösung vergleichen').click();
  assert.deepEqual(await ratingOptions(page), ['Selbstständig', 'Mit Hilfe', 'Wiederholen']);
  await btn(page, 'Selbstständig').click();
  assert.equal((await stored(page)).records['sequence-forward'].due, '2026-12-18'); // Freitag
  await open(page, '#wiederholen');
  assert.equal(await dueCount(page), 0);

  for (const [day, count] of [['2026-12-17', 0], ['2026-12-18', 1], ['2026-12-27', 1], ['2027-01-05', 1]]) {
    await setDay(page, at(day));
    await reload(page);
    assert.equal(await dueCount(page), count, 'fällig am ' + day);
  }
  // Neuer Versuch vor Fälligkeit setzt die Fälligkeit neu.
  await setDay(page, at('2026-12-16'));
  await open(page, '#lernen/4.1/sequence-forward');
  await retry(page);
  await compareAndRate(page, 'Wiederholen');
  assert.equal((await stored(page)).records['sequence-forward'].due, '2026-12-17');
});

test('Wiederholung: älteste Fälligkeit zuerst, Runde umfasst nur die beim Start fälligen IDs', async ({ page }) => {
  await open(page, '#wiederholen');
  await seed(page, { records: {
    lipschitz: record('repeat', '2026-12-12', '2026-12-13'),
    'continuity-definition': record('assisted', '2026-12-10', '2026-12-11'),
    'delta-dependence': record('independent', '2026-12-12', '2026-12-15')
  } });
  await reload(page);
  assert.equal(await dueCount(page), 2);
  await btn(page, 'Wiederholung starten').click();
  assert.equal(await heading(page), 'Die ε-δ-Definition');
  assert.match(await panelText(page), /Frage 1 von 2/);
});

test('Weiterlernen und zuletzt geöffnete Frage pro Kapitel/Abschnitt nach Neuladen', async ({ page }) => {
  await open(page, '#lernen/4.1');
  assert.equal(await link(page, 'Lernen starten').getAttribute('href'), '#lernen/4.1/continuity-definition');
  await open(page, '#lernen/4.1/delta-order-quiz');
  await open(page, '#lernen/4.2');
  const first42 = await link(page, 'Lernen starten').getAttribute('href');
  await page.locator('.item-row').nth(2).click();
  await page.waitForFunction(() => location.hash.split('/').length === 3);
  await page.locator('.question-meta').waitFor();
  const opened42 = page.url().split('#')[1];
  assert.notEqual('#' + opened42, first42);
  await open(page, '');
  // Ohne Hash wird der zuletzt gewählte Abschnitt geöffnet.
  assert.match(await heading(page), /^§ 4\.2 /);
  assert.equal(await link(page, 'Weiterlernen').getAttribute('href'), '#' + opened42);
  await open(page, '#lernen/4.1');
  assert.equal(await link(page, 'Weiterlernen').getAttribute('href'), '#lernen/4.1/delta-order-quiz');
  assert.match(await panelText(page), /Nächste Frage · Ein δ für welche Punkte\?/);
  // Nach Abschluss der gemerkten Frage führt Weiterlernen zum nächsten offenen Eintrag.
  await open(page, '#lernen/4.1/delta-order-quiz');
  await answerQuiz(page, byId.get('delta-order-quiz').correct);
  await open(page, '#lernen/4.1');
  assert.equal(await link(page, 'Weiterlernen').getAttribute('href'), '#lernen/4.1/continuity-definition');
});

test('Hinweise und Mitschrift vor dem Neuladen zählen weiter als Hilfe', async ({ page }) => {
  await open(page, '#lernen/4.1/sequence-forward');
  await btn(page, 'Hinweis anzeigen').click();
  await btn(page, 'Hinweis ausblenden').click();
  await reload(page);
  await btn(page, 'Mit Lösung vergleichen').click();
  assert.deepEqual(await ratingOptions(page), ['Mit Hilfe', 'Wiederholen']);
  await reload(page);
  assert.match(await panelText(page), /Du hast die Lösung schon geöffnet/);
  await btn(page, 'Lösung erneut ansehen').click();
  assert.deepEqual(await ratingOptions(page), ['Mit Hilfe', 'Wiederholen']);

  await open(page, '#lernen/4.1/lipschitz');
  await page.locator('.task-help summary').click();
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('.help-actions a', { hasText: 'Mitschrift öffnen' }).click()
  ]);
  await popup.close();
  await reload(page);
  await btn(page, 'Mit Lösung vergleichen').click();
  assert.deepEqual(await ratingOptions(page), ['Mit Hilfe', 'Wiederholen']);

  await open(page, '#lernen/4.1/delta-dependence');
  await page.locator('.task-help summary').click();
  await btn(page, 'Lösung direkt ansehen').click();
  assert.deepEqual(await ratingOptions(page), ['Wiederholen']);
  await reload(page);
  await btn(page, 'Lösung erneut ansehen').click();
  assert.deepEqual(await ratingOptions(page), ['Wiederholen']);

  // Quiz: Hinweis vor dem Neuladen → richtige Antwort zählt als „Mit Hilfe“.
  await open(page, '#lernen/4.1/sequence-domain-quiz');
  await btn(page, 'Hinweis anzeigen').click();
  await reload(page);
  await answerQuiz(page, byId.get('sequence-domain-quiz').correct);
  assert.equal((await stored(page)).records['sequence-domain-quiz'].rating, 'assisted');
});

test('Quiz: Auswahl bis zum Abschicken gemerkt, erste abgegebene Auswahl zählt, „Ich habe geraten“', async ({ page }) => {
  const quiz = byId.get('delta-order-quiz');
  const wrong = quiz.correct === 0 ? 1 : 0;
  await open(page, '#lernen/4.1/delta-order-quiz');
  await page.locator('.choice-form input[type=radio]').nth(wrong).check();
  await page.locator('.choice-form input[name=guessed]').check();
  await reload(page);
  assert.equal(await page.locator('.choice-form input[type=radio]').nth(wrong).isChecked(), true);
  assert.equal(await page.locator('.choice-form input[name=guessed]').isChecked(), true);
  await page.locator('.choice-form input[name=guessed]').uncheck();
  await btn(page, 'Antwort prüfen').click();
  assert.match(await page.locator('.attempt-result').innerText(), /Falsch/);
  assert.equal(await page.locator('.choice-form').count(), 0);
  let state = await stored(page);
  assert.equal(state.records['delta-order-quiz'].rating, 'repeat');
  assert.equal(state.records['delta-order-quiz'].due, '2026-12-15');
  // Nach Ausblenden und Neuladen ist keine zweite Abgabe im selben Versuch möglich.
  await btn(page, 'Lösung ausblenden').click();
  assert.equal(await page.locator('.choice-form').count(), 0);
  await reload(page);
  assert.equal(await page.locator('.choice-form').count(), 0);
  assert.match(await panelText(page), /schon bearbeitet/);

  // Richtig, aber geraten → Wiederholen (Folgetag).
  const other = byId.get('sequence-negation-quiz');
  await open(page, '#lernen/4.1/sequence-negation-quiz');
  await answerQuiz(page, other.correct, { guessed: true });
  assert.match(await panelText(page), /Richtig geraten/);
  state = await stored(page);
  assert.equal(state.records['sequence-negation-quiz'].rating, 'repeat');
  assert.equal(state.records['sequence-negation-quiz'].due, '2026-12-15');

  // Richtig ohne Hilfe → Selbstständig (3 Tage).
  await open(page, '#lernen/4.1/composition-quiz');
  await answerQuiz(page, byId.get('composition-quiz').correct);
  state = await stored(page);
  assert.equal(state.records['composition-quiz'].rating, 'independent');
  assert.equal(state.records['composition-quiz'].due, '2026-12-17');
});

test('Gleicher Tag: „Erneut versuchen“ nach gesehener Lösung hebt nicht auf „Sicher“ und hält die Folgetagsprüfung', async ({ page }) => {
  const quiz = byId.get('delta-order-quiz');
  const wrong = quiz.correct === 0 ? 1 : 0;
  await open(page, '#lernen/4.1/delta-order-quiz');
  await answerQuiz(page, wrong);
  for (let i = 0; i < 2; i += 1) {
    await btn(page, 'Erneut versuchen').click();
    await answerQuiz(page, quiz.correct);
    assert.match(await panelText(page), /Heute zählt dein erster Versuch/);
  }
  const saved = (await stored(page)).records['delta-order-quiz'];
  assert.notEqual(masteryOf(saved), 'secure', 'zwei Wiederholungen derselben Sitzung dürfen nicht „Sicher“ ergeben');
  assert.equal(saved.due, '2026-12-15', 'die Folgetagsprüfung nach dem Fehler bleibt');
  // An einem neuen Tag zählen selbstständige Erfolge in Folge wie vorgesehen.
  await setDay(page, at('2026-12-15'));
  await open(page, '#lernen/4.1/delta-order-quiz');
  await retry(page);
  await answerQuiz(page, quiz.correct);
  await setDay(page, at('2026-12-18'));
  await open(page, '#lernen/4.1/delta-order-quiz');
  await retry(page);
  await answerQuiz(page, quiz.correct);
  assert.equal(masteryOf((await stored(page)).records['delta-order-quiz']), 'secure');
});

test('Gleicher Tag: nach „Mit Hilfe“ verspricht ein selbstständiger Wiederholversuch nicht „Sicher“', async ({ page }) => {
  await open(page, '#lernen/4.1/continuity-definition');
  await btn(page, 'Hinweis anzeigen').click();
  await compareAndRate(page, 'Mit Hilfe');
  await btn(page, 'Erneut versuchen').click();
  await compareAndRate(page, 'Selbstständig');
  const feedback = await page.locator('.answer-feedback').innerText();
  assert.match(feedback, /Heute zählt dein erster Versuch\. Die Einstufung bleibt „Mit Hilfe“/);
  assert.doesNotMatch(feedback, /Ein weiterer selbstständiger Erfolg/,
    'die gespeicherte Einstufung ist „Mit Hilfe“; ein einziger weiterer Erfolg ergibt nicht „Sicher“');
  // Erster Versuch des Tages selbstständig: der Hinweis auf „Sicher“ bleibt.
  await open(page, '#lernen/4.1/delta-dependence');
  await compareAndRate(page, 'Selbstständig');
  assert.match(await page.locator('.answer-feedback').innerText(), /Ein weiterer selbstständiger Erfolg in Folge ergibt „Sicher“/);
});

function masteryOf(saved) {
  if (!saved) return 'open';
  if (saved.rating === 'repeat') return 'practice';
  const streak = saved.rating === 'independent' ? (saved.independentStreak > 0 ? saved.independentStreak : 1) : 0;
  return streak >= 2 ? 'secure' : 'building';
}

test('Status Offen/Üben/Im Aufbau/Sicher über mehrere Tage', async ({ page }) => {
  const levels = [];
  const badge = () => page.locator('.question-meta .mastery').innerText();
  await open(page, '#lernen/4.1/composition-statement');
  levels.push(await badge());
  await compareAndRate(page, 'Wiederholen');
  levels.push(await badge());
  const steps = [['2026-12-15', 'Mit Hilfe'], ['2026-12-16', 'Selbstständig'], ['2026-12-19', 'Selbstständig'], ['2026-12-22', 'Wiederholen']];
  for (const [day, rating] of steps) {
    await setDay(page, at(day));
    await open(page, '#lernen/4.1/composition-statement');
    await retry(page);
    await compareAndRate(page, rating);
    levels.push(await badge());
  }
  assert.deepEqual(levels, ['Offen', 'Üben', 'Im Aufbau', 'Im Aufbau', 'Sicher', 'Üben']);
  await open(page, '#lernen/4.1');
  assert.equal(await page.locator('.item-row', { hasText: 'Voraussetzungen der Verkettung' }).locator('.mastery').innerText(), 'Üben');
});

test('Zusatzrunde „Fehler noch einmal üben“ ändert die reguläre Fälligkeit nicht und endet', async ({ page }) => {
  const quiz = byId.get('sequence-negation-quiz');
  const wrong = quiz.correct === 0 ? 1 : 0;
  await setDay(page, at('2026-12-20'));
  await open(page, '#wiederholen');
  await seed(page, { records: {
    'sequence-negation-quiz': record('independent', '2026-12-16', '2026-12-19'),
    'composition-quiz': record('independent', '2026-12-16', '2026-12-19'),
    lipschitz: record('assisted', '2026-12-18', '2026-12-19')
  } });
  await reload(page);
  assert.equal(await dueCount(page), 3);
  await btn(page, 'Wiederholung starten').click();
  const seen = [];
  for (let i = 0; i < 3; i += 1) {
    const title = await heading(page);
    seen.push(title);
    if (title === quiz.title) await answerQuiz(page, wrong);
    else if (title === byId.get('composition-quiz').title) await answerQuiz(page, (byId.get('composition-quiz').correct + 1) % byId.get('composition-quiz').options.length);
    else await compareAndRate(page, 'Selbstständig');
    await btn(page, i < 2 ? 'Nächste Frage' : 'Runde abschließen').click();
  }
  const before = (await stored(page)).records;
  assert.equal(before['sequence-negation-quiz'].due, '2026-12-21');
  assert.equal(before.lipschitz.due, '2026-12-23');
  await btn(page, 'Fehler noch einmal üben').click();
  assert.match(await panelText(page), /Frage 1 von 2/);
  // erster Fehler richtig korrigieren, zweiter erneut falsch
  for (let i = 0; i < 2; i += 1) {
    const title = await heading(page);
    const item = allItems.find(entry => entry.title === title && entry.type === 'quiz');
    await answerQuiz(page, i === 0 ? item.correct : (item.correct + 1) % item.options.length);
    await btn(page, i === 0 ? 'Nächste Frage' : 'Runde abschließen').click();
  }
  assert.equal(await heading(page), 'Runde abgeschlossen');
  assert.equal(await btn(page, 'Fehler noch einmal üben').count(), 0, 'Zusatzrunde endet ohne weitere Zusatzrunde');
  const after = (await stored(page)).records;
  assert.deepEqual(after['sequence-negation-quiz'], before['sequence-negation-quiz']);
  assert.deepEqual(after['composition-quiz'], before['composition-quiz']);
  await reload(page);
  assert.equal(await heading(page), 'Runde abgeschlossen');
  await setDay(page, at('2026-12-21'));
  await open(page, '#wiederholen');
  assert.equal(await dueCount(page), 2);
});

test('Zwei gleichzeitig offene Tabs überschreiben einander nicht', async ({ page, context }) => {
  await open(page, '#lernen/4.1/continuity-definition');
  const other = await context.newPage();
  await open(other, '#lernen/4.1/delta-dependence');
  await btn(page, 'Hinweis anzeigen').click(); // Entwurf in Tab A
  await compareAndRate(other, 'Selbstständig'); // Tab B bewertet
  await open(other, '#lernen/4.2');
  await btn(page, 'Mit Lösung vergleichen').click();
  await btn(page, 'Mit Hilfe').click(); // Tab A bewertet
  await open(page, '#lernen/4.1/lipschitz');
  await btn(page, 'Hinweis anzeigen').click(); // Entwurf in A
  await open(other, '#lernen/4.1/composition-statement');
  await compareAndRate(other, 'Wiederholen'); // B bewertet nach A
  const state = await stored(page);
  assert.equal(state.records['delta-dependence']?.rating, 'independent');
  assert.equal(state.records['continuity-definition']?.rating, 'assisted');
  assert.equal(state.records['composition-statement']?.rating, 'repeat');
  assert.equal(state.drafts.lipschitz?.hints, 1);
  assert.equal(state.lastByArea['4.1'], 'composition-statement');
  // Tab A sieht die Bewertung aus Tab B ohne Neuladen.
  await go(page, '#lernen/4.1');
  assert.equal(await page.locator('.item-row', { hasText: 'Voraussetzungen der Verkettung' }).locator('.mastery').innerText(), 'Üben');
  await other.close();
});

test('Zwei Tabs mit derselben Frage: Hilfe aus dem anderen Tab bleibt für den Versuch berücksichtigt', async ({ page, context }) => {
  await open(page, '#lernen/4.1/sequence-forward');
  const other = await context.newPage();
  await open(other, '#lernen/4.1/sequence-forward');
  await btn(other, 'Hinweis anzeigen').click(); // Hilfe in Tab B
  await btn(page, 'Mit Lösung vergleichen').click(); // Tab A war schon offen und vergleicht
  assert.deepEqual(await ratingOptions(page), ['Mit Hilfe', 'Wiederholen'], 'Hinweis aus Tab B zählt');
  const draft = (await stored(page)).drafts['sequence-forward'];
  assert.equal(draft?.hints, 1, 'Tab A überschreibt den Hinweis aus Tab B nicht');
  assert.equal(draft?.reveal, 'compare');
  // Umgekehrt: direkt angesehene Lösung in Tab A erlaubt in Tab B nur „Wiederholen“.
  await open(page, '#lernen/4.1/lipschitz');
  await open(other, '#lernen/4.1/lipschitz');
  await page.locator('.task-help summary').click();
  await btn(page, 'Lösung direkt ansehen').click();
  await btn(other, 'Mit Lösung vergleichen').click();
  assert.deepEqual(await ratingOptions(other), ['Wiederholen']);
  await other.close();
});

test('Quiz-Wertung übernimmt einen späteren Hinweis aus dem zweiten Tab', async ({ page, context }) => {
  const id = 'la-unabhaengigkeit-set-familie';
  const url = BASE + 'lineare-algebra-1/#lernen/3.2/' + id;
  const other = await context.newPage();
  for (const tab of [page, other]) { await tab.goto(url); await ready(tab); }
  await page.locator('.choice-form input[type=radio]').nth(2).check();
  await btn(other, 'Hinweis anzeigen').click();
  await btn(page, 'Antwort prüfen').click();
  assert.match(await page.locator('.attempt-result').innerText(), /Richtig/);
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-la1-v1')));
  assert.equal(state.records[id]?.rating, 'assisted');
});

test('Selbsteinstufung berücksichtigt eine später im zweiten Tab geöffnete Lösung', async ({ page, context }) => {
  const hash = '#lernen/4.1/continuity-definition';
  const other = await context.newPage();
  await open(page, hash);
  await open(other, hash);
  await btn(page, 'Mit Lösung vergleichen').click();
  assert.ok((await ratingOptions(page)).includes('Selbstständig'));
  await other.locator('.task-help summary').click();
  await btn(other, 'Lösung direkt ansehen').click();
  await btn(page, 'Selbstständig').click();
  assert.deepEqual(await ratingOptions(page), ['Wiederholen']);
  assert.match(await page.locator('.assessment .notice').innerText(), /anderen Tab/);
  assert.equal((await stored(page)).records['continuity-definition'], undefined);
  await btn(page, 'Wiederholen').click();
  assert.equal((await stored(page)).records['continuity-definition'].rating, 'repeat');
});

test('Ein späterer Quizentwurf aus einem alten Tab verdeckt das Ergebnis nach Neuladen nicht', async ({ page, context }) => {
  const id = 'la-unabhaengigkeit-set-familie';
  const url = BASE + 'lineare-algebra-1/#lernen/3.2/' + id;
  const other = await context.newPage();
  for (const tab of [page, other]) { await tab.goto(url); await ready(tab); }
  await answerQuiz(page, 2);
  await other.getByRole('checkbox', { name: 'Ich habe geraten' }).click();
  await other.locator('.attempt-superseded').waitFor();
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-la1-v1')));
  assert.equal((await state()).drafts[id], undefined);
  assert.equal((await state()).records[id].rating, 'independent');
  await btn(other, 'Erneut versuchen').click();
  await other.locator('.choice-form input[type=radio]').nth(0).check();
  assert.equal((await state()).drafts[id]?.choice, 0);
  await reload(page);
  await btn(page, 'Antwort ansehen').click();
  assert.match(await page.locator('.attempt-result').innerText(), /Richtig/);
});

test('Ältere parallele Abgabe behält die bewertete Frage und erlaubt einen bewussten neuen Versuch', async ({ page, context }) => {
  const id = 'la-unabhaengigkeit-set-familie';
  const url = BASE + 'lineare-algebra-1/#lernen/3.2/' + id;
  const state = tab => tab.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-la1-v1')));
  const other = await context.newPage();
  for (const tab of [page, other]) { await tab.goto(url); await ready(tab); }
  await other.locator('.choice-form input[type=radio]').nth(0).check();
  await answerQuiz(page, 2);
  const first = (await state(page)).records[id];
  await btn(other, 'Antwort prüfen').click();
  await other.locator('.attempt-superseded').waitFor();
  assert.deepEqual((await state(other)).records[id], first);
  await btn(other, 'Erneut versuchen').click();
  await answerQuiz(other, 0);
  assert.equal((await state(other)).records[id].rating, 'repeat');
});

test('Beschädigter Lernstand: kein Absturz, Hinweis erscheint, neue Versuche werden wieder gespeichert', async ({ page, errors }) => {
  await open(page, '#lernen/4.1');
  for (const raw of ['{kaputt', 'null', '{"version":1,"records":[],"drafts":{}}', '"x"']) {
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [KEY, raw]);
    await reload(page);
    assert.equal(await page.locator('#storage-status').isVisible(), true, 'Hinweis bei ' + raw);
    assert.match(await page.locator('#storage-status').innerText(), /nicht lesbar.*wieder gespeichert/);
    assert.match(await heading(page), /§ 4\.1/);
  }
  await open(page, '#lernen/4.1/continuity-definition');
  await compareAndRate(page, 'Selbstständig');
  await reload(page);
  const state = await stored(page);
  assert.equal(state?.records?.['continuity-definition']?.rating, 'independent', 'Versuch nach beschädigtem Speicher bleibt erhalten');
  assert.equal(await page.locator('#storage-status').isVisible(), false);
  // Der beschädigte Rohwert wird gesichert und nicht stillschweigend verworfen.
  const backup = await page.evaluate(key => localStorage.getItem(key + '-defekt'), KEY);
  assert.equal(backup, '"x"');
  // Einzelne ungültige Einträge werden verworfen, gültige bleiben.
  await seed(page, { records: { lipschitz: { rating: 'gut', due: 'morgen' }, 'delta-dependence': record('assisted', '2026-12-13', '2026-12-14') },
    drafts: { 'sequence-forward': { hints: 99, source: 'ja', reveal: 'x' } }, lastId: 'gibt-es-nicht', lastByArea: { '4.1': 'transfer-01', x: 1 } });
  await open(page, '#lernen/4.1/sequence-forward');
  assert.equal(await page.locator('#storage-status').isVisible(), false);
  await btn(page, 'Hinweis anzeigen').click();
  assert.equal(await page.locator('#question-hints h3').count(), 2, 'Entwurf mit hints:99 wird auf vorhandene Hinweise begrenzt');
  assert.equal(errors.length, 0, errors.join('\n'));
});

test('Blockierter Speicher (SecurityError): kein Absturz, Hinweis, Bedienung in der Sitzung', async ({ browser }) => {
  const { context, errors } = await newContext(browser, { init: () => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blockiert', 'SecurityError'); } });
  } });
  const page = await context.newPage();
  await open(page, '#lernen/4.1/continuity-definition');
  assert.equal(await page.locator('#storage-status').isVisible(), true);
  assert.match(await page.locator('#storage-status').innerText(), /bis zum Verlassen der Seite/);
  await compareAndRate(page, 'Selbstständig');
  await go(page, '#lernen/4.1');
  assert.equal(await page.locator('.item-row', { hasText: 'Die ε-δ-Definition' }).locator('.mastery').innerText(), 'Im Aufbau');
  assert.equal(await page.locator('#storage-status').isVisible(), true);
  await page.locator('.theme-btn').click();
  assert.equal(errors.length, 0, errors.join('\n'));
  await context.close();
});

test('Speicher voll (setItem wirft): Hinweis, Fortschritt bleibt in der Sitzung, später nachgeholt', async ({ page }) => {
  await open(page, '#lernen/4.1/continuity-definition');
  await page.evaluate(() => {
    window.__setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function () { throw new DOMException('voll', 'QuotaExceededError'); };
  });
  await compareAndRate(page, 'Selbstständig');
  assert.equal(await page.locator('#storage-status').isVisible(), true);
  assert.match(await page.locator('#storage-status').innerText(), /nicht über das Verlassen/);
  await page.evaluate(() => { Storage.prototype.setItem = window.__setItem; });
  await go(page, '#lernen/4.1/delta-dependence');
  const state = await stored(page);
  assert.equal(state.records['continuity-definition'].rating, 'independent', 'ausstehende Änderung wird beim nächsten Speichern nachgeholt');
  assert.equal(await page.locator('#storage-status').isVisible(), false);
});

test('Lernformat-Auswahl wird gemerkt', async ({ page }) => {
  await open(page, '#lernen/4.1');
  await page.selectOption('#learning-format', 'quiz');
  await reload(page);
  assert.equal(await page.locator('#learning-format').inputValue(), 'quiz');
  const types = await page.locator('.item-row .item-meta').allInnerTexts();
  assert.ok(types.length > 0 && types.every(type => type === 'Quiz'), types.join(','));
  await open(page, '#lernen/4.2');
  assert.equal(await page.locator('#learning-format').inputValue(), 'quiz');
});

test('Altfragenrunde behält Position bei Neuladen und Zurück/Vor', async ({ page }) => {
  await open(page, '#altfragen');
  await page.locator('.exam-groups li').first().getByRole('button').click();
  await btn(page, 'Nächste Frage').click();
  await btn(page, 'Nächste Frage').click();
  const title = await heading(page);
  assert.match(await panelText(page), /Frage 3 von/);
  await reload(page);
  assert.equal(await heading(page), title);
  assert.match(await panelText(page), /Frage 3 von/);
  await page.goBack();
  await page.waitForFunction(() => location.hash === '#altfragen');
  assert.equal(await heading(page), 'Altfragen');
  await page.goForward();
  await page.waitForFunction(() => location.hash === '#altfragen/runde');
  await page.waitForTimeout(50);
  assert.equal(await heading(page), title);
  // Zurück zu einer Lernfrage und wieder vor
  await go(page, '#lernen/4.1/lipschitz');
  await page.goBack();
  await page.waitForFunction(() => location.hash === '#altfragen/runde');
  await page.waitForTimeout(50);
  assert.equal(await heading(page), title);
});

test('Wiederholungsrunde behält Position und bewertete Antworten bei Neuladen und Zurück/Vor', async ({ page }) => {
  await open(page, '#wiederholen');
  await seed(page, { records: {
    lipschitz: record('repeat', '2026-12-12', '2026-12-13'),
    'continuity-definition': record('assisted', '2026-12-10', '2026-12-11'),
    'delta-dependence': record('independent', '2026-12-10', '2026-12-13')
  } });
  await reload(page);
  await btn(page, 'Wiederholung starten').click();
  await compareAndRate(page, 'Selbstständig');
  await btn(page, 'Nächste Frage').click();
  await btn(page, 'Hinweis anzeigen').click();
  const title = await heading(page);
  await reload(page);
  assert.equal(await heading(page), title);
  assert.match(await panelText(page), /Frage 2 von 3/);
  await btn(page, 'Mit Lösung vergleichen').click();
  assert.deepEqual(await ratingOptions(page), ['Mit Hilfe', 'Wiederholen']);
  await btn(page, 'Vorherige Frage').click();
  assert.match(await panelText(page), /schon bearbeitet/);
  await page.goBack();
  await page.waitForFunction(() => location.hash === '#wiederholen');
  await page.goForward();
  await page.waitForFunction(() => location.hash === '#wiederholen/runde');
  await page.waitForTimeout(50);
  assert.match(await panelText(page), /Frage 1 von 3/);
});

test('Einträge aus analysis-1-4-1.json (voSection nur am Objekt) erscheinen in § 4.1', async ({ page }) => {
  await open(page, '#lernen/4.1');
  const titles = await page.locator('.item-row .item-name').allInnerTexts();
  const expected = pilotFile.items.filter(item => !item.reserved).map(item => item.title);
  assert.equal(expected.length, 15);
  for (const title of expected) assert.ok(titles.some(text => text.includes(title)), 'fehlt in § 4.1: ' + title);
  await open(page, '#lernen/4');
  assert.match(await page.locator('.item-row', { hasText: 'Stetigkeit und Folgenkriterium' }).innerText(), /21 Fragen/);
});

test('Transferprobe (reserved) bleibt außerhalb von Weiterlernen, Fälligkeit und Vorschlägen', async ({ page }) => {
  const regular41 = allItems.filter(item => item.voSection?.startsWith('4.1') && !item.reserved).map(item => item.id);
  await open(page, '#lernen/4.1');
  await seed(page, { records: Object.fromEntries(regular41.slice(1).map(id => [id, record('independent', '2026-12-14', '2026-12-17')])) });
  await reload(page);
  assert.equal(await link(page, 'Weiterlernen').getAttribute('href'), '#lernen/4.1/' + regular41[0]);
  await page.locator('#study-panel a', { hasText: 'Transferprobe' }).click();
  await page.waitForFunction(() => location.hash.endsWith('transfer-01'));
  await page.waitForTimeout(50);
  assert.equal(await page.locator('#intro').isHidden(), true, 'neutrale Ansicht');
  assert.equal(await page.title(), 'Transferprobe · math.grazer.net');
  assert.equal(await page.locator('#outline').isHidden(), true);
  assert.doesNotMatch(await panelText(page), /§ 4\.1|Folgenkriterium|Abschnitt 4\.1/);
  await btn(page, 'Hinweis anzeigen').click();
  await reload(page);
  await open(page, '#lernen/4.1');
  assert.equal(await link(page, 'Weiterlernen').getAttribute('href'), '#lernen/4.1/' + regular41[0]);
  const state = await stored(page);
  assert.notEqual(state.lastId, 'transfer-01');
  assert.notEqual(state.lastByArea['4.1'], 'transfer-01');
  assert.equal(state.drafts['transfer-01']?.hints, 1, 'Hilfe bei der Transferprobe wird gemerkt');
  // Alle regulären erledigt: „Noch einmal üben“ zeigt nicht auf die Transferprobe.
  await seed(page, { records: Object.fromEntries(regular41.map(id => [id, record('independent', '2026-12-14', '2026-12-17')])) });
  await reload(page);
  const again = await link(page, 'Noch einmal üben').getAttribute('href');
  assert.ok(!again.includes('transfer-01'));
  await open(page, '#wiederholen');
  assert.equal(await dueCount(page), 0);
});

test('Fortschrittsbalken: Gesamt, Kapitel und Abschnitt zeigen den Lernstand', async ({ page }) => {
  const ids = allItems.filter(item => item.voSection === '4.1' && !item.reserved && !item.bank).slice(0, 2).map(item => item.id);
  const records = Object.fromEntries(ids.map((id, i) => [id, record(i ? 'assisted' : 'independent', '2026-12-13', '2026-12-16', i ? 0 : 2)]));
  await open(page, '#lernen/4.1');
  await seed(page, { records, lastArea: '4.1' });
  await reload(page);
  const total = allItems.filter(item => !item.reserved).length;
  const overall = await page.locator('#overall-progress .progress-label').innerText();
  assert.match(overall, new RegExp(`2 von ${total} bearbeitet`), overall);
  assert.equal(await page.locator('#overall-progress .seg-secure').count(), 1);
  assert.equal(await page.locator('#overall-progress .seg-building').count(), 1);
  const area = await page.locator('#study-panel .progress-area .progress-label').innerText();
  assert.match(area, /2 von \d+ bearbeitet/, area);
  assert.equal(await page.locator('.chapter-progress .seg').count() >= 2, true);
  await page.goto(BASE + '#altfragen'); await ready(page);
  assert.ok(await page.locator('.exam-groups .progress-mini').count() > 0);
});

test('Jede Probeklausur öffnet alle Aufgaben der Gruppe in der vorgegebenen Reihenfolge', async ({page}) => {
  for (const [base, count] of [[BASE, 4], [BASE + 'lineare-algebra-1/', 3]]) {
    await page.goto(base + '#altfragen');
    await ready(page);
    const links = await page.locator('.exam-groups a.primary').evaluateAll(nodes => nodes.map(n => n.href));
    assert.equal(links.length, count);
    for (const url of links) {
      await page.goto(url);
      await page.locator('#paper article').first().waitFor();
      const ids = await page.locator('#paper article').evaluateAll(nodes => nodes.map(n => n.dataset.questionId));
      assert.deepEqual(ids, new URL(url).searchParams.get('ids').split(','));
      await page.selectOption('#count', 'one');
      await page.selectOption('#pick', ids.at(-1));
      assert.equal(await page.locator('#paper article').getAttribute('data-question-id'), ids.at(-1));
      await page.selectOption('#count', 'all');
      assert.equal(await page.locator('#paper article').count(), ids.length);
    }
  }
});

test('Probeklausur: Zeit, Abgabe, Selbstbewertung, Ergebnis und Fortsetzen nach Neuladen', async ({ page }) => {
  const exam = curriculum.exams[0];
  const items = allItems.filter(item => item.bank === exam.id);
  const max = items.reduce((a, item) => a + item.points, 0);
  await open(page, '#altfragen');
  await go(page, '#selbsttest/' + exam.id);
  await page.locator('#study-panel h2').filter({ hasText: 'Probeklausur' }).waitFor();
  await page.locator('input[name=probe-time][value="60"]').check();
  await btn(page, 'Probeklausur starten').click();
  assert.match(await page.locator('.probe-clock').innerText(), /Restzeit (1:00:00|59:\d\d)/);
  assert.equal(await page.locator('.probe-task').count(), items.length);
  assert.equal(await page.locator('#study-panel .solution').count(), 0, 'keine Lösung beim Schreiben');
  await btn(page, 'Nächste Aufgabe').click();
  await reload(page);
  assert.match(await page.locator('.probe-task-view h3').innerText(), new RegExp(items[1].title.split(' · ')[0]));
  page.once('dialog', d => d.accept());
  await btn(page, 'Abgeben und bewerten').click();
  await page.locator('.probe-score').waitFor();
  assert.equal(await page.locator('#study-panel .solution').count(), 1);
  // alle Aufgaben bewerten: volle Punkte für die erste, 0 für den Rest
  for (let i = 0; i < items.length; i++) {
    const current = await page.locator('.probe-task-view h3').innerText();
    const item = items.find(entry => entry.title === current);
    await page.locator('.probe-point').filter({ hasText: new RegExp('^' + (i === 0 ? String(item.points) : '0') + '$') }).click();
  }
  await page.locator('.probe-total').waitFor();
  const first = items.find(Boolean);
  assert.match(await page.locator('.probe-total').innerText(), new RegExp(`von ${max} Punkten`));
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-exams-v1')));
  assert.equal(saved.active, null);
  assert.equal(saved.history.length, 1);
  assert.equal(saved.history[0].max, max);
  assert.ok(saved.history[0].total > 0 && saved.history[0].total <= max);
  await page.goto(BASE + '#altfragen'); await ready(page);
  assert.match(await panelText(page), /Letzte Probeklausur: .* von \d+ Punkten/);
  // Lernstand der regulären Fragen bleibt unberührt
  const progress = await stored(page);
  assert.ok(!progress || !items.some(item => progress.records?.[item.id]));
});

test('Probeklausur bleibt bei Speicherfehler im Tab und überschreibt keine andere Sitzung', async ({ page, context }) => {
  await page.addInitScript(() => {
    const originalSet = Storage.prototype.setItem;
    window.examStorageBlocked = true;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'mgn-learn-exams-v1' && window.examStorageBlocked) throw new DOMException('voll', 'QuotaExceededError');
      originalSet.call(this, key, value);
    };
  });
  const exam = curriculum.exams[0];
  const items = allItems.filter(item => item.bank === exam.id);
  await open(page, '#selbsttest/' + exam.id);
  await btn(page, 'Probeklausur starten').click();
  await page.locator('.probe-clock').waitFor();
  assert.match(await panelText(page), /Beim Neuladen geht der aktuelle Stand verloren/);
  await btn(page, 'Nächste Aufgabe').click();
  assert.equal(await page.locator('.probe-task-view h3').innerText(), items[1].title);
  await go(page, '#altfragen');
  await link(page, 'Probeklausur · ' + exam.title).waitFor();
  assert.equal(await page.locator('.exam-groups a[href^="#selbsttest/"]').count(), 0);
  await go(page, '#selbsttest/' + exam.id);
  await page.locator('.probe-clock').waitFor();
  assert.equal(await page.locator('.probe-task-view h3').innerText(), items[1].title);
  assert.equal(await page.evaluate(() => localStorage.getItem('mgn-learn-exams-v1')), null);

  const other = await context.newPage();
  await open(other, '#selbsttest/' + exam.id);
  await btn(other, 'Probeklausur starten').click();
  const saved = await other.evaluate(() => localStorage.getItem('mgn-learn-exams-v1'));
  assert.ok(saved);
  await page.evaluate(() => { window.examStorageBlocked = false; });
  await btn(page, 'Nächste Aufgabe').click();
  assert.equal(await page.locator('.probe-task-view h3').innerText(), items[2].title);
  assert.equal(await other.evaluate(() => localStorage.getItem('mgn-learn-exams-v1')), saved);
});

test('Probeklausur addiert Bewertungen aus zwei Tabs und verwendet den Originalschlüssel', async ({ page, context }) => {
  const exam = curriculum.exams[0];
  const items = allItems.filter(item => item.bank === exam.id);
  const hash = '#selbsttest/' + exam.id;
  const readAttempt = tab => tab.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-exams-v1')));
  const mark = (tab, points) => tab.locator('.probe-score').getByRole('button', { name: String(points), exact: true }).click();

  await open(page, hash);
  await btn(page, 'Probeklausur starten').click();
  page.once('dialog', dialog => dialog.accept());
  await btn(page, 'Abgeben und bewerten').click();
  await page.locator('.probe-score').waitFor();

  const other = await context.newPage();
  await open(other, hash);
  await btn(other, 'Nächste Aufgabe').click();
  await mark(page, 1);
  await mark(other, 1);
  assert.deepEqual((await readAttempt(other)).active.points, { [items[0].id]: 1, [items[1].id]: 1 });

  let remaining = 16;
  for (const item of items.slice(2)) {
    assert.equal(await other.locator('.probe-task-view h3').innerText(), item.title);
    const points = Math.min(remaining, item.points);
    await mark(other, points);
    remaining -= points;
  }
  assert.equal(remaining, 0);
  assert.match(await panelText(other), /Note laut Klausurschlüssel: Genügend \(4\)/);
  assert.equal((await readAttempt(other)).history.at(-1).total, 18);

  await mark(page, 2);
  const completed = await readAttempt(other);
  assert.equal(completed.active, null);
  assert.equal(completed.history.at(-1).total, 18);
  assert.equal(completed.history.length, 1);
});

test('Probeklausur: abgelaufene Zeit gibt automatisch ab', async ({ page }) => {
  const exam = curriculum.exams[0];
  await open(page, '#altfragen');
  const now = at('2026-12-14').getTime();
  await page.evaluate(([key, value]) => localStorage.setItem(key, value),
    ['mgn-learn-exams-v1', JSON.stringify({ version: 1, history: [], active: { examId: exam.id, startedAt: now - 3600e3, deadline: now - 1000, index: 0, phase: 'write', points: {} } })]);
  await go(page, '#selbsttest/' + exam.id);
  await page.locator('.probe-score').waitFor({ timeout: 3000 });
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-exams-v1')));
  assert.equal(saved.active.phase, 'grade');
  assert.equal(saved.active.timeUp, true);
});

test('Hell/Dunkel-Umschaltung wird gemerkt', async ({ page }) => {
  await open(page, '#lernen/4.1');
  const before = await page.evaluate(() => document.documentElement.dataset.theme ?? '');
  await page.locator('.theme-btn').click();
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  assert.notEqual(after, before);
  await reload(page);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), after);
  assert.equal(await page.locator('.theme-btn').getAttribute('aria-pressed'), String(after === 'dark'));
});

test('Lineare Algebra nutzt die gemeinsame Lernoberfläche und speichert getrennt von Analysis', async ({ page }) => {
  await open(page, '#lernen/4.1/continuity-definition');
  await compareAndRate(page, 'Selbstständig');
  const analysis = await stored(page);

  await page.setViewportSize({ width: 360, height: 800 });
  const la = BASE + 'lineare-algebra-1/';
  await page.goto(la);
  await ready(page);
  assert.equal(await heading(page), 'Kapitel 1 · Was ist Lineare Algebra?');
  assert.equal(new URL(page.url()).hash, '#lernen/kapitel-1');
  const chapters = page.locator('#chapter-select');
  assert.deepEqual((await chapters.locator('option').allTextContents()).map(text => text.split(' · ')[0]),
    ['1', '2', '3', '4', '5', '6']);
  await chapters.selectOption('3');
  await page.getByRole('heading', { name: 'Kapitel 4 · Vektorräume und Moduln' }).waitFor();
  await page.getByRole('link', { name: /^4\.1 Untervektorräume/ }).click();
  await page.getByRole('heading', { name: '§ 4.1 · Untervektorräume' }).waitFor();
  assert.equal(new URL(page.url()).hash, '#lernen/kapitel-4.1');
  assert.equal(await page.locator('#study-panel .back-link').getAttribute('href'), '#lernen/kapitel-4');
  await page.goto(la + '#lernen/0');
  await page.getByRole('heading', { name: 'Kapitel 1 · Was ist Lineare Algebra?' }).waitFor();
  assert.equal(new URL(page.url()).hash, '#lernen/kapitel-1');
  await page.getByRole('link', { name: /Lineare Modelle und ihre Geometrie/ }).click();
  await page.getByRole('heading', { name: 'Lineare Modelle und ihre Geometrie' }).waitFor();
  assert.equal(await page.locator('.solution').count(), 0);

  await page.getByRole('button', { name: /Fragenübersicht öffnen/ }).click();
  const picker = page.getByRole('dialog', { name: 'Fragenübersicht' });
  assert.equal(await picker.isVisible(), true);
  await picker.getByLabel('Nummer oder Titel').fill('2');
  await picker.getByLabel('Nummer oder Titel').press('Enter');
  await page.getByRole('heading', { name: 'Aus Bedingungen ein Gleichungssystem bilden' }).waitFor();
  assert.equal(await picker.count(), 0);
  await link(page, 'Vorherige Frage').click();
  await page.getByRole('heading', { name: 'Lineare Modelle und ihre Geometrie' }).waitFor();

  await btn(page, 'Mit Lösung vergleichen').click();
  assert.equal(await page.locator('.solution a').getAttribute('href'), '/lineare-algebra-1/#was-ist-lineare-algebra');
  await btn(page, 'Lösung ausblenden').click();
  assert.equal(await page.locator('.solution').count(), 0);
  await btn(page, 'Lösung erneut ansehen').click();
  await btn(page, 'Selbstständig').click();
  await page.locator('.attempt-result').waitFor();
  await reload(page);
  assert.equal(await heading(page), 'Lineare Modelle und ihre Geometrie');
  const laProgress = await page.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-la1-v1')));
  assert.equal(laProgress.records['la-grundidee-lineare-algebra'].rating, 'independent');
  assert.match(await page.locator('#overall-progress .progress-label').innerText(), /1 von \d+ bearbeitet/);
  await page.goto(la + '#lernen/0/la-grundidee-lineare-algebra');
  await page.waitForFunction(() => location.hash === '#lernen/kapitel-1/la-grundidee-lineare-algebra');
  assert.equal(await heading(page), 'Lineare Modelle und ihre Geometrie');
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('mgn-learn-la1-v1')).records),
    laProgress.records);
  assert.deepEqual(await stored(page), analysis);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

  await page.getByRole('link', { name: 'Prüfungsfragen', exact: true }).click();
  await page.getByRole('heading', { name: 'Prüfungsfragen', exact: true }).waitFor();
  assert.equal(await page.getByRole('link', { name: /^Probeklausur · / }).count(), 3);
  await page.goto(la + '#probeklausur/la-pruefung-grundlagen');
  await page.locator('#paper article').first().waitFor();
  assert.equal(await page.locator('#paper article').count(), 8);
  await page.locator('#back').click();
  await ready(page);
  await page.getByRole('button', { name: /^Fragen starten · / }).first().click();
  assert.equal(await link(page, '‹ Zu den Prüfungsfragen').isVisible(), true);
  const pdf = await page.getByRole('link', { name: 'Alle Fragen als PDF' }).getAttribute('href');
  const response = await page.request.get(new URL(pdf, la).href);
  assert.equal(response.ok(), true);
  assert.equal((await response.body()).subarray(0, 5).toString(), '%PDF-');
});

test('Fragenfinder scrollt auch bei geringer Höhe bis zu den Fragen', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 265 });
  await page.goto(BASE + 'lineare-algebra-1/#lernen/3/la-unabhaengigkeit-set-familie');
  await ready(page);
  await page.getByRole('button', { name: /Fragenübersicht öffnen/ }).click();
  const picker = page.getByRole('dialog', { name: 'Fragenübersicht' });
  assert.equal(await picker.evaluate(element => {
    const list = element.querySelector('.question-picker-results');
    return element.scrollHeight > element.clientHeight &&
      list.clientHeight >= list.querySelector('.question-picker-row').clientHeight;
  }), true);
  const first = picker.locator('.question-picker-row').first();
  const position = await first.locator('.number-label').innerText();
  await first.click();
  await page.getByRole('button', { name: new RegExp('^Frage ' + position + ' von 74') }).waitFor();
  assert.equal(await picker.count(), 0);
});

test('Quiz-Anweisung nutzt die verfügbare Breite und Antwortoptionen bleiben untereinander', async ({ page }) => {
  for (const width of [393, 1100]) {
    const { height } = page.viewportSize();
    await page.setViewportSize({ width, height });
    await page.goto(BASE + 'lineare-algebra-1/#altfragen');
    await ready(page);
    await page.getByRole('button', { name: /Fragen starten · Vektorräume, Basen und Gauß-Verfahren/ }).click();
    const group = page.getByRole('group', { name: 'Wähle die passendste Antwort.' });
    await group.waitFor();
    const layout = await group.evaluate(fieldset => {
      const legend = fieldset.querySelector('legend');
      const range = document.createRange();
      range.selectNodeContents(legend);
      const options = [...fieldset.querySelectorAll('label.option')];
      return {
        fullWidth: Math.abs(legend.clientWidth - fieldset.clientWidth) <= 1,
        lines: new Set([...range.getClientRects()].map(rect => Math.round(rect.top))).size,
        optionRows: new Set(options.map(option => Math.round(option.getBoundingClientRect().top))).size
      };
    });
    assert.deepEqual(layout, { fullWidth: true, lines: 1, optionRows: 3 });
  }
});

// ---------- Ausführung ----------
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
await ensureServer();
const browser = await chromium.launch({ executablePath: process.env.LEARN_TEST_BROWSER });
let failed = 0;
for (const { name, fn } of tests) {
  if (only && !name.includes(only)) continue;
  const { context, errors } = await newContext(browser);
  const page = await context.newPage();
  const started = Date.now();
  try {
    await fn({ page, context, browser, errors });
    const unexpected = errors.filter(error => !/blockiert|voll/.test(error));
    assert.equal(unexpected.length, 0, 'Konsolenfehler:\n' + unexpected.join('\n'));
    console.log(`ok    ${name} (${Date.now() - started} ms)`);
  } catch (error) {
    failed += 1;
    console.log(`FEHLER ${name}\n       ${String(error.message).split('\n').join('\n       ')}`);
  } finally {
    await context.close();
  }
}
await browser.close();
server?.kill();
console.log(failed ? `\n${failed} Test(s) gescheitert.` : '\nAlle Tests bestanden.');
process.exit(failed ? 1 : 0);
