# Didaktik und Sprache · Analysis 1a (Kapitel 1–3) · Runde 1

Geprüft: analysis-1-1-vo-a.json (20), analysis-1-1-vo-b.json (13), analysis-1-2-vo-a.json (12),
analysis-1-2-vo-b.json (9), analysis-1-2-vo-c.json (7), analysis-1-3-vo-a.json (15),
analysis-1-3-vo-b.json (11), analysis-1-3-vo-c.json (12), zusammen 99 Einträge (72 proof, 27 card, kein quiz),
gegen Skriptum § 1.1–1.6, § 2.1–2.9, § 3.1–3.12 (review/skriptum/kapitel-1.md bis kapitel-3.md) und
LEARN-WORKFLOW.md (Lernablauf, Prüfliste).
Ergebnis: 0 Fehler, 41 Verbesserungen, 2 Hinweise

Was schon in mathe-kap1.md, mathe-kap2.md, mathe-kap3.md oder abdeckung-kap3.md steht, wird hier nicht
wiederholt (z. B. Wohlordnung „dürfte“, Betragsungleichung, Binomialsatz, Vandermonde-Frage, Cardano-Kopplung,
Partialbruch, Schnitte offener Mengen, Babylon-Fehler Absatz 2, limsup-Hinweise, Restsuprema, Cauchy-Quantoren,
Quotienten-/Wurzelkriterium Lösung, Raabe, Dezimaldarstellung, Mertens, Leibniz Absatz 2–3, Radius-Quotient,
Umentwicklung Prüfpunkt, alternierende Beispiele). Quizfragen gibt es in dieser Gruppe nicht, daher keine
Distraktor-Befunde.

## Befunde

### 1. [Verbesserung] alle acht Dateien · alle 99 Einträge · hints
**Befund:** Jeder Eintrag hat genau einen Hinweis (geprüft per Skript: 99 von 99). LEARN-WORKFLOW.md,
Lernablauf Schritt 3: „Jeder Hinweis gibt einen Denkschritt frei. Bei mehreren Hinweisen öffnet `Nächster Hinweis`
den nächsten Schritt.“ Für kurze Karten reicht ein Hinweis. Bei mehrstufigen Beweisen springt der eine Hinweis
aber vom Start direkt zum Kern, oder er packt zwei Schritte in einen (dann verrät er zu viel). Schrittweises
Aufbauen ist so nicht möglich.
**Korrektur:** Für die längsten Beweise einen zweiten Hinweis anhängen bzw. den bisherigen teilen
(neue vollständige `hints`-Arrays):

- analysis-1-1-vo-a.json · vo-1-3-schroeder-bernstein:
```json
["Sammle ausgehend von \\(A\\setminus g(B)\\) die wiederholten Bilder unter \\(g\\circ f\\).", "Setze \\(F=f\\) auf der gesammelten Menge \\(C\\) und \\(F=g^{-1}\\) auf \\(A\\setminus C\\). Warum liegt \\(A\\setminus C\\) in \\(g(B)\\), und was würde aus \\(f(x)=g^{-1}(z)\\) mit \\(x\\in C\\) folgen?"]
```
- analysis-1-1-vo-a.json · vo-1-3-r-ueberabzaehlbar:
```json
["Beim nächsten Schritt soll das nächste Listenelement sicher außerhalb des gewählten Teilintervalls liegen.", "Liegt \\(x_{n+1}\\) genau auf dem Mittelpunkt, enthalten beide Hälften diesen Punkt. Welches kleinere abgeschlossene Teilintervall vermeidet ihn trotzdem?"]
```
- analysis-1-1-vo-a.json · vo-1-2-supremum-schachtelung:
```json
["Setze \\(a_0\\) unter ein konkretes Element von \\(M\\), und wähle für \\(b_0\\) eine obere Schranke.", "Halbiere so, dass der rechte Endpunkt obere Schranke bleibt und der linke keine ist. Vergleiche danach den gemeinsamen Punkt \\(s\\) einmal mit einem \\(x\\in M\\) und einmal mit einem \\(s'<s\\)."]
```
- analysis-1-2-vo-b.json · vo-2-5-bw-reell:
```json
["Halbiere ein Intervall, das Glieder zu unendlich vielen Indizes enthält, und halte genau diese Eigenschaft fest.", "Nach (V) liegt ein Punkt \\(a\\) in allen Intervallen. Wähle zu \\(\\varepsilon>0\\) ein Intervall mit Länge kleiner als \\(\\varepsilon\\). Wo liegt es im Vergleich zu \\(B_\\varepsilon(a)\\)?"]
```
- analysis-1-2-vo-b.json · vo-2-7-kompaktheit-aequivalenz:
```json
["Für die Hinrichtung liefert Bolzano–Weierstraß einen Häufungspunkt \\(a\\). Wie bringt eine Teilfolge zusammen mit der Abgeschlossenheit \\(a\\) nach \\(K\\)?", "Zerlege die Rückrichtung in Abgeschlossenheit und Beschränktheit. Was passiert bei einer Folge mit \\(|a_n|\\ge n\\)?"]
```
- analysis-1-2-vo-c.json · vo-2-8-cauchy-beweis:
```json
["In der Rückrichtung erst Beschränktheit sichern, dann Bolzano–Weierstraß anwenden.", "Ist \\(a_{n_k}\\to a\\), vergleiche ein spätes \\(a_n\\) zuerst mit einem festen Teilfolgenglied \\(a_{n_k}\\) mit \\(n_k\\ge N\\) und dieses dann mit \\(a\\)."]
```
- analysis-1-3-vo-b.json · vo-3-6-mertens-hilfslemma:
```json
["Teile zunächst für \\(B=0\\) bei \\(k=n-N\\). Auf der einen Seite ist \\(B_{n-k}\\) klein, auf der anderen der Rest von \\(\\sum |a_k|\\).", "Für allgemeines \\(B\\) schreibe \\(B_{n-k}=(B_{n-k}-B)+B\\) und wende den Fall \\(B=0\\) auf die Nullfolge \\(B_j-B\\) an."]
```
- analysis-1-3-vo-b.json · vo-3-9-riemann-umordnung:
```json
["Zeige zuerst, dass die Summen der positiven und der negativen Glieder einzeln unbeschränkt sind. Betrachte dazu Summe und Differenz der beiden Teilsummen.", "Nimm abwechselnd unbenutzte positive Glieder, bis der Zielwert überschritten ist, und dann negative, bis er unterschritten ist. Warum endet jeder Block, und wie groß ist der Abstand zum Ziel direkt nach einem Wechsel?"]
```
- analysis-1-3-vo-c.json · vo-3-12-doppelreihe-weierstrass:
```json
["Führe den komplexen Fall über Real- und Imaginärteil und deren positive und negative Teile auf nichtnegative Glieder zurück.", "Für nichtnegative Glieder vergleiche endliche Rechtecksummen mit beiden iterierten Summen und das Indexdreieck \\(k+\\ell\\le N\\) mit zwei Quadraten."]
```
- analysis-1-3-vo-c.json · vo-3-12-identitaet-innerer-punkt:
```json
["Entwickle zuerst am Häufungspunkt und zeige, dass \\(A\\) auf einer Kreisscheibe um \\(z_0\\) verschwindet.", "Gehe in Schritten auf der Strecke von \\(z_0\\) zum Ursprung. Jeder neue Mittelpunkt soll im Inneren der vorigen Scheibe liegen, auf der \\(A\\) schon verschwindet. Wie wächst dabei der Abstand \\(R-|w|\\) zum Rand?"]
```

### 2. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-bernoulli-geometrische-nullfolge · question, hints
**Befund:** „Beweise die Bernoulli-Ungleichung der Mitschrift“. Die Frage nennt die Aussage nicht und ist ohne
Skriptum nicht lösbar (Skriptum [#lem-1]: „Für \(x>-1\) und \(n\in\mathbb N\) gilt \((1+x)^n\ge1+nx\).“).
Der einzige Hinweis verrät beide Kernschritte auf einmal („Im Induktionsschritt entsteht \(nx^2\). Schreibe danach
\(|q|=1/(1+x)\)“).
**Korrektur:**
`question`:
```json
"Beweise durch Induktion die Bernoulli-Ungleichung \\((1+x)^n\\ge1+nx\\) für \\(x>-1\\) und \\(n\\in\\mathbb N\\). Leite daraus ab, dass \\(q^n\\to0\\) für \\(|q|<1\\)."
```
`hints`:
```json
["Im Induktionsschritt multiplizierst du mit \\(1+x\\). Warum dreht das die Ungleichung nicht um, und welcher zusätzliche Term entsteht?", "Für \\(0<|q|<1\\) schreibe \\(|q|=1/(1+x)\\) mit \\(x>0\\) und schätze \\((1+x)^n\\) mit der Ungleichung nach unten ab."]
```

### 3. [Verbesserung] analysis-1-1-vo-a.json · vo-1-2-vollstaendigkeit-schachtelung · hints, solution[0]
**Befund:** Der Hinweis „Nenne die Form der Intervalle, ihre Inklusion und die Bedingung für ihre Länge.“ wiederholt
zwei Dinge, die die Frage schon vorgibt (nichtleer, abgeschlossen, geschachtelt), und hilft beim eigentlich gefragten
Punkt nicht. Die Lösung sagt „Das Vollständigkeitsaxiom sichert dann mindestens einen gemeinsamen Punkt“. Das Skriptum
([#def-4]) formuliert (V) mit „genau ein“. Außerdem wird das Kürzel „(V)“, das sechs andere Lösungen ohne Erklärung
benutzen (Befund 4), hier nicht eingeführt.
**Korrektur:**
`hints`:
```json
["Die Intervalle sind schon nichtleer, abgeschlossen und geschachtelt. Was muss zusätzlich für die Längen \\(b_n-a_n\\) gelten, damit zwei verschiedene Punkte nicht in allen Intervallen liegen können?"]
```
Letzten Satz von `solution[0]` ersetzen durch:
```json
"Unter diesen Voraussetzungen besagt das Vollständigkeitsaxiom, kurz (V), dass es genau einen gemeinsamen Punkt \\(s\\) gibt. Die Eindeutigkeit folgt schon aus den kleinen Längen:"
```

### 4. [Verbesserung] mehrere Dateien · Kürzel „(V)“ · solution
**Befund:** Das Kürzel „(V)“ steht ohne Erklärung in vo-1-2-positive-wurzel-schachtelungen solution[0] („Sonst liefert (V)“),
vo-1-2-supremum-schachtelung solution[0] („nach (V)“), vo-1-3-r-ueberabzaehlbar solution[1] („Nach (V) gibt es“),
vo-2-5-bw-reell solution[1] („nach (V)“), vo-2-6-limsup-schachtelung solution[0] („nach (V)“) und
vo-2-9-cauchy-schachtelung solution[2] („(V) liefert“). Wer eine Frage einzeln oder in der Wiederholung öffnet,
kennt das Kürzel nicht.
**Korrektur:** Jeweils das erste Vorkommen ersetzen: „nach (V)“ → „nach dem Vollständigkeitsaxiom (V)“,
„Nach (V)“ → „Nach dem Vollständigkeitsaxiom (V)“, „Sonst liefert (V)“ → „Sonst liefert das Vollständigkeitsaxiom (V)“,
„(V) liefert“ → „Das Vollständigkeitsaxiom (V) liefert“.

### 5. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-archimedisch-rational · hints
**Befund:** Die Karte verlangt drei Dinge (Axiom für \(\mathbb Q\), Folgerung \(nx>y\), nichtarchimedischer
Körper \(\mathbb Q(\xi)\)). Der einzige Hinweis betrifft nur den ersten Teil.
**Korrektur:** `hints`:
```json
["Bei \\(p/q\\) mit \\(q\\ge1\\) unterteile nach dem Vorzeichen des Zählers.", "Für \\(nx>y\\) wende das Axiom auf \\(y/x\\) an und multipliziere mit \\(x>0\\).", "Bestimme in \\(\\mathbb Q(\\xi)\\) das Vorzeichen von \\(\\xi-n\\) über den führenden Koeffizienten."]
```

### 6. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-dichtheit-rational · hints
**Befund:** Der Hinweis enthält den ganzen Beweisweg („Streck das Intervall … Wähle danach die kleinste ganze Zahl
strikt oberhalb von \(nx\).“). Zusammen mit der Frage („Nutze das kleinste ganze Element oberhalb einer geeigneten
Schranke“) bleibt nichts mehr selbst zu finden. „Streck“ ist umgangssprachlich verkürzt (Imperativ: „Strecke“).
**Korrektur:** `hints`:
```json
["Strecke das Intervall \\((x,y)\\) mit einem Faktor \\(n\\in\\mathbb N\\), sodass seine Länge größer als \\(1\\) wird. Warum liegt dann eine ganze Zahl zwischen \\(nx\\) und \\(ny\\)?", "Sei \\(m\\) die kleinste ganze Zahl mit \\(m>nx\\). Was weißt du dann über \\(m-1\\)?"]
```

### 7. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-abzaehlbarkeit-q · hints, solution[1]
**Befund:** Der einzige Hinweis nennt gleich alle Werkzeuge (gekürzte Brüche, Ziffernverschränkung,
Schröder–Bernstein). Die Ziffernverschränkung wird in der Lösung nur in Worten beschrieben. Das Skriptum hat dazu ein
Beispiel („Für \(13/24\) … Der Code ist \(1234\)“, [#satz-1.7] Lernbeispiel). Ohne Beispiel ist „paarweise vom Einer
her verschränkt“ schwer nachzuvollziehen.
**Korrektur:** `hints`:
```json
["Für \\(\\mathbb Z\\) genügt eine Aufzählung. Für \\(\\mathbb Q\\) reicht eine Injektion \\(\\mathbb Q\\to\\mathbb Z\\), denn die Inklusion \\(\\mathbb Z\\subseteq\\mathbb Q\\) liefert die andere Richtung.", "Schreibe \\(m/n\\) gekürzt mit \\(n\\in\\mathbb N\\) und baue aus den Ziffern von \\(|m|\\) und \\(n\\) eine einzige ganze Zahl. Welcher Satz macht aus zwei Injektionen eine Bijektion?"]
```
An `solution[1]` anhängen:
```json
" Beispiel: Für \\(13/24\\) bilden die Zehnerziffern das Paar \\(12\\) und die Einerziffern das Paar \\(34\\). Der Code ist \\(1234\\), und \\(-13/24\\) erhält \\(-1234\\). Hat eine Zahl weniger Stellen, füllt man sie mit führenden Nullen auf."
```

### 8. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-kontinuum-kardinalitaeten · question, solution[1]
**Befund:** „mit den Zuordnungen der Mitschrift“ setzt das Skriptum voraus. Die Frage nennt weder die Behauptung
als Formel noch, was „Bitfolgen“ hier sind. In solution[1] ist „notiere die Folgen der Halbierungen mit \(0\) links
und \(1\) rechts“ unklar formuliert.
**Korrektur:** `question`:
```json
"Begründe \\(|\\mathbb R|=|[0,1]|=|\\{0,1\\}^{\\mathbb N}|=|\\mathcal P(\\mathbb N)|\\), wobei \\(\\{0,1\\}^{\\mathbb N}\\) die Menge der unendlichen Bitfolgen ist. Welche Injektionen zwischen \\(\\mathbb R\\) und \\([0,1]\\) sowie zwischen \\([0,1]\\) und den Bitfolgen brauchst du, und welcher Satz macht daraus Bijektionen?"
```
`solution[1]`:
```json
"Für \\(x\\in[0,1]\\) halbiere fortgesetzt und setze \\(a_j=0\\), wenn \\(x\\) im \\(j\\)-ten Schritt in der linken Hälfte liegt, sonst \\(a_j=1\\). Liegt \\(x\\) genau auf dem Mittelpunkt, wähle rechts. Die Intervalle haben die Länge \\(2^{-n}\\), deshalb beschreibt dieselbe Bitfolge höchstens einen Punkt. Das gibt die Injektion \\([0,1]\\to\\{0,1\\}^{\\mathbb N}\\)."
```

### 9. [Verbesserung] mehrere Dateien · Verweise auf „die VO“ statt Inhalt · question, checks, solution
**Befund:** Einige Texte verweisen auf die VO, wo der Inhalt in einem Satz genannt werden kann:
vo-1-1-ganzzahlige-extrema checks[0] („in die positiven natürlichen Zahlen der VO“),
vo-2-1-polynomiell-geometrische-nullfolge question („mit dem binomischen Abschätzen der VO“, auch sprachlich
schief), vo-2-8-rekursion-cauchy question („mit der Cauchy-Abschätzung der VO“), vo-2-7-bw-komplex question
(„mit der Quadratschachtelung der VO“), vo-1-4-cardano-ansatz solution[3] („nach der Mitschrift“).
**Korrektur:**
- vo-1-1-ganzzahlige-extrema `checks[0]`: `"Die Verschiebung um eine ganze Zahl unterhalb aller Elemente liefert eine Teilmenge von \\(\\mathbb N=\\{1,2,\\ldots\\}\\)."`
- vo-2-1-polynomiell-geometrische-nullfolge `question`: `"Beweise für \\(k\\in\\mathbb N_0\\) und \\(|q|<1\\), dass \\(n^kq^n\\to0\\). Verwende dazu den binomischen Lehrsatz."`
- vo-2-8-rekursion-cauchy `question`: `"Zeige mit dem Cauchy-Kriterium, dass \\(a_0=0,\\ a_{n+1}=1/(1+a_n)\\) konvergiert, und bestimme den Grenzwert. Schätze dazu \\(|a_{n+k}-a_n|\\) unabhängig von \\(k\\) ab."`
- vo-2-7-bw-komplex `question`: `"Zeige, dass jede beschränkte komplexe Folge einen Häufungspunkt besitzt. Teile dazu ein Quadrat, das alle Glieder enthält, fortgesetzt in vier abgeschlossene Teilquadrate."`
- vo-1-4-cardano-ansatz `solution[3]`: „nach der Mitschrift“ streichen und den Satz mit „(casus irreducibilis)“ beenden.

### 10. [Verbesserung] analysis-1-1-vo-b.json · vo-1-4-quadratwurzel-komplex · solution[3]
**Befund:** „Die vollständig reelle quadratische Ergänzung lässt sich damit auch bei negativer Diskriminante in
\(\mathbb C\) fortsetzen.“ ist unverständlich („vollständig reelle“, „fortsetzen“). Gemeint ist der Schluss des
Skriptums ([#komplexe-zahlen]): „Entsprechend erhält man aus der quadratischen Ergänzung die beiden komplexen
Lösungen mit Vielfachheit.“
**Korrektur:**
```json
"Damit lässt sich die Lösungsformel für \\(z^2+pz+q=0\\) auch bei \\(p^2/4-q<0\\) anwenden: Man zieht eine komplexe Quadratwurzel aus \\(p^2/4-q\\) und erhält zwei komplexe Lösungen, mit Vielfachheit gezählt."
```

### 11. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-polynomdivision · solution[0]
**Befund:** „Nach Induktion über den Grad ergibt sich eine Zerlegung für \(p_1\) und damit durch Addition des
subtrahierten Vielfachen für \(p\).“ Der Schlussschritt steht nur in Worten. Das Skriptum gibt die Formel
\(p=\bigl(\tilde d+\frac{a_n}{b_m}x^{n-m}\bigr)q+r\).
**Korrektur:** Den letzten Satz von `solution[0]` ersetzen durch:
```json
"Nach Induktionsannahme ist \\(p_1=\\tilde dq+r\\) mit \\(r=0\\) oder \\(\\deg r<m\\). Dann ist \\(p=\\bigl(\\tilde d+(a_n/b_m)x^{n-m}\\bigr)q+r\\) die gesuchte Zerlegung."
```

### 12. [Verbesserung] analysis-1-2-vo-a.json · vo-2-1-konvergenz-umgebungen · solution[1], checks[2]
**Befund:** „Für die in \(U\) enthaltene Kugel liegt dann jedes so späte Glied in der Kugel“ ist unklar
(„so späte“). Was „fast alle“ heißt, wird nicht gesagt. Der Prüfpunkt checks[2] mischt zwei unabhängige
Punkte (offene Menge und Quantorenreihenfolge).
**Korrektur:** `solution[1]`:
```json
"\\(a_n\\to a\\) bedeutet: Zu jedem \\(\\varepsilon>0\\) gibt es \\(N\\) mit \\(|a_n-a|<\\varepsilon\\) für alle \\(n\\ge N\\). Ist \\(U\\) eine Umgebung von \\(a\\), enthält \\(U\\) eine Kugel \\(B_\\varepsilon(a)\\). Zu diesem \\(\\varepsilon\\) liegen alle \\(a_n\\) mit \\(n\\ge N\\) in \\(B_\\varepsilon(a)\\subseteq U\\). Außerhalb von \\(U\\) liegen also höchstens die endlich vielen Glieder vor \\(N\\). Das ist mit „fast alle“ gemeint."
```
`checks` (dritten Prüfpunkt durch zwei ersetzen):
```json
["Die Kugel enthält alle Punkte mit strikt kleinerem Abstand.", "Beide Richtungen der Äquivalenz werden begründet.", "Eine offene Menge ist Umgebung jedes ihrer Punkte.", "Die Konvergenzbedingung hat die Quantorenreihenfolge \\(\\forall\\varepsilon>0\\,\\exists N\\,\\forall n\\ge N\\)."]
```

### 13. [Verbesserung] analysis-1-2-vo-a.json · vo-2-1-grenzwerte-wurzeln · solution[1]
**Befund:** „Für \(0<a<1\) verwende den Kehrwert der Wurzel von \(1/a\)“ ist knapp und grammatisch holprig.
Welche Regel den Schluss trägt, bleibt offen.
**Korrektur:** Letzten Satz von `solution[1]` ersetzen durch:
```json
"Für \\(0<a<1\\) ist \\(1/a>1\\), also \\((1/a)^{1/n}\\to1\\), und die Kehrwertregel liefert \\(a^{1/n}=1/(1/a)^{1/n}\\to1\\). Für \\(a=1\\) ist die Folge konstant \\(1\\)."
```

### 14. [Verbesserung] analysis-1-2-vo-a.json · vo-2-1-polynomiell-geometrische-nullfolge · solution[1]
**Befund:** Zwischen „\((1+x)^n\ge\binom n{k+1}x^{k+1}\)“, „jeder der Faktoren … mindestens \(n/2\)“ und der
Endschranke \((k+1)!2^{k+1}/(nx^{k+1})\) fehlt die Rechnung (Skriptum [#konvergenz-umgebungen-und-offene-mengen],
Beweis 5). Für einen Beweis ist das zu knapp. Die Kette ist lang und gehört als abgesetzte Formel in einen
eigenen Absatz.
**Korrektur:** `solution[1]` ersetzen durch drei Absätze:
```json
"Für \\(n\\ge\\max(k+1,2k)\\) folgt",
"\\[\\begin{aligned}n^k|q|^n&\\le\\frac{n^k}{\\binom n{k+1}x^{k+1}}=\\frac{(k+1)!\\,n^k}{n(n-1)\\cdots(n-k)\\,x^{k+1}}\\\\&\\le\\frac{(k+1)!\\,n^k}{(n/2)^{k+1}x^{k+1}}=\\frac{2^{k+1}(k+1)!}{x^{k+1}}\\cdot\\frac1n.\\end{aligned}\\]",
"Die rechte Seite geht für festes \\(k\\) gegen null. Der Spezialfall \\(k=0\\) erfasst zugleich \\(q^n\\to0\\)."
```

### 15. [Verbesserung] analysis-1-2-vo-a.json · vo-2-1-grenzwertrechenregeln · question
**Befund:** „Wo benötigt man eine von Null getrennte Schranke?“ ist unklar. Gemeint ist die untere Schranke
\(|b_n|>|b|/2>0\) beim Kehrwert (Skriptum [#satz-2.1]).
**Korrektur:**
```json
"Formuliere und beweise die Grenzwertregeln für Summe, Produkt und Quotient. Warum braucht man beim Quotienten eine positive untere Schranke für \\(|b_n|\\), und woher kommt sie?"
```

### 16. [Verbesserung] analysis-1-2-vo-a.json · vo-2-2-monotone-konvergenz-beweis · solution[0]
**Befund:** „Zu \(\varepsilon>0\) gibt es \(N\) mit \(a_N>s-\varepsilon\).“ Der Grund steht nur im Hinweis, nicht
in der Lösung. Wer die Lösung direkt öffnet, sieht den Kernschritt nicht begründet.
**Korrektur:** Den Satz ersetzen durch:
```json
"Zu \\(\\varepsilon>0\\) ist \\(s-\\varepsilon\\) keine obere Schranke der Glieder, also gibt es \\(N\\) mit \\(a_N>s-\\varepsilon\\)."
```

### 17. [Verbesserung] analysis-1-2-vo-a.json · vo-2-2-gebrochene-rekursion · solution
**Befund:** Der Monotonieschritt benutzt \(a_{n+1}=1-1/(a_n+2)\), das nur im Hinweis steht. Der Schluss von
\(1/(a_n+2)\ge1/(a_{n-1}+2)\) auf \(a_{n+1}\le a_n\) wird nicht hingeschrieben. Beim Grenzübergang fehlt, dass links
\(a_{n+1}\to a\) gilt und rechts der Nenner \(a+2\ne0\) ist. Die zweite Lösung der quadratischen Gleichung wird nicht
genannt.
**Korrektur:**
```json
["Induktiv gilt \\(a_n>0\\), denn aus \\(a_n>0\\) folgen positiver Zähler und Nenner. Für die Monotonie schreibe \\(a_{n+1}=1-1/(a_n+2)\\). Es ist \\(a_1=2/3<a_0\\). Gilt \\(a_n\\le a_{n-1}\\), so folgt \\(1/(a_n+2)\\ge1/(a_{n-1}+2)\\) und damit \\(a_{n+1}=1-1/(a_n+2)\\le1-1/(a_{n-1}+2)=a_n\\).", "Die Folge fällt und ist durch \\(0\\) nach unten beschränkt. Nach dem Satz über monotone Konvergenz hat sie einen Grenzwert \\(a\\ge0\\). In \\(a_{n+1}=(a_n+1)/(a_n+2)\\) geht die linke Seite gegen \\(a\\), die rechte nach der Quotientenregel wegen \\(a+2\\ne0\\) gegen \\((a+1)/(a+2)\\). Also ist \\(a^2+a-1=0\\) mit den Lösungen \\((-1\\pm\\sqrt5)/2\\). Nur \\((\\sqrt5-1)/2\\) ist nichtnegativ."]
```

### 18. [Verbesserung] analysis-1-2-vo-a.json · vo-2-3-wallis-produkt-konvergenz · solution[0]
**Befund:** „Für \(p_n/\sqrt n\) ist das Quadrat des Quotienten Vorgänger durch Nachfolger
\((4n^2+4n+1)/(4n^2+4n)>1\).“ Der Satz ist grammatisch verdreht. Woher die Brüche kommen, ist nicht zu sehen
(Skriptum [#wallis-produkt-und-asymptotische-gleichheit] rechnet es aus).
**Korrektur:**
```json
"Es gilt \\(p_{n+1}/p_n=(2n+2)/(2n+1)\\). Für die erste Folge ist das Quadrat von Vorgänger durch Nachfolger \\(\\bigl(\\frac{2n+1}{2n+2}\\bigr)^2\\frac{n+1}n=\\frac{4n^2+4n+1}{4n^2+4n}>1\\). Also fällt \\(p_n/\\sqrt n\\). Für die zweite Folge ist das Quadrat von Nachfolger durch Vorgänger \\(\\bigl(\\frac{2n+2}{2n+1}\\bigr)^2\\frac{n+1}{n+2}=\\frac{4(n+1)^3}{(2n+1)^2(n+2)}>1\\), denn Zähler minus Nenner ist \\(3n+2\\). Also wächst \\(p_n/\\sqrt{n+1}\\)."
```

### 19. [Verbesserung] analysis-1-2-vo-a.json · vo-2-4-babylonisch-konvergenz · solution[0]
**Befund:** Die Teilfrage „Ab welchem Index fällt die Folge?“ wird nur indirekt beantwortet („Der erste Schritt
\(1\to3/2\) ist aufsteigend“). Eine ausdrückliche Antwort fehlt.
**Korrektur:**
```json
"Induktiv sind alle \\(a_n\\) positiv. Es gilt \\(a_{n+1}^2-2=\\frac14(a_n-2/a_n)^2\\ge0\\), also \\(a_n\\ge\\sqrt2\\) für \\(n\\ge1\\). Damit ist \\(a_{n+1}-a_n=(2-a_n^2)/(2a_n)\\le0\\) für \\(n\\ge1\\). Die Folge fällt also ab dem Index \\(1\\): \\(a_1\\ge a_2\\ge\\cdots\\). Nur der erste Schritt \\(a_0=1\\to a_1=3/2\\) steigt, weil \\(a_0<\\sqrt2\\)."
```

### 20. [Verbesserung] analysis-1-2-vo-a.json · vo-2-4-babylonisch-fehler · solution[0]
**Befund:** (mathe-kap2 Nr. 4 betrifft nur Absatz 2.) In Absatz 1 fehlt, wie aus \(f_n\le2^{-g_n}\) die Rekursion
\(g_{n+1}=2g_n+3\) folgt. „durch Verschieben um \(3\)“ ist unverständlich, und die Formel für \(g_n\) selbst wird
nicht angegeben.
**Korrektur:**
```json
"Für \\(n\\ge1\\) gilt \\(a_n^2\\ge2\\), also \\(f_{n+1}=f_n^2/(4a_n^2)\\le f_n^2/8\\), und \\(f_1=1/4=2^{-2}\\). Aus \\(f_n\\le2^{-g_n}\\) folgt \\(f_{n+1}\\le2^{-2g_n}/2^3=2^{-(2g_n+3)}\\). Man setzt also \\(g_1=2\\) und \\(g_{n+1}=2g_n+3\\). Für \\(h_n=g_n+3\\) gilt \\(h_{n+1}=2h_n\\) und \\(h_1=5\\), also \\(g_n=5\\cdot2^{n-1}-3\\)."
```

### 21. [Verbesserung] analysis-1-2-vo-b.json · vo-2-5-einzwick-satz · solution, checks
**Befund:** solution[0] wiederholt nur die Behauptung („Sind \(a_n\le b_n\le c_n\) … dann konvergiert auch
\(b_n\) gegen \(a\).“). Die Lösung soll den Beweis linear zeigen, die Ungleichungskette fehlt aber. checks[0]
(„Beide Schrankenfolgen haben denselben Grenzwert.“) ist eine Voraussetzung und nichts, was man an der eigenen
Antwort prüfen kann.
**Korrektur:** `solution`:
```json
["Sei \\(\\varepsilon>0\\). Wähle \\(N_1\\) mit \\(a_n>a-\\varepsilon\\) für \\(n\\ge N_1\\) und \\(N_2\\) mit \\(c_n<a+\\varepsilon\\) für \\(n\\ge N_2\\).", "Für \\(n\\ge\\max(N_1,N_2)\\) gilt \\(a-\\varepsilon<a_n\\le b_n\\le c_n<a+\\varepsilon\\), also \\(|b_n-a|<\\varepsilon\\). Damit gilt \\(b_n\\to a\\)."]
```
`checks`:
```json
["Zu \\(\\varepsilon\\) werden zwei Schwellen gewählt, und der Beweis arbeitet ab ihrem Maximum.", "Die Kette \\(a-\\varepsilon<a_n\\le b_n\\le c_n<a+\\varepsilon\\) wird hingeschrieben und liefert \\(|b_n-a|<\\varepsilon\\)."]
```

### 22. [Verbesserung] analysis-1-2-vo-b.json · vo-2-5-ein-haeufungspunkt-beschraenkt · solution[1]
**Befund:** „Ein anderer Punkt hat eine kleine von einer Grenzwertumgebung getrennte Kugel, die nur endlich viele
Folgenglieder enthält.“ ist sprachlich verknäult und nennt den Radius nicht (Skriptum: \(r=|a-b|/3\)).
**Korrektur:**
```json
"Umgekehrt: Konvergiert \\(a_n\\to a\\), liegen in jeder Kugel um \\(a\\) alle Glieder ab einem Index, also ist \\(a\\) ein Häufungspunkt. Für \\(b\\ne a\\) setze \\(r=|a-b|/3\\). Die Kugeln \\(B_r(a)\\) und \\(B_r(b)\\) sind disjunkt, und fast alle Glieder liegen in \\(B_r(a)\\). Also enthält \\(B_r(b)\\) nur endlich viele Glieder, und \\(b\\) ist kein Häufungspunkt."
```

### 23. [Verbesserung] analysis-1-2-vo-b.json · vo-2-7-abgeschlossen-komplement · question
**Befund:** „Folgenabgeschlossenheit“ wird nicht erklärt. Das Skriptum nennt es „abgeschlossen“ und definiert es
über Folgen ([#def-15]). Ohne Definition ist die Frage nicht eindeutig.
**Korrektur:**
```json
"Sei \\(X=\\mathbb R\\) oder \\(\\mathbb C\\). Eine Menge \\(A\\subseteq X\\) heißt abgeschlossen, wenn der Grenzwert jeder konvergenten Folge aus \\(A\\) wieder in \\(A\\) liegt. Beweise, dass \\(A\\) genau dann abgeschlossen ist, wenn \\(X\\setminus A\\) offen ist."
```

### 24. [Verbesserung] analysis-1-2-vo-b.json · vo-2-7-kompaktheit-aequivalenz · question, solution[1]
**Befund:** Die Frage nennt nicht, was „kompakt“ hier bedeutet. Wer Überdeckungskompaktheit kennt, liest eine
andere Aufgabe. Das Skriptum definiert es als abgeschlossen und beschränkt ([#def-16]). In solution[1] steht
„In \(B_r(z)\) wären nur Indizes \(n<r+|z|\) möglich.“ ohne Begründung.
**Korrektur:** `question`:
```json
"Hier heißt \\(K\\subseteq\\mathbb R\\) oder \\(K\\subseteq\\mathbb C\\) kompakt, wenn \\(K\\) abgeschlossen und beschränkt ist. Beweise, dass \\(K\\) genau dann kompakt ist, wenn jede Folge aus \\(K\\) einen Häufungspunkt in \\(K\\) besitzt."
```
In `solution[1]` den Satz „In \\(B_r(z)\\) wären nur Indizes \\(n<r+|z|\\) möglich.“ ersetzen durch:
```json
"Aus \\(a_n\\in B_r(z)\\) folgt \\(n\\le|a_n|\\le|a_n-z|+|z|<r+|z|\\). Jede Kugel enthält also nur endlich viele Glieder."
```

### 25. [Verbesserung] analysis-1-2-vo-c.json · vo-2-8-eulersche-zahl-konvergenz · solution[0], solution[1]
**Befund:** „Der binomische Lehrsatz gibt \(a_n\le\sum1/k!\)“ überspringt \(\binom nk n^{-k}\le1/k!\), das nur
im Hinweis angedeutet ist. In solution[1] fällt die Quotientenformel ohne Umformung vom Himmel. Bernoulli wird ohne
Angabe von \(x\) und Exponent angewandt, obwohl checks[1] genau das prüft („Bernoulli mit dem richtigen Exponenten“).
**Korrektur:**
```json
["Sei \\(a_n=(1+1/n)^n\\). Nach dem binomischen Lehrsatz ist \\(a_n=\\sum_{k=0}^n\\binom nk n^{-k}\\). Wegen \\(\\binom nk=\\frac{n(n-1)\\cdots(n-k+1)}{k!}\\le\\frac{n^k}{k!}\\) folgt \\(a_n\\le\\sum_{k=0}^n1/k!\\). Für \\(k\\ge2\\) gilt \\(k!\\ge2^{k-1}\\), also ist diese Summe höchstens \\(2+\\sum_{k=2}^n2^{-(k-1)}\\le3\\).", "Bringt man beide Glieder auf die Potenz \\(n+1\\), wird \\(\\frac{a_{n+1}}{a_n}=\\Bigl(\\frac{n(n+2)}{(n+1)^2}\\Bigr)^{n+1}\\frac{n+1}n=\\Bigl(1-\\frac1{(n+1)^2}\\Bigr)^{n+1}\\frac{n+1}n\\). Bernoulli mit \\(x=-1/(n+1)^2>-1\\) und Exponent \\(n+1\\) gibt die untere Schranke \\(\\bigl(1-\\frac1{n+1}\\bigr)\\frac{n+1}n=1\\). Also gilt \\(a_{n+1}\\ge a_n\\)."]
```

### 26. [Verbesserung] analysis-1-2-vo-c.json · vo-2-8-rekursion-cauchy · solution[2]
**Befund:** „Wiederholen ergibt \(|a_{n+k}-a_n|\le(4/9)^{n-1}/2\)“. Woher der Faktor \(1/2\) kommt, wird nicht
gesagt (Skriptum: \((4/9)^{n-1}|a_{k+1}-a_1|\le\frac12(4/9)^{n-1}\)).
**Korrektur:** Ersten Satz von `solution[2]` ersetzen durch:
```json
"Nach \\(n-1\\) Anwendungen gilt \\(|a_{n+k}-a_n|\\le(4/9)^{n-1}|a_{k+1}-a_1|\\le\\frac12(4/9)^{n-1}\\), denn \\(a_1=1\\) und \\(a_{k+1}\\in[1/2,1]\\)."
```

### 27. [Verbesserung] analysis-1-3-vo-a.json · vo-3-1-partialsummen-umklammerung · question, solution[1]
**Befund:** „Warum darf man \(1-1+1-1+\cdots\) durch Klammerung keinen Reihenwert zuweisen?“ ist grammatisch falsch
(„zuweisen“ verlangt ein Dativobjekt). „Die formalen Klammerungen wählen jeweils nur bestimmte Partialsummen aus.“
sagt nicht, welche. Genau das ist der Lernpunkt (Skriptum [#def-20]: \((1-1)+\cdots=0\), \(1+(-1+1)+\cdots=1\)).
**Korrektur:** `question`:
```json
"Definiere Reihenkonvergenz. Warum kann man dem Ausdruck \\(1-1+1-1+\\cdots\\) nicht durch Klammern einen Reihenwert zuweisen?"
```
`solution[1]`:
```json
"Für \\(1-1+1-1+\\cdots\\) ist \\(s_{2j}=1\\) und \\(s_{2j+1}=0\\). Zwei Teilfolgen mit verschiedenen Grenzwerten zeigen, dass \\((s_N)\\) divergiert. Die Klammerung \\((1-1)+(1-1)+\\cdots=0\\) betrachtet nur die Partialsummen \\(s_{2j+1}\\), die Klammerung \\(1+(-1+1)+\\cdots=1\\) nur die \\(s_{2j}\\). Klammern wählt also eine Teilfolge der Partialsummen aus und täuscht so verschiedene Werte vor."
```

### 28. [Verbesserung] analysis-1-3-vo-a.json · vo-3-2-p-reihe-blockbeweis · question
**Befund:** „Beweise die Schwelle mit Zweierblöcken.“ „Zweierblöcke“ liest man als Blöcke aus je zwei Gliedern.
Gemeint sind Blöcke zwischen aufeinanderfolgenden Zweierpotenzen.
**Korrektur:**
```json
"Für welche \\(s\\in\\mathbb R\\) konvergiert \\(\\sum_{k=1}^\\infty k^{-s}\\)? Beweise die Antwort, indem du die Glieder in Blöcke zwischen aufeinanderfolgenden Zweierpotenzen zusammenfasst."
```

### 29. [Verbesserung] analysis-1-3-vo-a.json · vo-3-3-geometrische-reihe · solution[1]
**Befund:** „Bei \(|q|\ge1\) streben die Glieder nicht gegen Null“ steht ohne Grund. checks[1] verlangt aber
ausdrücklich, dass auch negative und komplexe \(q\) berücksichtigt werden.
**Korrektur:** Den Satz ersetzen durch:
```json
"Bei \\(|q|\\ge1\\) ist \\(|q^n|=|q|^n\\ge1\\) für jedes \\(n\\), auch für negative und komplexe \\(q\\). Die Glieder bilden also keine Nullfolge, und die Reihe divergiert."
```

### 30. [Verbesserung] analysis-1-3-vo-a.json · vo-3-4-quotientenkriterium · question
**Befund:** Der Eintrag ist ein Beweis (`proof`), und die Lösung führt den Beweis. Die Frage verlangt aber nur
„Formuliere“. Die Selbsteinstufung über die Prüfpunkte („Der geometrische Vergleich wird über das Produkt
begründet“) passt dann nicht zur Frage. (Die fehlende Begründung in der Lösung steht in mathe-kap3 Nr. 2.)
**Korrektur:**
```json
"Formuliere und beweise das Quotientenkriterium für Reihen mit positiven Gliedern \\(a_n>0\\). Warum verwendet man für die Konvergenz den Limes superior und für die Divergenz den Limes inferior der Quotienten \\(a_{n+1}/a_n\\)?"
```

### 31. [Verbesserung] analysis-1-3-vo-a.json · vo-3-4-wurzelkriterium · question, hints
**Befund:** „Beweise das Wurzelkriterium“ nennt die Aussage nicht. Ohne Skriptum ist unklar, was zu beweisen ist.
Der Hinweis führt dann erst \(q=\limsup a_n^{1/n}\) ein.
**Korrektur:** `question`:
```json
"Sei \\(a_n\\ge0\\) und \\(q=\\limsup a_n^{1/n}\\). Beweise: Bei \\(q<1\\) konvergiert \\(\\sum a_n\\), bei \\(q>1\\) divergiert die Reihe. Gib außerdem ein Beispiel mit positiven Gliedern an, bei dem das Wurzelkriterium entscheidet und das Quotientenkriterium offen bleibt."
```
`hints`:
```json
["Wähle bei \\(q<1\\) eine feste Zahl \\(Q\\) zwischen \\(q\\) und \\(1\\). Bei \\(q>1\\) reichen unendlich viele große Wurzeln."]
```

### 32. [Verbesserung] analysis-1-3-vo-a.json · vo-3-4-quotient-wurzel-grenzwert · solution[0]
**Befund:** „Die \(n\)-ten Wurzeln der beiden Schranken gehen gegen \(L,U\).“ steht ohne Begründung. Der Schritt
braucht \(c^{1/n}\to1\) für \(c>0\) aus § 2.1, und daran scheitern Lernende typischerweise.
**Korrektur:** Den Satz ersetzen durch:
```json
"Die \\(n\\)-ten Wurzeln der Schranken sind \\((a_NL^{-N})^{1/n}L\\) und \\((a_NU^{-N})^{1/n}U\\). Wegen \\(c^{1/n}\\to1\\) für \\(c>0\\) gehen sie gegen \\(L\\) und \\(U\\)."
```

### 33. [Verbesserung] analysis-1-3-vo-a.json · vo-3-5-absolut-konvergent-cauchy · question
**Befund:** „beweise die Folgerung auf gewöhnliche Konvergenz ohne Umordnung“: falsche Präposition, und „ohne
Umordnung“ ist an dieser Stelle unverständlich (Umordnung kommt erst in § 3.9).
**Korrektur:**
```json
"Definiere absolute Konvergenz einer Reihe und beweise, dass jede absolut konvergente Reihe konvergiert."
```

### 34. [Verbesserung] analysis-1-3-vo-b.json · vo-3-6-mertens-hilfslemma · solution[2]
**Befund:** (mathe-kap3 Nr. 9 betrifft nur den Prüfpunkt.) „Der erste Term geht durch den Nullfall gegen Null“:
Worauf der Fall \(B=0\) angewandt wird, steht nicht da. Der Grund für den zweiten Term („durch Konvergenz der
Reihe“) ist ungenau. Es ist der Rest \(\sum_{k>n}|a_k|\to0\).
**Korrektur:**
```json
"Für beliebiges \\(B\\) gilt \\(\\sum_{k=0}^n a_kB_{n-k}-AB=\\sum_{k=0}^n a_k(B_{n-k}-B)-B\\sum_{k>n}a_k\\). Der erste Term geht gegen null nach dem Fall \\(B=0\\), angewandt auf die Nullfolge \\(B_j-B\\). Der zweite geht gegen null, weil der Rest \\(\\sum_{k>n}|a_k|\\) der konvergenten Betragsreihe gegen null geht."
```

### 35. [Verbesserung] analysis-1-3-vo-b.json · vo-3-8-cesaro-konvergenz · solution[0]
**Befund:** Die Abschätzung steht nur in Worten („Die festen ersten \(m\) Abweichungen liefern … Der Rest trägt
höchstens \(\varepsilon/2\) bei.“). Für einen Beweis fehlt die Ungleichung, die beides zusammenführt (Skriptum
[#bem-8]).
**Korrektur:**
```json
"Das \\(N\\)-te Cesàro-Mittel ist \\(M_N=\\frac1{N+1}\\sum_{n=0}^N C_n\\). Sei \\(C_n\\to C\\) und \\(\\varepsilon>0\\). Wähle \\(m\\) mit \\(|C_n-C|<\\varepsilon/2\\) für \\(n\\ge m\\). Für \\(N\\ge m\\) gilt \\(|M_N-C|\\le\\frac1{N+1}\\sum_{n=0}^{m-1}|C_n-C|+\\frac{N+1-m}{N+1}\\cdot\\frac\\varepsilon2\\). Die erste Summe hat eine feste Anzahl von Gliedern, ihr Beitrag geht also gegen null. Der zweite Term ist höchstens \\(\\varepsilon/2\\). Ab einem \\(N\\) ist daher \\(|M_N-C|<\\varepsilon\\)."
```

### 36. [Verbesserung] analysis-1-3-vo-b.json · vo-3-8-cesaro-partialsummen · hints
**Befund:** „Beim Beispiel mittlere die Werte \(1,0,1,0,\ldots\).“ „mittlere“ ist kein Imperativ von „mitteln“
(richtig wäre „mittle“), hier liest man es als Adjektiv.
**Korrektur:**
```json
["Zähle die Partialsummen \\(C_0,\\ldots,C_N\\), die \\(c_k\\) enthalten. Beim Beispiel bilde den Mittelwert der Partialsummen \\(1,0,1,0,\\ldots\\)."]
```

### 37. [Verbesserung] analysis-1-3-vo-b.json · vo-3-9-umordnung-absolut · solution[1]
**Befund:** „Also ist \(|\ldots|<\varepsilon/2\).“ Der Schritt über \(\sum_{j>N}|a_j|\) fehlt. Ebenso fehlt der
Schluss, dass die umgeordnete Reihe gegen \(A\) konvergiert.
**Korrektur:**
```json
"Also gilt \\(\\bigl|\\sum_{j=0}^n a_j-\\sum_{r=0}^k a_{\\sigma(r)}\\bigr|\\le\\sum_{j>N}|a_j|<\\varepsilon/2\\). Für festes \\(k\\ge K\\) lässt man \\(n\\to\\infty\\) und erhält \\(\\bigl|A-\\sum_{r=0}^k a_{\\sigma(r)}\\bigr|\\le\\varepsilon/2<\\varepsilon\\) für alle \\(k\\ge K\\). Also konvergiert die umgeordnete Reihe gegen \\(A\\). Dieselbe Rechnung mit \\(|a_j|\\) statt \\(a_j\\) zeigt, dass auch \\(\\sum|a_{\\sigma(r)}|\\) konvergiert."
```

### 38. [Verbesserung] analysis-1-3-vo-b.json · vo-3-9-riemann-umordnung · solution[0], solution[2]
**Befund:** „Für die aufsummierten positiven und negativen Terme \(P_j,N_j\)“ definiert \(P_j,N_j\) nicht genau.
Dass \(P_j-N_j=\sum|a_k|\) ist, also die Divergenz der Betragsreihe, bleibt ungesagt. „Füge bei Bedarf pro Block einen
Nullterm ein.“ ist ohne Erklärung rätselhaft: Gemeint sind Glieder mit \(a_n=0\), die sonst in der Permutation fehlen.
**Korrektur:** `solution[0]`:
```json
"Bedingte Konvergenz bedeutet, dass \\(\\sum a_n\\) konvergiert, \\(\\sum|a_n|\\) aber divergiert. Sei \\(P_j\\) die Summe der positiven und \\(N_j\\) die Summe der negativen Glieder unter \\(a_0,\\ldots,a_j\\). Dann konvergiert \\(P_j+N_j=\\sum_{k\\le j}a_k\\), während \\(P_j-N_j=\\sum_{k\\le j}|a_k|\\to+\\infty\\). Addieren und Subtrahieren liefert \\(P_j\\to+\\infty\\) und \\(N_j\\to-\\infty\\). Außerdem gilt \\(a_n\\to0\\)."
```
In `solution[2]` „Füge bei Bedarf pro Block einen Nullterm ein.“ ersetzen durch:
```json
"Glieder mit \\(a_n=0\\) gehören zu keiner der beiden Sorten. Damit auch sie alle vorkommen, setzt man nach jedem Block den nächsten unbenutzten solchen Index ein. Das ändert keine Partialsumme."
```

### 39. [Verbesserung] analysis-1-3-vo-c.json · vo-3-12-doppelreihe-weierstrass · solution[2]
**Befund:** „das Quadrat der Seitenlänge bis \(\lfloor N/2\rfloor\) enthält und in dem bis \(N\) liegt“ ist
schwer lesbar. Wie das Einzwicken genau läuft, bleibt offen.
**Korrektur:** Den letzten Satz ersetzen durch:
```json
"Das Indexdreieck \\(k+\\ell\\le N\\) enthält das Quadrat \\(0\\le k,\\ell\\le\\lfloor N/2\\rfloor\\) und liegt im Quadrat \\(0\\le k,\\ell\\le N\\). Bei nichtnegativen Gliedern liegt die Dreieckssumme daher zwischen \\(S_{\\lfloor N/2\\rfloor}\\) und \\(S_N\\). Nach dem Einzwicksatz hat die Diagonalsumme denselben Grenzwert \\(S\\)."
```

### 40. [Verbesserung] analysis-1-3-vo-c.json · vo-3-12-umentwicklung · solution[0]
**Befund:** (mathe-kap3 Nr. 18 betrifft nur den Prüfpunkt.) „und konvergiert bei der angenommenen Schranke“
lässt offen, warum. Die binomische Entwicklung von \(z^n\) steht nur im Hinweis.
**Korrektur:**
```json
"Nach dem binomischen Lehrsatz ist \\(z^n=((z-z_0)+z_0)^n=\\sum_{k=0}^n\\binom nk(z-z_0)^kz_0^{n-k}\\). Das ergibt die Terme \\(a_n\\binom nk(z-z_0)^kz_0^{n-k}\\) für \\(0\\le k\\le n\\). Ihre absolute Doppelsumme ist \\(\\sum_{n\\ge0}|a_n|(|z-z_0|+|z_0|)^n\\). Sie konvergiert, weil \\(|z-z_0|+|z_0|<R\\) ist und die Potenzreihe im Inneren des Konvergenzkreises absolut konvergiert."
```

### 41. [Verbesserung] analysis-1-3-vo-c.json · vo-3-12-identitaet-innerer-punkt · solution[0], solution[1]
**Befund:** Das Wort „Nullscheibe“ wird benutzt, aber nicht eingeführt. „hat dort eine Folge verschiedener
benachbarter Nullstellen“ ist unklar. Gemeint ist eine Folge von Nullstellen \(\ne w_{j+1}\), die gegen \(w_{j+1}\)
konvergiert. Genau diese Voraussetzung braucht der lokale Schritt.
**Korrektur:** Letzten Satz von `solution[0]` ersetzen durch:
```json
"Somit verschwindet \\(A\\) auf der ganzen Scheibe \\(|z-z_0|<R-|z_0|\\). Eine solche Scheibe, auf der \\(A\\) identisch null ist, heißt im Folgenden Nullscheibe."
```
In `solution[1]` den Satz „Der Punkt liegt im Inneren der bisherigen Nullscheibe und hat dort eine Folge verschiedener benachbarter Nullstellen.“ ersetzen durch:
```json
"Der Punkt \\(w_{j+1}\\) liegt im Inneren der Nullscheibe um \\(w_j\\). Also ist er Grenzwert einer Folge von Nullstellen, die von \\(w_{j+1}\\) verschieden sind."
```

### 42. [Hinweis] alle acht Dateien · Schreibung „gegen Null“
**Befund:** Die Texte schreiben 13-mal „gegen Null“, je zweimal „gleich Null“ und „identisch Null“, aber einmal
„gegen null“. Das Skriptum schreibt durchgehend klein („gegen null“, „das Nullpolynom“). Nach Duden ist die Zahl
klein zu schreiben („gegen null gehen“), groß nur das Substantiv („eine Null“).
**Korrektur:** Einheitlich „gegen null“, „gleich null“, „identisch null“. „Nullfolge“ und „die Null“ bleiben.

### 43. [Hinweis] analysis-1-1-vo-a.json · vo-1-1-archimedisch-rational, vo-1-3-abzaehlbarkeit-q · type
**Befund:** Beide sind Karten (`card`), verlangen aber Herleitungen über mehrere Schritte („leite … her“, „Warum ist
dieser Körper nicht archimedisch?“, Konstruktion einer Injektion \(\mathbb Q\to\mathbb Z\)). Als `proof` würde der
Vergleich mit Prüfpunkten besser passen. Das ist Geschmackssache, die Karten funktionieren auch so.
**Korrektur:** optional `"type": "proof"`.
