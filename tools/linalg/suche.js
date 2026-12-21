/* Suche im Skriptum, übernommen aus assets/lernhilfe.js (Analysis 1), für jede Skriptum-Seite nutzbar. */
(() => {
  const $ = sel => document.querySelector(sel);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const link = (href, text) => Object.assign(el('a', text), {href});
  const sheet = el('link');
  sheet.rel = 'stylesheet';
  sheet.href = 'https://media.grazer.net/assets/lernhilfe.css';
  document.head.append(sheet);

  if ($('#side') && $('.doc .hero')) {
    const side = $('#side'), toc = $('#tocbtn');
    const entries = [];
    const normalize = s => s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/\s+/g,' ').trim();
    const add = (node, title, type) => entries.push({node, title, type, key:normalize(title)});
    for (const node of document.querySelectorAll('.doc h1[id],.doc h2[id],.doc h3[data-number][id],.doc .defn[id],.doc .satz[id],.doc .lem[id],.doc .bem[id],.doc .lernbsp[id],.doc .nebengedanken[id]')) {
      const title = (node.querySelector('.bt') || node).textContent.trim();
      const type = node.matches('h1,h2,h3') ? 'Kapitel' : node.matches('.defn') ? 'Definitionen' : node.matches('.satz,.lem') ? 'Sätze und Lemmata' : node.matches('.lernbsp') ? 'Beispiele' : 'Bemerkungen';
      add(node, title, type);
      const proof = node.nextElementSibling;
      if (type === 'Sätze und Lemmata' && proof?.matches('.proof')) {
        proof.id ||= 'beweis-' + node.id;
        add(proof, 'Beweis zu ' + title, 'Beweise');
      }
    }
    const box = el('dialog', '', 'lh-search');
    box.setAttribute('aria-labelledby','lh-title');
    box.innerHTML = '<div class="lh-head"><strong id="lh-title">Im Skriptum suchen</strong><button type="button">Schließen</button></div><input type="search" aria-label="Suchbegriff oder Nummer" placeholder="z. B. Basis oder 5.33"><select aria-label="Einträge filtern"><option value="">Alle Einträge</option></select><div role="status"></div><div class="lh-results"></div>';
    document.body.append(box);
    const input = box.querySelector('input'), filter = box.querySelector('select'), results = box.querySelector('.lh-results');
    for (const type of ['Kapitel','Definitionen','Sätze und Lemmata','Beweise','Beispiele','Bemerkungen']) filter.add(new Option(type,type));
    function paint() {
      const terms = normalize(input.value).split(' ');
      const hits = entries.filter(row => (!filter.value || filter.value === row.type) && terms.every(term => row.key.includes(term)));
      box.querySelector('[role=status]').textContent = hits.length ? hits.length + ' Treffer' : 'Keine Treffer. Versuche eine Nummer oder ändere den Filter.';
      results.replaceChildren(...hits.map(row => link(location.pathname+'#'+encodeURIComponent(row.node.id),row.title)));
      results.scrollTop = 0;
    }
    function open() {
      if (box.open) return;
      side.classList.remove('open');
      toc.setAttribute('aria-expanded','false');
      paint();
      box.showModal();
      input.focus();
      input.select();
    }
    const trigger = el('button','Skriptum durchsuchen','lh-trigger');
    trigger.onclick = open;
    side.prepend(trigger);
    $('.doc .hero .who').after(trigger.cloneNode(true));
    $('.doc .hero .lh-trigger').onclick = open;
    input.oninput = filter.onchange = paint;
    input.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) results.querySelector('a')?.click(); };
    box.querySelector('button').onclick = () => box.close();
    box.onclose = () => { if(location.hash === '#suche') history.replaceState(null,'',location.pathname+location.search); };
    results.onclick = e => {
      if (!e.target.closest('a') || e.ctrlKey || e.metaKey || e.shiftKey) return;
      box.close();
      if (e.target.hash === location.hash) jump();
    };
    function jump() {
      if (location.hash === '#suche') return open();
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const node = document.getElementById(id);
      if (!node?.matches('.doc .proof,.doc .defn,.doc .satz,.doc .lem,.doc .bem,.doc .lernbsp,.doc .nebengedanken,.doc h1,.doc h2,.doc h3[data-number]')) return;
      node.tabIndex = -1;
      node.focus({preventScroll:true});
      const align = () => { if (location.hash.slice(1) === encodeURIComponent(id) || location.hash.slice(1) === id) node.scrollIntoView({block:'start'}); };
      align();
      requestAnimationFrame(() => requestAnimationFrame(align));
    }
    addEventListener('hashchange', jump);
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && side.classList.contains('open')) { toc.click(); toc.focus(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
    });
    const compact = matchMedia('(max-width:1060px)');
    const sync = () => { side.inert = compact.matches && !side.classList.contains('open'); };
    new MutationObserver(sync).observe(side,{attributes:true,attributeFilter:['class']});
    compact.addEventListener('change',sync);
    sync();
    jump();
    return;
  }
})();
