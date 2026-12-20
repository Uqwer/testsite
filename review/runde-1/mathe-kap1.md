# Mathematische Korrektheit · Kapitel 1 · Runde 1

Geprüft: `docs/learn/content/analysis-1-1-vo-a.json` (20 Einträge) und `analysis-1-1-vo-b.json` (13 Einträge), zusammen 33 Einträge, jedes Feld (question, hints, solution, checks, source). Skriptum §§ 1.1–1.6 (`review/skriptum/kapitel-1.md`, Anker `#satz-1.1` … `#satz-1.9`, `#def-1` … `#def-9`, `#bem-1` … `#bem-4`). Alle Rechnungen nachgerechnet (Cardano-Reduktion, Partialbruchkoeffizienten, Pascal-Identität, Ternärrest \(\sum_{j>n}2\cdot3^{-j}=3^{-n}\), Injektion \(g:\mathbb R\to[0,1]\), komplexe Quadratwurzel, Ziffernverschränkung). `node tools/check-learn-content.mjs`: keine Fehler.
Ergebnis: 2 Fehler, 17 Verbesserungen, 3 Hinweise

Kein Eintrag enthält eine mathematisch falsche Aussage. Die Befunde betreffen Beweislücken, unvollständige Antworten auf Teilfragen, Prüfpunkte ohne Gegenstück in der Lösung, eine Abweichung von der Notation des Skriptums und zwei Inhalte des Skriptums ohne passende Frage.

## Befunde

### 1. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-zahlbereiche-rechenregeln · solution[1]
**Befund:** Die Lösung sagt „Für natürliche \(m,n\) gilt \(n>m\) genau dann, wenn \(n=m+k\) für ein \(k\in\mathbb N\), und dann ist \(n-m=k\). Wenn \(m=n+k\), ist \(n-m=-k\).“ Das Skriptum [#natürliche-ganze-und-rationale-zahlen] definiert die Subtraktion für \(m,n\in\mathbb N_0\) mit \(k,\ell\in\mathbb N_0\). Mit \(\mathbb N=\{1,2,\dots\}\) fehlen in der Lösung die Fälle \(n=m\) und \(m=0\) oder \(n=0\). Das zweite \(k\) hat keinen Quantor.
**Korrektur:** solution[1] ersetzen durch
```json
"\\(\\mathbb Z\\) erhält zusätzlich zu \\(\\mathbb N_0\\) die Zahlen \\(-n\\) für \\(n\\in\\mathbb N\\). Für \\(m,n\\in\\mathbb N_0\\) ist \\(n-m=k\\), falls \\(n=m+k\\) mit \\(k\\in\\mathbb N_0\\), und \\(n-m=-\\ell\\), falls \\(n+\\ell=m\\) mit \\(\\ell\\in\\mathbb N_0\\). Insbesondere gilt \\(n>m\\) genau dann, wenn \\(n=m+k\\) für ein \\(k\\in\\mathbb N\\)."
```

### 2. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-wohlordnung-induktion · solution[0], checks[0]
**Befund:** In der Lösung steht: „Wäre \(n+1\in A\), dürfte \(A\) kein Element darunter haben“. Dass hier die Induktionsannahme benutzt wird, bleibt unausgesprochen. Die Induktionsaussage \(P(n)\) ist nicht benannt (Skriptum [#satz-1.1]: „Induktionsbehauptung \(P(n):\{1,\dots,n\}\cap A=\emptyset\)“). Der Prüfpunkt spricht von „beide[n] Induktionsschritte[n]“. Gemeint sind Induktionsanfang und Induktionsschritt.
**Korrektur:** solution[0]:
```json
"Induktionsbehauptung \\(P(n)\\): \\(A\\cap\\{1,\\ldots,n\\}=\\emptyset\\). Wäre \\(1\\in A\\), so wäre \\(1\\) das kleinste Element von \\(A\\). Also gilt \\(P(1)\\). Gelte \\(P(n)\\). Wäre \\(n+1\\in A\\), so hätte \\(A\\) nach \\(P(n)\\) kein Element kleiner als \\(n+1\\), und \\(n+1\\) wäre das kleinste Element von \\(A\\)."
```
checks[0]:
```json
"Die Annahme, dass \\(A\\) kein kleinstes Element hat, wird im Induktionsanfang und im Induktionsschritt benutzt."
```

### 3. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-ganzzahlige-extrema · solution[0]
**Befund:** Die Lösung endet mit „jedes \(n\in A\) erfüllt \(n-m\ge b_0\)“. Der Schluss auf das Minimum fehlt. Im Skriptum [#satz-1.2] steht: „\(n\ge n_0+m\). Damit ist \(n_0+m=\min A\).“
**Korrektur:** an solution[0] anhängen:
```json
" Also gilt \\(n\\ge m+b_0\\) für alle \\(n\\in A\\), und wegen \\(m+b_0\\in A\\) ist \\(m+b_0=\\min A\\)."
```

### 4. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-betragsungleichungen · checks[0], solution[1]
**Befund:** Der Prüfpunkt nennt „die beiden Symmetrieeigenschaften“. Die Lösung enthält aber nur eine, nämlich \(|-x|=|x|\), dazu \(|x|\ge0\) und \(|x|=0\iff x=0\). Bei der umgekehrten Dreiecksungleichung fehlt die Herkunft von \(|x|\le|x-y|+|y|\) aus \(|x|=|(x-y)+y|\) (Skriptum [#def-3]). Ebenso fehlt die Verwendung von \(|y-x|=|x-y|\) beim Vertauschen.
**Korrektur:** checks[0]:
```json
"Die Fallunterscheidung sowie \\(|x|\\ge0\\), \\(|x|=0\\iff x=0\\) und \\(|-x|=|x|\\) stimmen."
```
Zweiter Satz von solution[1] (ab „Aus“):
```json
"Aus \\(|x|=|(x-y)+y|\\le|x-y|+|y|\\) und ebenso \\(|y|=|(y-x)+x|\\le|x-y|+|x|\\) (wegen \\(|y-x|=|x-y|\\)) folgen \\(|x|-|y|\\le|x-y|\\) und \\(|y|-|x|\\le|x-y|\\), also \\(||x|-|y||\\le|x-y|\\)."
```

### 5. [Verbesserung] analysis-1-1-vo-a.json · vo-1-2-positive-wurzel-schachtelungen · solution[1]
**Befund:** Die Frage lautet: „Warum betrachtet der Beweis … auch die Intervalle \([a_n^k,b_n^k]\)?“ Die Lösung beantwortet das nur indirekt. Sie sagt nicht, dass (V) nur den Punkt \(y\) liefert und \(y^k=x\) ohne Stetigkeit nicht direkt folgt. Die Schachtelung der \(J_n\) folgt aus der Monotonie, die Abschätzung braucht \(1\le a_n\le b_n\le x\). Beides steht im Skriptum [#satz-1.3] („Wegen der Monotonie sind auch die \(J_n\) ineinander geschachtelt. Aus \(1\le a_n\le b_n\le x\) folgt …“), fehlt aber in der Lösung.
**Korrektur:** solution[1] ersetzen durch
```json
"(V) liefert nur den gemeinsamen Punkt \\(y\\), aber nicht \\(y^k=x\\), denn Stetigkeit steht noch nicht zur Verfügung. Deshalb betrachtet man \\(J_n=[a_n^k,b_n^k]\\). Wegen der strengen Monotonie der \\(k\\)-ten Potenz sind sie ineinander geschachtelt, und aus \\(1\\le a_n\\le b_n\\le x\\) folgt \\(b_n^k-a_n^k=(b_n-a_n)(b_n^{k-1}+b_n^{k-2}a_n+\\dots+a_n^{k-1})\\le kx^{k-1}(b_n-a_n)\\). Ihr Schnitt besteht also aus einem Punkt. Er enthält \\(x\\) wegen \\(a_n^k\\le x\\le b_n^k\\) und \\(y^k\\) wegen \\(a_n\\le y\\le b_n\\). Also gilt \\(y^k=x\\)."
```

### 6. [Verbesserung] analysis-1-1-vo-a.json · vo-1-2-supremum-infimum-kriterien · source, solution[1]
**Befund:** Die Frage beginnt mit „Definiere obere und untere Schranke“ und endet mit \(\inf O=\sup M\). Das sind Definition 5 [#def-5] und Bemerkung 2 [#bem-2]. Der Eintrag zeigt aber auf `satz-1.4`, und auf diesen Anker zeigt auch `vo-1-2-supremum-schachtelung`. Kein Eintrag verweist auf `def-5`. Für das Infimum sagt die Lösung nur „gelten die umgekehrten Ungleichungen“. Das ist unscharf, weil „umgekehrt“ hier auch \(i'<i\) bedeuten könnte. Das Skriptum [#satz-1.4] schreibt die Bedingung aus: „\(i\le x\) für alle \(x\in M\) und \(\forall i'>i\ \exists x\in M:\ x<i'\)“.
**Korrektur:** `"source": "def-5"`. In solution[1] den zweiten Satz ersetzen durch
```json
"Für \\(i=\\inf M\\) gilt \\(i\\le x\\) für alle \\(x\\in M\\), und zu jedem \\(i'>i\\) gibt es \\(x\\in M\\) mit \\(x<i'\\)."
```

### 7. [Verbesserung] analysis-1-1-vo-a.json · vo-1-2-supremum-schachtelung · solution[0], solution[2]
**Befund:** Die Frage lautet „Welche Eigenschaften behalten die beiden Endpunkte?“. Die Lösung beschreibt nur die Halbierungsregel. Die Invariante „\(b_n\) bleibt obere Schranke, \(a_n\) bleibt keine obere Schranke“ (Skriptum [#satz-1.4]) steht nur im Prüfpunkt, nicht in der Lösung. Für das Infimum fehlt die Begründung, warum \(\sup(-M)\) existiert: \(-M\) ist nichtleer und nach oben beschränkt.
**Korrektur:** an solution[0] vor dem letzten Satz einfügen:
```json
" Dadurch bleibt jedes \\(b_n\\) obere Schranke von \\(M\\), und kein \\(a_n\\) ist obere Schranke, das heißt, zu jedem \\(n\\) gibt es \\(x\\in M\\) mit \\(x>a_n\\)."
```
solution[2]:
```json
"Ist \\(M\\) nichtleer und nach unten beschränkt, so ist \\(-M=\\{-x:x\\in M\\}\\) nichtleer und nach oben beschränkt. Dann ist \\(i=-\\sup(-M)\\) das Infimum von \\(M\\)."
```

### 8. [Verbesserung] analysis-1-1-vo-a.json · vo-1-2-schachtelung-aus-supremum · question, solution[0]
**Befund:** Die Frage setzt „\(b_n-a_n\to0\)“ voraus. Der Grenzwertbegriff kommt erst in Kapitel 2. Das Skriptum formuliert in [#def-4] und [#satz-1.5] mit „\(\forall\varepsilon>0\ \exists n:\ b_n-a_n<\varepsilon\)“. Außerdem sagt die Frage nicht, dass nur die Existenz von Supremum und Infimum vorausgesetzt werden darf und (V) nicht. Mit (V) wäre die Aussage trivial, denn es geht um die Rückrichtung von Satz 1.5. In der Lösung fehlt die Existenzbegründung für \(r=\inf R\): \(R\) ist nichtleer und durch \(a_0\) nach unten beschränkt.
**Korrektur:** question:
```json
"Setze voraus, dass jede nichtleere nach oben beschränkte Menge ein Supremum und jede nichtleere nach unten beschränkte Menge ein Infimum besitzt, aber nicht (V). Seien \\([a_n,b_n]\\), \\(n\\ge0\\), nichtleere, ineinander geschachtelte Intervalle, und zu jedem \\(\\varepsilon>0\\) gebe es ein \\(n\\) mit \\(b_n-a_n<\\varepsilon\\). Beweise, dass ihr Schnitt aus genau einem Punkt besteht."
```
solution[0]:
```json
"Durch Schachtelung gilt \\(a_n\\le b_m\\) für alle \\(n,m\\). Also ist \\(L=\\{a_n:n\\ge0\\}\\) nichtleer und durch jedes \\(b_m\\) nach oben beschränkt, und \\(R=\\{b_n:n\\ge0\\}\\) ist nichtleer und durch \\(a_0\\) nach unten beschränkt. Daher existieren \\(\\ell=\\sup L\\) und \\(r=\\inf R\\). Als kleinste obere Schranke erfüllt \\(\\ell\\le b_m\\) für jedes \\(m\\), also \\(\\ell\\le r\\). Für jedes \\(n\\) gilt \\(a_n\\le\\ell\\le r\\le b_n\\)."
```
In solution[1] „da die Längen beliebig klein werden“ beibehalten (passt dann zur Voraussetzung).

### 9. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-schroeder-bernstein · solution[2]
**Befund:** „Falls \(y\notin f(C)\), liegt \(g(y)\) weder in \(C_0\) noch in \(g(f(C))\), letzteres wegen der Injektivität von \(g\).“ Für \(g(y)\notin C_0\) fehlt die Begründung, nämlich \(g(y)\in g(B)\) und \(C_0=A\setminus g(B)\). Das Skriptum [#satz-1.7] nennt sie: „\(g(y)\in g(B),\ g(y)\notin g(f(C))\implies g(y)\notin C_0\cup g(f(C))=C\)“.
**Korrektur:** zweiten Satz von solution[2] ersetzen durch
```json
"Falls \\(y\\notin f(C)\\), liegt \\(g(y)\\) nicht in \\(C_0=A\\setminus g(B)\\), weil \\(g(y)\\in g(B)\\), und nicht in \\(g(f(C))\\), weil \\(g\\) injektiv ist. Wegen \\(C=C_0\\cup g(f(C))\\) ist \\(g(y)\\notin C\\), also \\(F(g(y))=g^{-1}(g(y))=y\\)."
```
(den bisherigen letzten Satz „Also ist \(g(y)\notin C\) …“ streichen).

### 10. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-rationale-intervalle-kontinuum · solution[0] (Prüfpunkt checks[0])
**Befund:** Der Prüfpunkt lautet „Beide Inklusionen der Vereinigung sind erklärt.“ Die Lösung zeigt aber nur \((a,b)\subseteq\bigcup(r,s)\). Die Inklusion \((r,s)\subseteq(a,b)\) wegen \(a\le r<s\le b\) fehlt. Das Skriptum [#bem-3] nennt sie: „Für jede Paarung in der Vereinigung gilt \((r,s)\subseteq(a,b)\).“
**Korrektur:** solution[0]:
```json
"Jedes \\((r,s)\\) mit \\(a\\le r<s\\le b\\) liegt in \\((a,b)\\). Umgekehrt wähle für \\(x\\in(a,b)\\) nach Dichtheit rationale \\(a<r<x<s<b\\). Dann ist \\(x\\in(r,s)\\). Also ist \\((a,b)\\) die Vereinigung aller \\((r,s)\\) mit \\(r,s\\in\\mathbb Q\\) und \\(a\\le r<s\\le b\\)."
```

### 11. [Verbesserung] analysis-1-1-vo-b.json · vo-1-4-komplexer-koerper · solution[1], checks[1]
**Befund:** Die Frage verlangt „Leite das Inverse von \(z\ne0\) her“. Die Lösung prüft die Formel nur nach („erfüllt … die Gleichung \(zz^{-1}=1\)“). Im Skriptum [#def-7] wird sie hergeleitet: „\(wz=1\implies wz\overline z=\overline z\implies w(a^2+b^2)=a-bi\)“. Der Prüfpunkt sagt „Widerspruch zur Anordnung aus Körperaxiomen hergeleitet“. Der Widerspruch kommt aber aus den Anordnungsaxiomen (O1–O3: Quadrate \(\ne0\) sind positiv).
**Korrektur:** Die ersten beiden Sätze von solution[1] ersetzen durch
```json
"Es ist \\(z\\overline z=a^2+b^2>0\\) für \\(z\\ne0\\). Aus \\(wz=1\\) folgt durch Multiplikation mit \\(\\overline z\\) die Gleichung \\(w(a^2+b^2)=\\overline z\\), also \\(z^{-1}=\\frac{\\overline z}{a^2+b^2}=\\frac a{a^2+b^2}-\\frac b{a^2+b^2}\\,i\\)."
```
checks[1]:
```json
"Das Inverse wird aus \\(z\\overline z=a^2+b^2\\) hergeleitet, und der Widerspruch folgt aus den Anordnungsaxiomen."
```

### 12. [Verbesserung] analysis-1-1-vo-b.json · vo-1-4-kubische-einheitswurzeln · solution[0]
**Befund:** Hinweis und Prüfpunkt verlangen die quadratische Ergänzung („Die drei Lösungen folgen aus der Faktorisierung und quadratischen Ergänzung“). Die Lösung nennt \(\zeta,\overline\zeta\) aber ohne Rechnung.
**Korrektur:** in solution[0] nach „folgt zuerst \(z=1\).“ einfügen:
```json
" Weiter ist \\(z^2+z+1=\\bigl(z+\\tfrac12\\bigr)^2+\\tfrac34=0\\) genau für \\(z+\\tfrac12=\\pm\\tfrac{\\sqrt3}2\\,i\\)."
```

### 13. [Verbesserung] analysis-1-1-vo-b.json · vo-1-4-cardano-ansatz · solution[2]
**Befund:** Die Teilfrage „Warum müssen die Kubikwurzeln gekoppelt werden?“ wird nicht beantwortet. Die Lösung sagt nur „So gilt auch wirklich \(uv=-p/3\)“. Der eigentliche Grund ist: Aus \(u^3v^3=-(p/3)^3\) folgt \(uv=-p/3\) nur bis auf einen Faktor \(1,\zeta,\overline\zeta\). Bei unabhängiger Wahl ist \(3uv+p\ne0\) möglich, und dann löst \(u+v\) die Gleichung nicht. Ebenso fehlt, dass \(v=-p/(3u)\) automatisch eine Kubikwurzel der zweiten Lösung ist. „Für eine verschwindende Kubikgröße wählt man die andere entsprechend“ ist unbestimmt. Das Skriptum [#komplexe-zahlen] schreibt dazu: „Falls \(u^3=0\) und \(v^3\neq0\), setzt man \(u=0\) und wählt eine Kubikwurzel von \(v^3\).“ Die Rücksubstitution \(x_j=y_j-a/3\) fehlt ebenfalls.
**Korrektur:** solution[2] ersetzen durch
```json
"Aus \\(u^3v^3=-(p/3)^3\\) folgt nur \\((uv)^3=(-p/3)^3\\), also \\(uv=-\\tfrac p3\\) bis auf einen Faktor \\(1,\\zeta,\\overline\\zeta\\). Wählt man die Kubikwurzeln unabhängig, kann \\(3uv+p\\ne0\\) sein, und \\(u+v\\) ist dann keine Lösung. Deshalb wählt man bei \\(u^3\\ne0\\) eine Kubikwurzel \\(u\\) und setzt \\(v=-p/(3u)\\). Dann ist \\(v^3=-(p/3)^3/u^3\\) die zweite Wurzel der quadratischen Gleichung. Ist \\(u^3=0\\ne v^3\\), so ist \\(p=0\\); setze \\(u=0\\) und wähle eine Kubikwurzel \\(v\\) von \\(v^3\\). Sind beide Null, gilt \\(p=q=0\\), und \\(y=0\\) ist dreifache Wurzel. Die drei Lösungen sind \\(y_1=u+v\\), \\(y_2=\\zeta u+\\overline\\zeta v\\), \\(y_3=\\overline\\zeta u+\\zeta v\\) mit \\(\\zeta=(-1+i\\sqrt3)/2\\), und \\(x_j=y_j-a/3\\)."
```

### 14. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-nullstellen-vielfachheit · solution[1]
**Befund:** „Jede Abspaltung senkt den Grad um eins. Ein von Null verschiedenes Polynom vom Grad \(n\) hat daher höchstens \(n\) Nullstellen mit Vielfachheit.“ Hier fehlt ein Schritt: Eine weitere Nullstelle \(\beta\ne\alpha\) muss auch Nullstelle des Quotienten sein. Sonst ist nicht klar, warum man alle Nullstellen nacheinander abspalten kann (vgl. Skriptum [#polynome-und-der-binomische-lehrsatz], Abschnitt „Abspalten einer Nullstelle“: „\(p_2(\alpha_2)=0\)“).
**Korrektur:** solution[1] ersetzen durch
```json
"Ist \\(\\beta\\ne\\alpha\\) eine weitere Nullstelle von \\(p=(x-\\alpha)q\\), so folgt aus \\(0=p(\\beta)=(\\beta-\\alpha)q(\\beta)\\) und \\(\\beta-\\alpha\\ne0\\), dass \\(q(\\beta)=0\\). Jede Abspaltung senkt den Grad um eins. Induktion über den Grad zeigt daher, dass ein von Null verschiedenes Polynom vom Grad \\(n\\) höchstens \\(n\\) Nullstellen mit Vielfachheit hat. Stimmen zwei Polynome vom Grad höchstens \\(n\\) an \\(n+1\\) verschiedenen Stellen überein, ist ihre Differenz Null oder hat Grad höchstens \\(n\\) und \\(n+1\\) Nullstellen, also ist sie das Nullpolynom."
```

### 15. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-binomischer-lehrsatz · solution[0], solution[1]
**Befund:** Der Satz in solution[0] ist verdreht: „da \(n(n-1)\cdots(n-k+1)\) geordnete Auswahlen jeweils \(k!\) Anordnungen der gleichen Teilmenge enthalten“. Gemeint ist, dass je \(k!\) geordnete Auswahlen dieselbe Teilmenge liefern. Die Frage verlangt den Induktionsschritt „mit der Pascal-Identität“. Die Lösung begründet die Identität nur kombinatorisch („weil sich die \(k\)-Auswahlen daraus unterscheiden, ob …“, auch grammatisch schief). Das Skriptum beweist sie algebraisch durch Ausklammern und nennt die Kombinatorik nur als Skizze. Nachgerechnet: \(\binom nk+\binom n{k-1}=\frac{n\cdots(n-k+2)}{(k-1)!}\bigl(\frac{n-k+1}k+1\bigr)=\frac{(n+1)n\cdots(n-k+2)}{k!}=\binom{n+1}k\).
**Korrektur:** solution[0]:
```json
"In \\((1+x)^n\\) entsteht \\(x^k\\), indem man aus \\(k\\) der \\(n\\) Faktoren \\(x\\) und aus den übrigen \\(1\\) nimmt. Es gibt \\(n(n-1)\\cdots(n-k+1)\\) geordnete Auswahlen von \\(k\\) Faktoren, und je \\(k!\\) davon liefern dieselbe Teilmenge. Also ist der Koeffizient \\(\\binom nk=\\frac{n!}{k!(n-k)!}\\)."
```
solution[1]:
```json
"Bei Induktion ist \\(n=0\\) unmittelbar. Multipliziert man die Summe bis \\(n\\) mit \\(1+x\\) und indiziert die zweite Summe mit \\(\\ell=k+1\\) um, liefert der Koeffizient von \\(x^\\ell\\) für \\(1\\le\\ell\\le n\\) die Beiträge \\(\\binom n\\ell\\) und \\(\\binom n{\\ell-1}\\). Ausklammern ergibt \\(\\binom n\\ell+\\binom n{\\ell-1}=\\frac{n(n-1)\\cdots(n-\\ell+2)}{(\\ell-1)!}\\Bigl(\\frac{n-\\ell+1}\\ell+1\\Bigr)=\\frac{(n+1)n\\cdots(n-\\ell+2)}{\\ell!}=\\binom{n+1}\\ell\\). Kombinatorisch zerfallen die \\(\\ell\\)-Teilmengen von \\(\\{1,\\ldots,n+1\\}\\) danach, ob \\(n+1\\) gewählt wird. Die Randkoeffizienten bei \\(x^0\\) und \\(x^{n+1}\\) sind \\(1\\)."
```

### 16. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-vandermonde-komplex · question, solution[1]
**Befund:** „für das Binomialprodukt mit komplexen Parametern“ ist kein Begriff des Skriptums und missverständlich. Man könnte an \((1+x)^s(1+x)^t\) denken, was in Kapitel 1 nicht definiert ist. Gemeint ist die Identität für Binomialkoeffizienten \(\binom sk\) mit \(s,t\in\mathbb C\) [#def-9]. Die Lösung nennt die Identität für \(s,t\in\mathbb C\) nirgends ausdrücklich. Dass beide Seiten Polynome vom Grad höchstens \(k\) sind, bleibt ebenfalls ungesagt.
**Korrektur:** question:
```json
"Formuliere und beweise die Vandermonde-Identität für natürliche Parameter. Warum gilt \\(\\binom{s+t}k=\\sum_{\\ell=0}^k\\binom s\\ell\\binom t{k-\\ell}\\) auch für komplexe \\(s,t\\), mit den Binomialkoeffizienten aus Definition 9?"
```
In solution[1] „sind beide Seiten Polynome im anderen Parameter“ ersetzen durch „sind beide Seiten Polynome vom Grad höchstens \\(k\\) im anderen Parameter“ und anhängen:
```json
" Also gilt \\(\\binom{s+t}k=\\sum_{\\ell=0}^k\\binom s\\ell\\binom t{k-\\ell}\\) für alle \\(s,t\\in\\mathbb C\\)."
```

### 17. [Verbesserung] analysis-1-1-vo-b.json · vo-1-6-partialbruch-induktion · solution[1], solution[2]
**Befund:** „Nach Abspalten … bleibt der echte Bruch \(p_1/((x-\beta)^{k-1}\widetilde q)\)“. Warum der Bruch echt bleibt, wird nicht begründet, obwohl der Prüfpunkt es verlangt („Der neue Bruch bleibt echt“). Das Skriptum [#satz-1.9] begründet es: „Weil \(\deg(p-C\tilde q)<n\), gilt \(p_1=0\) oder \(\deg p_1<n-1\).“ Bei reellen Koeffizienten fehlt die Aussage über reelle Pole: „Koeffizienten an reellen Polen sind reell“.
**Korrektur:** solution[1]:
```json
"Sei \\(n=\\deg q\\). Wegen \\(\\deg p<n\\) und \\(\\deg\\widetilde q=n-k<n\\) ist \\(p-C\\widetilde q=0\\) oder \\(\\deg(p-C\\widetilde q)<n\\), also \\(p_1=0\\) oder \\(\\deg p_1<n-1\\). Nach Abspalten von \\(C/(x-\\beta)^k\\) bleibt daher der echte Bruch \\(p_1/((x-\\beta)^{k-1}\\widetilde q)\\) mit Nennergrad \\(n-1\\). Induktion liefert die restlichen Terme."
```
Letzten Satz von solution[2] ersetzen durch
```json
"Für reelle Ausgangskoeffizienten folgt aus Konjugation und Eindeutigkeit: An reellen Polen sind die Koeffizienten reell, und an konjugierten Polen gehören zu gleicher Potenz konjugierte Koeffizienten."
```


### 18. [Fehler] analysis-1-1-vo-a.json · fehlende Frage · Bemerkung 2 (Konventionen in den erweiterten reellen Zahlen)
**Befund:** Bemerkung 2 [#bem-2] hat eigenen Inhalt: „\(\sup\emptyset=-\infty\), \(\inf\emptyset=+\infty\). Ohne obere Schranke setzt man \(\sup M=+\infty\), ohne untere Schranke \(\inf M=-\infty\).“ Dazu kommt das Mini-Beispiel \(M=(-1,2]\). Kein Eintrag hat `source: "bem-2"`. `vo-1-2-supremum-infimum-kriterien` behandelt nur \(\inf O=\sup M\). Die Konventionen werden später gebraucht (lim sup/lim inf) und sind eine typische Fehlerquelle, weil \(\sup\emptyset=-\infty\) leicht vertauscht wird. Rechnung zum Beispiel geprüft: Zu \(i'>-1\) liegt \(x=\tfrac{-1+\min\{i',2\}}2\in(-1,\tfrac12]\subseteq M\) mit \(x<i'\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-a.json`, nach `vo-1-2-supremum-infimum-kriterien`:
```json
{
  "id": "vo-1-2-sup-inf-konventionen",
  "voSection": "1.2",
  "type": "card",
  "title": "Supremum und Infimum in den erweiterten reellen Zahlen",
  "source": "bem-2",
  "sourceLabel": "§ 1.2 der VO-Mitschrift",
  "question": "Welche Werte setzt man in den erweiterten reellen Zahlen für \\(\\sup\\emptyset\\) und \\(\\inf\\emptyset\\) sowie für Supremum und Infimum einer nach oben beziehungsweise nach unten unbeschränkten Menge? Bestimme Supremum, Infimum, Maximum und Minimum von \\(M=(-1,2]\\).",
  "hints": [
    "Jede reelle Zahl ist obere Schranke der leeren Menge. Welche Schranke wäre dann die kleinste?"
  ],
  "solution": [
    "Man setzt \\(\\sup\\emptyset=-\\infty\\) und \\(\\inf\\emptyset=+\\infty\\). Ist \\(M\\) nicht nach oben beschränkt, setzt man \\(\\sup M=+\\infty\\); ist \\(M\\) nicht nach unten beschränkt, \\(\\inf M=-\\infty\\).",
    "Für \\(M=(-1,2]\\) ist \\(2\\) obere Schranke und liegt in \\(M\\), also \\(\\sup M=\\max M=2\\).",
    "\\(-1\\) ist untere Schranke. Zu \\(i'>-1\\) liegt \\(x=\\frac{-1+\\min\\{i',2\\}}2\\) in \\(M\\) und erfüllt \\(x<i'\\). Also \\(\\inf M=-1\\). Wegen \\(-1\\notin M\\) hat \\(M\\) kein Minimum."
  ],
  "checks": [
    "Die Konventionen für die leere Menge sind nicht vertauscht.",
    "Maximum und Minimum werden über die Zugehörigkeit zu \\(M\\) entschieden.",
    "Für das Infimum werden beide Bedingungen der Charakterisierung geprüft."
  ]
}
```

### 19. [Fehler] analysis-1-1-vo-b.json · fehlende Frage · Rechenbeispiele zur Partialbruchzerlegung (§ 1.6)
**Befund:** § 1.6 [#satz-1.9] enthält drei durchgerechnete Beispiele: zwei einfache Faktoren mit Koeffizientenvergleich, drei einfache Faktoren mit Einsetzen der Nullstellen und einen doppelten Faktor. Das ist die rechnerische Kernanwendung des Satzes, aber keine Frage fragt sie ab. Beide Einträge zu § 1.6 sind rein theoretisch. Alle Koeffizienten nachgerechnet: \(A=-4,B=5\); \(A=-\tfrac52,B=\tfrac15,D=\tfrac{53}{10}\) (Probe \(A+B+D=3\) = Koeffizient von \(x^2\)); \(3x+2=3(x+1)-1\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-b.json`, am Ende:
```json
{
  "id": "vo-1-6-partialbruch-beispiele",
  "voSection": "1.6",
  "type": "proof",
  "title": "Partialbruchzerlegung an den Beispielen der VO",
  "source": "satz-1.9",
  "sourceLabel": "§ 1.6 der VO-Mitschrift",
  "question": "Zerlege in Partialbrüche: (a) \\(\\dfrac{x+3}{(x-1)(x-2)}\\), (b) \\(\\dfrac{3x^2-7x+5}{(x+1)(x-2)(x+3)}\\), (c) \\(\\dfrac{3x+2}{(x+1)^2}\\).",
  "hints": [
    "Alle drei Brüche sind echt. Multipliziere mit dem Nenner und vergleiche Koeffizienten oder setze die Nullstellen des Nenners ein.",
    "Beim doppelten Faktor schreibe den Zähler als Vielfaches von \\(x+1\\) plus eine Konstante."
  ],
  "solution": [
    "(a) Der Ansatz \\(\\frac{x+3}{(x-1)(x-2)}=\\frac A{x-1}+\\frac B{x-2}\\) gibt \\(x+3=A(x-2)+B(x-1)=(A+B)x-2A-B\\). Aus \\(A+B=1\\) und \\(-2A-B=3\\) folgt \\(A=-4\\), \\(B=5\\).",
    "(b) Aus \\(3x^2-7x+5=A(x-2)(x+3)+B(x+1)(x+3)+D(x+1)(x-2)\\) folgt durch Einsetzen: \\(x=-1\\) gibt \\(15=-6A\\), also \\(A=-\\tfrac52\\); \\(x=2\\) gibt \\(3=15B\\), also \\(B=\\tfrac15\\); \\(x=-3\\) gibt \\(53=10D\\), also \\(D=\\tfrac{53}{10}\\).",
    "(c) Wegen \\(3x+2=3(x+1)-1\\) ist \\(\\frac{3x+2}{(x+1)^2}=\\frac3{x+1}-\\frac1{(x+1)^2}\\)."
  ],
  "checks": [
    "Es gibt keinen Polynomanteil, weil alle Brüche echt sind.",
    "In (b) stimmt die Probe \\(A+B+D=3\\) mit dem Koeffizienten von \\(x^2\\) überein.",
    "Beim doppelten Pol treten beide Potenzen \\((x+1)^{-1}\\) und \\((x+1)^{-2}\\) auf."
  ]
}
```

### 20. [Hinweis] analysis-1-1-vo-a.json · vo-1-1-archimedisch-rational · source
**Befund:** Der dritte Teil (der Körper \(\mathbb Q(\xi)\) ist nicht archimedisch) gehört zu Bemerkung 1 mit eigenem Anker [#bem-1]. Der Eintrag zeigt nur auf `def-2`. Inhaltlich ist der Teil korrekt: \(\xi-n\) hat den führenden Koeffizienten \(1>0\).
**Korrektur:** optional `sourceLabel` ergänzen: `"§ 1.1 der VO-Mitschrift (Definition 2 und Bemerkung 1)"`, oder den \(\xi\)-Teil als eigene Karte mit `source: "bem-1"` abtrennen.

### 21. [Hinweis] analysis-1-1-vo-a.json · vo-1-3-kontinuum-kardinalitaeten · solution[3]
**Befund:** Der letzte Absatz („Nach der \(n\)-ten Ternärziffer ist der Rest höchstens \(3^{-n}\) …“) stammt aus Bemerkung 4 [#bem-4]. Die Frage fragt danach nicht, deshalb wirkt der Absatz angehängt. Die Rechnung \(\sum_{j>n}2\cdot3^{-j}=3^{-n}\) stimmt. Der zweite Inhalt von Bemerkung 4 fehlt: „Einzelne Intervalle \(J_n\) dürfen über \(1\) hinausragen“.
**Korrektur:** solution[3] ersetzen durch
```json
"Ergänzung (Bemerkung 4): Nach der \\(n\\)-ten Ternärziffer ist der Rest höchstens \\(\\sum_{j>n}2\\cdot3^{-j}=3^{-n}\\). Daher genügen schon die engeren Intervalle \\([T_n,T_n+3^{-n}]\\). Die Intervalle \\(J_n=[T_n,T_n+2\\cdot3^{-n}]\\) dürfen über \\(1\\) hinausragen, der gemeinsame Punkt liegt trotzdem in \\([0,1]\\)."
```

### 22. [Hinweis] Abdeckung · weitere Lernbeispiele und Aussagen des Skriptums ohne eigene Frage (für die Abdeckungs-Reviewer)
**Befund:** Mathematisch geprüft und korrekt im Skriptum. In keiner Frage von Kapitel 1 kommen vor:
- „Brüche vergleichen“ \(\tfrac35>\tfrac47\), Ordnung in \(\mathbb Q\) (\(m/n>0\iff m>0\), \(\mathbb Q\) als angeordneter Körper) [#natürliche-ganze-und-rationale-zahlen]
- Vorzeichenregel \((-x)y=-xy\) und Umkehr der Ungleichung beim Multiplizieren mit negativen Zahlen [#def-1]
- \(n|x|>1\) für \(x\ne0\) [#def-3]; \(1/n<\varepsilon\) [#lem-1]; „Bernoulli bei negativem \(x\)“ [#lem-1]
- Halbierungstabelle für \(\sqrt2\) [#satz-1.3]
- „Rationale Zahl zwischen 0,32 und 0,34“ [#satz-1.6]; Ziffernverschränkung \(13/24\mapsto1234\); \(|\mathbb N_0|=\aleph_0\) über \(n\mapsto n-1\) [#satz-1.7]
- „Binärziffern und Schachtelung“ \(x=5/8\) [#bem-4]
- \(\sqrt{3+4i}=\pm(2+i)\); Cardano an \(y^3+3y-4=0\) [#komplexe-zahlen]
- schriftliche Polynomdivision \(d=5x^2+42x+279\), \(r=1825x-832\) (nachgerechnet, stimmt); doppelte Nullstelle \(x^3-3x+2=(x-1)^2(x+2)\); Vandermonde-Beispiel \(3+6+1=10\) [#polynome-und-der-binomische-lehrsatz]

**Korrektur:** Die Abdeckungs-Reviewer sollen entscheiden, welche dieser Beispiele eigene Rechenkarten bekommen.
