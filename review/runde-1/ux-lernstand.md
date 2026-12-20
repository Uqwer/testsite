# Benutzerfreundlichkeit und Bugs (Lernfortschritt speichern) · App docs/learn · Runde 1

Geprüft: docs/learn/index.html, learn.mjs, study-state.mjs, learn.css; alle 307 Einträge aus content/*.json im Browser
(Chromium headless, Playwright). Soll-Verhalten aus LEARN-WORKFLOW.md („Lernablauf und Rückmeldung“, „Wiederholung im
Pilot“, „Prüfliste für jede Umsetzung“, „Konkrete Abläufe für die Abnahme von Phase 2“).
Testlauf: `node tools/learn-e2e/learn-progress.test.mjs` (20 Tests, startet selbst einen Server auf Port 8001, falls
keiner läuft; `--only <Text>` für einzelne Tests). Stand jetzt: **alle 20 bestanden**. Vor den Korrekturen scheiterten
„Gleicher Tag …“ und „Beschädigter Lernstand …“ (sowie die verschärfte Prüfung des Speicherhinweises bei blockiertem Speicher).
Ergebnis: 2 Fehler (beide behoben), 2 Verbesserungen (1 behoben, 1 Inhalt), 4 Hinweise

## Befunde

### 1. [Fehler] study-state.mjs · recordAttempt · „Erneut versuchen“ am selben Tag macht einen Eintrag sofort „Sicher“ — BEHOBEN
**Befund:** Nach einer falschen Quizantwort zeigt die App die richtige Antwort. Mit „Erneut versuchen“ ließ sich sofort
die richtige Option wählen: Eintrag „Selbstständig“, fällig in 3 Tagen; ein zweites „Erneut versuchen“ ergab
`independentStreak: 2` → „Sicher“. Die Folgetagsprüfung nach dem Fehler verschwand. Gleiches bei Karten/Beweisen nach
„Lösung direkt ansehen“. Widerspricht LEARN-WORKFLOW.md: „Bei einer Verständnisfrage zählt die erste abgegebene Auswahl“
(Lernablauf Nr. 4) und „Ein Erfolg in der Zusatzrunde ist kurzfristige Korrektur … soll die fällige Prüfung am Folgetag
… beibehalten“ („Wiederholung im Pilot“).
**Nachstellen (alter Stand):** § 4.1 → „Ein δ für welche Punkte?“ falsch beantworten → „Erneut versuchen“ → richtig →
nochmals „Erneut versuchen“ → richtig. Badge „Sicher“, Fälligkeit 3 Tage später statt morgen.
**Korrektur (umgesetzt):** Am selben Kalendertag zählt der erste Versuch. Ein weiterer Versuch am selben Tag darf die
Einstufung nur verschlechtern (dann normale neue Fälligkeit), nie verbessern oder die Fälligkeit hinausschieben
(`recordAttempt` gibt dann den bisherigen Eintrag unverändert zurück). Die Ergebnisansicht sagt in diesem Fall
„Heute zählt dein erster Versuch. Die Einstufung bleibt „…“.“ (learn.mjs, `finish`/`renderResult`). Versuche an
späteren Tagen, auch vor Fälligkeit, setzen die Fälligkeit wie bisher neu; Abnahmeablauf 1 (Mo Hilfe → Di → Fr) bleibt
unverändert. Test: „Gleicher Tag: …“. *Für die Autoren:* Das ist eine fachdidaktische Festlegung; falls ein
späterer Versuch am selben Tag anders zählen soll, nur `recordAttempt` anpassen.

### 2. [Fehler] learn.mjs · restoreProgress · beschädigter Lernstand wurde nie wieder gespeichert — BEHOBEN
**Befund:** War `mgn-learn-v1` nicht lesbar (kaputtes JSON, `null`, `records` als Array, falsche Version), setzte
`restoreProgress` `storage = null`. Danach speicherte die Seite in keiner künftigen Sitzung mehr etwas, bis der Nutzer
den Browser-Speicher von Hand löschte; jeder Lerntag ging beim Schließen verloren. Soll laut „Technischer Rahmen“:
„Bei nicht lesbaren Daten mit einer leeren Sitzung starten.“
**Nachstellen (alter Stand):** DevTools → `localStorage.setItem('mgn-learn-v1','{kaputt')` → neu laden → Karte bewerten →
neu laden: Bewertung weg, Hinweis wieder da.
**Korrektur (umgesetzt):** Der unlesbare Rohwert wird unter `mgn-learn-v1-defekt` gesichert, `mgn-learn-v1` entfernt,
die Sitzung startet leer und speichert wieder. Hinweis: „Der gespeicherte Lernstand war nicht lesbar. Du beginnst mit
einem leeren Lernstand, neue Versuche werden wieder gespeichert.“ Er bleibt bis zum Neuladen sichtbar (vorher blendete
das erste erfolgreiche Speichern – schon beim Laden durch `lastArea` – jeden Hinweis sofort aus; jetzt nur noch den
Hinweis eines fehlgeschlagenen Speicherns). Scheitert auch das Sichern, gilt der bisherige Sitzungsmodus. Test:
„Beschädigter Lernstand …“ (prüft auch: einzelne ungültige Einträge werden verworfen, `hints: 99` auf vorhandene
Hinweise begrenzt, `lastByArea` auf die Transferprobe wird ignoriert).

### 3. [Verbesserung] learn.mjs · Speicherhinweis bei blockiertem Speicher — BEHOBEN
**Befund:** Bei blockiertem `localStorage` (SecurityError) stand „Der gespeicherte Lernstand konnte nicht geladen werden.
Neue Versuche sind in dieser Sitzung verfügbar.“ Das sagt nicht, dass nichts gespeichert wird. Soll: „anzeigen, dass sie
nach dem Verlassen nicht gespeichert bleibt“ (Technischer Rahmen; Abnahme Phase 2, Ablauf 3).
**Nachstellen:** Website-Daten für 127.0.0.1 im Browser blockieren → /learn/ öffnen.
**Korrektur (umgesetzt):** „Der Browser erlaubt hier keinen Speicher. Dein Fortschritt bleibt nur bis zum Verlassen der
Seite erhalten.“ Test: „Blockierter Speicher …“.

### 4. [Verbesserung] analysis-1-6-vo-b.json · vo-6-6-pi-kosinus-nullstelle · solution[2] — Inhalt, nicht geändert
**Befund:** Bei 320 px Breite scrollt die ganze Seite 30 px horizontal (einziger Eintrag von 307). Ursache ist die lange
Inline-Formel `\\((1,0),(0,1),(-1,0),(0,-1),(1,0)\\)`, die KaTeX nicht umbrechen kann. Bei 390 px tritt es nicht auf.
**Nachstellen:** Viewport 320 × 760 → Frage „Die Zahl π aus einer Kosinusnullstelle“ → „Weitere Hilfe“ → „Lösung direkt ansehen“.
**Korrektur:** In solution[2] ersetzen:
`ergeben sich nacheinander \\((1,0),(0,1),(-1,0),(0,-1),(1,0)\\).` →
`ergeben sich nacheinander \\((1,0)\\), \\((0,1)\\), \\((-1,0)\\), \\((0,-1)\\) und \\((1,0)\\).`

### 5. [Hinweis] analysis-1-4-1.json · delta-order-quiz · options[…].label / feedback — Inhalt, nicht geändert
**Befund:** „Ein eigenes \\(\\delta\\) für jedes x ist zulässig …“ und „… für alle x zugleich gelten.“ – das `x` steht als
Klartext, im Rest der Frage als Formel \\(x\\).
**Korrektur:** „für jedes \\(x\\)“ bzw. „für alle \\(x\\) zugleich gelten“.

### 6. [Hinweis] 14 Einträge ohne `source` — Inhalt
`exam-2021-01-27-5a`, `exam-2021-01-27-5b` und 12 Anki-Fragen ohne `voSection` (z. B. `anki-1635940997020`) haben keinen
Quellenanker; dort fehlt „Mitschrift öffnen“. Kein Absturz (die App prüft `item.source`). Falls ein passender Anker
existiert, ergänzen.

### 7. [Hinweis] learn.mjs · Wiederöffnen einer bearbeiteten Frage in neuer Sitzung
Nach Neuladen bzw. in einer neuen Sitzung beginnt eine bereits bewertete Frage direkt mit einem neuen Versuch; die
frühere Einstufung zeigt nur das Badge (z. B. „Im Aufbau“). Innerhalb der Sitzung erscheint „Diese Frage hast du schon
bearbeitet“. Das entspricht LEARN-WORKFLOW.md („in der laufenden Sitzung abrufbar“), kein Fehler. Durch Befund 1 kann ein
solcher neuer Versuch am selben Tag den Lernstand nicht mehr künstlich heben.

### 8. [Hinweis] Formeln am Handy
Bei 320 px sind in 21 Einträgen einzelne abgesetzte Formeln seitlich verschiebbar (gewollt: `tabindex`, Rolle `group`,
„Formel, horizontal verschiebbar“), die Seite selbst scrollt nicht (außer Befund 4). Kandidaten zum Umbrechen an
mathematischen Übergängen laut Technischem Rahmen, falls gewünscht: vo-6-5-additionstheoreme-beweisen,
vo-6-5-doppelwinkel-produkt-summe, vo-6-5-produkte-summen (je 2 Formeln).

## Geprüft ohne Befund

- **Lernstand (automatisiert, 20 Tests):** Einstufungen Selbstständig/Mit Hilfe/Wiederholen nach Neuladen; Fälligkeit
  +1/+3 Kalendertage über Monats-, Jahres-, Schaltjahrwechsel und Sommerzeitbeginn; fällig bleibt nach ausgelassenen
  Tagen; älteste Fälligkeit zuerst; Abnahmeablauf 1; Versuch vor Fälligkeit setzt neu; „Weiterlernen“/zuletzt geöffnete
  Frage pro Kapitel und Abschnitt sowie zuletzt gewählter Abschnitt nach Neuladen; Hinweise, Mitschrift-Link und
  „Lösung direkt ansehen“ zählen nach Neuladen weiter (auch im Quiz); Quiz-Auswahl und „Ich habe geraten“ bis zum
  Abschicken gespeichert, keine zweite Abgabe im selben Versuch; Zusatzrunde lässt Einträge unverändert, endet bei
  erneutem Fehler; zwei Tabs (Bewertungen und Entwürfe beider bleiben, Anzeige aktualisiert sich); blockierter und
  voller Speicher (ausstehende Änderung wird nachgeholt); Status Offen/Üben/Im Aufbau/Sicher; Lernformat gemerkt;
  Altfragen- und Wiederholungsrunde behalten Position und bewertete Antworten bei Neuladen und Zurück/Vor; alle 15
  Einträge aus analysis-1-4-1.json in § 4.1 (21 Fragen); Transferprobe neutral (Titel, kein Kapitel), nicht in
  Weiterlernen/„Noch einmal üben“/Wiederholen, Hilfe dort wird gemerkt; Hell/Dunkel gemerkt.
- **Formeln:** alle 307 Einträge mit allen Hinweisen und eingeblendeter Lösung (Quiz: Ergebnis + Begründung) geöffnet –
  keine `.katex-error`, kein unverarbeitetes `\\(`/`\\[` außerhalb von KaTeX, keine KaTeX-Konsolenmeldung (320 px hell,
  390 px dunkel).
- **Handy:** 320/390/1280 px, hell und dunkel: alle Kapitel- und Abschnittsübersichten, Altfragen, Wiederholen,
  Frage, Fragenübersicht, Menü, Transferprobe, Quizergebnis ohne horizontales Scrollen.
- **Tastatur:** Skip-Link fokussiert die Überschrift; Hinweis/Nächster Hinweis/Vergleichen/Einstufen per Enter mit
  sinnvollem Fokus; Quiz mit Pfeiltasten, Leertaste, Enter; Fragenübersicht per Enter, Nummernsuche + Enter, Escape
  gibt Fokus an den Auslöser zurück; Kapitelnavigation; Designschalter. Fokusrahmen überall sichtbar.
- **Konsole:** keine Fehler außer den im Test absichtlich blockierten Google-Fonts.
- **Links:** 443 Links des Lernbereichs (Menü, PDF, Mitschrift) erreichbar; alle `source`-Anker existieren im
  Skriptum. `/analysis-1/#suche` hat kein Element mit dieser ID, wird aber von assets/lernhilfe.js als Suche geöffnet.

## Geänderte Dateien

- docs/learn/study-state.mjs (`recordAttempt`: erster Versuch des Tages zählt)
- docs/learn/learn.mjs (`restoreProgress`, `saveProgress`, `finish`, `renderResult`; Import `study-state.mjs?v=lernstand-1`)
- docs/learn/index.html (Cache-Version `learn.mjs?v=lernstand-1`)
- tools/learn-e2e/learn-progress.test.mjs (neu)
