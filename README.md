# math.grazer.net

Quellcode der Website [math.grazer.net](https://math.grazer.net) (GitHub Pages aus dem Ordner `docs/`).

## Aufbau

| Pfad | Inhalt |
|---|---|
| `docs/index.html` | Startseite |
| `docs/analysis-1/` | Skriptum Analysis 1 (aus der LaTeX-Quelle erzeugt) |
| `docs/dandelin/` | Modell: Dandelin'sche Kugeln in 3D |
| `docs/videos/` | Videos und Playlists |
| `docs/downloads/` | PDF und LaTeX-Quellen zum Herunterladen |
| `docs/assets/` | gemeinsame Bausteine (Menü oben rechts) |

## Menü oben rechts (Einheiten · Modelle · Videos)

Das Menü ist auf allen Seiten gleich und kommt aus **einer** Datei:
`docs/assets/sitenav.js` (Einträge und Logik) mit `docs/assets/sitenav.css` (Aussehen, hell und dunkel).

**Neuer Eintrag** (z. B. ein neues Video oder Modell): nur in `docs/assets/sitenav.js` im Block `NAV` ergänzen,
dann erscheint er auf jeder Seite.

**Neue Seite mit Menü:**

```html
<link rel="stylesheet" href="/assets/sitenav.css">                 <!-- im <head> -->

<div class="navr">                                                  <!-- oben rechts -->
  <div class="sitenav" data-sitenav data-active="videos" data-default="dark"></div>
  <!-- Design-Schalter (button.theme-btn) direkt danach -->
</div>

<script src="/assets/sitenav.js" defer></script>                    <!-- vor </body> -->
```

- `data-active`: aktuelle Rubrik (`einheiten`, `modelle` oder `videos`), wird unterstrichen.
- `data-default`: Design der Seite ohne gespeicherte Wahl (`dark` oder `light`).
- Bei wenig Platz klappen die drei Menüs automatisch zu „☰ Menü“ zusammen.

## Hell/Dunkel

Alle Seiten nutzen denselben Schalter (`button.theme-btn`) und speichern die Wahl unter `localStorage['mgn-theme']`,
gesetzt im `<head>`, bevor die Seite gezeichnet wird.

## Hinweis zu den Video-Seiten

Die Seiten unter `docs/videos/analysis-1/` enthalten einen kleinen Block `<style data-site-fix>`:
auf schmalen Handys rutschen lange Formeln nicht mehr über den Rand, und im hellen Design sind das feste
Orange in Formeln und das Rot dunkler gesetzt (Kontrast mindestens 4,5 : 1).
Wer diese Seiten neu erzeugt, übernimmt bitte diesen Block und das Menü-Snippet von oben.
