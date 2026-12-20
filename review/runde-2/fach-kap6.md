# Fachprüfung · Kapitel 6 · Runde 2

Geprüft: analysis-1-6-vo-a.json (15), analysis-1-6-vo-b.json (19), analysis-1-6-vo-c.json (17), analysis-1-6-vo-d.json (26), zusammen 77 Einträge; Skriptum `review/skriptum/kapitel-6.md`, Abschnitte 6.1 bis 6.24 vollständig (dazu Beweis von Satz 3.10 in kapitel-4.md für vo-6-10-wurzel-fundamentalsatz). Alle Felder (question, hints, solution, checks, options/correct, source, sourceLabel, voSection) gelesen. Prüfskript: keine Fehler (334 Einträge).
Ergebnis: 0 Fehler, 1 Verbesserung, 3 Hinweise

Nachgerechnet (alle stimmen):
- vo-6-10-wurzeln-minus-acht: \(z_0=1+i\sqrt3\), \(z_1=-2\), \(z_2=1-i\sqrt3\); Probe \((1+i\sqrt3)^2=-2+2i\sqrt3\), \((-2+2i\sqrt3)(1+i\sqrt3)=-8\).
- vo-6-22-fuenfte-wurzeln-beispiel: \(\psi=-\arccos(2/\sqrt5)=-0{,}46365=\operatorname{Arg}(2-i)\), \(\sqrt[10]5=1{,}17462\), Winkel \(-0{,}0927;1{,}1639;2{,}4205;3{,}6772;4{,}9338\), alle fünf Zahlenwerte auf 4 Stellen richtig, \(z_k^5=2-i\) numerisch bestätigt.
- vo-6-22-cos-zwei-pi-fuenftel: \(4c^2+2c-1=0\), \(c=(\sqrt5-1)/4=0{,}30902=\cos(2\pi/5)\).
- vo-6-16-pi-naeherungsbrueche: Nachkommaanteile von \(k\pi\), \(k=0..8\): nur \(k=1\) (0,1416) und \(k=8\) (0,1327) teilen ein Intervall \([1/8,2/8)\); \(|7\pi-22|=0{,}00885\), \(|\pi-22/7|=0{,}00126<1/56\); Kettenbruch \(7{,}0625;15{,}9966;1{,}00342;292{,}635\); \(3+1/(7+1/(15+1))=355/113\); Fehler \(1{,}26\cdot10^{-3}\), \(8{,}32\cdot10^{-5}<8{,}90\cdot10^{-5}\), \(2{,}67\cdot10^{-7}\).
- vo-6-8-arctan-summe-korrektur: \(2\arctan2=2{,}2143=\arctan(-4/3)+\pi\); Begründung über \(x+y\in(\pi/2,\pi)\) und Periode \(\pi\) korrekt.
- vo-6-17-area-und-arcus: deckt sich mit 6.17 „Verbindung zum Arcus tangens/cosinus“; Hauptargument \(t\in[0,\pi)\subset(-\pi,\pi)\) korrekt, Ausschluss \(y=-1\) korrekt.
- vo-6-23-konstruierbar-beispiele (Quiz): genau Option 2 (51-Eck, \(3\cdot17\)) richtig, `correct: 2` stimmt; 7, 9, 25 korrekt verneint.
- vo-6-24-kettenlinie: entspricht 6.24; Aussage „cosh liegt für \(x\ne0\) echt über \(1+x^2/2\)“ korrekt.
- Geänderte Einträge aus Runde 1 (u. a. vo-6-1-potenzgrenzwert-variabel, vo-6-2-e-irrational, vo-6-2-exp-auf-q-und-r, vo-6-3-inverse-stetig, vo-6-4-ln-zwei-randwert, vo-6-4-logreihe-ungerade, vo-6-10-wurzel-fundamentalsatz, vo-6-12-polar-multiplikation, vo-6-14-komplexe-log-reihe, vo-6-14-leibniz-pi, vo-6-15-machin-reihe mit \(28561/28561\) und der Machin-Reihe, vo-6-18-hyperbel-brennpunkte mit beiden Quadrierschritten und der Umkehrung): keine neuen Fehler durch die Korrekturen.

Abdeckung: Jede Definition, jeder Satz, jedes Lemma, jede Bemerkung (21 bis 69), jeder Beweis und jedes Lernbeispiel von Kapitel 6 hat eine passende Frage (Bem. 35 implizit in vo-6-6-sinus-positiv-kosinus-fallend, Bem. 46 in vo-6-10-parametrisierung-bijektiv, Bem. 61 in vo-6-18-hyperbel-parametrisierung, Fehlerabschätzung I in vo-6-16-dirichlet-approximation). Die in Runde 1 abgelehnten Nebengedanken (NG 2, 3, 4, 6, 7, 10) sind Vertiefungen ohne neue Kernaussage; die Ablehnung halte ich für vertretbar und melde sie nicht erneut. Einzige inhaltliche Lücke: das Gegenbeispiel zur Produktregel des Logarithmus (Befund 1).

## Befunde

### 1. [Verbesserung] analysis-1-6-vo-c.json · vo-6-13-log-produktregel · solution
**Befund:** Der Eintrag gibt die Bedingung \(\operatorname{Arg}z_1+\operatorname{Arg}z_2\in(-\pi,\pi)\) richtig an, aber das einzige konkrete Beispiel, mit dem das Skriptum die Warnung belegt, fehlt im gesamten Fragenbestand (Suche nach `3\pi i/4` ohne Treffer). Skriptum 6.13, „Vorsicht bei Rechenregeln“ (nach [#ng-16]): „Beispiel: \(z_1 = z_2 = e^{3\pi i/4}\). Dann ist \(\log(z_1) + \log(z_2) = \frac{3\pi i}{2}\), aber \(z_1 z_2 = e^{3\pi i/2} = e^{-\pi i/2}\), also \(\log(z_1 z_2) = -\frac{\pi i}{2}\). Die beiden Werte unterscheiden sich um \(2\pi i\).“
**Korrektur:** In `solution` als dritten Absatz anfügen:
```json
"Beispiel aus der VO: \\(z_1=z_2=e^{3\\pi i/4}\\). Dann ist \\(\\log z_1+\\log z_2=\\frac{3\\pi i}{2}\\), aber \\(z_1z_2=e^{3\\pi i/2}=e^{-\\pi i/2}\\), also \\(\\log(z_1z_2)=-\\frac{\\pi i}{2}\\). Die Winkelsumme \\(\\frac{3\\pi}{2}\\) liegt nicht in \\((-\\pi,\\pi)\\), und die beiden Werte unterscheiden sich um \\(2\\pi i\\)."
```
und in `checks` ergänzen: `"Das Gegenbeispiel \\(z_1=z_2=e^{3\\pi i/4}\\) wird richtig ausgewertet."`

### 2. [Hinweis] analysis-1-6-vo-b.json · vo-6-8-arctan-summe-korrektur · solution[1]
**Befund:** Der neue Eintrag behandelt nur \(s,t>0\). [#ng-11] spricht allgemein von „\(\pm\pi\) korrigieren“ und „\(x+y=\pm\frac\pi2\)“. Bei \(st\ge1\) haben \(s,t\) gleiches Vorzeichen; der negative Fall fehlt. Nachgerechnet: für \(s,t<0\), \(st>1\) gilt \(\arctan s+\arctan t=-(\arctan|s|+\arctan|t|)=\arctan\frac{s+t}{1-st}-\pi\).
**Korrektur:** An `solution[1]` anhängen:
```json
" Für \\(s,t<0\\) folgt mit der Ungeradheit des Arcus tangens entsprechend \\(\\arctan s+\\arctan t=-\\tfrac\\pi2\\) bei \\(st=1\\) und \\(\\arctan s+\\arctan t=\\arctan\\big(\\frac{s+t}{1-st}\\big)-\\pi\\) bei \\(st>1\\)."
```

### 3. [Hinweis] analysis-1-6-vo-c.json · vo-6-12-exp-betrag-winkel · solution[1]
**Befund:** „also die Perioden \(2\pi i k\), \(k\in\mathbb Z\)“ zählt \(h=0\) als Periode mit. Gemeint sind die von null verschiedenen Perioden; das Skriptum ([#ng-15]) nennt \(2\pi i\) als Periode.
**Korrektur:** Letzten Satz ersetzen durch:
```json
"Betrag und Winkel geben \\(\\operatorname{Re}h=0,\\ \\operatorname{Im}h\\in2\\pi\\mathbb Z\\). Die von null verschiedenen Perioden sind also genau \\(2\\pi i k\\) mit \\(k\\in\\mathbb Z\\setminus\\{0\\}\\)."
```

### 4. [Hinweis] analysis-1-6-vo-d.json · vo-6-16-kettenbruch-pi · solution[0]
**Befund:** Die Karte nennt die Nachkommaanteile \(r_0,r_1,\dots\); das Skriptum ([#rationale-approximation-dirichlet-und-kettenbrüche], „Kettenbrüche“) und der neue Eintrag vo-6-16-pi-naeherungsbrueche in derselben Datei nennen sie \(\alpha_0,\alpha_1,\dots\). Mathematisch gleichwertig (Indizes stimmen überein: \(a_1=\lfloor1/r_0\rfloor\)), aber zwei Bezeichnungen für dasselbe direkt hintereinander.
**Korrektur:** In `solution[0]` die ersten drei Sätze ersetzen durch:
```json
"Starte mit \\(a_0=\\lfloor\\alpha\\rfloor\\) und \\(\\alpha_0=\\alpha-a_0\\). Für \\(\\alpha_{j-1}>0\\) setze \\(a_j=\\lfloor1/\\alpha_{j-1}\\rfloor\\) und \\(\\alpha_j=1/\\alpha_{j-1}-a_j\\). Bei \\(\\alpha_j=0\\) endet die Rekursion."
```
(Rest des Absatzes unverändert.)

Fehler: keine gefunden.
