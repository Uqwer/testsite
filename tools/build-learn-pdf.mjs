import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const docs = fileURLToPath(new URL('../', import.meta.url));
const content = join(docs, 'learn', 'content');
const katexDirectory = join(docs, 'learn', 'vendor', 'katex-0.16.11');
const katex = createRequire(import.meta.url)(join(katexDirectory, 'katex.min.js'));
const output = resolve(process.argv[2] ?? join(docs, 'tools', 'media-upload', 'downloads', 'Analysis1-Fragen.pdf'));
const browser = process.env.LEARN_PDF_BROWSER ?? [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable'
].find(path => existsSync(path));
if (!browser) throw new Error('Chrome oder Chromium fehlt. LEARN_PDF_BROWSER auf die ausführbare Datei von Chrome, Chromium oder Chrome Headless Shell setzen.');

function readContent(filename) {
  return JSON.parse(readFileSync(join(content, filename), 'utf8'));
}

const catalog = readContent(process.argv[3] ?? 'vo-kapitel.json');
const courseTitle = catalog.title ?? 'Analysis 1';
const description = catalog.pdfDescription ?? 'Fragen aus der Vorlesung und aus Altfragen';
const items = catalog.contentFiles.flatMap(filename => {
  const collection = readContent(filename);
  return Array.isArray(collection) ? collection :
    collection.items.map(item => ({ ...item, voSection: item.voSection ?? collection.voSection }));
});
if (!items.length || new Set(items.map(item => item.id)).size !== items.length) {
  throw new Error('Der Fragenbestand ist leer oder enthält doppelte IDs.');
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, character =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function typeset(text) {
  const pieces = [];
  let end = 0;
  for (const match of text.matchAll(/\\\((.*?)\\\)|\\\[(.*?)\\\]/gs)) {
    pieces.push(escapeHtml(text.slice(end, match.index)));
    pieces.push(katex.renderToString(match[1] ?? match[2], {
      displayMode: match[2] !== undefined,
      strict: 'error',
      trust: false
    }));
    end = match.index + match[0].length;
  }
  pieces.push(escapeHtml(text.slice(end)));
  return pieces.join('');
}

const areas = new Map(catalog.chapters.flatMap(chapter => [
  [chapter.number, 'Kapitel ' + (chapter.displayNumber ?? chapter.number) + ' · ' + chapter.title],
  ...chapter.sections.map(section => [section.number, '§ ' + (section.displayNumber ?? section.number) + ' · ' + section.title])
]));

function orderBySection(list) {
  return [...list].sort((a, b) => {
    if (!a.voSection || !b.voSection) return Number(!a.voSection) - Number(!b.voSection);
    return a.voSection.localeCompare(b.voSection, 'de', { numeric: true });
  });
}

let count = 0;
function question(item) {
  count += 1;
  const points = item.points ? ` <span class="points">(${item.points} P.)</span>` : '';
  const options = item.type === 'quiz'
    ? '<ol class="options" type="a">' + item.options.map(option => `<li>${typeset(option.label)}</li>`).join('') + '</ol>'
    : '';
  return `<article><h4><span class="number">${count}.</span> ${escapeHtml(item.title)}${points}</h4>
    <div class="prompt">${typeset(item.question)}</div>${options}</article>`;
}

function section(title, list, groupTitle) {
  if (!list.length) return '';
  let previous;
  const body = list.map(item => {
    const group = groupTitle?.(item);
    const heading = group && group !== previous ? `<h3>${escapeHtml(group)}</h3>` : '';
    previous = group;
    return heading + question(item);
  }).join('\n');
  return `<section><h2>${escapeHtml(title)}</h2>${body}</section>`;
}

const examBanks = new Set(catalog.exams.map(exam => exam.id));
const sections = [
  section('VO-Lernfragen', orderBySection(items.filter(item => !item.bank)), item => areas.get(item.voSection)),
  ...catalog.exams.map(exam => section(exam.title, items.filter(item => item.bank === exam.id))),
  section('Historische Anki-Fragen', orderBySection(items.filter(item => item.bank && !examBanks.has(item.bank))),
    item => areas.get(item.voSection?.split('.')[0]) ??
      [catalog.parts.find(part => part.id === item.coursePart)?.title, 'Ohne Kapitelzuordnung'].filter(Boolean).join(' · '))
].join('\n');
if (count !== items.length) throw new Error('Nicht alle Fragen wurden ausgegeben.');

// Inline fonts keep the standalone print document local and independent of browser cache.
const mathCss = readFileSync(join(katexDirectory, 'katex.min.css'), 'utf8').replace(
  /url\((fonts\/[^)]+\.woff2)\)/g,
  (_, name) => 'url(data:font/woff2;base64,' + readFileSync(join(katexDirectory, name)).toString('base64') + ')'
);
const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><title>${escapeHtml(courseTitle)} · Fragenkatalog</title>
<style>${mathCss}
@page {
  size: A4;
  margin: 16mm 18mm 17mm;
  @top-left { content: ${JSON.stringify(courseTitle)}; font: 9pt Arial, sans-serif; color: #4a4a50; }
  @top-right { content: "Fragenkatalog"; font: 9pt Arial, sans-serif; color: #4a4a50; }
  @bottom-right { content: "Seite " counter(page) " von " counter(pages); font: 9pt Arial, sans-serif; color: #4a4a50; }
}
@page :first {
  @top-left { content: none; }
  @top-right { content: none; }
}
body { margin: 0; color: #17171a; font: 11pt/1.43 Arial, sans-serif; }
header { padding-bottom: 5mm; margin-bottom: 4mm; border-bottom: .7pt solid #76767f; }
h1, h2 { font-family: KaTeX_Main, Georgia, serif; font-weight: normal; }
h1 { margin: 0 0 2mm; font-size: 30pt; line-height: 1.06; }
header p { color: #4a4a50; margin: 0; }
h2 { font-size: 21pt; margin: 0 0 3mm; }
h3 { font-size: 11pt; margin: 4mm 0 2mm; padding-bottom: 1mm; border-bottom: .45pt solid #a4a4ad; }
h1, h2, h3 { break-after: avoid; }
section + section { margin-top: 6mm; }
article { break-inside: avoid; margin: 0 0 3mm; }
h4 { margin: 0 0 .45mm; font-size: 11pt; }
.number { display: inline-block; min-width: 7mm; font-variant-numeric: tabular-nums; }
.points { color: #4a4a50; font-size: 9pt; font-weight: normal; }
.prompt, .options { margin-left: 7mm; white-space: pre-line; }
.options { padding-left: 5mm; margin-block: 1mm 0; }
.options li { margin-block: .6mm; padding-inline-start: .8mm; }
.katex-display { margin: .55em 0; }
.katex-display > .katex { text-align: left; }
</style></head>
<body>
<header><h1>${escapeHtml(courseTitle)}<br>Fragenkatalog</h1><p>${count} ${escapeHtml(description)}</p></header>
${sections}
</body></html>`;

const temporary = mkdtempSync(join(dirname(output), '.learn-pdf-'));
try {
  const input = join(temporary, 'fragen.html');
  const result = join(temporary, 'fragen.pdf');
  writeFileSync(input, html);
  execFileSync(browser, [
    '--headless', '--disable-background-networking', '--no-first-run', '--no-pdf-header-footer',
    '--timeout=10000',
    '--user-data-dir=' + join(temporary, 'browser'),
    '--print-to-pdf=' + result,
    pathToFileURL(input).href
  ], { timeout: 30_000, encoding: 'utf8', stdio: 'pipe' });
  if (!readFileSync(result).subarray(0, 5).equals(Buffer.from('%PDF-'))) {
    throw new Error('Chromium hat kein lesbares PDF erzeugt.');
  }
  renameSync(result, output);
  console.log(`${count} Fragen geschrieben. ${output}`);
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
