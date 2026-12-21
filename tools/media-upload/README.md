# Dateien für media.grazer.net

Die Website bindet das gemeinsame Menü und die Downloads zur Linearen Algebra
direkt aus diesem Ordner auf GitHub Pages ein. Die folgenden Pfade auf dem
Medienserver (`/mnt/grazer-media/public/` auf kampfmaschine) dienen auch bestehenden Direktlinks.

| Datei hier | Ziel auf dem Medienserver | Zweck |
|---|---|---|
| `assets/sitenav.js` | `assets/sitenav.js` | Gemeinsames Lernmenü für Analysis 1 und Lineare Algebra 1 |
| `downloads/Analysis1-Fragen.pdf` | `downloads/Analysis1-Fragen.pdf` | „Alle Fragen als PDF“ im Lernbereich |
| `downloads/LineareAlgebra1-Skriptum.pdf` | `downloads/LineareAlgebra1-Skriptum.pdf` | PDF Lineare Algebra 1 |
| `downloads/LineareAlgebra1-LaTeX.zip` | `downloads/LineareAlgebra1-LaTeX.zip` | LaTeX-Quellen Lineare Algebra 1 |

Auf kampfmaschine (vorher die alte sitenav.js sichern):

```bash
cd /mnt/grazer-media/public && cp assets/sitenav.js assets/sitenav.js.bak
```

```bash
B=https://raw.githubusercontent.com/Uqwer/testsite/main/tools/media-upload; curl -fsSL $B/assets/sitenav.js -o assets/sitenav.js && curl -fsSL $B/downloads/Analysis1-Fragen.pdf -o downloads/Analysis1-Fragen.pdf && curl -fsSL $B/downloads/LineareAlgebra1-Skriptum.pdf -o downloads/LineareAlgebra1-Skriptum.pdf && curl -fsSL $B/downloads/LineareAlgebra1-LaTeX.zip -o downloads/LineareAlgebra1-LaTeX.zip
```

Das PDF neu erzeugen: `node tools/build-learn-pdf.mjs`.

Die Webseite `lineare-algebra-1/index.html` erzeugt `python3 tools/linalg/build.py <Ordner mit main.tex>` aus den LaTeX-Quellen.
