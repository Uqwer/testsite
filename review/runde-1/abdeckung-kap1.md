# Abdeckung · Kapitel 1 · Runde 1

Geprüft: `docs/learn/content/analysis-1-1-vo-a.json` (20 Einträge), `analysis-1-1-vo-b.json` (13 Einträge), dazu die Altfragen mit `voSection` in Kapitel 1 (`exam-2021-01-27-1a`, `exam-2021-01-27-1b`; in `altfragen-anki.json` keine). Skriptum §§ 1.1–1.6 (`review/skriptum/kapitel-1.md`, im Zweifel `docs/analysis-1/index.html`), Kapitel 1 in `vo-kapitel.json`. Alle Rechnungen der neuen Einträge nachgerechnet, alle Formeln der Vorschläge mit dem KaTeX aus `docs/learn/vendor` gerendert (0 Fehler), neue IDs auf Eindeutigkeit geprüft.

Ergebnis: 3 Fehler, 12 Verbesserungen, 2 Hinweise

Abgleich mit `mathe-kap1.md`: Die dort vorgeschlagenen neuen Einträge `vo-1-2-sup-inf-konventionen` (Bemerkung 2) und `vo-1-6-partialbruch-beispiele` (Rechenbeispiele § 1.6) decken zwei Lücken, die diese Prüfung ebenfalls gefunden hat. Sie werden hier nicht erneut vorgeschlagen und sind in der Tabelle als „gedeckt nach mathe-kap1 #18/#19“ vermerkt. Ebenso nicht wiederholt: Pascal-Identität algebraisch (mathe #15), `source` von `vo-1-2-supremum-infimum-kriterien` → `def-5` (mathe #6), Bemerkung 4 „\(J_n\) ragt über 1“ (mathe #21), `sourceLabel` mit Bemerkung 1 (mathe #20).

## Prüfung `voSection`, `source`, Kapitelstruktur

- `vo-kapitel.json`, Kapitel 1: Abschnitte 1.1–1.6 mit Ankern `natürliche-ganze-und-rationale-zahlen`, `reelle-zahlen-und-vollständigkeit`, `dichtheit-und-mächtigkeit`, `komplexe-zahlen`, `polynome-und-der-binomische-lehrsatz`, `rationale-funktionen-und-partialbrüche`. Titel, Nummern und Anker stimmen mit dem Skriptum überein.
- Alle 33 VO-Einträge: `voSection` passt zum Abschnitt des Inhalts; jeder `source`-Anker existiert und liegt im richtigen Abschnitt. Die vier Sätze in § 1.5 (Division mit Rest, Fundamentalsatz, binomischer Lehrsatz, Vandermonde) haben im HTML keinen eigenen Anker; der Abschnittsanker ist dort die richtige Wahl.
- Abweichung: `exam-2021-01-27-1b` (Wohlordnung) zeigt auf den Abschnittsanker statt auf `satz-1.1` (Befund 15). `source` von `vo-1-2-supremum-infimum-kriterien` siehe mathe-kap1 #6.

## Abdeckungstabelle

| Element | Anker | Frage-IDs | gedeckt |
|---|---|---|---|
| **§ 1.1** | | | |
| ℕ, ℕ₀, Peano, rekursive Addition/Multiplikation | natürliche-ganze-und-rationale-zahlen | vo-1-1-zahlbereiche-rechenregeln, exam-2021-01-27-1a | ja |
| ℤ, Subtraktion, Ordnung \(n>m\iff n-m>0\) | natürliche-ganze-und-rationale-zahlen | vo-1-1-zahlbereiche-rechenregeln (Korrektur mathe #1) | ja |
| ℚ, Bruchrechnung, Inverses | natürliche-ganze-und-rationale-zahlen | vo-1-1-zahlbereiche-rechenregeln | ja |
| Ordnung auf ℚ über Differenz, ℚ angeordneter Körper | natürliche-ganze-und-rationale-zahlen | – | nein → Befund 10 |
| Lernbeispiel: Brüche vergleichen | natürliche-ganze-und-rationale-zahlen | – | nein → Befund 10 |
| Satz 1.1 Wohlordnung + Beweis | satz-1.1 | vo-1-1-wohlordnung-induktion, exam-2021-01-27-1b | ja (Beweis) |
| Satz 1.2 Schranken in ℤ + Beweis | satz-1.2 | vo-1-1-ganzzahlige-extrema | ja (Beweis) |
| Definition 1 angeordneter Körper | def-1 | vo-1-1-angeordneter-koerper | ja |
| Folgerungen: \(-x<0\), \((-x)y=-xy\), Umkehr bei negativem Faktor, \(x^2>0\) | def-1 | vo-1-1-angeordneter-koerper (nur \(x^2>0\)) | teilweise → Befund 11 |
| Definition 2 Archimedes, ℚ archimedisch, \(nx>y\) | def-2 | vo-1-1-archimedisch-rational | ja |
| Bemerkung 1 ℚ(ξ) nichtarchimedisch | bem-1 | vo-1-1-archimedisch-rational | ja |
| Definition 3 Betrag, Abs 1–3 + Beweis, umgekehrte Dreiecksungl. | def-3 | vo-1-1-betragsungleichungen | ja (Beweis) |
| \(n\lvert x\rvert>1\) für \(x\ne0\) | def-3 | – | nein (Einzeiler, kein Befund) |
| Lemma 1 Bernoulli + Beweis | lem-1 | vo-1-1-bernoulli-geometrische-nullfolge | ja (Beweis) |
| \(1/n<\varepsilon\), \(q^n\to0\) für \(\lvert q\rvert<1\) | lem-1 | vo-1-1-bernoulli-geometrische-nullfolge | ja |
| Lernbeispiel: Bernoulli bei negativem \(x\) | lem-1 | – | nein → Befund 12 |
| **§ 1.2** | | | |
| Intervallschreibweise | reelle-zahlen-und-vollständigkeit | – | nein (Notation, kein Befund) |
| Definition 4 Vollständigkeitsaxiom (V) | def-4 | vo-1-2-vollstaendigkeit-schachtelung | ja |
| Satz 1.3 positive Wurzeln + Beweis | satz-1.3 | vo-1-2-positive-wurzel-schachtelungen | ja (Beweis) |
| Lernbeispiel: Halbierungen für \(\sqrt2\) | satz-1.3 | – | nein → Befund 4 |
| Definition 5 Schranken | def-5 | vo-1-2-supremum-infimum-kriterien | ja |
| Satz 1.4 Supremum/Infimum: Aussage | satz-1.4 | vo-1-2-supremum-infimum-kriterien | ja |
| Satz 1.4 Beweis | satz-1.4 | vo-1-2-supremum-schachtelung | ja (Beweis) |
| Bemerkung 2: \(\sup M=\inf O\) | bem-2 | vo-1-2-supremum-infimum-kriterien | ja |
| Bemerkung 2: \(\sup\emptyset=-\infty\) usw., Mini-Beispiel \((-1,2]\) | bem-2 | – | nein, gedeckt nach mathe-kap1 #18 (`vo-1-2-sup-inf-konventionen`) |
| Satz 1.5 Äquivalenz zu (V) + Beweis | satz-1.5 | vo-1-2-schachtelung-aus-supremum | ja (Beweis) |
| Irrationalität von \(\sqrt2\) | reelle-zahlen-und-vollständigkeit | vo-1-2-wurzel-zwei-irrational | ja (Beweis) |
| **§ 1.3** | | | |
| Satz 1.6 Dichtheit von ℚ + Beweis | satz-1.6 | vo-1-3-dichtheit-rational | ja (Beweis) |
| Offene Intervalle als abzählbare Vereinigung rationaler Intervalle | satz-1.6 / bem-3 | vo-1-3-rationale-intervalle-kontinuum | ja |
| Definition 6 abzählbar, gleichmächtig, \(\lvert A\rvert\le\lvert B\rvert\) | def-6 | vo-1-3-abzaehlbarkeit-q | ja |
| Abzählung von ℤ | def-6 | vo-1-3-abzaehlbarkeit-q | ja |
| Lernbeispiel: rationale Zahl zwischen 0,32 und 0,34 | satz-1.6 | – | nein → Befund 5 |
| Satz 1.7 Schröder–Bernstein + Beweis | satz-1.7 | vo-1-3-schroeder-bernstein | ja (Beweis) |
| Kardinalzahl, \(\aleph_0\) kleinste unendliche, \(\lvert\mathbb N_0\rvert=\aleph_0\) | satz-1.7 | vo-1-3-kontinuumshypothese (nur \(\aleph_0=\lvert\mathbb N\rvert\)) | teilweise → Befund 13 |
| \(\lvert\mathbb Q\rvert=\lvert\mathbb Z\rvert=\aleph_0\) per Ziffernverschränkung | satz-1.7 | vo-1-3-abzaehlbarkeit-q | ja |
| Lernbeispiel: Ziffern von \(13/24\) verschränken | satz-1.7 | – | nein → Befund 6 |
| Satz 1.8 Überabzählbarkeit + Beweis | satz-1.8 | vo-1-3-r-ueberabzaehlbar | ja (Beweis) |
| Satz 1.8 \(\lvert\mathbb R\rvert=\lvert[0,1]\rvert=\lvert\{0,1\}^{\mathbb N}\rvert=\lvert\mathcal P(\mathbb N)\rvert\) + Beweis | satz-1.8 | vo-1-3-kontinuum-kardinalitaeten | ja (Beweis) |
| Bemerkung 3 Kontinuum, CH, ℚ dicht | bem-3 | vo-1-3-kontinuumshypothese, vo-1-3-rationale-intervalle-kontinuum | ja |
| Bemerkung 4 Restsumme \(\le3^{-n}\), \(J_n\) über 1 | bem-4 | vo-1-3-kontinuum-kardinalitaeten | teilweise, Ergänzung in mathe-kap1 #21 |
| Lernbeispiel: Binärziffern von \(5/8\) | bem-4 | – | nein → Befund 7 |
| **§ 1.4** | | | |
| Quadratische Ergänzung, \(i^2=-1\) | komplexe-zahlen | vo-1-4-quadratwurzel-komplex (letzter Absatz) | teilweise (Schulstoff, kein Befund) |
| Definition 7 ℂ, Rechenregeln, Inverses, keine Ordnung, Konjugation | def-7 | vo-1-4-komplexer-koerper | ja (Herleitung) |
| Komplexe Quadratwurzeln (Herleitung) | komplexe-zahlen | vo-1-4-quadratwurzel-komplex | ja (Herleitung) |
| Lernbeispiel: \(\sqrt{3+4i}\) | komplexe-zahlen | – | nein → Befund 1 |
| Dritte Einheitswurzeln | komplexe-zahlen | vo-1-4-kubische-einheitswurzeln | ja |
| Definition 8 Betrag in ℂ, Multiplikativität, Dreiecksungl. + Beweis | def-8 | vo-1-4-komplexer-betrag | ja (Beweis) |
| Cardano: Reduktion, \(u,v\)-Ansatz, Kopplung, casus irreducibilis | komplexe-zahlen | vo-1-4-cardano-ansatz | ja |
| Lernbeispiel: Cardano an \(y^3+3y-4=0\) | komplexe-zahlen | – | nein → Befund 2 |
| **§ 1.5** | | | |
| Reell-/komplexwertige Funktionen, punktweise Operationen | polynome-und-der-binomische-lehrsatz | – | nein (Notation, kein Befund) |
| Polynomring, Grad, Koeffizienten im Produkt | polynome-und-der-binomische-lehrsatz | vo-1-5-polynom-koeffizienten | ja |
| \(\mathbb R[x]\): A1–A4, M1–M3, D (kein M4) | polynome-und-der-binomische-lehrsatz | – | nein → Befund 14 |
| Satz Division mit Rest + Beweis | (kein Anker) | vo-1-5-polynomdivision | ja (Beweis) |
| Lernbeispiel: schriftliche Polynomdivision | (kein Anker) | – | nein → Befund 3 |
| Einsetzhomomorphismus | polynome-und-der-binomische-lehrsatz | vo-1-5-polynom-koeffizienten | ja |
| Nullstellen, Linearfaktor, Vielfachheit, höchstens \(n\) Nullstellen, Identitätsschluss | polynome-und-der-binomische-lehrsatz | vo-1-5-nullstellen-vielfachheit | ja |
| Fundamentalsatz der Algebra (Aussage; Beweis später) | (kein Anker) | vo-1-5-konjugierte-nullstellen | ja (Aussage) |
| Konjugierte Nullstellen gleicher Vielfachheit + Beweis | polynome-und-der-binomische-lehrsatz | vo-1-5-konjugierte-nullstellen | ja (Beweis) |
| Lernbeispiel: doppelte Nullstelle \(x^3-3x+2\) | polynome-und-der-binomische-lehrsatz | – | nein → Befund 8 |
| Binomischer Lehrsatz + Beweis (kombinatorisch, Induktion, Pascal) | (kein Anker) | vo-1-5-binomischer-lehrsatz | ja (algebraischer Pascal-Schritt: mathe #15) |
| Vandermonde-Identität + Beweis | (kein Anker) | vo-1-5-vandermonde-komplex | ja (Beweis) |
| Definition 9 \(\binom sk\) für \(s\in\mathbb C\), Vandermonde komplex | def-9 | vo-1-5-vandermonde-komplex | ja (Beweis) |
| Lernbeispiel: zwei Kugeln aus zwei Gruppen | def-9 | – | nein → Befund 9 |
| **§ 1.6** | | | |
| Definitionsbereich von \(p/q\), Polynomanteil, echter Bruch | rationale-funktionen-und-partialbrüche | vo-1-6-partialbruch-voraussetzungen | ja |
| Satz 1.9 Partialbruchzerlegung + Beweis (Existenz, Eindeutigkeit) | satz-1.9 | vo-1-6-partialbruch-induktion, vo-1-6-partialbruch-voraussetzungen | ja (Beweis) |
| Reelle Koeffizienten: reelle/konjugierte Koeffizienten | satz-1.9 | vo-1-6-partialbruch-induktion | ja (mathe #17 ergänzt reelle Pole) |
| Drei Rechenbeispiele (zwei/drei einfache, doppelter Faktor) | satz-1.9 | – | nein, gedeckt nach mathe-kap1 #19 (`vo-1-6-partialbruch-beispiele`) |

Zusammenfassung: Alle Definitionen, nummerierten Sätze, das Lemma und alle Beweise des Kapitels werden abgefragt, die Beweise jeweils als `proof`-Eintrag mit Beweisgang in der Lösung. Ungedeckt sind fast nur die Lernbeispiele (keines der zwölf hat eine eigene Frage) und einige Folgerungen in Fließtext.

## Befunde

### 1. [Fehler] analysis-1-1-vo-b.json · fehlende Frage · Die Quadratwurzeln von 3+4i
**Befund:** Das Lernbeispiel „\(\sqrt{3+4i}\) ausrechnen“ [#komplexe-zahlen] ist die einzige konkrete Anwendung der Wurzelformel: „\(\sqrt{3^2+4^2}=5\), daher \(x^2=(5+3)/2=4\), \(y^2=(5-3)/2=1\). Aus \(2xy=4\) müssen \(x,y\) dasselbe Vorzeichen haben. Die Wurzeln sind \(2+i\) und \(-2-i\).“ `vo-1-4-quadratwurzel-komplex` fragt nur die allgemeine Herleitung. Das Rechnen komplexer Quadratwurzeln und gerade die Vorzeichenkopplung werden nirgends geübt. Nachgerechnet: \((2+i)^2=3+4i\), \((2-i)^2=3-4i\), \((1+2i)^2=-3+4i\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-b.json`, nach `vo-1-4-quadratwurzel-komplex`:
```json
{
  "id": "vo-1-4-wurzel-3-4i",
  "type": "quiz",
  "title": "Die Quadratwurzeln von 3+4i",
  "question": "Bestimme mit den Formeln der VO alle \\(z=x+iy\\) mit \\(z^2=3+4i\\).",
  "options": [
    {
      "label": "\\(z=\\pm(2+i)\\)",
      "feedback": "Richtig. \\(x^2=(5+3)/2=4\\), \\(y^2=(5-3)/2=1\\), und \\(2xy=4>0\\) verlangt gleiche Vorzeichen. Probe: \\((2+i)^2=4-1+4i\\)."
    },
    {
      "label": "\\(z=\\pm(2-i)\\)",
      "feedback": "Hier haben \\(x,y\\) verschiedene Vorzeichen, also \\(2xy=-4\\). Tatsächlich ist \\((2-i)^2=3-4i\\)."
    },
    {
      "label": "\\(z=\\pm2\\) und \\(z=\\pm i\\)",
      "feedback": "Aus \\(x^2=4\\) und \\(y^2=1\\) folgen nur die Beträge der Komponenten. Beide gehören zur selben Zahl \\(z=x+iy\\), gekoppelt durch \\(2xy=4\\)."
    },
    {
      "label": "\\(z=\\pm(1+2i)\\)",
      "feedback": "\\((1+2i)^2=1-4+4i=-3+4i\\). Real- und Imaginärteil sind vertauscht."
    }
  ],
  "correct": 0,
  "hints": [
    "Berechne zuerst \\(\\sqrt{a^2+b^2}\\) für \\(a=3,\\ b=4\\).",
    "Es gilt \\(x^2=\\frac{a+\\sqrt{a^2+b^2}}2\\), \\(y^2=\\frac{-a+\\sqrt{a^2+b^2}}2\\). Die Vorzeichen legt \\(2xy=b\\) fest."
  ],
  "solution": [
    "\\(\\sqrt{3^2+4^2}=5\\), also \\(x^2=(5+3)/2=4\\) und \\(y^2=(5-3)/2=1\\).",
    "Aus \\(2xy=4>0\\) haben \\(x\\) und \\(y\\) dasselbe Vorzeichen. Die Wurzeln sind \\(2+i\\) und \\(-2-i\\), denn \\((2+i)^2=4-1+4i=3+4i\\)."
  ],
  "checks": [
    "\\(x^2\\) und \\(y^2\\) sind aus Summe und Differenz richtig bestimmt.",
    "Die Vorzeichenkopplung über \\(2xy=b\\) wird benutzt und mit einer Probe bestätigt."
  ],
  "source": "komplexe-zahlen",
  "sourceLabel": "§ 1.4 der VO-Mitschrift",
  "voSection": "1.4"
}
```

### 2. [Fehler] analysis-1-1-vo-b.json · fehlende Frage · Cardano an einem Beispiel
**Befund:** Das Lernbeispiel „Cardano an \(y^3+3y-4=0\)“ [#komplexe-zahlen] fehlt. `vo-1-4-cardano-ansatz` fragt nur die Herleitung, keine Anwendung. Das Beispiel zeigt die Kopplung \(uv=-p/3\) für reelle Kubikwurzeln und das überraschende Ergebnis \(\sqrt[3]{2+\sqrt5}+\sqrt[3]{2-\sqrt5}=1\). Nachgerechnet: \(\Delta=4+1=5\), \((2+\sqrt5)(2-\sqrt5)=-1\), \((y-1)(y^2+y+4)=y^3+3y-4\), Diskriminante \(1-16<0\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-b.json`, nach `vo-1-4-cardano-ansatz`:
```json
{
  "id": "vo-1-4-cardano-beispiel",
  "type": "proof",
  "title": "Cardano an einem Beispiel",
  "question": "Wende die Cardano-Formel auf \\(y^3+3y-4=0\\) an. Zeige, dass \\(y=\\sqrt[3]{2+\\sqrt5}+\\sqrt[3]{2-\\sqrt5}\\) eine Lösung ist, und bestimme diesen Wert durch Vergleich mit einer erratenen Nullstelle.",
  "hints": [
    "Lies \\(p\\) und \\(q\\) ab und berechne \\(\\Delta=(q/2)^2+(p/3)^3\\).",
    "Prüfe \\(uv=-p/3\\) mit \\((2+\\sqrt5)(2-\\sqrt5)=-1\\). Rate danach eine ganzzahlige Nullstelle und spalte sie ab."
  ],
  "solution": [
    "Hier ist \\(p=3\\), \\(q=-4\\) und \\(\\Delta=2^2+1^3=5\\). Also \\(u^3=-\\frac q2+\\sqrt\\Delta=2+\\sqrt5\\) und \\(v^3=2-\\sqrt5\\).",
    "Mit den reellen Kubikwurzeln gilt \\(uv=\\sqrt[3]{(2+\\sqrt5)(2-\\sqrt5)}=\\sqrt[3]{-1}=-1=-p/3\\) und \\(u^3+v^3=4=-q\\). Damit erfüllt \\(y=u+v\\) die Gleichung.",
    "Einsetzen zeigt, dass \\(y=1\\) eine Lösung ist. Polynomdivision gibt \\(y^3+3y-4=(y-1)(y^2+y+4)\\). Der quadratische Faktor hat die Diskriminante \\(1-16<0\\) und keine reelle Nullstelle. Also ist \\(1\\) die einzige reelle Lösung und \\(\\sqrt[3]{2+\\sqrt5}+\\sqrt[3]{2-\\sqrt5}=1\\)."
  ],
  "checks": [
    "\\(p,q,\\Delta\\) und die beiden Kuben sind richtig.",
    "Die Kopplung \\(uv=-p/3\\) wird für die gewählten reellen Kubikwurzeln geprüft.",
    "Die Eindeutigkeit der reellen Lösung folgt aus der Abspaltung von \\(y-1\\)."
  ],
  "source": "komplexe-zahlen",
  "sourceLabel": "§ 1.4 der VO-Mitschrift",
  "voSection": "1.4"
}
```

### 3. [Fehler] analysis-1-1-vo-b.json · fehlende Frage · Schriftliche Polynomdivision
**Befund:** Das Lernbeispiel „Schriftliche Polynomdivision“ (§ 1.5, unter dem Satz zur Division mit Rest) ist das einzige Rechenbeispiel zur Division, die für § 1.6 (Abspalten des Polynomanteils) gebraucht wird. `vo-1-5-polynomdivision` fragt nur den Existenz- und Eindeutigkeitsbeweis. Alle drei Schritte nachgerechnet: \(p-5x^2q=42x^3-15x^2-2x+5\), dann \(279x^2-128x+5\), dann \(1825x-832\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-b.json`, nach `vo-1-5-polynomdivision`:
```json
{
  "id": "vo-1-5-polynomdivision-rechnen",
  "type": "proof",
  "title": "Schriftliche Polynomdivision",
  "question": "Dividiere \\(p=5x^4+7x^3-2x+5\\) mit Rest durch \\(q=x^2-7x+3\\). Gib \\(d\\) und \\(r\\) mit \\(p=dq+r\\) und \\(\\deg r<\\deg q\\) an.",
  "hints": [
    "Teile jeweils den führenden Term des aktuellen Rests durch \\(x^2\\) und ziehe das entsprechende Vielfache von \\(q\\) ab.",
    "Der erste Schritt ist \\(5x^4/x^2=5x^2\\) mit \\(p-5x^2q=42x^3-15x^2-2x+5\\)."
  ],
  "solution": [
    "\\(5x^2q=5x^4-35x^3+15x^2\\) und \\(p-5x^2q=42x^3-15x^2-2x+5\\).",
    "\\(42xq=42x^3-294x^2+126x\\), also bleibt \\(279x^2-128x+5\\).",
    "\\(279q=279x^2-1953x+837\\), also bleibt \\(1825x-832\\).",
    "Damit ist \\(d=5x^2+42x+279\\) und \\(r=1825x-832\\) mit \\(\\deg r=1<2=\\deg q\\). Das ist die Analogie zu \\(23=5\\cdot4+3\\)."
  ],
  "checks": [
    "Jeder Schritt beseitigt den führenden Term des aktuellen Rests.",
    "Quotient und Rest stimmen, und der Rest hat kleineren Grad als \\(q\\)."
  ],
  "source": "polynome-und-der-binomische-lehrsatz",
  "sourceLabel": "§ 1.5 der VO-Mitschrift",
  "voSection": "1.5"
}
```

### 4. [Verbesserung] analysis-1-1-vo-a.json · fehlende Frage · Halbierungen für Wurzel zwei
**Befund:** Das Lernbeispiel „Die ersten Halbierungen für \(\sqrt2\)“ [#satz-1.3] hat keine Frage. Es macht die Konstruktion im Beweis von Satz 1.3 greifbar. Nachgerechnet: \(9/4>2\), \(25/16<2\), \(121/64<2\), \(529/256>2\); die Tabelle beginnt mit \(I_0=[1,2]\), also ist \(I_4=[11/8,23/16]\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-a.json`, nach `vo-1-2-positive-wurzel-schachtelungen`:
```json
{
  "id": "vo-1-2-wurzel-zwei-halbierung",
  "type": "quiz",
  "title": "Halbierungen für Wurzel zwei",
  "question": "Im Beweis von Satz 1.3 mit \\(x=2\\), \\(k=2\\) und \\(I_0=[1,2]\\) wird viermal halbiert. Welches Intervall ist \\(I_4\\)?",
  "options": [
    {
      "label": "\\([11/8,\\,23/16]\\)",
      "feedback": "Richtig. \\((3/2)^2>2\\), \\((5/4)^2<2\\), \\((11/8)^2<2\\), \\((23/16)^2=529/256>2\\). Also \\(1{,}375\\le\\sqrt2\\le1{,}4375\\)."
    },
    {
      "label": "\\([23/16,\\,3/2]\\)",
      "feedback": "Wegen \\((23/16)^2=529/256>2\\) ist \\(23/16\\) zu groß. Der Mittelpunkt wird rechter Endpunkt."
    },
    {
      "label": "\\([11/8,\\,3/2]\\)",
      "feedback": "Das ist \\(I_3\\). Es fehlt der vierte Schritt mit dem Mittelpunkt \\(23/16\\)."
    },
    {
      "label": "\\([5/4,\\,11/8]\\)",
      "feedback": "Wegen \\((11/8)^2=121/64<2\\) wird \\(11/8\\) linker Endpunkt, nicht rechter."
    }
  ],
  "correct": 0,
  "hints": [
    "Vergleiche in jedem Schritt das Quadrat des Mittelpunkts mit \\(2\\). Ist es kleiner, wird der Mittelpunkt linker Endpunkt."
  ],
  "solution": [
    "\\([1,2]\\): \\((3/2)^2=9/4>2\\), also \\([1,3/2]\\). Dann \\((5/4)^2=25/16<2\\), also \\([5/4,3/2]\\). Dann \\((11/8)^2=121/64<2\\), also \\([11/8,3/2]\\). Schließlich \\((23/16)^2=529/256>2\\), also \\(I_4=[11/8,23/16]\\).",
    "Der gemeinsame Punkt liegt zwischen \\(1{,}375\\) und \\(1{,}4375\\)."
  ],
  "checks": [
    "In jedem Schritt bleibt \\(a_n^2\\le2\\le b_n^2\\) erhalten."
  ],
  "source": "satz-1.3",
  "sourceLabel": "§ 1.2 der VO-Mitschrift",
  "voSection": "1.2"
}
```

### 5. [Verbesserung] analysis-1-1-vo-a.json · fehlende Frage · Eine rationale Zahl zwischen 0,32 und 0,34
**Befund:** Das Lernbeispiel „Eine rationale Zahl zwischen \(0{,}32\) und \(0{,}34\)“ [#def-6, steht nach Definition 6, gehört inhaltlich zu #satz-1.6] fehlt. Die Distraktoren prüfen die strikte Ungleichung \(k>nx\) und die Bedingung \(n(y-x)>1\) aus dem Beweis.
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-a.json`, nach `vo-1-3-dichtheit-rational`:
```json
{
  "id": "vo-1-3-dichtheit-beispiel",
  "type": "quiz",
  "title": "Eine rationale Zahl zwischen 0,32 und 0,34",
  "question": "Der Beweis von Satz 1.6 wird auf \\(x=0{,}32\\), \\(y=0{,}34\\) mit \\(n=100\\) angewendet. Welche rationale Zahl liefert er?",
  "options": [
    {
      "label": "\\(33/100\\)",
      "feedback": "Richtig. \\(n(y-x)=2>1\\), \\(nx=32\\), und das kleinste ganze \\(m>32\\) ist \\(33\\)."
    },
    {
      "label": "\\(32/100\\)",
      "feedback": "Die Menge \\(L=\\{k\\in\\mathbb Z:k>nx\\}\\) verlangt \\(k>32\\) strikt. Außerdem ist \\(32/100=x\\) nicht echt größer als \\(x\\)."
    },
    {
      "label": "\\(34/100\\)",
      "feedback": "\\(34\\) ist nicht das Minimum von \\(L\\), und \\(34/100=y\\) liegt nicht im offenen Intervall."
    },
    {
      "label": "Mit \\(n=100\\) funktioniert der Beweis nicht, man braucht \\(n>100\\).",
      "feedback": "Gebraucht wird nur \\(n(y-x)>1\\), und \\(100\\cdot0{,}02=2>1\\)."
    }
  ],
  "correct": 0,
  "hints": [
    "Prüfe \\(n(y-x)>1\\) und bestimme \\(m=\\min\\{k\\in\\mathbb Z:k>nx\\}\\)."
  ],
  "solution": [
    "\\(n(y-x)=100\\cdot0{,}02=2>1\\) und \\(nx=32\\). Das kleinste ganze \\(m>32\\) ist \\(m=33\\). Der Beweis liefert \\(m/n=0{,}33\\in(0{,}32;\\,0{,}34)\\)."
  ],
  "checks": [
    "Die strikte Ungleichung \\(m>nx\\) wird beachtet."
  ],
  "source": "satz-1.6",
  "sourceLabel": "§ 1.3 der VO-Mitschrift",
  "voSection": "1.3"
}
```

### 6. [Verbesserung] analysis-1-1-vo-a.json · fehlende Frage · Code eines gekürzten Bruchs
**Befund:** Das Lernbeispiel „Ziffern eines gekürzten Bruchs verschränken“ [#satz-1.7] fehlt. `vo-1-3-abzaehlbarkeit-q` beschreibt das Verfahren nur in Worten. Skriptum: „Die Zehner ergeben \(12\), die Einer \(34\). Der Code ist \(1234\). … Für \(-13/24\) setzt man das Minuszeichen vor den ganzen Code.“
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-a.json`, nach `vo-1-3-abzaehlbarkeit-q`:
```json
{
  "id": "vo-1-3-ziffernverschraenkung",
  "type": "quiz",
  "title": "Code eines gekürzten Bruchs",
  "question": "Welcher ganzzahlige Code gehört nach der Ziffernverschränkung der VO zu \\(-13/24\\)?",
  "options": [
    {
      "label": "\\(-1234\\)",
      "feedback": "Richtig. Die Zehner \\(1,2\\) ergeben \\(12\\), die Einer \\(3,4\\) ergeben \\(34\\). Das Vorzeichen des Zählers kommt vor den Code."
    },
    {
      "label": "\\(-1324\\)",
      "feedback": "Das ist nur Zähler und Nenner hintereinander geschrieben. Verschränkt wird stellenweise: erst die Zehner beider Zahlen, dann die Einer."
    },
    {
      "label": "\\(1234\\)",
      "feedback": "Das ist der Code von \\(13/24\\). Das Vorzeichen des Zählers wird übertragen."
    },
    {
      "label": "\\(-2143\\)",
      "feedback": "In jedem Ziffernpaar steht zuerst die Ziffer von \\(|m|\\), dann die von \\(n\\)."
    }
  ],
  "correct": 0,
  "hints": [
    "Schreibe \\(|m|=13\\) und \\(n=24\\) stellenweise vom Einer her untereinander und lies Paare ab."
  ],
  "solution": [
    "Für \\(13/24\\) ergeben die Zehner das Paar \\(12\\), die Einer \\(34\\). Der Code ist \\(1234\\). Zum Rücklesen nimmt man \\(1,3\\) für den Zähler und \\(2,4\\) für den Nenner.",
    "Für \\(-13/24\\) setzt man das Minuszeichen vor den ganzen Code: \\(-1234\\). Weil jeder Bruch eindeutig gekürzt mit positivem Nenner geschrieben wird, ist die Zuordnung \\(\\mathbb Q\\to\\mathbb Z\\) injektiv."
  ],
  "checks": [
    "Die Reihenfolge innerhalb der Paare und das Vorzeichen stimmen."
  ],
  "source": "satz-1.7",
  "sourceLabel": "§ 1.3 der VO-Mitschrift",
  "voSection": "1.3"
}
```

### 7. [Verbesserung] analysis-1-1-vo-a.json · fehlende Frage · Binärziffern von 5/8
**Befund:** Das Lernbeispiel „Binärziffern und Schachtelung“ [#bem-4] fehlt. Es zeigt die Regel „Am gemeinsamen Mittelpunkt wähle rechts“ aus dem Beweis von Satz 1.8. Nachgerechnet: \(5/8>1/2\), \(5/8<3/4\), \(5/8\) ist Mittelpunkt von \([1/2,3/4]\); \(S_3=5/8\), \(I_3=[5/8,6/8]\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-a.json`, nach `vo-1-3-kontinuum-kardinalitaeten`:
```json
{
  "id": "vo-1-3-binaerziffern-beispiel",
  "type": "quiz",
  "title": "Binärziffern von 5/8",
  "question": "Ordne \\(x=5/8\\) durch fortgesetztes Halbieren von \\([0,1]\\) Bits zu (links \\(0\\), rechts \\(1\\), am gemeinsamen Mittelpunkt rechts). Welche ersten drei Bits und welches \\(I_3=[S_3,S_3+2^{-3}]\\) ergeben sich?",
  "options": [
    {
      "label": "\\(1,0,1\\) und \\(I_3=[5/8,\\,6/8]\\)",
      "feedback": "Richtig. \\(S_3=1/2+0/4+1/8=5/8\\). Im dritten Schritt ist \\(5/8\\) der Mittelpunkt, und die Regel wählt rechts."
    },
    {
      "label": "\\(1,0,0\\) und \\(I_3=[4/8,\\,5/8]\\)",
      "feedback": "Am gemeinsamen Mittelpunkt \\(5/8\\) wählt die VO die rechte Hälfte, nicht die linke."
    },
    {
      "label": "\\(0,1,1\\) und \\(I_3=[3/8,\\,4/8]\\)",
      "feedback": "Schon im ersten Schritt ist \\(5/8>1/2\\), also rechts und \\(a_1=1\\)."
    },
    {
      "label": "\\(1,1,0\\) und \\(I_3=[6/8,\\,7/8]\\)",
      "feedback": "Im zweiten Schritt ist \\(5/8<3/4\\), also links und \\(a_2=0\\)."
    }
  ],
  "correct": 0,
  "hints": [
    "Vergleiche \\(5/8\\) nacheinander mit den Mittelpunkten \\(1/2\\), \\(3/4\\) und \\(5/8\\)."
  ],
  "solution": [
    "\\(5/8>1/2\\): rechts, \\(a_1=1\\). \\(5/8<3/4\\): links, \\(a_2=0\\). \\(5/8\\) ist Mittelpunkt von \\([1/2,3/4]\\): rechts, \\(a_3=1\\).",
    "\\(S_3=1/2+0/4+1/8=5/8\\) und \\(I_3=[5/8,6/8]\\). Weil \\(x\\) linker Rand ist, sind alle weiteren Bits \\(0\\)."
  ],
  "checks": [
    "Die Mittelpunktregel „rechts“ wird angewendet."
  ],
  "source": "bem-4",
  "sourceLabel": "§ 1.3 der VO-Mitschrift",
  "voSection": "1.3"
}
```

### 8. [Verbesserung] analysis-1-1-vo-b.json · fehlende Frage · Eine doppelte Nullstelle erkennen
**Befund:** Das Lernbeispiel „Eine doppelte Nullstelle erkennen“ [#polynome-und-der-binomische-lehrsatz] fehlt. Es veranschaulicht die Definition der Vielfachheit als Anzahl der Abspaltungen. Nachgerechnet: \((x-1)^2(x+2)=x^3-3x+2\), \(p(-1)=p(2)=4\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-b.json`, nach `vo-1-5-nullstellen-vielfachheit`:
```json
{
  "id": "vo-1-5-doppelte-nullstelle",
  "type": "quiz",
  "title": "Eine doppelte Nullstelle erkennen",
  "question": "Welche Nullstellen mit welcher Vielfachheit hat \\(x^3-3x+2\\)?",
  "options": [
    {
      "label": "\\(1\\) doppelt und \\(-2\\) einfach",
      "feedback": "Richtig. \\(x^3-3x+2=(x-1)(x^2+x-2)=(x-1)^2(x+2)\\)."
    },
    {
      "label": "\\(1\\) einfach und \\(-2\\) doppelt",
      "feedback": "Nach dem ersten Abspalten bleibt \\(x^2+x-2\\), und dieser Faktor verschwindet erneut bei \\(1\\)."
    },
    {
      "label": "\\(1\\), \\(-1\\) und \\(2\\) jeweils einfach",
      "feedback": "Einsetzen: \\(p(-1)=-1+3+2=4\\ne0\\) und \\(p(2)=8-6+2=4\\ne0\\)."
    },
    {
      "label": "\\(1\\) dreifach",
      "feedback": "Dann wäre \\(p=(x-1)^3=x^3-3x^2+3x-1\\). Das ist ein anderes Polynom."
    }
  ],
  "correct": 0,
  "hints": [
    "Prüfe \\(p(1)\\) und spalte \\(x-1\\) ab. Untersuche den quadratischen Rest erneut bei \\(1\\)."
  ],
  "solution": [
    "\\(p(1)=0\\), und Division liefert \\(x^3-3x+2=(x-1)(x^2+x-2)\\). Wieder ist \\(1\\) Nullstelle: \\(x^2+x-2=(x-1)(x+2)\\).",
    "Also \\(p=(x-1)^2(x+2)\\). \\(\\alpha=1\\) kann zweimal abgespalten werden, \\(\\alpha=-2\\) einmal. Die Vielfachheiten summieren sich zum Grad \\(3\\)."
  ],
  "checks": [
    "Die Vielfachheit wird als Anzahl der möglichen Abspaltungen bestimmt."
  ],
  "source": "polynome-und-der-binomische-lehrsatz",
  "sourceLabel": "§ 1.5 der VO-Mitschrift",
  "voSection": "1.5"
}
```

### 9. [Verbesserung] analysis-1-1-vo-b.json · fehlende Frage · Vandermonde mit zwei Gruppen
**Befund:** Das Lernbeispiel „Zwei Kugeln aus zwei Gruppen“ [#def-9] fehlt. Es gibt der Vandermonde-Summe ihre kombinatorische Bedeutung. Nachgerechnet: \(3+6+1=10=\binom52\).
**Korrektur:** neuer Eintrag in `analysis-1-1-vo-b.json`, nach `vo-1-5-vandermonde-komplex`:
```json
{
  "id": "vo-1-5-vandermonde-beispiel",
  "type": "quiz",
  "title": "Vandermonde mit zwei Gruppen",
  "question": "Werte \\(\\sum_{\\ell=0}^{2}\\binom2\\ell\\binom3{2-\\ell}\\) aus. Welche Zahl ergibt sich, und was zählen die Summanden?",
  "options": [
    {
      "label": "\\(10=\\binom52\\); die Summanden \\(3,6,1\\) zählen Auswahlen mit null, einer bzw. zwei Kugeln aus der ersten Gruppe.",
      "feedback": "Richtig. \\(\\binom20\\binom32+\\binom21\\binom31+\\binom22\\binom30=3+6+1\\)."
    },
    {
      "label": "\\(10=\\binom52\\); die Summanden \\(1,6,3\\) zählen Auswahlen mit null, einer bzw. zwei Kugeln aus der ersten Gruppe.",
      "feedback": "Bei null Kugeln aus der ersten Gruppe (zwei Kugeln) kommen beide aus der zweiten Gruppe mit drei Kugeln: \\(\\binom32=3\\)."
    },
    {
      "label": "\\(6=\\binom42\\)",
      "feedback": "Die Gesamtzahl der Kugeln ist \\(m+n=5\\), also \\(\\binom52\\)."
    },
    {
      "label": "\\(3\\cdot6\\cdot1=18\\)",
      "feedback": "Die Summanden werden addiert, nicht multipliziert: \\(3+6+1=10\\)."
    }
  ],
  "correct": 0,
  "hints": [
    "Setze \\(m=2\\), \\(n=3\\), \\(k=2\\) in die Vandermonde-Identität ein."
  ],
  "solution": [
    "\\(\\binom20\\binom32+\\binom21\\binom31+\\binom22\\binom30=3+6+1=10=\\binom52\\).",
    "Die drei Beiträge zählen die Auswahlen von zwei Kugeln mit null, einer bzw. zwei Kugeln aus der ersten Gruppe."
  ],
  "checks": [
    "Die kombinatorische Deutung der Summanden stimmt."
  ],
  "source": "polynome-und-der-binomische-lehrsatz",
  "sourceLabel": "§ 1.5 der VO-Mitschrift",
  "voSection": "1.5"
}
```

### 10. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-zahlbereiche-rechenregeln · solution, checks
**Befund:** Das Skriptum [#natürliche-ganze-und-rationale-zahlen] enthält: „Bei positivem Nenner ist \(m/n>0\) genau für \(m>0\). Der Vergleich wird auf eine Differenz zurückgeführt. … \(\mathbb Q\) ist mit diesen Rechenoperationen und der Ordnung ein angeordneter Körper.“ und das Lernbeispiel „Brüche vergleichen“ (\(\frac35>\frac47\)). Die Lösung behandelt nur die Rechenoperationen; Ordnung und Lernbeispiel fehlen. (Unabhängig von mathe-kap1 #1, das solution[1] korrigiert.)
**Korrektur:** In der Frage „Wie kommen negative ganze Zahlen und rationale Zahlen hinzu?“ ergänzen zu „Wie kommen negative ganze Zahlen und rationale Zahlen hinzu, und wie vergleicht man zwei Brüche?“. Neuen Absatz ans Ende von `solution` anfügen:
```json
"Bei positivem Nenner ist \\(m/n>0\\) genau für \\(m>0\\). Brüche vergleicht man über die Differenz: \\(\\frac{m_1}{n_1}>\\frac{m_2}{n_2}\\iff\\frac{m_1}{n_1}-\\frac{m_2}{n_2}>0\\), etwa \\(\\frac35-\\frac47=\\frac{21-20}{35}=\\frac1{35}>0\\), also \\(\\frac35>\\frac47\\). Mit diesen Operationen und dieser Ordnung ist \\(\\mathbb Q\\) ein angeordneter Körper."
```
Neuen Prüfpunkt anfügen:
```json
"Die Ordnung auf \\(\\mathbb Q\\) wird über das Vorzeichen der Differenz erklärt."
```

### 11. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-angeordneter-koerper · solution, checks
**Befund:** Die Folgerungen nach Definition 1 [#def-1] fehlen: „Aus \(x>0\) folgt \(-x<0\). Für \(x,y>0\) ist \(xy>0,\ xy+(-x)y=(x-x)y=0\implies(-x)y=-xy<0.\) Beim Multiplizieren einer Ungleichung mit einer negativen Zahl kehrt sich die Richtung um.“ Die Lösung nutzt \(x^2=(-x)^2\) ohne diese Vorzeichenregel.
**Korrektur:** Neuen Absatz vor dem letzten Absatz von `solution` einfügen:
```json
"Aus \\(x>0\\) folgt \\(-x<0\\). Für \\(x,y>0\\) ist \\(xy+(-x)y=(x-x)y=0\\), also \\((-x)y=-xy<0\\). Deshalb kehrt sich beim Multiplizieren einer Ungleichung mit einer negativen Zahl die Richtung um."
```
Neuen Prüfpunkt anfügen:
```json
"Die Vorzeichenregel \\((-x)y=-xy\\) und die Umkehr der Ungleichung bei negativen Faktoren werden begründet."
```

### 12. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-bernoulli-geometrische-nullfolge · solution
**Befund:** Das Lernbeispiel „Bernoulli bei negativem \(x\)“ [#lem-1] fehlt. Es zeigt, warum die Voraussetzung \(x>-1\) (nicht \(x\ge0\)) genügt. Nachgerechnet: \((3/4)^3=27/64\ge1/4\).
**Korrektur:** Nach solution[0] neuen Absatz einfügen:
```json
"Beispiel mit negativem \\(x\\): Für \\(x=-1/4\\), \\(n=3\\) ist \\((3/4)^3=27/64\\ge1-3/4=1/4\\). Der Faktor \\(1+x=3/4\\) im Induktionsschritt ist trotz \\(x<0\\) positiv, deshalb bleibt die Ungleichungsrichtung erhalten."
```

### 13. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-kontinuumshypothese · solution[0]
**Befund:** Skriptum (nach Satz 1.7): „\(\aleph_0=\lvert\mathbb N\rvert\) ist die kleinste unendliche Kardinalzahl, und \(n\mapsto n-1\) zeigt \(\lvert\mathbb N_0\rvert=\aleph_0\).“ Die Lösung nennt nur \(\aleph_0=\lvert\mathbb N\rvert\).
**Korrektur:** An solution[0] anhängen bzw. als neuen Absatz davor einfügen:
```json
"\\(\\aleph_0=|\\mathbb N|\\) ist die kleinste unendliche Kardinalzahl. Die Bijektion \\(n\\mapsto n-1\\) von \\(\\mathbb N\\) auf \\(\\mathbb N_0\\) zeigt \\(|\\mathbb N_0|=\\aleph_0\\)."
```

### 14. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-polynom-koeffizienten · solution, checks
**Befund:** Skriptum [#polynome-und-der-binomische-lehrsatz]: „Der Ring \(\mathbb R[x]\) entsteht aus \(\mathbb R\) und der Unbestimmten \(x\) durch \(+,-,\cdot\). Hier gelten A1–A4, M1–M3 und D.“ Dass M4 fehlt (Ring statt Körper), wird nicht abgefragt.
**Korrektur:** Frage ergänzen um „Welche Körperaxiome gelten in \(\mathbb R[x]\)?“. Neuen Absatz in `solution` nach dem ersten einfügen:
```json
"\\(\\mathbb R[x]\\) entsteht aus \\(\\mathbb R\\) und der Unbestimmten \\(x\\) durch \\(+,-,\\cdot\\). Es gelten A1–A4, M1–M3 und D, aber nicht M4: \\(x\\) hat kein multiplikatives Inverses in \\(\\mathbb R[x]\\), denn \\(\\deg(xq)\\ge1\\) für jedes \\(q\\ne0\\). Also ist \\(\\mathbb R[x]\\) ein Ring, kein Körper."
```
Neuen Prüfpunkt anfügen:
```json
"Es wird gesagt, welche Körperaxiome im Polynomring gelten und dass M4 fehlt."
```

### 15. [Verbesserung] altklausur-2021-01-27.json · exam-2021-01-27-1b · source
**Befund:** Die Aufgabe ist genau Satz 1.1 (Wohlordnung) mit Beweis, `source` zeigt aber auf den Abschnittsanker `natürliche-ganze-und-rationale-zahlen`. Der VO-Eintrag `vo-1-1-wohlordnung-induktion` zeigt korrekt auf `satz-1.1`.
**Korrektur:** `"source": "satz-1.1"`. (`voSection` `"1.1"` bleibt richtig.)

### 16. [Hinweis] Kapitel 1 · Fragetypen
**Befund:** Die 33 VO-Einträge zu Kapitel 1 sind ausschließlich `card` und `proof`; es gibt kein einziges `quiz`. Die neuen Einträge 1 und 4–9 sind Quizze und bringen schnelle Rechenkontrollen in das Kapitel.
**Korrektur:** keine weitere nötig.

### 17. [Hinweis] docs/analysis-1/index.html · § 1.5 · fehlende Anker
**Befund:** Die vier Sätze in § 1.5 („Satz (Division mit Rest)“, „Satz (Fundamentalsatz der Algebra)“, „Satz (Binomischer Lehrsatz)“, „Satz (Vandermonde-Identität)“) haben im Skriptum-HTML kein `id`. Deshalb zeigen fünf Einträge nur auf den Abschnittsanker. Das ist kein Fehler der Fragen.
**Korrektur:** optional im Skriptum Anker wie `satz-division-mit-rest`, `satz-fundamentalsatz`, `satz-binomischer-lehrsatz`, `satz-vandermonde` ergänzen und die `source`-Felder von `vo-1-5-polynomdivision`, `vo-1-5-konjugierte-nullstellen`, `vo-1-5-binomischer-lehrsatz` (und der neuen Einträge 3, 8) darauf umstellen.
