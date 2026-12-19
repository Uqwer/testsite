# VO-Fragenbank Analysis 1

Die Fragenbank im Worktree `testsite-learn` auf `hamed1945-learn` enthält 307 Fragen zu 59 Abschnitten, darunter 192 ergänzte offene Fragen mit Hinweisen, Lösungen und Prüfpunkten. Kapitel 1–3 gehören zu Analysis 1a, Kapitel 4–6 zu Analysis 1b. Die 85 historischen Altfragen sind enthalten.

## Bestand und Nachweise

- Methode und Formate stehen in [FRAGEN-WORKFLOW.md](FRAGEN-WORKFLOW.md).
- Die Quellen sind `docs/analysis-1/index.html` und die mitgelieferte LaTeX-Fassung. Im übergeordneten Arbeitsverzeichnis erzeugt `python3 work/vo-ausbau/inventar.py` pro Abschnitt eine lesbare Textfassung und `work/vo-ausbau/vo-inventar.json` mit HTML-Ankern und vorhandenen Aufgaben.
- Vorhandene Aufgaben und Altfragen behalten ihre IDs. Neu geschriebene klausurnahe Aufgaben erscheinen als VO-Fragen mit eigenem Beleg in der Mitschrift. Die historischen Bestände bleiben separat abrufbar.
- Bei Prüfung neuer Fragen kontrollieren, dass die bisherigen Aufgaben und IDs vollständig vorhanden sind. Anki-Aufgaben und ihre Lösungen sind in Textform eingebunden.

| Kapitel | Gegenstand | Stand |
|---|---|---|
| 1 | Zahlensystem und algebraische Grundlagen | Sechs Abschnitte, 33 ergänzte und 35 zugeordnete Fragen insgesamt |
| 2 | Folgen, Grenzwerte und Vollständigkeit | Neun Abschnitte, 28 ergänzte und 58 zugeordnete Fragen insgesamt |
| 3 | Reihen | Zwölf Abschnitte, 38 ergänzte und 52 zugeordnete Fragen insgesamt |
| 4 | Stetigkeit | Fünf Abschnitte, 7 ergänzte und 47 zugeordnete Fragen insgesamt, einschließlich der Transferprobe |
| 5 | Funktionsgrenzwerte und Exponentialfunktion | Drei Abschnitte, 17 ergänzte und 24 zugeordnete Fragen insgesamt |
| 6 | Exponentialfunktion, Logarithmus und Winkelfunktionen | 24 Abschnitte, 69 ergänzte und 77 zugeordnete Fragen insgesamt |

## Abnahme und weiterer Ausbau

Im Lernbereich enthalten alle 59 Abschnitte eigenständige VO-Fragen. Die 192 ergänzten Fragen umfassen 65 Karten und 127 Beweisfragen. Die Aufgaben nennen den Begriff, die Aussage oder die benötigten Voraussetzungen direkt. Nummern bleiben in den Quellenverweisen auffindbar.

- Der [Detailabgleich](VO-DETAILABDECKUNG.md) ordnet den fachlichen Kern von 169 Stellen mit Anker, darunter 69 Bemerkungen, sowie von zwei nummerierten Satzvarianten und sieben unnummerierten Sätzen konkreten Fragen zu. Eigenständige Vertiefungsfragen zu Randfällen, Nebenbeispielen und Nebengedanken sind für einen späteren Einsatz im übergeordneten Arbeitsverzeichnis gesichert. Der Katalog verwendet die verbleibenden Fragen-IDs weiter.
- Geprüft sind die 307 eindeutigen IDs, die Quellenanker, die Zuordnung zu Analysis 1a und 1b sowie die Hinweise, Lösungen und Formeln. Die 15 Aufgaben der Klausur vom 27.01.2021 ergeben 40 Punkte. Alle 70 Lernziele aus Anki sind mit neu verfassten Fragen, Hinweisen und Lösungen in Textform enthalten. 14 historische Fragen ohne genaue Kapitelzuordnung erscheinen in der Altfragenübersicht.
- Alle 22 Lernflusstests sind erfolgreich. Chrome prüfte bei 320 und 1440 Pixeln repräsentative Fragen beider Teile, Direktlinks, KaTeX, Hinweise, Öffnen und Ausblenden der Lösung, Fragenübersicht und PDF-Download.
- Der aktualisierte PDF-Fragenkatalog enthält 307 lückenlos nummerierte Fragen auf 30 Seiten. Gerenderte Seiten wurden auf Formelbild und Seitenumbrüche stichprobenartig geprüft. Die Download- und Ausgabekopie stimmen bytegenau überein.
- Die historische Klausur behandelt auch summierbare Familien. Einige Anki-Fragen behandeln Cauchys Verdichtungssatz oder Differentialrechnung. Diese Inhalte bleiben mit ihrer historischen Herkunft und dem Hinweis auf die ausstehende Bestätigung durch die aktuelle Mitschrift zugänglich.
- Sobald ein neues Kapitel hinzukommt, seine Abschnitte und Anker in `vo-kapitel.json` ergänzen, nach [FRAGEN-WORKFLOW.md](FRAGEN-WORKFLOW.md) Fragen schreiben und den PDF-Katalog aktualisieren. Die Zuordnung zu Analysis 1b gilt auch für spätere Kapitel ab Kapitel 4.

## Abdeckung Kapitel 1

- **§ 1.1.** Die historischen Klausurfragen zu Peano und Wohlordnung bleiben erhalten. Neue Karten und Beweise ergänzen Zahlbereiche, angeordnete Körper, beide Schrankenprinzipien für ganze Zahlen, Archimedes, das Gegenbeispiel, Betragsungleichungen und Bernoulli.
- **§ 1.2.** Die Fragen erfassen Vollständigkeit, Schachtelung für positive Wurzeln, die Schrankenbegriffe, beide Richtungen der Äquivalenz zum Supremumsprinzip und die Irrationalität von √2.
- **§ 1.3.** Dichtheitsbeweis, Abzählbarkeit, Schröder–Bernstein, Überabzählbarkeit, Injektionen zum Kontinuum, rationale Intervalle und die Ternär-Restschranke sind vertreten.
- **§ 1.4.** Die Fragen decken den komplexen Körper, Konjugation, Inverses, Quadratwurzeln, Betrag, dritte Einheitswurzeln und Cardanos Ansatz ab.
- **§ 1.5.** Koeffizientenrechnung, Einsetzen, Division, Nullstellen und Vielfachheiten sowie Binomial- und Vandermonde-Identität werden abgefragt.
- **§ 1.6.** Ansatz und Induktionsbeweis der Partialbruchzerlegung einschließlich Eindeutigkeit und konjugierter Koeffizienten sind enthalten.

## Abdeckung Kapitel 2

- **§ 2.1.** Konvergenz und Eindeutigkeit bleiben in den historischen Fragen, ergänzt um Umgebungen, ihre Schnitt- und Vereinigungseigenschaften, die fünf Grenzwerte sowie Beweise der Grenzwertrechenregeln.
- **§ 2.2–2.4.** Die Fragen prüfen Beschränktheit, monotone Konvergenz, die gebrochene Rekursion, das Wallis-Produkt, asymptotische Gleichheit sowie den Konvergenz- und Fehlerbeweis des babylonischen Wurzelziehens.
- **§ 2.5–2.6.** Einzwicksatz, reeller Bolzano–Weierstraß, die Rolle der Beschränktheit, die Schachtelung zur größten Häufungsgrenze und alle vier Schwellen ergänzen die historischen Fragen.
- **§ 2.7.** Der komplexe Schachtelungsbeweis, Komplement, Kompaktheit sowie die Äquivalenz zwischen Häufungspunkt und Teilfolgengrenzwert haben eigene Beweisfragen.
- **§ 2.8–2.9.** Euler’sche Zahl, Cauchy-Kriterium und Rekursion, Restsuprema, Äquivalenzkette der Vollständigkeit und unendliche Grenzwerte sind abgefragt.

## Abdeckung Kapitel 3

- **§ 3.1–3.3.** Die Fragen prüfen Partialsummen, Teleskopieren, Reihen mit nichtnegativen Gliedern, die harmonische Reihe, den (p)-Reihen-Vergleich, geometrische Reihen und die Konstruktion der Dezimaldarstellung.
- **§ 3.4–3.5.** Quotienten-, Wurzel- und Raabe-Kriterium stehen mit ihren Beweisen zur Verfügung. Ergänzt sind der Wechsel vom Quotienten- zum Wurzelgrenzwert, die binomische Anwendung, das Reihen-Cauchy-Kriterium und absolute Konvergenz.
- **§ 3.6–3.8.** Cauchy-Produkt, absolute Konvergenz des Produkts, Mertens mit Lemma, binomische Funktionalgleichung und Randwerte sowie Cesàro-Mittel und der Summenwert des konvergenten Produkts haben eigene Fragen.
- **§ 3.9–3.10.** Beide Umordnungssätze und das Leibniz-Kriterium mit Restgliedabschätzung sind als Beweisfragen ausgearbeitet. Eine Karte verbindet alternierende Reihen mit den Bedingungen für bedingte Konvergenz.
- **§ 3.11–3.12.** Aufgenommen sind der Konvergenzkreis mit Radiusformeln, das Grenzwertlemma am Entwicklungspunkt, beide Identitätssätze, der Weierstraßsche Doppelreihensatz und das Umentwickeln. Die Kapitelzuordnung folgt auch für diese beiden Abschnitte der Vorgabe, Kapitel 3 vollständig unter Analysis 1a zu führen.

## Abdeckung Kapitel 4

- **§ 4.1.** Fragen behandeln Stetigkeit, Lipschitz-Stetigkeit, das Folgenkriterium und die Verkettung stetiger Funktionen.
- **§ 4.2.** Beweisfragen behandeln die gleichmäßige Konvergenz, die Stetigkeit des Grenzwerts, den Majorantentest und die Stetigkeit von Funktionen- und Potenzreihen.
- **§ 4.3.** Die Beweisfragen behandeln Nullstellensatz und Zwischenwertsatz.
- **§ 4.4.** Die Sätze 3.7 bis 3.9 und Definition 30 sind vorhanden. Neue Einträge erfassen Definition 29, die Negation mit Gegenpaaren und Bemerkung 13. Die vorhandene Beweisfrage zum kompakten Bild erfasst Bemerkung 14.
- **§ 4.5.** Zu Satz 3.10 und den beiden Lemmata kommen die vollständige Beweisrekonstruktion und eine kurze Karte zum Vorzeichen und zur Restgröße hinzu.

## Abdeckung Kapitel 5

- **§ 5.1.** Definition 31 und Bemerkung 15 teilen sich eine Karte mit der Konvention der VO. Definition 32, Eindeutigkeit, Folgen- und Cauchy-Kriterium haben eigene Einträge. Die drei Binomialreihen-Abfragen erfassen den Quotienten nach `x`, Bemerkung 18 und den Quotienten im Parameter.
- **§ 5.2.** Neue Karten erfassen beide einseitigen Definitionen, die Zusammensetzung und die verschiedenen uneigentlichen Grenzwerte. Die Summen- und Differenzenregel aus Bemerkung 20 erhält eine Beweisfrage. Die sechs historischen Anki-Fragen zu diesen Themen bleiben abrufbar.
- **§ 5.3.** Die Fragen erfassen Potenzen, Funktionalgleichung, Normierung, Stetigkeit und Satz 3.12 mit getrennten Existenz- und Eindeutigkeitsbeweisen. Die historische Frage zum Exponentialquotienten bleibt erhalten.

## Abdeckung Kapitel 6

- **§ 6.1.** Beide Hilfslemmata und der Grenzwert mit wanderndem Parameter werden als Beweis abgefragt. Die dritte Frage rekonstruiert den ausgearbeiteten Weg von der Funktionalgleichung zu Satz 3.12.
- **§ 6.2.** Definition 33 und Bemerkung 22 bilden eine Karte. Bemerkungen 23 und 24 sind durch den Irrationalitätsbeweis und die Eindeutigkeit auf den reellen Zahlen vertreten.
- **§ 6.3.** Die Fragen erfassen Positivität, Bijektivität, die vier Monotoniebegriffe, die Stetigkeit der Umkehrfunktion, den natürlichen Logarithmus, allgemeine reelle Potenzen und die Wachstumsresultate.
- **§ 6.4.** Die Herleitung der logarithmischen Reihe, die Leibniz-Abschätzung am Rand und die Reihe mit ungeraden Potenzen sind abgefragt.
- **§ 6.5.** Historische Anki-Fragen zu Definition und Additionstheoremen werden durch Eulersche Formel, trigonometrischen Pythagoras sowie Doppelwinkel-, Produkt- und Summenformeln ergänzt.
- **§ 6.6.** Neue Beweisfragen verbinden die Leibniz-Abschätzungen mit Positivität, Monotonie und der Definition von π. Die Altfragen fragen weiterhin die speziellen Werte und den Grenzwert des Sinusquotienten ab.
- **§ 6.7.** Historische Fragen decken Periodizität, Monotonie und Nullstellen ab. Die neuen Karten fragen Umkehrfunktionen und Exponentialdarstellung ab.
- **§ 6.8.** Symmetrie, tangens- und cotangensspezifische Definitionsbereiche, Periode, Umkehrfunktionen und beide Additionstheoreme sind ausgearbeitet.
- **§ 6.9.** Eine Karte verbindet die Koordinaten auf dem Einheitskreis mit der geometrischen Konstruktion von Tangens und Cotangens.
- **§ 6.10.** Bemerkungen 45–48 sind in Fragen zu Parametrisierung, Winkelkonvention, Wurzelformel und der benötigten Wurzel im Beweis des Fundamentalsatzes berücksichtigt.
- **§ 6.11.** Eine Beweisfrage führt vom Polygonzug über die Sehnenformel zum Bogenmaß und Umfang aus Bemerkung 49.
- **§ 6.12.** Bemerkungen 50–52 werden über die Polarmultiplikation, die Drehstreckung, den Wertebereich und alle Perioden abgefragt.
- **§ 6.13.** Die Fragen behandeln die Abbildung von Geraden und Streifen, alle Exponentialurbilder, den Hauptzweig sowie die Voraussetzungen für Umkehr- und Produktregel.
- **§ 6.14.** Für Bemerkungen 54–56 gibt es Beweisfragen zum Hauptzweig der Reihe, zur Herleitung der Arcus-tangens-Reihe und zu ihrem Randwert.
- **§ 6.15.** Beide Bemerkungen werden als Beweisfragen zu Logarithmusquotient und Machinscher Formel abgefragt.
- **§ 6.16.** Dirichlets Aussage und Schubfachbeweis, Kettenbruchentwicklung, Fehlerabschätzung in der VO und Transzendenz von π sind berücksichtigt.
- **§ 6.17.** Die Fragen erfassen Reihen, Symmetrie, Wertebereiche, Umkehrbarkeit und die vier Areafunktionen.
- **§ 6.18.** Bemerkungen 61–64 sind in Hyperbelidentität, Brennpunktbeschreibung, Parametrisierung und Sektorfläche abgedeckt.
- **§ 6.19.** Zwei Fragen decken Klassifikation der Schnitte, Leitgeraden und die Brennpunktkonstruktion ab.
- **§ 6.20.** Beide Additionstheoreme werden aus der Exponentialdarstellung bewiesen.
- **§ 6.21.** Die Zusammenfassung wird in Fragen zu Exponential- und Potenzfunktionen sowie den vollständigen Lösungsmengen der Kosinus- und Sinusgleichungen angewandt.
- **§ 6.22.** Eine Karte fragt, wie man das Argument einer komplexen Zahl aus ihren kartesischen Koordinaten bestimmt.
- **§ 6.23.** Eine Karte fragt das Kriterium für die Konstruktion regelmäßiger Vielecke mit Zirkel und Lineal ab.
- **§ 6.24.** Die Übersicht fragt die Bereiche und Monotonie der Arcusfunktionen und die Definitionslücken von Tangens und Cotangens ab.

## Historisches Material

Alle 85 Altfragen und ihre IDs sind erhalten. In drei historischen Anki-Lösungen wurden Fakultäten wieder vollständig im Nenner gesetzt. Die Kopie vor der Formelsatzkorrektur liegt im übergeordneten Arbeitsverzeichnis als `work/vo-ausbau/altfragen-anki-vor-formelkorrektur.json`. Ein Hinweis und eine Lösungserläuterung zu einer Klausuraufgabe benennen die Vollständigkeitsprinzipien jetzt direkt.
