# Fachprüfung · Kapitel 2 · Runde 2

Geprüft: `analysis-1-2-vo-a.json` (12 Einträge), `analysis-1-2-vo-b.json` (11), `analysis-1-2-vo-c.json` (7), zusammen 30 Einträge, davon keine Quizfragen (Prüfung `correct`/Optionen entfällt). Skriptum § 2.1–2.9 (`review/skriptum/kapitel-2.md`) vollständig; für die Abdeckung zusätzlich die 30 Altfragen mit `voSection` 2.x in `altfragen-anki.json` und `altklausur-2021-01-27.json` (nur als Abdeckung gezählt, nicht feldweise geprüft).
Nachgerechnet: Wallis-Differenz \(3n+2\), Produktidentität \(p_n^2/(2n+1)\), \(\binom{2n}n=4^n/p_n\), \(\binom{1/2}n\) inkl. \(n=1,2\), \(g_n=5\cdot2^{n-1}-3\) und Endschranke, \(a_3=577/408\), \(f_3=1/166464\), Euler-Quotient und Bernoulli, \(\sqrt{n+k}-\sqrt n\), \(\frac12(4/9)^5=512/59049\), Radius \(\max(|\operatorname{Im}x|,a-\operatorname{Re}x,\operatorname{Re}x-b)\) bei \([a,b]\subseteq\mathbb C\), Folge \(b-1/n\), Kreisscheibe, Gegenbeispiel \(a_1,a_1,\dots\) bei \(a_n=n\).
Ergebnis: 0 Fehler, 8 Verbesserungen, 2 Hinweise

Gesamturteil: Alle 30 Einträge sind mathematisch korrekt; die Korrekturen aus Runde 1 haben keinen neuen mathematischen Fehler erzeugt (einzige neue Ungenauigkeit: Befund 6). Die beiden neuen Einträge `vo-2-6-vier-schwellen-beispiel` und `vo-2-7-offen-abgeschlossen-beispiele` stimmen Feld für Feld. Abdeckung: Jede Definition (10–19), jeder Satz (Eindeutigkeit, fünf Grenzwerte, 2.1–2.10, 2.6′, 2.8′, Satz über genau einen Häufungspunkt), jeder Beweis und Bem. 5/6 ist abgefragt (Def. 10, Eindeutigkeit, Def. 17, Satz 2.6′/2.8′ über Altfragen). Offen bleiben das Lernbeispiel „Eine Teilfolge und ihre Indizes“ (Befund 7) und der Satzteil „Jede Umgebung ist nichtleer“ aus Bem. 5 (Befund 8).

## Befunde

### 1. [Verbesserung] analysis-1-2-vo-a.json · vo-2-1-grenzwertrechenregeln · solution[0], solution[2]
**Befund:** Die Frage verlangt „Formuliere und beweise …“ und „Warum braucht man beim Quotienten eine positive untere Schranke für \(|b_n|\)?“.
(a) `solution[0]` sagt nur „die man jeweils unter \(\varepsilon/2\) bringt“; dass erst ab \(\max(N_1,N_2)\) beide Abschätzungen gelten, fehlt. Das Skriptum ([#satz-2.1], Addition: „Ab \(N=\max(N_1,N_2)\) gilt …“) macht genau diesen Schritt und illustriert ihn im Lernbeispiel „Warum das Maximum der beiden Schwellen gewählt wird“ (\(1/n\), \(2/n\), \(\varepsilon=0{,}2\), \(N_1=11\), \(N_2=21\)), das sonst nirgends vorkommt. (Runde 1 hat das Lernbeispiel mit „Technik ist in bestehenden Fragen abgefragt“ abgelehnt; die Technik steht aber nur in den Prüfpunkten von `vo-2-5-einzwick-satz`, nicht im Additionsbeweis selbst. Hier genügt ein Satz.)
(b) `solution[2]` sagt, woher die Schranke kommt, aber nicht, warum man sie braucht: Die Identität \(|1/b_n-1/b|=|b-b_n|/(|b_n||b|)\) mit \(|b_n|\) im Nenner fehlt (Skriptum [#satz-2.1], Kehrwert und Quotient).
**Korrektur:** `solution[0]`:
"Aus \\(a_n\\to a,\\ b_n\\to b\\) folgt \\(a_n+b_n\\to a+b\\): Zu \\(\\varepsilon>0\\) wähle \\(N_1\\) mit \\(|a_n-a|<\\varepsilon/2\\) für \\(n\\ge N_1\\) und \\(N_2\\) mit \\(|b_n-b|<\\varepsilon/2\\) für \\(n\\ge N_2\\). Erst ab \\(N=\\max(N_1,N_2)\\) gelten beide Abschätzungen zugleich, und dort ist \\(|(a_n+b_n)-(a+b)|\\le|a_n-a|+|b_n-b|<\\varepsilon\\). Beispiel: Für \\(1/n\\), \\(2/n\\) und \\(\\varepsilon=0{,}2\\) genügen \\(N_1=11\\) und \\(N_2=21\\), also \\(N=21\\)."
`solution[2]`:
"Bei \\(b\\ne0\\) ist \\(\\bigl|\\frac1{b_n}-\\frac1b\\bigr|=\\frac{|b-b_n|}{|b_n|\\,|b|}\\). Hier steht \\(|b_n|\\) im Nenner; ohne positive untere Schranke für \\(|b_n|\\) könnte dieser Faktor beliebig groß werden. Die Schranke kommt aus \\(b_n\\to b\\): Ab einem Index ist \\(|b_n-b|<|b|/2\\), also \\(|b_n|\\ge|b|-|b_n-b|>|b|/2\\). Damit ist \\(|1/b_n-1/b|\\le2|b_n-b|/|b|^2\\to0\\). Wenn alle \\(b_n\\ne0\\) sind, ist der Quotient für alle Indizes definiert, und die Produktregel liefert \\(a_n/b_n=a_n\\cdot(1/b_n)\\to a/b\\)."

### 2. [Verbesserung] analysis-1-2-vo-a.json · vo-2-4-babylonisch-fehler · solution[0]
**Befund:** Die Frage lautet „Leite für den Fehler \(f_n=a_n^2-2\) eine Rekursion her.“ Die Lösung beginnt mit „Für \(n\ge1\) gilt \(a_n^2\ge2\), also \(f_{n+1}=f_n^2/(4a_n^2)\le f_n^2/8\)“. Die eigentliche Herleitung der Gleichung fehlt, und das „also“ suggeriert, die Gleichung folge aus \(a_n^2\ge2\); tatsächlich gilt sie für alle \(n\ge0\), nur die Ungleichung braucht \(n\ge1\). Skriptum [#babylonisches-wurzelziehen]: „\(a_{n+1}^2-2=\frac14(a_n-\frac2{a_n})^2\)“ und „Für \(n\ge1\) liefert die vorherige Quadratrechnung \(f_{n+1}=\frac{(a_n^2-2)^2}{4a_n^2}=\frac{f_n^2}{4a_n^2}\le\frac{f_n^2}8\)“.
**Korrektur:** `solution[0]`:
"Aus \\(a_{n+1}^2-2=\\frac14\\bigl(a_n-\\frac2{a_n}\\bigr)^2=\\frac{(a_n^2-2)^2}{4a_n^2}\\) folgt die Rekursion \\(f_{n+1}=\\frac{f_n^2}{4a_n^2}\\). Für \\(n\\ge1\\) gilt \\(a_n^2\\ge2\\), also \\(f_{n+1}\\le f_n^2/8\\), und \\(f_1=1/4=2^{-2}\\). Aus \\(f_n\\le2^{-g_n}\\) folgt \\(f_{n+1}\\le2^{-2g_n}/2^3=2^{-(2g_n+3)}\\). Man setzt also \\(g_1=2\\) und \\(g_{n+1}=2g_n+3\\). Für \\(h_n=g_n+3\\) gilt \\(h_{n+1}=2h_n\\) und \\(h_1=5\\), also \\(g_n=5\\cdot2^{n-1}-3\\)."

### 3. [Verbesserung] analysis-1-2-vo-b.json · vo-2-5-ein-haeufungspunkt-beschraenkt · question, checks
**Befund:** Die Frage verlangt nur eine Richtung („Beweise, dass eine beschränkte reelle Folge mit genau einem Häufungspunkt \(a\) gegen \(a\) konvergiert“), `solution[1]` beweist aber auch die Umkehrung („Umgekehrt: Konvergiert \(a_n\to a\) …“, Radius \(|a-b|/3\)), und kein Prüfpunkt deckt sie ab. Das Skriptum formuliert den Satz als Äquivalenz ([#einzwicksatz-und-häufungspunkte], „Satz (Genau ein Häufungspunkt einer beschränkten Folge): … genau dann gegen \(a\), wenn \(a\) ihr einziger Häufungspunkt ist“). Die Hinrichtung ist auch an anderer Stelle (Kompaktheit, Bem. 6) als bekannt vorausgesetzt.
**Korrektur:** `question`:
"Beweise, dass eine beschränkte reelle Folge genau dann gegen \\(a\\) konvergiert, wenn \\(a\\) ihr einziger Häufungspunkt ist. Warum ist die Beschränktheit für die Rückrichtung nötig?"
`checks` ergänzen:
"Für die Hinrichtung wird gezeigt, dass \\(a\\) ein Häufungspunkt ist und jedes \\(b\\ne a\\) mit \\(r=|a-b|/3\\) keiner ist."

### 4. [Verbesserung] analysis-1-2-vo-b.json · vo-2-6-limsup-liminf-schwellen · solution[1]
**Befund:** `solution[1]`: „Die Folge konvergiert genau dann, wenn \(b^*=b_*\). Dann ist die Menge der Häufungspunkte eine Einpunktmenge, und der einzige Häufungspunkt ist der Grenzwert.“ Der Schluss „einziger Häufungspunkt ⇒ Grenzwert“ gilt nur für beschränkte Folgen (Satz über genau einen Häufungspunkt; Gegenbeispiel \(n^{(-1)^n}\) im Skriptum), und die Richtung „konvergent ⇒ \(b^*=b_*\)“ fehlt. `checks[1]` verlangt ausdrücklich „Die Konvergenz nutzt die Beschränktheit und den einzigen Häufungspunkt“, die Lösung erwähnt die Beschränktheit aber nicht. Skriptum [#bem-6]: „Eine beschränkte reelle Folge konvergiert genau dann, wenn \(b_*=b^*\). … denn \(H\) hat genau ein Element.“
**Korrektur:** `solution[1]`:
"Ist \\(b^*=b_*\\), so ist \\(H=\\{b^*\\}\\), denn \\(b_*=\\min H\\) und \\(b^*=\\max H\\). Eine beschränkte Folge mit genau einem Häufungspunkt konvergiert gegen ihn; dieser Satz benutzt Bolzano–Weierstraß und damit die Beschränktheit. Umgekehrt hat eine konvergente Folge nur ihren Grenzwert als Häufungspunkt, also gilt \\(b^*=b_*=\\lim a_n\\)."

### 5. [Verbesserung] analysis-1-2-vo-c.json · vo-2-9-cauchy-schachtelung · solution[0], solution[1]
**Befund:** (a) `solution[0]`: „… liegen \(a_m,a_n,b_m,b_n\) für \(m,n\ge N\) alle in \(I_N\). Daher sind beide Endpunktfolgen Cauchy-Folgen.“ Wie \(N\) zu \(\varepsilon\) gewählt wird und welche Abschätzung folgt, fehlt. (b) `solution[1]` endet mit „Dieser Punkt liegt in allen Intervallen und ist eindeutig.“ ohne Begründung, obwohl Frage („aus genau einem Punkt“) und `checks[1]` („Existenz und Eindeutigkeit“) die Eindeutigkeit verlangen. Skriptum [#äquivalente-formen-der-vollständigkeit]: „Zu \(\varepsilon>0\) wähle \(N\) mit \(b_N-a_N<\varepsilon\) … \(|a_m-a_n|\le b_N-a_N<\varepsilon\) …“ und „Zwei Punkte des Schnitts haben Abstand höchstens \(b_n-a_n\) für jedes \(n\), sind also gleich.“
**Korrektur:** `solution[0]`:
"Zu \\(\\varepsilon>0\\) wähle \\(N\\) mit \\(b_N-a_N<\\varepsilon\\). Für \\(m,n\\ge N\\) liegen \\(a_m,a_n,b_m,b_n\\) alle in \\(I_N\\), also \\(|a_m-a_n|\\le b_N-a_N<\\varepsilon\\) und \\(|b_m-b_n|\\le b_N-a_N<\\varepsilon\\). Beide Endpunktfolgen sind daher Cauchy-Folgen. Seien \\(a,b\\) ihre Grenzwerte."
`solution[1]`, letzten Satz ersetzen durch:
"Wegen \\(a_n\\le a\\le b_n\\) liegt \\(a\\) in allen Intervallen. Liegen \\(x,y\\) in allen \\(I_n\\), so gilt \\(|x-y|\\le b_n-a_n\\) für jedes \\(n\\), also \\(x=y\\)."

### 6. [Verbesserung] analysis-1-2-vo-c.json · vo-2-8-rekursion-cauchy · solution[2] (neu in Runde 1), solution[0]
**Befund:** (a) Neu eingefügt: „Für \(n=6\) ist sie etwa \(512/59049<0{,}01\)“. Die Schranke \(\frac12(4/9)^5\) ist exakt \(512/59049\) (\(4^5=1024\), \(9^5=59049\)); „etwa“ ist falsch gewählt und lässt offen, ob \(<0{,}01\) wirklich gesichert ist. Der zweite Teil des Lernbeispiels („Dieselbe obere Schranke reicht auch für jedes Paar \(m,n\ge6\)“, Skriptum [#eulersche-zahl-und-cauchy-kriterium], Lernbeispiel „Die Cauchy-Schranke einsetzen“) fehlt, obwohl er gerade den Bezug zur Zwei-Index-Form der Cauchy-Bedingung herstellt. (b) In `solution[0]` fehlt die Gleichung, aus der der Faktor \(4/9\) kommt; „also“ folgt nur aus der Nennerschranke, wenn die Identität dasteht (Skriptum: \(|a_{n+k}-a_n|=\frac{|a_{n+k-1}-a_{n-1}|}{(1+a_{n+k-1})(1+a_{n-1})}\)).
**Korrektur:** In `solution[2]` den Satz ersetzen durch:
"Für \\(n=6\\) ist sie gleich \\(\\frac12(4/9)^5=512/59049<0{,}01\\), also liegen alle \\(a_m\\) mit \\(m\\ge6\\) näher als \\(0{,}01\\) an \\(a_6\\). Da die Schranke in \\(n\\) fällt, gilt sogar \\(|a_m-a_n|<0{,}01\\) für jedes Paar \\(m,n\\ge6\\)."
`solution[0]`:
"\\(a_1=1\\), und \\(1/2\\le a_n\\le1\\) wird durch \\(a\\mapsto1/(1+a)\\) erhalten. Für \\(n\\ge2\\) ist \\(|a_{n+k}-a_n|=\\bigl|\\frac1{1+a_{n+k-1}}-\\frac1{1+a_{n-1}}\\bigr|=\\frac{|a_{n+k-1}-a_{n-1}|}{(1+a_{n+k-1})(1+a_{n-1})}\\), und beide Nennerfaktoren sind mindestens \\(3/2\\), also"

### 7. [Verbesserung] analysis-1-2-vo-b.json · (neu) vo-2-7-zwei-teilfolgen-beispiel · fehlende Frage
**Befund:** Das Lernbeispiel „Eine Teilfolge und ihre Indizes“ ([#kompaktheit-und-teilfolgen], nach Satz 2.8′: \(a_n=4+(-1)^n\), \(n_k=2k\), \(m_k=2k-1\), „Beide Teilfolgen werden mit \(k=1,2,\dots\) nummeriert. Die ursprünglichen Indizes sind jeweils \(2k\) bzw. \(2k-1\)“) und der Satz davor („Zwei Häufungspunkte lassen sich durch zwei Teilfolgen derselben Folge erreichen“) werden nirgends abgefragt. Runde 1 hat die Lernbeispiele aus § 2.7 mit „Technik ist in bestehenden Fragen abgefragt“ abgelehnt. Diese Begründung trifft hier nicht zu: `vo-2-7-teilfolge-haeufungspunkt-aequivalenz`, `exam-2021-01-27-3c` und `anki-1635953278393` fragen nur die allgemeine Konstruktion einer Teilfolge zu einem Häufungspunkt; keine Frage verlangt, die Teilfolge konkret anzugeben oder den Laufindex \(k\) vom ursprünglichen Index \(n_k\) zu trennen. Genau das ist der Inhalt des Lernbeispiels. `vo-2-6-vier-schwellen-beispiel` nutzt dieselbe Folge, aber nur für \(\limsup/\liminf\).
**Korrektur:** Neuer Eintrag in `analysis-1-2-vo-b.json` nach `vo-2-7-teilfolge-haeufungspunkt-aequivalenz`:
```json
{
  "id": "vo-2-7-zwei-teilfolgen-beispiel",
  "voSection": "2.7",
  "type": "card",
  "title": "Zwei Teilfolgen zu zwei Häufungspunkten",
  "source": "kompaktheit-und-teilfolgen",
  "sourceLabel": "§ 2.7 der VO-Mitschrift",
  "question": "Sei \\(a_n=4+(-1)^n\\) für \\(n\\ge1\\). Gib zwei Teilfolgen \\((a_{n_k})\\) und \\((a_{m_k})\\) an, die gegen die Häufungspunkte \\(5\\) bzw. \\(3\\) konvergieren. Was zählt \\(k\\), und was geben \\(n_k\\) bzw. \\(m_k\\) an?",
  "hints": [
    "An geraden Indizes ist \\(a_n=5\\), an ungeraden \\(a_n=3\\). Die gewählten Indizes müssen streng wachsen."
  ],
  "solution": [
    "Mit \\(n_k=2k\\) gilt \\(a_{n_k}=5\\) für alle \\(k\\ge1\\), also \\(a_{n_k}\\to5\\). Mit \\(m_k=2k-1\\) gilt \\(a_{m_k}=3\\) für alle \\(k\\ge1\\), also \\(a_{m_k}\\to3\\). Beide Indexfolgen wachsen streng, es sind also Teilfolgen.",
    "Beide Teilfolgen werden mit \\(k=1,2,\\ldots\\) nummeriert. Ihre Glieder stammen aus der Ausgangsfolge an den ursprünglichen Indizes \\(n_k=2k\\) bzw. \\(m_k=2k-1\\). So werden zwei verschiedene Häufungspunkte derselben Folge durch zwei verschiedene Teilfolgen erreicht, wie es Satz 2.9 für jeden Häufungspunkt garantiert."
  ],
  "checks": [
    "Die Indexfolgen \\(2k\\) und \\(2k-1\\) wachsen streng.",
    "Der Laufindex \\(k\\) der Teilfolge wird vom ursprünglichen Index \\(n_k\\) bzw. \\(m_k\\) unterschieden.",
    "Jeder der beiden Häufungspunkte ist Grenzwert einer eigenen Teilfolge."
  ]
}
```

### 8. [Verbesserung] analysis-1-2-vo-a.json · vo-2-1-schnitte-vereinigungen-offen · question, solution[0]
**Befund:** Bem. 5 ([#bem-5]) beginnt mit „Jede Umgebung ist nichtleer“ und nennt die drei Eigenschaften zusammen „Umgebungsfilter“. Die Frage fragt Schnitte und Obermengen ab, die dritte Filtereigenschaft und den Begriff nicht. Kleiner Inhalt, aber der einzige Teil von Bem. 5 ohne Abfrage.
**Korrektur:** `question` am Anfang ergänzen: "Warum ist jede Umgebung eines Punkts nichtleer? " und `solution[0]` am Anfang ergänzen:
"Jede Umgebung von \\(a\\) enthält eine Kugel \\(B_r(a)\\) und damit \\(a\\) selbst, ist also nichtleer. Zusammen mit den folgenden zwei Eigenschaften bilden die Umgebungen von \\(a\\) den Umgebungsfilter. "

### 9. [Hinweis] analysis-1-2-vo-a.json · vo-2-1-konvergenz-umgebungen · solution[2]
**Befund:** „Auch die offenen Umgebungen allein genügen, weil jede Kugel offen ist.“ Dass \(B_\varepsilon(a)\) offen ist, wird benutzt, aber nicht begründet (das Skriptum sagt nur „Es genügt, die offenen Mengen zu betrachten, die \(a\) enthalten“, [#bem-5]).
**Korrektur:** Nach „weil jede Kugel offen ist“ ergänzen: "Zu \\(y\\in B_\\varepsilon(a)\\) liegt nach der Dreiecksungleichung \\(B_{\\varepsilon-|y-a|}(y)\\) in \\(B_\\varepsilon(a)\\)."

### 10. [Hinweis] analysis-1-2-vo-a.json · vo-2-3-asymptotik-binomialkoeffizienten · solution[1]
**Befund:** Die grobe Schranke \(\binom{2n}n<\sum_{\ell=0}^{2n}\binom{2n}\ell=4^n\) (\(n\ge1\)) aus [#wallis-produkt-und-asymptotische-gleichheit] fehlt. Sie zeigt, dass \(4^n/(p\sqrt n)\) gegenüber der trivialen Schranke den Faktor \(1/(p\sqrt n)\) gewinnt.
**Korrektur:** An `solution[1]` anhängen: "Zum Vergleich gilt grob \\(\\binom{2n}n<\\sum_{\\ell=0}^{2n}\\binom{2n}\\ell=4^n\\) für \\(n\\ge1\\); die Asymptotik ist um den Faktor \\(1/(p\\sqrt n)\\) genauer."
