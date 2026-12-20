# Fachprüfung Altfragen · altfragen-anki.json + altklausur-2021-01-27.json · Runde 2

Geprüft: `docs/learn/content/altfragen-anki.json` (70 Einträge: 43 `card`, 27 `proof`) und
`docs/learn/content/altklausur-2021-01-27.json` (15 Teilaufgaben: 9 `card`, 6 `proof`). Jeder Eintrag wurde Feld für Feld
geprüft: question, hints, solution, checks, voSection, source, sourceLabel, voCheck und points. Grundlage waren
`review/skriptum/kapitel-1.md` bis `kapitel-6.md`, vor allem § 1.1, § 2.1–2.9, § 3.1–3.10, § 4.1–4.4, § 5.1–5.3,
§ 6.5–6.8 und § 6.15. Zusätzlich lagen der Diff seit `ae85cdd` und `review/runde-1/korrektur-altfragen.md` vor.
Das Prüfskript meldet „Keine Fehler“ (334 Einträge).

Ergebnis: 0 Fehler, 8 Verbesserungen, 3 Hinweise

Fehler: keine. Ich habe keinen mathematischen Fehler, keine falsche `voSection`, keinen falschen Anker und keine
fehlende Kennzeichnung von Inhalten außerhalb des Skriptums gefunden. Auch durch die Korrekturen aus Runde 1 ist kein
neuer Fehler entstanden.

Allgemein bestätigt (kein Befund):
- **Klausur:** Die Punkte ergeben 3+3+4+4+1+1+3+3+2+3+2+3+2+2+4 = 40. Die Reihenfolge im JSON ist 1a, 1b, 2a, 2b,
  3a, 3b, 3c, 3d, 4a, 4b, 4c, 4d, 5a, 5b, 5c.
- **Nachgerechnet:** Alles stimmt.
  - 4d: \(n+3\le4n\) und \(n(n+1)(n+2)\ge n^3\), also \(\le 4/n^2\).
  - anki-1635942170847: \(|b_n-2|=(3n+5)/(n^2+2n+3)\le8/n\).
  - anki-1635953527220: \(g(t)-g(s)=(t-s)(2(t+s)+1)\). Für \(|t-s|<1\) ist der zweite Faktor \(\le4|s|+3\).
  - anki-1635954538854: \(\delta=\min\{1,\sqrt{\varepsilon/C}\}\).
  - anki-1635954559958: \(C=\sum_{k\ge2}1/k!\).
  - Leibniz-Zweierblöcke (anki-1635953169737).
  - Verdichtungsblöcke (anki-1635940833030).
  - Machin-Reihe (anki-1636051785093) wie Bem. 58.
  - Alle vier Monotonieintervalle (anki-1636051749963) wie § 6.7.
  - Nullstellen (anki-1636051766154) wie Bem. 41.
  - Verallgemeinerter Mittelwertsatz mit \(H=\Delta v\,u-\Delta u\,v\).
  - 5c: \(|i^n|=1\).
- **Neu durch Runde 1 entstandene Texte:** Keiner enthält einen mathematischen Fehler. Das gilt für Rolle mit Satz 3.8,
  das Cauchy-Produkt mit Lemma 2 und Satz 2.19, die Leibniz-Schranken \(S_1\le S_{2k+1}\le S_{2k}\le S_0\), π mit der
  Periodizität, 2a mit der Fünferkette, 2b mit den benannten Implikationen, 3d und anki-1635941946323 mit dem Verweis
  auf § 2.9, die neuen `source`-Anker und die Satznummern. Alle zitierten Nummern existieren und passen: Satz 2.6′,
  2.8′, 2.11, 2.12, 2.17, 2.19, 3.8, Def. 16 und Lemma 2.
- **Kennzeichnung außerhalb des Skriptums:** Die 12 Einträge zur Differentialrechnung, die Verdichtung, der komplexe
  uneigentliche Grenzwert und 5a–5c tragen `voCheck`. `learn.mjs` zeigt das in `renderSolution` als `notice` an.
  „differenzierbar“, „Ableitung“, „Rolle“ und „Mittelwertsatz“ kommen im Skriptum nicht vor. Die Kennzeichnung ist
  also nötig und sichtbar.
- **Abgelehnte Punkte aus Runde 1:** Die Begründungen zu `bank` (#18), `requiredFor` (#20) und
  abdeckung-kap3#10 (`voSection` 3.5 für 4d und 5c) halte ich für tragfähig. Ich melde sie nicht erneut.

## Befunde

### 1. [Verbesserung] altfragen-anki.json · anki-1635952934752 · hints
**Befund:** Der Hinweis lautet „Betrachte die Partialsummen ab dem Index, ab dem beide Reihen nichtnegative Glieder
haben.“ Entscheidend ist aber der Index, ab dem die Vergleichsabschätzung gilt. So steht es in Frage, Lösung („Gelte
\(0\le a_n\le b_n\) für alle \(n\ge N\)“) und Satz 2.12 [#satz-2.12]: „Es reicht, dass die Schranke ab einem Index
gilt.“ Dass beide Reihen nichtnegative Glieder haben, genügt nicht. Der Hinweis lenkt auf die falsche Bedingung.
**Korrektur:**
```json
"hints": ["Betrachte die Partialsummen ab dem Index \\(N\\), ab dem die Abschätzung \\(0\\le a_n\\le b_n\\) gilt."]
```

### 2. [Verbesserung] altfragen-anki.json · anki-1635942170847 · solution
**Befund:** Prüfpunkt 2 verlangt „Die Abschätzung durch \(8/n\) gilt für alle \(n\ge1\)“. Seit Runde 1 ist der Eintrag
vom Typ `proof`. Die Lösung behauptet die Abschätzung „\(\le8/n\) für \(n\ge1\)“ aber nur. Sie zeigt weder die exakte
Umformung (Prüfpunkt 1) noch die Begründung der Schranke. Der Prüfpunkt lässt sich daher an der Lösung nicht abgleichen.
**Korrektur:**
```json
"solution": ["Es gilt \\(b_n-2=\\frac{2n^2+n+1-2(n^2+2n+3)}{n^2+2n+3}=-\\frac{3n+5}{n^2+2n+3}\\), also \\(|b_n-2|=\\frac{3n+5}{n^2+2n+3}\\). Für \\(n\\ge1\\) ist \\(3n+5\\le8n\\) und \\(n^2+2n+3>n^2\\), daher \\(|b_n-2|<\\frac{8n}{n^2}=\\frac8n\\). Wähle eine natürliche Zahl \\(N>8/\\varepsilon\\). Für alle \\(n\\ge N\\) gilt dann \\(|b_n-2|<8/n\\le8/N<\\varepsilon\\)."]
```

### 3. [Verbesserung] altfragen-anki.json · anki-1635953053735 · solution / checks
**Befund:** Prüfpunkt 2 lautet „Cauchy-Kriterium für Reihen zweimal angewandt.“ Die Lösung nennt das Kriterium aber nur
einmal, für den Schluss auf \(\sum a_n\). Die erste Anwendung auf die Betragsreihe steht nur indirekt da: „Weil die
Betragsreihe konvergiert, ist die rechte Seite … gleichmäßig in \(m\) kleiner als …“. Im Skriptum [#satz-2.17] werden
beide Anwendungen ausdrücklich mit Satz 2.16 begründet.
**Korrektur:** Den dritten Satz der Lösung ersetzen durch:
```json
"Weil die Betragsreihe konvergiert, liefert das Cauchy-Kriterium (Satz 2.16) für sie zu jedem \\(\\varepsilon>0\\) ein \\(N\\), sodass \\(\\sum_{k=n}^m |a_k|<\\varepsilon\\) für alle \\(m\\ge n\\ge N\\). Dieselbe Schranke gilt dann für \\(|\\sum_{k=n}^m a_k|\\), und das Cauchy-Kriterium in der Rückrichtung liefert die Konvergenz von \\(\\sum a_n\\)."
```

### 4. [Verbesserung] altfragen-anki.json · anki-1635953338143 · solution
**Befund:** Die Lösung beginnt mit „Mindestens ein Teil enthält Glieder zu unendlich vielen Indizes, da es nur endlich
viele Teile gibt.“ Was geteilt wird, steht nirgends. Die Schranke \(M\), das Startintervall \([-M,M]\) bzw. das Quadrat
\([-M,M]^2\) und die Teilung in zwei bzw. vier abgeschlossene Teile stehen nur im Hinweis. Im Skriptum beginnen
[#satz-2.4] und [#satz-2.6] genau mit diesem Schritt („Wähle \(M>0\) mit \(|a_n|\le M\). Setze \(I_0=[-M,M]\)“ bzw.
„Teile das Quadrat in vier abgeschlossene Teilquadrate“). Prüfpunkt 1 setzt ihn ebenfalls voraus.
**Korrektur:** Vor den ersten Satz einfügen:
```json
"Sei \\(|a_n|\\le M\\). Im reellen Fall startet man mit \\(I_0=[-M,M]\\) und halbiert, im komplexen Fall mit dem Quadrat \\([-M,M]\\times[-M,M]\\) und teilt es in vier abgeschlossene Teilquadrate."
```

### 5. [Verbesserung] altfragen-anki.json · anki-1635941526491 · solution
**Befund:** Prüfpunkt 1 lautet „\(\pi=2c\) und \(\sin c=1\) über Pythagoras und \(\sin c>0\) begründet.“ Die Lösung
behauptet \(\sin c>0\) aber nur. Im Skriptum folgt es aus Bem. 34 [#bem-34] („für \(0<x\le2\) sogar \(\sin(x)>0\)“) und
aus \(c\in(0,2]\) [#bem-37]: „Da \(\frac\pi2\in(0,2]\), ist \(\sin(\frac\pi2)>0\)“. Auch \(\pi=2c\) wird nicht auf
Def. 36 zurückgeführt.
**Korrektur:** Den Anfang der Lösung ersetzen durch:
```json
"Nach Definition 36 ist \\(c=\\pi/2\\) die einzige Nullstelle des Kosinus in \\([0,2]\\), also \\(\\pi=2c\\). Wegen \\(\\sin^2 c+\\cos^2 c=1\\) ist \\(\\sin c=\\pm1\\), und da \\(c\\in(0,2]\\), ist \\(\\sin c>0\\) (Positivität des Sinus, Bem. 34). Also ist das Paar bei \\(c\\) gleich \\((0,1)\\). …"
```
Der Rest der Lösung bleibt. Zusätzlich passt `"source": "def-36"` (mit `sourceLabel` „§ 6.6 der VO-Mitschrift ·
Definition 36“) genauer als der Abschnittsanfang, siehe Hinweis 9.

### 6. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-5b · checks
**Befund:** Die Frage hat drei Teile: Beträge, „die Menge der von null verschiedenen Glieder“ und „die Reihenfolge ihrer
Summation“. Die Lösung beantwortet alle drei, darunter „höchstens abzählbar viele Glieder ungleich null“. Die Prüfpunkte
fragen den mittleren Teil aber nicht ab. Bei 2 Punkten fehlt damit ein Teil der Selbsteinstufung.
**Korrektur:**
```json
"checks": ["Äquivalenz zwischen Summierbarkeit und absoluter Summierbarkeit.", "Höchstens abzählbar viele Glieder sind von null verschieden.", "Die Summe hängt bei einer Aufzählung nicht von deren Reihenfolge ab."]
```

### 7. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-1b · solution[0]
**Befund:** Prüfpunkt 1 verlangt, dass die Induktionsbehauptung „mit Anfang und Schritt bewiesen“ wird. Die Lösung sagt
zum Anfang nur „Dann ist 1 nicht in A.“, ohne Grund. Im Skriptum [#satz-1.1] steht: „Für \(n=1\) müsste \(1\), falls
\(1\in A\), bereits das kleinste Element sein.“
**Korrektur:**
```json
"Sei \\(A \\subseteq \\mathbb{N}\\) nichtleer. Angenommen, A hat kein kleinstes Element. Dann ist 1 nicht in A, denn sonst wäre 1 als kleinste natürliche Zahl das kleinste Element von A. Das ist der Induktionsanfang."
```

### 8. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-4a · source / sourceLabel
**Befund:** `"source": "cauchy-kriterium-und-absolute-konvergenz"` zeigt nur auf den Anfang von § 3.5. Gefragt sind zwei
Definitionen. Konvergenz einer Reihe ist Def. 20 [#def-20] in § 3.1. „Absolut konvergent“ wird in Satz 2.17
[#satz-2.17] definiert („Eine Reihe heißt absolut konvergent, wenn \(\sum|a_k|\) konvergiert“). Der Anker auf den
Abschnittsanfang führt zum Cauchy-Kriterium, nicht zu den Definitionen. Bei den anderen Definitionsaufgaben der
Klausur (3a, 3b) wurden in Runde 1 genaue Anker gesetzt.
**Korrektur:**
```json
"source": "satz-2.17",
"sourceLabel": "§ 3.5 der VO-Mitschrift · Satz 2.17 (absolute Konvergenz); Konvergenz: Definition 20 in § 3.1"
```
`voSection` bleibt `"3.5"`.

### 9. [Hinweis] altfragen-anki.json · vier Einträge · source
**Befund:** Diese Einträge zeigen noch auf den Abschnittsanfang, obwohl es einen genauen Anker gibt. Der Link
funktioniert, landet aber teils weit von der Stelle.
- anki-1635942170847 (Konvergenz aus der Definition) → `def-10`.
- anki-1635954559958 (\((e^x-1)/x\)) → `satz-3.12`. Dort steht \(\frac{f(s)-1}s=\sum_{k\ge1}\frac{C^ks^{k-1}}{k!}\to C\),
  hier mit \(C=1\).
- anki-1636051725477 (Periodizität aus \(e^{2\pi i}=1\)) → `bem-38`.
- anki-1635941526491 (π und spezielle Werte) → `def-36`.

**Korrektur:** `source` wie angegeben setzen. Die `sourceLabel` lauten dann „§ 2.1 der VO-Mitschrift“, „§ 5.3 der
VO-Mitschrift · Satz 3.12“, „§ 6.7 der VO-Mitschrift · Bemerkung 38“ und „§ 6.6 der VO-Mitschrift · Definition 36“.

### 10. [Hinweis] altklausur-2021-01-27.json · exam-2021-01-27-5c · solution[0]
**Befund:** Prüfpunkt 3 lautet „Summierbarkeit der Familie wird von Konvergenz in einer festen Reihenfolge
unterschieden“. Die Lösung sagt dazu nur „unabhängig vom Verhalten der Reihe in ihrer gewöhnlichen Reihenfolge“. Der
Unterschied wird anschaulich, wenn man sagt, dass die Reihe in gewöhnlicher Reihenfolge tatsächlich konvergiert. Real-
und Imaginärteil sind Leibniz-Reihen (Satz 2.23). Der Imaginärteil \(\sum_k(-1)^k/(2k+1)\) ist die Reihe für \(\pi/4\)
aus § 3.10.
**Korrektur:** Am Ende von solution[0] anfügen:
```json
" In der gewöhnlichen Reihenfolge konvergiert die Reihe \\(\\sum i^n/n\\) dagegen: Real- und Imaginärteil \\(\\sum_k(-1)^k/(2k)\\) und \\(\\sum_k(-1)^k/(2k+1)\\) konvergieren nach dem Leibniz-Kriterium. Sie ist also bedingt, aber nicht absolut konvergent."
```

### 11. [Hinweis] altfragen-anki.json · anki-1635941279047 · solution
**Befund:** Die Lösung zum Mittelwertsatz steht nach der Runde-1-Änderung in einem einzigen Absatz. Darin werden die
Voraussetzungen doppelt genannt („Mittelwertsatz: Ist \(f:[a,b]\to\mathbb R\) stetig und auf \((a,b)\)
differenzierbar … Beweis: Für stetiges \(f:[a,b]\to\mathbb R\), das im Inneren differenzierbar ist, …“). Der parallele
Eintrag zu Rolle (anki-1635941029270) trennt Satz und Beweis in zwei Absätze.
**Korrektur:** Zwei Absätze bilden. Absatz 1 ist der Satz wie bisher. Absatz 2 beginnt mit „Beweis: Setze
\\(m=(f(b)-f(a))/(b-a)\\). …“ und lässt die wiederholten Voraussetzungen weg.
