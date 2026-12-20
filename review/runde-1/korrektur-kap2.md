# Korrektur · kap2 · Runde 1

Dateien: `analysis-1-2-vo-a.json`, `analysis-1-2-vo-b.json`, `analysis-1-2-vo-c.json`.
Jeder Befund wurde gegen `review/skriptum/kapitel-2.md` geprüft; Rechnungen nachgerechnet
(Wallis-Differenz \(3n+2\), \(\binom{2n}n=4^n/p_n\), \(\binom{1/2}n=(-1)^{n-1}/(p_n(2n-1))\) inkl. \(n=1\),
\(g_n=5\cdot2^{n-1}-3\) und Endschranke \(\frac4{\sqrt2}2^{-5\cdot2^{n-1}}\), \(577^2-2\cdot408^2=1\),
\(\tfrac12(4/9)^5=512/59049\), Euler-Bernoulli, Beispiele \(\sqrt n\), \(a_n=n\), \(1/n\), \(4+(-1)^n\)).

| Befund (Datei#Nr) | Eintrag | Entscheidung | Kurzbegründung |
|---|---|---|---|
| abdeckung-kap2#1 | vo-2-7-offen-abgeschlossen-beispiele (neu) | übernommen | Beispiele aus § 2.7 nach Satz 2.7 und Def. 16 fehlten; Rechnung geprüft. Kleine Präzisierung: Folge \(b-1/n\) erst ab \(n>1/(b-a)\), „hinreichend großes \(n\)“ bei der Kreisscheibe. |
| abdeckung-kap2#2 | vo-2-6-vier-schwellen-beispiel (neu) | übernommen | Lernbeispiel § 2.6 (\(4+(-1)^n\), \(\varepsilon=1/2\)) ohne Frage; Werte stimmen mit Skriptum. |
| abdeckung-kap2#3 | anki-1635953278393, exam-2021-01-27-3c | nicht meine Datei | siehe unten |
| abdeckung-kap2#4 | vo-2-3-asymptotik-binomialkoeffizienten | übernommen | Herleitung steht im Skriptum § 2.3, fehlte in der Lösung; Formeln geprüft. Typ bleibt `card`. |
| abdeckung-kap2#5 | Altfragen (source) | nicht meine Datei | siehe unten |
| abdeckung-kap2#6 | vo-2-4-babylonisch-fehler | übernommen | Lernbeispiel \(a_3=577/408\), \(f_3=1/166464\) als dritter Absatz. |
| abdeckung-kap2#7 | vo-2-8-rekursion-cauchy | übernommen (abgewandelt) | \(n=6\)-Beispiel als Satz in `solution[2]` statt als Prüfpunkt, damit Prüfpunkte zur Lösung passen. Übrige Lernbeispiele (§ 2.1, § 2.7) nicht ergänzt: Technik ist in bestehenden Fragen abgefragt. |
| abdeckung-kap2#8 | Altfragen (voSection/Lösung) | nicht meine Datei | siehe unten |
| abdeckung-kap2#9 | – | keine Änderung | Reviewer selbst: keine Korrektur nötig. |
| mathe-kap2#1 | vo-2-6-limsup-liminf-schwellen | übernommen | Hinweis lehrte „\(a_n>b^*\) nur endlich oft“; Skriptum [#satz-2.5] nur mit \(\pm\varepsilon\). |
| mathe-kap2#2 | vo-2-7-teilfolge-haeufungspunkt-aequivalenz | übernommen | Teilfrage „strikt wachsend“ war unbeantwortet. Zusätzlich `checks[1]` an die neue Begründung angepasst. |
| mathe-kap2#3 | vo-2-1-schnitte-vereinigungen-offen | übernommen | Obermengen-Argument ergänzt (Skriptum [#bem-5]). |
| mathe-kap2#4 | vo-2-4-babylonisch-fehler | übernommen | Indexgrenze \(n\ge1\) und Endschranke aus § 2.4; zusammengeführt mit didaktik-1a#20 (Absatz 1) und abdeckung-kap2#6 (Absatz 3). Prüfpunkt zur Endschranke ergänzt. |
| mathe-kap2#5 | vo-2-6-limsup-schachtelung | übernommen | Konstruktionsbedingungen wie in [#satz-2.5]. Zweiten Hinweis (\(\varepsilon/2\), Punkte \(b>b^*\)) im Sinne von didaktik-1a#1 ergänzt. |
| mathe-kap2#6 | vo-2-7-bw-komplex | übernommen | Schluss „also Häufungspunkt“ wie in [#satz-2.6]. |
| mathe-kap2#7 | vo-2-8-cauchy-quantoren | übernommen | Beispiel \(\sqrt n\) korrekt; passender Prüfpunkt ergänzt. |
| mathe-kap2#8 | vo-2-9-restsuprema | übernommen | Beweislücke „Schwellen charakterisieren \(\limsup\)“ geschlossen (\(s\) HP, kein \(b>s\) HP). `checks` angepasst (Infimums- und Supremumsdefinition, Maximalität). |
| mathe-kap2#9 | vo-2-9-restsuprema | übernommen | Hinweis in zwei Schritte geteilt (didaktik-1a#1). |
| mathe-kap2#10 | vo-2-9-cauchy-schachtelung | übernommen | Prüfpunkt zur Schlusskette ergänzt. |
| mathe-kap2#11 | vo-2-6-limsup-liminf-schwellen | abgelehnt | `bem-6` bliebe sonst ohne VO-Eintrag als Quelle; Satz 2.5 ist schon durch vo-2-6-limsup-schachtelung belegt. |
| mathe-kap2#12 | vo-2-8-rekursion-cauchy | übernommen | Titel „Konvergenz einer Kettenbruch-Rekursion mit Cauchy“; „alternierend“ irreführend. |
| didaktik-1a#1 | vo-2-5-bw-reell, vo-2-7-kompaktheit-aequivalenz, vo-2-8-cauchy-beweis | übernommen | Je zwei Hinweise; bei bw-reell „(V)“ gemäß #4 ausgeschrieben. |
| didaktik-1a#4 | vo-2-5-bw-reell, vo-2-6-limsup-schachtelung, vo-2-9-cauchy-schachtelung | übernommen | „(V)“ beim ersten Vorkommen als „Vollständigkeitsaxiom (V)“. |
| didaktik-1a#9 | vo-2-1-polynomiell-geometrische-nullfolge, vo-2-8-rekursion-cauchy, vo-2-7-bw-komplex | übernommen | Verweise „der VO“ durch Inhalt ersetzt. |
| didaktik-1a#12 | vo-2-1-konvergenz-umgebungen | übernommen | „fast alle“ erklärt, Prüfpunkt geteilt. |
| didaktik-1a#13 | vo-2-1-grenzwerte-wurzeln | übernommen | Kehrwertfall wie Skriptum Beweis 2. |
| didaktik-1a#14 | vo-2-1-polynomiell-geometrische-nullfolge | übernommen | Rechenkette aus Skriptum Beweis 5 als abgesetzte Formel. |
| didaktik-1a#15 | vo-2-1-grenzwertrechenregeln | übernommen | Frage präzisiert (\(|b_n|>|b|/2\)). |
| didaktik-1a#16 | vo-2-2-monotone-konvergenz-beweis | übernommen | Begründung „keine obere Schranke“ in der Lösung. |
| didaktik-1a#17 | vo-2-2-gebrochene-rekursion | übernommen | Monotonieschritt und Grenzübergang vollständig, beide Lösungen genannt. |
| didaktik-1a#18 | vo-2-3-wallis-produkt-konvergenz | übernommen | Quotienten ausgeschrieben, nachgerechnet. |
| didaktik-1a#19 | vo-2-4-babylonisch-konvergenz | übernommen | Ausdrückliche Antwort „fällt ab Index 1“. |
| didaktik-1a#20 | vo-2-4-babylonisch-fehler | übernommen | Herleitung \(g_{n+1}=2g_n+3\), \(g_n=5\cdot2^{n-1}-3\). |
| didaktik-1a#21 | vo-2-5-einzwick-satz | übernommen | Ungleichungskette wie [#satz-2.3]; Prüfpunkte prüfbar. |
| didaktik-1a#22 | vo-2-5-ein-haeufungspunkt-beschraenkt | übernommen | Radius \(r=|a-b|/3\) wie Skriptum. |
| didaktik-1a#23 | vo-2-7-abgeschlossen-komplement | übernommen | Definition 15 in die Frage aufgenommen. |
| didaktik-1a#24 | vo-2-7-kompaktheit-aequivalenz | übernommen | Def. 16 in der Frage, Indexschranke begründet. |
| didaktik-1a#25 | vo-2-8-eulersche-zahl-konvergenz | übernommen | \(\binom nk n^{-k}\le1/k!\), Quotientenumformung, Bernoulli mit \(x\) und Exponent. |
| didaktik-1a#26 | vo-2-8-rekursion-cauchy | übernommen | Herkunft des Faktors \(\frac12\) wie Skriptum. |
| didaktik-1a#42 | alle drei Dateien | übernommen | „gegen/gleich/von Null“ → „null“ (wie Skriptum). |

Neue Einträge: vo-2-6-vier-schwellen-beispiel (analysis-1-2-vo-b.json, nach vo-2-6-limsup-liminf-schwellen),
vo-2-7-offen-abgeschlossen-beispiele (analysis-1-2-vo-b.json, nach vo-2-7-abgeschlossen-komplement).

Nicht meine Datei: abdeckung-kap2#3 (voSection 2.5 → 2.7 bei anki-1635953278393 in altfragen-anki.json und
exam-2021-01-27-3c in altklausur-2021-01-27.json), abdeckung-kap2#5 (source-Anker von 19 Altfragen in
altfragen-anki.json/altklausur-2021-01-27.json), abdeckung-kap2#8 (Verweis auf § 2.9 in anki-1635941946323,
anki-1635941875446, exam-2021-01-27-3d).

Prüfskript: `309 Einträge, 309 IDs, 59 Abschnitte` / `Keine Fehler`
