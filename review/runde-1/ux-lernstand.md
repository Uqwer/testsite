# Benutzerfreundlichkeit und Bugs (Lernfortschritt speichern) · App docs/learn · Runde 1

Geprüft: docs/learn/index.html, learn.mjs, study-state.mjs, learn.css; Lernstand-Abläufe laut LEARN-WORKFLOW.md
(„Lernablauf und Rückmeldung“, „Wiederholung im Pilot“, „Prüfliste“, „Abnahme von Phase 2“) headless in Chromium.
Testlauf: `node tools/learn-e2e/learn-progress.test.mjs` (startet selbst einen Server auf Port 8001, falls keiner läuft).
Ergebnis: (wird fortlaufend ergänzt)

## Befunde

### 1. [Fehler] learn.mjs / study-state.mjs · recordAttempt · „Erneut versuchen“ am selben Tag
**Befund:** Nach einer falschen Quizantwort zeigt die App die richtige Antwort. Mit „Erneut versuchen“ kann man
sofort die richtige Option anklicken: Der Eintrag wird „Selbstständig“, fällig in 3 Tagen; ein zweites
„Erneut versuchen“ ergibt `independentStreak: 2` → „Sicher“. So wird ein Eintrag binnen Sekunden „Sicher“ und
die Folgetagsprüfung nach dem Fehler verschwindet. Gleiches gilt für Karten/Beweise nach „Lösung direkt ansehen“.
Widerspricht „Bei einer Verständnisfrage zählt die erste abgegebene Auswahl“ und „Ein Erfolg in der Zusatzrunde ist
kurzfristige Korrektur … soll die fällige Prüfung am Folgetag … beibehalten“ (LEARN-WORKFLOW.md, Lernablauf Nr. 4 und
„Wiederholung im Pilot“).
**Nachstellen:** § 4.1 → „Ein δ für welche Punkte?“ falsch beantworten → „Erneut versuchen“ → richtig → nochmals
„Erneut versuchen“ → richtig. Badge zeigt „Sicher“, Fälligkeit 3 Tage später.
**Korrektur:** siehe „Behoben“ unten. Test: „Gleicher Tag: …“ (scheiterte vorher).

### 2. [Fehler] learn.mjs · restoreProgress · beschädigter Lernstand wird nie wieder gespeichert
**Befund:** Ist `mgn-learn-v1` nicht lesbar (kaputtes JSON, `null`, `records` als Array …), setzt
`restoreProgress` `storage = null`. Ab dann speichert die Seite in **keiner** künftigen Sitzung mehr etwas, bis der
Nutzer den Browser-Speicher von Hand löscht. Jeder Lerntag geht beim Schließen verloren, der Hinweis sagt nur
„Neue Versuche sind in dieser Sitzung verfügbar“. Soll: „Bei nicht lesbaren Daten mit einer leeren Sitzung starten“.
**Nachstellen:** DevTools → `localStorage.setItem('mgn-learn-v1','{kaputt')` → neu laden → Karte bewerten → neu laden:
Bewertung weg, Hinweis wieder da.
**Korrektur:** siehe „Behoben“. Test: „Beschädigter Lernstand …“ (scheiterte vorher).
