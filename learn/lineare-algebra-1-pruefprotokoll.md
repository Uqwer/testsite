# Lineare Algebra 1 – Fragenkatalog und Prüfprotokoll

Der Katalog beruht auf der [VO-Mitschrift Faber, WiSe 2026](../lineare-algebra-1/index.html) in der Fassung mit allen 13 dort aufgeführten Vorlesungen. Die Fragen enthalten die benötigten Begriffe, Voraussetzungen und Rechenangaben. Hinweise, Lösungen und Quellenverweise stehen in der [Lernoberfläche](lineare-algebra-1/index.html). Der [Fragenkatalog zum Drucken](lineare-algebra-1/LineareAlgebra1-Fragen.pdf) enthält dieselben Aufgaben und Quizoptionen.

| Kapitel | Inhalt | Fragen |
| --- | --- | ---: |
| 0–1 | Lineare Modelle, Gleichungssysteme und Gauß-Verfahren | 11 |
| 2.1–2.2 | Gruppen, Ringe und Körper | 49 |
| 3–3.4 | Vektorräume und Moduln, Unterräume, Unabhängigkeit, Basen, Dimension und Zeilenumformungen | 74 |
| 4–4.3 | Lineare Abbildungen, direkte Summen, Bild, Faser, Kern, Rang und Lösbarkeit | 43 |
| 5–5.1 | Matrizenprodukte und Verkettung | 11 |
| **Gesamt** | **79 Karteikarten, 83 Beweise, 26 Quizfragen** | **188** |

Die drei Trainingsrunden unter „Prüfungsfragen“ greifen 26 Fragen aus dem Katalog auf. Grundlage sind zentrale Aussagen und prüfungsnahe Anwendungen aus der Mitschrift. Die Abdeckung konzentriert sich auf Definitionen, Sätze, Beweise und zentrale Bemerkungen. Einige Leitbeispiele sind durch eigene Aufgaben mit neuen Zahlen abgebildet.

## Fachliche Prüfung

1. Drei Agenten erstellten die Teilkataloge und prüften ihre jeweiligen Quellenanker, Formeln und Aufgaben.
2. In der ersten unabhängigen Runde prüfte jeder Agent einen anderen Teilkatalog gegen die Mitschrift. Ergänzt wurden unter anderem die Normalität eines Gruppenkerns, das Untermodulkriterium, die Zerlegung in Fasern und der Beweis der Assoziativität über Verkettung.
3. In der zweiten unabhängigen Runde prüften die Agenten die überarbeiteten Teilkataloge mit erneut getauschtem Zuständigkeitsbereich. Im Fokus standen vollständige Voraussetzungen, eindeutige Quizantworten und nachvollziehbare Begründungen. Aus dieser Runde stammen unter anderem die expliziten Grundkörper bei Gauß-Aufgaben und die präzise Bezeichnung der umgeformten rechten Seite in der Rangaufgabe. Die abschließende Prüfung bestätigte die Korrekturen.

Zwei Stellen der Mitschrift wurden mathematisch präzisiert. Bei der Einschränkung eines unitären Moduls auf einen Unterring bleibt die Einheitsregel durch dieselbe Eins erhalten. Die drei Erzeuger aus dem Beispiel 3.33 sind abhängig und bilden ein unverkürzbares Erzeugendensystem. Der dort beschriebene Modul besitzt die Basis `((1,1),(0,2))`. Eine getrennte Karte verwendet `ℤ/6ℤ` als Beispiel für einen Modul ohne Basis.

## Katalog aktualisieren

Die Kapitelstruktur, Reihenfolge und Trainingsrunden stehen in [lineare-algebra-1.json](content/lineare-algebra-1.json). Die Fragen liegen in den Dateien [Grundlagen](content/lineare-algebra-1-grundlagen.json), [Vektorräume](content/lineare-algebra-1-vektorraeume.json) und [Lineare Abbildungen und Matrizen](content/lineare-algebra-1-abbildungen.json). Bestehende Fragen-IDs bei redaktionellen Änderungen beibehalten, damit der Lernstand zugeordnet bleibt.

Nach jeder Änderung den Katalog validieren und das PDF neu erzeugen. Das PDF wird zusammen mit der Lernseite ausgeliefert. Für den Generator muss Chromium verfügbar sein. Der Pfad lässt sich über `LEARN_PDF_BROWSER` setzen.

```sh
node tools/check-learn-content.mjs lineare-algebra-1.json
node tools/build-learn-pdf.mjs learn/lineare-algebra-1/LineareAlgebra1-Fragen.pdf lineare-algebra-1.json
```
