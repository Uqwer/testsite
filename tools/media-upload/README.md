# Dateien für media.grazer.net

Diese Dateien gehören in das öffentliche Verzeichnis des Medienservers
(`/mnt/grazer-media/public/` auf kampfmaschine), nicht auf GitHub Pages.

| Datei hier | Ziel auf dem Medienserver | Zweck |
|---|---|---|
| `assets/sitenav.js` | `assets/sitenav.js` | Menüeintrag „Lernen“ unter Analysis 1 |
| `downloads/Analysis1-Fragen.pdf` | `downloads/Analysis1-Fragen.pdf` | „Alle Fragen als PDF“ im Lernbereich |

Auf kampfmaschine (vorher die alte sitenav.js sichern):

```bash
cd /mnt/grazer-media/public && cp assets/sitenav.js assets/sitenav.js.bak
```

```bash
B=https://raw.githubusercontent.com/Uqwer/testsite/main/tools/media-upload; curl -fsSL $B/assets/sitenav.js -o assets/sitenav.js && curl -fsSL $B/downloads/Analysis1-Fragen.pdf -o downloads/Analysis1-Fragen.pdf
```

Das PDF neu erzeugen: `node tools/build-learn-pdf.mjs`.
