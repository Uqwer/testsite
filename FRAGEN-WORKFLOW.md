# Neue Lernfragen für Analysis 1 erstellen

Arbeite im Worktree `testsite-learn` auf `hamed1945-learn`. Der Lernbereich dient dem aktiven Abruf von **Definitionen, Sätzen und Beweisen der VO**. Mitschriften bestimmen den Inhalt. Altfragen liefern zusätzlichen Abruf im Prüfungsformat. Übungsblätter und Videos bleiben ergänzendes Material.

Der allgemeine Projektstand und die bestehende Lerninteraktion stehen in [LEARN-WORKFLOW.md](LEARN-WORKFLOW.md). Dieses Dokument führt von einer neuen Mitschrift bis zur geprüften Fragenrunde.

## 1. Auftrag und Quellen erfassen

1. Mit `git status --short --branch` prüfen, welche Arbeiten bereits im Worktree liegen. Bei einer Inhaltserweiterung die bestehenden Fragen-IDs, Kurszuordnungen, und Punktwerte für den Vergleich nach der Änderung festhalten.
2. Kapitel, Abschnitte und Satznummern direkt in der vorliegenden VO-Mitschrift nachschlagen. Ausgangspunkt ist `analysis-1/index.html`. Wird eine neue Mitschrift auf einer eigenen Seite veröffentlicht, gilt ihr Pfad. Prüfe, ob der Abschnitt und die verlinkte Stelle tatsächlich vorhanden sind.
3. Die Kursgrenze aus `learn/content/vo-kapitel.json` übernehmen. **Analysis 1a umfasst Kapitel 1–3. Analysis 1b beginnt mit Kapitel 4.** Die Bezeichnung eines historischen Decks entscheidet nicht über seine Zuordnung zur aktuellen VO.
4. Vor der Texterstellung die bestehenden Fragen und Altfragen zum gesamten beauftragten Kapitel lesen. Für unklare Inhalte die genaue fehlende Quelle festhalten. Belegte Abschnitte können parallel weiterbearbeitet werden.

Lege für die eigene Arbeit eine kurze Tabelle mit je einer Zeile pro bearbeitetem Abschnitt an.

| Abschnitt und VO-Stelle | Was soll frei abrufbar sein? | Passende Abfrage | Bestehende Altfragen | Offene Belegfrage |
|---|---|---|---|---|
| § 4.2, Satz 3.3 und Beweis | Voraussetzungen nennen und erklären, warum ein gemeinsames `N` zwei Fehler kontrolliert | Beweis und gegebenenfalls ein Quiz zur Wahl von `N` | Vorhandene IDs eintragen | Fehlende oder abweichende Voraussetzung mit Quelle notieren |

Wenn ein ganzes Kapitel beauftragt ist, führe die Tabelle für **alle** seine Abschnitte. Sie zeigt auch, wo die Mitschrift bereits verlinkt ist und eigenes Fragematerial noch fehlt. Die Anzahl der Fragen folgt den Lernzielen und den Belegen.

Der Katalog konzentriert sich auf Definitionen, Sätze, Beweise und den fachlichen Kern der Bemerkungen. Randfälle gehören in eine Lösung, wenn sie für die Gültigkeit der Aussage oder für den Beweis erforderlich sind. Nebenbeispiele und Nebengedanken dienen in der Mitschrift als Vertiefung.

## 2. Lernziel und Format wählen

| Lernziel | Format | Erwartete Leistung |
|---|---|---|
| Definition, Voraussetzung, Satz oder Unterschied abrufen | `card` | Den Kern aus dem Kopf formulieren und mit kurzen Prüfpunkten vergleichen |
| Aussage oder Beweis rekonstruieren | `proof` | Voraussetzungen und Ziel nennen, die Beweisidee aufbauen und die entscheidenden Schritte begründen |
| Einen typischen Denkfehler erkennen | `quiz` | Die fachlich richtige Option wählen und erklären können, warum sie gilt |
| Eine bekannte Idee auf eine neue Situation anwenden | Offene Karte oder Beweisaufgabe | Aus dem Problem selbst ableiten, welche Voraussetzung oder Methode trägt |

- Für jeden zentralen VO-Beweis, den der Auftrag umfasst, eine offene Rekonstruktion einplanen. Teilfragen helfen beim Einstieg, wenn sie einen eigenständigen Engpass prüfen, etwa die Negation eines Quantors. Für die spätere Prüfung bleibt eine vollständige Beweisfrage abrufbar.
- Quizfragen greifen konkrete Fehlvorstellungen auf, etwa vertauschte Quantoren, einen fehlenden Definitionsbereich oder den Wechsel zwischen punktweiser und gleichmäßiger Konvergenz. Eine Definition oder ein Beweis, der frei reproduziert werden soll, braucht auch ein offenes Format.
- Altfragen vor dem Schreiben neuer Dubletten zuordnen. Eine zusätzliche VO-Frage ist sinnvoll, wenn sich das Lernziel, die geforderte Begründung oder die Voraussetzungen unterscheiden.

## 3. Eine vollständige Frage schreiben

1. **Erst selbst lösen.** Schreibe die korrekte Antwort aus der VO und notiere, wo Definitionen und Voraussetzungen benutzt werden. Prüfe Grundmenge, Quantoren, Indexgrenzen, Richtung und Striktheit von Ungleichungen sowie Randfälle. Bei einer Äquivalenz beide Richtungen prüfen.
2. **Dann die Frage formulieren.** Benenne den Begriff oder die Aussage und gib die zur Lösung nötigen Voraussetzungen an. Eine Person soll aus dem Fragetext wissen, ob sie definieren, formulieren, begründen, beweisen oder unterscheiden soll. Nummern von Sätzen, Definitionen und Bemerkungen eignen sich als Quellenverweise. Bei einer gezielten Transferfrage verraten Titel und Untertitel den Lösungsweg nur dann, wenn die Methode ausdrücklich vorgegeben ist.
3. **Hinweise staffeln.** Der erste Hinweis lenkt zur passenden Voraussetzung oder zu einer Frage, die den Einstieg erleichtert. Weitere Hinweise helfen an einem konkreten Übergang. Jeder Hinweis soll alleine verständlich sein und den nächsten eigenen Versuch ermöglichen.
4. **Lösung lesbar gliedern.** Pro Absatz einen inhaltlichen Schritt erklären. Bei Beweisen zuerst die angesetzte Voraussetzung, dann den Übergang und am Ende den Schluss benennen. Lange Abschätzungen in aufeinander bezogene Formelzeilen aufteilen. Eine äquivalente Lösung ist für die Selbstbewertung zulässig, wenn sie alle entscheidenden Schritte rechtfertigt.
5. **Prüfpunkte oder Quizfeedback schreiben.** Prüfpunkte nennen überprüfbare Bestandteile, etwa „Ein fixes `N` gilt für alle `x`“. Im Quiz ist genau eine Option unter denselben Voraussetzungen richtig. Jede falsche Option erhält eine eigene Begründung, die den konkreten Fehler benennt. Die richtige Option erklärt den tragenden Grund.
6. **Quelle ankern.** `source` enthält den vorhandenen HTML-Anker ohne `#`. `sourceLabel` benennt die konkrete Quelle für Lernende. Hat die Frage einen eigenen Quellenpfad, `sourcePath` explizit setzen. Bei einer historischen Vergleichslösung festhalten, was die aktuelle VO deckt und welcher Teil historisch oder fachlich ergänzt wurde.

Lies zuerst nur Frage und ersten Hinweis. Prüfe, ob ein eigener Versuch möglich ist. Lies anschließend Lösung und Prüfpunkte zusammen. Ein fehlender zentraler Schritt muss anhand der Rückmeldung erkennbar sein.

## 4. Inhalte in die Seite einhängen

Die aktuelle Liste und die Kapitelstruktur stehen in `learn/content/vo-kapitel.json`. Bearbeite die passende Datei aus `contentFiles`. Für neue Kapitel oder größere VO-Blöcke kann eine separate JSON-Datei mit einer Liste von Einträgen eingehängt werden. `analysis-1-4-rest.json` zeigt die Form einer solchen Liste. `analysis-1-4-1.json` nutzt zusätzlich einen Modulrahmen mit Lernzielen.

| Feld | Verwendung |
|---|---|
| `id` | Eindeutige, dauerhafte ID aus Kleinbuchstaben, Zahlen und Bindestrichen. Bei Text- und Zuordnungskorrekturen die vorhandene ID behalten. |
| `voSection` | Abschnittsnummer als String, etwa `"4.2"`. Bei einer Frage zum ganzen Kapitel die Kapitelnummer verwenden. |
| `type`, `title`, `question` | Format aus der obigen Tabelle, kurzer aussagekräftiger Titel und vollständige Aufgabenstellung. |
| `source`, `sourceLabel`, optional `sourcePath` | Geprüfte Stelle in der Mitschrift oder der gekennzeichneten Vergleichsquelle. |
| `hints`, `solution` | Listen aus sinnvollen Denkschritten und verständlichen Lösungsabsätzen. |
| `checks` | Inhaltliche Prüfpunkte für Karten und offene Beweise. |
| `options`, `correct` | Nur für Quiz. Optionen enthalten je `label` und `feedback`. `correct` ist der nullbasierte Index der richtigen Option. |
| `bank`, `origin`, `points`, `voCheck` | Historische Herkunft, Punktwert und Einordnung erhalten. Anki-Aufgaben und ihre Lösungen in Textform pflegen. |

- Vorhandene Quizoptionen bei Sprachkorrekturen in derselben Reihenfolge lassen. Entwürfe und Rückmeldungen beziehen sich auf den Index der Option. Ändert sich bei einer echten Neufassung das Lernziel oder die richtige Antwort, eine neue Frage mit neuer ID ergänzen und den Umgang mit dem vorhandenen Eintrag festhalten.
- In LaTeX formulieren und normal durch KaTeX darstellen lassen. Inline steht in der JSON-Datei beispielsweise `"Für jedes \\(\\varepsilon>0\\) ..."`. Eine eigenständige Formel steht zwischen `\\[` und `\\]`. Bei längeren Ketten `aligned` mit begründeten Zwischenschritten verwenden. Jede Formel auf schmalen Bildschirmen öffnen und auf lesbare Zeilen prüfen.
- Beim Ausbau eines ganzen Kapitels alle belegten Abschnitte in die Kapitelnavigation aufnehmen. Gebündelte Altfragen bleiben über **Altfragen** erreichbar. Eine historisch noch nicht eindeutig zuordenbare Frage erhält erst dann `voSection`, wenn der Abgleich mit der VO gelungen ist.
- Den Katalog, die vorhandenen Fragen, ihre Anker nur dort ändern, wo der neue Stoff es erfordert. Die Lernstandsdaten sind an die ID gebunden. Den Schlüssel `mgn-learn-v1` bei Inhaltsänderungen beibehalten.

## 5. Prüfrunden abarbeiten

| Runde | Vorgehen | Abschlussbedingung |
|---|---|---|
| Fachprüfung | Aufgabe aus der Frage heraus unabhängig lösen. Lösung Absatz für Absatz mit der Mitschrift vergleichen. Historische Formulierung, heutige VO-Notation, Randfälle und Quizoptionen prüfen. | Jeder wesentliche Schritt stimmt und ist belegt oder als eigene Erläuterung erkennbar. |
| Prüfung des Aufgabenentwurfs | Aus Sicht eines Erstlers den Ablauf Frage → eigener Versuch → Hinweis bei Bedarf → Lösung → Bewertung durchgehen. | Aufgabenstellung, gestufte Hinweise und Prüfpunkte ergeben zusammen einen eigenständigen Lernversuch. |
| Prüfung der Website | Die neuen Einträge über das Kapitel öffnen. Die relevanten Formate, die VO-Links, Altfragen und Vor/Zurück prüfen. Lösungen öffnen und wieder ausblenden. Bei Quiz auch falsche und richtige Antworten abgeben. Bei längeren Formeln das Hochformat prüfen. | Kein versehentlich sichtbares Ergebnis. Formeln, Auswahltexte und Links sind lesbar und benutzbar. Ein Wechsel oder Neuladen erhält den vorgesehenen Lernzustand. |
| Nachprüfung | Konkrete Befunde einarbeiten und den betroffenen Weg erneut vom Einstieg aus durchspielen. Bei Änderungen am gemeinsamen Renderer oder Speicher auch bestehende Lernabläufe prüfen. | Alle reproduzierten Befunde im beauftragten Bereich sind behoben oder mit Ursache und Auswirkung dokumentiert. |

### Technische Prüfung im Worktree

```bash
git status --short --branch
git diff --check
node --check learn/learn.mjs
node --check learn/study-state.mjs
python3 -m http.server 8001 --bind 127.0.0.1 --directory docs
```

Wenn Port 8001 bereits die Vorschau des Worktrees ausliefert, verwende sie. Für bewertete Testversuche eignet sich ein eigenes Testprofil oder die getrennte lokale Adresse `http://localhost:8001/learn/`. So bleibt der Lernstand der Vorschau unter `127.0.0.1` unberührt.

Im gemeinsamen Arbeitsverzeichnis liegen außerdem die Skripte `work/altfragen/check_content.py`, `work/check_learn_implementation.mjs` und `work/review-learning-flows.mjs`. Wenn sie verfügbar sind, sie aus dem übergeordneten Arbeitsverzeichnis ausführen. Beim Ergänzen einer Sammlung prüfen, dass ihre JSON-Datei geladen wird, IDs global eindeutig sind und die Quellenanker zu ihrer tatsächlichen Seite passen. Bei geänderten Formeln die betroffenen Ausdrücke mit derselben lokal eingebundenen KaTeX-Version prüfen. Bei Bestandsänderungen alte und neue IDs und Altfragen-Zuordnungen vergleichen.

Nach Änderungen an Fragen oder Quizoptionen im Worktree `node tools/build-learn-pdf.mjs` ausführen. Der Befehl erzeugt `tools/media-upload/downloads/Analysis1-Fragen.pdf` (danach auf media.grazer.net unter `downloads/` ablegen) aus den registrierten Inhaltsdateien. Er verwendet Node.js und Chrome, Chromium oder Chrome Headless Shell. Bei abweichendem Installationspfad `LEARN_PDF_BROWSER` auf die ausführbare Datei setzen. Die heruntergeladene PDF auf aktualisierte Anzahl, lesbare Formeln und saubere Seitenumbrüche prüfen.

## 6. Übergabe an den nächsten Agenten

Führe in der Übergabe diese Informationen in der Reihenfolge auf.

1. **Umfang.** Kapitel, Abschnitte, neue oder geänderte IDs und Anzahl pro Fragenformat nennen.
2. **Belege.** Neue VO-Anker, geprüfte historische Fragen und offene Zuordnungen nennen.
3. **Entscheidungen.** Eine abweichende Notation, eine zulässige Alternativlösung oder eine bewusst separat gehaltene Übungsfrage kurz begründen.
4. **Nachweis.** Konkrete Prüfungen und Ergebnisse angeben, einschließlich des Browserwegs zur Vorschau. Offene Quellen- oder Darstellungsfragen so beschreiben, dass der nächste Agent sie direkt reproduzieren kann.

### Auftrag zum Kopieren

> Arbeite Kapitel oder Abschnitt [Nummer und Titel] aus der VO-Mitschrift [Pfad und Anker] auf. Prüfe zuerst die vorhandenen Fragen und Altfragen und erstelle eine kurze Abdeckungstabelle über alle beauftragten Abschnitte. Schreibe vollständige offene Abfragen für die zentralen Definitionen und Beweise und nutze Quiz für konkrete Fehlvorstellungen. Erfasse gestufte Hinweise, Lösungen, Prüfpunkte und Quellen. Hänge die Einträge in den vorhandenen Katalog ein, erhalte bestehende IDs und Lernstände und führe die vier Prüfrunden durch. Übergib die geänderten IDs, Quellen, Prüfnachweise und verbleibenden offenen Stellen.
