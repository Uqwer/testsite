# Review des Lernbereichs Analysis 1 — Ergebnis

Zwei Review-Runden mit spezialisierten headless Agenten haben alle Lernfragen gegen das Skriptum
(`analysis-1/index.html`) geprüft. Die Einzelbefunde und alle Entscheidungen
(übernommen / abgelehnt mit Begründung) stehen in `review/runde-1/` und `review/runde-2/`.

| | Runde 1 | Runde 2 |
|---|---|---|
| Agenten | 14 Prüfer + 6 Korrektur | 9 Prüfer + 6 Korrektur |
| Spezialisierungen | Abdeckung (5), Mathematik (5), Altfragen, Didaktik (2), Bedienung/Lernstand | Fachprüfung (6), Didaktik (2), Bedienung/Lernstand |
| Befunde der Stufe „Fehler“ (Inhalt) | ca. 25 | 0 |
| Fehler im Lernstand (App) | 2, behoben | 2, behoben |
| Fragen | 307 → 334 | 334 → 336 |

## Was sich geändert hat

- **Abdeckung:** 29 neue Fragen, vor allem zu Lernbeispielen des Skriptums, die bisher keine Frage hatten
  (z. B. √(3+4i), Cardano-Beispiel, Partialbrüche, Mengenbeispiele, limsup/liminf an einer Folge,
  Leibniz-Beispiele, ℓ-te Wurzel, z³ = −8, z⁵ = 2 − i, Kettenbruch von π, cos(2π/5), Kettenlinie).
  Jede Definition, jeder Satz, jedes Lemma und jeder Beweis des Skriptums wird abgefragt.
- **Korrektheit:** Beweislücken geschlossen (z. B. Eindeutigkeit der Exponentialfunktion), unbeantwortete
  Teilfragen beantwortet, falsche Begriffe („normiert“, „Grenzwert im Unendlichen“) korrigiert,
  16 kaputte Quellenanker und 5 falsche Abschnittszuordnungen bei Altfragen berichtigt,
  rund 40 Quellenanker auf das genaue Element gesetzt.
- **Didaktik:** schrittweise Hinweise für lange Beweise, Prüfpunkte für 26 Anki-Beweisaufgaben,
  Fragen nennen Inhalte statt bloßer Satznummern, Quiz-Lösungen an wechselnden Positionen,
  Formeln für 320 px breite Handys umbrochen.
- **Lernstand (App):** Mehrfaches „Erneut versuchen“ am selben Tag ergab sofort „Sicher“;
  beschädigte Browserdaten blockierten das Speichern dauerhaft; widersprüchliche Rückmeldung am selben
  Tag; Hilfe aus einem zweiten Tab ging verloren. Alle vier behoben, abgesichert durch
  `tools/learn-e2e/learn-progress.test.mjs` (22 Tests).

## Offene Punkte für die Autoren

1. **Erster Versuch pro Kalendertag zählt** (neue Regel gegen „Sicher“ in Sekunden). Über Mitternacht
   greift sie nicht (23:58 und 00:01 zählen beide). Vorschlag in `review/runde-2/ux-lernstand.md`.
2. **Grenze Analysis 1a/1b:** Das Skriptum beendet 1a nach § 3.10, die App zählt ganz Kapitel 3 zu 1a.
3. Fragen ohne Skriptum-Grundlage (Differentialrechnung, Verdichtung, summierbare Familien) sind
   als solche gekennzeichnet und bleiben über „Altfragen“ erreichbar.

## Für media.grazer.net

`tools/media-upload/` enthält die neue `sitenav.js` (Menüpunkt „Lernen“) und das Fragen-PDF
(336 Fragen, 34 Seiten). Anleitung: `tools/media-upload/README.md`.
