# Abdeckung · Kapitel 3 · Runde 1

Geprüft: `analysis-1-3-vo-a.json` (15 Einträge), `analysis-1-3-vo-b.json` (11), `analysis-1-3-vo-c.json` (12),
ergänzend die Altfragen mit `voSection` 3.x: `altfragen-anki.json` (9), `altklausur-2021-01-27.json` (5).
Skriptum Kapitel 3 (§ 3.1–3.12, Def. 20–26, Satz 2.11–2.27, Lemma 2–4, Bem. 7–10, alle Lernbeispiele),
gegengeprüft mit `docs/analysis-1/index.html`; `vo-kapitel.json` Kapitel 3; `node tools/check-learn-content.mjs` (keine Fehler).

Ergebnis: 2 Fehler, 6 Verbesserungen, 3 Hinweise

Kurzfazit: Alle Definitionen, Sätze und Lemmata von Kapitel 3 sind abgefragt, und zu jedem Beweis gibt es
eine `proof`-Frage, die ihn verlangt (Satz 2.11 über die Altfragen). Es fehlen die Beispiele von § 3.10
(alternierende harmonische Reihe, Leibniz-Reihe für π/4, Einschließung mit Partialsummen) und
mehrere Lernbeispiele. Eine Altfrage steht im falschen Abschnitt.

## Abschnitte in vo-kapitel.json

Die 12 Abschnitte von Kapitel 3 stimmen in Nummer, Anker und Titel mit Skriptum und HTML überein
(einschließlich `cesàro-…` und `weierstraßscher-…`). Zur Teilezuordnung siehe Befund 8.

## Abdeckungstabelle

Abkürzungen: Präfix `vo-3-` bei VO-Fragen weggelassen, `anki-…` bzw. `exam-2021-01-27-…` = Altfragen.
„B" = der Beweis wird abgefragt.

| Element | Anker | Frage-IDs | gedeckt |
|---|---|---|---|
| **§ 3.1** Def. 20 Reihe, Konvergenz, Summe | `def-20` | 1-partialsummen-umklammerung, anki-1635952893892, exam-4a | ja |
| Bem.: endlich viele Startglieder | § 3.1 | 1-partialsummen-umklammerung (Lösung 1) | ja |
| Beispiel 1−1+1−… (Umklammerung, formales 2s=1, Partialsummen 1,0) | § 3.1 | 1-partialsummen-umklammerung | ja (2s=1-Argument nur implizit, Hinweis 9) |
| Teleskopieren, Σ1/((k+1)(k+2))=1, Folge als Teleskopsumme | § 3.1 | 1-teleskopieren | ja |
| Satz 2.11 nichtnegative Glieder + B | `satz-2.11` | 1-harmonische-reihe-blockbeweis (Lösung 3), anki-1635953135256 (B), exam-4b (B) | ja (Anker ungenau, Befund 7) |
| Harmonische Reihe divergiert (Blockbeweis) | § 3.1 | 1-harmonische-reihe-blockbeweis (B) | ja |
| Lernbeispiel: Blöcke bei N=8, s_8 ≥ 5/2 | § 3.1 | 1-harmonische-reihe-blockbeweis (allgemein) | teilweise (Hinweis 9) |
| **§ 3.2** Σk^{-s}: Konvergenz s>1, Divergenz s≤1 (Blockbeweis), ζ(s), Re s>1 | § 3.2 | 2-p-reihe-blockbeweis (B), anki-1635940833030 (Verdichtung, historisch) | ja |
| Satz 2.12 Majoranten-/Minorantenkriterium + B | `satz-2.12` | 2-majorante-minorante (B), anki-1635952934752 (B) | ja (Altfrage im falschen Abschnitt, Befund 2) |
| Anwendung: Σ\|binom(1/2,n)\| konvergiert | § 3.2 | 2-vergleich-asymptotik | ja |
| Vergleich über limsup/liminf von a_n/b_n | § 3.2 | 2-vergleich-asymptotik | ja |
| Lernbeispiel: 1/(n²+3n) ≤ 1/n², 1/(2n−1) ≥ 1/(2n) | § 3.2 | – (exam-4d übt nur eine Majorante) | nein (Befund 5) |
| **§ 3.3** Geometrische Reihe (Formel, \|q\|<1, q≥1) | § 3.3 | 3-geometrische-reihe (B) | ja |
| Dezimaldarstellung: Konvergenz jeder Ziffernreihe, T-Iteration, Rest, 0,999…=1 | § 3.3 | 3-dezimaldarstellung | teilweise (Konvergenz jeder Ziffernreihe fehlt, Befund 6) |
| Lernbeispiel: Ziffern von 3/8 | § 3.3 | – | nein (Befund 6) |
| **§ 3.4** Satz 2.13 Quotientenkriterium + B | `satz-2.13` | 4-quotientenkriterium (B) | ja |
| Quotient bei Binomialreihe | § 3.4 | 4-quotient-binomialreihe | ja |
| Satz 2.14 Wurzelkriterium + B | `satz-2.14` | 4-wurzelkriterium (B) | ja |
| Quotientengrenzwert ⇒ Wurzelgrenzwert, Wurzel deckt Quotient ab | § 3.4 | 4-quotient-wurzel-grenzwert (B) | ja |
| Beispiel (1/2)^n / (1/3)^n, n^{-s} lässt beide offen | § 3.4 | 4-wurzelkriterium, 4-quotientenkriterium (Lösung 3) | ja |
| Satz 2.15 Raabe-Test + B | `satz-2.15` | 4-raabe-test (B) | ja |
| Raabe mit liminf n(1−a_n/a_{n−1}) | § 3.4 | 4-raabe-test (Lösung 3) | ja |
| Lernbeispiel: Raabe bei 1/n² (β=3/2) und 1/n | § 3.4 | – | nein (Befund 4) |
| **§ 3.5** Satz 2.16 Cauchy-Kriterium für Reihen + B | `satz-2.16` | 5-reihen-cauchy-aequivalenz (B), anki-1635953086300, exam-4c | ja |
| a_n→0 notwendig, harmonische Reihe als Gegenbeispiel | § 3.5 | 5-reihen-cauchy-aequivalenz | ja |
| Satz 2.17 absolute Konvergenz (Def. + Satz) + B | `satz-2.17` | 5-absolut-konvergent-cauchy (B), anki-1635953053735 (B), exam-4a | ja |
| **§ 3.6** Def. 21 Cauchy-Produkt (c_n, C_N, Dreieck) | `def-21` | 6-cauchy-produkt-diagonalen, anki-1635940874406 | ja |
| Lernbeispiel k+ℓ=2, c_2=19/36 | § 3.6 | 6-cauchy-produkt-diagonalen (symbolisch) | teilweise (Hinweis 9) |
| Satz 2.18 absolut konvergente Reihen + B | `satz-2.18` | 6-cauchy-produkt-absolut (B), anki-1635940874406, 12-cauchy-produkt-doppelsumme | ja |
| Lemma 2 + B | `lem-2` | 6-mertens-hilfslemma (B) | ja |
| Satz 2.19 Mertens + B | `satz-2.19` | 6-mertens-umindizieren (B) | ja |
| **§ 3.7** B_s·B_t = B_{s+t} (Vandermonde), B_{1/2}² = 1+x, Koeffizienten | § 3.7 | 7-binomialreihe-produkt (B) | ja |
| Randwerte x=±1, Σ\|binom(1/2,n)\|=2, √(1+x)=B_{1/2}(x), B_{1/2}(1)=√2 | § 3.7 | 7-binomische-wurzel-randwerte (B) | ja |
| Bem. 7 Vorzeichen der Wurzel | `bem-7` | 7-binomische-wurzel-randwerte | ja |
| **§ 3.8** Satz 2.20 + B | `satz-2.20` | 8-cesaro-produkt-summenwert (B) | ja |
| Lernbeispiel N=6, M=2 (Zählung) | § 3.8 | 8-cesaro-produkt-summenwert (allgemein) | teilweise (Hinweis 9) |
| Bem. 8 (Übung: C_n→C ⇒ Cesàro-Mittel →C) + B | `bem-8` | 8-cesaro-konvergenz (B) | ja |
| Def. 22 Cesàro-Mittel | `def-22` | 8-cesaro-konvergenz, 8-cesaro-partialsummen | ja |
| Gewichte 1−k/(N+1), Beispiel Σ(−1)^n → 1/2, C_n=(−1)^n → 0 | § 3.8 | 8-cesaro-partialsummen, 8-cesaro-konvergenz | ja |
| **§ 3.9** Satz 2.21 Umordnung absolut konvergenter Reihen + B | `satz-2.21` | 9-umordnung-absolut (B); verwandt exam-5b/5c | ja |
| Def. 23 bedingte Konvergenz | `def-23` | 9-riemann-umordnung (Lösung 1), 10-alternierende-beispiele | ja |
| Satz 2.22 Riemannscher Umordnungssatz + B | `satz-2.22` | 9-riemann-umordnung (B) | ja |
| Lernbeispiel: erste Blöcke für α=0 | § 3.9 | – | nein (Befund 3) |
| **§ 3.10** Def. 24 alternierende Reihe | `def-24` | 10-alternierende-beispiele | ja |
| Satz 2.23 Leibniz + Restglied + B | `satz-2.23` | 10-leibniz-beweis-restglied (B), anki-1635953169737 (B) | ja |
| Beispiele Σ(−1)^{n−1}/n = ln 2, Σ(−1)^n/(2n+1) = π/4 | § 3.10 | – (π/4 nur als Wert in Kap. 6) | nein (Befund 1) |
| Lernbeispiel: π/4 mit S_2, S_3 einschließen | § 3.10 | – | nein (Befund 1) |
| **§ 3.11** Def. 25 Potenzreihe | `def-25` | 11-potenzreihe-innerhalb | ja |
| Lemma 3 + B | `lem-3` | 11-potenzreihe-innerhalb (B) | ja |
| Def. 26 Konvergenzradius | `def-26` | 11-konvergenzkreis-beweis | ja |
| Satz 2.24 Konvergenzkreis + B | `satz-2.24` | 11-konvergenzkreis-beweis (B) | ja |
| Bem. 9 (R=0, R=∞, Rand) | `bem-9` | 11-konvergenzkreis-beweis, 11-cauchy-hadamard | ja |
| Cauchy–Hadamard | nach `bem-9` | 11-cauchy-hadamard (B) | ja |
| Quotiententest für den Radius | nach `bem-9` | 11-radius-quotientengrenzen | ja |
| Lemma 4 + B | `lem-4` | 11-potenzreihe-stetig-null (B) | ja |
| Satz 2.25 Identitätssatz + B | `satz-2.25` | 11-identitaet-koeffizienten (B) | ja |
| **§ 3.12** Satz 2.26 Weierstraß-Doppelreihensatz + B | `satz-2.26` | 12-doppelreihe-weierstrass (B) | ja |
| Bem. 10 (zweite Gleichung ⇒ Satz 2.18) | `bem-10` | 12-cauchy-produkt-doppelsumme | ja |
| Umentwicklung um z_0, b_k(z_0) | § 3.12 | 12-umentwicklung (B) | ja |
| Satz 2.27 Identitätssatz (innerer Häufungspunkt) + B | `satz-2.27` | 12-identitaet-innerer-punkt (B) | ja |

`voSection` und `source` der 38 VO-Fragen passen zu Abschnitt und Element. `bem-9` als Quelle für
Cauchy–Hadamard und den Quotiententest ist vertretbar: Der Absatz folgt im HTML direkt nach dem Kasten von
Bemerkung 9 und hat keinen eigenen Anker.

## Befunde

### 1. [Fehler] analysis-1-3-vo-c.json · (neu) vo-3-10-leibniz-beispiele · fehlende Frage
**Befund:** § 3.10 nennt nach Satz 2.23 die zwei Standardbeispiele
„$1-\frac12+\frac13-\frac14+\cdots=\ln2,\qquad1-\frac13+\frac15-\frac17+\cdots=\frac\pi4$. Die Konvergenz folgt
aus dem Leibniz-Kriterium." Dazu kommt das Lernbeispiel „$\pi/4$ mit zwei Partialsummen einschließen":
„$76/105\le\pi/4\le13/15$ … der Fehler höchstens $1/7$". Keine Frage in Kapitel 3 wendet das Leibniz-Kriterium
auf eine konkrete Reihe an oder nutzt die Restgliedabschätzung zahlenmäßig. Auch das Standardbeispiel einer
bedingt konvergenten Reihe (alternierende harmonische Reihe) kommt nirgends im Fragenbestand vor.
`vo-3-10-alternierende-beispiele` heißt zwar so, nennt aber kein Beispiel. Satz 2.22 stützt sich im
Lernbeispiel ausdrücklich auf diese Reihe („die nach Satz 2.23 bedingt konvergiert").
**Korrektur:** In `analysis-1-3-vo-c.json` direkt nach `vo-3-10-leibniz-beweis-restglied` einfügen
(alle Formeln mit KaTeX geprüft, ID eindeutig):

```json
{
  "id": "vo-3-10-leibniz-beispiele",
  "voSection": "3.10",
  "type": "proof",
  "title": "Alternierende harmonische Reihe und Leibniz-Reihe für π/4",
  "source": "satz-2.23",
  "sourceLabel": "§ 3.10 der VO-Mitschrift",
  "question": "Zeige mit dem Leibniz-Kriterium, dass \\(\\sum_{n=1}^\\infty\\frac{(-1)^{n-1}}n\\) und \\(\\sum_{n=0}^\\infty\\frac{(-1)^n}{2n+1}\\) konvergieren. Warum konvergieren beide nicht absolut? Die zweite Reihe hat die Summe \\(\\pi/4\\). Schließe \\(\\pi/4\\) mit den Partialsummen \\(S_2\\) und \\(S_3\\) ein und gib eine Fehlerschranke für \\(S_2\\) an.",
  "hints": [
    "Prüfe, ob die Beträge \\(1/(n+1)\\) bzw. \\(1/(2n+1)\\) monoton fallende Nullfolgen sind. Für die Betragsreihen hilft ein Vergleich mit der harmonischen Reihe.",
    "Nach dem Leibniz-Beweis liegt die Summe zwischen einer ungeraden und der folgenden geraden Partialsumme, und es gilt \\(|S-S_n|\\le a_{n+1}\\)."
  ],
  "solution": [
    "Schreibt man die erste Reihe als \\(\\sum_{n\\ge0}(-1)^n a_n\\) mit \\(a_n=1/(n+1)\\), so ist \\((a_n)\\) monoton fallend mit Grenzwert \\(0\\). Dasselbe gilt für \\(a_n=1/(2n+1)\\). Nach dem Leibniz-Kriterium konvergieren beide Reihen. Die Summenwerte \\(\\ln2\\) und \\(\\pi/4\\) stehen im Skriptum ohne Herleitung.",
    "Die Betragsreihe der ersten Reihe ist die harmonische Reihe und divergiert. Für die zweite gilt \\(1/(2n+1)\\ge1/(2n+2)\\), und \\(\\sum_{n\\ge0}1/(2n+2)\\) ist die halbe harmonische Reihe, also eine divergente Minorante. Beide Reihen sind daher bedingt konvergent.",
    "Für \\(a_n=1/(2n+1)\\) ist \\(S_2=1-\\frac13+\\frac15=\\frac{13}{15}\\) und \\(S_3=S_2-\\frac17=\\frac{76}{105}\\). Die ungeraden Partialsummen liegen unter, die geraden über dem Grenzwert. Also gilt \\(\\frac{76}{105}\\le\\frac\\pi4\\le\\frac{13}{15}\\).",
    "Die Restgliedabschätzung gibt \\(\\bigl|\\frac\\pi4-\\frac{13}{15}\\bigr|\\le a_3=\\frac17\\), also höchstens den Betrag des ersten weggelassenen Glieds."
  ],
  "checks": [
    "Monotonie und Nullfolge der Beträge werden für beide Reihen geprüft.",
    "Die Divergenz der Betragsreihen wird mit der harmonischen Reihe begründet.",
    "Die Einschließung hat die richtige Richtung: ungerade Partialsumme unten, gerade oben.",
    "Die Fehlerschranke ist das nächste Glied \\(1/7\\)."
  ]
}
```

### 2. [Fehler] altfragen-anki.json · anki-1635952934752 · voSection
**Befund:** Die Altfrage „Majorantenkriterium" hat `"voSection": "3.5"`, aber `"source": "satz-2.12"`. Satz 2.12
(Majoranten- und Minorantenkriterium) steht im Skriptum in § 3.2 „Verallgemeinerte harmonische Reihe und
Vergleich" (`[#satz-2.12]`). Die App gruppiert nach `voSection` (`learn.mjs`, `inArea`). Die Frage erscheint
deshalb unter „Cauchy-Kriterium und absolute Konvergenz" statt beim Satz. Auch `sourceLabel` weicht als
einzige Altfrage vom Schema ab („VO · Majorantenkriterium für nichtnegative Reihen").
**Korrektur:** `"voSection": "3.2"` und `"sourceLabel": "§ 3.2 der VO-Mitschrift"`.

### 3. [Verbesserung] analysis-1-3-vo-b.json · (neu) vo-3-9-riemann-beispiel-null · fehlende Frage
**Befund:** Das Lernbeispiel „Die ersten Blöcke für $\alpha=0$" (§ 3.9, nach `satz-2.22`) rechnet das
Beweisverfahren konkret durch: „$1-\frac12=\frac12,\ \dots,\ 1-\frac12-\frac14-\frac16-\frac18=-\frac1{24}$ …
Die Summe ist $7/24>0$". `vo-3-9-riemann-umordnung` beschreibt das Verfahren nur abstrakt.
**Korrektur:** In `analysis-1-3-vo-b.json` nach `vo-3-9-riemann-umordnung` einfügen:

```json
{
  "id": "vo-3-9-riemann-beispiel-null",
  "voSection": "3.9",
  "type": "card",
  "title": "Riemann-Umordnung der alternierenden harmonischen Reihe auf 0",
  "source": "satz-2.22",
  "sourceLabel": "§ 3.9 der VO-Mitschrift",
  "question": "Ordne die alternierende harmonische Reihe \\(1-\\frac12+\\frac13-\\frac14+\\cdots\\) nach dem Verfahren aus dem Beweis des Riemannschen Umordnungssatzes mit dem Zielwert \\(\\alpha=0\\) um. Welche Glieder bilden den ersten positiven und den ersten negativen Block, und welches Glied kommt danach?",
  "hints": [
    "Positive Glieder: \\(1,\\frac13,\\frac15,\\ldots\\). Negative Glieder: \\(-\\frac12,-\\frac14,-\\frac16,\\ldots\\). Nimm positive Glieder, bis die Summe \\(\\alpha\\) echt überschreitet, dann negative, bis sie \\(\\alpha\\) echt unterschreitet."
  ],
  "solution": [
    "Erster positiver Block: Schon \\(1>0\\), also besteht er nur aus \\(1\\).",
    "Erster negativer Block: \\(1-\\frac12=\\frac12\\), \\(1-\\frac12-\\frac14=\\frac14\\), \\(1-\\frac12-\\frac14-\\frac16=\\frac1{12}\\), \\(1-\\frac12-\\frac14-\\frac16-\\frac18=-\\frac1{24}\\). Erst nach \\(-\\frac18\\) liegt die Summe unter \\(0\\). Der Block ist \\(-\\frac12,-\\frac14,-\\frac16,-\\frac18\\).",
    "Danach kommt das nächste positive Glied \\(\\frac13\\). Die Summe \\(-\\frac1{24}+\\frac13=\\frac7{24}>0\\) überschreitet \\(0\\) bereits, also beginnt der nächste negative Block.",
    "Die Reihe konvergiert nach dem Leibniz-Kriterium, die Betragsreihe ist die harmonische Reihe. Sie ist also bedingt konvergent, und der Satz ist anwendbar."
  ],
  "checks": [
    "Jeder Block endet beim ersten echten Seitenwechsel.",
    "Die Partialsummen \\(\\frac12,\\frac14,\\frac1{12},-\\frac1{24},\\frac7{24}\\) sind richtig berechnet.",
    "Die bedingte Konvergenz wird als Voraussetzung genannt."
  ]
}
```

### 4. [Verbesserung] analysis-1-3-vo-a.json · (neu) vo-3-4-raabe-beispiel · fehlende Frage
**Befund:** Lernbeispiel „Raabe bei $a_n=1/n^2$" (§ 3.4, nach `satz-2.15`): „$n\bigl(1-\frac{a_n}{a_{n-1}}\bigr)=2-\frac1n$
… Man kann also $\beta=3/2$ wählen. Bei $a_n=1/n$ ist der Raabe-Ausdruck dagegen genau $1$". Gerade dieses
Beispiel zeigt, wofür der Raabe-Test gebraucht wird: Der Quotient geht gegen 1. `vo-3-4-raabe-test` fragt nur
die allgemeine Aussage ab.
**Korrektur:** In `analysis-1-3-vo-a.json` nach `vo-3-4-raabe-test` einfügen:

```json
{
  "id": "vo-3-4-raabe-beispiel",
  "voSection": "3.4",
  "type": "card",
  "title": "Raabe-Test bei 1/n² und 1/n",
  "source": "satz-2.15",
  "sourceLabel": "§ 3.4 der VO-Mitschrift",
  "question": "Warum entscheidet das Quotientenkriterium bei \\(a_n=1/n^2\\) und \\(a_n=1/n\\) nicht? Wende stattdessen den Raabe-Test an: Welches \\(\\beta>1\\) kann man bei \\(a_n=1/n^2\\) wählen, und welche Bedingung trifft bei \\(a_n=1/n\\) zu?",
  "hints": [
    "Berechne \\(a_n/a_{n-1}\\) für \\(n\\ge2\\) und den Raabe-Ausdruck \\(n\\bigl(1-a_n/a_{n-1}\\bigr)\\)."
  ],
  "solution": [
    "In beiden Fällen gilt \\(a_{n+1}/a_n\\to1\\). Das Quotientenkriterium bleibt daher offen.",
    "Für \\(a_n=1/n^2\\) und \\(n\\ge2\\) ist \\(\\frac{a_n}{a_{n-1}}=\\Bigl(\\frac{n-1}n\\Bigr)^2=1-\\frac2n+\\frac1{n^2}\\) und \\(n\\Bigl(1-\\frac{a_n}{a_{n-1}}\\Bigr)=2-\\frac1n\\ge\\frac32\\). Also gilt \\(\\frac{a_n}{a_{n-1}}\\le1-\\frac{3/2}n\\), und mit \\(\\beta=\\frac32\\) liefert der Raabe-Test Konvergenz.",
    "Für \\(a_n=1/n\\) ist \\(\\frac{a_n}{a_{n-1}}=\\frac{n-1}n=1-\\frac1n\\). Der Raabe-Ausdruck ist genau \\(1\\). Die Divergenzbedingung \\(a_n/a_{n-1}\\ge1-1/n\\) trifft zu, die Reihe divergiert."
  ],
  "checks": [
    "Der Quotientengrenzwert \\(1\\) wird als unentschieden erkannt.",
    "Der Raabe-Ausdruck \\(2-1/n\\) und eine feste Wahl \\(\\beta=3/2\\) werden angegeben.",
    "Bei \\(1/n\\) wird die Divergenzbedingung mit Gleichheit erfüllt."
  ]
}
```

### 5. [Verbesserung] analysis-1-3-vo-a.json · (neu) vo-3-2-vergleich-beispiele · fehlende Frage
**Befund:** Lernbeispiel „Vergleich mit einer $p$-Reihe" (§ 3.2, nach `satz-2.12`): „$0<1/(n^2+3n)\le1/n^2$ …
Umgekehrt ist $1/(2n-1)\ge1/(2n)$ … Die divergente halbe harmonische Reihe ist eine Minorante." Keine Frage
wendet das Minorantenkriterium konkret an. `exam-2021-01-27-4d` übt nur eine Majorante.
**Korrektur:** In `analysis-1-3-vo-a.json` nach `vo-3-2-majorante-minorante` einfügen:

```json
{
  "id": "vo-3-2-vergleich-beispiele",
  "voSection": "3.2",
  "type": "card",
  "title": "Majorante und Minorante an Beispielen",
  "source": "satz-2.12",
  "sourceLabel": "§ 3.2 der VO-Mitschrift",
  "question": "Entscheide mit dem Majoranten- bzw. Minorantenkriterium, ob \\(\\sum_{n=1}^\\infty\\frac1{n^2+3n}\\) und \\(\\sum_{n=1}^\\infty\\frac1{2n-1}\\) konvergieren. Gib jeweils die Vergleichsreihe an.",
  "hints": [
    "Vergrößere bzw. verkleinere den Nenner und vergleiche mit einer verallgemeinerten harmonischen Reihe \\(\\sum n^{-s}\\)."
  ],
  "solution": [
    "Für \\(n\\ge1\\) gilt \\(0<\\frac1{n^2+3n}\\le\\frac1{n^2}\\). Die Reihe \\(\\sum_{n\\ge1}1/n^2\\) konvergiert wegen \\(2>1\\). Nach dem Majorantenkriterium konvergiert \\(\\sum_{n\\ge1}\\frac1{n^2+3n}\\).",
    "Für \\(n\\ge1\\) gilt \\(\\frac1{2n-1}\\ge\\frac1{2n}>0\\). Die halbe harmonische Reihe \\(\\sum_{n\\ge1}\\frac1{2n}\\) divergiert. Nach dem Minorantenkriterium divergiert \\(\\sum_{n\\ge1}\\frac1{2n-1}\\)."
  ],
  "checks": [
    "Die Ungleichungen haben die zum Ziel passende Richtung und nichtnegative Glieder.",
    "Konvergenz von \\(\\sum1/n^2\\) und Divergenz von \\(\\sum1/(2n)\\) werden begründet."
  ]
}
```

### 6. [Verbesserung] analysis-1-3-vo-a.json · (neu) vo-3-3-dezimal-beispiel · fehlende Frage
**Befund:** § 3.3: „Für $\varepsilon_k\in\{0,\dots,9\}$ konvergiert $\sum_{k=1}^\infty\varepsilon_k/10^k$ durch
Vergleich mit $\sum_{k=1}^\infty9/10^k=1$" und das Lernbeispiel „Dezimalziffern per Iteration" für $x=3/8$.
`vo-3-3-dezimaldarstellung` behandelt nur die Richtung x → Ziffern. Die Konvergenz einer beliebigen
Ziffernreihe und die konkrete Iteration fehlen.
**Korrektur:** In `analysis-1-3-vo-a.json` nach `vo-3-3-dezimaldarstellung` einfügen:

```json
{
  "id": "vo-3-3-dezimal-beispiel",
  "voSection": "3.3",
  "type": "card",
  "title": "Dezimalziffern von 3/8 per Iteration",
  "source": "geometrische-reihe-und-dezimaldarstellung",
  "sourceLabel": "§ 3.3 der VO-Mitschrift",
  "question": "Bestimme mit \\(T(x)=10x-\\lfloor10x\\rfloor\\) und \\(\\varepsilon_n=\\lfloor10\\,T^{(n-1)}(x)\\rfloor\\) die Dezimalziffern von \\(x=3/8\\). Warum konvergiert \\(\\sum_{k\\ge1}\\varepsilon_k/10^k\\) für jede Ziffernfolge \\(\\varepsilon_k\\in\\{0,\\ldots,9\\}\\)?",
  "hints": [
    "Multipliziere den aktuellen Rest mit \\(10\\), notiere den ganzzahligen Teil als Ziffer und rechne mit dem Nachkommaanteil weiter."
  ],
  "solution": [
    "\\(T^{(0)}(x)=0{,}375\\): \\(10\\cdot0{,}375=3{,}75\\), also \\(\\varepsilon_1=3\\) und \\(T(x)=0{,}75\\).",
    "\\(10\\cdot0{,}75=7{,}5\\), also \\(\\varepsilon_2=7\\) und \\(T^{(2)}(x)=0{,}5\\). Dann \\(10\\cdot0{,}5=5\\), also \\(\\varepsilon_3=5\\) und \\(T^{(3)}(x)=0\\). Alle weiteren Ziffern sind \\(0\\). Somit \\(x=\\frac3{10}+\\frac7{100}+\\frac5{1000}\\).",
    "Die Glieder erfüllen \\(0\\le\\varepsilon_k/10^k\\le9/10^k\\), und \\(\\sum_{k\\ge1}9/10^k=1\\) ist eine konvergente geometrische Reihe. Nach dem Majorantenkriterium konvergiert jede solche Dezimalreihe mit Wert in \\([0,1]\\)."
  ],
  "checks": [
    "Ziffer und neuer Rest werden in jedem Schritt getrennt.",
    "Die Majorante \\(\\sum9/10^k=1\\) wird genannt."
  ]
}
```

### 7. [Verbesserung] altfragen-anki.json / altklausur-2021-01-27.json · mehrere IDs · source
**Befund:** Mehrere Altfragen in Kapitel 3 verweisen nur auf den Abschnittsanker, obwohl sie genau ein Element
mit eigenem Anker abfragen. Am deutlichsten ist es bei Satz 2.11: Seine Aussage samt Beweis fragen nur diese
Altfragen ab, aber keine Frage verlinkt `satz-2.11`.
**Korrektur:** `source` wie folgt setzen (`voSection` bleibt jeweils gleich):

| Datei | ID | bisher | neu |
|---|---|---|---|
| altfragen-anki.json | anki-1635953135256 (nichtnegative Glieder) | `partialsummen-teleskopreihen-und-harmonische-reihe` | `satz-2.11` |
| altklausur-2021-01-27.json | exam-2021-01-27-4b (nichtnegative Reihen) | `partialsummen-teleskopreihen-und-harmonische-reihe` | `satz-2.11` |
| altfragen-anki.json | anki-1635952893892 (Konvergenz einer Reihe) | `partialsummen-teleskopreihen-und-harmonische-reihe` | `def-20` |
| altfragen-anki.json | anki-1635953086300 (Cauchy-Kriterium) | `cauchy-kriterium-und-absolute-konvergenz` | `satz-2.16` |
| altklausur-2021-01-27.json | exam-2021-01-27-4c (Cauchy-Kriterium) | `cauchy-kriterium-und-absolute-konvergenz` | `satz-2.16` |
| altfragen-anki.json | anki-1635953053735 (absolute Konvergenz) | `cauchy-kriterium-und-absolute-konvergenz` | `satz-2.17` |
| altfragen-anki.json | anki-1635953169737 (Leibniz) | `alternierende-reihen-und-leibniz-kriterium` | `satz-2.23` |
| altfragen-anki.json | anki-1635940874406 (Cauchy-Produkt absolut konvergenter Reihen) | `cauchy-produkt` | `satz-2.18` |

### 8. [Verbesserung] vo-kapitel.json · parts · Zuordnung von § 3.11–3.12
**Befund:** Im Skriptum steht nach § 3.10 (Lernbeispiel π/4) „*Ende von Analysis 1a*"
(`index.html`, `<p><em>Ende von Analysis 1a</em></p>`). § 3.11 (Potenzreihen) und § 3.12 (Doppelreihensatz,
Identitätssatz) gehören damit schon zu Analysis 1b. `vo-kapitel.json` legt die Teile nur kapitelweise fest
(`"analysis-1b", "fromChapter": 4`), und `partForArea` in `learn.mjs` nimmt nur die Kapitelnummer. Deshalb
tragen 3.11 und 3.12 in der App das Etikett „Analysis 1a". Ihre Altfragen würden bei der
Kursteil-Gruppierung unter 1a fallen. Wer für eine 1a-Prüfung lernt, bekommt so Stoff angezeigt, der laut
Skriptum nicht dazugehört. Das Abschnittsraster selbst stimmt.
**Korrektur:** Für den Teil Analysis 1b eine Abschnittsgrenze ergänzen, z. B.
`{ "id": "analysis-1b", "title": "Analysis 1b", "fromChapter": 4, "fromSection": "3.11" }`, und `partForArea`
so ändern, dass ein Abschnitt ≥ `fromSection` zum späteren Teil zählt:
```js
function partForArea(area) {
  const cmp = (a, b) => a.localeCompare(b, 'de', { numeric: true });
  return curriculum.parts.findLast(part => cmp(area, part.fromSection ?? String(part.fromChapter)) >= 0);
}
```
Der Katalog bleibt kapitelweise. Dort genügt ein Vermerk bei Kapitel 3, etwa „§ 3.11–3.12 gehören zu
Analysis 1b". `LEARN-WORKFLOW.md` (Zeile 14: „Analysis 1a umfasst Kapitel 1 bis 3") ist entsprechend
anzupassen. Wenn die Autoren die Grenze bewusst bei Kapitel 3/4 ziehen, sollte das dort begründet stehen.

### 9. [Hinweis] analysis-1-3-vo-a/b.json · Lernbeispiele nur allgemein abgedeckt
Drei Lernbeispiele sind nur in allgemeiner Form abgefragt. Eine zusätzliche Frage ist optional.
(a) § 3.1 „Die Blöcke bei $N=8$" ($s_8\ge5/2$) ist in `vo-3-1-harmonische-reihe-blockbeweis` enthalten.
(b) § 3.6 „$c_2=\frac19+\frac16+\frac14=\frac{19}{36}$" für $a_k=(1/2)^k$, $b_\ell=(1/3)^\ell$: In
`vo-3-6-cauchy-produkt-diagonalen` könnte man die Frage um „… und berechne $c_2$ für
$a_k=(1/2)^k,\ b_\ell=(1/3)^\ell$" ergänzen, mit Lösung „\\(c_2=\\frac19+\\frac16+\\frac14=\\frac{19}{36}\\)".
(c) § 3.8 „Dieselbe Zählung mit $N=6$, $M=2$" steckt in `vo-3-8-cesaro-produkt-summenwert`.
Ebenso fragt `vo-3-1-partialsummen-umklammerung` das formale Verschieben „$2s=1$" nicht eigens ab.

### 10. [Hinweis] altklausur-2021-01-27.json · exam-2021-01-27-4d, exam-2021-01-27-5c · voSection
Beide stehen in 3.5. Die Lösung von 4d argumentiert mit dem Majorantenkriterium (§ 3.2, `satz-2.12`), und
5c gehört inhaltlich zur reihenfolgefreien Summation nach Satz 2.21 (§ 3.9: „Bei absoluter Konvergenz ist
daher auch die reihenfolgefreie Schreibweise $\sum_{n\in\mathbb{N}_0}a_n$ möglich"). 3.5 ist über die
absolute Konvergenz vertretbar. Möglich wäre auch 4d → 3.2 und 5c → 3.9 mit `source` `satz-2.21`.

### 11. [Hinweis] Satz 2.11 ohne eigene VO-Frage
Satz 2.11 fragt im VO-Satz nur die dritte Lösungszeile von `vo-3-1-harmonische-reihe-blockbeweis` mit ab. Den
Beweis selbst verlangen nur die Altfragen `anki-1635953135256` und `exam-2021-01-27-4b`. Das reicht für die
Abdeckung. Wer Kapitel 3 nur über die VO-Fragen lernt, sieht den Satz aber nicht als eigene Frage. Optional:
`source` von `vo-3-1-harmonische-reihe-blockbeweis` unverändert lassen und Befund 7 umsetzen, damit der Anker
`satz-2.11` verlinkt ist.

## Keine Befunde

- `voSection`/`source` der 38 VO-Fragen: keine Fehler.
- Abschnittsliste Kapitel 3 in `vo-kapitel.json`: Nummern, Anker und Titel korrekt.
- Beweisabdeckung: Jeder Satz und jedes Lemma von Kapitel 3 hat eine `proof`-Frage, die den Beweis verlangt.
