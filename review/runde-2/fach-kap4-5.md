# Fachprüfung (Korrektheit und Abdeckung) · Kapitel 4 und 5 · Runde 2

Geprüft: analysis-1-4-1.json (16 Einträge, davon 4 Quiz und die Transferprobe transfer-01),
analysis-1-4-rest.json (14), analysis-1-4-vertiefung.json (8, davon neu vo-4-3-wurzel-existenz),
analysis-1-5-vo.json (17); zusammen 55 Einträge. Jeder Eintrag Feld für Feld gegen
review/skriptum/kapitel-4.md (§ 4.1–4.5) und kapitel-5.md (§ 5.1–5.3), Schwerpunkt auf den
Änderungen seit ae85cdd (git diff) und den Entscheidungen in review/runde-1/korrektur-kap4-5.md.
`node tools/check-learn-content.mjs`: 334 Einträge, keine Fehler.

Ergebnis: 0 Fehler, 3 Verbesserungen, 1 Hinweis

## Zusammenfassung der Prüfung

- **Korrekturen aus Runde 1:** Alle in korrektur-kap4-5.md als übernommen markierten Änderungen
  stehen in den Dateien und sind mathematisch korrekt. Durch die Korrekturen ist kein neuer Fehler
  entstanden. Nachgerechnet habe ich besonders: die Abschätzungskette in algebra-minimum-proof und
  vo-4-5-fundamentalsatz-vollstaendig (\(r-1\ge2R\Rightarrow R\frac{r^n-1}{r-1}\le\frac{r^n-1}{2}\)),
  die Zerlegung in vo-5-3-exp-eindeutigkeit (Indexgrenzen \(0..N\), \(N+1..n\), \(N+1..\infty\) für
  \(n\ge N\), beide Reste \(<\varepsilon/4\)), \(|R(t)|/t^k=t|\alpha|^{k+1}|q(\alpha t)|\) in
  vo-4-5-richtung-und-rest, \(\prod_{j=1}^{n-1}|s-j|\le n!\) und \((-1)^{n-1}/n\) in
  vo-5-1-binomialquotient-s, \(x_n=(1/2)^{1/n}\) in vo-4-2-punktweiser-grenzwert, Bernoulli-Kette
  \(1+(\ell-1)a\ge1\) im neuen Eintrag vo-4-3-wurzel-existenz.
- **Quiz:** delta-order-quiz (1), sequence-domain-quiz (2), sequence-negation-quiz (0),
  composition-quiz (1): jeweils genau eine Option richtig, `correct` stimmt, Feedback passt.
  Die umformulierte richtige Option in sequence-negation-quiz ist die korrekte Negation von Definition 27.
- **Transferprobe transfer-01:** Frage und Titel sind neutral und nennen weder Methode
  (Folgenkriterium oder Definition) noch Ergebnis. Lösung korrekt (\(f(0)=0\), \(x_n=-1/n\),
  \(f(x_n)=2\); Einschränkung mit \(\delta=\varepsilon\)). Hinweise nennen die Methode, erscheinen laut
  LEARN-WORKFLOW.md aber erst auf ausdrückliche Aktion. Das ist zulässig.
- **Abdeckung:** Jedes Element von Kapitel 4 und 5 wird abgefragt:
  Def. 27 und Lipschitz-Lernbeispiel (continuity-definition, delta-*, lipschitz); Satz 3.1 mit Beweis
  (sequence-*, countersequence-card); Satz 3.2 mit Beweis (composition-*); Lernbeispiel Polynome
  (polynomial-proof); Def. 28 (uniform-definition); Satz 3.3 (uniform-limit-proof, vo-4-2-punktweiser-grenzwert);
  Satz 3.4 (weierstrass-test-proof); Bem. 11 (vo-4-2-stetige-funktionenreihe); Bem. 12
  (power-series-continuity); Satz 3.5 (zero-theorem); Satz 3.6 (intermediate-value-theorem);
  Lernbeispiel ℓ-te Wurzel (vo-4-3-wurzel-existenz); Def. 29 (vo-4-4-kompaktheit-bwe); Satz 3.7
  (bounded-on-compact); Satz 3.8 (extreme-value-theorem); Vorbemerkung zu Def. 30 und Def. 30
  (uniform-continuity-definition); Satz 3.9 (heine-cantor-proof, vo-4-4-heine-cantor-gegenpaare);
  Bem. 13 (vo-4-4-bild-eines-intervalls); Bem. 14 (compact-image-proof); Satz 3.10, Lemma 5, Lemma 6
  und Beweis von Satz 3.10 (algebra-*, vo-4-5-*); Einleitung § 5.1 und Def. 32
  (vo-5-1-grenzwert-fortsetzung); Def. 31 und Bem. 15 (vo-5-1-haeufungspunkt-menge); Bem. 16
  (vo-5-1-eindeutigkeit-grenzwert); Bem. 17 (vo-5-1-folgenkriterium-grenzwert); Satz 3.11
  (vo-5-1-cauchy-grenzwert); Beispiel Binomialreihe \(x\to0\) (vo-5-1-binomialquotient-x); Bem. 18
  (vo-5-1-binomialreihe-rational); Binomialreihe \(s\to0\) (vo-5-1-binomialquotient-s); Bem. 19 und
  einseitige Grenzwerte (vo-5-2-einseitige-definition); uneigentliche Grenzwerte
  (vo-5-2-grenzwert-varianten); Bem. 20 (vo-5-2-summenregel); Potenzen (vo-5-3-ganzzahlige-rationale-potenzen);
  Funktionalgleichung, \(f(0)=1\), Stetigkeit (vo-5-3-funktionalgleichung-normierung); Satz 3.12 mit
  Existenz und Eindeutigkeit (vo-5-3-exp-*). Keine fehlende Frage.
- **Begründet abgelehnte oder offen gelassene Punkte aus Runde 1:** vo-4-4-kompaktheit-bwe bleibt `card`
  mit „Zusatz (nicht im Skriptum)“, vo-5-2-zwei-seiten bleibt als Zusatz, vo-5-1-binomialreihe-rational
  mit dem geänderten Hinweis. Die Begründungen halte ich für richtig. Insbesondere stimmt, dass
  \(B_uB_v=B_{u+v}\) nur im ersten Schritt mit \(u=v\) angewandt wird. Ich melde diese Punkte nicht erneut.

## Befunde

### 1. [Verbesserung] analysis-1-4-vertiefung.json · vo-4-5-richtung-und-rest · question
**Befund:** Die Frage beginnt mit „Ein normiertes Polynom hat die Form \(p(z)=1+bz^k+z^{k+1}q(z)\) …“.
„Normiertes Polynom“ bedeutet üblicherweise Leitkoeffizient \(1\). Gemeint ist hier aber
\(p(0)=1\), also die Normierung \(p(w)=P(z_0+w)/P(z_0)\) aus dem Beweis von Lemma 6. Das Skriptum
(`[#lem-6]`) sagt nicht „normiert“, sondern: „Setze \(p(w)=\frac{P(z_0+w)}{P(z_0)}\). Dann ist \(p\)
ein Polynom vom Grad \(n\ge1\) mit \(p(0)=1\)“. Lernende, die den üblichen Begriff kennen, werden
dadurch in die Irre geführt.
**Korrektur:** question ersetzen durch:
`"Wie im Beweis von Lemma 6 sei \\(p(w)=P(z_0+w)/P(z_0)\\), also \\(p(0)=1\\). Dann hat \\(p\\) die Form \\(p(z)=1+bz^k+z^{k+1}q(z)\\) mit \\(b\\ne0\\), \\(k\\ge1\\) und einem Polynom \\(q\\). Warum liefert die Wahl \\(b\\alpha^k=-1\\) für hinreichend kleines \\(t>0\\) die Ungleichung \\(|p(\\alpha t)|<|p(0)|\\)?"`

### 2. [Verbesserung] analysis-1-5-vo.json · vo-5-3-exp-eindeutigkeit · solution[0]
**Befund:** Die Lösung behauptet „Setze \(w_n=n(f(z/n)-1)\to Cz=\zeta\)“ ohne Begründung. Das ist der
Schritt, an dem die Grenzwertbedingung überhaupt eingeht (vgl. checks[0]: „Die Grenzwertbedingung
liefert \(w_n\to Cz\)“). Das Skriptum (`[#satz-3.12]`) gibt dazu die Umformung an:
„\(w_n:=n\bigl(f(\tfrac zn)-1\bigr)=z\cdot\dfrac{f(z/n)-1}{z/n}\). Dann gilt \(\lim w_n=Cz\)“.
Damit greift das Folgenkriterium für Funktionsgrenzwerte (Bem. 17) mit \(z/n\to0\), \(z/n\ne0\).
Ohne diese Zeile kann man den Prüfpunkt nicht an der Lösung abgleichen.
**Korrektur:** solution[0] ersetzen durch:
`"Für \\(z=0\\) gilt \\(f(0)=1\\), denn der Grenzwert schließt die Nullfunktion aus. Für \\(z\\ne0\\) liefert die Funktionalgleichung \\(f(z)=f(z/n)^n\\). Setze \\(w_n=n(f(z/n)-1)=z\\cdot\\frac{f(z/n)-1}{z/n}\\). Wegen \\(z/n\\to0\\) und \\(z/n\\ne0\\) folgt mit dem Folgenkriterium für Funktionsgrenzwerte (Bemerkung 17) \\(w_n\\to Cz=:\\zeta\\)."`

### 3. [Verbesserung] analysis-1-4-rest.json · extreme-value-theorem · solution[0]
**Befund:** Laut checks[0] muss die Existenz des Supremums begründet werden. Die Lösung sagt nur „Wegen
der Stetigkeit auf dem nichtleeren Kompaktum ist \(f(K)\) nichtleer und beschränkt“. Dass Stetigkeit
auf einem Kompaktum Beschränktheit liefert, ist aber gerade Satz 3.7. Ohne den Verweis wirkt die
Begründung wie eine bloße Behauptung. Das Skriptum (`[#satz-3.8]`, Beweis): „Nach Satz 3.7 ist
\(f(K)\) eine beschränkte Teilmenge von \(\mathbb R\) und besitzt damit Infimum und Supremum“. Auch
„wähle \(x_n\)“ ist im Skriptum begründet: „Nach Definition des Supremums gilt …“.
**Korrektur:** solution[0] ersetzen durch:
`"Nach Satz 3.7 ist \\(f(K)\\) beschränkt, wegen \\(K\\ne\\emptyset\\) nichtleer. Also existieren \\(s=\\sup f(K)\\) und \\(\\inf f(K)\\) in \\(\\mathbb R\\). Nach Definition des Supremums gibt es zu jedem \\(n\\) ein \\(x_{n} \\in K\\) mit \\(s - 1/n < f(x_{n}) \\le s\\)."`

### 4. [Hinweis] analysis-1-4-1.json · polynomial-proof · source; analysis-1-5-vo.json · vo-5-1-binomialquotient-x, vo-5-1-binomialquotient-s · source
**Befund:** Die Lernbeispiele ohne eigenen Anker verweisen auf den Abschnittsanfang
(`stetigkeit-und-folgenkriterium`, `funktionsgrenzwerte`). Für vo-4-3-wurzel-existenz hat Runde 1 dagegen
den nächstgelegenen Elementanker `satz-3.6` gewählt („näher am Beispiel als der Abschnittsanker“).
Im Skriptum steht das Polynom-Lernbeispiel direkt nach `[#satz-3.2]`, das Beispiel \(x\to0\) direkt
nach `[#satz-3.11]` und der Abschnitt „Fixiertes \(x\), variables \(s\)“ direkt nach `[#bem-18]`.
Die Anker sind nicht falsch, führen aber an den Anfang eines langen Abschnitts.
**Korrektur (optional, einheitlich mit Runde 1):** polynomial-proof `"source": "satz-3.2"`,
`"sourceLabel": "§ 4.1 · Lernbeispiel nach Satz 3.2"`; vo-5-1-binomialquotient-x `"source": "satz-3.11"`,
`"sourceLabel": "§ 5.1 · Beispiel Binomialreihe nach Satz 3.11"`; vo-5-1-binomialquotient-s
`"source": "bem-18"`, `"sourceLabel": "§ 5.1 · Binomialreihe im Parameter, nach Bemerkung 18"`.

## Keine Befunde der Stufe Fehler

Ich habe keinen mathematischen Fehler, keinen falschen Abschnitt oder Anker und keine fehlende Frage
gefunden. Auch die Quizauswertung und die Neutralität der Transferprobe sind in Ordnung.
