# Korrektur · kap1 · Runde 2

Dateien: `docs/learn/content/analysis-1-1-vo-a.json` (25 Einträge), `analysis-1-1-vo-b.json` (19 Einträge). Keine IDs geändert, kein Eintrag gelöscht, keine neuen Einträge.
Jeder Befund wurde gegen `review/skriptum/kapitel-1.md` geprüft. Bearbeitet per Skript (`json.dump`, `ensure_ascii=False`, `indent=2`).

| Befund (Datei#Nr) | Eintrag | Entscheidung | Kurzbegründung |
|---|---|---|---|
| fach-kap1#1 + didaktik-1a#6 | vo-1-1-angeordneter-koerper | übernommen (zusammengeführt) | Schritt \(a<b,\ c<0\Rightarrow ac>bc\) über die Vorzeichenregel mit \(x=-c\), \(y=b-a\) ergänzt; der letzte Satz bleibt als Fazit wie in [#def-1] |
| fach-kap1#2 + didaktik-1a#5 | vo-1-2-schachtelung-aus-supremum | übernommen (zusammengeführt) | Frage: „das Vollständigkeitsaxiom (V)“ ausgeschrieben, dazu die Teilfrage nach der Äquivalenz (mit Inhalt von Satz 1.4 statt nur der Nummer); Lösung nennt Satz 1.5 als Äquivalenz wie [#satz-1.5]; neuer Prüfpunkt checks[2] |
| fach-kap1#3 | vo-1-3-dichtheit-rational | übernommen | Nichtleere und ganze untere Schranke von \(L\) mit Archimedes begründet wie [#satz-1.6]; checks[0] angepasst |
| fach-kap1#4 | vo-1-4-cardano-ansatz | übernommen | Skriptum hat beide Aussagen (\(\Delta\ge0\): reelle Kubikwurzeln; \(\Delta<0\): casus irreducibilis); Bezeichnung \(\Delta\) statt „Diskriminante“. Kopplung bei reellen Kubikwurzeln nachgeprüft |
| fach-kap1#5 + didaktik-1a#8 | vo-1-5-vandermonde-beispiel | übernommen (zusammengeführt) | Frage nach fach#5 (erste Gruppe 2, zweite Gruppe 3 Kugeln, nötig für Option 0 vs. 3); Schlussfrage nach didaktik#8 „was zählt der Summand mit Index \(\ell\)“ |
| fach-kap1#6 + didaktik-1a#10 | vo-1-6-partialbruch-beispiele | übernommen | identische Befunde; Endergebnisse (a), (b) wie im Skriptum angehängt |
| fach-kap1#7 | vo-1-4-quadratwurzel-komplex | übernommen | zerrissener Satz zu einem Absatz mit Display-Formel zusammengeführt (Muster kommt in anderen Dateien vor, KaTeX-Prüfung ok) |
| fach-kap1#8 | vo-1-1-bernoulli-geometrische-nullfolge | übernommen | Frage ohne Grenzwertpfeil in der \(\varepsilon\)-Form von [#lem-1]; zusätzlich checks[1] „Grenzübergang“ → „Abschätzung \(\lvert q\rvert^n<\varepsilon\)“ |
| fach-kap1#9 | vo-1-1-archimedisch-rational | übernommen (Teil b) | \(n\lvert x\rvert>1\) für \(x\ne0\) an solution[1] angehängt ([#def-3]); (a), (c) wie vom Reviewer empfohlen ohne Änderung |
| didaktik-1a#1 | vo-1-3-kontinuum-kardinalitaeten | übernommen (angepasst) | \(T_n\), \(J_n\) eingeführt, Nummernverweis entfernt; „Längen gehen gegen 0“ durch „werden beliebig klein“ ersetzt (Grenzwerte erst Kap. 2, wie Runde 1) |
| didaktik-1a#2 | vo-1-3-kontinuumshypothese | übernommen | \(\aleph_1\) in der Lösung erklärt (Prüfpunkt 2) |
| didaktik-1a#3 | vo-1-3-ziffernverschraenkung | übernommen | Regel in der Frage wie [#satz-1.7]; injektiv wegen Rücklesen, wohldefiniert wegen gekürzter Darstellung |
| didaktik-1a#4 | vo-1-3-dichtheit-beispiel, vo-1-2-wurzel-zwei-halbierung | übernommen | Konstruktion in der Frage genannt; \(L\) jetzt in der Frage eingeführt, passt zum Feedback von Option 0 |
| didaktik-1a#7 | vo-1-3-r-ueberabzaehlbar | übernommen | \(\lvert I_{n+1}\rvert\le\frac12\lvert I_n\rvert\) wie [#satz-1.8] |
| didaktik-1a#9 | vo-1-5-vandermonde-komplex | übernommen | Formel statt „Definition 9“ in der Frage; Beweis linear in \(s,t\) (beide Schritte nachgeprüft, passt zu checks[1]) |
| didaktik-1a#11 | vo-1-5-polynomdivision-rechnen | übernommen | Analogie erklärt (Rest \(3<4\) wie \(\deg r<\deg q\)) |
| didaktik-1a#26 | vo-1-3-kontinuum-kardinalitaeten | übernommen | Hinweis zu \(\mathbb R\to[0,1]\) als erster Hinweis vorangestellt (Reihenfolge der Frage) |
| didaktik-1a#27 | vo-1-2-positive-wurzel-schachtelungen | übernommen | verdichteten Satz ausformuliert |

Abgelehnt: keine.
Neue Einträge: keine.
Nicht meine Datei: didaktik-1a#12–25, #28 betreffen analysis-1-2-vo-a/b/c.json und analysis-1-3-vo-a/b/c.json (andere Gruppen).
Prüfskript: `335 Einträge, 335 IDs, 59 Abschnitte` / `Keine Fehler`
