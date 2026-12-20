# Didaktik und Sprache · Analysis 1b (Kapitel 4–6) und Altfragen · Runde 2

Geprüft: alle in Runde 1 geänderten oder neuen Einträge (`git diff ae85cdd`) in analysis-1-4-1.json (10),
analysis-1-4-rest.json (14), analysis-1-4-vertiefung.json (7, davon 1 neu), analysis-1-5-vo.json (14),
analysis-1-6-vo-a.json (11), analysis-1-6-vo-b.json (9, davon 1 neu), analysis-1-6-vo-c.json (9, davon 1 neu),
analysis-1-6-vo-d.json (19, davon 6 neu), altfragen-anki.json (54), altklausur-2021-01-27.json (12);
zusammen 159 Einträge, davon 9 neu. Abgeglichen mit Skriptum § 4.1–4.5, § 5.1–5.3 und § 6.1–6.24
(review/skriptum/kapitel-4.md bis kapitel-6.md). Die Breite der abgesetzten Formeln habe ich mit KaTeX 0.16.11 in
headless Chrome gemessen. Bei 320 px Viewport bleiben im Lernpanel etwa 250 px (Seitenrand je 17 px,
Panel-Innenabstand je 17,85 px, Display-Formeln 1,05em).
Ergebnis: 0 Fehler, 27 Verbesserungen, 8 Hinweise

Die Umsetzung der Runde-1-Befunde (didaktik-1b Nr. 1–52) ist bis auf die unten genannten Punkte sauber. Inline-Formeln
in den geänderten Feldern lassen sich alle umbrechen (kein Block breiter als 235 px).

## Befunde

### Kapitel 4

### 1. [Verbesserung] analysis-1-4-1.json · lipschitz · question, hints, solution[1], checks[2]
**Befund:** Die Frage fragt jetzt auch nach \(x^2\) auf \([-1,1]\). Der einzige Hinweis hilft aber nur beim ersten Teil. Die Frage verwendet „auf U“, ohne \(U\) und \(f\) einzuführen. solution[1] springt von der Wahl \(\delta=\varepsilon/L\) zu „\(L|x-x_0|<\varepsilon\)“. Die eigentliche Kette \(|f(x)-f(x_0)|\le L|x-x_0|<\varepsilon\) fehlt, obwohl checks[2] genau sie prüft. „Der letzte Fehler bleibt strikt unter \(\varepsilon\).“ ist als Prüfpunkt unklar. Skriptum [#def-27]: „Gibt es ein \(L\ge0\) mit \(|f(x)-f(y)|\le L|x-y|\) für alle \(x,y\in U\), so heißt \(f\) Lipschitz-stetig“.
**Korrektur:**
question: `"Sei \\(U\\subseteq\\mathbb R\\) und \\(f:U\\to\\mathbb R\\). Wann heißt \\(f\\) Lipschitz-stetig auf \\(U\\)? Wie folgt daraus die Stetigkeit in jedem \\(x_{0}\\in U\\), auch im Fall \\(L = 0\\)? Zeige außerdem, dass \\(f(x)=x^{2}\\) auf \\([-1, 1]\\) Lipschitz-stetig ist, und gib eine Konstante \\(L\\) an."`
hints anfügen: `"Für \\(x^{2}\\): Faktorisiere \\(x^{2}-y^{2}\\) und schätze den Faktor \\(|x+y|\\) auf \\([-1,1]\\) ab."`
solution[1]: `"Setze \\(y = x_{0}\\). Dann gilt \\(|f(x) - f(x_{0})| \\le L|x - x_{0}|\\) für alle \\(x\\in U\\). Für \\(L > 0\\) wähle zu \\(\\varepsilon>0\\) das \\(\\delta = \\varepsilon /L\\). Aus \\(|x - x_{0}| < \\delta\\) folgt \\(|f(x) - f(x_{0})| \\le L|x - x_{0}| < L\\delta=\\varepsilon\\)."`
checks[2]: `"Die Abschätzung endet strikt: \\(|f(x)-f(x_0)|\\le L|x-x_0|<\\varepsilon\\)."`

### 2. [Verbesserung] analysis-1-4-1.json · transfer-01 · solution[2]
**Befund:** „Beide Aussagen lassen sich auch mit derselben Methode begründen.“ Der Absatz tauscht aber die Methoden: Für \(\mathbb R\) nimmt er jetzt die \(\varepsilon\)-\(\delta\)-Definition, für \([0,\infty)\) das Folgenkriterium. „derselben Methode“ führt in die Irre. Außerdem fehlt für \(\mathbb R\) der Wert \(|f(x)-f(0)|=2\).
**Korrektur:** `"Man kann die Methoden auch tauschen. Auf \\(\\mathbb{R}\\) scheitert die \\(\\varepsilon\\)-\\(\\delta\\)-Definition etwa für \\(\\varepsilon = 1\\): Jede \\(\\delta\\)-Umgebung von 0 enthält negative Punkte \\(x\\) mit \\(|f(x)-f(0)|=2\\ge1\\). Auf \\([0,\\infty)\\) gilt für jede Folge \\(x_n\\to0\\) in der Definitionsmenge \\(f(x_n)=x_n\\to0=f(0)\\); nach dem Folgenkriterium ist die Einschränkung stetig in 0."`

### 3. [Hinweis] analysis-1-4-1.json · delta-order-quiz · options
**Befund:** In options[0].feedback („für alle x zugleich“) und options[1].feedback („ein beliebiges passendes x“) steht \(x\) außerhalb der Formelumgebung. „für alle passenden \(x\in U\)“ in options[1].label bleibt vage.
**Korrektur:** options[1].label: `"Man wählt nach \\(\\varepsilon\\) ein \\(\\delta\\), das für alle \\(x \\in U\\) mit \\(|x-x_0|<\\delta\\) gilt."`. In beiden Feedbacks `x` → `\\(x\\)`.

### 4. [Verbesserung] analysis-1-4-rest.json · uniform-limit-proof · solution[2]
**Befund:** „Erster und dritter Summand sind nach Wahl von \(N\) kleiner als \(\varepsilon/3\) …“ steht vor der Formel in solution[3]. Wer linear liest, kennt die Summanden noch nicht.
**Korrektur:** solution[2]: `"Für solche \\(x\\) zerlegen wir den Fehler mit der Dreiecksungleichung:"`. Nach der Formel (solution[3]) als neuen Absatz anfügen: `"Erster und dritter Summand sind nach Wahl von \\(N\\) kleiner als \\(\\varepsilon/3\\) (für \\(y=x\\) bzw. \\(y=x_0\\)), der zweite nach Wahl von \\(\\delta\\)."`

### 5. [Verbesserung] analysis-1-4-rest.json · compact-image-proof · solution[1]
**Befund:** In der Klammer steht: „Abgeschlossenheit folgt, weil jede konvergente Folge in \(f(K)\) eine Teilfolge mit Grenzwert in \(f(K)\) hat.“ Der entscheidende Grund fehlt: Teilfolge und Folge haben denselben Grenzwert. Die Schwesterkarte vo-4-4-kompaktheit-bwe sagt es ausdrücklich. Auch „Rückrichtung“ hat keinen Bezug.
**Korrektur:** Klammer ersetzen durch `"(Begründung der Äquivalenz in Richtung „BWE \\(\\Rightarrow\\) beschränkt und abgeschlossen“: Wäre die Menge unbeschränkt, gäbe es eine Folge mit \\(|y_n|\\ge n\\), und keine Teilfolge könnte konvergieren. Hat eine Folge in der Menge einen Grenzwert, so hat sie nach BWE eine Teilfolge mit Grenzwert in der Menge; dieser stimmt mit dem Grenzwert der ganzen Folge überein, also ist die Menge abgeschlossen.)"`

### 6. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-4-kompaktheit-bwe · question
**Befund:** „Zusatz (nicht im Skriptum): Beweise auch die Rückrichtung, wenn jede Folge eine Teilfolge mit Grenzwert in der Menge hat.“ liest sich wie eine Bedingung („beweise nur, wenn …“). Die Menge hat keinen Namen, die Lösung benutzt aber \(K\).
**Korrektur:** `"Wann heißt eine Menge \\(K\\subseteq\\mathbb R\\) oder \\(K\\subseteq\\mathbb C\\) kompakt? Welche Teilfolge muss jede Folge in \\(K\\) besitzen, und wo liegt deren Grenzwert? Begründe, wozu man die Abgeschlossenheit braucht. Zusatz (nicht im Skriptum): Zeige auch die Umkehrung: Hat jede Folge in \\(K\\) eine Teilfolge mit Grenzwert in \\(K\\), so ist \\(K\\) kompakt."`

### 7. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-4-heine-cantor-gegenpaare · solution[1]
**Befund:** Die Frage lautet: „… und warum genügt dieselbe Teilfolge von Indizes?“ Die Lösung rechnet \(|y_{n_k}-\xi|\to0\) vor, beantwortet das „warum“ aber nicht. Es fehlt der Satz, dass man für \((y_n)\) keine zweite Teilfolge auswählen muss.
**Korrektur:** nach „… \(\to0\).“ einfügen: `"Man muss für \\((y_n)\\) also keine weitere Teilfolge auswählen: Weil \\(|x_n-y_n|<1/n\\) ist, konvergiert \\(y_{n_k}\\) automatisch gegen denselben Punkt \\(\\xi\\)."`

### 8. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-5-fundamentalsatz-vollstaendig · question, solution[1]
**Befund:** In der Frage ist „Zeige, dass sein Betrag ein globales Minimum annimmt und warum dieses Minimum null sein muss“ grammatisch schief („Zeige … warum“). In solution[1] ist „Für die Abschätzung des Betrags auswärts“ unidiomatisch.
**Korrektur:** question: `"Beweise, dass jedes nichtkonstante komplexe Polynom eine Nullstelle besitzt. Zeige dazu, dass sein Betrag ein globales Minimum annimmt, und begründe, warum dieses Minimum null ist."` In solution[1] „Für die Abschätzung des Betrags auswärts setze“ → `"Um \\(|P(z)|\\) für große \\(|z|\\) abzuschätzen, setze"`.

### 9. [Hinweis] analysis-1-4-vertiefung.json · vo-4-3-wurzel-existenz · solution[3]
**Befund:** „… so wäre wegen der strengen Monotonie von \(x\mapsto x^\ell\) auf \([0,\infty)\) dann \(a=\ldots\)“: „so wäre … dann“ ist doppelt.
**Korrektur:** „auf \\([0,\\infty)\\) dann \\(a=“ → „auf \\([0,\\infty)\\) \\(a=“.

### 10. [Verbesserung] analysis-1-4-rest.json · bounded-on-compact · checks[0]; altfragen-anki.json · anki-1635953878573 · solution; anki-1635953438203 · solution[0]; altklausur-2021-01-27.json · exam-2021-01-27-2b · solution[0]
**Befund:** Hier steht „konvergiert zu“ statt „konvergiert gegen“: „Die Teilfolge konvergiert zu einem Punkt in K.“, „Beide Endpunktfolgen konvergieren zu ihrem gemeinsamen Punkt“, „konvergiert die ganze Folge zu demselben reellen Wert“, „Beide Grenzen konvergieren zum gemeinsamen Schachtelungspunkt s“. Skriptum und alle übrigen Karten schreiben „konvergiert gegen“.
**Korrektur:** jeweils „konvergiert/konvergieren zu(m)“ → „konvergiert/konvergieren gegen (den)“, z. B. `"Die Teilfolge konvergiert gegen einen Punkt in \\(K\\)."`

### Kapitel 5

### 11. [Verbesserung] analysis-1-5-vo.json · vo-5-1-cauchy-grenzwert · hints[0], solution[1], solution[2]
**Befund:** Der Hinweis spricht von „der Rückrichtung“. Die Frage legt aber keine Richtung fest („Welche Bedingung … ist gleichwertig dazu, dass \(\lim\) existiert?“). Auch die Lösung kennzeichnet die Richtungen nicht. Das Skriptum markiert sie mit „⇐“ und „⇒“ [#satz-3.11].
**Korrektur:** hints[0]: „Für die Rückrichtung:“ → `"Für die Richtung „Bedingung \\(\\Rightarrow\\) Grenzwert existiert“:"`. solution[1] beginnen mit `"„\\(\\Rightarrow\\)“: "`, solution[2] mit `"„\\(\\Leftarrow\\)“: "`.

### 12. [Verbesserung] analysis-1-5-vo.json · vo-5-1-binomialreihe-rational · solution[1]
**Befund:** „Mit dem verschobenen Binomialquotienten folgt \(\lim_{x\to0}((1+x)^s-1)/x=s\).“ Den Begriff gibt es weder im Skriptum noch in der Frage. Der Grenzwert ist auch nicht gefragt. Die gefragte Begründung „Warum muss … die positive Lösung gewählt werden?“ nennt nicht, dass es bei geradem \(q\) zwei reelle \(q\)-te Wurzeln gibt [#bem-18].
**Korrektur:** solution[1]: `"Für gerades \\(q\\) hat \\((1+x)^p>0\\) zwei reelle \\(q\\)-te Wurzeln, \\(\\pm(1+x)^{p/q}\\). Welche davon \\(B_s(x)\\) ist, entscheidet das Vorzeichen: \\(B_s(x)=B_{s/2}(x)^2\\) ist positiv, da \\(B_{s/2}(x)B_{-s/2}(x)=1\\) die Null ausschließt. Somit ist \\(B_s(x)\\) die positive \\(q\\)-te Wurzel von \\((1+x)^p\\), also \\(B_s(x)=(1+x)^s\\). (Als Folgerung erhält man aus der Potenzreihe \\(\\sum_{n\\ge0}\\binom{s}{n+1}x^n\\) auch \\(\\lim_{x\\to0}((1+x)^s-1)/x=s\\).)"`

### 13. [Verbesserung] analysis-1-5-vo.json · vo-5-2-zwei-seiten · solution[1]
**Befund:** Der Schlusssatz „Unterschiedliche einseitige Werte schließen einen gemeinsamen Grenzwert aus, denn nach dem ersten Teil …“ gehört zur Richtung „zweiseitig ⇒ einseitig gleich“. Er steht aber am Ende des Absatzes zur Gegenrichtung. Dazwischen steht die Randbemerkung zu \(a\in U\), die die Frage ausschließt.
**Korrektur:** Den Schlusssatz an das Ende von solution[0] verschieben. Den Satz „Läge \(a\) in \(U\), …“ als eigenen letzten Absatz mit `"Bemerkung: "` einleiten.

### 14. [Verbesserung] analysis-1-5-vo.json · vo-5-3-exp-eindeutigkeit · solution[0], solution[3]
**Befund:** „Setze \(w_n=n(f(z/n)-1)\to Cz=\zeta\)“ wird nur behauptet, checks[0] prüft es aber („Die Grenzwertbedingung liefert \(w_n\to Cz\)“). Das Skriptum begründet es mit \(w_n=z\cdot\frac{f(z/n)-1}{z/n}\) [#satz-3.12]. Am Ende fehlt die Zusammenfassung \(\varepsilon/2+\varepsilon/2\).
**Korrektur:** in solution[0]: `"Setze \\(w_n=n(f(z/n)-1)=z\\cdot\\frac{f(z/n)-1}{z/n}\\). Wegen \\(z/n\\to0\\) und der Grenzwertbedingung gilt \\(w_n\\to Cz=:\\zeta\\)."` In solution[3] vor „Die Differenz …“ einfügen: `"Für diese \\(n\\) ist also \\(\\bigl|f(z)-\\sum_{k\\ge0}\\zeta^k/k!\\bigr|<\\varepsilon/2+\\varepsilon/2=\\varepsilon\\)."`

### Kapitel 6

### 15. [Verbesserung] analysis-1-6-vo-a.json · vo-6-2-e-irrational · solution[1]
**Befund:** Die Lösung endet mit „\(0<R<\ldots=1/q\le1\). Widerspruch.“ Mit welcher Aussage der Widerspruch entsteht (\(R\) ganz, aber \(0<R<1\)) und was daraus folgt, steht nicht da.
**Korrektur:** „Widerspruch.“ → `"Eine ganze Zahl \\(R\\) mit \\(0<R<1\\) gibt es nicht. Dieser Widerspruch zeigt, dass \\(e\\) irrational ist."`

### 16. [Verbesserung] analysis-1-6-vo-a.json · vo-6-2-exp-auf-q-und-r · hints
**Befund:** Es gibt nur einen Hinweis, und der enthält den ganzen Beweisplan (Vorzeichen, \(\mathbb Z\), \(\mathbb Q\), Dichtheit). Damit ist er nicht schrittweise.
**Korrektur:** `["Schreibe \\(x=\\tfrac x2+\\tfrac x2\\). Was folgt daraus für das Vorzeichen von \\(f\\)?", "Berechne \\(f\\) zuerst auf \\(\\mathbb Z\\), dann auf \\(\\mathbb Q\\) über \\(f(p/q)^q=f(p)\\).", "Zwei stetige Funktionen, die auf \\(\\mathbb Q\\) übereinstimmen: Nutze, dass \\(\\mathbb Q\\) dicht in \\(\\mathbb R\\) liegt."]`

### 17. [Hinweis] analysis-1-6-vo-a.json · vo-6-3-inverse-stetig · solution[0]
**Befund:** „…, wie man durch Anwenden von \(f\) auf die Vergleichsungleichung sieht.“ ist vage.
**Korrektur:** `"Im wachsenden Fall ist auch \\(g\\) streng wachsend: Aus \\(y_1<y_2\\) und \\(g(y_1)\\ge g(y_2)\\) folgte durch Anwenden von \\(f\\) der Widerspruch \\(y_1\\ge y_2\\)."`

### 18. [Verbesserung] analysis-1-6-vo-b.json · vo-6-8-arctan-summe-korrektur (neu) · question
**Befund:** „Begründe die Korrektur um \(\pi\) …“ verrät das Ergebnis der eigentlichen Frage („Was gilt …, wenn \(st>1\)?“).
**Korrektur:** `"Seien \\(s,t>0\\). Was gilt für \\(\\arctan s+\\arctan t\\), wenn \\(st=1\\) bzw. \\(st>1\\)? Warum gilt die Formel \\(\\arctan s+\\arctan t=\\arctan\\frac{s+t}{1-st}\\) dann nicht mehr, und wie muss man sie ändern? Prüfe dein Ergebnis für \\(s=t=2\\)."`

### 19. [Verbesserung] analysis-1-6-vo-c.json · vo-6-10-wurzel-fundamentalsatz · question, solution
**Befund:** In der Frage wird \(z_0\) nicht eingeführt, die Lösung schließt aber mit „widerspricht der Minimalität von \(|P(z_0)|\)“. Die Antwort auf die erste Teilfrage („Welche Gleichung …?“) steht erst im letzten Absatz. Davor steht der ganze Widerspruchsbeweis.
**Korrektur:** In der Frage nach „betrachtet man“ einfügen: `"zu einer Minimalstelle \\(z_0\\) von \\(|P|\\) mit \\(P(z_0)\\ne0\\) "`. solution[0] und solution[1] tauschen. Der neue erste Absatz beginnt dann mit „Die Gleichung ist \\(\\alpha^k=-1/b\\) …“, der zweite mit „Damit ist \\(p(\\alpha t)=1-t^k+R(t)\\) …“.

### 20. [Verbesserung] analysis-1-6-vo-c.json · vo-6-13-exp-bild-geraden · checks[1]
**Befund:** „…, hat jeder Bildpunkt darin genau ein Urbild.“ Das „darin“ bezieht sich grammatisch auf den Streifen. Gemeint ist: Jeder Punkt von \(\mathbb C\setminus\{0\}\) hat genau ein Urbild im Streifen.
**Korrektur:** `"Jeder Punkt von \\(\\mathbb C\\setminus\\{0\\}\\) hat genau ein Urbild im Streifen; dafür ist der Streifen unten abgeschlossen und oben offen."`

### 21. [Verbesserung] analysis-1-6-vo-c.json · vo-6-14-komplexe-log-reihe · checks[0], solution[1]
**Befund:** Der Satz „Die rechte Halbebene hält die ganze Strecke im Definitionsbereich.“ lässt sich als Prüfpunkt kaum abhaken. „Hauptwinkel“ kommt im Skriptum nicht vor, dort heißt es \(\operatorname{Arg}\) bzw. Hauptzweig (§ 6.13).
**Korrektur:** checks[0]: `"Es wird begründet, dass \\(1+tz\\) für alle \\(t\\in[0,1]\\) in der rechten Halbebene und damit im Definitionsbereich des Hauptzweigs liegt."`. In solution[1] „ist der Hauptwinkel durch“ → `"ist \\(\\operatorname{Arg}(1+tz)\\) durch"`.

### 22. [Verbesserung] analysis-1-6-vo-c.json · vo-6-14-leibniz-pi · solution[0]
**Befund:** „liefert Leibniz für die Summe bis \(n=N\) die Restschranke …“ und „bringt der Grenzübergang … durch Stetigkeit eine Restschranke … bei \(x=1\)“ sind sprachlich holprig. Die Ungleichung selbst steht nicht da.
**Korrektur:** `"Für \\(0<x<1\\) liefert das Leibniz-Kriterium \\(\\bigl|\\arctan x-\\sum_{n=0}^N(-1)^n\\frac{x^{2n+1}}{2n+1}\\bigr|\\le\\frac{x^{2N+3}}{2N+3}\\). Bei festem \\(N\\) sind beide Seiten in \\(x=1\\) stetig; der Grenzübergang \\(x\\to1^-\\) gibt dieselbe Schranke mit rechter Seite \\(1/(2N+3)\\) bei \\(x=1\\). Lässt man dann \\(N\\to\\infty\\), folgt \\(\\arctan 1=\\sum_{n=0}^\\infty(-1)^n/(2n+1)\\)."`

### 23. [Hinweis] analysis-1-6-vo-c.json · mehrere Einträge · „Hauptwinkel“, „Hauptargument“
**Befund:** analysis-1-6-vo-c.json schreibt abwechselnd „Hauptwinkel“, „Hauptargument“ und „Hauptintervall“, analysis-1-6-vo-d.json · vo-6-17-area-und-arcus „Hauptargument \(t\)“. Das Skriptum benutzt \(\operatorname{Arg}\) und „Hauptzweig“.
**Korrektur:** Einheitlich „das Argument \\(\\operatorname{Arg}\\)“ schreiben, z. B. in vo-6-17-area-und-arcus solution[2] „und Hauptargument \\(t\\)“ → `"und \\(\\operatorname{Arg}(e^{it})=t\\)"`.

### 24. [Verbesserung] analysis-1-6-vo-d.json · vo-6-16-pi-naeherungsbrueche (neu) · solution[0]
**Befund:** Die Frage fordert „Welche zwei Nachkommaanteile … liegen im selben Intervall“. Die Lösung nennt nur das Paar. Die übrigen sieben Werte fehlen, also auch die Begründung, dass kein anderes Paar passt. Ohne sie können Lernende ihre Rechnung nicht vergleichen.
**Korrektur:** solution[0] beginnen mit `"Die Nachkommaanteile von \\(k\\pi\\) für \\(k=0,\\dots,8\\) sind \\(0\\), \\(0{,}1416\\), \\(0{,}2832\\), \\(0{,}4248\\), \\(0{,}5664\\), \\(0{,}7080\\), \\(0{,}8496\\), \\(0{,}9911\\), \\(0{,}1327\\). Nur zwei davon liegen im selben Achtelintervall: "` (Rest unverändert).

### 25. [Hinweis] analysis-1-6-vo-d.json · vo-6-16-kettenbruch-pi · solution[0]
**Befund:** Die Reste heißen hier \(r_j\). Im Skriptum (§ 6.16, „\(\alpha_0=\alpha-\lfloor\alpha\rfloor\)“) und in der neuen Nachbarkarte vo-6-16-pi-naeherungsbrueche heißen sie \(\alpha_j\).
**Korrektur:** \\(r_j\\) → \\(\\alpha_j\\) (alle Vorkommen in solution[0]).

### 26. [Verbesserung] analysis-1-6-vo-d.json · vo-6-17-area-und-arcus (neu) · hints[0], solution[0]
**Befund:** Der erste Hinweis gibt mit \(\log\frac{1+ix}{1-ix}=2i\arctan x\) schon die ganze Rechnung für den ersten Teil vor. „Mit dem Arcus tangens über den Logarithmus ist“ ist kein vollständiger Gedanke.
**Korrektur:** hints[0]: `"Erinnere dich, wie § 6.15 den Arcus tangens über den komplexen Logarithmus von \\(\\frac{1+ix}{1-ix}\\) ausdrückt."`. Die bisherige Formel wird hints[1], der bisherige hints[1] wird hints[2]. solution[0] Anfang: `"Mit der Darstellung \\(\\log\\big(\\frac{1+iy}{1-iy}\\big)=2i\\arctan(y)\\) aus § 6.15 gilt"`.

### 27. [Verbesserung] analysis-1-6-vo-d.json · vo-6-18-hyperbel-brennpunkte · solution[1]
**Befund:** „Umgekehrt folgt aus der Hyperbelgleichung … \(XA=|ax/\alpha+\alpha|\)“ ist nicht nachvollziehbar. Die Rechnung mit \(y^2=\beta^2(x^2/\alpha^2-1)\) fehlt.
**Korrektur:** nach „\(|x|\ge\alpha\)“ einfügen: `"Mit \\(y^2=\\beta^2(x^2/\\alpha^2-1)\\) und \\(\\beta^2=a^2-\\alpha^2\\) wird \\(XA^2=(x+a)^2+y^2=a^2x^2/\\alpha^2+2ax+\\alpha^2=(ax/\\alpha+\\alpha)^2\\), ebenso \\(XB^2=(ax/\\alpha-\\alpha)^2\\). Also"` und dann „\\(XA=|ax/\\alpha+\\alpha|,\\ XB=|ax/\\alpha-\\alpha|\\)“.

### 28. [Verbesserung] analysis-1-6-vo-d.json · vo-6-22-fuenfte-wurzeln-beispiel (neu) · hints[0], solution[0]
**Befund:** Die Frage verlangt „Ermittle dazu das Argument von \(2-i\) … mit dem Arcus cosinus“. Der erste Hinweis gibt das Ergebnis \(-\arccos(2/\sqrt5)\) direkt an. In solution[0] wird \(w\) nicht eingeführt. Die Nachbarkarte vo-6-10-wurzeln-minus-acht und das Skriptum [#bem-47] nennen das Argument \(\Phi\), hier heißt es \(\psi\).
**Korrektur:** hints[0]: `"Berechne \\(|2-i|\\). Welches Vorzeichen hat \\(\\operatorname{Im}(2-i)\\), und welche der beiden Formeln für das Argument aus § 6.22 gilt damit?"`. solution[0] beginnen mit `"Sei \\(w=2-i\\). Dann ist "`. Optional \\(\\psi\\) → \\(\\Phi\\).

### 29. [Hinweis] analysis-1-6-vo-d.json · vo-6-24-kettenlinie (neu) · checks[1]
**Befund:** „Die Parabel wird als Abschnitt der cosh-Reihe erkannt.“ Das Skriptum sagt „die ersten beiden Glieder der Reihe“, sonst „Partialsumme“.
**Korrektur:** `"Die Parabel wird als Partialsumme aus den ersten beiden Gliedern der \\(\\cosh\\)-Reihe erkannt."`

### Altfragen und Altklausur

### 30. [Verbesserung] altfragen-anki.json · anki-1635941279047 · solution[0]
**Befund:** Satz und Beweis stehen in einem Absatz. Nach „Beweis:“ werden die Voraussetzungen wiederholt („Für stetiges \(f:[a,b]\to\mathbb R\), das im Inneren differenzierbar ist, …“).
**Korrektur:** Aufteilen in solution[0] = `"Mittelwertsatz: Ist \\(f:[a,b]\\to\\mathbb R\\) stetig und auf \\((a,b)\\) differenzierbar, so gibt es \\(\\xi\\in(a,b)\\) mit \\(f'(\\xi)=\\frac{f(b)-f(a)}{b-a}\\)."` und solution[1] = `"Beweis: Setze \\(m=(f(b)-f(a))/(b-a)\\). Die Funktion …"` (Rest unverändert).

### 31. [Verbesserung] altfragen-anki.json · anki-1635942076433 · solution[0]
**Befund:** Beide Richtungen des Cauchy-Kriteriums stehen ungekennzeichnet in einem Absatz. checks[0] spricht aber von der „Richtung Konvergenz ⇒ Cauchy“.
**Korrektur:** Aufteilen in `"„Konvergent \\(\\Rightarrow\\) Cauchy“: Bei \\(a_n\\to a\\) …kleiner als \\(\\varepsilon\\)."` und `"„Cauchy \\(\\Rightarrow\\) konvergent“: Für eine Cauchy-Folge fixiere …"` (Text sonst unverändert).

### 32. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-2b · solution[1]
**Befund:** „Für \(m,n\ge N\) liegen die Endpunkte in \([a_N,b_N]\); beide Endpunktabstände sind daher kleiner als \(\varepsilon\).“ Welche Abstände gemeint sind, bleibt offen.
**Korrektur:** `"Für \\(m,n\\ge N\\) liegen \\(a_m,a_n,b_m,b_n\\) in \\([a_N,b_N]\\); daher gilt \\(|a_m-a_n|<\\varepsilon\\) und \\(|b_m-b_n|<\\varepsilon\\)."`

### 33. [Hinweis] altfragen-anki.json · anki-1635941526491 · solution[0]
**Befund:** „Es gilt \(\pi=2c\).“ Das ist die Definition von \(\pi\) [#def-36], wird aber wie eine Folgerung hingestellt.
**Korrektur:** `"Nach Definition ist \\(\\pi/2\\) die (einzige) Kosinusnullstelle in \\([0,2]\\), also \\(\\pi=2c\\)."`

### 34. [Hinweis] analysis-1-6-vo-d.json · vo-6-16-pi-naeherungsbrueche, vo-6-16-kettenbruch-pi · solution
**Befund:** Die Koeffizienten \(7,15,1,292\) und die Näherungsbrüche stehen vollständig in der Lösung von vo-6-16-kettenbruch-pi und noch einmal als Aufgabe in der neuen Karte. Wer zuerst die eine Karte sieht, kennt die Lösung der anderen.
**Korrektur:** In vo-6-16-kettenbruch-pi solution[2] die Zahlen streichen und auf die Lernbeispielkarte verweisen: `"Das Beispiel \\(\\pi\\) wird in der Karte „Gute Brüche für \\(\\pi\\)“ durchgerechnet."`

### Formeln am Handy

### 35. [Verbesserung] mehrere Dateien · abgesetzte Formeln breiter als 320 px
**Befund:** In geänderten oder neuen Feldern sind 19 abgesetzte Formeln bei 320 px breiter als das Panel (≈ 250 px) und müssen seitlich verschoben werden. Gemessene Breite in Klammern. Alle Ersatzformeln unten passen gemessen in 250 px und rendern fehlerfrei.
**Korrektur:** (JSON-Schreibweise, jeweils den Inhalt zwischen `\\[` und `\\]` ersetzen)
- analysis-1-4-1.json · continuity-definition · solution[0] (438 px): `\\begin{aligned}&\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in U:\\\\&|x-x_0|<\\delta\\\\&\\quad\\Rightarrow\\ |f(x)-f(x_0)|<\\varepsilon.\\end{aligned}`
- analysis-1-4-1.json · polynomial-proof · solution[2] (435 px): `\\begin{aligned}&|p(x)-p(x_0)|\\le C\\,|x-x_0|,\\\\ &C:=\\sum_{j=1}^{\\ell} j\\,|a_j|\\,(|x_0|+1)^{j-1}.\\end{aligned}`
- analysis-1-4-rest.json · algebra-minimum-proof · solution[1] und analysis-1-4-vertiefung.json · vo-4-5-fundamentalsatz-vollstaendig · solution[2] (je 296 px): `\\begin{aligned}&|P(z)|\\\\ &\\ge |a_n|\\left(r^n-R\\,(r^{n-1}+\\cdots+r+1)\\right)\\\\ &= |a_n|\\left(r^n-R\\,\\frac{r^n-1}{r-1}\\right)\\\\ &\\ge |a_n|\\left(r^n-\\frac{r^n-1}{2}\\right)\\\\ &\\ge \\tfrac12|a_n|\\,r^n.\\end{aligned}` (Der Text „Im dritten Schritt“ heißt dann „In der dritten Zeile“.)
- analysis-1-4-vertiefung.json · vo-4-3-wurzel-existenz · solution[1] (412 px): `\\begin{aligned}f(1+a)&=(1+a)^\\ell-a\\\\&\\ge1+\\ell a-a\\\\&=1+(\\ell-1)a\\ge1>0.\\end{aligned}`
- analysis-1-5-vo.json · vo-5-1-binomialquotient-s · solution[2] (477 px): `\\begin{aligned}&\\lim_{s\\to0}\\frac{B_s(x)-1}{s}=g(0)\\\\&=\\sum_{n=1}^\\infty\\frac{(-1)(-2)\\cdots(-(n-1))}{n!}\\,x^n\\\\&=\\sum_{n=1}^\\infty(-1)^{n-1}\\frac{x^n}{n}.\\end{aligned}`
- analysis-1-5-vo.json · vo-5-3-exp-eindeutigkeit · solution[2] (401 px): `\\begin{aligned}&f(z)-\\sum_{k=0}^\\infty\\frac{\\zeta^k}{k!}\\\\&=\\sum_{k=0}^{N}\\frac{P_{n,k}w_n^k-\\zeta^k}{k!}\\\\&\\quad+\\sum_{k=N+1}^{n}\\frac{P_{n,k}w_n^k}{k!}\\\\&\\quad-\\sum_{k=N+1}^\\infty\\frac{\\zeta^k}{k!}.\\end{aligned}`
- analysis-1-6-vo-a.json · vo-6-1-produkt-abschaetzung · solution[1] (403 px): `\\begin{aligned}&\\prod_{j=1}^{n+1}(1-x_j)\\\\&\\ge \\left(1-\\sum_{j=1}^n x_j\\right)(1-x_{n+1})\\\\&=1-\\sum_{j=1}^{n+1}x_j+x_{n+1}\\sum_{j=1}^n x_j.\\end{aligned}`
- analysis-1-6-vo-a.json · vo-6-4-logreihe-ungerade · solution[2] (303 px): `\\ln y=2\\sum_{n=0}^\\infty\\frac{1}{2n+1}\\left(\\frac{y-1}{y+1}\\right)^{2n+1}.` (\\(y>0\\) steht schon im Satz davor)
- analysis-1-6-vo-b.json · vo-6-5-euler-pythagoras · solution[1] (403 px): `\\begin{aligned}e^{ix}&=\\sum_{n=0}^\\infty(-1)^n\\frac{x^{2n}}{(2n)!}\\\\&\\quad+i\\sum_{n=0}^\\infty(-1)^n\\frac{x^{2n+1}}{(2n+1)!}\\\\&=\\cos x+i\\sin x.\\end{aligned}`
- analysis-1-6-vo-b.json · vo-6-8-arctan-summe-korrektur · solution[1] (277 px): `\\begin{aligned}&\\arctan s+\\arctan t\\\\&=\\arctan\\Big(\\frac{s+t}{1-st}\\Big)+\\pi.\\end{aligned}`
- analysis-1-6-vo-c.json · vo-6-10-wurzeln-minus-acht · solution[1] (493 px): `\\begin{aligned}z_0&=2e^{i\\pi/3}=1+i\\sqrt3,\\\\ z_1&=2e^{i\\pi}=-2,\\\\ z_2&=2e^{i5\\pi/3}=1-i\\sqrt3.\\end{aligned}`
- analysis-1-6-vo-d.json · vo-6-16-pi-naeherungsbrueche · solution[1] (447 px): `\\begin{aligned}&|7\\pi-22|\\approx0{,}0089<\\tfrac18,\\\\ &\\Big|\\pi-\\frac{22}{7}\\Big|\\approx0{,}0013<\\frac{1}{7\\cdot8}\\le\\frac{1}{49}.\\end{aligned}`
- analysis-1-6-vo-d.json · vo-6-17-area-und-arcus · solution[0] (413 px): `\\begin{aligned}\\operatorname{Artanh}(iy)&=\\tfrac12\\log\\Big(\\frac{1+iy}{1-iy}\\Big)\\\\&=\\tfrac12\\cdot2i\\arctan(y)\\\\&=i\\arctan(y).\\end{aligned}`
- analysis-1-6-vo-d.json · vo-6-22-cos-zwei-pi-fuenftel · solution[2] (455 px): `\\begin{aligned}&1+2c+4c^2-2=0\\\\ \\iff{}&4c^2+2c-1=0\\\\ \\iff{}&c=\\frac{-1\\pm\\sqrt5}{4}.\\end{aligned}`
- analysis-1-6-vo-d.json · vo-6-22-fuenfte-wurzeln-beispiel · solution[1] (292 px): `z_k=\\sqrt[10]{5}\\;e^{i\\psi/5}\\;e^{2k\\pi i/5}` und „\\(k=0,1,2,3,4\\)“ in den Text danach („für \\(k=0,\\dots,4\\), mit Betrag …“).
- altklausur-2021-01-27.json · exam-2021-01-27-4d · solution[1] (259 px): `\\frac{n+3}{n(n+1)(n+2)}\\le\\frac{4n}{n^3}=\\frac{4}{n^2}.` (Der Betrag des Glieds ist positiv, das Vorzeichen \\((-1)^{n-1}\\) kann entfallen.)
- altfragen-anki.json · anki-1636051785093 · solution[1] und analysis-1-6-vo-c.json · vo-6-15-machin-reihe · solution[2] sowie uniform-limit-proof, ln-zwei-randwert, logreihe-ungerade solution[1], sinus-positiv-kosinus-fallend: knapp passend (≤ 250 px), keine Änderung nötig.

## Zusammenfassung der Stufen

- Fehler: keine
- Verbesserungen: 27 (Nr. 1, 2, 4–8, 10–16, 18–22, 24, 26–28, 30–32, 35)
- Hinweise: 8 (Nr. 3, 9, 17, 23, 25, 29, 33, 34)
