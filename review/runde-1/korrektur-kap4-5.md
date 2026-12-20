# Korrektur · kap4-5 · Runde 1

Dateien: analysis-1-4-1.json, analysis-1-4-rest.json, analysis-1-4-vertiefung.json, analysis-1-5-vo.json.
Alle Befunde gegen review/skriptum/kapitel-4.md und kapitel-5.md geprüft.

| Befund (Datei#Nr) | Eintrag | Entscheidung | Kurzbegründung |
|---|---|---|---|
| abdeckung-kap4-5#1 + mathe-kap4-5#9 | vo-4-3-wurzel-existenz (neu) | übernommen, zusammengeführt | Lernbeispiel nach Satz 3.6 fehlte als Frage. Eine einzige neue Frage: ID aus abdeckung, Anker `satz-3.6` und sourceLabel aus mathe (näher am Beispiel als der Abschnittsanker). Bernoulli-Kette als Formelzeile, Eindeutigkeit über strenge Monotonie, ℓ≥1 explizit. In vertiefung zwischen 4.2 und 4.4 eingefügt (Abschnittsreihenfolge) statt am Ende. vo-4-3-wurzel-zws nicht angelegt. |
| abdeckung-kap4-5#1 (optional), #3, mathe-kap4-5#9 | intermediate-value-theorem | übernommen | Dritter Lösungsabsatz (Wurzel ohne Bernoulli) gestrichen, steht jetzt in der neuen Frage. |
| abdeckung-kap4-5#2 + mathe-kap4-5#19 | lipschitz | übernommen | Frage verlangt jetzt das Beispiel \(x^2\) auf \([-1,1]\); Lösung begründet \(|x+y|\le2\) und nennt \(L=2\); checks[0] auf „alle Paare“ umformuliert, Prüfpunkt zu \(L=2\) ergänzt. |
| abdeckung-kap4-5#4–9 + mathe-kap4-5#2 | uniform-definition, power-series-continuity, uniform-continuity-definition, compact-image-proof, algebra-minimum-proof, algebra-zero-proof | übernommen | Elementanker def-28, bem-12, def-30, bem-14, lem-5, lem-6; sourceLabels nach mathe (z. B. „§ 4.5 · Lemma 5“). |
| abdeckung-kap4-5#10 | altfragen-anki.json | nicht meine Datei | siehe unten |
| abdeckung-kap4-5#11 | power-series-continuity | übernommen | Konvergenz der Majorante mit Satz 2.24 (bem-12) begründet, Prüfpunkt ergänzt. |
| abdeckung-kap4-5#12 + didaktik-1b#7 | vo-4-4-kompaktheit-bwe | übernommen (Variante „Zusatz“) | Rückrichtung steht nicht im Skriptum: in der Frage als „Zusatz (nicht im Skriptum)“ markiert, Typ `card` bleibt. Lösung: „Nach Definition 29“, „Bolzano–Weierstraß-Eigenschaft“ statt „Teilfolgenkriterium“. |
| abdeckung-kap4-5#13 | anki-1635954391603, vo-5-2-zwei-seiten | kein Handlungsbedarf | Reiner Hinweis; anki-Eintrag ist nicht meine Datei. |
| abdeckung-kap4-5#14 | vo-5-3-ganzzahlige-rationale-potenzen | übernommen | Ein Satz zur Motivation (reelle Exponenten über Folgen mühsam, komplexe so unmöglich) an die Lösung angefügt. |
| mathe-kap4-5#1 | vo-5-3-exp-eindeutigkeit | übernommen | Fehler bestätigt: \(N\) muss zugleich Reihenrest und \(|w_n|\le M\) für \(n\ge N\) sichern (Skriptum satz-3.12). Absatz 3 mit expliziter Zerlegung ersetzt, Absatz 4 beginnt „Bei festem \(N\)“; Prüfpunkt zur gemeinsamen Wahl von \(N\) ergänzt. |
| mathe-kap4-5#3 | continuity-definition | übernommen | Definition als Quantorformel, Reihenfolge ε→δ→x ausdrücklich, Formelsatz bereinigt. |
| mathe-kap4-5#4 | sequence-negation-quiz | übernommen | Richtige Option verlangt nur einen Punkt je δ-Umgebung. |
| mathe-kap4-5#5 | sequence-full-proof | übernommen | Beide Eigenschaften der Gegenfolge begründet. |
| mathe-kap4-5#6 + didaktik-1b#2 | transfer-01 | übernommen | Klammern \([0,\infty)\) in Frage, Hinweisen, Lösung repariert; Lösung Absatz 3 präzisiert. Frage neutral („Ist f in 0 stetig? Ist die Einschränkung … in 0 stetig?“): verrät weder Methode noch Ergebnis (vorher suggerierte „Wie ändert sich …“ eine Änderung). Titel „Transferprobe“ bleibt neutral. |
| mathe-kap4-5#7 | uniform-limit-proof | übernommen | Satz formuliert, ε/3-Summe ausgeschrieben, Herkunft der drei Abschätzungen genannt. |
| mathe-kap4-5#8 | weierstrass-test-proof | übernommen | Restabschätzung mit Zwischenschritt, Unabhängigkeit von \(x\); zwei Prüfpunkte ergänzt. |
| mathe-kap4-5#10 | bounded-on-compact | übernommen | Frage nennt \(K\), \(f\); Prüfpunkt verständlich. |
| mathe-kap4-5#11 | uniform-continuity-definition | übernommen | Vergleich mit Stetigkeit auf \(U\) (Skriptum vor def-30); zusätzlich Prüfpunkt zur Quantorstellung. |
| mathe-kap4-5#12 + didaktik-1b#4 | algebra-minimum-proof | übernommen | Lösung nach Skriptum lem-5: Dreiecksungleichung, Schritt \(r-1\ge2R\), Wahl von \(R'\), Satz vom Minimum und Maximum; Prüfpunkt ohne „lokalen Extremwertsatz“. |
| mathe-kap4-5#13 | algebra-zero-proof | übernommen | Existenz von \(k,b\) begründet, Absatz zur Rolle der komplexen Wurzel (Verweis Kapitel 6 wie Skriptum lem-6). |
| mathe-kap4-5#14 | vo-4-5-richtung-und-rest | übernommen | \(R(t)\) definiert, \(|R(t)|/t^k\to0\) begründet, Ungleichungskette bis \(|p(0)|\). |
| mathe-kap4-5#15 | vo-5-1-folgenkriterium-grenzwert | übernommen | Aussage als erster Absatz, Konvergenz der Gegenfolge begründet. |
| mathe-kap4-5#16 + didaktik-1b#14 | vo-5-1-binomialquotient-s | übernommen, zusammengeführt | Absatz 1 mit \(\prod(s-j)\le n!\); Absatz 2 mit Summenfunktion \(g\), Satz 3.4/3.3 und Grenzwert als Formelzeile; Rechnung \((-1)^{n-1}/n\) ergänzt. |
| mathe-kap4-5#17 | vo-5-1-grenzwert-fortsetzung | übernommen | „liegt“ gestrichen. |
| mathe-kap4-5#18 | vo-4-2-punktweiser-grenzwert | übernommen (teilweise) | sourceLabel „Eigenes Beispiel zu Satz 3.3“ (Beispiel \(x^n\) steht nicht im Skriptum). Kein `origin`-Feld, das Label genügt. |
| mathe-kap4-5#20 | vo-5-3-exp-charakterisierung | übernommen | Konvergenzradius \(\infty\) (Quotiententest) genannt, passt zu Prüfpunkt 2. |
| mathe-kap4-5#21 | compact-image-proof | übernommen | Kurze Klammer zur Rückrichtung BWE ⇒ kompakt angefügt. |
| didaktik-1b#1 | polynomial-proof | übernommen | Konstante \(C\) wie im Skriptum, Dreiecksungleichung für \(|x|\); Notation \(\ell\) statt \(l\) wie im Skriptum. |
| didaktik-1b#3 | zero-theorem | übernommen | Intervallschachtelung und Folgenkriterium ausdrücklich, \(\xi\in(a,b)\) begründet; Prüfpunkt als Satz. |
| didaktik-1b#5 | compact-image-proof | übernommen | Frage nennt \(U\), \(K\), \(f\) wie bem-14. |
| didaktik-1b#6 | vo-4-2-punktweiser-grenzwert | übernommen | Unstetigkeit in \(1\) mit Folge, Antwort „gleichmäßige Konvergenz“ ausdrücklich, \(\sup\ge1/2\). |
| didaktik-1b#8 + #40 | vo-4-4-bild-eines-intervalls | übernommen | Beide Inklusionen benannt, Grammatik, „Satz vom Minimum und Maximum“ statt „Extremwertsatz“. |
| didaktik-1b#9 | vo-4-4-heine-cantor-gegenpaare | übernommen | Titel ohne „Doppelfolge“, Widerspruch ausgesprochen. |
| didaktik-1b#10 + #40 | vo-4-5-fundamentalsatz-vollstaendig | übernommen | Wie algebra-minimum-proof; „\(z=0\) ist Nullstelle“; „Wurzel von \(-1/b\) ein \(\alpha\)“; \(R(t)\) als Terme höherer Ordnung benannt; Prüfpunkt „für große \(|z|\)“. Zusätzlich „Minimum Null“ → „null“ in der Frage (vgl. didaktik-1b#39). |
| didaktik-1b#11 | vo-5-1-eindeutigkeit-grenzwert | übernommen | \(f\), \(U\), \(w_1,w_2\) eingeführt. |
| didaktik-1b#12 | vo-5-1-cauchy-grenzwert | übernommen | Hinweis klarer; Existenz der Folge (HP) und Wahl von \(N\) wie satz-3.11; „Cauchy-Folge“. |
| didaktik-1b#13 | vo-5-1-binomialreihe-rational | übernommen (Hinweis leicht geändert) | Vorgeschlagener Hinweis „\(q\)-mal mit \(u=v=s\)“ ist so nicht korrekt (nur der erste Schritt hat \(u=v\)); stattdessen „wiederholt anwenden … \(B_s(x)^q\)“. Lösung nennt Vandermonde. |
| didaktik-1b#15 | vo-5-2-zwei-seiten | übernommen | \(a\notin U\) wird ausdrücklich verwendet, passt zu Prüfpunkt 1. |
| didaktik-1b#16 | vo-5-2-grenzwert-varianten | übernommen | Frage in (1)–(4) gegliedert. |
| didaktik-1b#17 | vo-5-2-summenregel | übernommen | Konjunktiv entfernt, \(U\) und HP benannt. |
| didaktik-1b#18 | vo-5-3-funktionalgleichung-normierung | übernommen | Widerspruch, \(\varepsilon=1\), Ungleichung wie Skriptum § 5.3. |
| didaktik-1b#19 | vo-5-3-exp-eindeutigkeit | übernommen | Titel ohne Jargon. |
| didaktik-1b#50 (Hinweis) | compact-image-proof, vo-4-4-kompaktheit-bwe, vo-5-1-cauchy-grenzwert | übernommen | In meinen Dateien „Bolzano–Weierstraß“ (Skriptum, Mehrheit im Repo) und „Cauchy-Folge“. |

Neue Einträge: vo-4-3-wurzel-existenz (analysis-1-4-vertiefung.json, § 4.3)
Nicht meine Datei: abdeckung-kap4-5#10 (altfragen-anki.json: Elementanker def-27, satz-3.1, satz-3.5, satz-3.6, def-30, satz-3.9, bem-19 für 11 Altfragen); abdeckung-kap4-5#13 (altfragen-anki.json · anki-1635954391603, nur Hinweis); didaktik-1b#20–38, #41–49, #51–52 (Kapitel 6, Altfragen, Altklausur); didaktik-1b#39/#40/#50 soweit Kapitel-6- und Altfragen-Dateien betroffen.
Prüfskript: 326 Einträge, 326 IDs, 59 Abschnitte · Keine Fehler
