# Didaktik und Sprache · Analysis 1b (Kapitel 4–6) und Altfragen · Runde 1

Geprüft: analysis-1-4-1.json (16), analysis-1-4-rest.json (14), analysis-1-4-vertiefung.json (7),
analysis-1-5-vo.json (17), analysis-1-6-vo-a.json (15), analysis-1-6-vo-b.json (18),
analysis-1-6-vo-c.json (16), analysis-1-6-vo-d.json (20), altfragen-anki.json (70),
altklausur-2021-01-27.json (15); zusammen 208 Einträge. Abgeglichen mit Skriptum § 4.1–4.5,
§ 5.1–5.3, § 6.1–6.24 (review/skriptum/kapitel-4.md bis kapitel-6.md) und LEARN-WORKFLOW.md
(Lernablauf, Prüfliste).
Ergebnis: 1 Fehler, 47 Verbesserungen, 4 Hinweise

Nicht wiederholt sind Punkte, die schon in `mathe-kap4-5.md`, `mathe-kap6.md`,
`abdeckung-kap4-5.md`, `abdeckung-kap6.md` und `altfragen.md` stehen. Dazu gehören:
continuity-definition, sequence-negation-quiz, transfer-01 (Klammern, Lösung Absatz 3),
uniform-limit-proof, weierstrass-test-proof, intermediate-value-theorem, bounded-on-compact,
uniform-continuity-definition („Fixpunkt“), algebra-minimum-proof checks[1], algebra-zero-proof,
vo-4-5-richtung-und-rest, vo-4-4-kompaktheit-bwe (Typ), vo-5-1-folgenkriterium-grenzwert,
vo-5-1-binomialquotient-s solution[1], vo-5-1-grenzwert-fortsetzung, vo-5-3-exp-eindeutigkeit
(Lösung), vo-6-10-wurzel-fundamentalsatz („führender Term“), vo-6-1-potenzgrenzwert-variabel
(Fall c = 0), vo-6-3-monotonie-arten, vo-6-5-euler-pythagoras, vo-6-15-machin-reihe solution[2],
vo-6-16-*, vo-6-17-area-cosh-sinh checks[1], fehlende Prüfpunkte der 26 Altfragen-Beweise,
Rolle-Frage, Hinweis zu anki-1635954376744, Titel „Grenzwert von 1/x“ sowie exam-1b und exam-4d.

## Befunde

### Kapitel 4

### 1. [Verbesserung] analysis-1-4-1.json · polynomial-proof · solution[1]
**Befund:** „Summiert mit den Beträgen der Koeffizienten ergibt sich \(|p(x)-p(x_0)|\le C|x-x_0|\) mit einer festen Konstante \(C\ge0\).“ Die Konstante wird nicht angegeben, obwohl gerade ihre Unabhängigkeit von \(x\) der Kern der Abschätzung ist (checks[1]). Das Skriptum nennt sie ausdrücklich: „\(C:=\sum_{j=1}^\ell j\,\lvert a_j\rvert\,(\lvert x_0\rvert+1)^{j-1}\)“ (Lernbeispiel „Polynome sind stetig“ nach [#satz-3.2]). Auch die Herleitung von \(|x|\le|x_0|+1\) (Dreiecksungleichung) fehlt.
**Korrektur:** solution[1] ersetzen durch zwei Absätze:
```json
"Für \\(|x - x_{0}| \\le 1\\) ist \\(|x| \\le |x - x_{0}| + |x_{0}| \\le |x_{0}| + 1\\). Die Klammer zu \\(x^{j} - x_{0}^{j}\\) besteht aus \\(j\\) Summanden vom Betrag höchstens \\((|x_{0}| + 1)^{j-1}\\). Mit der Dreiecksungleichung folgt",
"\\[|p(x)-p(x_0)|\\le C\\,|x-x_0|,\\qquad C:=\\sum_{j=1}^{l} j\\,|a_j|\\,(|x_0|+1)^{j-1}.\\]"
```
und in solution[2] am Anfang ergänzen: `"Die Konstante \\(C \\ge 0\\) hängt nur von \\(p\\) und \\(x_{0}\\) ab, nicht von \\(x\\). "`

### 2. [Verbesserung] analysis-1-4-1.json · transfer-01 · question
**Befund:** „Wie ändert sich die Stetigkeit in 0, wenn du f auf \([0,\infty\)) einschränkst? Begründe beide Antworten.“ Die Frage stellt nur eine Frage, verlangt aber „beide Antworten“. Dass zuerst die Stetigkeit der ursprünglichen Funktion auf \(\mathbb R\) zu entscheiden ist, muss man erraten. Laut LEARN-WORKFLOW (Prüfliste, Aussagekraft) soll die Transferprobe Methode und Lösung nicht verraten. Die vorgeschlagene Fassung verrät beides nicht. Sie korrigiert zugleich die unbalancierte Klammer (siehe mathe-kap4-5 Nr. 6).
**Korrektur:**
`"Eine Funktion \\(f:\\mathbb{R}\\to\\mathbb{R}\\) ist durch \\(f(x) = 2\\) für \\(x < 0\\) und \\(f(x) = x\\) für \\(x \\ge 0\\) gegeben. Ist \\(f\\) in 0 stetig? Ist die Einschränkung von \\(f\\) auf \\([0, \\infty)\\) in 0 stetig? Begründe beide Antworten."`

### 3. [Verbesserung] analysis-1-4-rest.json · zero-theorem · solution[1], checks[0]
**Befund:** Der Schluss ist für einen Beweis zu knapp: „Ihr gemeinsamer Punkt \(\xi\) ist der Grenzwert beider Endpunktfolgen. Stetigkeit liefert über die linke Folge \(f(\xi)\le0\), über die rechte \(f(\xi)\ge0\).“ Es fehlt, woher \(\xi\) kommt (Intervallschachtelung) und dass das Folgenkriterium die Grenzwerte \(f(a_n)\to f(\xi)\) liefert. Das Skriptum schreibt \(f(\xi)=\lim f(a_n)\le0\) und \(f(\xi)=\lim f(b_n)\ge0\) „nach Satz 3.1“ [#satz-3.5]. Der Prüfpunkt „Vorzeicheninvariante und schrumpfende Längen.“ ist kein Satz und nicht ohne Weiteres prüfbar.
**Korrektur:** solution[1] ersetzen durch zwei Absätze:
```json
"So entstehen Intervalle \\(I_n=[a_n,b_n]\\) mit \\(I_0\\supseteq I_1\\supseteq\\cdots\\), \\(f(a_n)<0<f(b_n)\\) und Länge \\(2^{-n}(b-a)\\to0\\). Nach dem Prinzip der Intervallschachtelung gibt es genau einen Punkt \\(\\xi\\) in allen \\(I_n\\), und es gilt \\(a_n\\to\\xi\\) sowie \\(b_n\\to\\xi\\).",
"Da \\(f\\) in \\(\\xi\\) stetig ist, liefert das Folgenkriterium \\(f(\\xi)=\\lim f(a_n)\\le0\\) und \\(f(\\xi)=\\lim f(b_n)\\ge0\\). Also ist \\(f(\\xi)=0\\). Wegen \\(f(a)\\ne0\\ne f(b)\\) ist \\(\\xi\\ne a\\) und \\(\\xi\\ne b\\), also \\(\\xi\\in(a,b)\\)."
```
checks[0]: `"Jedes Teilintervall hat links einen negativen und rechts einen positiven Funktionswert, und die Längen halbieren sich."`

### 4. [Verbesserung] analysis-1-4-rest.json · algebra-minimum-proof · solution[0], solution[1], solution[2]
**Befund:** (a) „Bei \(R=0\) gilt \(P(z)=a_nz^n\), also liegt das Minimum bei null.“ Unklar ist, ob die Stelle oder der Wert null ist. Gemeint ist beides. (b) Die Kette springt von \(r^n-R\frac{r^n-1}{r-1}\) direkt zu \(\tfrac12 r^n\). Der entscheidende Schritt \(r-1\ge2R\) (Skriptum [#lem-5]: „wobei \(\lvert z\rvert-1\ge2R\) verwendet wurde“) und die erste Abschätzung mit der Dreiecksungleichung fehlen. (c) „Wähle die kompakte Kreisscheibe so groß, dass außerhalb \(|P(z)|>|P(0)|\) gilt“ sagt nicht, wie der Radius zu wählen ist.
**Korrektur:**
solution[0]: `"Für \\(P(z)=\\sum_{j=0}^n a_jz^j\\) mit \\(a_n\\ne0\\) und \\(n\\ge1\\) setze \\(R=\\max_{0\\le j<n}|a_j/a_n|\\). Bei \\(R=0\\) gilt \\(P(z)=a_n z^n\\); dann nimmt \\(|P|\\) in \\(z=0\\) das Minimum \\(0\\) an. Für \\(R>0\\) und \\(r=|z|\\ge2R+1\\) liefern Dreiecksungleichung und geometrische Summe"`
solution[1]: `"\\[\\begin{aligned}|P(z)|&\\ge |a_n|\\left(r^n-R\\,(r^{n-1}+\\cdots+r+1)\\right)\\\\ &= |a_n|\\left(r^n-R\\,\\frac{r^n-1}{r-1}\\right)\\\\ &\\ge |a_n|\\left(r^n-\\frac{r^n-1}{2}\\right)\\\\ &\\ge \\tfrac12|a_n|\\,r^n.\\end{aligned}\\]"`
solution[2]: `"Im dritten Schritt wurde \\(r-1\\ge2R\\) benutzt. Wähle nun \\(R'\\ge2R+1\\) so groß, dass \\(\\tfrac12|a_n|R'^n>|P(0)|\\). Für \\(|z|\\ge R'\\) gilt dann \\(|P(z)|>|P(0)|\\). Auf der kompakten Kreisscheibe \\(|z|\\le R'\\) nimmt die stetige reellwertige Funktion \\(|P|\\) nach dem Satz vom Minimum und Maximum ein Minimum an. Weil \\(0\\) in der Kreisscheibe liegt, ist dieses Minimum höchstens \\(|P(0)|\\) und damit kleiner oder gleich allen Werten \\(|P(z)|\\), \\(z\\in\\mathbb C\\)."`

### 5. [Verbesserung] analysis-1-4-rest.json · compact-image-proof · question
**Befund:** „Zeige mit der Bolzano-Weierstraß-Eigenschaft, dass das stetige Bild einer kompakten Menge kompakt ist.“ Die Frage nennt weder \(f\) noch \(K\) und auch keinen Definitionsbereich. Die Lösung benutzt \(f\), \(K\) und Urbilder in \(K\). Skriptum [#bem-14]: „Sei \(U\subseteq\mathbb R\) oder \(\mathbb C\), \(K\subseteq U\) kompakt und \(f:U\to\mathbb R\) (oder \(\mathbb C\)) stetig.“
**Korrektur:** `"Sei \\(U\\subseteq\\mathbb R\\) oder \\(U\\subseteq\\mathbb C\\), \\(K\\subseteq U\\) kompakt und \\(f:U\\to\\mathbb R\\) (oder \\(\\mathbb C\\)) stetig. Zeige mit der Bolzano-Weierstraß-Eigenschaft, dass \\(f(K)\\) kompakt ist."`

### 6. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-2-punktweiser-grenzwert · solution
**Befund:** (a) „Sie ist dort unstetig.“ Gemeint ist die Stelle \(1\). Das Wort „dort“ bezieht sich aber auf „auf \([0,1)\)“, wo die Grenzfunktion stetig ist. (b) Die zweite Frage („Welche stärkere Art der Konvergenz …?“) wird nur indirekt beantwortet („Wäre die Konvergenz gleichmäßig …“). Das Wort „gleichmäßige Konvergenz“ als Antwort und der Schluss „also nicht gleichmäßig“ fehlen. (c) Das Gegenbeispiel endet bei „\(f_n(x_n)=1/2\)“, ohne den Abstand \(\sup|f_n-f|\ge1/2\) festzuhalten.
**Korrektur:**
solution[0]: `"Für jedes feste \\(x\\in[0,1)\\) gilt \\(x^n\\to0\\); für \\(x=1\\) gilt \\(x^n=1\\). Die Grenzfunktion \\(f\\) ist also auf \\([0,1)\\) gleich \\(0\\) und hat in \\(1\\) den Wert \\(1\\). Sie ist in \\(1\\) unstetig, denn \\(y_k=1-1/k\\to1\\), aber \\(f(y_k)=0\\not\\to1=f(1)\\)."`
solution[1]: `"Die gesuchte stärkere Konvergenzart ist die gleichmäßige Konvergenz: Der gleichmäßige Grenzwert stetiger Funktionen ist stetig (Satz 3.3). Jedes \\(f_n\\) ist ein Polynom und damit stetig. Da \\(f\\) unstetig ist, konvergiert \\((f_n)\\) nicht gleichmäßig. Direkt sieht man das am Punkt \\(x_n=(1/2)^{1/n}\\in(0,1)\\): Dort gilt \\(f_n(x_n)=1/2\\) und \\(f(x_n)=0\\), also \\(\\sup_{x\\in[0,1]}|f_n(x)-f(x)|\\ge1/2\\) für jedes \\(n\\)."`

### 7. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-4-kompaktheit-bwe · solution[0], solution[1]
**Befund:** „In der Mitschrift ist \(K\) kompakt, wenn …“ wirkt wie eine Quellenangabe statt einer Definition. „Gelte umgekehrt das Teilfolgenkriterium.“ verwendet einen Begriff, der weder in der Frage noch im Skriptum vorkommt. Das Skriptum nennt die Eigenschaft „Bolzano–Weierstraß-Eigenschaft (BWE)“ [#def-29]. (Typ und Frage behandelt abdeckung-kap4-5 Nr. 12.)
**Korrektur:**
solution[0] Anfang: `"Nach Definition 29 heißt \\(K\\) kompakt, wenn \\(K\\) beschränkt und abgeschlossen ist."` (Rest unverändert)
solution[1] Anfang: `"Gelte umgekehrt die Bolzano-Weierstraß-Eigenschaft: Jede Folge in \\(K\\) hat eine Teilfolge, die gegen einen Punkt von \\(K\\) konvergiert."` (Rest unverändert)

### 8. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-4-bild-eines-intervalls · solution
**Befund:** (a) Grammatik: „Sind \(m=M\), ist das Bild …“. (b) „auf dem Intervall zwischen ihnen liegen die Endwerte \(m\) und \(M\)“ ist unverständlich. Gemeint ist: An den Endpunkten dieses Intervalls nimmt \(f\) die Werte \(m\) und \(M\) an. (c) „Extremwertsatz“ heißt im Skriptum „Satz vom Minimum und Maximum“ [#satz-3.8]. (d) checks[0] verlangt „Beide Inklusionen“. Die Lösung benennt sie aber nicht als Inklusionen.
**Korrektur:**
solution[0]: `"Nach dem Satz vom Minimum und Maximum (Satz 3.8) gibt es \\(x_{\\min},x_{\\max}\\in[a,b]\\) mit \\(m=f(x_{\\min})\\le f(x)\\le f(x_{\\max})=M\\) für alle \\(x\\in[a,b]\\). Also gilt \\(f([a,b])\\subseteq[m,M]\\)."`
solution[1]: `"Ist \\(m=M\\), so ist \\(f\\) konstant und das Bild ist \\(\\{m\\}=[m,m]\\). Andernfalls sei \\(J\\) das abgeschlossene Intervall mit den Endpunkten \\(x_{\\min}\\) und \\(x_{\\max}\\), in welcher Reihenfolge auch immer. \\(f\\) ist auf \\(J\\) stetig und nimmt an den Endpunkten von \\(J\\) die Werte \\(m\\) und \\(M\\) an. Der Zwischenwertsatz liefert zu jedem \\(y\\in[m,M]\\) ein \\(\\xi\\in J\\subseteq[a,b]\\) mit \\(f(\\xi)=y\\). Also gilt \\([m,M]\\subseteq f([a,b])\\) und insgesamt \\(f([a,b])=[m,M]\\)."`

### 9. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-4-heine-cantor-gegenpaare · title, solution[1]
**Befund:** Der Titel „Den entscheidenden Doppelfolgen-Schritt rekonstruieren“ benutzt „Doppelfolge“ falsch. Der Begriff steht üblicherweise für \((a_{mn})_{m,n}\). Gemeint sind zwei Folgen \((x_n)\), \((y_n)\). Außerdem nennt der Titel das Thema nicht. Die Lösung endet mit „Ihr Abstand geht gegen null trotz der festen Untergrenze \(\varepsilon_0\).“ Dass dies der gesuchte Widerspruch ist, wird nicht ausgesprochen.
**Korrektur:** title: `"Gleichmäßige Stetigkeit auf Kompakta: die beiden Gegenfolgen"`. Letzter Satz von solution[1]: `"Also gilt \\(|f(x_{n_k})-f(y_{n_k})|\\to0\\), im Widerspruch zu \\(|f(x_{n_k})-f(y_{n_k})|\\ge\\varepsilon_0>0\\) für alle \\(k\\)."`

### 10. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-5-fundamentalsatz-vollstaendig · solution[1], solution[2], solution[3], solution[5], checks[0]
**Befund:** Es gibt dieselben Lücken wie in Befund 4. Hinzu kommt: „also ist null eine Nullstelle“ (unklar: Stelle oder Wert). „Wähle mithilfe einer komplexen \(k\)-ten Wurzel \(\alpha\) mit \(b\alpha^k=-1\).“ ist grammatisch unvollständig, es fehlt das Objekt „ein \(\alpha\)“. checks[0] „Die Abschätzung am Rand …“ ist irreführend. Abgeschätzt wird außerhalb einer großen Kreisscheibe, nicht am Rand.
**Korrektur:** solution[1]: im Satz „Für \(R=0\) …“ statt „also ist null eine Nullstelle“: `"also ist \\(z=0\\) eine Nullstelle"`. solution[2] und solution[3] wie solution[1] und solution[2] in Befund 4 ersetzen. solution[5] Anfang: `"Wähle mithilfe einer komplexen \\(k\\)-ten Wurzel von \\(-1/b\\) ein \\(\\alpha\\) mit \\(b\\alpha^k=-1\\)."` checks[0]: `"Die Abschätzung für große \\(|z|\\) erklärt, warum man den Satz vom Minimum und Maximum auf einer kompakten Kreisscheibe anwenden darf."`

### Kapitel 5

### 11. [Verbesserung] analysis-1-5-vo.json · vo-5-1-eindeutigkeit-grenzwert · question
**Befund:** „Zeige mit der Dreiecksungleichung, dass ein Funktionsgrenzwert an einem Häufungspunkt eindeutig ist.“ Funktion, Definitionsbereich und die beiden Kandidaten werden nicht eingeführt. Die Lösung beginnt mit \(w_1\ne w_2\) und „den beiden zugehörigen Radien“. Skriptum [#bem-16]: „Es kann höchstens einen Wert \(w_0\) mit dieser Eigenschaft geben.“
**Korrektur:** `"Sei \\(f:U\\to\\mathbb R\\) (oder \\(\\mathbb C\\)) und \\(x_0\\) ein Häufungspunkt von \\(U\\). Angenommen, \\(w_1\\) und \\(w_2\\) erfüllen beide die Grenzwertbedingung für \\(x\\to x_0\\). Zeige mit der Dreiecksungleichung, dass \\(w_1=w_2\\) gilt. Wo benötigst du, dass \\(x_0\\) ein Häufungspunkt ist?"`

### 12. [Verbesserung] analysis-1-5-vo.json · vo-5-1-cauchy-grenzwert · hints[0], solution[2]
**Befund:** Hinweis 1 „Beginne mit den Gliedern einer Folge zu \(x_0\).“ ist unklar. Gemeint ist eine Folge in \(U\), die gegen \(x_0\) konvergiert. In der Lösung fehlt, warum es eine solche Folge gibt. Das Skriptum begründet es: „Da \(x_0\) Häufungspunkt von \(U\) ist, gibt es eine Folge …“ [#satz-3.11]. „Für große \(m,n\) liefert die Bedingung kleine Abstände“ ist für einen Beweis zu vage. Das Skriptum wählt \(N\) mit \(|x_n-x_0|<\delta\) für \(n\ge N\).
**Korrektur:**
hints[0]: `"Der Vergleich betrifft zwei Bildwerte aus derselben kleinen Umgebung von \\(x_0\\). Für die Rückrichtung: Wähle eine Folge in \\(U\\), die gegen \\(x_0\\) konvergiert. Warum gibt es eine solche Folge, und was sagt die Bedingung über ihre Bildfolge?"`
solution[2]: `"Gelte die Bedingung. Da \\(x_0\\) ein Häufungspunkt von \\(U\\) ist, gibt es eine Folge \\(x_n\\in U\\) mit \\(x_n\\to x_0\\). Zu \\(\\varepsilon>0\\) sei \\(\\delta\\) wie in der Bedingung und \\(N\\) so, dass \\(|x_n-x_0|<\\delta\\) für alle \\(n\\ge N\\). Für \\(m,n\\ge N\\) folgt \\(|f(x_m)-f(x_n)|<\\varepsilon\\). Also ist \\((f(x_n))\\) eine Cauchy-Folge. Sie konvergiert, weil \\(\\mathbb R\\) beziehungsweise \\(\\mathbb C\\) vollständig ist, gegen einen Wert \\(w_0\\)."`

### 13. [Verbesserung] analysis-1-5-vo.json · vo-5-1-binomialreihe-rational · hints, solution[0]
**Befund:** Der einzige Hinweis „Verwende \(B_uB_v=B_{u+v}\) und setze einmal \(u=v=s/2\).“ hilft nur beim Nebenschritt (Wahl der positiven Wurzel). Für den Hauptschritt \(B_s(x)^q=B_p(x)\) gibt es keinen Hinweis. Das Wort „Vandermonde“ steht nur im Titel, die Lösung spricht von „der Produktformel“, ohne sie zu nennen.
**Korrektur:**
hints: `["Wende die Produktformel \\(B_uB_v=B_{u+v}\\) (Vandermonde) \\(q\\)-mal mit \\(u=v=s\\) an. Was ist \\(B_s(x)^q\\)?", "Für die Wahl der Wurzel: Schreibe \\(B_s=B_{s/2}^2\\) und überlege, warum \\(B_{s/2}(x)\\) eine von null verschiedene reelle Zahl ist."]`
solution[0] Anfang: `"Aus der Produktformel \\(B_uB_v=B_{u+v}\\) (Vandermonde-Identität) folgt \\(B_s(x)^q=B_{qs}(x)=B_p(x)\\)."` (Rest unverändert)

### 14. [Verbesserung] analysis-1-5-vo.json · vo-5-1-binomialquotient-s · solution[0]
**Befund:** „Für \(|s|\le1\) gilt \(|s-j|\le j+1\); deshalb ist der Betrag jedes Summanden höchstens \(|x|^n\).“ Der entscheidende Zwischenschritt fehlt. Erst \(\prod_{j=1}^{n-1}(j+1)=n!\) hebt die Fakultät im Nenner auf. Skriptum (Absatz „Fixiertes \(x\), variables \(s\)“ in § 5.1): „\(\lvert (s-1)\cdots(s-n+1)\rvert\le2\cdot3\cdots n=n!\)“. Ebenso fehlt die Rechnung, die beim Einsetzen von \(s=0\) den Wert \((-1)^{n-1}/n\) liefert. (Den fehlenden Schluss zum Grenzwert behandelt mathe-kap4-5 Nr. 16.)
**Korrektur:** solution[0]:
`"Für \\(s\\ne0\\) kürzt man den Faktor \\(s\\) aus \\(\\binom{s}{n}=\\frac{s(s-1)\\cdots(s-n+1)}{n!}\\) und erhält die Reihe \\(\\sum_{n=1}^\\infty\\frac{\\prod_{j=1}^{n-1}(s-j)}{n!}x^n\\), mit leerem Produkt für \\(n=1\\). Für \\(|s|\\le1\\) gilt \\(|s-j|\\le j+1\\), also \\(\\bigl|\\prod_{j=1}^{n-1}(s-j)\\bigr|\\le2\\cdot3\\cdots n=n!\\). Deshalb ist der Betrag jedes Summanden höchstens \\(|x|^n\\)."`
In solution[1] nach „Einsetzen von \(s=0\) …“ ergänzen: `" Dabei ist \\(\\frac{(-1)(-2)\\cdots(-(n-1))}{n!}=\\frac{(-1)^{n-1}(n-1)!}{n!}=\\frac{(-1)^{n-1}}{n}\\)."`

### 15. [Verbesserung] analysis-1-5-vo.json · vo-5-2-zwei-seiten · solution[1]
**Befund:** checks[0] verlangt „Der Beweis verwendet ausdrücklich \(a\notin U\).“ Die Lösung erwähnt \(a\notin U\) aber nirgends. Der Satz „Jeder Punkt aus \(U\) in dieser Umgebung liegt entweder links oder rechts von \(a\)“ benutzt es nur stillschweigend. Damit ist der Prüfpunkt an der Lösung nicht überprüfbar. Ohne \(a\notin U\) müsste nach der VO-Definition (Def. 32 umfasst \(x=x_0\), [#def-32]) zusätzlich \(f(a)=w\) gelten. Auch die Rückrichtung „Unterschiedliche einseitige Werte schließen einen gemeinsamen Grenzwert aus“ bleibt unbegründet.
**Korrektur:** solution[1]:
`"Haben beide Seiten den Grenzwert \\(w\\), wähle zu \\(\\varepsilon>0\\) die Radien \\(\\delta_-\\) (links) und \\(\\delta_+\\) (rechts) und setze \\(\\delta=\\min(\\delta_-,\\delta_+)\\). Wegen \\(a\\notin U\\) liegt jeder Punkt \\(x\\in U\\) mit \\(|x-a|<\\delta\\) entweder in \\((a-\\delta,a)\\) oder in \\((a,a+\\delta)\\), also gilt \\(|f(x)-w|<\\varepsilon\\). Läge \\(a\\) in \\(U\\), müsste zusätzlich \\(|f(a)-w|<\\varepsilon\\) für jedes \\(\\varepsilon\\) gelten, also \\(f(a)=w\\). Unterschiedliche einseitige Werte schließen einen gemeinsamen Grenzwert aus, denn nach dem ersten Teil wäre dieser links und rechts zugleich der einseitige Grenzwert."`

### 16. [Verbesserung] analysis-1-5-vo.json · vo-5-2-grenzwert-varianten · question
**Befund:** Die Frage ist ein einziger Satz mit vier Teilaufgaben und eingeschobenen Voraussetzungen („Formuliere die Bedingungen für … bei \(x\to a\) beziehungsweise bei rechtsseitiger Annäherung an \(a\) durch Punkte von \(U\), für … und für …“). Am Handy im Hochformat ist sie schwer zu überblicken, und welche Voraussetzung zu welchem Teil gehört, ist schwer zuzuordnen. Die Lösung hat dagegen vier klar getrennte Absätze.
**Korrektur:**
`"Sei \\(f:U\\to\\mathbb R\\) mit \\(U\\subseteq\\mathbb R\\). Formuliere mit Quantoren: (1) \\(f(x)\\to+\\infty\\) für \\(x\\to a\\), wobei Punkte aus \\(U\\setminus\\{a\\}\\) beliebig nahe an \\(a\\) liegen; (2) \\(f(x)\\to+\\infty\\) für \\(x\\downarrow a\\), wobei Punkte aus \\(U\\) beliebig nahe rechts von \\(a\\) liegen; (3) \\(f(x)\\to w\\in\\mathbb R\\) für \\(x\\to+\\infty\\); (4) \\(f(x)\\to+\\infty\\) für \\(x\\to+\\infty\\). In (3) und (4) sei \\(U\\) nach oben unbeschränkt."`

### 17. [Verbesserung] analysis-1-5-vo.json · vo-5-2-summenregel · question
**Befund:** „Seien \(f\) und \(g\) auf derselben Menge definiert und hätten sie am Häufungspunkt \(a\) endliche Grenzwerte \(A\) und \(B\).“ Der Konjunktiv „hätten sie“ ist hier grammatisch unpassend. Außerdem ist unklar, wessen Häufungspunkt \(a\) ist.
**Korrektur:** `"Seien \\(f,g:U\\to\\mathbb R\\) (oder \\(\\mathbb C\\)) und \\(a\\) ein Häufungspunkt von \\(U\\). Es gelte \\(\\lim_{x\\to a}f(x)=A\\) und \\(\\lim_{x\\to a}g(x)=B\\) mit endlichen \\(A,B\\). Bestimme und begründe die Grenzwerte von \\(f+g\\) und \\(f-g\\) für \\(x\\to a\\)."`

### 18. [Verbesserung] analysis-1-5-vo.json · vo-5-3-funktionalgleichung-normierung · solution
**Befund:** (a) solution[0]: „Eine Nullstelle \(s_0\) würde \(f(s)=\dots=0\) für jedes \(s\) liefern. Damit ist \(f(s)\ne0\).“ Der Widerspruch zu \(f\not\equiv0\) wird nicht ausgesprochen. (b) solution[1]: „in einer genügend kleinen punktierten Umgebung“ nennt weder \(\varepsilon=1\) noch \(\delta\). (c) solution[2]: „Die Abschätzung an null liefert also für genügend nahe \(s\) die Stetigkeit an \(s_0\).“ Die eigentliche Ungleichung fehlt. Das Skriptum § 5.3 zeigt sie: „\(\lvert f(s)-f(s_0)\rvert\le\lvert f(s_0)\rvert(\lvert C\rvert+1)\lvert s-s_0\rvert\) (\(\lvert s-s_0\rvert<\delta\))“.
**Korrektur:**
solution[0]: `"Eine Nullstelle \\(s_0\\) würde \\(f(s)=f(s-s_0)f(s_0)=0\\) für jedes \\(s\\) liefern, im Widerspruch zu \\(f\\not\\equiv0\\). Also ist \\(f(s)\\ne0\\) für alle \\(s\\). Aus \\(f(s)=f(s+0)=f(s)f(0)\\) folgt nach Kürzen von \\(f(s)\\ne0\\) die Gleichung \\(f(0)=1\\)."`
solution[1]: `"Zu \\(\\varepsilon=1\\) gibt es \\(\\delta>0\\) mit \\(|(f(s)-1)/s-C|<1\\) für \\(0<|s|<\\delta\\). Daraus folgt \\(|(f(s)-1)/s|\\le|C|+1\\), also \\(|f(s)-1|\\le(|C|+1)|s|\\) für \\(|s|<\\delta\\); bei \\(s=0\\) gilt das wegen \\(f(0)=1\\)."`
solution[2]: `"Für jedes feste \\(s_0\\) und \\(|s-s_0|<\\delta\\) gilt \\(|f(s)-f(s_0)|=|f(s_0)|\\,|f(s-s_0)-1|\\le|f(s_0)|(|C|+1)|s-s_0|\\). Die rechte Seite geht für \\(s\\to s_0\\) gegen \\(0\\), also ist \\(f\\) in \\(s_0\\) stetig."`

### 19. [Verbesserung] analysis-1-5-vo.json · vo-5-3-exp-eindeutigkeit · title
**Befund:** Der Titel „Eindeutigkeit ohne unzulässigen Summengrenzübergang“ ist Jargon. Wer den Eintrag in der Liste sieht, erkennt nicht, dass es um die Eindeutigkeit in Satz 3.12 geht. „Unzulässiger Summengrenzübergang“ ist kein Begriff aus dem Skriptum.
**Korrektur:** `"Eindeutigkeit der Exponentialfunktion aus Funktionalgleichung und Grenzwertbedingung"`

### Kapitel 6

### 20. [Verbesserung] analysis-1-6-vo-a.json · vo-6-1-gleichmaessig-wandernde-stelle · solution
**Befund:** Der Hinweis rät „Füge \(g(z_n)\) ein“, die Lösung schreibt die Zerlegung aber nie hin. Es fehlen „Sei \(\varepsilon>0\)“ und die Angabe, woher die Stetigkeit von \(g\) kommt (Satz 3.3). Die Indizes bleiben namenlos („einen Index“, „dem größeren der beiden Indizes“).
**Korrektur:**
solution[0]: `"Sei \\(\\varepsilon>0\\). Nach der Dreiecksungleichung gilt \\(|g_n(z_n)-g(z)|\\le|g_n(z_n)-g(z_n)|+|g(z_n)-g(z)|\\). Als gleichmäßiger Grenzwert stetiger Funktionen ist \\(g\\) stetig (Satz 3.3). Wegen \\(z_n\\to z\\) gibt es daher \\(N_1\\) mit \\(|g(z_n)-g(z)|<\\varepsilon/2\\) für \\(n\\ge N_1\\)."`
solution[1]: `"Wegen der gleichmäßigen Konvergenz gibt es \\(N_2\\) mit \\(|g_n(w)-g(w)|<\\varepsilon/2\\) für alle \\(n\\ge N_2\\) und alle \\(w\\in U\\), insbesondere für \\(w=z_n\\). Für \\(n\\ge\\max(N_1,N_2)\\) folgt \\(|g_n(z_n)-g(z)|<\\varepsilon\\)."`

### 21. [Verbesserung] analysis-1-6-vo-a.json · vo-6-1-produkt-abschaetzung · question, solution[0], solution[2]
**Befund:** Nur der Titel sagt „per Induktion“. Der Titel ist beim eigenständigen Versuch aber nicht unbedingt im Blick. „Induktionsschranke“ ist kein üblicher Begriff. Induktionsanfang und -schritt sind nicht gekennzeichnet, und der Schluss „gilt für \(n+1\)“ fehlt.
**Korrektur:**
question: `"Zeige durch Induktion nach \\(n\\): Für \\(x_1,\\ldots,x_n\\in[0,1]\\) gilt \\(\\prod_{j=1}^n(1-x_j)\\ge 1-\\sum_{j=1}^n x_j\\)."`
solution[0]: `"Induktionsanfang \\(n=1\\): Es gilt Gleichheit. Induktionsschritt: Wegen \\(1-x_{n+1}\\ge0\\) darf man die Ungleichung aus der Induktionsvoraussetzung mit diesem Faktor multiplizieren. Es folgt"`
solution[2]: `"Der letzte Summand ist als Produkt nichtnegativer Zahlen nichtnegativ. Damit gilt die Behauptung für \\(n+1\\)."`

### 22. [Verbesserung] analysis-1-6-vo-a.json · vo-6-1-potenzgrenzwert-variabel · solution[0]
**Befund:** „Wähle \(M>0\) mit \(|w_n|,|\zeta|\le M\).“ Warum es ein solches \(M\) gibt, bleibt offen (konvergente Folgen sind beschränkt). Der Schritt zu „höchstens \(\frac{M^2}{2n}\sum_\ell M^\ell/\ell!\)“ wird ohne die Indexverschiebung behauptet, an der Lernende typischerweise hängen bleiben. (Den Fall \(c=0\) behandelt mathe-kap6 Nr. 2.)
**Korrektur:** In solution[0] den ersten Satz ersetzen durch `"Konvergente Folgen sind beschränkt; wähle daher \\(M>0\\) mit \\(|w_n|\\le M\\) für alle \\(n\\) und \\(|\\zeta|\\le M\\)."` Den letzten Satz ersetzen durch `"Der Betrag des Fehlers beim Ersetzen der Faktoren durch \\(1\\) ist somit höchstens \\(\\sum_{k=2}^n\\frac{M^k}{k!}\\cdot\\frac{k(k-1)}{2n}=\\frac{M^2}{2n}\\sum_{k=2}^n\\frac{M^{k-2}}{(k-2)!}\\le\\frac{M^2}{2n}\\sum_{\\ell=0}^\\infty\\frac{M^\\ell}{\\ell!}\\) und geht gegen null."`

### 23. [Verbesserung] analysis-1-6-vo-a.json · vo-6-2-e-irrational · solution[0]
**Befund:** „Aus der Reihe für \(e\) folgt \(p(q-1)!=\sum_{k=0}^q q!/k!+R\)“. Der Schritt „mit \(q!\) multiplizieren“ wird nicht genannt, obwohl die Frage genau danach fragt („nach Multiplikation mit \(q!\)“). Woher \(p(q-1)!\) kommt, muss man rekonstruieren.
**Korrektur:** `"Sei \\(e=p/q\\) mit \\(p,q\\in\\mathbb N\\). Multipliziere \\(e=\\sum_{k\\ge0}1/k!\\) mit \\(q!\\): Links steht \\(q!\\,p/q=p\\,(q-1)!\\), rechts \\(\\sum_{k=0}^{q}q!/k!+R\\) mit \\(R=\\sum_{k=q+1}^\\infty q!/k!\\). Die linke Seite und jede Zahl \\(q!/k!\\) mit \\(k\\le q\\) sind ganz, also ist auch \\(R\\) eine ganze Zahl."`

### 24. [Verbesserung] analysis-1-6-vo-a.json · vo-6-2-exp-auf-q-und-r · hints[0], solution
**Befund:** Hinweis 1 „Werte \(f(x)\) an zwei Halben aus.“ ist unverständlich. Gemeint ist \(f(x)=f(x/2)^2\). In solution[0] fehlt bei „Aus \(f(1)=f(1)f(0)\) folgt \(f(0)=1\)“ die Begründung \(f(1)=e\ne0\). solution[1] behauptet „Zwei stetige Funktionen, die auf dem dichten \(\mathbb Q\) übereinstimmen, stimmen auf \(\mathbb R\) überein“, ohne Begründung. checks[1] verlangt aber genau diese Begründung („nutzt Dichtheit und Stetigkeit“).
**Korrektur:**
hints[0]: `"Schreibe \\(x=\\tfrac x2+\\tfrac x2\\), um das Vorzeichen von \\(f\\) zu bestimmen. Berechne dann \\(f\\) auf \\(\\mathbb Z\\) und auf \\(\\mathbb Q\\), und nutze zum Schluss, dass \\(\\mathbb Q\\) dicht in \\(\\mathbb R\\) liegt."`
solution[0] Anfang: `"Aus \\(e=f(1)=f(1+0)=f(1)f(0)\\) und \\(e\\ne0\\) folgt \\(f(0)=1\\)."` (Rest unverändert)
solution[1] letzter Satz: `"Zwei stetige Funktionen, die auf \\(\\mathbb Q\\) übereinstimmen, stimmen auf \\(\\mathbb R\\) überein: Zu \\(x\\in\\mathbb R\\) wähle rationale \\(r_n\\to x\\); nach dem Folgenkriterium gilt \\(f(x)=\\lim f(r_n)=\\lim\\exp(r_n)=\\exp(x)\\)."`

### 25. [Verbesserung] analysis-1-6-vo-a.json · vo-6-3-inverse-stetig · solution[1]
**Befund:** „Sei \(x_0=g(y_0)\) innerer Punkt.“ Es fehlt, wovon \(x_0\) innerer Punkt ist (von \(I\)). Der Schluss von \(f(x_0-\eta)<y<f(x_0+\eta)\) auf \(|g(y)-x_0|<\eta\) benutzt, dass \(g\) streng wächst. Das wird nicht gesagt, obwohl es in solution[0] gerade gezeigt wurde.
**Korrektur:** `"Sei \\(f\\) streng wachsend, \\(y_0\\in J\\) und \\(x_0=g(y_0)\\) ein innerer Punkt von \\(I\\). Zu \\(\\varepsilon>0\\) wähle \\(0<\\eta<\\varepsilon\\) so klein, dass \\(x_0\\pm\\eta\\in I\\). Wegen der strengen Monotonie sind \\(y_0-f(x_0-\\eta)\\) und \\(f(x_0+\\eta)-y_0\\) positiv; wähle \\(\\delta\\) als ihr Minimum. Aus \\(y\\in J\\) und \\(|y-y_0|<\\delta\\) folgt \\(f(x_0-\\eta)<y<f(x_0+\\eta)\\). Da \\(g\\) streng wächst, folgt \\(x_0-\\eta<g(y)<x_0+\\eta\\), also \\(|g(y)-x_0|<\\eta<\\varepsilon\\)."`

### 26. [Verbesserung] analysis-1-6-vo-a.json · vo-6-3-exp-log-wachstum · solution[0]
**Befund:** „Bei \(x>0\) sind alle Reihenglieder positiv, also gilt \(e^x/x^m>x/(m+1)!\)“. Der Zwischenschritt \(e^x>x^{m+1}/(m+1)!\) fehlt, auf den der Hinweis („Hebe das Glied mit Index \(m+1\) hervor“) zielt.
**Korrektur:** solution[0] erster Satz: `"Für \\(x>0\\) sind alle Glieder der Exponentialreihe positiv, also ist \\(e^x>\\frac{x^{m+1}}{(m+1)!}\\) und damit \\(e^x/x^m>x/(m+1)!\\to\\infty\\)."`

### 27. [Verbesserung] analysis-1-6-vo-a.json · vo-6-4-ln-zwei-randwert · question
**Befund:** „Leite den Wert der alternierenden harmonischen Reihe mit der Leibniz-Restschranke aus der logarithmischen Reihe her.“ Weder die Reihe noch ihr Wert noch die logarithmische Reihe stehen in der Frage. Ohne Skriptum weiß man nicht, was zu zeigen ist. Dass der eigentliche Lernpunkt die Randstelle \(x=1\) ist (checks[1]: „vermeidet eine unbegründete Vertauschung“), sagt die Frage ebenfalls nicht.
**Korrektur:** `"Zeige \\(\\sum_{k=1}^\\infty(-1)^{k-1}\\frac1k=\\ln2\\). Verwende dazu die logarithmische Reihe \\(\\ln(1+x)=\\sum_{k\\ge1}(-1)^{k-1}x^k/k\\) für \\(|x|<1\\) und die Restschranke des Leibniz-Kriteriums. Warum darf man nicht einfach \\(x=1\\) einsetzen?"`

### 28. [Verbesserung] analysis-1-6-vo-b.json · vo-6-6-sinus-positiv-kosinus-fallend · solution[0]
**Befund:** „\(\sin x\ge x(1-x^2/6)\ge x/3>0\)“. Der Grund für die zweite Ungleichung (\(x^2\le4\)) fehlt. Laut checks[0] trägt gerade diese Schranke die strikte Positivität.
**Korrektur:** `"Für \\(0<x\\le2\\) ist \\(x^2\\le4\\), also \\(1-x^2/6\\ge1/3\\) und damit \\(\\sin x\\ge x(1-x^2/6)\\ge x/3>0\\)."`

### 29. [Verbesserung] analysis-1-6-vo-b.json · vo-6-8-arccot-verschiebung · solution[0]
**Befund:** Zeichensetzung und Satzbau: „Weil \(\sin(x-\pi/2)=-\cos x\) und \(\cos(x-\pi/2)=\sin x\) gilt \(\cot x=-\tan(x-\pi/2)\).“ Nach dem Nebensatz fehlen das Komma und die Umstellung („gilt, ist …“). Für die anschließenden Folgerungen fehlt außerdem der Hinweis, dass \(x-\pi/2\) im Hauptintervall des Tangens liegt.
**Korrektur:** erster Satz von solution[0]: `"Weil \\(\\sin(x-\\pi/2)=-\\cos x\\) und \\(\\cos(x-\\pi/2)=\\sin x\\) gilt, ist \\(\\cot x=\\frac{\\cos x}{\\sin x}=-\\tan(x-\\pi/2)\\), und für \\(0<x<\\pi\\) liegt \\(x-\\pi/2\\) in \\((-\\pi/2,\\pi/2)\\)."` (Rest unverändert)

### 30. [Verbesserung] analysis-1-6-vo-c.json · vo-6-13-exp-bild-geraden · checks[1]
**Befund:** „Die Halb-Offenheit des Streifens erhält ein eindeutiges Urbild.“ Das Verb „erhält“ passt nicht, und der Satz bleibt unklar.
**Korrektur:** `"Weil der Streifen unten abgeschlossen und oben offen ist, hat jeder Bildpunkt darin genau ein Urbild."`

### 31. [Verbesserung] analysis-1-6-vo-c.json · vo-6-14-komplexe-log-reihe · solution[0], solution[1], checks[1]
**Befund:** (a) „Wegen \(\operatorname{Re}(1+tz)>0\)“ wird nicht begründet (\(|tz|<1\)). (b) solution[1] führt die Funktion \(f\) ein, sagt aber nicht, dass sie ganzzahlige Werte hat. Auf diese Eigenschaft stützt sich solution[2]. Die Begründung der Stetigkeit steht in zwei unverbundenen Sätzen danach („Die Reihe ist auf dieser Strecke stetig, und in der rechten Halbebene ist der Hauptwinkel …“). Man liest den Absatz nicht linear. (c) checks[1]: „auf Null“ (Zahlwort klein: „auf null“).
**Korrektur:**
solution[0]: `"Nach Voraussetzung gilt \\(e^{l(tz)}=1+tz\\) für jedes \\(0\\le t\\le1\\). Wegen \\(|tz|<1\\) ist \\(\\operatorname{Re}(1+tz)\\ge1-|tz|>0\\). Daher ist \\(\\log(1+tz)\\) auf der ganzen Strecke definiert, und es gilt ebenfalls \\(e^{\\log(1+tz)}=1+tz\\)."`
solution[1]: `"Als Urbilder derselben Zahl unter \\(\\exp\\) unterscheiden sich \\(l(tz)\\) und \\(\\log(1+tz)\\) um \\(2\\pi i\\) mal eine ganze Zahl. Also ist \\(f(t)=\\operatorname{Im}(l(tz)-\\log(1+tz))/(2\\pi)\\) für jedes \\(t\\) eine ganze Zahl. \\(f\\) ist stetig in \\(t\\): Die Potenzreihe \\(l\\) ist stetig, und in der rechten Halbebene ist der Hauptwinkel durch \\(\\arctan(\\operatorname{Im}(1+tz)/\\operatorname{Re}(1+tz))\\) gegeben, also ebenfalls stetig in \\(t\\)."`
checks[1]: `"Der ganzzahlige Unterschied wird mittels Stetigkeit und Normierung bei \\(t=0\\) auf null festgelegt."`

### 32. [Verbesserung] analysis-1-6-vo-c.json · vo-6-14-leibniz-pi · solution[1]
**Befund:** „Wegen der Verschiebungsformel und der Geradheit des Kosinus gilt \(\sin(\pi/4)=\cos(\pi/4)\).“ Die Rechnung fehlt. Ebenso fehlt, dass \(\cos(\pi/4)\ne0\) ist, was man zum Teilen braucht.
**Korrektur:** `"Mit \\(\\sin x=\\cos(x-\\pi/2)\\) und der Geradheit des Kosinus gilt \\(\\sin(\\pi/4)=\\cos(-\\pi/4)=\\cos(\\pi/4)\\), und dieser Wert ist positiv, weil \\(\\pi/4\\in[0,\\pi/2)\\). Also ist \\(\\tan(\\pi/4)=1\\). Da \\(\\pi/4\\) im Hauptintervall \\((-\\pi/2,\\pi/2)\\) liegt, folgt \\(\\arctan1=\\pi/4\\)."`

### 33. [Verbesserung] analysis-1-6-vo-c.json · vo-6-15-machin-reihe · solution[0]
**Befund:** „Die Additionsformel mit den Paaren \((1/5,1/5)\) und \((5/12,5/12)\) liefert \(2\arctan(1/5)=\arctan(5/12)\) und \(4\arctan(1/5)=\arctan(120/119)\).“ Die Brüche fallen ohne Rechnung vom Himmel. Die Frage verlangt aber „Leite … her“. (solution[2] behandelt mathe-kap6 Nr. 9.)
**Korrektur:** `"Die Additionsformel \\(\\arctan s+\\arctan t=\\arctan\\frac{s+t}{1-st}\\) für \\(st<1\\) liefert mit \\(s=t=1/5\\): \\(2\\arctan\\frac15=\\arctan\\frac{2/5}{1-1/25}=\\arctan\\frac5{12}\\). Erneut mit \\(s=t=5/12\\): \\(4\\arctan\\frac15=\\arctan\\frac{10/12}{1-25/144}=\\arctan\\frac{120}{119}\\). Beide Produkte \\(1/25\\) und \\(25/144\\) sind kleiner als \\(1\\)."`

### 34. [Verbesserung] analysis-1-6-vo-d.json · vo-6-18-hyperbel-brennpunkte · solution[0]
**Befund:** Die Rechnung endet bei \(4x^2/l^2-4y^2/(4a^2-l^2)=1\). Die Frage verlangt aber die Form \(x^2/\alpha^2-y^2/\beta^2=1\) mit \(\alpha=l/2\), \(\beta=\sqrt{a^2-\alpha^2}\). Den letzten Übersetzungsschritt muss man selbst ergänzen.
**Korrektur:** Am Ende von solution[0] anfügen: `" Mit \\(\\alpha=l/2\\) ist \\(4x^2/l^2=x^2/\\alpha^2\\) und \\(4a^2-l^2=4(a^2-\\alpha^2)=4\\beta^2\\). Die Gleichung lautet also \\(x^2/\\alpha^2-y^2/\\beta^2=1\\)."`

### 35. [Verbesserung] analysis-1-6-vo-d.json · vo-6-18-hyperbel-parametrisierung · solution[0]
**Befund:** „Das Produkt ist \(e^te^{-t}=1\), womit der genannte Punkt die Hyperbelgleichung erfüllt.“ Welches Produkt und warum es \(\cosh^2t-\sinh^2t\) ist, steht nur im Hinweis. Die Lösung soll für sich lesbar sein. „liegt er für \(\alpha>0\) rechts“: \(\alpha>0\) ist schon vorausgesetzt.
**Korrektur:** `"Es gilt \\(\\cosh t+\\sinh t=e^t\\) und \\(\\cosh t-\\sinh t=e^{-t}\\), also \\(\\cosh^2t-\\sinh^2t=(\\cosh t+\\sinh t)(\\cosh t-\\sinh t)=e^te^{-t}=1\\). Damit erfüllt \\((x,y)=(\\alpha\\cosh t,\\beta\\sinh t)\\) die Gleichung \\(x^2/\\alpha^2-y^2/\\beta^2=1\\). Wegen \\(\\cosh t>0\\) ist \\(x>0\\), der Punkt liegt also auf dem rechten Ast."`

### 36. [Verbesserung] analysis-1-6-vo-d.json · vo-6-19-kegelschnitt-klassifikation · hints[0], solution[1]
**Befund:** Der Hinweis spricht von „den Fällen um \(\varepsilon=1\)“, bevor irgendwo gesagt wird, was \(\varepsilon\) ist. In solution[1] stehen \(F\), \(L\) und \(\varepsilon\) in \(\operatorname{dist}(P,F)=\varepsilon\operatorname{dist}(P,L)\) ohne Erklärung. Das Skriptum führt sie ein: „Man gibt einen Brennpunkt \(F\), eine Gerade \(L\) (die Leitgerade) und eine Zahl …“ ([#kegelschnitte]). Zudem tragen \(\alpha,\beta\) hier eine andere Bedeutung (Winkel) als in den direkt vorangehenden Hyperbelfragen (Halbachsen). Das ist in einer Lernrunde verwirrend.
**Korrektur:**
hints[0]: `"Vergleiche die Neigung der Ebene mit der einer Mantellinie. Für die zweite Frage unterscheide, ob die Exzentrizität \\(\\varepsilon\\) kleiner, gleich oder größer als \\(1\\) ist."`
solution[1] erster Satz: `"Nach der Brennpunkt-Leitgeraden-Definition ist ein Kegelschnitt die Menge der Punkte \\(P\\) der Ebene mit \\(\\operatorname{dist}(P,F)=\\varepsilon\\operatorname{dist}(P,L)\\). Dabei ist \\(F\\) ein fester Punkt (Brennpunkt), \\(L\\) eine Gerade mit \\(F\\notin L\\) (Leitgerade) und \\(\\varepsilon>0\\) die Exzentrizität."` (Rest unverändert)
Optional in solution[0] die Winkel \(\alpha,\beta\) in \(\gamma,\vartheta\) umbenennen.

### 37. [Verbesserung] analysis-1-6-vo-d.json · vo-6-21-loesungen-kosinus, vo-6-21-loesungen-sinus · solution[1]
**Befund:** Beide Fragen verlangen „begründe, warum keine weiteren Lösungen auftreten“ bzw. alle Lösungen in \(\mathbb R\). Die Lösungen bestimmen die Lösungen auf einer Periode und listen dann die Familien auf. Der Schritt, dass sich jede Lösung um ein Vielfaches von \(2\pi\) in diese Periode verschieben lässt, steht nur im Hinweis. checks[1] (Kosinus) verlangt „Periodizität … ergeben alle Lösungen“.
**Korrektur:**
Kosinus, solution[1] Anfang: `"Jede reelle Lösung lässt sich durch Addition eines Vielfachen von \\(2\\pi\\) nach \\((-\\pi,\\pi]\\) verschieben und bleibt dabei wegen der Periode \\(2\\pi\\) eine Lösung. Dort sind \\(\\theta\\) und \\(-\\theta\\) die einzigen Lösungen."` (Rest unverändert)
Sinus, solution[1] Anfang: `"Jede reelle Lösung lässt sich durch Addition eines Vielfachen von \\(2\\pi\\) nach \\([-\\pi/2,3\\pi/2)\\) verschieben und bleibt dabei eine Lösung. Dort sind \\(\\theta\\) und \\(\\pi-\\theta\\) die einzigen Lösungen."` (Rest unverändert)

### 38. [Verbesserung] analysis-1-6-vo-d.json · vo-6-22-argument-arccos · solution
**Befund:** „Sobald der Imaginärteil Null ist, liefert diese Konvention …“: „Sobald“ ist zeitlich, „Null“ als Zahlwort wird klein geschrieben. Der Fall \(y=0\) steht zweimal, in solution[0] und solution[1], mit unterschiedlicher Begründung. Die Wertebereiche von \(\pm\arccos\) werden nicht genannt, obwohl sie zeigen, dass \(\varphi\) in \((-\pi,\pi]\) landet.
**Korrektur:**
solution[0]: `"Mit \\(r=|z|\\) gilt \\(\\cos\\varphi=x/r\\in[-1,1]\\). Für \\(y\\ge0\\) ist \\(\\varphi=\\arccos(x/r)\\in[0,\\pi]\\), für \\(y<0\\) ist \\(\\varphi=-\\arccos(x/r)\\in(-\\pi,0)\\)."`
solution[1]: `"Entscheidend ist \\(y=r\\sin\\varphi\\). Der Sinus ist auf \\((0,\\pi)\\) positiv und auf \\((-\\pi,0)\\) negativ. Das Vorzeichen von \\(y\\) legt also fest, ob \\(\\varphi\\) im oberen oder unteren Halbkreis liegt. Ist \\(y=0\\), so ist \\(x/r=\\pm1\\), und die Formel liefert \\(\\varphi=0\\) für \\(x>0\\) sowie \\(\\varphi=\\pi\\) für \\(x<0\\)."`

### 39. [Verbesserung] mehrere Dateien · Zahlwort „null“ großgeschrieben
**Befund:** Als Zahlwort wird „null“ kleingeschrieben (so auch an anderen Stellen der Dateien, z. B. „Ableitung null“, „gegen null“). Groß steht es in:
- analysis-1-6-vo-b.json · vo-6-8-tangens-addition · checks[0]: „von Null verschieden“
- analysis-1-6-vo-b.json · vo-6-8-arctan-addition · solution[0]: „wenn einer der Winkel Null ist“
- analysis-1-6-vo-d.json · vo-6-16-pi-transzendent · solution[0]: „eines von Null verschiedenen Polynoms“ (gemeint: vom Nullpolynom verschieden, vgl. checks[0])
- altklausur-2021-01-27.json · exam-2021-01-27-5b · question: „der von Null verschiedenen Glieder“

(vo-6-14-komplexe-log-reihe und vo-6-22-argument-arccos: siehe Befunde 31 und 38.)
**Korrektur:** `"Die drei Werte des Kosinus müssen von null verschieden sein."`; „wenn einer der Winkel null ist“; `"… keine Nullstelle eines vom Nullpolynom verschiedenen Polynoms mit ganzzahligen Koeffizienten ist."`; „der von null verschiedenen Glieder“.

### 40. [Verbesserung] mehrere Dateien · Fachbegriffe uneinheitlich
**Befund:** Für denselben Begriff stehen verschiedene Schreibweisen, teils abweichend vom Skriptum. Lernende verbinden die Karten dann schwerer mit der VO:
- „Extremwertsatz“ (analysis-1-4-vertiefung.json · vo-4-4-bild-eines-intervalls · solution[0]; vo-4-5-fundamentalsatz-vollstaendig · checks[0]) gegenüber Skriptum „Satz vom Minimum und Maximum“ [#satz-3.8]. Korrigiert in Befunden 8 und 10.
- „Euler’sche Zahl“ (analysis-1-6-vo-a.json · vo-6-2-exp-und-e title und question; vo-6-2-e-irrational question) gegenüber „Eulersche Formel“ in derselben Datei und im Skriptum Kapitel 6 („Eulersche“, 9 ×).
- „Arcus-Tangens-Werte“ (vo-6-8-arctan-addition title), „Arcus-Tangens-Reihe“ (altfragen-anki.json · anki-1636051785093 question), „Arcus-tangens-Reihe“ (vo-6-14-arctan-reihe title, checks[1]; vo-6-15-machin-reihe solution[2]) gegenüber Skriptum „Arcus tangens“ bzw. „Arcus-tangens-Reihe“.

**Korrektur:** „Euler’sche Zahl“ → „Eulersche Zahl“ (3 Stellen). „Arcus-Tangens-Werte“ → „Arcus-tangens-Werte“, „Arcus-Tangens-Reihe“ → „Arcus-tangens-Reihe“. „Extremwertsatz“ → „Satz vom Minimum und Maximum“.

### Altfragen und Altklausur

### 41. [Fehler] altfragen-anki.json · anki-1635954391603 · solution[0]
**Befund:** „Dies ist die historische komplexe Fassung eines Grenzwerts im Unendlichen.“ Das ist begrifflich falsch und führt zu falschem Lernen. Gefragt ist das Verhalten **an einer endlichen Stelle** \(t\) mit \(|f(x)|\to\infty\), also ein uneigentlicher Grenzwert. „Grenzwert im Unendlichen“ heißt in § 5.2 aber \(x\to\pm\infty\) (Skriptum [#einseitige-und-uneigentliche-grenzwerte]: „Für \(x\to+\infty\): …“). Die Nachbarkarten anki-1635954426667 und anki-1635954448671 benutzen „im Unendlichen“ genau in diesem Sinn. Das Wort „historische“ sagt Lernenden nichts.
**Korrektur:** `"Für jeden Radius \\(R>0\\) muss ein \\(\\delta>0\\) existieren, sodass \\(|f(x)|>R\\) für alle Eingaben \\(x\\) im Definitionsbereich mit \\(0<|x-t|<\\delta\\) gilt. Man schreibt dann \\(|f(x)|\\to\\infty\\) für \\(x\\to t\\); es ist ein uneigentlicher Grenzwert an einer endlichen Stelle. Die Richtung der Werte, also ihr Argument, bleibt dabei beliebig."`

### 42. [Verbesserung] altfragen-anki.json · anki-1635941526491 · question
**Befund:** „… und erkläre, weshalb die letzte Drehung den Ausgangswert jedes Winkels erhält.“ Die Formulierung ist missverständlich. Gemeint ist: \(\cos\) und \(\sin\) haben die Periode \(4c=2\pi\). „Ausgangswert eines Winkels“ ist kein Begriff.
**Korrektur:** `"Die erste positive Nullstelle des Kosinus sei \\(c\\). Wie hängt \\(\\pi\\) mit \\(c\\) zusammen? Bestimme \\((\\cos t,\\sin t)\\) für \\(t=c,2c,3c,4c\\) und folgere daraus, dass Sinus und Kosinus die Periode \\(4c\\) haben."`

### 43. [Verbesserung] altfragen-anki.json · anki-1636141109665 · question
**Befund:** „Ein Punkt liegt in einer Menge \(U\). Welchen lokalen Spielraum muss er zusammen mit jedem anderen Punkt der Menge besitzen, damit \(U\) offen ist?“ Was „zusammen mit jedem anderen Punkt“ bedeuten soll, ist unklar. Die Definition verlangt eine Bedingung für jeden einzelnen Punkt, nicht für Paare.
**Korrektur:** `"Wann heißt eine Menge \\(U\\subseteq\\mathbb R\\) oder \\(U\\subseteq\\mathbb C\\) offen? Welche Bedingung muss jeder einzelne Punkt von \\(U\\) erfüllen, und wovon darf der dabei gewählte Radius abhängen?"`

### 44. [Verbesserung] altfragen-anki.json · anki-1635953169737 · solution[0]
**Befund:** „Die ungeraden Summen liegen unter den geraden. Beide monotone Teilfolgen sind beschränkt …“. Beides wird nur behauptet. Die Frage verlangt aber, zur Begründung „die geraden und ungeraden Partialsummen“ zu vergleichen. Die einzeilige Begründung \(S_{2k+1}=S_{2k}-b_{2k+1}\) und die Schranken \(S_1\), \(S_0\) fehlen. (Die Prüfpunkte in altfragen.md Nr. 17 setzen diese Begründung voraus.)
**Korrektur:** Die beiden Sätze ersetzen durch `"Wegen \\(S_{2k+1}=S_{2k}-b_{2k+1}\\le S_{2k}\\) gilt \\(S_1\\le S_{2k+1}\\le S_{2k}\\le S_0\\). Die geraden Summen fallen also und sind nach unten durch \\(S_1\\) beschränkt, die ungeraden wachsen und sind nach oben durch \\(S_0\\) beschränkt. Beide konvergieren, und ihr Abstand \\(S_{2k}-S_{2k+1}=b_{2k+1}\\) geht gegen null."`

### 45. [Verbesserung] altfragen-anki.json · anki-1635941279047 · solution[0]
**Befund:** Der Beweis endet mit „\(0=H'(\xi)=f'(\xi)-m\)“. Die Aussage des Mittelwertsatzes, nach der die Frage fragt („Formuliere den Mittelwertsatz“), wird weder vorab formuliert noch am Ende ausgesprochen.
**Korrektur:** solution[0] beginnen mit `"Mittelwertsatz: Ist \\(f:[a,b]\\to\\mathbb R\\) stetig und auf \\((a,b)\\) differenzierbar, so gibt es \\(\\xi\\in(a,b)\\) mit \\(f'(\\xi)=\\frac{f(b)-f(a)}{b-a}\\). Beweis: "` und am Ende anfügen: `" Also ist \\(f'(\\xi)=m=\\frac{f(b)-f(a)}{b-a}\\)."`

### 46. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-2a · solution[3], solution[4]
**Befund:** solution[3] packt zwei Aussagen in einen Absatz („Bolzano-Weierstraß. … Cauchy-Vollständigkeit. …“). Die anderen Aussagen stehen je in einem eigenen Absatz. „Die Schlusskette lautet.“ endet mit Punkt statt Doppelpunkt. „Beispielsweise liefert ein größter Häufungspunkt bereits den Häufungspunkt für Bolzano-Weierstraß.“ ist unklar, denn Bolzano-Weierstraß spricht von einer konvergenten Teilfolge, nicht von einem Häufungspunkt. Es fehlt der Schritt „Häufungspunkt ⇒ konvergente Teilfolge“ (Satz 2.9).
**Korrektur:** solution[3] und solution[4] ersetzen durch drei Absätze:
```json
"Bolzano-Weierstraß: Jede beschränkte reelle Folge hat eine konvergente Teilfolge.",
"Cauchy-Vollständigkeit: Jede reelle Cauchy-Folge konvergiert.",
"Die Schlusskette lautet: Intervallschachtelung \\(\\to\\) Supremum und Infimum \\(\\to\\) \\(\\limsup\\) und \\(\\liminf\\) \\(\\to\\) Bolzano-Weierstraß \\(\\to\\) Cauchy-Kriterium \\(\\to\\) Intervallschachtelung. Beispielsweise ist \\(\\limsup a_n\\) ein Häufungspunkt, und zu jedem Häufungspunkt gibt es eine gegen ihn konvergente Teilfolge; das ist Bolzano-Weierstraß. Eine Cauchy-Folge ist beschränkt und hat daher eine konvergente Teilfolge. Wegen der Cauchy-Eigenschaft konvergiert dann die ganze Folge gegen denselben Grenzwert."
```

### 47. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-3b · solution[0]
**Befund:** „… wenn jede \(\varepsilon\)-Umgebung von h unendlich viele Folgenglieder nach ihren Indizes enthält.“ Gemeint ist „zu unendlich vielen verschiedenen Indizes“. „nach ihren Indizes“ ist sprachlich missglückt. Außerdem steht \(h\) außerhalb der Formelumgebung.
**Korrektur:** `"\\(h\\) ist ein Häufungspunkt, wenn jede \\(\\varepsilon\\)-Umgebung von \\(h\\) Folgenglieder \\(a_n\\) zu unendlich vielen verschiedenen Indizes \\(n\\) enthält. Das heißt: Für jedes \\(\\varepsilon > 0\\) und jede Indexschranke \\(N\\) gibt es ein \\(n \\ge N\\) mit \\(|a_{n} - h| < \\varepsilon\\)."`

### 48. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-4c · checks[1]
**Befund:** „Die Schranke gilt für alle ausreichend weit hinten liegenden Teilsummen, mit Betrag um die gesamte Summe.“ Der Nachsatz „mit Betrag um die gesamte Summe“ ist grammatisch und inhaltlich schwer verständlich. Gemeint ist: Der Betrag steht um die Blocksumme, nicht um die einzelnen Glieder.
**Korrektur:** `"Die Abschätzung gilt für alle Blocksummen \\(a_{m+1}+\\cdots+a_n\\) mit \\(n>m\\ge N\\); der Betrag steht um die ganze Blocksumme, nicht um die einzelnen Glieder."`

### 49. [Hinweis] altklausur-2021-01-27.json · exam-2021-01-27-5c · solution[1]
**Befund:** „\(\sum\frac1{n^2}\) ist eine konvergente p-Reihe mit \(p=2\).“ Der Begriff „p-Reihe“ kommt im Skriptum nicht vor. Dort heißt sie verallgemeinerte harmonische Reihe ([#verallgemeinerte-harmonische-reihe-und-vergleich]).
**Korrektur:** `"\\(\\sum \\frac{1}{n^2}\\) ist eine konvergente verallgemeinerte harmonische Reihe \\(\\sum 1/n^p\\) mit \\(p=2>1\\)."`

### 50. [Hinweis] mehrere Dateien · „Cauchyfolge“ und „Bolzano-Weierstraß“
**Befund:** Die Lernfragen schreiben „Cauchyfolge“ (10 ×) und „Bolzano-Weierstraß“ mal mit Bindestrich, mal mit Halbgeviertstrich („Bolzano–Weierstraß“, z. B. anki-1635942076433). Das Skriptum schreibt „Cauchy-Folge“ und „Bolzano–Weierstraß“. Das ist nicht falsch, aber uneinheitlich. Die Volltextsuche im PDF und in der Seite findet so nicht alle Stellen.
**Korrektur:** Einheitlich „Cauchy-Folge“ verwenden. Bei Bolzano-Weierstraß eine Schreibweise festlegen (Vorschlag wie Skriptum: „Bolzano–Weierstraß“).

### 51. [Hinweis] altfragen-anki.json · anki-1635942170847 · type
**Befund:** „Zeige aus der Definition, dass \(b_n\to2\) … Gib zu \(\varepsilon>0\) eine passende Schwelle an.“ Das ist eine kurze Beweisaufgabe, steht aber als `card`. Sinngleiche Aufgaben (z. B. anki-1635953527220 „Stetigkeit eines quadratischen Polynoms“) sind `proof`. Weil beide Typen gleich bewertet werden, ändert ein Wechsel den gespeicherten Lernstand nicht. Die ID bleibt.
**Korrektur:** `"type": "proof"`. Falls altfragen.md Nr. 17 umgesetzt wird, gleich Prüfpunkte ergänzen: `["Die Differenz \\(|b_n-2|\\) wird exakt vereinfacht.", "Die Abschätzung durch \\(8/n\\) gilt für alle \\(n\\ge1\\).", "Die Schwelle \\(N>8/\\varepsilon\\) wird angegeben und begründet."]`

### 52. [Hinweis] analysis-1-6-vo-b.json · vo-6-5-doppelwinkel-produkt-summe · type
**Befund:** Die Frage verlangt „Leite … ab“ (sechs Formeln), der Typ ist aber `card`. Für eine Herleitung mit mehreren Schritten passt `proof` besser, vgl. die Schwesterkarte vo-6-5-additionstheoreme-beweisen. Die ID bleibt.
**Korrektur:** `"type": "proof"`.

## Zusammenfassung der Stufen

- Fehler: 1 (Nr. 41)
- Verbesserungen: 47 (Nr. 1–40 und 42–48)
- Hinweise: 4 (Nr. 49–52)
