# Korrektur · kap1 · Runde 1

Dateien: `docs/learn/content/analysis-1-1-vo-a.json` (20 → 25 Einträge), `analysis-1-1-vo-b.json` (13 → 19 Einträge).
Jeder Befund wurde gegen `review/skriptum/kapitel-1.md` geprüft; Rechnungen der neuen Einträge nachgerechnet.

| Befund (Datei#Nr) | Eintrag | Entscheidung | Kurzbegründung |
|---|---|---|---|
| mathe-kap1#1 | vo-1-1-zahlbereiche-rechenregeln | übernommen | Subtraktion wie im Skriptum für \(\mathbb N_0\), \(k,\ell\in\mathbb N_0\) |
| mathe-kap1#2 | vo-1-1-wohlordnung-induktion | übernommen | \(P(n)\) benannt wie im Beweis von Satz 1.1; Prüfpunkt „Anfang und Schritt“ |
| mathe-kap1#3 | vo-1-1-ganzzahlige-extrema | übernommen | Schluss auf \(\min A\) fehlte (Satz 1.2) |
| mathe-kap1#4 | vo-1-1-betragsungleichungen | übernommen | Prüfpunkt passte nicht zur Lösung; Herkunft von \(\lvert x\rvert\le\lvert x-y\rvert+\lvert y\rvert\) ergänzt |
| mathe-kap1#5 | vo-1-2-positive-wurzel-schachtelungen | übernommen | Teilfrage „warum \(J_n\)“ jetzt direkt beantwortet, Monotonie und \(1\le a_n\le b_n\le x\) wie im Skriptum |
| mathe-kap1#6 | vo-1-2-supremum-infimum-kriterien | übernommen | `source` → `def-5`; Infimumsbedingung ausgeschrieben wie Satz 1.4 |
| mathe-kap1#7 | vo-1-2-supremum-schachtelung | übernommen | Invariante der Endpunkte in die Lösung; Existenz von \(\sup(-M)\) begründet. Zusätzlich „Längen gehen gegen 0“ durch „\((b_0-a_0)2^{-n}\) werden beliebig klein“ ersetzt (Grenzwerte erst Kap. 2) |
| mathe-kap1#8 | vo-1-2-schachtelung-aus-supremum | übernommen | Voraussetzung ohne (V) und ohne Grenzwertbegriff, wie Def. 4/Satz 1.5; Existenz von \(\inf R\) begründet |
| mathe-kap1#9 | vo-1-3-schroeder-bernstein | übernommen | Begründung \(g(y)\notin C_0\) wie im Skriptum |
| mathe-kap1#10 | vo-1-3-rationale-intervalle-kontinuum | übernommen | zweite Inklusion fehlte (Bem. 3) |
| mathe-kap1#11 | vo-1-4-komplexer-koerper | übernommen | Inverses hergeleitet wie Def. 7; Widerspruch aus den Anordnungsaxiomen |
| mathe-kap1#12 | vo-1-4-kubische-einheitswurzeln | übernommen | quadratische Ergänzung, die Hinweis und Prüfpunkt verlangen |
| mathe-kap1#13 | vo-1-4-cardano-ansatz | übernommen | Kopplungsfrage beantwortet; \(u^3=0\ne v^3\Rightarrow p=0\) geprüft; Rücksubstitution ergänzt |
| mathe-kap1#14 | vo-1-5-nullstellen-vielfachheit | übernommen | Schritt \(q(\beta)=0\) wie „Abspalten einer Nullstelle“ |
| mathe-kap1#15 | vo-1-5-binomischer-lehrsatz | übernommen | Satz über Auswahlen entwirrt; Pascal algebraisch wie im Skriptum (nachgerechnet) |
| mathe-kap1#16 | vo-1-5-vandermonde-komplex | übernommen | Frage nennt die Identität für \(s,t\in\mathbb C\) (Def. 9); Grad \(\le k\) ergänzt |
| mathe-kap1#17 | vo-1-6-partialbruch-induktion | übernommen | Echtheit des Restbruchs begründet; reelle Pole ergänzt (Satz 1.9) |
| mathe-kap1#18 | neu: vo-1-2-sup-inf-konventionen | übernommen | Bem. 2 ohne Frage; Beispiel \(x=\frac{-1+\min\{i',2\}}2\) nachgeprüft. Eingefügt nach vo-1-2-supremum-schachtelung (Skriptum-Reihenfolge: Satz 1.4, dann Bem. 2) |
| mathe-kap1#19 | neu: vo-1-6-partialbruch-beispiele | übernommen | drei Rechenbeispiele aus § 1.6; alle Koeffizienten nachgerechnet |
| mathe-kap1#20 | vo-1-1-archimedisch-rational | übernommen | `sourceLabel` nennt Definition 2 und Bemerkung 1 |
| mathe-kap1#21 | vo-1-3-kontinuum-kardinalitaeten | übernommen | solution[3] als Ergänzung zu Bem. 4, inkl. „\(J_n\) ragen über 1“ |
| mathe-kap1#22 | – | erledigt über abdeckung-kap1 | Hinweis an die Abdeckungsprüfung; deren Befunde 1–14 umgesetzt |
| abdeckung-kap1#1 | neu: vo-1-4-wurzel-3-4i | übernommen | Lernbeispiel \(\sqrt{3+4i}\); Antwortreihenfolge geändert (richtig an Position 2, siehe unten) |
| abdeckung-kap1#2 | neu: vo-1-4-cardano-beispiel | übernommen | Lernbeispiel \(y^3+3y-4\); nachgerechnet |
| abdeckung-kap1#3 | neu: vo-1-5-polynomdivision-rechnen | übernommen | Lernbeispiel Polynomdivision; alle drei Schritte nachgerechnet |
| abdeckung-kap1#4 | neu: vo-1-2-wurzel-zwei-halbierung | übernommen | Halbierungstabelle \(\sqrt2\); richtige Antwort an Position 2 |
| abdeckung-kap1#5 | neu: vo-1-3-dichtheit-beispiel | übernommen | Lernbeispiel 0,32/0,34; richtige Antwort an Position 1 |
| abdeckung-kap1#6 | neu: vo-1-3-ziffernverschraenkung | übernommen, zusammengeführt mit didaktik-1a#7 | Quiz fragt \(-13/24\); das Beispiel in vo-1-3-abzaehlbarkeit-q zeigt nur \(13/24\), damit die Lösung das Quiz nicht vorwegnimmt. Richtige Antwort an Position 3 |
| abdeckung-kap1#7 | neu: vo-1-3-binaerziffern-beispiel | übernommen | Lernbeispiel 5/8 (Bem. 4); richtige Antwort an Position 1 |
| abdeckung-kap1#8 | neu: vo-1-5-doppelte-nullstelle | übernommen | Lernbeispiel \(x^3-3x+2\); nachgerechnet |
| abdeckung-kap1#9 | neu: vo-1-5-vandermonde-beispiel | übernommen, `source` geändert | Lernbeispiel steht nach Def. 9, daher `source: def-9` statt Abschnittsanker; richtige Antwort an Position 3 |
| abdeckung-kap1#10 | vo-1-1-zahlbereiche-rechenregeln | übernommen | Ordnung auf \(\mathbb Q\) und Brüche vergleichen (Frage, Lösung, Prüfpunkt) |
| abdeckung-kap1#11 | vo-1-1-angeordneter-koerper | übernommen, angepasst | Absatz zur Vorzeichenregel zwischen Anordnungsaxiomen und \(x^2>0\) gesetzt (nicht davor, weil er die Axiome benutzt); Frage um die Umkehr der Ungleichung ergänzt |
| abdeckung-kap1#12 | vo-1-1-bernoulli-geometrische-nullfolge | übernommen | Lernbeispiel \(x=-1/4\) als solution[1] |
| abdeckung-kap1#13 | vo-1-3-kontinuumshypothese | übernommen | \(\aleph_0\), \(\lvert\mathbb N_0\rvert=\aleph_0\) als neuer erster Absatz; Frage nennt \(\aleph_0\) |
| abdeckung-kap1#14 | vo-1-5-polynom-koeffizienten | übernommen | \(\mathbb R[x]\) Ring, M4 fehlt; \(\deg(xq)\ge1\) geprüft |
| abdeckung-kap1#15 | exam-2021-01-27-1b | nicht meine Datei | siehe unten |
| abdeckung-kap1#16 | – | keine Änderung | Hinweis ohne Handlungsbedarf |
| abdeckung-kap1#17 | – | nicht meine Datei | Anker im Skriptum-HTML |
| didaktik-1a#1 | vo-1-3-schroeder-bernstein, vo-1-3-r-ueberabzaehlbar, vo-1-2-supremum-schachtelung | übernommen | zweiter Hinweis; übrige Teile von #1 betreffen Kapitel 2/3 |
| didaktik-1a#2 | vo-1-1-bernoulli-geometrische-nullfolge | übernommen | Frage nennt die Aussage; zwei gestufte Hinweise |
| didaktik-1a#3 | vo-1-2-vollstaendigkeit-schachtelung | übernommen | „genau ein“ wie Def. 4; (V) eingeführt; Satz endet mit Punkt statt Doppelpunkt |
| didaktik-1a#4 | vo-1-2-positive-wurzel-schachtelungen, vo-1-2-supremum-schachtelung, vo-1-3-r-ueberabzaehlbar | übernommen | Kürzel (V) beim ersten Vorkommen ausgeschrieben; übrige Stellen in Kap. 2 nicht meine Dateien |
| didaktik-1a#5 | vo-1-1-archimedisch-rational | übernommen | drei Hinweise für drei Teilfragen |
| didaktik-1a#6 | vo-1-3-dichtheit-rational | übernommen | Hinweis gestuft, „Strecke“ |
| didaktik-1a#7 | vo-1-3-abzaehlbarkeit-q | übernommen, gekürzt | Hinweise übernommen; Beispiel ohne \(-13/24\) (steckt im neuen Quiz) |
| didaktik-1a#8 | vo-1-3-kontinuum-kardinalitaeten | übernommen | Frage mit Formel und Bitfolgen; solution[1] klarer |
| didaktik-1a#9 | vo-1-1-ganzzahlige-extrema, vo-1-4-cardano-ansatz | übernommen | checks[0] konkret; „nach der Mitschrift“ gestrichen, „(casus irreducibilis)“; übrige Teile Kap. 2 |
| didaktik-1a#10 | vo-1-4-quadratwurzel-komplex | übernommen | solution[3] verständlich, wie Skriptum |
| didaktik-1a#11 | vo-1-5-polynomdivision | übernommen | Schlussformel \(p=(\tilde d+\frac{a_n}{b_m}x^{n-m})q+r\) |
| didaktik-1a#42 | beide Dateien | übernommen | „gleich/identisch/von null“, „oder null“ klein wie im Skriptum; „Null erhält …“ (Satzanfang, Substantiv) bleibt |
| didaktik-1a#43 | vo-1-1-archimedisch-rational, vo-1-3-abzaehlbarkeit-q | abgelehnt | Hinweis/Geschmack; `type` bleibt `card`, damit sich Lernstand und Bewertungsablauf der bestehenden IDs nicht ändern |

Zusätzliche Änderung: Die App mischt Quizoptionen nicht (`renderQuiz` in `docs/learn/learn.mjs` zeigt sie in Dateireihenfolge). Alle sieben vorgeschlagenen Quizze hatten `correct: 0`. Die richtige Antwort steht jetzt an verschiedenen Positionen (2, 1, 3, 1, 2, 0, 3); Feedback-Texte unverändert.

Neue Einträge: vo-1-2-wurzel-zwei-halbierung, vo-1-2-sup-inf-konventionen, vo-1-3-dichtheit-beispiel, vo-1-3-ziffernverschraenkung, vo-1-3-binaerziffern-beispiel (alle vo-a); vo-1-4-wurzel-3-4i, vo-1-4-cardano-beispiel, vo-1-5-polynomdivision-rechnen, vo-1-5-doppelte-nullstelle, vo-1-5-vandermonde-beispiel, vo-1-6-partialbruch-beispiele (alle vo-b). IDs vorher in `docs/` und `tools/` gesucht, keine vorhanden.

Nicht meine Datei: abdeckung-kap1#15 (`altklausur-2021-01-27.json`, `exam-2021-01-27-1b`: `source` → `satz-1.1`); abdeckung-kap1#17 (Anker für die Sätze in § 1.5 in `docs/analysis-1/index.html`); didaktik-1a#1, #4, #9 und #42, soweit sie Dateien aus Kapitel 2/3 betreffen.

Prüfskript: `325 Einträge, 325 IDs, 59 Abschnitte` / `Keine Fehler`
