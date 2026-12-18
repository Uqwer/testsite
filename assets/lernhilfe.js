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
  sheet.href = '/assets/lernhilfe.css';
  document.head.append(sheet);

  if ($('#side') && $('.doc .hero')) {
    const side = $('#side'), toc = $('#tocbtn');
    const entries = [];
    const normalize = s => s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/\s+/g,' ').trim();
    const add = (node, title, type) => entries.push({node, title, type, key:normalize(title)});
    for (const node of document.querySelectorAll('.doc h1[id],.doc h2[id],.doc .defn[id],.doc .satz[id],.doc .lem[id]')) {
      const title = (node.querySelector('.bt') || node).textContent.trim();
      const type = node.matches('h1,h2') ? 'Kapitel' : node.matches('.defn') ? 'Definitionen' : 'Sätze und Lemmata';
      add(node, title, type);
      const proof = node.nextElementSibling;
      if (type === 'Sätze und Lemmata' && proof?.matches('.proof')) {
        proof.id ||= 'beweis-' + node.id;
        add(proof, 'Beweis zu ' + title, 'Beweise');
      }
    }
    const box = el('dialog', '', 'lh-search');
    box.setAttribute('aria-labelledby','lh-title');
    box.innerHTML = '<div class="lh-head"><strong id="lh-title">Im Skriptum suchen</strong><button type="button">Schließen</button></div><input type="search" aria-label="Suchbegriff oder Nummer" placeholder="z. B. Stetigkeit oder 2.9"><select aria-label="Einträge filtern"><option value="">Alle Einträge</option></select><div role="status"></div><div class="lh-results"></div>';
    document.body.append(box);
    const input = box.querySelector('input'), filter = box.querySelector('select'), results = box.querySelector('.lh-results');
    for (const type of ['Kapitel','Definitionen','Sätze und Lemmata','Beweise']) filter.add(new Option(type,type));
    function paint() {
      const terms = normalize(input.value).split(' ');
      const hits = entries.filter(row => (!filter.value || filter.value === row.type) && terms.every(term => row.key.includes(term)));
      box.querySelector('[role=status]').textContent = hits.length ? hits.length + ' Treffer' : 'Keine Treffer. Versuche eine Nummer oder ändere den Filter.';
      results.replaceChildren(...hits.map(row => link('/analysis-1/#'+encodeURIComponent(row.node.id),row.title)));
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
      if (!node?.matches('.doc .proof,.doc .defn,.doc .satz,.doc .lem,.doc h1,.doc h2')) return;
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
  if (!$('#skript .sec')) return;
  const tasks = [
    ['Wie erzwingt man wachsende Indizes?',
     'Schreibe x mit den Nachkommastellen d₁, d₂, … und verwende für 1 die Darstellung 0,999… . Die ersten k Stellen sollen bei der Ziffernumkehr erhalten bleiben.',
     'Wähle die ganze Zahl nₖ mit den Ziffern 1 dₖ … d₁. Die führende 1 garantiert genau k + 1 Stellen. Daher wächst nₖ streng, selbst wenn dₖ null ist. Für 0,305… ergeben sich die Indizes 13, 103 und 1503. Ihre Folgenglieder sind 0,31, 0,301 und 0,3051.',
     'Beide Zahlen liegen im selben Dezimalintervall der Länge 10⁻ᵏ. Also gilt |xₙₖ − x| ≤ 10⁻ᵏ → 0. Die konvergente Teilfolge liefert nach Satz 2.9 den gesuchten Häufungspunkt.',
     ['def-14','def-17','satz-2.9']],
    ['Warum taucht gerade die Zahl 2 auf?',
     'Schreibe die Summe für n ≥ 2 als 1/n + … + 1/(2n). Beim Exponenzieren entsteht ein Produkt. Ziel sind Brüche, bei denen der Zähler eines Faktors den Nenner des nächsten kürzt.',
     'Für 0 ≤ t ≤ 1 gilt 1 + t ≤ exp(t) wegen der positiven Folgenglieder der Exponentialreihe. Die alternierende Reihe für exp(−t) liefert 1 − t ≤ exp(−t). Wegen exp(t) exp(−t) = 1 folgt für t = 1/j mit j ≥ 2 die Abschätzung (j + 1)/j ≤ exp(1/j) ≤ j/(j − 1).',
     'Multipliziere für j von n bis 2n. Links bleibt (2n + 1)/n, rechts 2n/(n − 1). Beide Grenzen sind 2. Nach dem Einzwicksatz gilt das auch für exp(xₙ). Der Start bei n ≥ 2 genügt für den Grenzwert und vermeidet eine Division durch null.',
     ['def-33','satz-2.23','satz-2.3']],
    ['Warum braucht δ zwei Bedingungen?',
     'Am festen Punkt x₀ > 0 gilt |1/x − 1/x₀| = |x − x₀|/(x x₀). Ein kleiner Zähler hilft nur, wenn der Nenner nicht gleichzeitig beliebig klein wird.',
     'Fordere zuerst |x − x₀| < x₀/2. Dann ist x > x₀/2, also ist der Fehler höchstens 2|x − x₀|/x₀². Damit er unter ε bleibt, genügt zusätzlich |x − x₀| < εx₀²/2.',
     'Setze δ = min(x₀/2, εx₀²/2). Beide Bedingungen gelten gleichzeitig. Für x₀ = 2 und ε = 0,1 erhältst du δ = 0,2. Jedes x zwischen 1,8 und 2,2 liefert also einen Fehler kleiner als 0,1.',
     ['def-27','satz-3.1']],
    ['Warum genügt „unbeschränkt“ allein nicht?',
     'An einer rationalen Stelle p/q ist der Wert 1/q positiv. Nähere dich mit irrationalen Zahlen aus [0,1]. Alle Funktionswerte dieser Folge sind null. Nach dem Folgenkriterium ist die Funktion dort unstetig, auch an 0 und 1.',
     'Sei nun x₀ irrational. Eine unbeschränkte Nennerfolge könnte immer wieder zur 2 zurückkehren. Entscheidend ist, dass es in [0,1] für jedes feste N nur endlich viele gekürzte Brüche mit q ≤ N gibt. Keiner davon ist x₀. Der kleinste Abstand zu dieser endlichen Menge ist deshalb positiv.',
     'Wähle N > 1/ε. Jede Folge gegen x₀ bleibt schließlich näher an x₀ als dieser kleinste Abstand. Dann sind ihre Funktionswerte entweder null oder 1/q < 1/N < ε. Sie konvergieren gegen f(x₀) = 0. Genau an den irrationalen Stellen ist f stetig.',
     ['def-10','def-27','satz-3.1']],
    ['Woher kommen Existenz und Eindeutigkeit?',
     'Zerlege die Zahlengerade an den Polstellen a₁ < … < aₙ. Für x < y im selben Teilintervall ist 1/(x − aₖ) − 1/(y − aₖ) = (y − x)/((x − aₖ)(y − aₖ)) positiv. Die Nennerfaktoren haben dasselbe Vorzeichen. Die Summe fällt also streng und trifft c höchstens einmal pro Intervall.',
     'In jedem inneren Intervall geht die Summe links gegen +∞ und rechts gegen −∞. Wähle darin zwei Punkte, deren Werte über und unter c liegen. Auf dem abgeschlossenen Stück dazwischen ist die Summe stetig. Der Zwischenwertsatz garantiert dort eine Lösung.',
     'Links von a₁ fällt die Summe von 0⁻ auf −∞, rechts von aₙ von +∞ auf 0⁺. Für c < 0 kommt links eine Lösung hinzu, für c > 0 rechts. Bei c = 0 bleibt es bei n − 1 Lösungen, sonst sind es n.',
     ['def-34','def-27','satz-3.6']]
  ];
  const jumps = el('nav','','lh-links');
  jumps.setAttribute('aria-label','Direkt zur Erklärung');
  jumps.append(el('strong','Erklärungen'));
  $('#chs').after(jumps);
  tasks.forEach(([title,idea,reason,answer,refs],index) => {
    const id = '08-' + (index + 1), section = document.getElementById(id);
    if (!section) return;
    const guide = el('details','','lh-guide');
    guide.append(el('summary',title));
    for (const [label,text] of [['Ansatz',idea],['Begründung',reason],['Schluss',answer]]) {
      const p = el('p');
      p.append(el('strong',label + '. '),text);
      guide.append(p);
    }
    const nav = el('div','','lh-links');
    for (const key of refs) {
      const label = document.getElementById('ref-'+key)?.dataset.title || key;
      nav.append(link('/analysis-1/#'+key,label));
      if (['satz-2.9','satz-2.3','satz-2.23','satz-3.1','satz-3.6'].includes(key))
        nav.append(link('/analysis-1/#beweis-'+key,'Beweis zu Satz '+key.slice(5)));
    }
    guide.append(el('strong','Im Skriptum Analysis 1'),nav);
    section.querySelector('h2').after(guide);
    const jump = link('#'+id,id);
    jump.setAttribute('aria-label',id+' · '+title);
    jump.onclick = () => { guide.open = true; };
    jumps.append(jump);
    if (location.hash === '#'+id) guide.open = true;
  });
})();
