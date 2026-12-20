# Korrektur · kap2 · Runde 2

Dateien: `analysis-1-2-vo-a.json`, `analysis-1-2-vo-b.json`, `analysis-1-2-vo-c.json`.
Jeder Befund gegen `review/skriptum/kapitel-2.md` geprüft. Nachgerechnet: \(N_1=11\), \(N_2=21\) bei \(1/n,2/n,\varepsilon=0{,}2\);
\(a_{n+1}^2-2=(a_n^2-2)^2/(4a_n^2)\); \(2^{-g_n}/(2\sqrt2)=2\sqrt2\cdot2^{-5\cdot2^{n-1}}\) (= \(\frac4{\sqrt2}\cdots\) im Skriptum);
\(\frac12(4/9)^5=512/59049\approx0{,}0087\); Rekursionsidentität für \(n\ge2\) (beide Nenner \(\ge3/2\)).

| Befund (Datei#Nr) | Eintrag | Entscheidung | Kurzbegründung |
|---|---|---|---|
| fach-kap2#1 | vo-2-1-grenzwertrechenregeln | übernommen | \(\max(N_1,N_2)\) und Lernbeispiel \(1/n,2/n\) wie [#satz-2.1]; Identität mit \(|b_n|\) im Nenner erklärt, warum die Schranke nötig ist. |
| fach-kap2#2 | vo-2-4-babylonisch-fehler | übernommen | Herleitung der Rekursion vor die Ungleichung; Gleichung gilt allgemein, nur \(\le f_n^2/8\) braucht \(n\ge1\). Zusammengeführt mit didaktik-1a#22. |
| fach-kap2#3 | vo-2-5-ein-haeufungspunkt-beschraenkt | übernommen | Skriptum formuliert Äquivalenz; Frage auf beide Richtungen, Prüfpunkt zur Hinrichtung ergänzt. |
| fach-kap2#4 | vo-2-6-limsup-liminf-schwellen | übernommen | Beschränktheit und Richtung „konvergent ⇒ \(b^*=b_*\)“ ergänzt; \(H\) eingeführt (im Sinne von didaktik-1a#14). |
| fach-kap2#5 | vo-2-9-cauchy-schachtelung | übernommen | Wahl von \(N\) und Eindeutigkeit wie [#äquivalente-formen-der-vollständigkeit]; mit didaktik-1a#21 zusammengeführt. |
| fach-kap2#6 | vo-2-8-rekursion-cauchy | übernommen | Identität mit den Nennern in `solution[0]` (Skriptum-Fassung „für \(n\ge2\)“); „etwa“ → „gleich … \(\approx0{,}0087\)“ und Paarformulierung ergänzt. Zusammengeführt mit didaktik-1a#16. |
| fach-kap2#7 | vo-2-7-zwei-teilfolgen-beispiel (neu) | übernommen (abgewandelt) | Lernbeispiel „Eine Teilfolge und ihre Indizes“ fehlte. Hinweis verrät die Werte nicht mehr, „Satz 2.9“ durch Inhalt ersetzt (didaktik-1a: keine Nummernverweise). |
| fach-kap2#8 | vo-2-1-schnitte-vereinigungen-offen | übernommen | „Jede Umgebung ist nichtleer“ und Umgebungsfilter aus [#bem-5]; passender Prüfpunkt ergänzt. |
| fach-kap2#9 | vo-2-1-konvergenz-umgebungen | übernommen | Kurze Begründung, warum Kugeln offen sind. |
| fach-kap2#10 | vo-2-3-asymptotik-binomialkoeffizienten | übernommen (umformuliert) | Grobe Schranke \(4^n\) steht im Skriptum; Vergleichssatz sprachlich geglättet. |
| didaktik-1a#12 | vo-2-6-vier-schwellen-beispiel | übernommen | Frage nennt die vier Ungleichungen, Lösung den Inhalt von Bem. 6. Zusätzlich `hints[1]` (wiederholte sonst die Frage) zu den konkreten Schwellen \(5{,}5;4{,}5;2{,}5;3{,}5\) geändert. |
| didaktik-1a#13 | vo-2-7-offen-abgeschlossen-beispiele | übernommen | Nummernverweise durch Inhalt ersetzt, \(\mathrm{i}\) → \(i\). |
| didaktik-1a#14 | vo-2-6-limsup-schachtelung, vo-2-9-restsuprema | übernommen | \(H\) eingeführt. |
| didaktik-1a#15 | vo-2-7-teilfolge-haeufungspunkt-aequivalenz | übernommen | \(K\) als Konvergenzschwelle erklärt. |
| didaktik-1a#16 | vo-2-8-rekursion-cauchy | übernommen | mit fach-kap2#6 zusammengeführt. |
| didaktik-1a#17 | vo-2-3-wallis-produkt-konvergenz | übernommen | Formulierung „Quadrat des Quotienten aus …“. |
| didaktik-1a#21 | vo-2-9-cauchy-schachtelung | übernommen | mit fach-kap2#5 zusammengeführt. |
| didaktik-1a#22 | vo-2-4-babylonisch-fehler | übernommen | \(\frac4{\sqrt2}\) → \(2\sqrt2\) (gleichwertig). |
| didaktik-1a#25 | vo-2-7-bw-komplex | übernommen | Hinweis wiederholt die Frage nicht mehr. |

Neue Einträge: vo-2-7-zwei-teilfolgen-beispiel (analysis-1-2-vo-b.json, nach vo-2-7-teilfolge-haeufungspunkt-aequivalenz).
Nicht meine Datei: keine (übrige didaktik-1a-Befunde betreffen Kapitel 1 und 3).
Prüfskript: `336 Einträge, 336 IDs, 59 Abschnitte` / `Keine Fehler`
