# Auftrag für Korrektur-Agenten

Lies zuerst `review/AGENT-BRIEF.md` (Kontext, Aufbau eines Eintrags, Schweregrade).
Du arbeitest die Befunde einer Review-Runde für **eine Dateigruppe** ein.

## Regeln

- Du änderst **nur die Inhaltsdateien deiner Gruppe** (im Auftrag genannt) und deine
  Protokolldatei. Andere Dateien, auch `vo-kapitel.json`, App-Code und Altfragen-Dateien
  einer anderen Gruppe, fasst du nicht an. Betrifft ein Befund eine fremde Datei,
  vermerke ihn im Protokoll unter „Nicht meine Datei".
- **IDs bleiben unverändert.** Kein Eintrag wird gelöscht. Neue Einträge bekommen die
  vorgeschlagene neue ID (vorher prüfen, dass sie in keiner Datei existiert).
- Prüfe **jeden Befund selbst gegen das Skriptum** (`review/skriptum/kapitel-N.md`,
  Original `docs/analysis-1/index.html`), bevor du ihn übernimmst. Reviewer können
  sich irren. Übernimm alle zutreffenden Befunde der Stufen **Fehler** und
  **Verbesserung**, **Hinweise** nach eigenem Urteil. Lehnst du etwas ab, begründe es.
- Überschneiden sich Befunde mehrerer Reviewer (gleicher Eintrag, gleiches Feld),
  führe sie sinnvoll zusammen, statt eine Änderung mit der anderen zu überschreiben.
  Keine doppelten neuen Fragen zum selben Inhalt.
- Neue Einträge in der genannten Zieldatei an der fachlich passenden Stelle einfügen
  (Reihenfolge nach Abschnitt). Format, Einrückung (2 Leerzeichen) und Stil der Datei
  beibehalten, UTF-8, kein ASCII-Escaping von Umlauten.
- JSON-Dateien mit einem Skript bearbeiten (z. B. Python `json.load`/`json.dump(...,
  ensure_ascii=False, indent=2)` plus abschließender Zeilenumbruch) oder mit präzisen
  Edits. Danach muss `node tools/check-learn-content.mjs` **ohne Fehler** laufen.
- Eigener Scratch-Ordner: `/tmp/claude-0/s/602940207673/scratchpad/<deine-gruppe>/`.
  Keine gemeinsam genutzten Hilfsdateien.
- Kein `git commit`, kein `git push`, kein Branchwechsel.

## Protokoll

Schreibe `review/runde-<N>/korrektur-<gruppe>.md`, früh anlegen und fortlaufend
ergänzen:

```markdown
# Korrektur · <Gruppe> · Runde <N>

| Befund (Datei#Nr) | Eintrag | Entscheidung | Kurzbegründung |
|---|---|---|---|
| mathe-kap2#1 | vo-2-6-… | übernommen | … |
| didaktik-1a#7 | vo-2-3-… | abgelehnt | Skriptum formuliert … |

Neue Einträge: <IDs>
Nicht meine Datei: <Befunde mit Zieldatei>
Prüfskript: <Ausgabe der letzten Zeile>
```

Antworte am Ende in höchstens 5 Zeilen: Zahl übernommener, abgelehnter und neuer
Einträge, Ergebnis des Prüfskripts.
