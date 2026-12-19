# Auftrag für Review-Agenten

Du prüfst den Lernbereich Analysis 1 im Repository `/home/user/testsite`
(Branch `claude/tender-babbage-89fx6q`, basiert auf `hamed1945-learn`).
Ziel: Die Lernfragen sollen **alles abdecken, was im Skriptum vorkommt**, mathematisch
korrekt sein und **reif für die Veröffentlichung** werden.

## Quellen

- **Skriptum (maßgeblich):** `docs/analysis-1/index.html`. Als lesbarer Text mit Ankern
  in `review/skriptum/kapitel-1.md` … `kapitel-6.md`. Formeln stehen dort als `$…$`.
  Anker erscheinen als `[#anker]`.
- **Kapitel- und Abschnittsliste:** `docs/learn/content/vo-kapitel.json`.
- **Lernfragen:** `docs/learn/content/*.json`. Entweder ein Array von Einträgen oder ein
  Objekt mit `items` (dann gilt `voSection` des Objekts für die Einträge).
- **Arbeitspläne der Autoren:** `LEARN-WORKFLOW.md`, `FRAGEN-WORKFLOW.md`,
  `VO-DETAILABDECKUNG.md`, `QUALITAETSPRUEFUNG.md` (Kontext, nicht maßgeblich).
- **Prüfskript:** `node tools/check-learn-content.mjs` prüft JSON, IDs, Pflichtfelder,
  Quellenanker und ob alle Formeln mit KaTeX rendern.

## Aufbau eines Eintrags

`id` (stabil, **niemals ändern**: der Lernstand im Browser hängt daran), `type`
(`card` = Karteikarte, `quiz` = Auswahl, `proof` = Beweis/offene Aufgabe), `title`,
`question`, `hints` (Liste, schrittweise), `solution` (Liste von Absätzen), `checks`
(Prüfpunkte zur Selbsteinstufung), `source` (Anker im Skriptum), `sourceLabel`,
`voSection` (z. B. `"4.2"`), bei Quiz `options` und `correct` (Index ab 0),
bei Altfragen `bank`, `origin`, `points`. Formeln als LaTeX zwischen `\\(` `\\)` bzw.
`\\[` `\\]`; im JSON braucht jeder LaTeX-Backslash zwei Backslashes.

## Schweregrade

- **Fehler**: mathematisch falsch oder unpräzise in einer Weise, die zu falschem Lernen
  führt; widerspricht Definition, Voraussetzung oder Notation des Skriptums; Lösung
  beantwortet die Frage nicht; falscher Quellenanker oder falscher Abschnitt; zentrale
  Aussage des Skriptums (Definition, Satz, Lemma, Korollar, Beweis, wichtiges Beispiel
  oder Bemerkung mit eigenem Inhalt) ohne passende Frage; Bug im Lernstand.
- **Verbesserung**: unklare Formulierung, Hinweis verrät zu viel oder hilft nicht,
  Prüfpunkte passen nicht zur Lösung, Tippfehler, Formel schlecht lesbar.
- **Hinweis**: optional, Geschmack.

## Ausgabe

Schreibe deine Befunde nach der Datei, die dir im Auftrag genannt wird, in diesem Format:

```markdown
# <Spezialisierung> · <Gruppe> · Runde <N>

Geprüft: <Dateien, Anzahl Einträge, Skriptum-Abschnitte>
Ergebnis: <k> Fehler, <m> Verbesserungen, <h> Hinweise

## Befunde

### <Nr>. [Fehler|Verbesserung|Hinweis] <datei.json> · <id> · <Feld>
**Befund:** … (mit Zitat aus Frage/Lösung und aus dem Skriptum samt Anker)
**Korrektur:** konkreter neuer Text oder konkrete Änderung (fertig zum Einsetzen,
LaTeX mit doppelten Backslashes wie im JSON)
```

Für eine **fehlende Frage** gib einen vollständigen neuen Eintrag als JSON-Block an,
mit neuer eindeutiger `id` im Stil `vo-<abschnitt>-<thema>` (z. B. `vo-2-3-quotientenkriterium`),
allen Pflichtfeldern, mindestens einem Hinweis, Lösung, Prüfpunkten und Quellenanker,
sowie die Zieldatei.

Gibt es keinen Befund einer Stufe, schreibe das ausdrücklich. Erfinde keine Befunde:
Ein Eintrag, der stimmt, bleibt unerwähnt. Prüfe jede Behauptung gegen das Skriptum,
bevor du sie als Fehler meldest. Was das Skriptum anders formuliert, aber gleichwertig
ist, ist kein Fehler.

## Regeln

- Als **Reviewer** änderst du keine Datei außer deiner Befunddatei.
- Kein `git commit`, kein `git push`, kein Branchwechsel. Der Hauptagent sichert.
- Schreibe die Befunddatei früh an und ergänze sie fortlaufend, damit bei einem Abbruch
  nichts verloren geht.
- Antworte am Ende in höchstens 5 Zeilen: Datei der Befunde und Anzahl je Stufe.
