# Benutzerfreundlichkeit und Bugs (Lernfortschritt speichern) · App docs/learn · Runde 2

Geprüft: docs/learn/index.html, learn.mjs, study-state.mjs, learn.css; alle 334 Einträge aus content/*.json im Browser
(Chromium headless, Playwright), 320 px hell, 390 px dunkel, 1280 px hell/dunkel, Tastatur.
Testlauf: `node tools/learn-e2e/learn-progress.test.mjs`. Vor den Änderungen 20/20 bestanden, jetzt **22/22 bestanden**.
Die zwei neuen Tests sind vor der Korrektur gescheitert und bestehen jetzt.
Ergebnis: 2 Fehler (beide behoben), 2 Verbesserungen (1 App, nicht behoben, Festlegung nötig; 1 Inhalt), 5 Hinweise

## Befunde

### 1. [Fehler] learn.mjs · renderResult · widersprüchliche Rückmeldung nach „Erneut versuchen“ am selben Tag — BEHOBEN
**Befund:** Bei einer Karte zuerst Hinweis → „Mit Hilfe“, dann am selben Tag „Erneut versuchen“ → „Selbstständig“. Die
Ergebnisansicht zeigte gleichzeitig „Ein weiterer selbstständiger Erfolg in Folge ergibt „Sicher“.“ und „Heute zählt dein
erster Versuch. Die Einstufung bleibt „Mit Hilfe“.“ Der erste Satz stimmt nicht: Die gespeicherte Einstufung ist
„Mit Hilfe“ mit `independentStreak: 0`, also wären zwei weitere Erfolge an späteren Tagen nötig. Ursache: Die Bedingung
prüfte die Bewertung des Versuchs (`result.rating`) statt zu beachten, dass der Versuch nach der Regel aus Runde 1 nicht
zählt (`result.kept`).
**Korrektur (umgesetzt):** In `renderResult` wird der Satz zu „Sicher“ nur gezeigt, wenn der Versuch gezählt hat
(`!result.kept`). Cache-Version `learn.mjs?v=lernstand-2` in index.html.
Test: „Gleicher Tag: nach „Mit Hilfe“ verspricht ein selbstständiger Wiederholversuch nicht „Sicher““.

### 2. [Fehler] learn.mjs · applyProgressChange/storeDraft · Hilfe aus einem zweiten Tab ging für denselben Versuch verloren — BEHOBEN
**Befund:** Dieselbe Frage war in Tab A und Tab B offen. In Tab B wurde „Hinweis anzeigen“ geklickt (Entwurf `hints: 1`
gespeichert). Danach „Mit Lösung vergleichen“ in Tab A: Tab A überschrieb den Entwurf mit seinem veralteten Stand
(`hints: 0`) und bot „Selbstständig“ an. Ebenso ging „Lösung direkt ansehen“ im anderen Tab verloren. Das widerspricht
LEARN-WORKFLOW.md („Ein aufgeklappter Hinweis bleibt für den laufenden Versuch berücksichtigt“; „Aktuelle Änderungen an
einzelnen Fragen werden … zusammengeführt, damit gleichzeitig geöffnete Tabs einander nicht überschreiben“).
**Korrektur (umgesetzt):** `mergeDraft` führt einen gespeicherten Entwurf mit dem neuen zusammen. Hinweise nehmen das
Maximum, Mitschrift wird mit ODER verknüpft, `reveal` bleibt gesetzt, und `direct` hat Vorrang. Auswahl und „geraten“
kommen aus dem handelnden Tab. `storeDraft` übernimmt den zusammengeführten Stand in den laufenden Versuch, sodass die
Einstufung dort die Hilfe berücksichtigt. Bis zur Bewertung kommt Hilfe also nur hinzu, wie bisher in einem einzelnen Tab.
Test: „Zwei Tabs mit derselben Frage: Hilfe aus dem anderen Tab bleibt für den Versuch berücksichtigt“.

### 3. [Verbesserung] study-state.mjs · recordAttempt · Mitternacht: „Sicher“ innerhalb weniger Minuten möglich — nicht behoben (Festlegung nötig)
**Befund:** Die Regel „am selben Kalendertag zählt der erste Versuch“ ist konsistent umgesetzt: in Quiz, Karte, Beweis
und Altfragenrunde („Erneut abfragen“). Die Wiederholungsrunde kann keinen Eintrag von heute enthalten, weil die
Fälligkeit mindestens morgen ist. Die Zusatzrunde speichert nichts. Über Mitternacht greift die Regel aber nicht.
Nachgestellt: 23:58 Karte „Selbstständig“, um 00:01 „Erneut versuchen“ → „Selbstständig“. Ergebnis
`independentStreak: 2` → „Sicher“, fällig in 3 Tagen. Ebenso: 23:58 Quiz falsch, 00:01 richtig → die Folgetagsprüfung
entfällt. Das entspricht dem Wortlaut („Kalendertag“), aber nicht dem Zweck („Ein späterer Abruf an einem neuen Lerntag
zeigt, ob die Begründung verfügbar bleibt“). Wer spät abends lernt, trifft das leicht.
**Korrektur (Vorschlag, didaktische Entscheidung der Autoren):** In `recordAttempt` einen Versuch auch dann als
„selben Tag“ werten, wenn er weniger als z. B. 6 Stunden nach dem vorigen liegt. Dann dürfte er die Einstufung nur
senken:
`const sameDay = dateKey(new Date(previous.completedAt)) === dateKey(now) || now.getTime() - previous.completedAt < 6 * 3600e3;`
Die Fälligkeit bleibt kalendertäglich. Eine Verschiebung des Tageswechsels auf 4 Uhr (wie in Anki) wäre ebenfalls
möglich. Sie müsste aber auch bei der Fälligkeit gelten, sonst gibt es fällige Fragen, deren Bewertung nichts ändert.

### 4. [Verbesserung] Inhalt · vo-6-6-pi-kosinus-nullstelle · solution[2] — noch offen (Runde 1, Befund 4)
Bei 320 px scrollt die Seite nach dem Einblenden der Lösung weiterhin 30 px horizontal. Das ist der einzige Eintrag von
334. Korrektur wie in Runde 1: `\\((1,0)\\), \\((0,1)\\), \\((-1,0)\\), \\((0,-1)\\) und \\((1,0)\\)`.

### 5. [Hinweis] Inhalt · delta-order-quiz · options[…].feedback — noch offen (Runde 1, Befund 5)
„Die Fehlergrenze muss darin für alle x zugleich gelten.“: `x` steht weiterhin als Klartext (siehe Screenshot
320-light-quizergebnis.png).

### 6. [Hinweis] Typwechsel und verschobene IDs — kein Befund
Zwischen ae85cdd und jetzt: `anki-1635942170847` und `vo-6-5-doppelwinkel-produkt-summe` wurden von card zu proof,
5 IDs haben den Abschnitt gewechselt (z. B. `exam-2021-01-27-3c` 2.5 → 2.7), 27 IDs sind neu. Keine ID wurde entfernt,
kein Quiz hat `correct` oder die Anzahl der Optionen geändert. Geprüft mit gesetztem Lernstand aus der Kartenzeit
(Eintrag, Entwurf `reveal: compare`, `hints: 5`, Format „Karteikarten“): Der Eintrag ist fällig, erscheint in der
Wiederholung als Beweis mit „Im Aufbau“, der Entwurf wird fortgesetzt, die Hinweise sind begrenzt, kein Fehler. Ein
`lastByArea` auf eine verschobene ID wird verworfen. Neue IDs erscheinen als „Offen“, und „Weiterlernen“ führt zu ihnen.

### 7. [Hinweis] Privates Fenster und gelöschter Speicher
Im privaten Fenster funktioniert `localStorage`. Der Lernstand verschwindet beim Schließen ohne Hinweis. Die Seite kann
das nicht zuverlässig erkennen. Falls gewünscht, ein fester Satz in der Einleitung („Der Lernstand wird nur in diesem
Browser gespeichert.“). Wird der Speicher bei offener Seite gelöscht, übernimmt das nächste Speichern den leeren Stand
plus die neue Änderung. Das ist folgerichtig, ein zweiter Tab zeigt aber bis zu seinem nächsten Speichern noch die alten
Abzeichen (`localStorage.clear()` löst ein `storage`-Ereignis mit `key: null` aus, das ignoriert wird).

### 8. [Hinweis] Fälligkeitszähler über Mitternacht
Bleibt die Seite über Mitternacht offen und im Vordergrund, aktualisieren sich Zähler und Text unter „Wiederholen“ erst
bei Navigation, Fokus- oder Sichtbarkeitswechsel. Das ist unkritisch.

### 9. [Hinweis] Defekt-Sicherung und künftige Versionen
`restoreProgress` überschreibt eine frühere Sicherung unter `mgn-learn-v1-defekt`. Außerdem behandelt es jeden Stand mit
`version !== 1` als defekt. Kommt später ein Format `version: 2`, würde eine alte, zwischengespeicherte Seite diesen
Stand wegsichern und leer neu anfangen. Bei einer Formatänderung sollte eine unbekannte höhere Version nur gelesen
werden und nicht entfernt.

## Geprüft ohne Befund

- **Alle 334 Fragen** (332 über `#lernen/<Abschnitt>/<id>`, die 2 ohne Abschnitt über die Altfragenrunde) bei 320 px
  hell und 390 px dunkel geöffnet. Alle Hinweise eingeblendet, Lösung über „Mit Lösung vergleichen“ und Einstufung,
  Quiz mit falscher Antwort und aufgeklappter Begründung. Keine `.katex-error`, kein roher LaTeX-Text, keine
  Konsolenfehler oder -warnungen. Horizontales Scrollen nur bei Befund 4. Seitlich verschiebbare abgesetzte Formeln
  (gewollt, fokussierbar) bei 320 px in 36 Einträgen. `node tools/check-learn-content.mjs`: keine Fehler.
- **Übersichten:** alle Kapitel und Abschnitte, Altfragen und Wiederholen bei 320/390/1280 px hell und dunkel ohne
  horizontales Scrollen und ohne Konsolenfehler.
- **Tastatur:** Tab zu „Lernen starten“, Enter fokussiert die Fragenüberschrift. Fragenübersicht per Enter öffnet mit
  Fokus im Suchfeld, „3“ + Enter springt zu Frage 3, die Suche „gleichmassig“ findet „Gleichmäßig…“, Escape gibt den
  Fokus an den Auslöser zurück. Hinweis, Vergleich und Einstufung per Enter mit sinnvollem Fokus (Ergebnisüberschrift).
- **Regel aus Runde 1:** Quiz, Karte, Beweis, Altfragenrunde, Wiederholungsrunde, Zusatzrunde und Senken am selben Tag
  verhalten sich wie dokumentiert. Ausnahmen: Mitternacht (Befund 3) und die Anzeige (Befund 1, behoben).
- **Sehr alter Lernstand:** Einträge ohne `independentStreak` gelten als Streak 1. Weit zurückliegende Fälligkeiten
  bleiben fällig. Einträge zu nicht mehr vorhandenen IDs bleiben gespeichert, werden aber nicht gezählt.

Screenshots: /tmp/claude-0/s/602940207673/scratchpad/learn/screens2/ (320-light, 390-dark, 1280-light, 1280-dark:
Kapitel 4, Fragenübersicht, Quizergebnis).

## Geänderte Dateien

- docs/learn/learn.mjs (`mergeDraft`, `applyProgressChange`, `storeDraft`, `renderResult`)
- docs/learn/index.html (Cache-Version `learn.mjs?v=lernstand-2`)
- tools/learn-e2e/learn-progress.test.mjs (2 neue Tests, jetzt 22)
