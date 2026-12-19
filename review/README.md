# Review des Lernbereichs (Branch `hamed1945-learn`)

Ablauf: Jede Runde prüfen spezialisierte Agenten die Lernfragen gegen das Skriptum
(`docs/analysis-1/index.html`, als Text in `review/skriptum/kapitel-N.md`).
Befunde stehen in `review/runde-N/`. Danach arbeiten Korrektur-Agenten die Befunde
pro Dateigruppe ein. Nach jeder Runde wird committet und gepusht.

Schweregrade:
- **Fehler**: mathematisch falsch, widerspricht dem Skriptum, irreführend, zentrale Aussage
  des Skriptums ohne Frage, Bug im Lernstand.
- **Verbesserung**: unklar, unvollständige Prüfpunkte, schwacher Hinweis, Sprache.
- **Hinweis**: Geschmack, optional.

Abbruchkriterium: zwei aufeinanderfolgende Runden ohne Befund der Stufe **Fehler**.

Werkzeuge: `node tools/check-learn-content.mjs` (Struktur, IDs, Anker, KaTeX),
`python3 tools/extract-skriptum.py docs/analysis-1/index.html review/skriptum`.
