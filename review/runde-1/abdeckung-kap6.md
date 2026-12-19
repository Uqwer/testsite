# Abdeckung · Kapitel 6 · Runde 1

Geprüft: `analysis-1-6-vo-a.json` (15), `analysis-1-6-vo-b.json` (18), `analysis-1-6-vo-c.json` (16), `analysis-1-6-vo-d.json` (20) = 69 Einträge, dazu 8 Altfragen aus `altfragen-anki.json` mit `voSection` 6.x (`altklausur-2021-01-27.json`: keine Frage zu Kapitel 6). Skriptum `review/skriptum/kapitel-6.md`, Abschnitte 6.1–6.24 vollständig; Kapitel 6 in `vo-kapitel.json`.
Ergebnis: 6 Fehler, 5 Verbesserungen, 4 Hinweise

Alle 8 vorgeschlagenen neuen Einträge wurden in einer Scratch-Kopie an die Zieldateien angehängt und mit `node tools/check-learn-content.mjs` geprüft: „Keine Fehler" (IDs eindeutig, Pflichtfelder, Anker, KaTeX).

## vo-kapitel.json

Kapitel 6 hat 24 Abschnitte 6.1–6.24. Nummern, Anker und Titel stimmen mit den Überschriften im Skriptum überein; alle Anker existieren in `docs/analysis-1/index.html`. Kein Befund.

## voSection / source

Automatisch geprüft (Anker → Abschnitt im Skriptum, `sourceLabel` → Abschnitt): Alle 69 VO-Einträge sind konsistent, alle `source`-Anker existieren. Abweichungen nur bei zwei Altfragen (Befunde 1, 2). Inhaltlich passen die Anker zum abgefragten Element; drei Anker sind unscharf (Befund 11, Hinweise 12, 13).

## Abdeckungstabelle

B = Beweis/Herleitung wird abgefragt. „ohne Beweis" = Skriptum gibt keinen Beweis.

| Element | Anker | Frage-IDs | gedeckt |
|---|---|---|---|
| 6.1 Satz 3.12 (ausgearbeitete Fassung) + Beweis Schritt 1–3 | Abschnitt 6.1 (kein eigener Anker; Satz 3.12 selbst in 5.3) | vo-6-1-potenzgrenzwert-variabel (B); ergänzend vo-5-3-exp-* | ja |
| Lemma 7 + Beweis | lem-7 | vo-6-1-gleichmaessig-wandernde-stelle (B) | ja |
| Lemma 8 + Beweis | lem-8 | vo-6-1-produkt-abschaetzung (B) | ja |
| Bem. 21 ((1+w_n/n)^n → Σζ^k/k!) | bem-21 | vo-6-1-potenzgrenzwert-variabel (B) | ja |
| NG 1 | ng-1 | (implizit in vo-6-1-potenzgrenzwert-variabel) | teilweise (NG) |
| Def. 33 Exponentialfunktion | def-33 | vo-6-2-exp-und-e | ja |
| Bem. 22 e = lim (1+1/n)^n = Σ1/k! = exp(1) | bem-22 | vo-6-2-exp-und-e | ja |
| NG 2, NG 3 | ng-2, ng-3 | – | nein (NG, Hinweis 14) |
| Bem. 23 e irrational + Beweis | bem-23 | vo-6-2-e-irrational (B) | ja |
| Bem. 24 exp(p/q), Eindeutigkeit auf ℝ | bem-24 | vo-6-2-exp-auf-q-und-r (B) | ja |
| NG 4 (keine Eindeutigkeit auf ℂ) | ng-4 | – | nein (NG, Hinweis 14) |
| 6.3 Eigenschaften der reellen exp (positiv, streng wachsend, bijektiv auf ℝ₊) | die-reelle-exponentialfunktion-und-der-logarithmus | vo-6-3-reelle-exp-bijektiv (B) | ja |
| NG 5 | ng-5 | (Inhalt in vo-6-3-reelle-exp-bijektiv) | ja |
| Bem. 25 Wachstum e^x/x^m + Beweis | bem-25 | vo-6-3-exp-log-wachstum (B) | ja |
| NG 6 (m = m(x)) | ng-6 | – | nein (NG, Hinweis 14) |
| Bem. 26 ln als Umkehrfunktion | bem-26 | vo-6-3-definition-ln | ja |
| NG 7 ln y = lim n(y^{1/n} − 1) | ng-7 | – | nein (NG, Hinweis 14) |
| Def. 34 Monotonie | def-34 | vo-6-3-monotonie-arten | ja |
| Bem. 27 streng monoton ⇒ injektiv | bem-27 | vo-6-3-monotonie-arten | ja |
| Satz 3.13 Stetigkeit der Umkehrfunktion + Beweis | satz-3.13 | vo-6-3-inverse-stetig (B) | ja |
| Bem. 28 ln streng wachsend, bijektiv, stetig | bem-28 | vo-6-3-definition-ln | ja |
| Def. 35 a^x, x^α | def-35 | vo-6-3-potenz-log-basis | ja |
| Bem. 29 log_a, ln(xy) = ln x + ln y | bem-29 | vo-6-3-potenz-log-basis (B) | ja |
| Bem. 30 Wachstum des Logarithmus | bem-30 | vo-6-3-exp-log-wachstum (B) | ja |
| 6.4 Binomische Reihe, B_s = exp(s ln(1+x)), log. Reihe | sec:logreihe | vo-6-4-binomialreihe-logreihe (B) | ja |
| Bem. 31 Σ(−1)^{k−1}/k = ln 2 | bem-31 | vo-6-4-ln-zwei-randwert (B) | ja |
| Bem. 32 ln((1+x)/(1−x)) | bem-32 | vo-6-4-logreihe-ungerade | ja |
| 6.5 cos/sin als Reihen, Eulersche Formel, Symmetrie, Pythagoras, Schranken | winkelfunktionen | vo-6-5-euler-pythagoras (B), anki-1636051641540 | ja |
| Additionstheoreme (+ Differenzformeln) | winkelfunktionen / ng-8 | vo-6-5-additionstheoreme-beweisen (B), anki-1635941445054 | ja |
| Doppelwinkel, Summen-/Produkt-/Summenformeln | winkelfunktionen / ng-8 | vo-6-5-doppelwinkel-produkt-summe (B), vo-6-5-produkte-summen | ja |
| Bem. 33 Formelübersicht | bem-33 | obige drei | ja |
| 6.6 lim sin x / x = 1 (Potenzreihe) | Abschnitt 6.6 | anki-1635954538854 | ja |
| Lemma 9 Abschätzungen auf [0,2] + Beweis | lem-9 | vo-6-6-leibniz-sin-cos (B) | ja |
| NG 9 (Kosinus erst ab n = 1) | ng-9 | vo-6-6-leibniz-sin-cos | ja |
| Bem. 34 sin > 0 auf (0,2] + Beweis; Einzwick-Grenzwert | bem-34 | vo-6-6-sinus-positiv-kosinus-fallend (B), vo-6-6-sinusquotient-einzwicksatz (B) | ja |
| Bem. 35 Vorzeichenwechsel im Sinus | bem-35 | vo-6-6-sinus-positiv-kosinus-fallend, vo-6-8-gerade-ungerade | ja |
| Bem. 36 cos streng fallend auf [0,2] + Beweis | bem-36 | vo-6-6-sinus-positiv-kosinus-fallend (B) | ja |
| Existenz/Eindeutigkeit der Nullstelle in (√2, 2) | Abschnitt 6.6 | vo-6-6-pi-kosinus-nullstelle (B) | ja |
| Def. 36 π | def-36 | vo-6-6-pi-kosinus-nullstelle, anki-1635941526491, anki-1636051785093 | ja |
| Bem. 37 spezielle Werte, e^{iπ} = −1 + Beweis | bem-37 | vo-6-6-pi-kosinus-nullstelle (B), anki-1635941526491 | ja |
| Bem. 38 Periodizität + Beweis | bem-38 | vo-6-7-cos-sin-intervalle-beweis (B), anki-1636051725477 | ja |
| cos auf [0,π] fallend/bijektiv, auf [π,2π] wachsend; sin = verschobener cos; sin auf [−π/2,π/2] | Abschnitt 6.7 | vo-6-7-cos-sin-intervalle-beweis (B), anki-1636051749963 | ja |
| Def. 37 arccos | def-37 | vo-6-7-arcus-sinus-kosinus | ja |
| Def. 38 arcsin | def-38 | vo-6-7-arcus-sinus-kosinus | ja |
| Bem. 39 cos, sin über e^{±ix} + Beweis | bem-39 | vo-6-7-trig-exp-reell-komplex (B), anki-1636051641540 | ja |
| NG 10 (komplexe Argumente, cos i ≈ 1,54) | ng-10 | – | nein (NG, Hinweis 14) |
| Def. 39 gerade/ungerade | def-39 | vo-6-8-gerade-ungerade | ja |
| Bem. 40 cos gerade, sin ungerade + Beweis | bem-40 | vo-6-8-gerade-ungerade (B) | ja |
| Bem. 41 Nullstellen + Beweis | bem-41 | vo-6-8-tan-cot-definition (B), anki-1636051766154 | ja |
| Def. 40 tan, cot | def-40 | vo-6-8-tan-cot-definition | ja |
| tan auf (−π/2, π/2): Monotonie, Grenzwerte, Bijektivität | Abschnitt 6.8 | vo-6-8-tangens-umkehrbarkeit (B) | ja |
| Def. 41 arctan, Grenzwerte ±π/2 | def-41 | vo-6-8-tangens-umkehrbarkeit | ja |
| Bem. 42 Periode π + Beweis | bem-42 | vo-6-8-tan-cot-definition (B) | ja |
| cot auf (0,π) als −tan(x − π/2) | Abschnitt 6.8 | vo-6-8-arccot-verschiebung | ja |
| Def. 42 arccot | def-42 | vo-6-8-arccot-verschiebung | ja |
| Bem. 43 Additionstheorem tan + Beweis | bem-43 | vo-6-8-tangens-addition (B) | ja |
| Bem. 44 Additionstheorem arctan + Beweis | bem-44 | vo-6-8-arctan-addition (B) | ja |
| NG 11 (st ≥ 1, Korrektur um π) | ng-11 | – | nein (Befund 8) |
| 6.9 Einheitskreis, tan/cot am Kreis, Monotonie am Kreis | der-einheitskreis | vo-6-9-einheitskreis-projektion | ja |
| NG 12 (t als Winkel) | ng-12 | vo-6-11-bogenlaenge | ja |
| Bem. 45 Parametrisierung bijektiv + Beweis | bem-45 | vo-6-10-parametrisierung-bijektiv (B) | ja |
| Bem. 46 Parameter in (−π, π] | bem-46 | vo-6-10-parametrisierung-bijektiv, vo-6-10-polarform-argument | ja |
| NG 13 e^{ia} = e^{ib} ⇔ a − b ∈ 2πℤ | ng-13 / ng:eia | vo-6-10-polarform-argument (B) | ja |
| Polarkoordinaten, Arg(z) | Abschnitt 6.10 | vo-6-10-polarform-argument | ja |
| Herleitung n-te Wurzeln; Bem. 47 | bem-47 | vo-6-10-komplexe-wurzeln (B) | ja |
| Lernbeispiel z³ = −8 | Abschnitt 6.10 (nach bem-47) | – | nein (Befund 3) |
| Bem. 48 FdA vollständig bewiesen | bem-48 | vo-6-10-wurzel-fundamentalsatz | ja |
| 6.11 Polygonzüge, obere Schranke, äquidistante Zerlegungen; Bem. 49 | bem-49 | vo-6-11-bogenlaenge (B) | ja |
| NG 14 (Supremum statt Grenzwert) | ng-14 | vo-6-11-bogenlaenge (teilweise) | teilweise (NG) |
| Bem. 50 Multiplikation in Polarform + Beweis | bem-50 | vo-6-12-polar-multiplikation | ja |
| Bem. 51 Drehstreckung + Beweis | bem-51 | vo-6-12-polar-multiplikation | ja |
| Bem. 52 exp in Re/Im + Beweis | bem-52 | vo-6-12-exp-betrag-winkel (B) | ja |
| NG 15 Periode 2πi, Bild ℂ∖{0}, nicht injektiv | ng-15 | vo-6-12-exp-betrag-winkel | ja |
| 6.13 Bilder von Geraden und Streifen unter exp | der-komplexe-logarithmus | vo-6-13-exp-bild-geraden | ja |
| Bem. 53 Lösungen von e^z = w + Beweis | bem-53 | vo-6-13-komplexe-exp-urbilder (B) | ja |
| Hauptzweig log | txt:hauptzweig | vo-6-13-log-hauptzweig-schnitt | ja |
| NG 16, Vorsicht bei Rechenregeln (log(e^z), log(z₁z₂)) | ng-16 | vo-6-13-log-hauptzweig-schnitt, vo-6-13-log-produktregel | ja |
| 6.14 l(z), e^{l(z)} = 1 + z, Re(1+z) > 0 | Abschnitt 6.14 | vo-6-14-komplexe-log-reihe | ja |
| Bem. 54 l(z) = log(1+z) + Beweis | bem-54 | vo-6-14-komplexe-log-reihe (B) | ja |
| log(1+ix) geometrisch und über die Reihe; Bem. 55 | bem-55 | vo-6-14-arctan-reihe (B) | ja |
| Randpunkt x = 1, arctan 1 = π/4; Bem. 56 Leibniz-Reihe | bem-56 | vo-6-14-leibniz-pi (B) | ja |
| Bem. 57 arctan über log + Beweis | bem-57 | vo-6-15-arctan-als-logquotient (B) | ja |
| (I'), Machins Idee, Bem. 58 + Beweis, Konvergenzvergleich | bem-58 | vo-6-15-machin-reihe (B), anki-1636051785093 | ja |
| 6.16 Fehlerabschätzung I, Schubfach, Bem. 59 + Beweis, unendlich viele p/q | bem-59 | vo-6-16-dirichlet-approximation (B) | ja |
| Lernbeispiel Dirichlet für α = π, Q = 8 | Abschnitt 6.16 | – | nein (Befund 4) |
| Kettenbrüche: Algorithmus, Abbruch, Fehler < 1/q_n² (ohne Beweis) | Abschnitt 6.16 | vo-6-16-kettenbruch-pi | ja |
| Lernbeispiel Kettenbruch von π (7, 15, 1, 292; 22/7, 333/106, 355/113) | Abschnitt 6.16 | – (die ID vo-6-16-kettenbruch-pi fragt π nicht ab) | nein (Befund 4) |
| Transzendenz von π (ohne Beweis) | Abschnitt 6.16 | vo-6-16-pi-transzendent | ja |
| 6.17 Def. cosh, sinh, tanh, coth | hyperbelfunktionen | vo-6-17-hyperbelfunktionen-reihen | ja |
| Bem. 60 Reihen, Symmetrie + Beweis; cosh(ix), sinh(ix) | bem-60 | vo-6-17-hyperbelfunktionen-reihen (B) | ja |
| Monotonie/Bijektivität cosh, sinh; Arcosh, Arsinh | hyperbelfunktionen | vo-6-17-hyperbel-umkehrbarkeit (B) | ja |
| tanh, coth, Artanh, Arcoth: Wertebereiche | hyperbelfunktionen | vo-6-17-tanh-coth-werte (B) | ja |
| Logarithmusformeln der Areafunktionen | hyperbelfunktionen | vo-6-17-area-cosh-sinh (B), vo-6-17-area-tanh-coth (B) | ja |
| Verbindung Artanh(iy) = i arctan y und log(y + i√(1−y²)) = i arccos y | hyperbelfunktionen | – | nein (Befund 7) |
| Bem. 61 cosh² − sinh² = 1 + Beweis | bem-61 | vo-6-18-hyperbel-parametrisierung (B) | ja |
| Hyperbel als Ortslinie, Bedingung 0 < l < 2a | die-hyperbel | vo-6-18-hyperbel-brennpunkte | ja |
| Bem. 62 Hyperbelgleichung + Beweis + Umkehrung | bem-62 | vo-6-18-hyperbel-brennpunkte (B) | ja |
| Bem. 63 Parametrisierung + Beweis | bem-63 | vo-6-18-hyperbel-parametrisierung (B) | ja |
| Asymptoten y = ±(β/α)x | Abschnitt 6.18 | – | nein (Hinweis 15) |
| Bem. 64 Hyperbelsektor t/2 (ohne Beweis) | bem-64 | vo-6-18-hyperbel-sektor | ja |
| 6.19 Kegelschnitte, Dandelin, Leitgerade/Exzentrizität | kegelschnitte | vo-6-19-kegelschnitt-klassifikation, vo-6-19-dandelin-brennpunkte | ja |
| Bem. 65 Additionstheoreme cosh, sinh + Beweis | bem-65 | vo-6-20-hyperbel-addition (B) | ja |
| 6.21 Monotonie a^x, x^α | zusammenfassung-elementare-funktionen | vo-6-21-potenz-monotonie | ja |
| Bem. 66 alle Lösungen cos x = y + Beweis | bem-66 | vo-6-21-loesungen-kosinus (B) | ja |
| Bem. 67 alle Lösungen sin x = y + Beweis | bem-67 | vo-6-21-loesungen-sinus (B) | ja |
| Bem. 68 Arg über arccos + Beweis | bem-68 | vo-6-22-argument-arccos (B) | ja |
| Lernbeispiel z⁵ = 2 − i | Abschnitt 6.22 | – | nein (Befund 5) |
| NG 17 cos(2π/5) = (√5 − 1)/4 („typische Übungsaufgabe") | ng-17 | – | nein (Befund 6) |
| 6.23 elementare Konstruktionen (6, 3, 4, 2n, 5; 7 nicht) | konstruierbare-regelmäßige-n-ecke | – | nein (Befund 9) |
| Bem. 69 Satz von Gauß (ohne Beweis) | bem-69 | vo-6-23-regelmaessige-vielecke | ja (Aussage); Anwendung auf Beispiele fehlt (Befund 9) |
| Fermatsche Primzahlen, F₅ zusammengesetzt, Beispiele 7, 9, 15, 51 | Abschnitt 6.23 | – | nein (Befund 9) |
| 6.24 Übersicht Arcusfunktionen, tan/cot | zusammenfassung-arcusfunktionen-tangens-und-hyperbelfunktionen | vo-6-24-arcus-uebersicht | ja |
| tan(π/4) = 1 | Abschnitt 6.24 / 6.14 | vo-6-14-leibniz-pi | ja |
| Kettenlinie y = a cosh(x/a) | Abschnitt 6.24 | – | nein (Befund 10) |

Fazit: Alle nummerierten Definitionen, Sätze, Lemmata und Bemerkungen sind abgedeckt, die Beweise werden durchweg mit abgefragt. Es fehlen die vier Lernbeispiele (z³ = −8, Dirichlet für π, Kettenbruch von π, z⁵ = 2 − i), die „typische Übungsaufgabe" cos(2π/5), die die Konstruierbarkeit des Fünfecks in 6.23 begründet, und einige unnummerierte Passagen mit eigenem Inhalt.

## Befunde

### 1. [Fehler] altfragen-anki.json · anki-1636051766154 · voSection
**Befund:** `"voSection": "6.7"`, aber `"source": "bem-41"` und `"sourceLabel": "§ 6.8 der VO-Mitschrift"`. Bemerkung 41 (Nullstellen von Kosinus und Sinus, `[#bem-41]`) steht im Skriptum in 6.8 „Gerade und ungerade Funktionen, Tangens und Cotangens". Die Frage wird daher unter dem falschen Abschnitt einsortiert.
**Korrektur:** `"voSection": "6.8"` (ID, source und sourceLabel bleiben).

### 2. [Fehler] altfragen-anki.json · anki-1636051785093 · voSection
**Befund:** `"voSection": "6.6"`, aber `"source": "bem-58"` (Machinsche Formel, `[#bem-58]`, Abschnitt 6.15) und `"sourceLabel": "§ 6.15 der VO-Mitschrift · Machinsche Formel"`. Die Frage verbindet die Definition von π (6.6) mit der Machin-Formel und ihrer Reihe (6.15). Abschnitt und Anker widersprechen sich. Die π-Definition ist in 6.6 schon durch vo-6-6-pi-kosinus-nullstelle und anki-1635941526491 abgedeckt; der eigentliche Mehrwert dieser Karte ist die Machin-Reihe.
**Korrektur:** `"voSection": "6.15"` (source und sourceLabel passen dann). Alternativ, falls die Karte in 6.6 bleiben soll: `"source": "def-36"`, `"sourceLabel": "§ 6.6 der VO-Mitschrift · Definition 36"`. Empfohlen: die erste Variante.

### 3. [Fehler] analysis-1-6-vo-c.json · (fehlt) · Lernbeispiel z³ = −8
**Befund:** Das Lernbeispiel in 6.10 nach `[#bem-47]` („Lernbeispiel: $z^3 = -8$ … $z_0 = 2e^{i\pi/3} = 1 + i\sqrt3, z_1 = 2e^{i\pi} = -2, z_2 = 2e^{i5\pi/3} = 1 - i\sqrt3$") wird von keiner Frage abgefragt. vo-6-10-komplexe-wurzeln behandelt nur die allgemeine Formel, vo-1-4-kubische-einheitswurzeln nur z³ = 1 per Faktorisierung.
**Korrektur:** neuer Eintrag.

Zieldatei: `docs/learn/content/analysis-1-6-vo-c.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-10-wurzeln-minus-acht",
  "voSection": "6.10",
  "type": "proof",
  "title": "Lernbeispiel: Alle Lösungen von z³ = −8",
  "source": "bem-47",
  "sourceLabel": "§ 6.10 der VO-Mitschrift · Lernbeispiel",
  "question": "Bestimme mit der Formel für \\(n\\)-te Wurzeln komplexer Zahlen alle Lösungen von \\(z^3=-8\\), zuerst in Polarform und dann in der Form \\(x+iy\\). Mache für mindestens eine Lösung die Probe.",
  "hints": [
    "Schreibe \\(-8=|w|\\,e^{i\\Phi}\\) mit \\(|w|=8\\) und \\(\\Phi=\\operatorname{Arg}(-8)\\in[0,2\\pi)\\).",
    "Die Lösungen sind \\(z_k=\\sqrt[3]{8}\\,e^{i\\Phi/3}\\,e^{2k\\pi i/3}\\) für \\(k=0,1,2\\)."
  ],
  "solution": [
    "Es ist \\(w=-8=8\\,e^{i\\pi}\\), also \\(|w|=8\\), \\(\\Phi=\\pi\\) und \\(n=3\\). Der gemeinsame Betrag aller Lösungen ist \\(\\sqrt[3]{8}=2\\).",
    "\\[z_0=2e^{i\\pi/3}=1+i\\sqrt3,\\qquad z_1=2e^{i\\pi}=-2,\\qquad z_2=2e^{i5\\pi/3}=1-i\\sqrt3.\\]",
    "Probe für \\(z_1\\): \\((-2)^3=-8\\). Probe für \\(z_0\\): \\((1+i\\sqrt3)^2=-2+2i\\sqrt3\\) und \\((-2+2i\\sqrt3)(1+i\\sqrt3)=-2-6=-8\\).",
    "Die drei Lösungen liegen auf dem Kreis mit Radius \\(2\\) und bilden ein gleichseitiges Dreieck. Von einer zur nächsten kommt man durch Multiplikation mit \\(e^{2\\pi i/3}\\)."
  ],
  "checks": [
    "Betrag \\(2\\) und Argument \\(\\Phi=\\pi\\) sind richtig bestimmt.",
    "Es werden genau drei verschiedene Lösungen mit Winkeln \\(\\pi/3\\), \\(\\pi\\) und \\(5\\pi/3\\) angegeben.",
    "Mindestens eine Probe wird durchgerechnet."
  ]
}
```

### 4. [Fehler] analysis-1-6-vo-d.json · (fehlt) · Lernbeispiele Dirichlet für π und Kettenbruch von π
**Befund:** Abschnitt 6.16 enthält zwei Lernbeispiele: „Dirichlet für $\alpha = \pi$, $Q = 8$ … $q = 8 - 1 = 7$ und $p = \lfloor 8\pi \rfloor - \lfloor \pi \rfloor = 25 - 3 = 22$" und „Kettenbruch von $\pi$ … $a_1 = 7$, $a_2 = 15$, $a_3 = 1$, $a_4 = 292$ … $\frac{355}{113}$ ist besonders gut, weil danach das große $a_4 = 292$ kommt". Keine Frage fragt sie ab. Die ID vo-6-16-kettenbruch-pi deutet darauf hin, dass das geplant war, ihre Frage behandelt aber nur den allgemeinen Algorithmus. 22/7, 333/106 und 355/113 kommen in keiner Frage zu Kapitel 6 vor.
**Korrektur:** neuer Eintrag (beide Lernbeispiele, da sie aufeinander aufbauen).

Zieldatei: `docs/learn/content/analysis-1-6-vo-d.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-16-pi-naeherungsbrueche",
  "voSection": "6.16",
  "type": "proof",
  "title": "Lernbeispiele: Gute Brüche für π nach Dirichlet und Kettenbruch",
  "source": "rationale-approximation-dirichlet-und-kettenbrüche",
  "sourceLabel": "§ 6.16 der VO-Mitschrift · Lernbeispiele",
  "question": "(a) Führe den Schubfachschluss von Dirichlet für \\(\\alpha=\\pi\\) und \\(Q=8\\) durch: Welche zwei Nachkommaanteile von \\(k\\pi\\), \\(k=0,\\dots,8\\), liegen im selben Intervall \\([\\ell/8,(\\ell+1)/8)\\), und welcher Bruch \\(p/q\\) entsteht? Prüfe die Schranke \\(|\\pi-p/q|<1/(qQ)\\). (b) Berechne die Kettenbruchkoeffizienten \\(a_1,\\dots,a_4\\) von \\(\\pi\\) und die Näherungsbrüche bis \\(355/113\\). Warum ist \\(355/113\\) besonders gut?",
  "hints": [
    "Für (a): \\(\\pi\\approx3{,}1416\\) und \\(8\\pi\\approx25{,}1327\\).",
    "Für (b): Nachkommaanteil nehmen, Kehrwert bilden, ganzzahligen Teil abschneiden. Es ist \\(1/0{,}14159\\ldots\\approx7{,}0625\\)."
  ],
  "solution": [
    "(a) Die Nachkommaanteile von \\(k\\pi\\) für \\(k=1\\) (\\(0{,}1416\\)) und \\(k=8\\) (\\(0{,}1327\\)) liegen beide in \\([\\tfrac18,\\tfrac28)\\). Also \\(q=8-1=7\\) und \\(p=\\lfloor8\\pi\\rfloor-\\lfloor\\pi\\rfloor=25-3=22\\).",
    "\\[|7\\pi-22|\\approx0{,}0089<\\tfrac18,\\qquad \\Big|\\pi-\\frac{22}{7}\\Big|\\approx0{,}0013<\\frac{1}{7\\cdot8}\\le\\frac{1}{49}.\\]",
    "(b) \\(\\alpha_0=0{,}14159\\ldots\\), \\(1/\\alpha_0=7{,}0625\\ldots\\), \\(a_1=7\\). Dann \\(\\alpha_1=0{,}0625\\ldots\\), \\(1/\\alpha_1=15{,}9966\\ldots\\), \\(a_2=15\\). Weiter \\(\\alpha_2=0{,}9966\\ldots\\), \\(1/\\alpha_2=1{,}0034\\ldots\\), \\(a_3=1\\), und \\(\\alpha_3=0{,}0034\\ldots\\), \\(1/\\alpha_3=292{,}63\\ldots\\), \\(a_4=292\\).",
    "Abbrechen liefert \\(3\\), \\(3+\\frac17=\\frac{22}{7}\\), \\(3+\\cfrac{1}{7+\\frac1{15}}=\\frac{333}{106}\\) und \\(3+\\cfrac{1}{7+\\cfrac{1}{15+\\frac11}}=\\frac{355}{113}\\). Die Fehler \\(1{,}3\\cdot10^{-3}\\), \\(8{,}3\\cdot10^{-5}\\) und \\(2{,}7\\cdot10^{-7}\\) liegen jeweils unter \\(1/q_n^2\\).",
    "\\(\\frac{355}{113}\\) ist besonders gut, weil danach der große Koeffizient \\(a_4=292\\) kommt. Der weggelassene Rest \\(\\frac{1}{292+\\cdots}\\) ist daher winzig."
  ],
  "checks": [
    "In (a) werden \\(k_1=8\\), \\(k_2=1\\), \\(q=7\\) und \\(p=22\\) richtig bestimmt.",
    "In (b) stimmen die Koeffizienten \\(7,15,1,292\\) und die Näherungsbrüche \\(22/7\\), \\(333/106\\), \\(355/113\\).",
    "Die besondere Güte von 355/113 wird mit dem großen nächsten Koeffizienten begründet."
  ]
}
```

### 5. [Fehler] analysis-1-6-vo-d.json · (fehlt) · Lernbeispiel z⁵ = 2 − i
**Befund:** Das Lernbeispiel in 6.22 („Lernbeispiel: $z^5 = 2 - i$ … $\psi = -\arccos\big(\frac{2}{\sqrt5}\big) \approx -0{,}4636$ … $z_5 = z_0 \cdot e^{2\pi i} = z_0$") ist das Anwendungsbeispiel zu Bem. 68 und zur Wurzelformel. Es wird von keiner Frage abgefragt; vo-6-22-argument-arccos fragt nur die allgemeine Formel ab.
**Korrektur:** neuer Eintrag.

Zieldatei: `docs/learn/content/analysis-1-6-vo-d.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-22-fuenfte-wurzeln-beispiel",
  "voSection": "6.22",
  "type": "proof",
  "title": "Lernbeispiel: Die fünf Lösungen von z⁵ = 2 − i",
  "source": "das-argument-mit-arccos-und-ein-beispiel-für-n-te-wurzeln",
  "sourceLabel": "§ 6.22 der VO-Mitschrift · Lernbeispiel",
  "question": "Bestimme alle Lösungen von \\(z^5=2-i\\). Ermittle dazu das Argument von \\(2-i\\) in \\((-\\pi,\\pi]\\) mit dem Arcus cosinus, gib Betrag und Winkel der Lösungen an und erkläre, warum es kein neues \\(z_5\\) gibt.",
  "hints": [
    "Es ist \\(|2-i|=\\sqrt5\\). Wegen \\(\\operatorname{Im}(2-i)<0\\) ist das Argument \\(-\\arccos(2/\\sqrt5)\\).",
    "Der Betrag der Lösungen ist \\(\\sqrt[5]{\\sqrt5}\\), der Winkelabstand \\(2\\pi/5\\)."
  ],
  "solution": [
    "\\(|w|=\\sqrt{2^2+1^2}=\\sqrt5\\). Wegen \\(y=-1<0\\) ist \\(\\psi=-\\arccos\\big(\\tfrac{2}{\\sqrt5}\\big)\\approx-0{,}4636\\), also \\(2-i=\\sqrt5\\,e^{-0{,}4636\\,i}\\).",
    "Die Lösungen sind \\[z_k=\\sqrt[10]{5}\\;e^{i\\psi/5}\\;e^{2k\\pi i/5},\\qquad k=0,1,2,3,4,\\] mit Betrag \\(\\sqrt[10]{5}\\approx1{,}1746\\). Der Winkel von \\(z_0\\) ist \\(\\psi/5\\approx-0{,}0927\\), und von Lösung zu Lösung kommen \\(2\\pi/5\\approx1{,}2566\\) dazu: \\(1{,}1639\\), \\(2{,}4205\\), \\(3{,}6772\\), \\(4{,}9338\\).",
    "Zahlenwerte: \\(z_0\\approx1{,}1696-0{,}1088\\,i\\), \\(z_1\\approx0{,}4649+1{,}0787\\,i\\), \\(z_2\\approx-0{,}8823+0{,}7755\\,i\\), \\(z_3\\approx-1{,}0101-0{,}5995\\,i\\), \\(z_4\\approx0{,}2580-1{,}1459\\,i\\).",
    "\\(z_5=z_0\\,e^{2\\pi i}=z_0\\) ist keine neue Lösung. Die fünf Lösungen bilden ein regelmäßiges Fünfeck. Dass \\(\\psi\\) nicht in \\([0,2\\pi)\\) liegt, stört nicht: In der Wurzelformel darf jedes Argument von \\(w\\) stehen."
  ],
  "checks": [
    "Das Vorzeichen des Arguments folgt aus \\(\\operatorname{Im}(2-i)<0\\).",
    "Betrag \\(\\sqrt[10]{5}\\) und Winkel \\(\\psi/5+2k\\pi/5\\), \\(k=0,\\dots,4\\), sind richtig.",
    "Es wird begründet, warum \\(k=5\\) keine neue Lösung liefert."
  ]
}
```

### 6. [Fehler] analysis-1-6-vo-d.json · (fehlt) · Nebengedanken 17: cos(2π/5)
**Befund:** `[#ng-17]` „Wie berechnet man $\cos\big(\frac{2\pi}{5}\big)$? (Typische Übungsaufgabe) … $\cos\big(\frac{2\pi}{5}\big) = \frac{\sqrt5 - 1}{4}$ … kann man … das regelmäßige Fünfeck mit Zirkel und Lineal konstruieren." Das Skriptum nennt es ausdrücklich eine typische Übungsaufgabe, und 6.23 stützt die Konstruierbarkeit des Fünfecks darauf („Fünfeck: möglich, wegen $\cos(\frac{2\pi}5) = \frac{\sqrt5 - 1}4$ (siehe die Nebengedanken oben)"). Keine Frage fragt es ab.
**Korrektur:** neuer Eintrag.

Zieldatei: `docs/learn/content/analysis-1-6-vo-d.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-22-cos-zwei-pi-fuenftel",
  "voSection": "6.22",
  "type": "proof",
  "title": "cos(2π/5) aus den fünften Einheitswurzeln",
  "source": "ng-17",
  "sourceLabel": "§ 6.22 der VO-Mitschrift · Nebengedanken 17",
  "question": "Sei \\(\\zeta=e^{2\\pi i/5}\\) und \\(c=\\cos(2\\pi/5)\\). Zeige \\(1+\\zeta+\\zeta^2+\\zeta^3+\\zeta^4=0\\) und leite daraus \\(c=\\frac{\\sqrt5-1}{4}\\) her. Was folgt daraus für das regelmäßige Fünfeck?",
  "hints": [
    "Faktorisiere \\(\\zeta^5-1=(\\zeta-1)(1+\\zeta+\\zeta^2+\\zeta^3+\\zeta^4)\\).",
    "Wegen \\(|\\zeta|=1\\) ist \\(\\zeta^4=\\overline\\zeta\\) und \\(\\zeta^3=\\overline{\\zeta^2}\\). Verwende \\(\\cos(2t)=2\\cos^2t-1\\)."
  ],
  "solution": [
    "Es ist \\(\\zeta^5=e^{2\\pi i}=1\\) und \\(\\zeta\\ne1\\). Aus \\(0=\\zeta^5-1=(\\zeta-1)(1+\\zeta+\\zeta^2+\\zeta^3+\\zeta^4)\\) folgt \\(1+\\zeta+\\zeta^2+\\zeta^3+\\zeta^4=0\\).",
    "Wegen \\(\\zeta^4=\\zeta^{-1}=\\overline\\zeta\\) ist \\(\\zeta+\\zeta^4=2\\operatorname{Re}\\zeta=2c\\). Ebenso ist \\(\\zeta^2+\\zeta^3=2\\cos(4\\pi/5)=2(2c^2-1)\\) nach dem Doppelwinkelsatz.",
    "Einsetzen: \\[1+2c+4c^2-2=0\\iff4c^2+2c-1=0\\iff c=\\frac{-1\\pm\\sqrt5}{4}.\\]",
    "Da \\(0<2\\pi/5<\\pi/2\\) und \\(\\cos\\) auf \\([0,\\pi/2]\\) streng fällt mit \\(\\cos(\\pi/2)=0\\), ist \\(c>0\\). Also \\(\\cos(2\\pi/5)=\\frac{\\sqrt5-1}{4}\\approx0{,}309\\).",
    "Weil darin nur eine Quadratwurzel vorkommt, lässt sich der Winkel \\(2\\pi/5\\) und damit das regelmäßige Fünfeck mit Zirkel und Lineal konstruieren."
  ],
  "checks": [
    "Die Summe der fünften Einheitswurzeln wird über die Faktorisierung begründet.",
    "Die Paare \\(\\zeta+\\zeta^4\\) und \\(\\zeta^2+\\zeta^3\\) werden richtig durch \\(c\\) ausgedrückt.",
    "Die richtige Lösung der quadratischen Gleichung wird über \\(c>0\\) ausgewählt."
  ]
}
```

### 7. [Verbesserung] analysis-1-6-vo-d.json · (fehlt) · Areafunktionen und Arcusfunktionen
**Befund:** Die zwei Absätze am Ende von 6.17 („Verbindung zum Arcus tangens … $\operatorname{Artanh}(iy) = \ldots = i\arctan(y)$" und „Verbindung zum Arcus cosinus … $\log\big(y + i\sqrt{1 - y^2}\big) = \log\big(e^{it}\big) = it = i\arccos(y)$ … Für $y = -1$ … ist der Hauptzweig nicht definiert") haben eigenen Inhalt mit eigener Herleitung und verbinden 6.13, 6.15 und 6.17. Keine Frage fragt sie ab. Sie sind unnummeriert und nicht zentral, daher Verbesserung.
**Korrektur:** neuer Eintrag.

Zieldatei: `docs/learn/content/analysis-1-6-vo-d.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-17-area-und-arcus",
  "voSection": "6.17",
  "type": "proof",
  "title": "Areafunktionen und Arcusfunktionen über den komplexen Logarithmus",
  "source": "hyperbelfunktionen",
  "sourceLabel": "§ 6.17 der VO-Mitschrift",
  "question": "Setze in \\(\\operatorname{Artanh}(y)=\\frac12\\ln\\frac{1+y}{1-y}\\) formal \\(iy\\) ein und verwende den Hauptzweig \\(\\log\\). Was ergibt sich? Zeige außerdem \\(\\log\\big(y+i\\sqrt{1-y^2}\\big)=i\\arccos(y)\\) für \\(-1<y\\le1\\). Warum ist \\(y=-1\\) ausgeschlossen?",
  "hints": [
    "Verwende \\(\\log\\big(\\frac{1+ix}{1-ix}\\big)=2i\\arctan(x)\\).",
    "Setze \\(t=\\arccos(y)\\in[0,\\pi]\\). Dann ist \\(y=\\cos t\\) und \\(\\sqrt{1-y^2}=\\sin t\\)."
  ],
  "solution": [
    "Mit dem Arcus tangens über den Logarithmus ist \\[\\operatorname{Artanh}(iy)=\\tfrac12\\log\\Big(\\frac{1+iy}{1-iy}\\Big)=\\tfrac12\\cdot2i\\arctan(y)=i\\arctan(y).\\] Das passt zu \\(\\tanh(ix)=\\frac{\\sinh(ix)}{\\cosh(ix)}=\\frac{i\\sin x}{\\cos x}=i\\tan x\\).",
    "Sei \\(t=\\arccos(y)\\in[0,\\pi]\\). Dann ist \\(y=\\cos t\\) und, da \\(\\sin\\ge0\\) auf \\([0,\\pi]\\), \\(\\sqrt{1-y^2}=\\sin t\\). Also \\(y+i\\sqrt{1-y^2}=e^{it}\\) liegt auf dem oberen Halbkreis.",
    "Für \\(-1<y\\le1\\) ist \\(t\\in[0,\\pi)\\). Der Punkt \\(e^{it}\\) liegt nicht auf \\(\\mathbb R_0^-\\), hat Betrag \\(1\\) und Hauptargument \\(t\\). Also \\(\\log(e^{it})=0+it=i\\arccos(y)\\). Formal entspricht das \\(\\operatorname{Arcosh}(y)=\\log\\big(y+\\sqrt{y^2-1}\\big)\\) mit \\(\\sqrt{y^2-1}=i\\sqrt{1-y^2}\\), passend zu \\(\\cosh(ix)=\\cos x\\).",
    "Für \\(y=-1\\) ist \\(e^{i\\pi}=-1\\in\\mathbb R_0^-\\). Dort ist der Hauptzweig nicht definiert."
  ],
  "checks": [
    "Die Formel für \\(\\operatorname{Artanh}(iy)\\) wird auf \\(\\log\\frac{1+iy}{1-iy}=2i\\arctan y\\) zurückgeführt.",
    "Das Vorzeichen \\(\\sqrt{1-y^2}=\\sin t\\) wird mit \\(\\sin\\ge0\\) auf \\([0,\\pi]\\) begründet.",
    "Der Ausschluss von \\(y=-1\\) wird mit dem Definitionsbereich \\(\\mathbb C\\setminus\\mathbb R_0^-\\) begründet."
  ]
}
```

### 8. [Verbesserung] analysis-1-6-vo-b.json · (fehlt) · Nebengedanken 11: arctan-Summe bei st ≥ 1
**Befund:** `[#ng-11]` „Für $st = 1$ … $\arctan(s) + \arctan(\frac1s) = \frac\pi2$ für $s > 0$. Für $st > 1$ … $\arctan(s) + \arctan(t) = \arctan\big(\frac{s+t}{1-st}\big) + \pi$. Beispiel: $s = t = 2$ …". vo-6-8-arctan-addition fragt zwar „Welche Rolle spielt das Hauptintervall?", behandelt aber den Fall st ≥ 1 nicht. Der Fall ist für die Anwendung der Formel (z. B. bei Machin) und für Klausuren typisch.
**Korrektur:** neuer Eintrag.

Zieldatei: `docs/learn/content/analysis-1-6-vo-b.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-8-arctan-summe-korrektur",
  "voSection": "6.8",
  "type": "proof",
  "title": "Arcus-tangens-Summe bei st ≥ 1",
  "source": "ng-11",
  "sourceLabel": "§ 6.8 der VO-Mitschrift · Nebengedanken 11",
  "question": "Seien \\(s,t>0\\). Was gilt für \\(\\arctan s+\\arctan t\\), wenn \\(st=1\\) bzw. \\(st>1\\)? Begründe die Korrektur um \\(\\pi\\) und prüfe sie für \\(s=t=2\\).",
  "hints": [
    "Mit \\(x=\\arctan s\\), \\(y=\\arctan t\\in(0,\\pi/2)\\) gilt wie im Beweis des Additionstheorems: \\(x+y<\\pi/2\\iff st<1\\).",
    "Der Tangens hat die Periode \\(\\pi\\)."
  ],
  "solution": [
    "Sei \\(x=\\arctan s\\), \\(y=\\arctan t\\in(0,\\tfrac\\pi2)\\). Wie im Beweis des Additionstheorems ist \\(y=\\tfrac\\pi2-x\\iff\\tan y=\\frac1{\\tan x}\\iff st=1\\). Für \\(st=1\\) ist also \\(\\arctan s+\\arctan t=\\tfrac\\pi2\\), z. B. \\(\\arctan s+\\arctan\\frac1s=\\frac\\pi2\\) für \\(s>0\\). Der Bruch \\(\\frac{s+t}{1-st}\\) ist dann nicht definiert.",
    "Für \\(st>1\\) ist \\(x+y\\in(\\tfrac\\pi2,\\pi)\\), also \\(\\cos(x+y)\\ne0\\), und das Tangens-Additionstheorem gibt \\(\\tan(x+y)=\\frac{s+t}{1-st}\\). Wegen der Periode \\(\\pi\\) gilt auch \\(\\tan(x+y-\\pi)=\\frac{s+t}{1-st}\\), und \\(x+y-\\pi\\in(-\\tfrac\\pi2,0)\\) liegt im Hauptintervall. Daher \\[\\arctan s+\\arctan t=\\arctan\\Big(\\frac{s+t}{1-st}\\Big)+\\pi.\\]",
    "Probe für \\(s=t=2\\): links \\(2\\arctan2\\approx2{,}21\\), rechts \\(\\arctan(-\\tfrac43)+\\pi\\approx-0{,}93+3{,}14=2{,}21\\)."
  ],
  "checks": [
    "Der Fall \\(st=1\\) liefert die Summe \\(\\pi/2\\).",
    "Für \\(st>1\\) wird die Korrektur um \\(\\pi\\) über das Hauptintervall und die Periode \\(\\pi\\) begründet.",
    "Die Probe mit s = t = 2 ist richtig gerechnet."
  ]
}
```

### 9. [Verbesserung] analysis-1-6-vo-d.json · (fehlt) · Satz von Gauß an Beispielen
**Befund:** vo-6-23-regelmaessige-vielecke fragt nur die Bedingung aus `[#bem-69]` ab. Der Inhalt von 6.23 drumherum fehlt: die elementaren Konstruktionen („Sechseck … Dreieck … Viereck … Aus dem $n$-Eck bekommt man immer das $2n$-Eck"), die Liste der bekannten Fermatschen Primzahlen, „$4294967297 = 641 \cdot 6700417$", Gauß 1796 / Wantzel 1837 und die Beispiele „$n = 7$ … $n = 9 = 3 \cdot 3$ … nicht konstruierbar. $n = 15 = 3 \cdot 5$ und $n = 51 = 3 \cdot 17$ sind konstruierbar." Die Anwendung des Kriteriums wird nicht geübt.
**Korrektur:** neuer Quiz-Eintrag.

Zieldatei: `docs/learn/content/analysis-1-6-vo-d.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-23-konstruierbar-beispiele",
  "voSection": "6.23",
  "type": "quiz",
  "title": "Satz von Gauß an Beispielen",
  "source": "bem-69",
  "sourceLabel": "§ 6.23 der VO-Mitschrift · Satz von Gauß",
  "question": "Welches dieser regelmäßigen \\(n\\)-Ecke ist nach dem Satz von Gauß mit Zirkel und Lineal konstruierbar?",
  "options": [
    {
      "label": "Das 7-Eck",
      "feedback": "Nein. \\(7\\) ist eine Primzahl, aber keine Fermatsche Primzahl \\(2^{2^m}+1\\)."
    },
    {
      "label": "Das 9-Eck",
      "feedback": "Nein. \\(9=3\\cdot3\\) enthält die Fermatsche Primzahl \\(3\\) doppelt. Die Primfaktoren müssen paarweise verschieden sein."
    },
    {
      "label": "Das 51-Eck",
      "feedback": "Richtig. \\(51=3\\cdot17\\) ist ein Produkt verschiedener Fermatscher Primzahlen \\(3=2^{2^0}+1\\) und \\(17=2^{2^2}+1\\)."
    },
    {
      "label": "Das 25-Eck",
      "feedback": "Nein. \\(25=5\\cdot5\\) enthält die Fermatsche Primzahl \\(5\\) doppelt."
    }
  ],
  "correct": 2,
  "hints": [
    "Zerlege \\(n\\) in Primfaktoren. Erlaubt sind eine beliebige Zweierpotenz und paarweise verschiedene Primzahlen der Form \\(2^{2^m}+1\\)."
  ],
  "solution": [
    "Nach dem Satz von Gauß ist das regelmäßige \\(n\\)-Eck genau dann konstruierbar, wenn \\(n=2^k p_1\\cdots p_r\\) mit \\(k\\in\\mathbb N_0\\) und paarweise verschiedenen Fermatschen Primzahlen \\(p_l=2^{2^m}+1\\).",
    "Bekannt sind nur die Fermatschen Primzahlen \\(3,5,17,257,65537\\). Für \\(m=5\\) ist \\(2^{32}+1=641\\cdot6700417\\) nicht prim (Euler).",
    "Also: \\(51=3\\cdot17\\) und \\(15=3\\cdot5\\) sind konstruierbar. \\(7\\) ist keine Fermatsche Primzahl, \\(9=3\\cdot3\\) und \\(25=5\\cdot5\\) enthalten einen Faktor doppelt, diese \\(n\\)-Ecke sind nicht konstruierbar.",
    "Elementar: Sechseck (Radius sechsmal abtragen), Dreieck (jede zweite Ecke), Viereck (zwei senkrechte Durchmesser), aus dem \\(n\\)-Eck durch Winkelhalbierung das \\(2n\\)-Eck. Gauß zeigte 1796 die Konstruierbarkeit des 17-Ecks, Wantzel 1837 die Notwendigkeit der Bedingung."
  ]
}
```

### 10. [Verbesserung] analysis-1-6-vo-d.json · (fehlt) · Kettenlinie
**Befund:** In 6.24 steht als einziger neuer Inhalt neben der Übersicht die Kettenlinie: „hat die Form $y = a\cosh\Big(\frac xa\Big), a > 0$ … Daher heißt der Graph von $\cosh$ auch Kettenlinie" und der Vergleich mit der Parabel $1 + \frac{x^2}{2}$ („die ersten beiden Glieder der Reihe von $\cosh$"). vo-6-24-arcus-uebersicht behandelt nur die Arcusfunktionen.
**Korrektur:** neuer Eintrag.

Zieldatei: `docs/learn/content/analysis-1-6-vo-d.json` (ans Ende des Arrays anhängen)

```json
{
  "id": "vo-6-24-kettenlinie",
  "voSection": "6.24",
  "type": "card",
  "title": "Die Kettenlinie",
  "source": "zusammenfassung-arcusfunktionen-tangens-und-hyperbelfunktionen",
  "sourceLabel": "§ 6.24 der VO-Mitschrift",
  "question": "Welche Form hat nach der VO eine an zwei Punkten aufgehängte Kette? Wie hängt die Parabel \\(1+\\frac{x^2}{2}\\) mit dem Graphen von \\(\\cosh\\) zusammen?",
  "hints": [
    "Denke an die Reihe \\(\\cosh(x)=\\sum_{n\\ge0}\\frac{x^{2n}}{(2n)!}\\)."
  ],
  "solution": [
    "Die Kette hängt nicht als Parabel durch, wie man lange dachte (Galilei), sondern in der Form \\(y=a\\cosh\\big(\\frac xa\\big)\\) mit \\(a>0\\) (Jakob Bernoulli, Leibniz, Huygens 1691). Daher heißt der Graph von \\(\\cosh\\) Kettenlinie. Je straffer die Kette gespannt ist, desto größer ist \\(a\\) und desto flacher hängt sie durch.",
    "\\(1+\\frac{x^2}{2}\\) sind die ersten beiden Glieder der Reihe von \\(\\cosh\\). Die Parabel stimmt deshalb nur in der Nähe von \\(0\\) gut mit \\(\\cosh\\) überein. Da alle weiteren Glieder \\(\\frac{x^{2n}}{(2n)!}\\) für \\(x\\ne0\\) positiv sind, liegt \\(\\cosh\\) dort echt über der Parabel."
  ],
  "checks": [
    "Die Form \\(a\\cosh(x/a)\\) und die Abgrenzung zur Parabel werden genannt.",
    "Die Parabel wird als Abschnitt der cosh-Reihe erkannt."
  ]
}
```

### 11. [Verbesserung] analysis-1-6-vo-c.json · vo-6-13-log-hauptzweig-schnitt · source
**Befund:** `"source": "der-komplexe-logarithmus"` verweist auf den Abschnittsanfang (Bilder von Geraden unter exp). Die Definition des Hauptzweigs hat einen eigenen Anker `[#txt:hauptzweig]` („Hauptzweig des komplexen Logarithmus … $\log\colon \mathbb{C} \setminus \mathbb{R}_0^- \to \mathbb{C}$"). Kein falscher Abschnitt, aber ein unscharfer Sprung.
**Korrektur:** `"source": "txt:hauptzweig"`, `"sourceLabel": "§ 6.13 der VO-Mitschrift · Hauptzweig des Logarithmus"`.

### 12. [Hinweis] analysis-1-6-vo-c.json · vo-6-10-polarform-argument · source
**Befund:** `"source": "bem-46"` (Parameter in $(-\pi,\pi]$). Die Frage behandelt hauptsächlich die Polarform (unnummerierter Text in 6.10) und „Wann ist $e^{ia} = e^{ib}$?" (`[#ng:eia]`). bem-46 ist dafür nur am Rande einschlägig.
**Korrektur (optional):** `"source": "ng:eia"`, `"sourceLabel": "§ 6.10 der VO-Mitschrift · Polarform und e^{ia}=e^{ib}"`.

### 13. [Hinweis] analysis-1-6-vo-b.json · vo-6-5-euler-pythagoras · source
**Befund:** `"source": "bem-33"` (Formelübersicht). Die abgefragte Herleitung (Aufspalten der Reihe, Eulersche Formel, $1 = e^{ix}e^{-ix}$) steht im Abschnittstext von 6.5 vor der Übersicht.
**Korrektur (optional):** `"source": "winkelfunktionen"`.

### 14. [Hinweis] Nebengedanken ohne Frage
**Befund:** Nicht abgefragt sind NG 2/NG 3 (warum Induktion bzw. die Definition die Irrationalität nicht liefern), NG 4 (auf ℂ ist $f_k(z) = \exp((1 + 2\pi i k)z)$ ebenfalls Lösung mit $f_k(1) = e$), NG 6 ($e^x / x^{m(x)}$ hängt vom Vergleich mit $x/\ln x$ ab), NG 7 ($\ln(y) = \lim_{n\to\infty} n(y^{1/n} - 1)$ mit Begründung) und NG 10 (cos, sin für komplexe Argumente, $\cos(i) \approx 1{,}54$, nicht beschränkt). Das sind Vertiefungen. Am ehesten lohnen NG 4 und NG 7 eine Karte (eigene Beweisidee). Nicht zwingend.

### 15. [Hinweis] 6.17/6.18 · kleine Lücken
**Befund:** Nicht abgefragt: die Asymptoten der Hyperbel $y = \pm\frac{\beta}{\alpha}x$ (6.18, nach bem-63) und die zusammengefasste Formel $\frac12\ln\big\lvert\frac{1+y}{1-y}\big\rvert$ für Artanh/Arcoth (6.17). Könnte als Satz in vo-6-18-hyperbel-parametrisierung bzw. vo-6-17-area-tanh-coth ergänzt werden.

## Zusammenfassung der Stufen

- Fehler: 6 (Befunde 1–6: zwei falsche voSection bei Altfragen, vier fehlende Lernbeispiele bzw. Übungsaufgaben mit fertigen Einträgen)
- Verbesserungen: 5 (Befunde 7–11)
- Hinweise: 4 (Befunde 12–15)
