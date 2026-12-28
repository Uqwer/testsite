# math.grazer.net

Quellcode der Website [math.grazer.net](https://math.grazer.net) (GitHub Pages aus dem Hauptordner des Branches `main`).

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite |
| `analysis-1/` | Skriptum Analysis 1 (aus der LaTeX-Quelle erzeugt) |
| `learn/` | Lernbereich Analysis 1 (Fragen, Lektion § 3.5, Themenprüfung, Wiederholung) |
| `dandelin/` | Modell: Dandelin'sche Kugeln in 3D |
| `videos/` | Videos und Playlists |
| `CNAME`, `.nojekyll` | Domain und Veröffentlichung auf GitHub Pages |
| `robots.txt`, `sitemap.xml` | Hinweise für Suchmaschinen |

## Dateien auf media.grazer.net

Alle öffentlichen Dateien außer den HTML-Seiten und den oben genannten Steuerdateien liegen auf dem Medienserver. Im öffentlichen Verzeichnis des Servers ist jeder lesbare Inhalt unter seiner URL abrufbar. Private Dateien und Sicherungen gehören außerhalb dieses Verzeichnisses abgelegt.

| Pfad auf dem Medienserver | Inhalt |
|---|---|
| `downloads/` | PDF und LaTeX-Quellen als ZIP |
| `assets/` | JavaScript und CSS für Navigation und Lernhilfen |
| `analysis-1/fig/` | Abbildungen des Skriptums |
| `videos/analysis-1/ue-08/` | MP4, Poster und Vorschaubild |
| `og/` | Vorschaubilder für geteilte Links |

Zuerst die Dateien hochladen und über HTTPS prüfen. Dann die HTML-Seite mit absoluten URLs wie `https://media.grazer.net/videos/analysis-1/ue-08/ue08-aufgaben-1-5.mp4` aktualisieren. Für Downloadlinks `?download=1` anhängen. Die Medien separat sichern. Beim Neuerzeugen einer Seite auch Bildpfade und Metadaten prüfen.

## Menü oben rechts (Einheiten · Lernen · Modelle · Videos)

Alle Seiten laden die Einträge und Logik aus `tools/media-upload/assets/sitenav.js`. Das Stylesheet `assets/sitenav.css` mit hellem und dunklem Design kommt von media.grazer.net.

**Neuer Eintrag** (z. B. ein neues Video oder Modell): im Block `NAV` dieser JavaScript-Datei ergänzen. Der Eintrag ist nach dem GitHub-Pages-Deployment verfügbar.

**Neue Seite mit Menü:**

```html
<link rel="stylesheet" href="https://media.grazer.net/assets/sitenav.css">                 <!-- im <head> -->

<div class="navr">                                                  <!-- oben rechts -->
  <div class="sitenav" data-sitenav data-active="videos" data-default="dark"></div>
  <!-- Design-Schalter (button.theme-btn) direkt danach -->
</div>

<script src="/tools/media-upload/assets/sitenav.js" defer></script>                    <!-- vor </body> -->
```

- `data-active`: aktuelle Rubrik (`einheiten`, `lernen`, `modelle` oder `videos`), wird unterstrichen.
- `data-default`: Design der Seite ohne gespeicherte Wahl (`dark` oder `light`).
- Bei wenig Platz klappen die Menüs automatisch zu „☰ Menü“ zusammen.

## Hell/Dunkel

Alle Seiten nutzen denselben Schalter (`button.theme-btn`) und speichern die Wahl unter `localStorage['mgn-theme']`,
gesetzt im `<head>`, bevor die Seite gezeichnet wird.

## Hinweis zu den Video-Seiten

Die Seiten unter `videos/analysis-1/` enthalten einen kleinen Block `<style data-site-fix>`:
auf schmalen Handys rutschen lange Formeln nicht mehr über den Rand, und im hellen Design sind das feste
Orange in Formeln und das Rot dunkler gesetzt (Kontrast mindestens 4,5 : 1).
Wer diese Seiten neu erzeugt, übernimmt bitte diesen Block und das Menü-Snippet von oben.
