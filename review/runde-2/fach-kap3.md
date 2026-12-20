# Fachprüfung · Kapitel 3 · Runde 2

Geprüft: `analysis-1-3-vo-a.json` (18 Einträge), `analysis-1-3-vo-b.json` (12), `analysis-1-3-vo-c.json` (13),
zusammen 43 Einträge (16 card, 27 proof, kein Quiz). Skriptum `review/skriptum/kapitel-3.md`, Abschnitte 3.1 bis 3.12
(Def. 20 bis 26, Satz 2.11 bis 2.27, Lemma 2 bis 4, Bem. 7 bis 10, alle Lernbeispiele).
Alle Rechnungen nachgerechnet, u. a. \(s_8\ge5/2\), \(c_2=19/36\), \(S_2=13/15\), \(S_3=76/105\), Riemann-Blöcke
\(1/2,1/4,1/12,-1/24,7/24\), Raabe-Ausdruck \(2-1/n\), Vorzeichen von \(\binom{1/2}n(-1)^n\), Faktor \(3/2\) im
Identitätssatz, Restgliedintervalle im Leibniz-Beweis. Alle Änderungen aus Runde 1 (`git diff ae85cdd`) und die fünf neuen
Einträge sind mathematisch korrekt; durch die Korrekturen ist kein neuer Fehler entstanden.
Quiz-Prüfung entfällt (keine Quiz-Einträge in Kapitel 3). Prüfskript: 334 Einträge, keine Fehler.

Ergebnis: 0 Fehler, 3 Verbesserungen, 2 Hinweise

## Befunde

### 1. [Verbesserung] analysis-1-3-vo-c.json · vo-3-10-leibniz-beispiele · hints[1]
**Befund:** Der Hinweis lautet „Nach dem Leibniz-Beweis liegt die Summe zwischen einer ungeraden und der **folgenden**
geraden Partialsumme“. Das stimmt (\(S_{2n+1}\le S\le S_{2n+2}\), Skriptum `[#satz-2.23]`), passt aber nicht zur
Aufgabe: Gefragt ist die Einschließung mit \(S_2\) und \(S_3\), also mit der ungeraden und der **vorangehenden** geraden
Partialsumme (\(S_{2n+1}\le S\le S_{2n}\), ebenfalls `[#satz-2.23]`). Wer dem Hinweis folgt, sucht \(S_3\) und \(S_4\).
Die Lösung formuliert es richtig allgemein („Die ungeraden Partialsummen liegen unter, die geraden über dem Grenzwert“).
**Korrektur:** hints[1] ersetzen durch
`"Nach dem Leibniz-Beweis liegt die Summe zwischen je zwei aufeinanderfolgenden Partialsummen: die ungerade liegt darunter, die gerade darüber. Außerdem gilt \\(|S-S_n|\\le a_{n+1}\\)."`

### 2. [Verbesserung] analysis-1-3-vo-b.json · fehlende Frage zum Lernbeispiel „Dieselbe Zählung mit N=6, M=2“ (3.8)
**Befund:** Das Lernbeispiel nach dem Beweis von Satz 2.20 (Skriptum `[#satz-2.20]`, „Schreibe entlang der Diagonale nur
die \(k\)-Indizes. \(k\le2:\{0,1,2\}\), \(k,\ell\ge2:\{2,3,4\}\), \(\ell\le2:\{4,5,6\}\). Die \(2\) und \(4\) werden in der
oberen Schranke doppelt gezählt. So entstehen \(3K/7+3\varepsilon/7+3K/7\)“) wird von keiner Frage abgefragt. Es ist das
einzige Lernbeispiel des Kapitels ohne Frage.
Runde 1 hat das nicht ergänzt mit der Begründung „steckt allgemein im Beweis“ (korrektur-kap3.md, abdeckung-kap3#9).
Diese Begründung trifft nicht zu: `vo-3-8-cesaro-produkt-summenwert` zerlegt anders als das Skriptum („Entlang
\(k+\ell=N\) gibt es höchstens \(2M\) Paare mit einem Index kleiner als \(M\) … der Rand höchstens \(2MK/(N+1)\)“, also
disjunkte Ränder mit Index \(<M\)). Die Skriptum-Zerlegung mit den Gruppen \(M+1\), \(N+1-2M\), \(M+1\) und der
zulässigen Doppelzählung bei \(k=M\), \(\ell=M\), um die es im Lernbeispiel geht, kommt in keinem Eintrag vor.
Die Zerlegung im Eintrag ist korrekt; deshalb nur Verbesserung.
**Korrektur:** neuer Eintrag in `analysis-1-3-vo-b.json`, direkt nach `vo-3-8-cesaro-produkt-summenwert`:

```json
{
  "id": "vo-3-8-cesaro-zaehlung-beispiel",
  "voSection": "3.8",
  "type": "card",
  "title": "Die drei Gruppen im Beweis von Satz 2.20 bei N=6, M=2",
  "source": "satz-2.20",
  "sourceLabel": "§ 3.8 der VO-Mitschrift",
  "question": "Im Beweis von Satz 2.20 wird \\(\\frac1{N+1}\\sum_{k+\\ell=N}|A_kB_\\ell-AB|\\) in drei Gruppen aufgeteilt: \\(k\\le M\\), \\(k,\\ell\\ge M\\) und \\(\\ell\\le M\\). Schreibe für \\(N=6\\) und \\(M=2\\) die \\(k\\)-Indizes jeder Gruppe auf. Welche Indizes werden doppelt gezählt, warum ist das erlaubt, und welche obere Schranke ergibt sich?",
  "hints": [
    "Entlang der Diagonale gilt \\(\\ell=N-k\\). Die Bedingung \\(\\ell\\le2\\) bedeutet also \\(k\\ge4\\).",
    "Verwende \\(|A_kB_\\ell-AB|\\le K\\) für alle \\(k,\\ell\\) und \\(|A_kB_\\ell-AB|<\\varepsilon\\) für \\(k,\\ell\\ge M\\)."
  ],
  "solution": [
    "Die Diagonale \\(k+\\ell=6\\) hat die \\(k\\)-Indizes \\(0,\\dots,6\\). Gruppe \\(k\\le2\\): \\(\\{0,1,2\\}\\). Gruppe \\(k,\\ell\\ge2\\): \\(2\\le k\\le4\\), also \\(\\{2,3,4\\}\\). Gruppe \\(\\ell\\le2\\): \\(k\\ge4\\), also \\(\\{4,5,6\\}\\).",
    "Die Indizes \\(k=2\\) und \\(k=4\\) liegen in zwei Gruppen. Weil alle Summanden Beträge sind, wird die Summe durch Doppelzählen nur größer. Für eine obere Abschätzung ist das zulässig.",
    "Die Randgruppen haben je \\(M+1=3\\) Summanden, jeder höchstens \\(K\\). Die mittlere hat \\(N+1-2M=3\\) Summanden, jeder kleiner als \\(\\varepsilon\\). Nach Division durch \\(N+1=7\\) ergibt sich die Schranke \\(\\frac{3K}7+\\frac{3\\varepsilon}7+\\frac{3K}7\\). Das ist \\(\\frac{M+1}{N+1}K+\\frac{N+1-2M}{N+1}\\varepsilon+\\frac{M+1}{N+1}K\\) bei \\(N=6\\), \\(M=2\\). Für festes \\(M\\) und \\(N\\to\\infty\\) gehen die Randterme gegen \\(0\\), der mittlere bleibt höchstens \\(\\varepsilon\\)."
  ],
  "checks": [
    "Die Bedingung \\(\\ell\\le M\\) wird über \\(\\ell=N-k\\) richtig in \\(k\\ge N-M\\) übersetzt.",
    "Die Doppelzählung bei \\(k=M\\) und \\(\\ell=M\\) wird als zulässig für eine obere Schranke begründet.",
    "Die Faktoren \\(3/7\\) entsprechen \\(M+1\\), \\(N+1-2M\\), \\(M+1\\) geteilt durch \\(N+1\\)."
  ]
}
```

### 3. [Verbesserung] analysis-1-3-vo-b.json · vo-3-9-riemann-umordnung · question, checks
**Befund:** Definition 23 (Skriptum `[#def-23]`: „Eine Reihe heißt bedingt konvergent, wenn sie konvergiert und
\(\sum|a_n|=+\infty\)“) wird in Abschnitt 3.9 von keiner Frage verlangt. Die Frage setzt den Begriff voraus („Beweise,
dass eine bedingt konvergente reelle Reihe …“); nur solution[0] nennt die Definition. In 3.10 fragt
`vo-3-10-alternierende-beispiele` sie lediglich für alternierende Reihen ab. Kein Eintrag hat `def-23` als Quelle.
Die Definition steht also inhaltlich in den Lösungen, wird aber nicht allgemein abgefragt.
**Korrektur:** question ersetzen durch
`"Definiere bedingte Konvergenz. Beweise dann, dass eine bedingt konvergente reelle Reihe durch Umordnung jeden reellen Zielwert annehmen kann."`
und in checks vorne ergänzen:
`"Bedingte Konvergenz heißt: Die Reihe konvergiert, ihre Betragsreihe divergiert."`
(solution[0] beantwortet den neuen ersten Teil bereits.)

### 4. [Hinweis] analysis-1-3-vo-a.json · vo-3-4-quotientenkriterium · solution[3]
**Befund:** Das Skriptum (`[#satz-2.14]`, Absatz nach dem Beispiel \((1/2)^n,(1/3)^n\)) sagt: „Bei \(a_n=n^{-s}\) mit
\(s>0\) führen sowohl \((n/(n+1))^s\) als auch \((n^{1/n})^{-s}\) zum Wert \(1\). Dort entscheidet die
Blockabschätzung.“ Der Eintrag nennt nur die Quotientenseite („Hat der Quotient den Grenzwert \(1\) … \(a_n=1/n\) …
\(a_n=1/n^2\)“), die Wurzelseite fehlt in allen Einträgen.
**Korrektur:** an solution[3] anhängen:
`" Auch das Wurzelkriterium entscheidet bei \\(a_n=n^{-s}\\) nicht, denn \\((n^{1/n})^{-s}\\to1\\). Hier entscheidet erst die Blockabschätzung aus 3.2."`

### 5. [Hinweis] analysis-1-3-vo-b.json · vo-3-8-cesaro-partialsummen · solution[0]
**Befund:** Das Skriptum (Absatz nach `[#def-22]`) ergänzt zu den Gewichten \(1-k/(N+1)\): „Bei festem \(k\) geht das
Gewicht gegen \(1\).“ Der Eintrag nennt die Gewichte, aber nicht diese Folgerung, die erklärt, warum Cesàro-Mittel
konvergenter Reihen denselben Wert liefern.
**Korrektur:** an solution[0] anhängen:
`" Bei festem \\(k\\) geht dieses Gewicht für \\(N\\to\\infty\\) gegen \\(1\\)."`

## Abdeckung

Jedes Element des Kapitels hat eine passende Frage. Ausnahmen sind das Lernbeispiel \(N=6\), \(M=2\) (Befund 2) und
Definition 23, die nur in Lösungen und im Spezialfall alternierender Reihen vorkommt (Befund 3).
Def. 25 und Def. 26 werden in `vo-3-11-potenzreihe-innerhalb` und `vo-3-11-konvergenzkreis-beweis` ausdrücklich
abgefragt („Definiere …“), auch wenn deren `source` auf `lem-3` bzw. `satz-2.24` zeigt. Das ist kein Befund.

Keine Fehler gefunden.
