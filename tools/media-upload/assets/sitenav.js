/* Menü oben rechts für alle Seiten von math.grazer.net: Einheiten · Lernen · Modelle · Videos.
 *
 * Einträge NUR HIER pflegen – sie erscheinen dann auf jeder Seite.
 * Einbinden in eine Seite:
 *   <link rel="stylesheet" href="https://media.grazer.net/assets/sitenav.css">            (im <head>)
 *   <div class="sitenav" data-sitenav data-active="videos" data-default="dark"></div>
 *        (oben rechts, direkt vor dem Design-Schalter; data-active: einheiten | lernen | modelle | videos;
 *         data-default: Standard-Design der Seite ohne gespeicherte Wahl, dark oder light)
 *   <script src="https://media.grazer.net/assets/sitenav.js" defer></script>               (vor </body>)
 * Ist wenig Platz (z. B. am Handy), klappen die drei Menüs automatisch zu „Menü“ zusammen.
 */
(() => {
  const NAV = [
    { key: 'einheiten', label: 'Einheiten', all: ['/#einheiten', 'Alle Einheiten ansehen'], items: [
      { t: 'Analysis 1', s: 'Mitschrift Grabner · WiSe 2026', links: [
        ['Skriptum öffnen', '/analysis-1/', 'pri'], ['Lernen', '/learn/'], ['Suchen', '/analysis-1/#suche'], ['PDF', 'https://media.grazer.net/downloads/Analysis1-Skriptum.pdf?download=1', 'dl'], ['LaTeX (ZIP)', 'https://media.grazer.net/downloads/Analysis1-LaTeX.zip?download=1', 'dl']] },
      { t: 'Lineare Algebra 1', s: 'Mitschrift Faber · WiSe 2026', links: [
        ['Skriptum öffnen', '/lineare-algebra-1/', 'pri'], ['Lernen', '/learn/lineare-algebra-1/'], ['Suchen', '/lineare-algebra-1/#suche'], ['PDF', 'https://media.grazer.net/downloads/LineareAlgebra1-Skriptum.pdf?download=1', 'dl'], ['LaTeX (ZIP)', 'https://media.grazer.net/downloads/LineareAlgebra1-LaTeX.zip?download=1', 'dl']] },
    ] },
    { key: 'lernen', label: 'Lernen', all: ['/learn/', 'Lernbereich öffnen'], items: [
      { t: 'Analysis 1', s: '336 Lernfragen · Kapitel 1–6 · Altfragen', links: [
        ['Lernen starten', '/learn/', 'pri'], ['Wiederholen', '/learn/#wiederholen'], ['Altfragen', '/learn/#altfragen']] },
      { t: 'Lineare Algebra 1', s: 'Karteikarten, Quiz und Beweise', links: [
        ['Lernen starten', '/learn/lineare-algebra-1/', 'pri'], ['Wiederholen', '/learn/lineare-algebra-1/#wiederholen'], ['Prüfungsfragen', '/learn/lineare-algebra-1/#altfragen']] },
    ] },
    { key: 'modelle', label: 'Modelle', all: ['/#modelle', 'Alle Modelle ansehen'], items: [
      { t: "Dandelin'sche Kugeln", s: 'Kreis, Ellipse, Parabel und Hyperbel in 3D', links: [['Modell öffnen', '/dandelin/', 'pri']] },
    ] },
    { key: 'videos', label: 'Videos', all: ['/videos/', 'Alle Videos ansehen'], items: [
      { t: 'Analysis 1', s: 'Playlist · 1 Video · zuletzt UE-Blatt 08', links: [['Playlist öffnen', '/videos/analysis-1/', 'pri']] },
    ] },
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const onHome = location.pathname === '/' || location.pathname === '/index.html';
  const arrow = href => (onHome && href.startsWith('/#')) ? '↓' : '→';
  const IDS = { einheiten: 'm-units', lernen: 'm-learn', modelle: 'm-models', videos: 'm-videos' };
  const item = it => `<div class="mi"><h4>${esc(it.t)}</h4><p>${esc(it.s)}</p><div class="row">${it.links.map(([t, h, k]) =>
    `<a${k === 'pri' ? ' class="pri"' : ''} href="${esc(h)}"${k === 'dl' ? ' download' : ''}>${esc(t)}</a>`).join('')}</div></div>`;
  const allLink = g => `<a class="all" href="${esc(g.all[0])}">${esc(g.all[1])} ${arrow(g.all[0])}</a>`;
  const caret = '<span class="cr" aria-hidden="true">▾</span>';
  const burger = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  const mounts = [...document.querySelectorAll('[data-sitenav]')];
  mounts.forEach((m, n) => {
    const sfx = n ? '-' + n : '';
    const active = m.dataset.active || '';
    m.innerHTML = '<div class="sn-row">' + NAV.map(g =>
      `<div class="dd grp"><button class="ddb${g.key === active ? ' cur' : ''}" type="button" aria-expanded="false" aria-controls="${IDS[g.key]}${sfx}"${g.key === active ? ' aria-current="true"' : ''}>${esc(g.label)} ${caret}</button>` +
      `<div class="ddm" id="${IDS[g.key]}${sfx}" hidden>${g.items.map(item).join('')}${allLink(g)}</div></div>`).join('') +
      `<div class="dd allm"><button class="ddb" type="button" aria-expanded="false" aria-controls="m-all${sfx}" aria-label="Menü: Einheiten, Lernen, Modelle, Videos">${burger}<span class="t">Menü</span></button>` +
      `<div class="ddm" id="m-all${sfx}" hidden>${NAV.map(g => `<div class="sec"><div class="sh">${esc(g.label)}</div>${g.items.map(item).join('')}${allLink(g)}</div>`).join('')}</div></div>` +
      '</div>';
  });

  // Design: folgt dem Design der Seite (data-theme am <html>, sonst Standard der Seite).
  // data-force="dark" (optional mit data-force-media="(max-width:820px)") erzwingt ein Design, z. B. über einer dunklen Bühne.
  const root = document.documentElement;
  const forced = m => m.dataset.force && (!m.dataset.forceMedia || matchMedia(m.dataset.forceMedia).matches) ? m.dataset.force : '';
  const syncTheme = () => mounts.forEach(m => { m.dataset.snTheme = forced(m) || root.getAttribute('data-theme') || m.dataset.default || 'dark'; });
  syncTheme();
  new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  mounts.forEach(m => { if (m.dataset.forceMedia) matchMedia(m.dataset.forceMedia).addEventListener('change', syncTheme); });

  // Platz: passen die drei Menüs nicht, wird daraus ein einziges „Menü“
  // Stufe 1: drei Menüs → „☰ Menü“; Stufe 2 (noch enger): nur das ☰-Symbol
  const fit = m => {
    m.classList.remove('compact', 'tiny'); const row = m.firstElementChild; if (!row) return;
    if (m.hasAttribute('data-compact') || row.scrollWidth > m.clientWidth + 1) m.classList.add('compact');
    if (m.classList.contains('compact') && row.scrollWidth > m.clientWidth + 1) m.classList.add('tiny');
  };
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));
  mounts.forEach(m => { fit(m); ro.observe(m); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => mounts.forEach(fit));

  // Aufklappen: immer nur eines offen; Fenster bleibt im Bild und wird nicht von Bedienfeldern abgeschnitten
  const dds = [...document.querySelectorAll('[data-sitenav] .dd')];
  let open = null;
  const place = () => {
    if (!open) return;
    const b = open.querySelector('.ddb').getBoundingClientRect(), menu = open.querySelector('.ddm');
    const w = Math.min(360, innerWidth - 24);
    let left = Math.min(b.right, innerWidth - 12) - w;
    left = Math.max(12, left);
    menu.style.width = w + 'px'; menu.style.left = left + 'px'; menu.style.top = (b.bottom + 8) + 'px';
    menu.style.maxHeight = Math.max(160, innerHeight - b.bottom - 20) + 'px';
  };
  const close = () => { if (!open) return; open.querySelector('.ddb').setAttribute('aria-expanded', 'false'); open.querySelector('.ddm').hidden = true; open = null; };
  dds.forEach(d => {
    const b = d.querySelector('.ddb'), menu = d.querySelector('.ddm');
    b.addEventListener('click', e => { e.stopPropagation(); const was = open === d; close(); if (was) return;
      open = d; b.setAttribute('aria-expanded', 'true'); menu.hidden = false; place(); });
    menu.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  });
  document.addEventListener('click', e => { if (open && !open.contains(e.target)) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && open) { const b = open.querySelector('.ddb'); close(); b.focus(); } });
  addEventListener('resize', place);
  addEventListener('scroll', place, { passive: true, capture: true });
})();

// Lernhilfen für die generierten Seiten separat halten.
if (/^\/(analysis-1|videos\/analysis-1\/ue-08)\/(index\.html)?$/.test(location.pathname)) {
  const script = document.createElement('script');
  script.src = 'https://media.grazer.net/assets/lernhilfe.js';
  document.head.append(script);
}
