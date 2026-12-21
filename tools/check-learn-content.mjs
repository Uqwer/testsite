#!/usr/bin/env node
// Strukturprüfung der Lernfragen: JSON, IDs, Pflichtfelder, Quellenanker,
// Abschnittszuordnung und KaTeX-Formeln. Aufruf: node tools/check-learn-content.mjs [Curriculum-Dateiname]
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = existsSync(join(root, 'docs/learn')) ? join(root, 'docs') : root;
const learn = join(site, 'learn');
const require = createRequire(import.meta.url);
const katex = require(join(learn, 'vendor/katex-0.16.11/katex.min.js'));

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const manifest = process.argv[2] ?? 'vo-kapitel.json';
const curriculum = JSON.parse(readFileSync(join(learn, 'content', manifest), 'utf8'));
const notes = readFileSync(join(site, curriculum.sourcePath ?? '/analysis-1/', 'index.html'), 'utf8');
const anchors = new Set([...notes.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
const notesNumbers = new Map([...notes.matchAll(/<h[12] data-number="([^"]+)" id="([^"]+)"/g)]
  .map(([, number, anchor]) => [anchor, number]));

const sections = new Map();
const visibleNumbers = new Set();
function checkArea(area, label) {
  const number = area.displayNumber ?? area.number;
  sections.set(area.number, area);
  if (!anchors.has(area.anchor)) err(label + number, `Anker fehlt: ${area.anchor}`);
  if (area.displayNumber && notesNumbers.get(area.anchor) !== number) {
    err(label + number, `Nummer stimmt nicht mit der Mitschrift überein: ${area.anchor}`);
  }
  if (visibleNumbers.has(number)) err(label + number, 'Doppelte sichtbare Nummer');
  visibleNumbers.add(number);
}
for (const chapter of curriculum.chapters) {
  checkArea(chapter, 'Kapitel ');
  for (const section of chapter.sections ?? []) {
    checkArea(section, '§ ');
  }
}

const examIds = new Set((curriculum.exams ?? []).map(exam => exam.id));
const ids = new Map();
const items = [];
for (const file of curriculum.contentFiles) {
  let data;
  try {
    data = JSON.parse(readFileSync(join(learn, 'content', file), 'utf8'));
  } catch (e) {
    err(file, 'JSON nicht lesbar: ' + e.message);
    continue;
  }
  const list = Array.isArray(data) ? data : data.items ?? [];
  if (!Array.isArray(data) && data.source && !anchors.has(data.source)) err(file, `Modulquelle fehlt: ${data.source}`);
  const inherited = Array.isArray(data) ? undefined : data.voSection;
  for (const item of list) items.push({ file, item: inherited && !item.voSection && !item.bank ? { ...item, voSection: inherited } : item });
}

function checkMath(where, text) {
  if (typeof text !== 'string') return;
  const re = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$/g;
  let m;
  let rest = text;
  while ((m = re.exec(text))) {
    const tex = m[1] ?? m[2] ?? m[3];
    const display = m[1] === undefined;
    try {
      katex.renderToString(tex, { throwOnError: true, displayMode: display, trust: false, strict: 'ignore' });
    } catch (e) {
      err(where, `KaTeX: ${e.message.split('\n')[0]} in „${tex.slice(0, 80)}“`);
    }
    rest = rest.replace(m[0], '');
  }
  if (/\\\(|\\\)|\\\[|\\\]/.test(rest)) err(where, 'unpaarige Formelbegrenzer');
  if (/(^|[^\\])\$[^$]/.test(rest) && /\\[a-zA-Z]+/.test(rest)) warn(where, 'TeX-Befehl außerhalb einer Formel?');
}

function walkStrings(where, value) {
  if (typeof value === 'string') checkMath(where, value);
  else if (Array.isArray(value)) value.forEach((v, i) => walkStrings(`${where}[${i}]`, v));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walkStrings(`${where}.${k}`, v);
}

const perSection = new Map();
for (const { file, item } of items) {
  const where = `${file} ${item.id ?? '(ohne id)'}`;
  if (!item.id) err(where, 'id fehlt');
  else if (ids.has(item.id)) err(where, `doppelte id (auch in ${ids.get(item.id)})`);
  else ids.set(item.id, file);
  for (const field of ['type', 'title', 'question', 'solution', 'hints']) {
    if (item[field] === undefined || item[field] === '' || (Array.isArray(item[field]) && !item[field].length)) err(where, `Pflichtfeld fehlt: ${field}`);
  }
  if (!['card', 'quiz', 'proof'].includes(item.type)) err(where, `unbekannter Typ ${item.type}`);
  if (item.type === 'quiz') {
    if (!Array.isArray(item.options) || item.options.length < 2) err(where, 'Quiz ohne Optionen');
    else if (!Number.isInteger(item.correct) || item.correct < 0 || item.correct >= item.options.length) err(where, 'correct außerhalb der Optionen');
  }
  if (item.source && !anchors.has(item.source)) err(where, `Quellenanker fehlt im Skriptum: ${item.source}`);
  if (item.voSection && !sections.has(item.voSection)) err(where, `voSection unbekannt: ${item.voSection}`);
  if (item.bank && !examIds.has(item.bank) && !item.bank.startsWith('anki')) warn(where, `bank ${item.bank}`);
  if (!item.voSection && !item.bank) warn(where, 'weder voSection noch bank');
  if (item.voSection && !item.bank) perSection.set(item.voSection, (perSection.get(item.voSection) ?? 0) + 1);
  walkStrings(where, item);
}

const empty = [...sections.entries()].filter(([n, s]) => n.includes('.') && !perSection.get(n)).map(([n]) => n);
if (empty.length) warn('Abdeckung', `Abschnitte ohne eigene VO-Frage: ${empty.join(', ')}`);

for (const exam of curriculum.exams ?? []) {
  if (!exam.itemIds) continue;
  if (!exam.itemIds.length) err(exam.id, 'keine Fragen für diese Runde');
  if (new Set(exam.itemIds).size !== exam.itemIds.length) err(exam.id, 'doppelte Fragen in dieser Runde');
  for (const id of exam.itemIds) {
    if (!ids.has(id)) err(exam.id, `unbekannte Fragen-ID: ${id}`);
  }
}

console.log(`${items.length} Einträge, ${ids.size} IDs, ${[...sections.keys()].filter(n => n.includes('.')).length} Abschnitte`);
for (const w of warnings) console.log('WARNUNG ' + w);
for (const e of errors) console.log('FEHLER  ' + e);
console.log(errors.length ? `${errors.length} Fehler` : 'Keine Fehler');
process.exitCode = errors.length ? 1 : 0;
