# Didaktik und Sprache · Analysis 1a (Kapitel 1–3) · Runde 2

Geprüft: analysis-1-1-vo-a.json, analysis-1-1-vo-b.json, analysis-1-2-vo-a.json, analysis-1-2-vo-b.json, analysis-1-2-vo-c.json,
analysis-1-3-vo-a.json, analysis-1-3-vo-b.json, analysis-1-3-vo-c.json: alle 105 seit ae85cdd geänderten oder neuen Einträge
(87 geändert, 18 neu, davon 7 Quiz), gegen Skriptum § 1.1–1.6, § 2.1–2.9, § 3.1–3.12 (review/skriptum/kapitel-1.md bis kapitel-3.md).
Unveränderte Einträge wurden nicht erneut geprüft (Runde 1, review/runde-1/didaktik-1a.md).
Ergebnis: 0 Fehler, 18 Verbesserungen, 10 Hinweise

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

### 12. [Verbesserung] analysis-1-2-vo-b.json · vo-2-6-vier-schwellen-beispiel · question, solution[2]
**Befund:** Die neue Karte verlangt „Prüfe für \(\varepsilon=1/2\) die vier Schwellenaussagen aus Satz 2.5 und entscheide mit Bemerkung 6, ob die Folge konvergiert.“ und begründet in solution[2] „Nach Bemerkung 6 konvergiert sie nicht.“ Ohne Skriptum weiß man nicht, welche Aussagen gemeint sind. Der Inhalt passt in einen Satz (Skriptum [#bem-6]: „Eine beschränkte reelle Folge konvergiert genau dann, wenn \(b_*=b^*\).“).
**Korrektur:** `question`:
```json
"Sei \\(a_n=4+(-1)^n\\). Bestimme die Menge \\(H\\) der Häufungspunkte sowie \\(b^*=\\limsup a_n\\) und \\(b_*=\\liminf a_n\\). Prüfe für \\(\\varepsilon=1/2\\), welche der Ungleichungen \\(a_n>b^*+\\varepsilon\\), \\(a_n>b^*-\\varepsilon\\), \\(a_n<b_*-\\varepsilon\\), \\(a_n<b_*+\\varepsilon\\) für unendlich viele und welche für höchstens endlich viele \\(n\\) gelten. Konvergiert die Folge?"
```
`solution[2]`:
```json
"Eine beschränkte reelle Folge konvergiert genau dann, wenn \\(b_*=b^*\\). Hier ist \\(b_*=3\\ne5=b^*\\), also konvergiert die Folge nicht."
```

### 13. [Verbesserung] analysis-1-2-vo-b.json · vo-2-7-offen-abgeschlossen-beispiele · hints[1], solution[1], solution[2], solution[4]
**Befund:** (a) Nummernverweise statt Inhalt: hints[1] „genügt nach Satz 2.7 ein offenes Komplement“, solution[2] „nach Satz 2.7 ist \([a,b]\) abgeschlossen“, solution[4] „Nach Definition 16 ist sie kompakt.“ (b) solution[1] schreibt die imaginäre Einheit als \(\mathrm{i}\) („\(x+\mathrm{i}\,r/2\)“), alle anderen Einträge der Gruppe und das Skriptum (§ 1.4) schreiben \(i\).
**Korrektur:**
- `hints[1]`: `"Für Abgeschlossenheit genügt ein offenes Komplement, denn eine Menge ist genau dann abgeschlossen, wenn ihr Komplement offen ist. Um sie zu widerlegen, suche eine Folge aus der Menge, deren Grenzwert nicht in der Menge liegt."`
- `solution[1]`: `\\(x+\\mathrm{i}\\,r/2\\)` → `\\(x+i\\,r/2\\)`.
- `solution[2]`: „nach Satz 2.7 ist \\([a,b]\\) abgeschlossen“ → „also ist \\([a,b]\\) abgeschlossen (abgeschlossen genau dann, wenn das Komplement offen ist)“.
- `solution[4]`: „Nach Definition 16 ist sie kompakt.“ → „Als abgeschlossene und beschränkte Menge ist sie kompakt.“

### 14. [Verbesserung] analysis-1-2-vo-b.json · vo-2-6-limsup-schachtelung · solution[2]; analysis-1-2-vo-c.json · vo-2-9-restsuprema · solution[1]
**Befund:** Beide Lösungen schließen mit „\(b^*=\max H\)“ bzw. „\(s=\max H=\limsup a_n\)“. \(H\) wird in keinem der beiden Einträge eingeführt (im Skriptum [#limes-superior-und-limes-inferior]: „die Menge \(H\) ihrer Häufungspunkte“).
**Korrektur:** vo-2-6-limsup-schachtelung `solution[2]`:
```json
"Somit ist \\(b^*\\) der größte Häufungspunkt, \\(b^*=\\max H\\) mit der Menge \\(H\\) aller Häufungspunkte. Anwendung auf \\((-a_n)\\) und Negation liefern den kleinsten Häufungspunkt \\(b_*=\\min H\\) und die spiegelbildlichen unteren Schwellen."
```
vo-2-9-restsuprema `solution[1]`: „Daher ist \\(s=\\max H=\\limsup a_n\\).“ ersetzen durch „Daher ist \\(s\\) der größte Häufungspunkt, also \\(s=\\max H=\\limsup a_n\\) mit der Menge \\(H\\) der Häufungspunkte.“

### 15. [Verbesserung] analysis-1-2-vo-b.json · vo-2-7-teilfolge-haeufungspunkt-aequivalenz · solution[3]
**Befund:** Der neue Schlusssatz „Erst paarweise verschiedene Indizes \(n_K,n_{K+1},\dots\) liefern unendlich viele Indizes in jeder Kugel um \(a\).“ benutzt ein \(K\), das in der Lösung nicht vorkommt (gemeint ist die Schwelle aus der Teilfolgenkonvergenz).
**Korrektur:** Satz ersetzen durch:
```json
"Erst weil die Indizes strikt wachsen, gehören die Teilfolgenglieder ab der Konvergenzschwelle \\(K\\) zu unendlich vielen verschiedenen Indizes \\(n_K<n_{K+1}<\\cdots\\), und genau das verlangt die Häufungspunktdefinition."
```

### 16. [Verbesserung] analysis-1-2-vo-c.json · vo-2-8-rekursion-cauchy · solution[0], solution[2]
**Befund:** (a) solution[0] spricht von „den beiden Nennerfaktoren \(1+a_{n+k-1}\) und \(1+a_{n-1}\)“, ohne die Gleichung zu zeigen, in der diese Nenner stehen. Der zentrale Rechenschritt fehlt damit. (b) solution[2]: „Für \(n=6\) ist sie etwa \(512/59049<0{,}01\)“. \(\frac12(4/9)^5=512/59049\) gilt exakt, „etwa“ passt nicht.
**Korrektur:** `solution[0]`:
```json
"\\(a_1=1\\), und \\(1/2\\le a_n\\le1\\) wird durch \\(a\\mapsto1/(1+a)\\) erhalten. Für \\(n\\ge1\\) gilt \\(a_{n+k}-a_n=\\frac1{1+a_{n+k-1}}-\\frac1{1+a_{n-1}}=\\frac{a_{n-1}-a_{n+k-1}}{(1+a_{n+k-1})(1+a_{n-1})}\\). Für \\(n\\ge2\\) sind beide Nennerfaktoren mindestens \\(3/2\\), also"
```
In `solution[2]`: „etwa \\(512/59049<0{,}01\\)“ → „\\(512/59049\\approx0{,}0087<0{,}01\\)“.

### 17. [Verbesserung] analysis-1-2-vo-a.json · vo-2-3-wallis-produkt-konvergenz · solution[0]
**Befund:** „das Quadrat von Vorgänger durch Nachfolger“ und „das Quadrat von Nachfolger durch Vorgänger“ sind grammatisch verkürzt und schwer zu lesen.
**Korrektur:** „ist das Quadrat von Vorgänger durch Nachfolger“ → „ist das Quadrat des Quotienten aus Vorgänger und Nachfolger“; „ist das Quadrat von Nachfolger durch Vorgänger“ → „ist das Quadrat des Quotienten aus Nachfolger und Vorgänger“.

### 18. [Verbesserung] analysis-1-3-vo-c.json · vo-3-11-konvergenzkreis-beweis · solution[0], solution[2]
**Befund:** solution[0] sagt nur „Daraus folgt absolute Konvergenz bei \(z\).“ und solution[2] beruft sich dann auf „Das Lemma braucht einen Konvergenzpunkt mit größerem Betrag“. Welches Lemma gemeint ist, steht nirgends im Eintrag (Skriptum [#lem-3]: „Konvergiert die PR … für \(x=z_0\), so konvergiert sie für jedes \(z\) mit \(|z|<|z_0|\) absolut.“).
**Korrektur:** In `solution[0]` „Daraus folgt absolute Konvergenz bei \\(z\\).“ ersetzen durch:
```json
"Nach dem Lemma über kleinere Beträge folgt daraus absolute Konvergenz bei \\(z\\): Die Glieder \\(a_nr^n\\) sind beschränkt, etwa durch \\(K\\), also ist \\(|a_nz^n|\\le K(|z|/r)^n\\) mit \\(|z|/r<1\\)."
```

### 19. [Verbesserung] analysis-1-3-vo-c.json · vo-3-12-umentwicklung · solution[1]
**Befund:** solution[1] endet mit „zeigt die absolute Konvergenz der Reihe für den Koeffizienten \(b_k(z_0)\)“. \(b_k(z_0)\) wird aber erst in solution[2] definiert. Die Lösung ist so nicht linear lesbar.
**Korrektur:** `solution[1]` mit der Definition beginnen:
```json
"Für den späteren Koeffizienten setze \\(b_k(z_0)=\\sum_{n\\ge k}a_n\\binom nk z_0^{n-k}\\). Wähle \\(0<r<R-|z_0|\\). Für jedes feste \\(k\\) ist \\(\\sum_{n\\ge k}|a_n|\\binom nk r^k |z_0|^{n-k}\\) durch die absolute Doppelsumme zur Wahl \\(|z-z_0|=r\\) beschränkt. Division durch \\(r^k>0\\) zeigt, dass die Reihe für \\(b_k(z_0)\\) absolut konvergiert."
```
In `solution[2]` dann „mit \\(b_k(z_0)=\\sum_{n\\ge k}a_n\\binom nk z_0^{n-k}\\)“ streichen.

### 20. [Hinweis] analysis-1-3-vo-c.json · vo-3-10-leibniz-beispiele · solution[0], solution[3], hints[1]
**Befund:** (a) „stehen im Skriptum ohne Herleitung“. Sonst sprechen die Einträge von „der VO“. (b) solution[3]: „gibt \(|\frac\pi4-\frac{13}{15}|\le a_3=\frac17\), also höchstens den Betrag des ersten weggelassenen Glieds“ ist grammatisch schief. (c) hints[1] „zwischen einer ungeraden und der folgenden geraden Partialsumme“: Bei \(S_2,S_3\) kommt die gerade zuerst.
**Korrektur:** (a) „im Skriptum“ → „in der VO“. (b) solution[3]: `"Die Restgliedabschätzung gibt \\(\\bigl|\\frac\\pi4-\\frac{13}{15}\\bigr|\\le a_3=\\frac17\\). Der Fehler von \\(S_2\\) ist also höchstens der Betrag des ersten weggelassenen Glieds."` (c) hints[1]: „liegt die Summe zwischen zwei aufeinanderfolgenden Partialsummen“.

### 21. [Hinweis] analysis-1-2-vo-c.json · vo-2-9-cauchy-schachtelung · solution[1]
**Befund:** „Für festes \(n\) liegt \(a_m\le b_m\) für \(m\ge n\) in \(I_n\).“ Eine Ungleichung „liegt“ nicht in einem Intervall.
**Korrektur:** „Für festes \\(n\\) liegen \\(a_m\\) und \\(b_m\\) für \\(m\\ge n\\) in \\(I_n\\), und es gilt \\(a_m\\le b_m\\).“

### 22. [Hinweis] analysis-1-2-vo-a.json · vo-2-4-babylonisch-fehler · solution[1]
**Befund:** Die Konstante „\(\frac4{\sqrt2}\)“ ist unnötig unvereinfacht.
**Korrektur:** `\\frac4{\\sqrt2}\\,2^{-5\\cdot2^{n-1}}` → `2\\sqrt2\\cdot2^{-5\\cdot2^{n-1}}`.

### 23. [Hinweis] analysis-1-3-vo-c.json · vo-3-11-cauchy-hadamard · solution[1]
**Befund:** „also divergiert sie dort, also ist \(R=0\)“ (doppeltes „also“).
**Korrektur:** „…, sie divergiert dort. Also ist \\(R=0\\).“

### 24. [Hinweis] analysis-1-3-vo-a.json · vo-3-4-wurzelkriterium · solution[1]
**Befund:** „auf dem geraden Indexzweig … auf dem ungeraden“ ist ungewohnt.
**Korrektur:** „Die Quotienten \\(a_{n+1}/a_n\\) gehen für gerade \\(n\\) gegen \\(0\\) und für ungerade \\(n\\) gegen \\(+\\infty\\).“

### 25. [Hinweis] analysis-1-2-vo-b.json · vo-2-7-bw-komplex · hints[0]
**Befund:** Die Frage nennt jetzt schon die Teilung in vier abgeschlossene Teilquadrate. Der erste Satz des Hinweises wiederholt das.
**Korrektur:** `hints[0]`: `"Wähle jeweils ein Teilquadrat, das Glieder zu unendlich vielen Indizes enthält. Was ergibt sich für die projizierten Intervalle der beiden Koordinaten?"`

### 26. [Hinweis] analysis-1-1-vo-a.json · vo-1-3-kontinuum-kardinalitaeten · hints
**Befund:** Die geänderte Frage fragt ausdrücklich auch nach der Injektion \(\mathbb R\to[0,1]\). Der einzige Hinweis behandelt nur Intervalle und Bitfolgen.
**Korrektur:** Zweiten Hinweis voranstellen: `"Für \\(\\mathbb R\\to[0,1]\\) bilde \\([0,\\infty)\\) und \\((-\\infty,0)\\) mit zwei Brüchen auf disjunkte Teile von \\([0,1]\\) ab."`

### 27. [Hinweis] analysis-1-1-vo-a.json · vo-1-2-positive-wurzel-schachtelungen · solution[0]
**Befund:** „Trifft die Mittelpunktpotenz \(x\), ist die Lösung gefunden.“ ist sehr verdichtet.
**Korrektur:** „Ist die \\(k\\)-te Potenz eines Mittelpunkts gleich \\(x\\), ist dieser Mittelpunkt die Lösung.“

### 28. [Hinweis] analysis-1-3-vo-b.json · vo-3-9-riemann-beispiel-null · solution
**Befund:** Die Begründung, dass der Umordnungssatz überhaupt anwendbar ist (solution[3], bedingte Konvergenz), steht erst am Ende nach der Rechnung.
**Korrektur:** solution[3] an den Anfang stellen (Reihenfolge 3, 0, 1, 2).

## Ohne Befund

- Keine Fehler: Alle geänderten und neuen Einträge beantworten ihre Frage, die neuen Rechnungen (Halbierungen für \(\sqrt2\), Polynomdivision, Partialbrüche, Cardano-Beispiel, \(\sqrt{3+4i}\), Raabe, Riemann-Blöcke, Leibniz-Einschließung, Dezimalziffern von \(3/8\), Binärziffern von \(5/8\)) wurden nachgerechnet und stimmen.
- Quiz (7 neue): Jede Option hat Feedback, die Distraktoren sind plausibel (typische Vorzeichen-, Reihenfolge- und Schrittfehler), die richtige Antwort steht an den Positionen 2, 1, 3, 1, 2, 0, 3.
- Lange Formeln: Die einzige lange Display-Formel (vo-2-1-polynomiell-geometrische-nullfolge) ist mit `aligned` umbrochen. Lange Inline-Formeln haben Umbruchstellen an Relationszeichen, zu breite Display-Formeln scrollen in der App horizontal.
- Die stichprobenartig verglichenen Befunde aus Runde 1 (zweite Hinweise, Erklärung von (V), VO-Verweise in den Fragen) sind umgesetzt. Neue Lücken sind in den Befunden 4, 5, 9, 12 und 13 notiert.
