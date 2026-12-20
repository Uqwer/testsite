# Didaktik und Sprache · Analysis 1a (Kapitel 1–3) · Runde 2

Geprüft: (in Arbeit)
Ergebnis: (in Arbeit)

## Befunde

### 1. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-kontinuum-kardinalitaeten · solution[3]
**Befund:** Der neue Absatz „Ergänzung (Bemerkung 4): … Daher genügen schon die engeren Intervalle \([T_n,T_n+3^{-n}]\). Die Intervalle \(J_n=[T_n,T_n+2\cdot3^{-n}]\) dürfen über \(1\) hinausragen …“ benutzt \(T_n\) und \(J_n\), die in der Lösung nirgends eingeführt werden (solution[2] arbeitet direkt mit der Reihe \(\sum 2a_j/3^j\)). Wer ohne Skriptum lernt, kann den Absatz nicht einordnen, und „Bemerkung 4“ ist ein Nummernverweis. Im Skriptum ([#satz-1.8], Ternärintervalle) steht die Definition: „\(T_n=\sum_{j=1}^n\frac{2a_j}{3^j},\ J_n=[T_n,\,T_n+2\cdot3^{-n}]\)“, und [#bem-4]: „Mit den engeren Intervallen \([T_n,T_n+3^{-n}]\) erhält man denselben Punkt. Einzelne Intervalle \(J_n\) dürfen über \(1\) hinausragen.“
**Korrektur:** `solution[3]`:
```json
"Ergänzung: Mit \\(T_n=\\sum_{j=1}^n2a_j/3^j\\) sind die Intervalle \\(J_n=[T_n,T_n+2\\cdot3^{-n}]\\) geschachtelt, ihre Längen gehen gegen \\(0\\), und ihr gemeinsamer Punkt ist \\(\\sum_{j\\ge1}2a_j/3^j\\). Einzelne \\(J_n\\) dürfen über \\(1\\) hinausragen, der gemeinsame Punkt liegt trotzdem in \\([0,1]\\). Weil der Rest nach der \\(n\\)-ten Ternärziffer höchstens \\(\\sum_{j>n}2\\cdot3^{-j}=3^{-n}\\) ist, genügen schon die engeren Intervalle \\([T_n,T_n+3^{-n}]\\)."
```

### 2. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-kontinuumshypothese · solution[2]
**Befund:** Prüfpunkt 1 verlangt „\(\aleph_0\) und \(\aleph_1\) haben die richtige Bedeutung“, die Lösung erklärt \(\aleph_1\) aber nicht: „Die Kontinuumshypothese behauptet \(\mathfrak c=\aleph_1\), also dass es keine Kardinalzahl strikt zwischen …“. Nur der Hinweis spricht von der „kleinsten überabzählbaren Kardinalzahl“. Wer sich selbst einstuft, findet in der Lösung keinen Vergleichstext für den Prüfpunkt.
**Korrektur:** `solution[2]`:
```json
"\\(\\aleph_1\\) bezeichnet die kleinste überabzählbare Kardinalzahl. Die Kontinuumshypothese behauptet \\(\\mathfrak c=\\aleph_1\\), also dass es keine Kardinalzahl strikt zwischen \\(\\aleph_0\\) und \\(\\mathfrak c\\) gibt. Die VO nennt ihre Unabhängigkeit von ZFC unter der üblichen Konsistenzannahme."
```

### 3. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-ziffernverschraenkung · question, solution[1]
**Befund:** (a) „Welcher ganzzahlige Code gehört nach der Ziffernverschränkung der VO zu \(-13/24\)?“ ist ohne Skriptum nicht beantwortbar: Ob in jedem Paar zuerst die Ziffer des Zählers oder des Nenners steht, ist eine Festlegung (Distraktor \(-2143\) prüft genau das). Die Frage soll die Regel nennen und ihre Anwendung prüfen. (b) solution[1]: „Weil jeder Bruch eindeutig gekürzt mit positivem Nenner geschrieben wird, ist die Zuordnung \(\mathbb Q\to\mathbb Z\) injektiv.“ Die eindeutige gekürzte Darstellung macht die Zuordnung nur wohldefiniert. Injektiv ist sie, weil man aus dem Code Zähler, Nenner und Vorzeichen zurückliest (Skriptum [#satz-1.7]: „Zum Rücklesen nimmt man \(1,3\) für den Zähler und \(2,4\) für den Nenner.“).
**Korrektur:** `question`:
```json
"Ein Bruch wird gekürzt mit positivem Nenner als \\(m/n\\) geschrieben. Man verschränkt die Ziffern von \\(|m|\\) und \\(n\\) vom Einer her paarweise (in jedem Paar zuerst die Ziffer von \\(|m|\\), dann die von \\(n\\)) und überträgt das Vorzeichen von \\(m\\). Welcher Code gehört zu \\(-13/24\\)?"
```
`solution[1]`:
```json
"Für \\(-13/24\\) setzt man das Minuszeichen vor den ganzen Code: \\(-1234\\). Die Zuordnung \\(\\mathbb Q\\to\\mathbb Z\\) ist wohldefiniert, weil jeder Bruch eindeutig gekürzt mit positivem Nenner geschrieben wird, und injektiv, weil man aus dem Code Vorzeichen, Zähler und Nenner zurückgewinnt."
```

### 4. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-dichtheit-beispiel, vo-1-2-wurzel-zwei-halbierung · question
**Befund:** Beide neuen Quizfragen setzen eine Satznummer als bekannt voraus: „Der Beweis von Satz 1.6 wird auf \(x=0{,}32\) … angewendet.“ und „Im Beweis von Satz 1.3 mit \(x=2\), \(k=2\) …“. Im Quiz zur Dichtheit benutzt außerdem das Feedback zu Option 0 die Bezeichnung „Die Menge \(L=\{k\in\mathbb Z:k>nx\}\)“, die in Frage und Lösung nicht vorkommt. Wer die Frage in der Wiederholung einzeln sieht, weiß nicht, welche Konstruktion gemeint ist.
**Korrektur:** vo-1-3-dichtheit-beispiel `question`:
```json
"Der Beweis der Dichtheit von \\(\\mathbb Q\\) (Satz 1.6) wählt \\(n\\in\\mathbb N\\) mit \\(n(y-x)>1\\) und \\(m\\) als kleinstes Element von \\(L=\\{k\\in\\mathbb Z:k>nx\\}\\). Welche rationale Zahl \\(m/n\\) liefert er für \\(x=0{,}32\\), \\(y=0{,}34\\) und \\(n=100\\)?"
```
vo-1-2-wurzel-zwei-halbierung `question`:
```json
"Im Halbierungsbeweis für positive Wurzeln (Satz 1.3) wird für \\(x=2\\), \\(k=2\\) mit \\(I_0=[1,2]\\) begonnen und jeweils die Hälfte behalten, in der \\(a_n^2\\le2\\le b_n^2\\) bleibt. Welches Intervall ist \\(I_4\\) nach vier Halbierungen?"
```

### 5. [Verbesserung] analysis-1-1-vo-a.json · vo-1-2-schachtelung-aus-supremum · question
**Befund:** Die neue Frage schreibt „…, aber nicht (V).“ Das Kürzel wird in der Frage nicht erklärt (Runde 1, Befund 4, hat genau das für Lösungen bemängelt).
**Korrektur:** In `question` „aber nicht (V)“ ersetzen durch „aber nicht das Vollständigkeitsaxiom (V)“.

### 6. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-angeordneter-koerper · solution[2]
**Befund:** Die Frage fragt ausdrücklich „Warum kehrt sich eine Ungleichung beim Multiplizieren mit einer negativen Zahl um?“. Die Lösung zeigt nur \((-x)y=-xy<0\) und schließt dann mit „Deshalb kehrt sich … die Richtung um.“ Der eigentliche Schritt von einer Ungleichung \(a<b\) zu \(ac>bc\) fehlt. Das Skriptum ([#def-1]) ist hier ebenso knapp, für eine Lernkarte, die genau danach fragt, reicht das aber nicht.
**Korrektur:** An `solution[2]` anhängen:
```json
" Konkret: Aus \\(a<b\\) und \\(c<0\\) folgen \\(b-a>0\\) und \\(-c>0\\), also \\((b-a)(-c)>0\\), das heißt \\(ac-bc>0\\) und damit \\(ac>bc\\)."
```

### 7. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-r-ueberabzaehlbar · solution[1]
**Befund:** „Die Längen nehmen mindestens um den Faktor \(1/2\) ab.“ ist sprachlich unscharf (Abnahme „um einen Faktor“). Gemeint ist \(|I_{n+1}|\le\frac12|I_n|\) (Skriptum [#satz-1.8]).
**Korrektur:** Satz ersetzen durch: „Jedes Intervall ist höchstens halb so lang wie das vorige, \\(|I_{n+1}|\\le\\tfrac12|I_n|\\), also werden die Längen beliebig klein.“

### 8. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-vandermonde-beispiel · question
**Befund:** Die Frage lautet nur „Werte \(\sum_{\ell=0}^{2}\binom2\ell\binom3{2-\ell}\) aus. Welche Zahl ergibt sich, und was zählen die Summanden?“. Die Antwortoptionen sprechen dann von „Auswahlen mit null, einer bzw. zwei Kugeln aus der ersten Gruppe“. Kugeln und Gruppen werden in der Frage nicht eingeführt (im Skriptum steht das Bild im Lernbeispiel „Zwei Kugeln aus zwei Gruppen“ nach [#def-9]). Ohne diesen Rahmen ist die Deutung „erste Gruppe“ nicht eindeutig, und die beiden Optionen 0 und 3 unterscheiden sich gerade nur in dieser Zuordnung.
**Korrektur:** `question`:
```json
"Aus zwei Gruppen mit \\(2\\) und \\(3\\) Kugeln werden zusammen \\(2\\) Kugeln ausgewählt. Werte \\(\\sum_{\\ell=0}^{2}\\binom2\\ell\\binom3{2-\\ell}\\) aus. Welche Zahl ergibt sich, und was zählt der Summand mit Index \\(\\ell\\)?"
```

### 9. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-vandermonde-komplex · question, solution[1]
**Befund:** (a) Die geänderte Frage verweist mit „mit den Binomialkoeffizienten aus Definition 9“ auf eine Nummer statt auf den Inhalt. (b) solution[1] wechselt die Bezeichnungen: Die Aussage steht in \(s,t\), der Beweis spricht von „festem natürlichem \(m\)“ und „im anderen Parameter“, dann von „einem beliebigen komplexen zweiten Parameter“ und „allen natürlichen ersten Parametern“. „Ihre Differenz verschwindet an allen natürlichen Zahlen, also identisch.“ ist kein vollständiger Satz. Der Beweisgang ist so schwer linear zu lesen.
**Korrektur:** In `question` „mit den Binomialkoeffizienten aus Definition 9“ ersetzen durch „mit \\(\\binom sk=s(s-1)\\cdots(s-k+1)/k!\\)“.
`solution[1]`:
```json
"Für \\(s\\in\\mathbb C\\) definiert man \\(\\binom s0=1\\) und \\(\\binom sk=s(s-1)\\cdots(s-k+1)/k!\\) für \\(k\\ge1\\). Halte zuerst \\(s=m\\in\\mathbb N_0\\) fest. Beide Seiten sind Polynome vom Grad höchstens \\(k\\) in \\(t\\) und stimmen für alle \\(t\\in\\mathbb N_0\\) überein. Ihre Differenz hat also unendlich viele Nullstellen und ist das Nullpolynom. Halte nun \\(t\\in\\mathbb C\\) beliebig fest. Beide Seiten sind Polynome vom Grad höchstens \\(k\\) in \\(s\\), und nach dem ersten Schritt stimmen sie für alle \\(s\\in\\mathbb N_0\\) überein. Also ist auch diese Differenz das Nullpolynom, und die Identität gilt für alle \\(s,t\\in\\mathbb C\\)."
```

### 10. [Verbesserung] analysis-1-1-vo-b.json · vo-1-6-partialbruch-beispiele · solution[0], solution[1]
**Befund:** Gefragt ist „Zerlege in Partialbrüche“. In (a) und (b) endet die Lösung bei den Koeffizienten („folgt \(A=-4\), \(B=5\)“ bzw. „\(D=\tfrac{53}{10}\)“), die Zerlegung selbst wird nicht hingeschrieben. Nur (c) gibt das Ergebnis als Gleichung an. Zum Vergleich mit der eigenen Lösung fehlt das Endergebnis.
**Korrektur:** An `solution[0]` anhängen:
```json
" Also \\(\\frac{x+3}{(x-1)(x-2)}=-\\frac4{x-1}+\\frac5{x-2}\\)."
```
An `solution[1]` anhängen:
```json
" Also \\(\\frac{3x^2-7x+5}{(x+1)(x-2)(x+3)}=-\\frac{5}{2(x+1)}+\\frac{1}{5(x-2)}+\\frac{53}{10(x+3)}\\)."
```

### 11. [Hinweis] analysis-1-1-vo-b.json · vo-1-5-polynomdivision-rechnen · solution[3]
**Befund:** „Das ist die Analogie zu \(23=5\cdot4+3\).“ steht ohne Erklärung am Ende. Im Skriptum leitet der Satz das Beispiel ein („Die Analogie lautet \(23=5\cdot4+3\) mit den Rollen \(p=dq+r\)“).
**Korrektur:** Satz ersetzen durch: „Das entspricht der Division mit Rest bei ganzen Zahlen, etwa \\(23=5\\cdot4+3\\) mit Rest \\(3<4\\).“

