# Mathematische Korrektheit · Kapitel 3 · Runde 1

Geprüft: `analysis-1-3-vo-a.json` (15 Einträge), `analysis-1-3-vo-b.json` (11 Einträge),
`analysis-1-3-vo-c.json` (12 Einträge), zusammen 38 Einträge (keine Quizfragen), Feld für Feld
gegen `review/skriptum/kapitel-3.md` (§ 3.1–3.12, Def. 20–26, Satz 2.11–2.27, Lemma 2–4,
Bem. 7–10). Alle Rechnungen nachgerechnet (Blockschranken, geometrische Summe, Dezimal-Rekursion,
Quotienten des Wurzel-Beispiels, Raabe-Teleskop, Lemma 2, Zählungen beim Cesàro-Beweis,
Vorzeichen von \(\binom{1/2}{n}(-1)^n\), Schrittfaktor \(3/2\) beim Identitätssatz).
`node tools/check-learn-content.mjs`: keine Fehler.

Ergebnis: 1 Fehler, 13 Verbesserungen, 4 Hinweise

Keine Rechnung ist falsch, und kein Quellenanker zeigt auf ein falsches Element. Die Befunde betreffen
unbeantwortete Teilfragen, Beweislücken und unklare Quantorenreihenfolge.

## Befunde

### 1. [Fehler] analysis-1-3-vo-c.json · vo-3-11-konvergenzkreis-beweis · solution
**Befund:** Die Frage fragt „Warum muss man \(|z|=R\) gesondert untersuchen?“. Die Lösung sagt nur
„Bei \(|z|=R\) muss die Konvergenz gesondert geprüft werden, sofern \(0<R<\infty\).“ Das wiederholt
die Behauptung ohne Begründung. Das Skriptum sagt in [#bem-9]: „Für \(\lvert x\rvert=R\) ist keine
allgemeine Aussage möglich.“ Die Lösung sollte erklären, dass beide Beweisteile nur \(|z|<R\) bzw.
\(|z|>R\) erfassen und am Rand alle Fälle vorkommen.
**Korrektur:** Dritten Absatz ersetzen durch:
```json
"Bei \\(|z|=R\\) mit \\(0<R<\\infty\\) greift keines der beiden Argumente: Das Lemma braucht einen Konvergenzpunkt mit größerem Betrag, der Widerspruchsbeweis einen reellen Punkt strikt zwischen \\(R\\) und \\(|z|\\). Am Rand ist keine allgemeine Aussage möglich. Für \\(R=1\\) divergiert \\(\\sum z^n\\) auf dem ganzen Randkreis, \\(\\sum z^n/n^2\\) konvergiert dort überall absolut, und \\(\\sum z^n/n\\) divergiert bei \\(z=1\\) (harmonische Reihe), konvergiert aber bei \\(z=-1\\) (Leibniz). Bei \\(R=0\\) konvergiert die Reihe nur am Entwicklungspunkt. Bei \\(R=\\infty\\) konvergiert sie an jedem endlichen \\(z\\) absolut."
```
Prüfpunkt ergänzen: `"Am Randkreis wird durch Beispiele gezeigt, dass Konvergenz und Divergenz beide vorkommen."`

### 2. [Verbesserung] analysis-1-3-vo-a.json · vo-3-4-quotientenkriterium · solution
**Befund:** Die Frage fragt „Warum werden für Konvergenz und Divergenz verschiedene Häufungsgrenzen
verwendet?“. Die Lösung beantwortet das nur indirekt über den Beweis. Ein Satz, der den Grund
ausdrücklich nennt, fehlt. Grundlage ist [#satz-2.13]: „Ab einem \(N\) gilt \(a_{n+1}/a_n\le Q\)“ bzw. „\(\ge Q\)“.
**Korrektur:** Vor dem letzten Absatz einfügen:
```json
"Für die geometrische Majorante muss die Schranke \\(a_{n+1}/a_n\\le Q<1\\) für alle späten \\(n\\) gelten. Das ist genau dann möglich, wenn der Limes superior kleiner als \\(1\\) ist. Für die Minorante muss \\(a_{n+1}/a_n\\ge Q>1\\) für alle späten \\(n\\) gelten. Das kontrolliert der Limes inferior. Liegt nur \\(\\limsup>1\\) oder nur \\(\\liminf<1\\) vor, gilt keine der beiden Schranken für alle späten \\(n\\)."
```

### 3. [Verbesserung] analysis-1-3-vo-a.json · vo-3-4-wurzelkriterium · solution
**Befund:** Der Satz „Daher folgt Konvergenz nur aus dem Wurzelkriterium der beiden gegebenen Tests.“
ist grammatisch verunglückt und schwer verständlich. Die Rechnung stimmt mit [#satz-2.14] überein.
Die Quotienten sind \((1/3)(2/3)^n\to0\) und \((1/2)(3/2)^n\to+\infty\).
**Korrektur:** Letzten Satz von Absatz 2 ersetzen durch:
`"Wegen \\(\\liminf a_{n+1}/a_n=0<1<+\\infty=\\limsup a_{n+1}/a_n\\) bleibt das Quotientenkriterium offen. Von den beiden Tests zeigt nur das Wurzelkriterium die Konvergenz."`

### 4. [Verbesserung] analysis-1-3-vo-a.json · vo-3-4-quotient-binomialreihe · solution
**Befund:** In „\(b_{n+1}/b_n=|x||s-n|/(n+1)\to|x|\)“ ist \(b_n\) in der Karte nirgends definiert. Im
Skriptum steht dazu [#satz-2.13]: „für \(b_n=\lvert \binom sn\rvert x^n\)“. Es fehlt auch der Hinweis,
dass \(b_n>0\) gilt, wie es das Quotientenkriterium verlangt.
**Korrektur:** Absatz 1 beginnen mit:
`"Für \\(s\\notin\\mathbb N_0\\) und \\(x\\ne0\\) sind alle \\(b_n=|\\binom sn||x|^n>0\\), und aus \\(\\binom s{n+1}=\\binom sn\\frac{s-n}{n+1}\\) folgt \\(b_{n+1}/b_n=|x||s-n|/(n+1)\\to|x|\\)."`
(Danach weiter mit „Für \(|x|<1\) …“.)

### 5. [Verbesserung] analysis-1-3-vo-a.json · vo-3-4-raabe-test · solution
**Befund:** In „Aufsummieren teleskopiert zu \((N-1)a_{N-1}-Ma_M\le(N-1)a_{N-1}\)“ ist \(M\) nicht
eingeführt. Der Schluss auf die Beschränktheit der Partialsummen lässt den Faktor \(\beta-1\) weg. Das
Skriptum schreibt in [#satz-2.15]: \(\sum_{n=N}^{N+m}\bigl((n-1)a_{n-1}-na_n\bigr)\le(N-1)a_{N-1}\) und
\(0<a_{n-1}\le\frac{(n-1)a_{n-1}-na_n}{\beta-1}\).
**Korrektur:** Absatz 1 ersetzen durch:
```json
"Gilt für ein festes \\(\\beta>1\\) und alle \\(n\\ge N\\ge2\\) die Schranke \\(a_n/a_{n-1}\\le1-\\beta/n\\), dann folgt nach Multiplikation mit \\(na_{n-1}\\) die Ungleichung \\((\\beta-1)a_{n-1}\\le(n-1)a_{n-1}-na_n\\). Summation von \\(n=N\\) bis \\(M\\) teleskopiert: \\((\\beta-1)\\sum_{n=N}^{M}a_{n-1}\\le(N-1)a_{N-1}-Ma_M\\le(N-1)a_{N-1}\\). Die Partialsummen von \\(\\sum a_{n-1}\\) sind also durch \\((N-1)a_{N-1}/(\\beta-1)\\) beschränkt, und wegen \\(a_n>0\\) konvergiert die Reihe."
```

### 6. [Verbesserung] analysis-1-3-vo-a.json · vo-3-5-reihen-cauchy-aequivalenz · solution
**Befund:** Die Lösung nennt nur die Bedingung. Die Aussage des Kriteriums fehlt: „Die Reihe konvergiert
genau dann, wenn …“. Auch die Rückrichtung wird nicht erwähnt. Das Skriptum sagt in [#satz-2.16] „konvergiert
genau dann, wenn“ und begründet die Rückrichtung: „Die Rückrichtung nimmt umgekehrt \(\ell=m+1\); bei
\(\ell=0\) ist die Partialsummendifferenz null.“
**Korrektur:** Absatz 1 ersetzen durch:
```json
"Für \\(s_n=\\sum_{k=0}^n a_k\\) gilt \\(\\sum_{k=n}^{n+m}a_k=s_{n+m}-s_{n-1}\\) bei \\(n\\ge1\\), umgekehrt \\(s_{n+\\ell}-s_n=\\sum_{k=n+1}^{(n+1)+(\\ell-1)}a_k\\) für \\(\\ell\\ge1\\). Damit übersetzt sich die Cauchy-Bedingung für \\((s_n)\\) durch Verschieben der Schwelle um \\(1\\) in beide Richtungen. Also gilt: \\(\\sum a_k\\) konvergiert genau dann, wenn \\(\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N\\ \\forall m\\in\\mathbb N_0:|\\sum_{k=n}^{n+m}a_k|<\\varepsilon\\)."
```

### 7. [Verbesserung] analysis-1-3-vo-a.json · vo-3-3-dezimaldarstellung · solution
**Befund:** Die Lösung behauptet „Die Ziffern liegen zwischen \(0\) und \(9\)“ und „Weil
\(0\le T^{(n)}(x)<1\)“, begründet aber beides nicht. Beides folgt daraus, dass \(T\) das Intervall
\([0,1)\) in sich abbildet, wegen \(y-\lfloor y\rfloor\in[0,1)\). Das ist der Kern der Restabschätzung
„Der Rest liegt in \([0,10^{-n})\)“ aus [#geometrische-reihe-und-dezimaldarstellung].
**Korrektur:** Zweiten Satz von Absatz 1 ersetzen durch:
`"Wegen \\(y-\\lfloor y\\rfloor\\in[0,1)\\) bildet \\(T\\) das Intervall \\([0,1)\\) in sich ab. Also ist \\(10T^{(n-1)}(x)\\in[0,10)\\), und die Ziffern liegen in \\(\\{0,\\dots,9\\}\\)."`

### 8. [Verbesserung] analysis-1-3-vo-b.json · vo-3-6-mertens-umindizieren · solution
**Befund:** Die Skizze „indem man zuerst den Fehler über endlich viele Indizes \(k\) durch
\(B_{N-k}\to B\) klein macht und den übrigen Fehler durch eine feste Schranke … kontrolliert“ hat
eine irreführende Quantorenreihenfolge. Zuerst muss die endliche Indexmenge \(k\le k_0\) über den kleinen
Rest \(\sum_{k>k_0}|a_k|\) festgelegt werden. Erst danach wählt man \(N\) groß. Mit „zuerst“ wird
diese Reihenfolge umgedreht. Das Skriptum ([#lem-2]) legt \(N\) zuerst über beide Bedingungen fest.
**Korrektur:** Den Satz „Das folgt, indem … kontrolliert.“ ersetzen durch:
`"Dazu sei \\(K\\) eine Schranke für \\(|B_j-B|\\). Zu \\(\\varepsilon>0\\) wähle zuerst \\(k_0\\) mit \\(K\\sum_{k>k_0}|a_k|<\\varepsilon/2\\). Für diese festen endlich vielen \\(k\\le k_0\\) gilt \\(\\sum_{k=0}^{k_0}|a_k||B_{N-k}-B|<\\varepsilon/2\\) für alle großen \\(N\\). Also ist \\(|\\sum_{k=0}^N a_k(B_{N-k}-B)|<\\varepsilon\\) für große \\(N\\)."`

### 9. [Verbesserung] analysis-1-3-vo-b.json · vo-3-6-mertens-hilfslemma · checks
**Befund:** Der Prüfpunkt „Normierung und abgetrennter Reihenrest ergeben den allgemeinen Fall.“
passt nicht zur Lösung. Dort wird nichts normiert. Es wird der Nullfall auf \(B_j-B\) angewandt, wie
in [#lem-2]: „nach dem Fall \(B=0\), angewandt auf \(B_j-B\)“.
**Korrektur:** `"Der Nullfall, angewandt auf \\(B_j-B\\), und der abgetrennte Reihenrest \\(B\\sum_{k>n}a_k\\) ergeben den allgemeinen Fall."`

### 10. [Verbesserung] analysis-1-3-vo-c.json · vo-3-10-leibniz-beweis-restglied · solution
**Befund:** In Absatz 3 sagen die beiden Teilsätze dasselbe: „Bei geradem Index liegt \(S\) zwischen \(S_n\)
und \(S_{n+1}\), und bei ungeradem Index liegt es zwischen \(S_{n+1}\) und \(S_n\).“ Die eigentliche
Information, die Reihenfolge und ihr Grund, fehlt. In Absatz 2 fehlen die Schranken für „beide Teilfolgen
beschränkt“. Das Skriptum ([#satz-2.23]) nennt sie: gerade Partialsummen durch \(S_1\) nach unten, ungerade
durch \(S_0\) nach oben, sowie \(S_{2n+1}\le S\le S_{2n}\) und \(S_{2n+1}\le S\le S_{2n+2}\).
**Korrektur:** Absatz 2 und 3 ersetzen durch:
```json
"Wegen \\(S_{2j+1}=S_{2j}-a_{2j+1}\\le S_{2j}\\) gilt \\(S_1\\le S_{2j+1}\\le S_{2j}\\le S_0\\). Die geraden Partialsummen fallen und sind durch \\(S_1\\) nach unten beschränkt, die ungeraden steigen und sind durch \\(S_0\\) nach oben beschränkt. Beide konvergieren, und wegen \\(S_{2j}-S_{2j+1}=a_{2j+1}\\to0\\) haben sie denselben Grenzwert \\(S\\).",
"Da die geraden Partialsummen von oben und die ungeraden von unten gegen \\(S\\) streben, gilt für gerades \\(n\\) die Ungleichung \\(S_{n+1}\\le S\\le S_n\\) und für ungerades \\(n\\) die Ungleichung \\(S_n\\le S\\le S_{n+1}\\). In beiden Fällen liegt \\(S\\) in einem Intervall der Länge \\(|S_{n+1}-S_n|=a_{n+1}\\), also \\(|S-S_n|\\le a_{n+1}\\)."
```

### 11. [Verbesserung] analysis-1-3-vo-c.json · vo-3-11-cauchy-hadamard · solution
**Befund:** „liefert das Wurzelkriterium … Divergenz für \(|z|>1/L\)“. Satz 2.14 angewandt auf
\(|a_nz^n|\) liefert nur die Divergenz der Betragsreihe \(\sum|a_nz^n|\). Daraus folgt nicht die
Divergenz von \(\sum a_nz^n\). Für die Bestimmung von \(R\) braucht man aber die Divergenz von \(P(r)\)
selbst (Def. 26). Der Beweis von [#satz-2.14] liefert mehr: unendlich viele \(|a_nz^n|\ge Q^n\ge1\),
also keine Nullfolge. Das muss genannt werden, ebenso im Fall \(L=\infty\).
**Korrektur:** Absatz 1, zweiten Satz ersetzen durch:
`"Für \\(0<L<\\infty\\) liefert das Wurzelkriterium absolute Konvergenz für \\(|z|<1/L\\). Für \\(|z|>1/L\\) gilt \\(|a_nz^n|\\ge1\\) für unendlich viele \\(n\\) (Beweis des Wurzelkriteriums), also ist \\((a_nz^n)\\) keine Nullfolge und \\(\\sum a_nz^n\\) divergiert."`
In Absatz 2: „Bei \(L=\infty\) divergiert sie für jedes \(z\ne0\)“ → `"Bei \\(L=\\infty\\) gilt für jedes \\(z\\ne0\\) unendlich oft \\(|a_nz^n|\\ge1\\), also divergiert sie dort"`.

### 12. [Verbesserung] analysis-1-3-vo-c.json · vo-3-11-radius-quotientengrenzen · solution
**Befund:** „liegen sie schließlich gleichmäßig über \(1\), also folgt Divergenz“. Hier fehlt, wie in
Befund 11, der Schritt von der Betragsreihe zur Reihe selbst. Das Skriptum ergänzt ihn ausdrücklich
([#bem-9]): „(Im zweiten Fall ist ab einem Index \(\lvert a_{n+1}x^{n+1}\rvert\ge q\,\lvert a_nx^n\rvert\)
mit \(q>1\), die Glieder bilden also keine Nullfolge.)“
**Korrektur:** `"Ist \\(|z|>\\limsup r_n\\), gilt schließlich \\(|a_{n+1}z^{n+1}|\\ge q|a_nz^n|\\) mit einem festen \\(q>1\\). Die Glieder bilden also keine Nullfolge, und die Reihe divergiert."`

### 13. [Verbesserung] analysis-1-3-vo-c.json · vo-3-11-identitaet-koeffizienten · solution
**Befund:** „Diese Potenzreihe hat positiven Radius.“ steht ohne Begründung. Ebenso fehlt, warum die
Darstellung \((A(z)-B(z))/z^K=\sum_{\ell}(a_{\ell+K}-b_{\ell+K})z^\ell\) gilt: Die Glieder mit \(k<K\)
heben sich auf. Beides ist für den Einsatz von Lemma 4 nötig. Das Skriptum ([#satz-2.25]) sagt: „Die
rechte Seite ist eine PR, die für diese \(x\) konvergiert, ihr Konvergenzradius ist also mindestens
\(\min(R_A,R_B)>0\).“
**Korrektur:** Absatz 2, ersten Satz ersetzen durch:
`"Wegen \\(a_k=b_k\\) für \\(k<K\\) fallen die ersten \\(K\\) Glieder weg. Die rechte Seite konvergiert für alle \\(0<|z|<\\min(R_A,R_B)\\), ihr Konvergenzradius ist also mindestens \\(\\min(R_A,R_B)>0\\)."`

### 14. [Verbesserung] analysis-1-3-vo-c.json · vo-3-12-cauchy-produkt-doppelsumme · checks
**Befund:** „als Produkt zweier endlicher Betragsreihen“ ist missverständlich, denn die Reihen sind
unendlich. Gemeint ist: mit endlicher Summe, also konvergent.
**Korrektur:** `"Die absolute Doppelsumme wird als Produkt zweier konvergenter Betragsreihen ausgewertet."`

### 15. [Hinweis] analysis-1-3-vo-a.json · vo-3-1-harmonische-reihe-blockbeweis · source
**Befund:** Absatz 3 und Prüfpunkt 3 fragen Satz 2.11 ab. Keine Lernfrage von Kapitel 3 hat
`source: "satz-2.11"`. Der Abschnittsanker umfasst Satz 2.11 zwar, zeigt aber nicht gezielt darauf.
**Korrektur:** Optional `"source": "satz-2.11"` setzen, oder Satz 2.11 als eigene Karte abtrennen.

### 16. [Hinweis] analysis-1-3-vo-a.json · vo-3-2-vergleich-asymptotik · source
**Befund:** Der abgefragte Inhalt (limsup/liminf-Vergleich und Anwendung auf \(\binom{1/2}n\)) steht
direkt unter dem Beweis von [#satz-2.12]. Der Anker zeigt nur auf den Abschnittsanfang mit der \(p\)-Reihe.
**Korrektur:** Optional `"source": "satz-2.12"`.

### 17. [Hinweis] analysis-1-3-vo-c.json · vo-3-10-alternierende-beispiele · solution
**Befund:** Die ID verspricht Beispiele. Die Lösung enthält aber keines, obwohl das Skriptum zwei nennt:
\(\ln2\) und \(\pi/4\) ([#satz-2.23], nach dem Beweis). Die alternierende harmonische Reihe ist dort auch
das Standardbeispiel einer bedingt konvergenten Reihe: „die nach Satz 2.23 bedingt konvergiert“
([#satz-2.22], Lernbeispiel).
**Korrektur:** An Absatz 2 anhängen:
`"Beispiele: \\(\\sum_{n\\ge1}(-1)^{n-1}/n=\\ln2\\) und \\(\\sum_{n\\ge0}(-1)^n/(2n+1)=\\pi/4\\) konvergieren nach Leibniz, aber nur bedingt, denn \\(\\sum1/n\\) und \\(\\sum1/(2n+1)\\ge\\sum1/(2n+2)\\) divergieren. Die Summenwerte stehen im Skriptum ohne Herleitung."`

### 18. [Hinweis] analysis-1-3-vo-c.json · vo-3-12-umentwicklung · checks
**Befund:** „Der Koeffizientensumme liegt \(n\ge k\) zugrunde.“ ist schwer lesbar.
**Korrektur:** `"Die Reihe für \\(b_k(z_0)\\) läuft über \\(n\\ge k\\)."`
