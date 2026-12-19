# ALTFRAGEN (mathematische Korrektheit und Zuordnung) · Altfragen · Runde 1

Geprüft: `docs/learn/content/altfragen-anki.json` (70 Einträge: 44 `card`, 26 `proof`) und
`docs/learn/content/altklausur-2021-01-27.json` (15 Teilaufgaben). Ich habe jedes Feld (question, hints,
solution, checks, voSection, source, sourceLabel, voCheck, coursePart, bank, points) gegen
`review/skriptum/kapitel-1.md` bis `kapitel-6.md` geprüft, vor allem §1.1, §1.2, §2.1–2.9, §3.1–3.10,
§4.1–4.4, §5.1–5.3, §6.5–6.8 und §6.15. Alle Rechnungen habe ich nachgerechnet, darunter
\(b_n-2\), \(g(t)-g(s)\), die Restabschätzungen für \(\sin x/x\) und \((e^x-1)/x\), Leibniz-Teilsummen,
Machin-Reihe, Verdichtungsblöcke, 4d-Majorante und 5c. Außerdem habe ich die Punktsumme und Reihenfolge der
Klausur sowie die Zuordnung der Kursteile über `learn.mjs` (`partForItem`) geprüft.
`node tools/check-learn-content.mjs` meldet „Keine Fehler“, aber 70 Warnungen `bank …`.

Ergebnis: 5 Fehler, 13 Verbesserungen, 6 Hinweise

Allgemein bestätigt (kein Befund):
- Klausur: Punkte 3+3+4+4+1+1+3+3+2+3+2+3+2+2+4 = **40**. Die Reihenfolge 1a…5c im JSON entspricht der
  Originalfolge. `showExamOverview`/`startRound` übernehmen die Reihenfolge unverändert. Alle Teilaufgaben
  liegen in Kapitel 1–3 bzw. haben `coursePart: analysis-1a`.
- Kursteile Anki: Der Kursteil wird aus `voSection` abgeleitet (Kap. 2–3 → 1a, Kap. 4–6 → 1b). Die 12
  Einträge zur Differentialrechnung (ohne `voSection`, `coursePart: analysis-1b`) haben nachweislich keine
  Entsprechung im Skriptum. Laut `grep` kommen „differenzierbar“, „Ableitung“, „Rolle“ und „Mittelwertsatz“
  nicht vor. Diese Einträge tragen alle einen `voCheck`-Hinweis und erscheinen in der App unter „Weitere
  Anki-Fragen · noch keinem Kapitel der VO zugeordnet“. Die Kennzeichnung ist also sichtbar. Dasselbe gilt
  für die Verdichtung (anki-1635940833030), den komplexen uneigentlichen Grenzwert (anki-1635954391603) und
  die Klausuraufgaben 5a–5c (summierbare Familien).
- Urheberrecht: Beide Dateien enthalten keine Bilder, `<img>`, Bilddateiverweise oder URLs (geprüft per
  `grep`). Alle Anki-Einträge tragen `origin: "… Aufgabe und Lösung neu formuliert"`. Die Formulierungen
  sind erkennbar eigenständig und als Szenarien umschrieben. Die Original-Anki-Karten liegen nicht im
  Repository, ein wörtlicher Abgleich war deshalb nicht möglich. Die Klausuraufgaben sind kurze
  Standardaufträge („Gib die Definition … an“) und daher unkritisch.
- Mathematisch korrekt nachgerechnet (Auswahl): anki-1635942170847 (\(|b_n-2|=(3n+5)/(n^2+2n+3)\le 8/n\)),
  anki-1635953527220 (\(|2(t+s)+1|\le 4|s|+3\) bei \(|t-s|<1\)), anki-1635954538854
  (\(C=\sum_{k\ge1}1/(2k+1)!\), \(\delta=\min\{1,\sqrt{\varepsilon/C}\}\)), anki-1635954559958,
  anki-1635953169737 (Vorzeichen der Zweierblöcke stimmen mit Satz 2.23 überein), anki-1636051785093
  (Machin-Reihe = Bem. 58), anki-1635941526491 (Drehung \((\cos,\sin)\mapsto(-\sin,\cos)\)),
  anki-1636051749963 (alle vier Monotonieintervalle), exam 4d (\(n+3\le4n\), \(n(n+1)(n+2)\ge n^3\)),
  exam 5c.

## Befunde

### 1. [Fehler] altfragen-anki.json · anki-1635952934752 · voSection / sourceLabel
**Befund:** Der Eintrag „Majorantenkriterium“ hat `"voSection": "3.5"` und `"source": "satz-2.12"`. Satz 2.12
(Majoranten- und Minorantenkriterium) steht aber in **§ 3.2** („[#verallgemeinerte-harmonische-reihe-und-vergleich]
3.2 … [#satz-2.12] Satz 2.12 (Majoranten- und Minorantenkriterium)“). Die Frage erscheint deshalb im
falschen Abschnitt. Auch das Format von `sourceLabel` („VO · Majorantenkriterium für nichtnegative Reihen“)
weicht von allen anderen Einträgen ab.
**Korrektur:** `"voSection": "3.2"`, `"sourceLabel": "§ 3.2 der VO-Mitschrift · Satz 2.12"`.

### 2. [Fehler] altfragen-anki.json · anki-1635953278393 · voSection
**Befund:** Der Eintrag „Häufungspunkte und Teilfolgen“ hat `"voSection": "2.5"`. Quelle und Label lauten
aber `"source": "satz-2.9"`, `"sourceLabel": "§ 2.7 der VO-Mitschrift"`. Satz 2.9 (Häufungspunkte als
Teilfolgengrenzwerte) steht im Skriptum in § 2.7 („[#kompaktheit-und-teilfolgen] 2.7 … [#satz-2.9]“), und
auch die Definition der Teilfolge (Def. 17) steht erst dort. Abschnitt und Label widersprechen sich.
**Korrektur:** `"voSection": "2.7"`.

### 3. [Fehler] altklausur-2021-01-27.json · exam-2021-01-27-3c · voSection
**Befund:** Hier liegt derselbe Widerspruch vor: `"voSection": "2.5"`, aber `"source": "satz-2.9"` und
`"sourceLabel": "§ 2.7 der VO-Mitschrift"`. Satz 2.9 und Def. 17 (Teilfolge) stehen in § 2.7. Die Aufgabe
wird deshalb in der Abschnittsansicht 2.5 als „Altfragen zum Abschnitt“ angezeigt, obwohl dort der Begriff
Teilfolge noch nicht eingeführt ist.
**Korrektur:** `"voSection": "2.7"`.

### 4. [Fehler] altfragen-anki.json · anki-1636051766154 · voSection
**Befund:** Der Eintrag „Nullstellen von Sinus und Kosinus“ hat `"voSection": "6.7"`. Quelle und Label lauten
`"source": "bem-41"`, `"sourceLabel": "§ 6.8 der VO-Mitschrift"`. Bemerkung 41 (Nullstellen von Kosinus und
Sinus, „\(\cos(x)=0\iff x\in\frac\pi2+\pi\mathbb Z\)“) steht in § 6.8
[#gerade-und-ungerade-funktionen-tangens-und-cotangens]. Dort steht auch die benutzte Identität
\(\cos(x+\pi)=-\cos x\).
**Korrektur:** `"voSection": "6.8"`.

### 5. [Fehler] altfragen-anki.json · anki-1636051785093 · voSection
**Befund:** Der Eintrag „Definition und Berechnung von π“ hat `"voSection": "6.6"`, aber
`"source": "bem-58"` und `"sourceLabel": "§ 6.15 der VO-Mitschrift · Machinsche Formel"`. Bemerkung 58
(Machinsche Formel) und die Arcus-tangens-Reihe (Bem. 55, § 6.14) stehen nicht in § 6.6. Der Schwerpunkt
der Frage (Machin und Reihe) gehört zu § 6.15. Nur der erste Satz (π-Definition, Def. 36) gehört zu § 6.6.
Diese Definition ist aber schon durch anki-1635941526491 in § 6.6 abgedeckt.
**Korrektur:** `"voSection": "6.15"`. `source` und `sourceLabel` bleiben.

### 6. [Verbesserung] altfragen-anki.json · anki-1635941029270 · question
**Befund:** Die Frage endet mit „Begründe die Garantie für stetige \(f:[a,b]\to\mathbb R\) mit \(a<b\).“ Das
legt nahe, dass Stetigkeit allein reicht. Die Lösung muss Differenzierbarkeit erst nachschieben („Ist
\(f\) zudem auf \((a,b)\) differenzierbar …“), und \(f(a)=f(b)\) steht nur indirekt („dieselbe Höhe“) da.
Außerdem benutzt die Lösung den Satz über innere Extremstellen (anki-1635941156382), ohne ihn zu nennen.
**Korrektur:** question: `"Ein reeller Funktionsgraph hat am Anfang und Ende eines Intervalls dieselbe Höhe. Unter welchen Voraussetzungen besitzt er dazwischen eine waagrechte Tangente? Formuliere den Satz von Rolle für \\(f:[a,b]\\to\\mathbb R\\) mit \\(a<b\\) und beweise ihn."`
Letzter Satz der solution: `"An dieser inneren Extremstelle verschwindet die Ableitung, weil die einseitigen Differenzenquotienten dort entgegengesetzte Vorzeichen haben (notwendige Bedingung für ein inneres Extremum). Der Extremwertsatz ist Satz 3.8 der Mitschrift."`

### 7. [Verbesserung] altfragen-anki.json · anki-1635940874406 · solution
**Befund:** Der Schluss lautet: „Die Auswertung derselben Doppelsumme in Zeilen liefert \(UV\), nach
Diagonalen liefert sie \(\sum_n c_n\).“ Dafür muss man begründen, dass eine absolut konvergente Doppelreihe
umsortiert werden darf. Das sagt der Doppelreihensatz Satz 2.26 bzw. der Umordnungssatz Satz 2.21. Ohne
diesen Verweis bleibt eine Beweislücke. Das Skriptum zeigt den Summenwert anders („Der Summenwert folgt mit
dem Lemma und Satz 2.19“, [#satz-2.18], [#lem-2], [#satz-2.19]). Auch „Produkt der beiden endlichen
Betragsreihensummen“ ist missverständlich.
**Korrektur:** solution: `"Das Glied ist \\(c_n=\\sum_{j=0}^n u_jv_{n-j}\\). Für die Betragssummen gilt \\(\\sum_{n=0}^N|c_n|\\le\\sum_{j+k\\le N}|u_j||v_k|\\le\\bigl(\\sum_{j\\ge0}|u_j|\\bigr)\\bigl(\\sum_{k\\ge0}|v_k|\\bigr)\\). Die Partialsummen von \\(\\sum|c_n|\\) sind also beschränkt, und \\(\\sum c_n\\) konvergiert absolut (Satz 2.11, Satz 2.17). Für den Wert schreibt man \\(C_N=\\sum_{n=0}^N c_n=\\sum_{j=0}^N u_jV_{N-j}\\) mit den Partialsummen \\(V_m\\to V\\). Das Lemma zu Satz 2.18 liefert dann \\(C_N\\to UV\\) (Satz von Mertens)."`

### 8. [Verbesserung] altfragen-anki.json · anki-1635940833030 · question
**Befund:** Die Frage lautet „Wie kann man ihren **Reihenrest** anhand der Glieder mit Indizes \(1,2,4,8,\ldots\)
beurteilen?“ Die Lösung beantwortet aber die Frage nach der **Konvergenz** der ganzen Reihe (Äquivalenz mit
\(\sum 2^kb_{2^k}\)). Die Mathematik der Lösung stimmt: Ein Block hat \(2^k\) Glieder zwischen
\(b_{2^{k+1}}\) und \(b_{2^k}\).
**Korrektur:** `"… Wie kann man ihre Konvergenz anhand der Glieder mit Indizes \\(1,2,4,8,\\ldots\\) beurteilen? Begründe das entsprechende Konvergenzkriterium."`
Optional könnte man im voCheck ergänzen: „Die Blockbildung entspricht der Rechnung in § 3.2 für \(\sum k^{-s}\).“

### 9. [Verbesserung] altfragen-anki.json · anki-1635942076433 · solution
**Befund:** „Aus \(|a_n-a_N|<1\) folgt Beschränktheit“ gilt nur für \(n\ge N\). Die endlich vielen Glieder
davor fehlen. Das Skriptum nennt sie ausdrücklich: „Das Maximum der endlich vielen vorherigen Beträge und
\(1+|a_N|\) beschränkt die Folge“ ([#satz-2.10]).
**Korrektur:** Ersetze den Satz durch `"Für \\(n\\ge N\\) folgt \\(|a_n|<1+|a_N|\\). Zusammen mit den endlich vielen Gliedern davor ist die Folge beschränkt, und Bolzano–Weierstraß (Satz 2.6') liefert \\(a_{n_k}\\to a\\)."`

### 10. [Verbesserung] altfragen-anki.json · anki-1635953398509 · question
**Befund:** Die Frage spricht von „vier Aussagen“. Die Lösung und § 2.9 verwenden aber fünf Glieder der
Kette: (V), Supremum/Infimum, limsup/liminf, Bolzano–Weierstraß und Cauchy-Kriterium. Im Skriptum heißt es:
„Die Aussagen zu sup, inf, limsup und liminf …“ ([#äquivalente-formen-der-vollständigkeit]). Die
Klausuraufgabe exam-2021-01-27-2a nennt die Häufungsgrenzen ebenfalls als eigene Formulierung.
**Korrektur:** `"Welche Aussagen über Intervallschachtelung, Supremum und Infimum, größte und kleinste Häufungsgrenze, konvergente Teilfolgen beschränkter Folgen und Cauchyfolgen beschreiben die Vollständigkeit von \\(\\mathbb R\\)? Beschreibe einen Beweisweg im Kreis, der zur ersten Aussage zurückführt."`

### 11. [Verbesserung] altfragen-anki.json · anki-1635954376744 · hints
**Befund:** Der Hinweis „Setze zuerst eine beliebige positive Schwelle **für den Betrag** …“ passt nicht zur
Lösung. Diese verlangt \(f(x)>M\) bzw. \(f(x)<-M\) und nicht \(|f(x)|>M\). Die Bedingung mit dem Betrag ist
die komplexe Fassung aus der Nachbarkarte anki-1635954391603. Im Skriptum (§ 5.2): „\(\lim_{x\to a}f(x)=+\infty\iff\forall M>0\ \exists\delta>0\ \forall x\in U:\ 0<|x-a|<\delta\implies f(x)\ge M\)“.
**Korrektur:** `"Setze zuerst eine beliebige positive Schranke \\(M\\) für die Funktionswerte und bestimme dann eine punktierte Umgebung von \\(t\\)."`

### 12. [Verbesserung] altfragen-anki.json · anki-1635954470858 · title
**Befund:** Der Titel lautet „Grenzwert von 1/x“, Frage und Lösung behandeln aber \(2/x\) („Ab welcher
positiven Schwelle unterscheidet sich \(2/x\) …“, „\(R=2/\varepsilon\)“).
**Korrektur:** `"title": "Grenzwert von 2/x im Unendlichen"`.

### 13. [Verbesserung] altfragen-anki.json · anki-1635954632951 · solution
**Befund:** „Kompaktheit ist in diesen Räumen **gleichbedeutend** mit Abgeschlossenheit und Beschränktheit.“
Das legt eine andere Grunddefinition nahe. Im Skriptum ist genau das die Definition (Def. 16
[#def-16]: „heißt kompakt, wenn sie abgeschlossen und beschränkt ist“). Die Folgencharakterisierung ist
Satz 2.8′.
**Korrektur:** Letzter Satz: `"Kompakt heißt nach Definition 16 abgeschlossen und beschränkt; gleichwertig dazu besitzt jede Folge aus der Menge eine Teilfolge mit Grenzwert in der Menge (Satz 2.8')."`

### 14. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-1b · source / checks
**Befund:** `"source": "natürliche-ganze-und-rationale-zahlen"` verweist nur auf den Abschnittsanfang. Der
Beweis, dem die Lösung fast Schritt für Schritt folgt, ist Satz 1.1 ([#satz-1.1]). Der erste Prüfpunkt
„Der Induktionssatz schließt alle Zahlen bis n aus.“ ist unklar, denn gemeint ist die
Induktionsbehauptung \(P(n)\).
**Korrektur:** `"source": "satz-1.1"`, `"sourceLabel": "§ 1.1 der VO-Mitschrift · Satz 1.1"`. Erster
Prüfpunkt: `"Die Induktionsbehauptung \\(\\{1,\\ldots,n\\}\\cap A=\\emptyset\\) wird mit Anfang und Schritt bewiesen."`

### 15. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-2b · solution[1]
**Befund:** Der erste Beweis nennt seine Implikation („Intervallschachtelung \(\to\) Supremum“), der zweite
nicht („Zweiter möglicher Beweis.“). Die Aufgabe verlangt aber, Annahme und Folgerung klar zu nennen
(Prüfpunkt 1). Der Schlusssatz „Zwei verschiedene gemeinsame Punkte wären durch jede Intervalllänge
voneinander beschränkt.“ ist grammatisch und logisch unklar. Im Skriptum: „Zwei Punkte des Schnitts haben
Abstand höchstens \(b_n-a_n\) für jedes \(n\), sind also gleich.“
**Korrektur:** Anfang: `"Zweiter möglicher Beweis, Cauchy-Kriterium \\(\\to\\) Intervallschachtelung."`
Schlusssatz: `"Zwei gemeinsame Punkte haben für jedes \\(n\\) höchstens den Abstand \\(b_n-a_n\\), also den Abstand null. Der gemeinsame Punkt ist daher eindeutig."`

### 16. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-4d · solution[2]
**Befund:** Gefragt ist „Untersuche … auf Konvergenz“. Die Lösung endet mit „konvergiert die gegebene Reihe
absolut“. Der Schritt zur gewöhnlichen Konvergenz (Satz 2.17 [#satz-2.17]) wird nicht ausgesprochen. Er ist
aber genau der Inhalt des verlinkten Abschnitts 3.5 und gehört zur vollen Punktzahl. Die Majorante
\(\sum 4/n^2\) stammt aus § 3.2 (Satz 2.12, \(p\)-Reihe mit \(2>1\)).
**Korrektur:** `"Die Majorante \\(\\sum_{n=1}^{\\infty}\\frac{4}{n^2}\\) konvergiert (verallgemeinerte harmonische Reihe mit Exponent \\(2>1\\)). Nach dem Majorantenkriterium (Satz 2.12) konvergiert die gegebene Reihe absolut, nach Satz 2.17 also auch im gewöhnlichen Sinn."`

### 17. [Verbesserung] altfragen-anki.json · alle 26 `proof`-Einträge · checks
**Befund:** Kein Eintrag in `altfragen-anki.json` hat `checks`. Alle VO-Dateien und die Klausur haben
Prüfpunkte, die `renderSolution` unter „Prüfpunkte“ anzeigt. Bei Beweisaufgaben fehlt ohne sie der Maßstab
für die Selbsteinstufung.
**Korrektur:** Füge folgende `checks` ein (je Eintrag die angegebene Liste):
```json
{
 "anki-1635941029270": ["Voraussetzungen vollständig: stetig auf \\([a,b]\\), differenzierbar auf \\((a,b)\\), \\(f(a)=f(b)\\).", "Fall der konstanten Funktion getrennt behandelt.", "Extremwertsatz liefert eine innere Extremstelle, dort verschwindet die Ableitung."],
 "anki-1635941156382": ["Vorzeichen des Differenzenquotienten für \\(h>0\\) und \\(h<0\\) getrennt bestimmt.", "Aus Gleichheit der einseitigen Grenzwerte folgt \\(f'(t)=0\\)."],
 "anki-1635941241851": ["Zuwachs als Schrittweite mal Differenzenquotient geschrieben.", "Produkt aus Nullfolge und konvergentem Faktor geht gegen null."],
 "anki-1635941279047": ["Hilfsfunktion \\(H\\) mit \\(H(a)=H(b)\\) angegeben.", "Rolle auf \\(H\\) angewandt und \\(H'(\\xi)=0\\) nach \\(f'(\\xi)\\) aufgelöst."],
 "anki-1635941320306": ["Hilfsfunktion \\(\\Delta v\\,u-\\Delta u\\,v\\) mit gleichen Randwerten.", "Begründet, warum bei \\(v'\\ne0\\) auch \\(\\Delta v\\ne0\\) ist, bevor durch \\(\\Delta v\\) geteilt wird."],
 "anki-1635941526491": ["\\(\\pi=2c\\) und \\(\\sin c=1\\) über Pythagoras und \\(\\sin c>0\\) begründet.", "Die vier Punkte \\((0,1),(-1,0),(0,-1),(1,0)\\) mit den Additionstheoremen hergeleitet.", "Periodizität aus \\(\\cos(2\\pi)=1\\), \\(\\sin(2\\pi)=0\\) und den Additionstheoremen."],
 "anki-1635941779583": ["Grenzwert als Supremum der Glieder benannt.", "Supremumseigenschaft liefert \\(a_N>s-\\varepsilon\\), Monotonie überträgt das auf alle \\(n\\ge N\\).", "Fallender Fall mit Infimum."],
 "anki-1635941946323": ["Späte Glieder zwischen Restinfimum und Restsupremum eingeschlossen.", "Beide Schranken konvergieren gegen \\(s\\), daraus folgt \\(a_n\\to s\\)."],
 "anki-1635942076433": ["Richtung Konvergenz \\(\\Rightarrow\\) Cauchy mit \\(\\varepsilon/2\\) und Dreiecksungleichung.", "Beschränktheit einschließlich der endlich vielen Anfangsglieder.", "Konvergente Teilfolge und Übertragung des Grenzwerts auf die ganze Folge."],
 "anki-1635952934752": ["Partialsummen ab gemeinsamem Startindex monoton und durch die Majorante beschränkt.", "Endlicher Anfangsteil ändert die Konvergenz nicht."],
 "anki-1635953053735": ["Blocksumme durch Dreiecksungleichung gegen Blocksumme der Beträge abgeschätzt.", "Cauchy-Kriterium für Reihen zweimal angewandt."],
 "anki-1635953135256": ["Monotonie der Partialsummen aus \\(a_k\\ge0\\).", "Beide Richtungen: konvergent \\(\\Rightarrow\\) beschränkt, beschränkt und monoton \\(\\Rightarrow\\) konvergent."],
 "anki-1635953169737": ["Voraussetzungen: \\(b_n\\ge0\\), monoton fallend, Nullfolge.", "Gerade Partialsummen fallen, ungerade wachsen.", "Abstand \\(b_{2k+1}\\to0\\) liefert gemeinsamen Grenzwert."],
 "anki-1635953278393": ["Indizes \\(n_k\\) streng wachsend und \\(|a_{n_k}-p|<1/k\\).", "Rückrichtung: verschiedene Indizes der Teilfolge liefern unendlich viele Glieder in jeder Kugel."],
 "anki-1635953338143": ["In jedem Schritt ein Teil mit Gliedern zu unendlich vielen Indizes gewählt.", "Gemeinsamer Punkt nach (V), im komplexen Fall koordinatenweise.", "Indizes streng wachsend gewählt, Abstand durch Durchmesser beschränkt."],
 "anki-1635953438203": ["Cauchyfolge beschränkt, Bolzano–Weierstraß liefert reellen Teilfolgengrenzwert.", "Übertragung des Grenzwerts auf die ganze Folge mit Dreiecksungleichung."],
 "anki-1635953527220": ["Faktorisierung \\(g(t)-g(s)=(t-s)(2(t+s)+1)\\).", "Schranke \\(4|s|+3\\) für \\(|t-s|<1\\) begründet.", "\\(\\delta=\\min\\{1,\\varepsilon/(4|s|+3)\\}\\) angegeben."],
 "anki-1635953573494": ["Negation der gleichmäßigen Stetigkeit mit festem \\(\\varepsilon_0\\) und Abständen \\(1/n\\).", "Konvergente Teilfolge mit Grenzwert in \\([a,b]\\), beide Teilfolgen haben denselben Grenzwert.", "Widerspruch über Stetigkeit im Grenzpunkt."],
 "anki-1635953605493": ["Hinrichtung: \\(\\delta\\) aus der Stetigkeit, Schwelle aus der Folgenkonvergenz.", "Rückrichtung über Kontraposition mit \\(x_n\\) im Radius \\(1/n\\)."],
 "anki-1635953822171": ["Randwerte gesondert behandelt.", "Hilfsfunktion \\(f-y\\) mit Vorzeichenwechsel, Nullstellensatz angewandt."],
 "anki-1635953878573": ["Halbierung mit Erhalt der Vorzeichen an den Enden, Abbruch bei Nullstelle im Mittelpunkt.", "Gemeinsamer Punkt nach (V), Stetigkeit liefert \\(f(c)\\le0\\) und \\(f(c)\\ge0\\).", "Begründet, warum \\(c\\) im Inneren liegt."],
 "anki-1635954685555": ["Kompakt \\(\\Rightarrow\\) Teilfolgeneigenschaft: Bolzano–Weierstraß und Abgeschlossenheit.", "Umkehrung: Abgeschlossenheit über konvergente Folgen, Beschränktheit über \\(|x_n|\\ge n\\)."],
 "anki-1635956830687": ["\\(\\varepsilon=|u-v|/2\\) gewählt.", "Gemeinsamer Index hinter beiden Schwellen und Dreiecksungleichung ergeben den Widerspruch."],
 "anki-1636051725477": ["Funktionalgleichung \\(e^{i(t+2\\pi)}=e^{it}e^{2\\pi i}\\) benutzt.", "Real- und Imaginärteil mit Kosinus und Sinus identifiziert."],
 "anki-1636051749963": ["Spiegelung \\(\\cos(\\pi-t)=-\\cos t\\) für \\([\\pi/2,\\pi]\\).", "Sinus über \\(\\sin t=\\cos(t-\\pi/2)\\) und Geradheit.", "Verschiebung um \\(\\pi\\) kehrt die Monotonie um."],
 "anki-1636051766154": ["Eindeutigkeit der Nullstelle in \\([0,\\pi]\\) aus strenger Monotonie.", "Übertragung mit \\(\\cos(x+\\pi)=-\\cos x\\) auf alle \\(\\pi/2+k\\pi\\).", "Sinusnullstellen über \\(\\sin x=\\cos(x-\\pi/2)\\)."]
}
```
Für die 44 `card`-Einträge sind Prüfpunkte optional. Empfehlenswert ist mindestens ein Punkt pro Karte zu
Quantorenreihenfolge und Voraussetzungen.

### 18. [Verbesserung] altfragen-anki.json · alle 70 Einträge · bank
**Befund:** `bank` hat die Werte `anki-1a`, `anki-1b` und `anki-mixed`. Das Prüfskript erwartet `anki` und
gibt 70 Warnungen aus („WARNUNG … bank anki-1a“). Die Werte widersprechen außerdem dem tatsächlichen
Kursteil. Beispiele: anki-1635941779583 (§ 2.2, Analysis 1a) hat `anki-1b`, anki-1636051641540 (§ 6.5,
Analysis 1b) hat `anki-1a`. Die App zeigt `bank` nicht an (`partForItem` nutzt `voSection`/`coursePart`),
darum ist das kein Lernfehler. Die Warnflut verdeckt aber echte Warnungen. Die IDs bleiben unberührt.
**Korrektur:** Bei allen 70 Einträgen `"bank": "anki"` setzen. Alternativ das Prüfskript (Zeile 92)
`anki-1a|anki-1b|anki-mixed` akzeptieren lassen.

### 19. [Hinweis] Kursteile · vo-kapitel.json vs. Skriptum
**Befund:** Das Skriptum markiert das Ende von 1a **nach § 3.10** („Ende von Analysis 1a“,
`kapitel-3.md` Zeile 345 bzw. `index.html` Zeile 2011). `vo-kapitel.json` ordnet mit `"fromChapter": 4` aber
auch § 3.11 (Potenzreihen) und § 3.12 (Doppelreihensatz) Analysis 1a zu. Die Altfragen betrifft das nicht,
keine von ihnen hat `voSection` 3.11 oder 3.12. Der Hauptagent sollte aber entscheiden, ob die Kurseinteilung
so gewollt ist.

### 20. [Hinweis] altfragen-anki.json · anki-1635953503167, -1635953527220, -1635953605493, -1635953725009, -1635953764071, -1637508346435 · requiredFor
**Befund:** Das Feld `"requiredFor": "analysis-1-4-1"` wird weder in `learn.mjs`, `study-state.mjs` noch im
Prüfskript ausgewertet. Es ist totes Feld, hat aber keine Wirkung. Man kann es entfernen oder dokumentieren.

### 21. [Hinweis] Präzisere Quellenanker
**Befund:** Mehrere Einträge verlinken nur auf den Abschnittsanfang, obwohl es eine passende nummerierte
Aussage gibt.
**Korrektur:** anki-1635953135256 und exam-2021-01-27-4b → `"source": "satz-2.11"`. anki-1635941946323 →
`"source": "bem-6"`. anki-1635941779583 → `"source": "satz-2.2"`. anki-1635953822171 → `"source": "satz-3.6"`.
anki-1635953878573 → `"source": "satz-3.5"`. anki-1635953573494 → `"source": "satz-3.9"`.
exam-2021-01-27-5b (bisher ohne Quelle) → `"source": "satz-2.21"`, `"sourceLabel": "§ 3.9 der VO-Mitschrift · Umordnung absolut konvergenter Reihen"`. Dort steht die verwandte Aussage zur reihenfolgefreien Schreibweise \(\sum_{n\in\mathbb N_0}a_n\). Der voCheck bleibt.

### 22. [Hinweis] altklausur-2021-01-27.json · exam-2021-01-27-3a · checks
**Befund:** Der Prüfpunkt „Die Reihenfolge der Quantoren und die strikte Ungleichung stimmen.“ kann so
gelesen werden, als wäre \(\le\varepsilon\) falsch. Beide Fassungen sind gleichwertig.
**Korrektur:** `"Die Reihenfolge der Quantoren stimmt (erst \\(\\varepsilon\\), dann \\(N\\), dann alle \\(n\\ge N\\))."`

### 23. [Hinweis] altklausur-2021-01-27.json · exam-2021-01-27-4d · solution[1]
**Befund:** Die Abschätzung ist auf zwei Zeilen umgebrochen (`aligned` mit `\\&\\le`). Das funktioniert,
ist aber unnötig zerstückelt.
**Korrektur:** `"\\[\\left|(-1)^{n-1}\\frac{n+3}{n(n+1)(n+2)}\\right|\\le\\frac{4n}{n^3}=\\frac{4}{n^2}.\\]"`

### 24. [Hinweis] docs/downloads/Analysis1-Fragen.pdf
**Befund:** Das PDF wird aus den JSON-Dateien erzeugt (307 Fragen, „Historische Anki-Fragen“ ab Seite 23).
Es enthält z. B. noch „286. Grenzwert von 1/x“. Nach dem Einarbeiten der Befunde muss es mit
`tools/build-learn-pdf.mjs` neu gebaut werden.

---
Keine weiteren Fehler. Alle übrigen Einträge habe ich Feld für Feld geprüft. Sie sind mathematisch korrekt,
passen zum Skriptum (Definitionen 10, 11, 14–18, 27, 30, 32, Sätze 2.2–2.10, 2.16, 2.17, 2.23, 3.1, 3.5,
3.6, 3.9, § 5.2, § 6.5–6.7) und sind richtig zugeordnet.
