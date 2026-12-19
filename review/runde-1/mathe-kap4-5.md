# Mathematische Korrektheit · Kapitel 4 und 5 · Runde 1

Geprüft: `analysis-1-4-1.json` (16 Einträge), `analysis-1-4-rest.json` (14), `analysis-1-4-vertiefung.json` (7), `analysis-1-5-vo.json` (17), insgesamt 54 Einträge, jedes Feld (question, hints, solution, checks, options/correct, source). Skriptum §§ 4.1–4.5 (Def. 27–30, Satz 3.1–3.10, Bem. 11–14, Lemma 5–6, Lernbeispiele) und §§ 5.1–5.3 (Def. 31–32, Bem. 15–20, Satz 3.11–3.12, Binomialreihe, Potenzen, Funktionalgleichung). Alle Rechnungen nachgerechnet (Polynom-Schranke, Lemma-5-Abschätzung, Gegenbeispiel \(x^n\), Binomialquotient in \(s\), Cauchy-Produkt der Exponentialreihe, \(P_{n,k}\)-Entwicklung). Alle `correct`-Indizes der Quizfragen stimmen. Alle `satz-3.x`-Anker zeigen auf den richtigen Satz. `node tools/check-learn-content.mjs`: keine Fehler.
Ergebnis: 1 Fehler, 16 Verbesserungen, 4 Hinweise

## Befunde

### 1. [Fehler] analysis-1-5-vo.json · vo-5-3-exp-eindeutigkeit · solution
**Befund:** Absatz 3 wählt \(N\) nur nach der Restbedingung: „Für alle hinreichend großen \(n\) gilt \(|w_n|\le M=|\zeta|+1\). Wähle \(N\) so groß, dass der Rest von \(\sum M^k/k!\) ab \(k>N\) kleiner als \(\varepsilon/4\) ist. Für \(n\ge N\) sind die beiden Reihenreste zusammen kleiner als \(\varepsilon/2\), da ihre Summanden jeweils durch \(M^k/k!\) beschränkt sind.“ Die Schranke \(|P_{n,k}w_n^k|\le M^k\) gilt aber nur für die \(n\), für die \(|w_n|\le M\) ist. Das so gewählte \(N\) garantiert das nicht; für \(n\ge N\) kann \(|w_n|>M\) sein, und dann ist die Abschätzung falsch. Genau diese Reihenfolge der Wahlen ist der Kern des Beweises (der Titel lautet „ohne unzulässigen Summengrenzübergang“). Das Skriptum wählt \(N\) für beide Bedingungen gleichzeitig: „gibt es \(N\) mit \(\sum_{k=N+1}^\infty\frac{(\lvert \zeta\rvert+1)^k}{k!}<\frac\varepsilon 4\) und \(\lvert w_n\rvert<\lvert \zeta\rvert+1\) für alle \(n\ge N\)“ [#satz-3.12]. Außerdem wird nicht gesagt, welche „beiden Reihenreste“ gemeint sind, weil die Zerlegung der Differenz fehlt.
**Korrektur:** Absatz 3 ersetzen durch:
```json
"Sei \\(\\varepsilon>0\\) und \\(M=|\\zeta|+1\\). Wähle \\(N\\) so groß, dass gleichzeitig \\(\\sum_{k=N+1}^\\infty M^k/k!<\\varepsilon/4\\) und \\(|w_n|\\le M\\) für alle \\(n\\ge N\\) gilt; das zweite ist möglich wegen \\(w_n\\to\\zeta\\). Für \\(n\\ge N\\) zerlege \\[f(z)-\\sum_{k=0}^\\infty\\frac{\\zeta^k}{k!}=\\sum_{k=0}^{N}\\frac{P_{n,k}w_n^k-\\zeta^k}{k!}+\\sum_{k=N+1}^{n}\\frac{P_{n,k}w_n^k}{k!}-\\sum_{k=N+1}^\\infty\\frac{\\zeta^k}{k!}.\\] Wegen \\(0\\le P_{n,k}\\le1\\), \\(|w_n|\\le M\\) und \\(|\\zeta|\\le M\\) sind die beiden letzten Summen betragsmäßig jeweils kleiner als \\(\\varepsilon/4\\), zusammen also kleiner als \\(\\varepsilon/2\\)."
```
Absatz 4 kann bleiben; er sollte nur mit „Bei festem \\(N\\) gilt für die endlich vielen Indizes \\(k\\le N\\) …“ beginnen, damit klar ist, dass \(N\) jetzt nicht mehr von \(n\) abhängt.

### 2. [Verbesserung] mehrere Dateien · source / sourceLabel
**Befund:** Sechs Einträge verweisen auf den Abschnittsanker, obwohl das abgefragte Element einen eigenen Anker hat. Der Sprung landet dann am Abschnittsanfang statt beim Element:
| Datei | id | jetzt | Element im Skriptum |
|---|---|---|---|
| analysis-1-4-rest.json | uniform-definition | `gleichmäßige-konvergenz` | Definition 28 [#def-28] |
| analysis-1-4-rest.json | power-series-continuity | `gleichmäßige-konvergenz` | Bemerkung 12 [#bem-12] |
| analysis-1-4-rest.json | uniform-continuity-definition | `stetige-funktionen-auf-kompakten-mengen` | Definition 30 [#def-30] |
| analysis-1-4-rest.json | compact-image-proof | `stetige-funktionen-auf-kompakten-mengen` | Bemerkung 14 [#bem-14] |
| analysis-1-4-rest.json | algebra-minimum-proof | `fundamentalsatz-der-algebra` | Lemma 5 [#lem-5] |
| analysis-1-4-rest.json | algebra-zero-proof | `fundamentalsatz-der-algebra` | Lemma 6 [#lem-6] |

**Korrektur:**
- uniform-definition: `"source": "def-28"`, `"sourceLabel": "§ 4.2 · Definition 28"`
- power-series-continuity: `"source": "bem-12"`, `"sourceLabel": "§ 4.2 · Bemerkung 12"`
- uniform-continuity-definition: `"source": "def-30"`, `"sourceLabel": "§ 4.4 · Definition 30"`
- compact-image-proof: `"source": "bem-14"`, `"sourceLabel": "§ 4.4 · Bemerkung 14"`
- algebra-minimum-proof: `"source": "lem-5"`, `"sourceLabel": "§ 4.5 · Lemma 5"`
- algebra-zero-proof: `"source": "lem-6"`, `"sourceLabel": "§ 4.5 · Lemma 6"`

(Abschnittsanker ohne Alternative sind in Ordnung: `polynomial-proof`, `transfer-01`, `vo-5-1-binomialquotient-x`, `vo-5-1-binomialquotient-s`, `vo-5-2-*`, `vo-5-3-ganzzahlige-rationale-potenzen`, `vo-5-3-funktionalgleichung-normierung`. Die Lernbeispiele und Absätze, die sie abfragen, haben keinen eigenen Anker.)

### 3. [Verbesserung] analysis-1-4-1.json · continuity-definition · solution
**Befund:** Die Frage fragt ausdrücklich: „In welcher Reihenfolge werden diese Größen und der Punkt \(x\in U\) gewählt?“ Die Lösung nennt die Reihenfolge nur implizit. Außerdem stehen in „\\(U \\subseteq \\mathbb{C}, f\\) auf U definiert“ ein Komma und \(f\) innerhalb der Formel, und \(U\) außerhalb steht nicht in Mathe-Schrift. Skriptum: \(\forall\varepsilon>0\ \exists\delta>0\ \forall x\in U:\ \lvert x-x_0\rvert<\delta\Rightarrow\lvert f(x)-f(x_0)\rvert<\varepsilon\) [#def-27].
**Korrektur:**
```json
"solution": [
  "Sei \\(U\\subseteq\\mathbb R\\) oder \\(U\\subseteq\\mathbb C\\), \\(f\\) auf \\(U\\) definiert und \\(x_0\\in U\\). \\(f\\) heißt stetig in \\(x_0\\), wenn \\[\\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in U:\\ |x-x_0|<\\delta\\ \\Rightarrow\\ |f(x)-f(x_0)|<\\varepsilon.\\]",
  "Reihenfolge: Zuerst wird \\(\\varepsilon>0\\) beliebig vorgegeben, dann wird \\(\\delta>0\\) (abhängig von \\(\\varepsilon\\) und \\(x_0\\)) gewählt, erst danach wird ein beliebiges \\(x\\in U\\) betrachtet.",
  "Stetigkeit auf \\(U\\) bedeutet Stetigkeit in jedem Punkt \\(x_0\\in U\\)."
]
```

### 4. [Verbesserung] analysis-1-4-1.json · sequence-negation-quiz · options[0].label
**Befund:** Die richtige Option lautet „Es gibt ein festes \(\varepsilon > 0\), das für beliebig kleine Umgebungen einen Fehler von mindestens \(\varepsilon\) liefert.“ Das ist unpräzise: Man kann es so lesen, dass alle Punkte der Umgebung den Fehler haben. Genau diese Fehlvorstellung soll Option 2 als falsch entlarven. Die Negation verlangt nur einen Punkt je Umgebung (Skriptum, Rückrichtung von [#satz-3.1]: „zu jedem \(\delta=\frac1n\) ein \(x_n\in U\) mit …“).
**Korrektur:**
```json
"label": "Es gibt ein festes \\(\\varepsilon>0\\), sodass jede \\(\\delta\\)-Umgebung von \\(x_0\\) (für jedes \\(\\delta>0\\)) mindestens einen Punkt \\(x\\in U\\) mit \\(|f(x)-f(x_0)|\\ge\\varepsilon\\) enthält."
```

### 5. [Verbesserung] analysis-1-4-1.json · sequence-full-proof · solution[2]
**Befund:** In der Rückrichtung heißt es „Dann gilt \(x_n\to x_0\), aber \(f(x_n)\) konvergiert nicht gegen \(f(x_0)\).“ Beide Schritte werden nicht begründet. Prüfpunkt 4 verlangt aber, dass „beide Eigenschaften der Gegenfolge“ zum Widerspruch führen.
**Korrektur:** Den Satz ersetzen durch: `"Wegen \\(|x_n-x_0|<1/n\\) gilt \\(x_n\\to x_0\\); wegen \\(|f(x_n)-f(x_0)|\\ge\\varepsilon\\) für alle \\(n\\) konvergiert \\(f(x_n)\\) aber nicht gegen \\(f(x_0)\\). Das widerspricht der Voraussetzung."`

### 6. [Verbesserung] analysis-1-4-1.json · transfer-01 · question, hints, solution
**Befund:** (a) Das Intervall ist überall als „\\([0, \\infty\\))“ geschrieben: Die schließende Klammer steht außerhalb der Formel, die Formel selbst ist unbalanciert. (b) Lösung, Absatz 3: „Auf \([0,\infty)\) hat jede gegen 0 konvergente Folge dieselbe Bildfolge.“ Das ist missverständlich (dieselbe wie was?). Gemeint ist \(f(x_n)=x_n\).
**Korrektur:** (a) überall `\\([0,\\infty)\\)`. (b) `"Auf \\([0,\\infty)\\) gilt für jede Folge \\(x_n\\to0\\) in der Definitionsmenge \\(f(x_n)=x_n\\to0=f(0)\\); nach dem Folgenkriterium ist die Einschränkung stetig in 0."`

### 7. [Verbesserung] analysis-1-4-rest.json · uniform-limit-proof · solution
**Befund:** Die Frage lautet „Formuliere und beweise …“, aber die Lösung formuliert den Satz nicht (es fehlt: \(f_n\) in \(x_0\) stetig, \(f_n\to f\) gleichmäßig auf \(U\)). Die Schlussformel springt von der Summe der drei Beträge direkt zu „\(<\varepsilon\)“, ohne \(\frac\varepsilon3+\frac\varepsilon3+\frac\varepsilon3\) zu zeigen. Prüfpunkt 3 („Die drei Abschätzungen werden kombiniert“) hat so keine Entsprechung in der Lösung. Skriptum [#satz-3.3].
**Korrektur:** Vor Absatz 1 einfügen: `"Satz: Seien \\(f_n:U\\to\\mathbb R\\) in \\(x_0\\in U\\) stetig und \\(f_n\\to f\\) gleichmäßig auf \\(U\\). Dann ist \\(f\\) in \\(x_0\\) stetig."` Letzte Zeile der Formel ersetzen durch `&<\\tfrac\\varepsilon3+\\tfrac\\varepsilon3+\\tfrac\\varepsilon3=\\varepsilon.` und davor ergänzen: „Erster und dritter Summand nach Wahl von \\(N\\) (für \\(y=x\\) bzw. \\(y=x_0\\)), zweiter nach Wahl von \\(\\delta\\).“

### 8. [Verbesserung] analysis-1-4-rest.json · weierstrass-test-proof · solution, checks
**Befund:** „\(|F_n(x)-f(x)|\le\sum_{k>n}a_k\)“ wird ohne Zwischenschritt behauptet. Im Skriptum steht \(\lvert F_n(x)-f(x)\rvert=\bigl\lvert\sum_{\ell=n+1}^\infty f_\ell(x)\bigr\rvert\le\sum_{\ell=n+1}^\infty\lvert f_\ell(x)\rvert\le\sum_{\ell=n+1}^\infty a_\ell\) [#satz-3.4]. Es gibt nur einen Prüfpunkt, und der Kern (die Schranke ist unabhängig von \(x\)) wird nicht geprüft.
**Korrektur:** Absatz 2: `"Für alle \\(x\\in U\\) gilt \\(|F_n(x)-f(x)|=\\bigl|\\sum_{k=n+1}^\\infty f_k(x)\\bigr|\\le\\sum_{k=n+1}^\\infty|f_k(x)|\\le\\sum_{k=n+1}^\\infty a_k\\). Zu \\(\\varepsilon>0\\) gibt es \\(N\\) mit \\(\\sum_{k=n+1}^\\infty a_k<\\varepsilon\\) für alle \\(n\\ge N\\). Dieses \\(N\\) hängt nicht von \\(x\\) ab, also ist die Konvergenz gleichmäßig."` Prüfpunkte ergänzen: `"Der Reihenrest wird über die Dreiecksungleichung für Reihen durch \\(\\sum_{k>n}a_k\\) abgeschätzt."`, `"Das gewählte \\(N\\) hängt nur von \\(\\varepsilon\\), nicht von \\(x\\) ab."`

### 9. [Verbesserung] analysis-1-4-rest.json · intermediate-value-theorem · solution[2] (und neue Frage)
**Befund:** Absatz 3 (Existenz der \(\ell\)-ten Wurzel) beantwortet nichts, wonach die Frage fragt, und hat keinen Prüfpunkt. Außerdem fehlt die Begründung für \(g(1+c)>0\). Das Skriptum braucht dafür Bernoulli: \((1+a)^\ell-a\ge1+\ell a-a\ge1>0\) (Lernbeispiel nach [#satz-3.6]). Das Lernbeispiel ist ein eigenständiges VO-Beispiel und verdient eine eigene Frage.
**Korrektur:** Absatz 3 aus `intermediate-value-theorem` streichen und folgenden Eintrag in `analysis-1-4-vertiefung.json` aufnehmen:
```json
{
  "id": "vo-4-3-wurzel-zws",
  "voSection": "4.3",
  "type": "proof",
  "title": "Existenz und Eindeutigkeit der ℓ-ten Wurzel",
  "source": "satz-3.6",
  "sourceLabel": "§ 4.3 · Lernbeispiel nach Satz 3.6",
  "question": "Sei \\(a>0\\) und \\(\\ell\\in\\mathbb N\\). Zeige mit dem Zwischenwertsatz, dass es genau ein \\(\\xi\\ge0\\) mit \\(\\xi^\\ell=a\\) gibt. Auf welchem Intervall wendest du den Satz an, und warum ist der rechte Randwert positiv?",
  "hints": [
    "Betrachte \\(f(x)=x^\\ell-a\\). Der linke Rand ist \\(0\\). Für den rechten Rand probiere \\(1+a\\) und schätze \\((1+a)^\\ell\\) nach unten ab.",
    "Für die Eindeutigkeit nimm zwei Lösungen \\(0\\le\\xi_1<\\xi_2\\) an und vergleiche ihre \\(\\ell\\)-ten Potenzen."
  ],
  "solution": [
    "Sei \\(f(x)=x^\\ell-a\\). Als Polynom ist \\(f\\) stetig auf \\([0,1+a]\\). Es gilt \\(f(0)=-a<0\\) und nach Bernoulli \\(f(1+a)=(1+a)^\\ell-a\\ge1+\\ell a-a\\ge1>0\\).",
    "Also liegt \\(0\\) zwischen \\(f(0)\\) und \\(f(1+a)\\). Der Zwischenwertsatz liefert \\(\\xi\\in[0,1+a]\\) mit \\(f(\\xi)=0\\), also \\(\\xi^\\ell=a\\) und \\(\\xi\\ge0\\).",
    "Eindeutigkeit unter den \\(\\xi\\ge0\\): Wären \\(0\\le\\xi_1<\\xi_2\\) zwei Lösungen, so wäre \\(a=\\xi_1^\\ell<\\xi_2^\\ell=a\\), ein Widerspruch."
  ],
  "checks": [
    "Die Stetigkeit von \\(f\\) auf dem kompakten Intervall wird genannt.",
    "Das Vorzeichen bei \\(1+a\\) wird mit Bernoulli begründet.",
    "Die Eindeutigkeit wird nur unter nichtnegativen Lösungen behauptet und über strenge Monotonie gezeigt."
  ]
}
```

### 10. [Verbesserung] analysis-1-4-rest.json · bounded-on-compact · checks[1], question
**Befund:** Der Prüfpunkt „Mindestens \(n_k\) bildet auf der Teilfolge die wachsende untere Schranke.“ ist sprachlich kaum verständlich. Die Frage nennt weder \(K\) noch \(f\), die Lösung benutzt aber beide.
**Korrektur:** Prüfpunkt: `"Auf der Teilfolge gilt \\(|f(x_{n_k})|\\ge n_k\\to\\infty\\), im Widerspruch zur Beschränktheit der konvergenten Bildfolge."` Frage: `"Sei \\(K\\subseteq\\mathbb R\\) oder \\(\\mathbb C\\) kompakt und \\(f:K\\to\\mathbb R\\) (oder \\(\\mathbb C\\)) stetig. Beweise, dass \\(f\\) auf \\(K\\) beschränkt ist."`

### 11. [Verbesserung] analysis-1-4-rest.json · uniform-continuity-definition · question, solution
**Befund:** Frage: „erkläre den Unterschied zur Stetigkeit in einem festen Punkt“. Lösung: „Bei Stetigkeit im Punkt darf \(\delta\) zusätzlich vom Fixpunkt abhängen.“ Bei einem festen Punkt gibt es nur einen Punkt, von dem \(\delta\) abhängen könnte. Die Abhängigkeit \(\delta=\delta(\varepsilon,x_0)\) ist erst beim Vergleich mit Stetigkeit **auf \(U\)** (in jedem Punkt) sinnvoll. So steht es im Skriptum: „Dabei hängt \(\delta=\delta(\varepsilon,x_0)\) von \(\varepsilon\) und von \(x_0\) ab. Wir wollen die Abhängigkeit von \(x_0\) streichen.“ (vor [#def-30]). Den eigentlichen Unterschied, die Stellung des Quantors \(\forall x_0\), zeigt die Lösung nicht.
**Korrektur:** Frage: `"Definiere die gleichmäßige Stetigkeit auf \\(U\\) und erkläre den Unterschied zur Stetigkeit auf \\(U\\) (Stetigkeit in jedem Punkt)."` Lösung, zweiter Satz ersetzen durch: `"Stetigkeit auf \\(U\\) lautet \\(\\forall x_0\\in U\\ \\forall\\varepsilon>0\\ \\exists\\delta>0\\ \\forall x\\in U:\\ |x-x_0|<\\delta\\Rightarrow|f(x)-f(x_0)|<\\varepsilon\\); dort darf \\(\\delta=\\delta(\\varepsilon,x_0)\\) vom Punkt abhängen. Bei gleichmäßiger Stetigkeit steht \\(\\exists\\delta\\) vor allen Punkten: \\(\\delta\\) hängt nur von \\(\\varepsilon\\) ab."`

### 12. [Verbesserung] analysis-1-4-rest.json · algebra-minimum-proof · checks[1]
**Befund:** „Der lokale Extremwertsatz wird auf eine kompakte Kreisscheibe angewendet.“ Einen „lokalen Extremwertsatz“ gibt es im Skriptum nicht. Verwendet wird Satz 3.8 (Satz vom Minimum und Maximum, [#satz-3.8]) für die stetige reellwertige Funktion \(|P|\) auf einem Kompaktum.
**Korrektur:** `"Der Satz vom Minimum und Maximum (Satz 3.8) wird auf \\(|P|\\) auf der kompakten Kreisscheibe \\(|z|\\le R'\\) angewendet."`

### 13. [Verbesserung] analysis-1-4-rest.json · algebra-zero-proof · solution
**Befund:** Die Frage fragt: „Wofür braucht man im Beweis eine komplexe Wurzel?“ Die Lösung benutzt die Wurzel nur („Mit einer komplexen \(k\)-ten Wurzel von \(-1/b\) wähle \(\alpha\) …“), erklärt aber nicht, wofür sie gebraucht wird. Auch die Existenz von \(k\) und \(b\ne0\) wird nicht begründet (\(p\) ist nicht konstant, weil \(\deg p=n\ge1\)). Das Skriptum weist ausdrücklich darauf hin, dass die Existenz \(k\)-ter Wurzeln in \(\mathbb C\) hier vorausgesetzt wird und erst in Kapitel 6 aus der Eulerschen Formel folgt [#lem-6].
**Korrektur:** In Absatz 1 nach „Schreibe …“ ergänzen: `"(möglich, da \\(p\\) ein Polynom vom Grad \\(n\\ge1\\) ist und damit nicht konstant)"`. Absatz 3 anfügen: `"Die Wurzel braucht man, um die Richtung \\(\\alpha\\) so zu wählen, dass der führende Störterm \\(b(\\alpha t)^k=-t^k\\) negativ reell ist und damit den Betrag von \\(1\\) aus verkleinert. Ohne sie wüsste man nur, dass \\(bw^k\\) klein ist, nicht dass es in Richtung \\(-1\\) zeigt. Die Existenz \\(k\\)-ter Wurzeln in \\(\\mathbb C\\) setzt die VO hier voraus; sie folgt später aus der Eulerschen Formel (Kapitel 6)."`

### 14. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-5-richtung-und-rest · solution[1]
**Befund:** In der Lösung tritt \(R(t)\) auf („daher gilt \(|R(t)|/t^k\to0\)“), wird aber weder in der Frage noch in der Lösung definiert. Die Frage schreibt \(z^{k+1}q(z)\). Die Begründung „Der Rest enthält nur höhere Potenzen“ lässt offen, warum der Quotient gegen 0 geht.
**Korrektur:** Absatz 2 beginnen mit: `"Setze \\(R(t):=(\\alpha t)^{k+1}q(\\alpha t)\\), also \\(p(\\alpha t)=1-t^k+R(t)\\). Dann ist \\(|R(t)|/t^k=t\\,|\\alpha|^{k+1}|q(\\alpha t)|\\to0\\) für \\(t\\to0\\), da \\(q\\) als Polynom stetig und damit nahe \\(0\\) beschränkt ist."` Der Rest bleibt, ergänzt um die Ungleichung `\\(|p(\\alpha t)|\\le(1-t^k)+|R(t)|<1-\\tfrac12t^k<1=|p(0)|\\)`.

### 15. [Verbesserung] analysis-1-5-vo.json · vo-5-1-folgenkriterium-grenzwert · solution
**Befund:** Die Frage verlangt „Formuliere und beweise eine Bedingung über Folgen …“, die Lösung formuliert die Äquivalenz aber nirgends, sie beweist nur. Skriptum [#bem-17]: \(w_0=\lim_{x\to x_0}f(x)\iff\) für jede Folge \((x_n)\) in \(U\) mit \(x_0=\lim x_n\) gilt \(w_0=\lim f(x_n)\).
**Korrektur:** Als ersten Absatz einfügen: `"Aussage: \\(\\lim_{x\\to x_0}f(x)=w_0\\) gilt genau dann, wenn für jede Folge \\((x_n)\\) in \\(U\\) mit \\(x_n\\to x_0\\) auch \\(f(x_n)\\to w_0\\) gilt."` Im zweiten Absatz „Diese Folge konvergiert gegen \\(x_0\\)“ ergänzen zu „Wegen \\(|x_n-x_0|<1/n\\) konvergiert diese Folge gegen \\(x_0\\)“.

### 16. [Verbesserung] analysis-1-5-vo.json · vo-5-1-binomialquotient-s · solution[1]
**Befund:** Die Frage lautet „Berechne \(\lim_{s\to0}(B_s(x)-1)/s\)“, doch die Lösung endet mit „Einsetzen von \(s=0\) ergibt \(\sum(-1)^{n-1}x^n/n\)“. Es fehlt der Schluss, warum das der gesuchte Grenzwert ist: Die stetige Summenfunktion \(g(s)\) stimmt für \(0<|s|\le1\) mit dem Quotienten überein, also ist \(\lim_{s\to0}\) gleich \(g(0)\). Der Grenzwert wird auch nicht ausdrücklich als Ergebnis genannt. Skriptum: „\(\sum_{n=1}^\infty(-1)^{n-1}\frac{x^n}n=\lim_{s\to0}\frac{B_s(x)-1}{s}\)“ (§ 5.1, nach [#bem-18]).
**Korrektur:** Letzten Satz ersetzen durch: `"Die Summenfunktion \\(g(s)\\) ist also auf \\(|s|\\le1\\) stetig und stimmt für \\(0<|s|\\le1\\) mit \\((B_s(x)-1)/s\\) überein. Daher gilt \\[\\lim_{s\\to0}\\frac{B_s(x)-1}{s}=g(0)=\\sum_{n=1}^\\infty\\frac{(-1)(-2)\\cdots(-(n-1))}{n!}x^n=\\sum_{n=1}^\\infty(-1)^{n-1}\\frac{x^n}{n}.\\]"`

### 17. [Verbesserung] analysis-1-5-vo.json · vo-5-1-grenzwert-fortsetzung · question
**Befund:** Tippfehler: „Falls \(x_0\notin U\) liegt“ ist doppelt gemoppelt.
**Korrektur:** `"Falls \\(x_0\\notin U\\), wann lässt sich \\(f\\) dort stetig fortsetzen?"`

### 18. [Hinweis] analysis-1-4-vertiefung.json · vo-4-2-punktweiser-grenzwert · sourceLabel
**Befund:** Das Beispiel \(f_n(x)=x^n\) auf \([0,1]\) kommt im Skriptum nicht vor. Mathematisch ist es korrekt (nachgerechnet: \(x_n=(1/2)^{1/n}\in(0,1)\), \(|f_n(x_n)-f(x_n)|=\tfrac12\)). „§ 4.2 der VO-Mitschrift“ suggeriert aber eine Stelle in der VO.
**Korrektur:** `"sourceLabel": "Eigenes Beispiel zu Satz 3.3"` (ggf. `"origin": "Eigenes Beispiel"` wie bei `transfer-01`).

### 19. [Hinweis] analysis-1-4-1.json · lipschitz · checks[0]
**Befund:** „Die Schranke gilt für beide Punkte in U.“ Gemeint ist: für alle Punktepaare.
**Korrektur:** `"Die Lipschitz-Schranke gilt für alle Paare \\(x,y\\in U\\) mit derselben Konstante \\(L\\)."`

### 20. [Hinweis] analysis-1-5-vo.json · vo-5-3-exp-charakterisierung · solution[1]
**Befund:** Prüfpunkt 2 verlangt, dass der Konvergenzradius genannt wird. Die Lösung sagt nur „Die Reihe konvergiert für jedes \(z\)“. Das Skriptum nennt „Konvergenzradius \(=\infty\), siehe Quotiententest“ [#satz-3.12].
**Korrektur:** `"Die Reihe hat Konvergenzradius \\(\\infty\\) (Quotiententest), konvergiert also für jedes \\(z\\in\\mathbb C\\)."`

### 21. [Hinweis] analysis-1-4-rest.json · compact-image-proof · solution[1]
**Befund:** „In \(\mathbb R\) und \(\mathbb C\) ist dies äquivalent zur Kompaktheit.“ Das ist korrekt; die Rückrichtung (BWE \(\Rightarrow\) beschränkt und abgeschlossen) wird in `vo-4-4-kompaktheit-bwe` bewiesen. Ein Verweis würde die Lücke für Lernende schließen.
**Korrektur:** anfügen: `"(Die Rückrichtung BWE \\(\\Rightarrow\\) beschränkt und abgeschlossen: Unbeschränktheit liefert eine Folge mit \\(|y_n|\\ge n\\) ohne konvergente Teilfolge; Abgeschlossenheit folgt, weil jede konvergente Folge in \\(f(K)\\) eine Teilfolge mit Grenzwert in \\(f(K)\\) hat.)"`

## Ohne Befund
Alle übrigen Einträge sind mathematisch korrekt und entsprechen der Notation des Skriptums, darunter alle Quizfragen samt `correct`, die Beweise zu Satz 3.1, 3.2, 3.5, 3.7, 3.8, 3.9, 3.11, die Polynom-Abschätzung mit \(\delta=\min(1,\varepsilon/(C+1))\), die Lemma-5-Abschätzung \(|P(z)|\ge\frac12|a_n||z|^n\) für \(|z|\ge2R+1\), Vandermonde/rationale Exponenten, Funktionalgleichung/Normierung sowie der Existenzteil von Satz 3.12. Fehlende Fragen zu zentralen Aussagen der Kapitel 4 und 5 gibt es nicht, abgesehen vom Lernbeispiel „Existenz der \(\ell\)-ten Wurzel“, das bisher nur als Anhang einer anderen Lösung vorkommt (siehe Befund 9).
