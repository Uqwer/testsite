# Abdeckung · Kapitel 2 · Runde 1

Geprüft: `analysis-1-2-vo-a.json` (12), `analysis-1-2-vo-b.json` (9), `analysis-1-2-vo-c.json` (7) = 28 VO-Einträge;
ergänzend 30 Altfragen mit `voSection` in Kapitel 2 (`altfragen-anki.json` 24, `altklausur-2021-01-27.json` 6);
Skriptum §§ 2.1–2.9 (`review/skriptum/kapitel-2.md`, Anker gegen `docs/analysis-1/index.html` geprüft);
`vo-kapitel.json` Kapitel 2.
Ergebnis: 3 Fehler, 3 Verbesserungen, 3 Hinweise

Abgleich mit `mathe-kap2.md`: Die fehlende explizite Endschranke in `vo-2-4-babylonisch-fehler` steht dort
als Befund 4; sie wird hier nicht wiederholt. Die Wahl von `source` bei `vo-2-6-limsup-liminf-schwellen`
steht dort als Hinweis 11 und wird hier ebenfalls nicht wiederholt.

## vo-kapitel.json

Kapitelanker, Kapiteltitel und alle neun Abschnitte 2.1–2.9 (Nummer, Anker, Titel) stimmen exakt mit den
Überschriften des Skriptums überein. `node tools/check-learn-content.mjs` meldet keine Fehler. Alle Anker
`def-10` … `def-19`, `bem-5`, `bem-6`, `satz-2.1` … `satz-2.10` existieren im HTML.

## Abdeckungstabelle

Bewertung „ja“ = Aussage **und** (falls vorhanden) Beweis werden abgefragt. Altfragen (anki-…, exam-…) zählen ergänzend.

| Element | Anker / Abschnitt | Frage-IDs | gedeckt |
|---|---|---|---|
| Folge als Abbildung auf \(\mathbb N\)/\(\mathbb N_0\), Beispiele | § 2.1 | – | nein (nicht zentral) |
| Def. 10 Konvergenz, divergent | def-10 | exam-2021-01-27-3a, anki-1635956798172, vo-2-1-konvergenz-umgebungen | ja |
| Satz Eindeutigkeit des Grenzwerts + Beweis | § 2.1 (ohne Anker) | anki-1635956830687 (proof) | ja (nur Altfrage) |
| Lernbeispiel Schwellenindex \((3n+2)/(7n+5)\) | § 2.1 | anki-1635942170847 (gleiche Technik, andere Folge) | teilweise (gleichwertig) |
| Def. 11 Kugel, Umgebung, offene Menge | def-11 | vo-2-1-konvergenz-umgebungen, anki-1636141109665, anki-1635954632951 | ja |
| Bem. 5 Umgebungsfilter, offene Mengen unter ∩/∪, Konvergenz über Umgebungen + Beweis | bem-5 | vo-2-1-schnitte-vereinigungen-offen, vo-2-1-konvergenz-umgebungen | ja |
| Satz Die fünf Grenzwerte (1–3) + Beweis | § 2.1 (ohne Anker) | vo-2-1-grenzwerte-wurzeln | ja |
| Satz Die fünf Grenzwerte (4–5) + Beweis | § 2.1 (ohne Anker) | vo-2-1-polynomiell-geometrische-nullfolge (Fall 4 als \(k=0\)) | ja |
| Satz 2.1 Rechenregeln + Beweis | satz-2.1 | vo-2-1-grenzwertrechenregeln, anki-1635956860038 (Methodenüberblick) | ja |
| Lernbeispiel Maximum zweier Schwellen | § 2.1 | (Idee in vo-2-1-grenzwertrechenregeln) | teilweise (nicht zentral) |
| Def. 12 Beschränktheit, Monotonie | def-12 | vo-2-2-beschraenkt-und-monoton | ja |
| Konvergenz ⇒ Beschränktheit + Beweis | § 2.2 | vo-2-2-beschraenkt-und-monoton | ja |
| Satz 2.2 Monotone Konvergenz + Beweis | satz-2.2 | vo-2-2-monotone-konvergenz-beweis, anki-1635941779583 | ja |
| Rekursion \(a_{n+1}=(a_n+1)/(a_n+2)\) | § 2.2 | vo-2-2-gebrochene-rekursion | ja |
| Wallis: Monotonie von \(p_n/\sqrt n\), \(p_n/\sqrt{n+1}\), Grenzwert \(p\), Produkt \(\to p^2/2\) | § 2.3 | vo-2-3-wallis-produkt-konvergenz | ja |
| Def. 13 Asymptotische Gleichheit | def-13 | vo-2-3-asymptotik-binomialkoeffizienten | ja |
| \(\binom{2n}n=4^n/p_n\), \(\binom{1/2}n=(-1)^{n-1}/(p_n(2n-1))\) und Asymptotik | § 2.3 | vo-2-3-asymptotik-binomialkoeffizienten | teilweise (Ergebnisse ja, Herleitung nein) → Befund 4 |
| Babylonisches Wurzelziehen: Konvergenz gegen \(\sqrt2\) | § 2.4 | vo-2-4-babylonisch-konvergenz | ja |
| Fehlerfolge \(f_n\), \(g_n\), Endschranke | § 2.4 | vo-2-4-babylonisch-fehler | teilweise (Endschranke fehlt, siehe mathe-kap2 Nr. 4) |
| Lernbeispiel \(a_3=577/408\), \(f_3\) | § 2.4 | – | nein (nicht zentral) → Hinweis 7 |
| Satz 2.3 Einzwicksatz + Beweis | satz-2.3 | vo-2-5-einzwick-satz, anki-1635956860038 | ja |
| Def. 14 Häufungspunkt (Zählung nach Indizes) | def-14 | exam-2021-01-27-3b, anki-1636121265210, vo-2-7-teilfolge-haeufungspunkt-aequivalenz | ja |
| Satz 2.4 Bolzano–Weierstraß in \(\mathbb R\) + Beweis | satz-2.4 | vo-2-5-bw-reell, anki-1635953338143 | ja |
| Satz Genau ein HP ⇔ Konvergenz (beschränkt) + Beweis beider Richtungen | § 2.5 (ohne Anker) | vo-2-5-ein-haeufungspunkt-beschraenkt | ja |
| Beispiel \(n^{(-1)^n}\) | § 2.5 | vo-2-5-ein-haeufungspunkt-beschraenkt | ja |
| Lernbeispiel Wert und Index \(1,0,1,0,\dots\) | § 2.5 | anki-1636121265210 (Hinweis), exam-2021-01-27-3b (Prüfpunkt) | teilweise (Idee abgefragt) |
| \(H\ne\emptyset\), \(H\subseteq[-M,M]\) | § 2.6 | in vo-2-6-limsup-schachtelung enthalten | ja |
| Satz 2.5 Äußerste HP, Vier-Schwellen-Tabelle + Beweis | satz-2.5 | vo-2-6-limsup-schachtelung, vo-2-6-limsup-liminf-schwellen, anki-1636215962026, anki-1635941875446, exam-2021-01-27-3d | ja |
| Bem. 6 konvergent ⇔ \(b_*=b^*\) | bem-6 | vo-2-6-limsup-liminf-schwellen, anki-1635941946323 | ja |
| Lernbeispiel Vier Schwellen an \(4+(-1)^n\) | § 2.6 | – | **nein** → Befund 2 |
| Satz 2.6 Bolzano–Weierstraß in \(\mathbb C\) + Beweis | satz-2.6 | vo-2-7-bw-komplex, anki-1635953338143 | ja |
| Def. 15 Abgeschlossene Menge | def-15 | anki-1636140687769, anki-1635954632951, vo-2-7-abgeschlossen-komplement | ja |
| Satz 2.7 abgeschlossen ⇔ Komplement offen + Beweis | satz-2.7 | vo-2-7-abgeschlossen-komplement | ja |
| Beispiele \((a,b)\) offen in \(\mathbb R\), nicht in \(\mathbb C\); \([a,b]\) abgeschlossen; \([a,b)\) weder noch | § 2.7 (nach Satz 2.7) | – | **nein** → Befund 1 |
| Def. 16 Kompaktheit, Beispiel Einheitskreisscheibe | def-16 | anki-1636141237003, anki-1635954632951, vo-2-7-kompaktheit-aequivalenz | ja (Beispiel nein → Befund 1) |
| Satz 2.8 Kompaktheit ⇔ HP in \(K\) + Beweis | satz-2.8 | vo-2-7-kompaktheit-aequivalenz | ja |
| Def. 17 Teilfolge | def-17 | anki-1636121964268, vo-2-7-teilfolge-haeufungspunkt-aequivalenz | ja |
| Satz 2.9 HP ⇔ Teilfolgengrenzwert + Beweis | satz-2.9 | vo-2-7-teilfolge-haeufungspunkt-aequivalenz, anki-1635953278393, exam-2021-01-27-3c | ja |
| Satz 2.6′ konvergente Teilfolge | § 2.7 (ohne Anker) | anki-1636121745474, anki-1635953338143, vo-2-8-cauchy-beweis | ja |
| Satz 2.8′ Teilfolgenkriterium für Kompaktheit | § 2.7 (ohne Anker) | anki-1635954685555 (mit Beweis), anki-1636134329797 | ja |
| Lernbeispiel Teilfolgen von \(4+(-1)^n\), „zwei HP durch zwei Teilfolgen“ | § 2.7 | – | nein (nicht zentral; Idee in Satz 2.9) → Hinweis 7 |
| \(e=\lim(1+1/n)^n\): Schranke 3 und Monotonie | § 2.8 | vo-2-8-eulersche-zahl-konvergenz | ja |
| Def. 18 Cauchy-Folge, beide Formen | def-18 | vo-2-8-cauchy-quantoren, anki-1635940746295, anki-1636216087021 | ja |
| Satz 2.10 Cauchy-Kriterium + Beweis (3 Teile) | satz-2.10 | vo-2-8-cauchy-beweis, anki-1635942076433, anki-1635953438203 | ja |
| Rekursion \(a_{n+1}=1/(1+a_n)\) mit Cauchy | § 2.8 | vo-2-8-rekursion-cauchy | ja |
| Lernbeispiel Cauchy-Schranke bei \(n=6\) | § 2.8 | – | nein (nicht zentral) → Hinweis 7 |
| \(\limsup=\inf_N\sup_{n\ge N}\), \(\liminf=\sup_N\inf_{n\ge N}\) | § 2.9 | vo-2-9-restsuprema, anki-1635941875446, exam-2021-01-27-3d | ja |
| Schlusskette Sup ⇒ HP ⇒ BW ⇒ Cauchy ⇒ (V) + Beweis Cauchy ⇒ (V) | § 2.9 | vo-2-9-cauchy-schachtelung, exam-2021-01-27-2a, exam-2021-01-27-2b, anki-1635953398509, anki-1635953438203 | ja |
| Def. 19 Erweiterte Grenzwertnotation | def-19 | vo-2-9-unendliche-grenzwertnotation | ja |

Zusammenfassung: Alle Definitionen, alle nummerierten und unnummerierten Sätze von Kapitel 2 sind abgedeckt, und zu
jedem Beweis gibt es eine Beweisfrage (Eindeutigkeit des Grenzwerts nur als Altfrage). Es fehlen die Beispiele zu
offenen und abgeschlossenen Mengen (§ 2.7) und jede Aufgabe, die Häufungspunkte, \(\limsup\) und \(\liminf\)
einer konkreten Folge bestimmt (§ 2.6).

## Befunde

### 1. [Fehler] analysis-1-2-vo-b.json · (neu) vo-2-7-offen-abgeschlossen-beispiele · fehlende Frage
**Befund:** Das Skriptum stellt in § 2.7 nach Satz 2.7 eigene Beispiele vor: „Für \(a<b\) ist \((a,b)\) offen in
\(\mathbb R\). In \(\mathbb C\) enthält jede Kugel um einen Punkt des Intervalls auch Punkte außerhalb der reellen
Achse. \([a,b]\) ist in beiden Räumen abgeschlossen. Es gibt Mengen, die weder offen noch abgeschlossen sind, in
\(\mathbb R\) etwa \([a,b)\).“ In [#def-16] steht als Beispiel die abgeschlossene Einheitskreisscheibe. Keine
VO-Frage und keine Altfrage prüft, ob man eine konkrete Menge als offen, abgeschlossen oder kompakt erkennt
(anki-1635954632951 fragt nur die Definitionen ab). Dass Offenheit vom umgebenden Raum abhängt und dass „nicht offen“
nicht „abgeschlossen“ bedeutet, ist ein typischer Prüfungsfehler.
**Korrektur:** Neuen Eintrag in `analysis-1-2-vo-b.json` direkt nach `vo-2-7-abgeschlossen-komplement` einfügen
(mit KaTeX 0.16.11 geprüft, alle 50 Formeln rendern):

```json
{
  "id": "vo-2-7-offen-abgeschlossen-beispiele",
  "voSection": "2.7",
  "type": "proof",
  "title": "Offen, abgeschlossen, keins von beiden",
  "source": "kompaktheit-und-teilfolgen",
  "sourceLabel": "§ 2.7 der VO-Mitschrift",
  "question": "Sei \\(a<b\\). Ist \\((a,b)\\) offen in \\(\\mathbb R\\), ist es offen in \\(\\mathbb C\\)? Ist \\([a,b]\\) in \\(\\mathbb R\\) und in \\(\\mathbb C\\) abgeschlossen? Ist \\([a,b)\\) in \\(\\mathbb R\\) offen oder abgeschlossen? Ist die Kreisscheibe \\(\\{z\\in\\mathbb C:|z|\\le1\\}\\) kompakt? Begründe jede Antwort.",
  "hints": [
    "Für Offenheit suche um jeden Punkt eine Kugel, die ganz in der Menge liegt. In \\(\\mathbb C\\) ist eine Kugel eine Kreisscheibe.",
    "Für Abgeschlossenheit genügt nach Satz 2.7 ein offenes Komplement. Um sie zu widerlegen, suche eine Folge aus der Menge, deren Grenzwert nicht in der Menge liegt."
  ],
  "solution": [
    "\\((a,b)\\) ist offen in \\(\\mathbb R\\): Zu \\(x\\in(a,b)\\) setze \\(r=\\min(x-a,\\,b-x)>0\\). Dann gilt \\(B_r(x)=(x-r,x+r)\\subseteq(a,b)\\).",
    "In \\(\\mathbb C\\) ist \\((a,b)\\) nicht offen: Jede Kreisscheibe \\(B_r(x)\\) um \\(x\\in(a,b)\\) enthält den Punkt \\(x+\\mathrm{i}\\,r/2\\), der nicht reell ist. Ob eine Menge offen ist, hängt also vom Raum \\(X\\) ab.",
    "\\([a,b]\\) ist in beiden Räumen abgeschlossen: Für \\(x\\in X\\setminus[a,b]\\) ist \\(r=\\max(|\\operatorname{Im}x|,\\,a-\\operatorname{Re}x,\\,\\operatorname{Re}x-b)>0\\), und jedes \\(y\\in[a,b]\\) erfüllt \\(|x-y|\\ge r\\). Also \\(B_r(x)\\subseteq X\\setminus[a,b]\\). Das Komplement ist offen, nach Satz 2.7 ist \\([a,b]\\) abgeschlossen.",
    "\\([a,b)\\) ist in \\(\\mathbb R\\) weder offen noch abgeschlossen: Jede Kugel um \\(a\\) enthält Punkte kleiner als \\(a\\), also ist \\([a,b)\\) keine Umgebung von \\(a\\). Die Folge \\(b-1/n\\) liegt für \\(n>1/(b-a)\\) in \\([a,b)\\) und konvergiert gegen \\(b\\notin[a,b)\\).",
    "Die Kreisscheibe ist beschränkt durch \\(1\\). Sie ist abgeschlossen: Aus \\(|z_n|\\le1\\) und \\(z_n\\to z\\) folgt \\(|z|\\le|z-z_n|+|z_n|<\\varepsilon+1\\) für jedes \\(\\varepsilon>0\\), also \\(|z|\\le1\\). Nach Definition 16 ist sie kompakt."
  ],
  "checks": [
    "Die Offenheit von \\((a,b)\\) in \\(\\mathbb R\\) wird mit einem ausdrücklich gewählten Radius begründet.",
    "Der Unterschied zwischen \\(\\mathbb R\\) und \\(\\mathbb C\\) wird an einem nicht reellen Punkt jeder Kreisscheibe gezeigt.",
    "Für \\([a,b)\\) werden Offenheit und Abgeschlossenheit einzeln widerlegt.",
    "Kompaktheit wird als abgeschlossen und beschränkt nachgewiesen."
  ]
}
```

### 2. [Fehler] analysis-1-2-vo-b.json · (neu) vo-2-6-vier-schwellen-beispiel · fehlende Frage
**Befund:** Das Lernbeispiel in § 2.6 („Die vier Schwellen an einer Folge“: „Für \(a_n=4+(-1)^n\) … \(b^*=5\),
\(b_*=3\). Bei \(\varepsilon=1/2\) …“) hat keine Frage. Allgemeiner bestimmt keine Frage von Kapitel 2 die
Häufungspunkte, \(\limsup\) und \(\liminf\) einer konkreten Folge; alle Einträge zu §§ 2.5–2.6
(vo-2-6-limsup-schachtelung, vo-2-6-limsup-liminf-schwellen, anki-1636215962026, anki-1635941875446,
exam-2021-01-27-3d) sind rein theoretisch. Das Rechnen an einem Beispiel ist ein zentrales Lernziel dieses Abschnitts.
**Korrektur:** Neuen Eintrag in `analysis-1-2-vo-b.json` direkt nach `vo-2-6-limsup-liminf-schwellen` einfügen
(KaTeX geprüft; bewusst ohne Teilfolgenbegriff, da Definition 17 erst in § 2.7 kommt):

```json
{
  "id": "vo-2-6-vier-schwellen-beispiel",
  "voSection": "2.6",
  "type": "card",
  "title": "Häufungsgrenzen einer konkreten Folge",
  "source": "limes-superior-und-limes-inferior",
  "sourceLabel": "§ 2.6 der VO-Mitschrift",
  "question": "Sei \\(a_n=4+(-1)^n\\). Bestimme die Menge \\(H\\) der Häufungspunkte sowie \\(b^*=\\limsup a_n\\) und \\(b_*=\\liminf a_n\\). Prüfe für \\(\\varepsilon=1/2\\) die vier Schwellenaussagen aus Satz 2.5 und entscheide mit Bemerkung 6, ob die Folge konvergiert.",
  "hints": [
    "Die Folge nimmt nur zwei Werte an. Zähle für jeden Wert die Indizes, an denen er vorkommt.",
    "Die vier Schwellen sind \\(b^*+\\varepsilon\\), \\(b^*-\\varepsilon\\), \\(b_*-\\varepsilon\\) und \\(b_*+\\varepsilon\\)."
  ],
  "solution": [
    "Für gerade \\(n\\) ist \\(a_n=5\\), für ungerade \\(n\\) ist \\(a_n=3\\). Jeder Wert kommt zu unendlich vielen Indizes vor, also sind \\(3\\) und \\(5\\) Häufungspunkte. Für \\(c\\notin\\{3,5\\}\\) enthält die Kugel mit Radius \\(\\min(|c-3|,|c-5|)\\) um \\(c\\) kein Folgenglied. Daher \\(H=\\{3,5\\}\\), \\(b^*=\\max H=5\\) und \\(b_*=\\min H=3\\).",
    "Bei \\(\\varepsilon=1/2\\) gilt \\(a_n>5{,}5\\) für kein \\(n\\) und \\(a_n<2{,}5\\) für kein \\(n\\), also jeweils höchstens endlich oft. Dagegen gilt \\(a_n>4{,}5\\) für alle geraden \\(n\\) und \\(a_n<3{,}5\\) für alle ungeraden \\(n\\), also jeweils unendlich oft.",
    "Die Folge ist beschränkt und \\(b_*=3\\ne5=b^*\\). Nach Bemerkung 6 konvergiert sie nicht."
  ],
  "checks": [
    "Häufungspunkte werden über Indizes begründet, obwohl sich die Werte wiederholen.",
    "Es wird gezeigt, dass es keinen weiteren Häufungspunkt gibt.",
    "Alle vier Schwellen haben die richtige Ungleichungsrichtung und die richtige Anzahlaussage.",
    "Die Divergenz folgt aus \\(b_*\\ne b^*\\)."
  ]
}
```

### 3. [Fehler] altfragen-anki.json · anki-1635953278393 und altklausur-2021-01-27.json · exam-2021-01-27-3c · voSection
**Befund:** Beide Einträge fragen Satz 2.9 ab (Häufungspunkt ⇔ konvergente Teilfolge). Ihr `source` ist `satz-2.9` und
ihr `sourceLabel` lautet „§ 2.7 der VO-Mitschrift“, aber `voSection` ist `"2.5"`. Satz 2.9 und die Definition der
Teilfolge ([#def-17]) stehen in § 2.7 ([#kompaktheit-und-teilfolgen]). Die App zeigt die Fragen deshalb unter
„Altfragen zum Abschnitt“ 2.5 an, also bevor Teilfolgen eingeführt sind.
**Korrektur:** In beiden Einträgen `"voSection": "2.5"` durch `"voSection": "2.7"` ersetzen. `id` bleibt gleich, der
Lernstand ist nicht betroffen. Die Reihenfolge der Klausur hängt an `bank`, nicht an `voSection`.

### 4. [Verbesserung] analysis-1-2-vo-a.json · vo-2-3-asymptotik-binomialkoeffizienten · question/solution/checks
**Befund:** Das Skriptum leitet in § 2.3 [#wallis-produkt-und-asymptotische-gleichheit] beide Darstellungen her:
„\(\binom{2n}n=\frac{(2n)!}{(n!)^2}=\frac{(2\cdot4\cdots2n)(1\cdot3\cdots(2n-1))}{(n!)^2}=\frac{4^n}{p_n}\)“ und
„\(\binom{1/2}n=\frac{\tfrac12(-\tfrac12)\cdots}{n!}=(-1)^{n-1}\frac{1\cdot\prod_{j=1}^{n-1}(2j-1)}{2^nn!}=\dots\)“.
Die Karte fragt nur „Welche asymptotischen Formeln folgen“, und die Lösung behauptet „Aus der Faktorzerlegung folgt“
bzw. „Für \(n\ge1\) gilt \(\binom{1/2}n=\dots\)“ ohne Herleitung. Damit ist die Rechnung, der eigentliche Inhalt des
Abschnitts nach Definition 13, nur teilweise abgedeckt.
**Korrektur:** `question` ersetzen durch

`"Definiere \\(u_n\\sim v_n\\). Sei \\(p_n=(2\\cdot4\\cdots2n)/(1\\cdot3\\cdots(2n-1))\\) mit \\(p_n/\\sqrt n\\to p>0\\). Leite die Darstellungen \\(\\binom{2n}{n}=4^n/p_n\\) und \\(\\binom{1/2}{n}=(-1)^{n-1}/(p_n(2n-1))\\) her. Welche asymptotischen Formeln folgen für \\(\\binom{2n}{n}\\) und \\(\\left|\\binom{1/2}{n}\\right|\\)?"`

`solution` ersetzen durch

```json
[
  "\\(u_n\\sim v_n\\) bedeutet \\(u_n/v_n\\to1\\), wobei \\(v_n\\) ab einem Index von Null verschieden ist.",
  "Trennt man gerade und ungerade Faktoren, gilt \\((2n)!=(2\\cdot4\\cdots2n)(1\\cdot3\\cdots(2n-1))\\) und \\(2\\cdot4\\cdots2n=2^nn!\\). Mit \\(1\\cdot3\\cdots(2n-1)=(2\\cdot4\\cdots2n)/p_n\\) folgt \\(\\binom{2n}n=\\frac{(2\\cdot4\\cdots2n)^2}{p_n\\,(n!)^2}=\\frac{4^n}{p_n}\\). Der Quotient \\(\\frac{4^n/p_n}{4^n/(p\\sqrt n)}=\\frac{p\\sqrt n}{p_n}\\) geht gegen \\(1\\), also \\(\\binom{2n}n\\sim\\frac{4^n}{p\\sqrt n}\\).",
  "Für \\(n\\ge2\\) ist \\(\\binom{1/2}n=\\frac{\\frac12(-\\frac12)(-\\frac32)\\cdots(\\frac12-(n-1))}{n!}=(-1)^{n-1}\\frac{1\\cdot3\\cdots(2n-3)}{2^nn!}\\). Mit \\(2^nn!=2\\cdot4\\cdots2n\\) und \\(1\\cdot3\\cdots(2n-3)=\\frac{1\\cdot3\\cdots(2n-1)}{2n-1}\\) folgt \\(\\binom{1/2}n=\\frac{(-1)^{n-1}}{p_n(2n-1)}\\). Für \\(n=1\\) gilt \\(\\binom{1/2}1=\\frac12=\\frac1{p_1\\cdot1}\\) direkt.",
  "Schließlich ist \\(\\frac{2p\\,n^{3/2}}{p_n(2n-1)}=\\frac{p\\sqrt n}{p_n}\\cdot\\frac{2n}{2n-1}\\to1\\), also \\(\\left|\\binom{1/2}n\\right|\\sim\\bigl(2p\\,n^{3/2}\\bigr)^{-1}\\)."
]
```

und in `checks` ergänzen: `"Die Zerlegung von \\((2n)!\\) in gerade und ungerade Faktoren und \\(2\\cdot4\\cdots2n=2^nn!\\) werden benutzt."`

### 5. [Verbesserung] altfragen-anki.json, altklausur-2021-01-27.json · mehrere IDs · source
**Befund:** Viele Altfragen verweisen auf den Abschnittsanker, obwohl das abgefragte Element einen eigenen Anker hat.
Der Link führt dann an den Anfang des Abschnitts statt zur Definition oder zum Satz. Falsch ist das nicht, aber
ungenau. (Gegebenenfalls Dublette mit `altfragen.md`, das beim Schreiben dieses Berichts noch in Arbeit war.)
**Korrektur:** `source` wie folgt ändern (`sourceLabel` und `voSection` bleiben):

| Datei | id | alt | neu |
|---|---|---|---|
| altklausur | exam-2021-01-27-3a | konvergenz-umgebungen-und-offene-mengen | def-10 |
| anki | anki-1635956798172 | konvergenz-umgebungen-und-offene-mengen | def-10 |
| anki | anki-1636141109665 | konvergenz-umgebungen-und-offene-mengen | def-11 |
| anki | anki-1635941779583 | beschränktheit-monotonie-und-rekursionen | satz-2.2 |
| altklausur | exam-2021-01-27-3b | einzwicksatz-und-häufungspunkte | def-14 |
| anki | anki-1636121265210 | einzwicksatz-und-häufungspunkte | def-14 |
| altklausur | exam-2021-01-27-3d | limes-superior-und-limes-inferior | satz-2.5 |
| anki | anki-1635941875446 | limes-superior-und-limes-inferior | satz-2.5 |
| anki | anki-1636215962026 | limes-superior-und-limes-inferior | satz-2.5 |
| anki | anki-1635941946323 | limes-superior-und-limes-inferior | bem-6 |
| anki | anki-1636140687769 | kompaktheit-und-teilfolgen | def-15 |
| anki | anki-1636141237003 | kompaktheit-und-teilfolgen | def-16 |
| anki | anki-1636121964268 | kompaktheit-und-teilfolgen | def-17 |
| anki | anki-1635954685555 | kompaktheit-und-teilfolgen | satz-2.8 |
| anki | anki-1636134329797 | kompaktheit-und-teilfolgen | satz-2.8 |
| anki | anki-1635953338143 | kompaktheit-und-teilfolgen | satz-2.6 |
| anki | anki-1635940746295 | eulersche-zahl-und-cauchy-kriterium | satz-2.10 |
| anki | anki-1636216087021 | eulersche-zahl-und-cauchy-kriterium | satz-2.10 |
| anki | anki-1635942076433 | eulersche-zahl-und-cauchy-kriterium | satz-2.10 |

Die VO-Einträge selbst verwenden durchweg den spezifischsten verfügbaren Anker. Wo sie auf einen Abschnitt verweisen,
hat das Element keinen eigenen Anker (unnummerierte Sätze, Rekursionsbeispiele, Wallis, Babylon, § 2.9).

### 6. [Verbesserung] analysis-1-2-vo-a.json · vo-2-4-babylonisch-fehler · solution
**Befund:** Ergänzend zu mathe-kap2 Nr. 4 (Endschranke, dort schon gemeldet) fehlt das Lernbeispiel
„Wie schnell der Fehler fällt“ aus [#babylonisches-wurzelziehen]: „\(a_3=577/408\) … \(f_3=1/166464\) … aus
\(f_2\approx0{,}00694\) schon \(f_3\approx0{,}00000601\)“. Es ist die einzige Stelle, an der man die quadratische
Konvergenz an Zahlen sieht.
**Korrektur:** Nach dem (gemäß mathe-kap2 Nr. 4 korrigierten) zweiten Absatz einen dritten Absatz anfügen:

`"Zum Vergleich: \\(a_3=577/408\\) und \\(f_3=(577^2-2\\cdot408^2)/408^2=1/166464\\). Aus \\(f_2=1/144\\approx0{,}00694\\) wird also schon \\(f_3\\approx0{,}00000601\\)."`

(Werte nachgerechnet: \(577^2-2\cdot408^2=1\), \(408^2=166464\).)

### 7. [Hinweis] Lernbeispiele ohne eigene Frage
**Befund:** Ohne eigene Frage bleiben die Lernbeispiele „Ein konkreter Schwellenindex“ und „Warum das Maximum der beiden
Schwellen gewählt wird“ (§ 2.1), „Eine Teilfolge und ihre Indizes“ samt „Zwei Häufungspunkte lassen sich durch zwei
Teilfolgen derselben Folge erreichen“ (§ 2.7) und „Die Cauchy-Schranke einsetzen“ (§ 2.8). Ihre Techniken werden in
anki-1635942170847, vo-2-1-grenzwertrechenregeln, vo-2-7-teilfolge-haeufungspunkt-aequivalenz und
vo-2-8-rekursion-cauchy schon abgefragt.
**Korrektur:** optional; zum Beispiel in vo-2-8-rekursion-cauchy einen Prüfpunkt
`"Für \\(n=6\\) ist \\(\\tfrac12(4/9)^5=512/59049<0{,}01\\), also liegen alle \\(a_m\\) mit \\(m\\ge6\\) näher als \\(0{,}01\\) beieinander."`
ergänzen.

### 8. [Hinweis] altfragen-anki.json · anki-1635941946323, anki-1635941875446; altklausur · exam-2021-01-27-3d · voSection
**Befund:** Diese Einträge stehen unter § 2.6. Ihre Lösungen benutzen aber die Restsuprema
\(\inf_N\sup_{n\ge N}a_n\), die das Skriptum erst in § 2.9 einführt. Bei anki-1635941946323 weicht damit auch der
Beweis von Bemerkung 6 vom Skriptum ab (dort über den einzigen Häufungspunkt, § 2.5). Der Abschnitt stimmt für die
Aussage, deshalb ist das kein Fehler.
**Korrektur:** optional in den Lösungen auf „(siehe § 2.9)“ verweisen.

### 9. [Hinweis] Eindeutigkeit des Grenzwerts nur als Altfrage
**Befund:** Der unnummerierte Satz „Eindeutigkeit des Grenzwerts“ (§ 2.1) samt Beweis wird nur in
anki-1635956830687 abgefragt, nicht in den VO-Dateien. Für die Abdeckung genügt das, weil die Altfrage unter
„Altfragen zum Abschnitt“ 2.1 erscheint.
**Korrektur:** keine nötig.
