# Abdeckung · Kapitel 4 und 5 · Runde 1

Geprüft: `analysis-1-4-1.json` (16 Einträge, Objekt mit `voSection` 4.1), `analysis-1-4-rest.json` (15),
`analysis-1-4-vertiefung.json` (7), `analysis-1-5-vo.json` (17), ergänzend `altfragen-anki.json`
(17 Einträge mit `voSection` 4.x/5.x; `altklausur-2021-01-27.json` hat keine). Zusammen 72 Einträge.
Skriptum: Kapitel 4 (4.1–4.5, Anker `stetigkeit` … `lem-6`) und Kapitel 5 (5.1–5.3, Anker
`funktionsgrenzwerte-und-exponentialfunktion` … `satz-3.12`), gegen `review/skriptum/kapitel-4.md`,
`kapitel-5.md` und die Ankerliste in `docs/analysis-1/index.html`.
`node tools/check-learn-content.mjs`: keine Fehler.

Ergebnis: 1 Fehler, 10 Verbesserungen, 3 Hinweise

## vo-kapitel.json

Kapitel 4 (`stetigkeit`, 4.1–4.5) und Kapitel 5 (`funktionsgrenzwerte-und-exponentialfunktion`,
5.1–5.3) stimmen in Nummer, Anker und Titel mit dem Skriptum überein. Alle vier Dateien stehen in
`contentFiles`. Kein Befund.

## Abdeckungstabelle

Legende: B = Beweis wird abgefragt (nicht nur die Aussage).

### Kapitel 4 Stetigkeit

| Element | Anker | Frage-IDs | gedeckt |
|---|---|---|---|
| Def. 27 Stetigkeit (ε-δ, in Punkt / auf U) | `def-27` | continuity-definition, delta-dependence, delta-order-quiz, anki-1635953503167, anki-1635953725009, anki-1635953764071 | ja |
| Def. 27 Lipschitz-Stetigkeit ⇒ Stetigkeit (δ=ε/L) | `def-27` | lipschitz (B) | ja |
| Lernbeispiel \(x^2\) auf \([-1,1]\), \(L=2\) | (4.1, ohne Anker) | lipschitz (nur in der Lösung, nicht gefragt) | teilweise → Befund 2 |
| Satz 3.1 Folgenkriterium, Aussage | `satz-3.1` | sequence-statement, sequence-domain-quiz, countersequence-card, anki-1637508346435 | ja |
| Satz 3.1 Beweis „⇒“ | `satz-3.1` | sequence-forward (B), sequence-full-proof (B), anki-1635953605493 (B) | ja |
| Satz 3.1 Beweis „⇐“ (Gegenfolge mit δ=1/n) | `satz-3.1` | sequence-negation-quiz, sequence-backward (B), sequence-full-proof (B), anki-1635953605493 (B) | ja |
| Satz 3.2 Verkettung, Aussage | `satz-3.2` | composition-statement, composition-quiz | ja |
| Satz 3.2 Beweis | `satz-3.2` | composition-proof (B) | ja |
| Lernbeispiel Polynome sind stetig | (4.1, ohne Anker) | polynomial-proof (B), anki-1635953527220 (Spezialfall) | ja |
| (Transfer: Einschränkung des Definitionsbereichs) | `stetigkeit-und-folgenkriterium` | transfer-01 | Zusatz |
| Def. 28 Gleichmäßige Konvergenz | `def-28` | uniform-definition | ja (Anker → Befund 4) |
| Satz 3.3 Gleichmäßiger Grenzwert stetiger Funktionen | `satz-3.3` | uniform-limit-proof (B), vo-4-2-punktweiser-grenzwert (Gegenbeispiel punktweise) | ja |
| Satz 3.4 Weierstraßscher Majorantentest | `satz-3.4` | weierstrass-test-proof (B) | ja |
| Bem. 11 Stetigkeit der Summe bei stetigen \(f_n\) | `bem-11` | vo-4-2-stetige-funktionenreihe (B) | ja |
| Bem. 12 Stetigkeit von Potenzreihen auf \((-R,R)\) | `bem-12` | power-series-continuity (B) | ja (Anker → Befund 5, Begründung → Befund 11) |
| Satz 3.5 Nullstellensatz | `satz-3.5` | zero-theorem (B), anki-1635953878573 (B) | ja |
| Satz 3.6 Zwischenwertsatz | `satz-3.6` / `satz:zws` | intermediate-value-theorem (B), anki-1635953822171 (B) | ja |
| Lernbeispiel Existenz und Eindeutigkeit der ℓ-ten Wurzel (Bernoulli, ZWS) | (4.3, ohne Anker) | intermediate-value-theorem (nur Zusatzabsatz der Lösung, ohne Bernoulli-Schritt, nicht gefragt) | teilweise → Befund 1 |
| Def. 29 Kompakte Menge, BWE | `def-29` | vo-4-4-kompaktheit-bwe | ja |
| Satz 3.7 Beschränktheit | `satz-3.7` | bounded-on-compact (B) | ja |
| Satz 3.8 Minimum und Maximum | `satz-3.8` | extreme-value-theorem (B) | ja |
| Bem. vor Def. 30: δ hängt von ε und \(x_0\) ab | (4.4, ohne Anker) | uniform-continuity-definition, delta-dependence | ja |
| Def. 30 Gleichmäßige Stetigkeit | `def-30` | uniform-continuity-definition, anki-1635953664726 | ja (Anker → Befund 6) |
| Satz 3.9 Gleichmäßige Stetigkeit auf Kompakta | `satz-3.9` | heine-cantor-proof (B), vo-4-4-heine-cantor-gegenpaare (B), anki-1635953573494 (B) | ja |
| Bem. 13 \(f([a,b])=[f(x_{\min}),f(x_{\max})]\) | `bem-13` | vo-4-4-bild-eines-intervalls (B) | ja |
| Bem. 14 Stetige Bilder kompakter Mengen | `bem-14` | compact-image-proof (B) | ja (Anker → Befund 7) |
| Satz 3.10 Fundamentalsatz der Algebra | `satz-3.10` / `satz:fda` | algebra-fundamental-statement, vo-4-5-fundamentalsatz-vollstaendig (B) | ja |
| Lemma 5 \(\lvert P\rvert\) hat ein Minimum | `lem-5` | algebra-minimum-proof (B), vo-4-5-fundamentalsatz-vollstaendig (B) | ja (Anker → Befund 8) |
| Lemma 6 Minimalstelle ist Nullstelle | `lem-6` | algebra-zero-proof (B), vo-4-5-richtung-und-rest, vo-4-5-fundamentalsatz-vollstaendig (B) | ja (Anker → Befund 9) |
| Beweis von Satz 3.10 aus Lemma 5 und 6 | `satz-3.10` | algebra-fundamental-statement, vo-4-5-fundamentalsatz-vollstaendig (B) | ja |

### Kapitel 5 Funktionsgrenzwerte und Exponentialfunktion

| Element | Anker | Frage-IDs | gedeckt |
|---|---|---|---|
| Frage der stetigen Fortsetzung in \(x_0\notin U\) | `funktionsgrenzwerte` | vo-5-1-grenzwert-fortsetzung | ja |
| Def. 31 Häufungspunkt einer Menge | `def-31` | vo-5-1-haeufungspunkt-menge | ja |
| Bem. 15 Folgencharakterisierung; abgeschlossen ⇒ HP ∈ U | `bem-15` | vo-5-1-haeufungspunkt-menge (B) | ja |
| Bem. 16 Eindeutigkeit des Grenzwerts | `bem-16` | vo-5-1-eindeutigkeit-grenzwert (B) | ja |
| Def. 32 Grenzwert einer Funktion | `def-32` | vo-5-1-grenzwert-fortsetzung | ja |
| Bem. 17 Folgenkriterium für Funktionsgrenzwerte | `bem-17` | vo-5-1-folgenkriterium-grenzwert (B) | ja |
| Satz 3.11 Cauchy-Kriterium für Funktionsgrenzwerte | `satz-3.11` | vo-5-1-cauchy-grenzwert (B, beide Richtungen) | ja |
| Beispiel Binomialreihe \(\lim_{x\to0}(B_s(x)-1)/x=s\) | (5.1, ohne Anker) | vo-5-1-binomialquotient-x (B) | ja |
| Bem. 18 \(B_s(x)=(1+x)^s\) für \(s\in\mathbb Q\) | `bem-18` | vo-5-1-binomialreihe-rational (B) | ja |
| Fixes \(x\), variables \(s\): \(\lim_{s\to0}(B_s(x)-1)/s\) mit Satz 3.4 | (5.1, ohne Anker) | vo-5-1-binomialquotient-s (B) | ja |
| Bem. 19 und einseitige Grenzwerte | `bem-19` | vo-5-2-einseitige-definition, anki-1635954410576 | ja |
| Uneigentliche Grenzwerte (\(x\to a\), \(x\to a+\), \(x\to+\infty\)) | `einseitige-und-uneigentliche-grenzwerte` | vo-5-2-grenzwert-varianten, anki-1635954376744, anki-1635954426667, anki-1635954448671, anki-1635954470858 | ja |
| (Zweiseitiger Grenzwert ⇔ beide einseitigen gleich) | – | vo-5-2-zwei-seiten | Zusatz, nicht im Skriptum |
| Bem. 20 Summen-/Differenzenregel | `bem-20` | vo-5-2-summenregel (B) | ja |
| Potenzen \(a^n\), \(a^{-n}\), \(a^{p/q}\), Additionsregel | `elementare-funktionen-die-exponentialfunktion` | vo-5-3-ganzzahlige-rationale-potenzen | ja |
| Bemerkung: reelle Exponenten über Folgen mühsam, komplex unmöglich | (5.3, ohne Anker) | – | nein (reine Motivation, nicht zentral → Hinweis 14) |
| Funktionalgleichung: \(f\ne0\) überall, \(f(0)=1\), Lipschitz bei 0 ⇒ überall stetig | (5.3, ohne Anker) | vo-5-3-funktionalgleichung-normierung (B) | ja |
| Satz 3.12 Charakterisierung der Exponentialfunktion, Aussage | `satz-3.12` | vo-5-3-exp-charakterisierung, anki-1635954559958 (Spezialfall \(C=1\)) | ja |
| Satz 3.12 Beweis Eindeutigkeit | `satz-3.12` | vo-5-3-exp-eindeutigkeit (B) | ja |
| Satz 3.12 Beweis Existenz | `satz-3.12` | vo-5-3-exp-existenz (B) | ja |

Fazit: Alle Definitionen, Sätze, Lemmata und Bemerkungen von Kapitel 4 und 5 sind samt Beweis
abgefragt. Nur ein Lernbeispiel (ℓ-te Wurzel) fehlt als eigene Frage, ein zweites (\(x^2\)) steht
nur in einer Lösung. `voSection` stimmt bei allen 72 Einträgen mit dem Abschnitt des abgefragten
Elements überein. Sechs Einträge der Hauptdateien und mehrere Altfragen verweisen nur auf den
Abschnittsanker, obwohl es einen genaueren Elementanker gibt (Befunde 4–10).

## Befunde

### 1. [Fehler] analysis-1-4-vertiefung.json · (neu) vo-4-3-wurzel-existenz · fehlende Frage
**Befund:** Das Lernbeispiel „Existenz der ℓ-ten Wurzel“ in § 4.3 (nach `satz-3.6`) wird nicht
abgefragt: „Sei \(a>0\), \(\ell\in\mathbb N\) und \(f(x)=x^\ell-a\). Dann ist \(f(0)=-a<0\) und nach
Bernoulli \(f(1+a)=(1+a)^\ell-a\ge1+\ell a-a\ge1>0\). … Eindeutigkeit (unter den \(\xi\ge0\)) …“.
Es steht nur als Zusatzabsatz in der Lösung von `intermediate-value-theorem` („Für \(c>0\) und
\(\ell\ge1\) hat \(g(x)=x^\ell-c\) an \(0\) und \(1+c\) verschiedene Vorzeichen“). Dort fehlt der
Bernoulli-Schritt, und die Frage verlangt das Beispiel nicht, sodass niemand es übt. Die Wurzel aus
dem ZWS ist eine Standardanwendung. § 5.3 baut darauf auf (\(a^{p/q}\) als positive Wurzel). Die Frage
`vo-1-2-positive-wurzel-schachtelungen` aus Kapitel 1 nutzt Intervallschachtelungen, nicht den ZWS.
**Korrektur:** Neuen Eintrag am Ende von `analysis-1-4-vertiefung.json` anfügen (KaTeX geprüft,
25 Formeln rendern):

```json
{
  "id": "vo-4-3-wurzel-existenz",
  "voSection": "4.3",
  "type": "proof",
  "title": "Existenz und Eindeutigkeit der ℓ-ten Wurzel",
  "source": "nullstellensatz-und-zwischenwertsatz",
  "sourceLabel": "§ 4.3 der VO-Mitschrift · Lernbeispiel",
  "question": "Sei \\(a>0\\) und \\(\\ell\\in\\mathbb N\\). Beweise mit dem Zwischenwertsatz, dass es genau ein \\(\\xi\\ge0\\) mit \\(\\xi^\\ell=a\\) gibt. Auf welchem Intervall wendest du den Satz an, und wie zeigst du, dass die Hilfsfunktion am rechten Rand positiv ist?",
  "hints": [
    "Betrachte \\(f(x)=x^\\ell-a\\). Der linke Rand ist \\(0\\). Suche einen rechten Rand, der nur von \\(a\\) abhängt.",
    "Schätze \\((1+a)^\\ell\\) mit der Bernoulli-Ungleichung nach unten ab. Für die Eindeutigkeit vergleiche zwei Lösungen \\(0\\le\\xi_1<\\xi_2\\)."
  ],
  "solution": [
    "Setze \\(f(x)=x^\\ell-a\\). Als Polynom ist \\(f\\) stetig. Es gilt \\(f(0)=-a<0\\), und nach der Bernoulli-Ungleichung ist",
    "\\[f(1+a)=(1+a)^\\ell-a\\ge1+\\ell a-a=1+(\\ell-1)a\\ge1>0.\\]",
    "Der Zwischenwertsatz auf \\([0,1+a]\\) mit \\(y=0\\) liefert ein \\(\\xi\\in[0,1+a]\\) mit \\(f(\\xi)=0\\), also \\(\\xi^\\ell=a\\).",
    "Eindeutigkeit unter den \\(\\xi\\ge0\\): Gäbe es zwei Lösungen \\(0\\le\\xi_1<\\xi_2\\), so wäre wegen der strengen Monotonie von \\(x\\mapsto x^\\ell\\) auf \\([0,\\infty)\\) dann \\(a=\\xi_1^\\ell<\\xi_2^\\ell=a\\), ein Widerspruch."
  ],
  "checks": [
    "Stetigkeit von \\(f\\) und die Vorzeichen an beiden Rändern werden begründet.",
    "Der Wert am rechten Rand \\(1+a\\) wird mit der Bernoulli-Ungleichung abgeschätzt.",
    "Die Eindeutigkeit wird für nichtnegative Lösungen behauptet und begründet."
  ]
}
```

Optional danach den dritten Lösungsabsatz von `intermediate-value-theorem` („Dieselbe Verschiebung
gibt das VO-Argument für positive Wurzeln …“) streichen oder auf einen Satz kürzen, der auf die
neue Frage verweist. So steht das Beispiel nicht doppelt da.

### 2. [Verbesserung] analysis-1-4-1.json · lipschitz · question, checks
**Befund:** Das Lernbeispiel nach `def-27` („Für \(x,y\in[-1,1]\) gilt \(\lvert x^2-y^2\rvert=\lvert x-y\rvert\cdot\lvert x+y\rvert\le2\lvert x-y\rvert\). Also ist \(f\) Lipschitz-stetig mit \(L=2\)“)
steht nur im letzten Lösungsabsatz von `lipschitz`. Die Frage verlangt es nicht, und kein Prüfpunkt
fragt es ab. Das `sourceLabel` „Definition 27 und Lernbeispiel“ verspricht es aber.
**Korrektur:** `question` ersetzen durch:
`"Was bedeutet Lipschitz-Stetigkeit auf U? Wie leitest du daraus Stetigkeit in \\(x_{0}\\) her, auch wenn \\(L = 0\\) ist? Zeige außerdem, dass \\(f(x)=x^{2}\\) auf \\([-1, 1]\\) Lipschitz-stetig ist, und gib eine Konstante L an."`
und in `checks` ergänzen:
`"Für \\(x^{2}\\) auf \\([-1, 1]\\) wird \\(|x + y| \\le 2\\) begründet und \\(L = 2\\) angegeben."`

### 3. [Verbesserung] analysis-1-4-rest.json · intermediate-value-theorem · solution
**Befund:** Der dritte Absatz behandelt das Wurzel-Beispiel, nennt aber keinen Grund für
\(g(1+c)>0\). Das Skriptum begründet es mit Bernoulli: „\(f(1+a)=(1+a)^\ell-a\ge1+\ell a-a\ge1>0\)“.
Wird Befund 1 umgesetzt, erledigt sich das (Absatz kürzen). Sonst:
**Korrektur:** Den Satz „Für \(c>0\) und \(\ell\ge1\) hat \(g(x)=x^\ell-c\) an \(0\) und \(1+c\) verschiedene Vorzeichen.“ ersetzen durch
`"Für \\(c>0\\) und \\(\\ell\\ge1\\) ist \\(g(x)=x^\\ell-c\\) mit \\(g(0)=-c<0\\) und nach Bernoulli \\(g(1+c)\\ge1+(\\ell-1)c>0\\)."`

### 4. [Verbesserung] analysis-1-4-rest.json · uniform-definition · source
**Befund:** `source` ist `gleichmäßige-konvergenz` (Abschnitt). Die Frage fragt genau Definition 28
ab, die einen eigenen Anker `def-28` hat. Der Abschnittsanker ist nicht falsch, aber der Link
springt nicht zur Definition.
**Korrektur:** `"source": "def-28"`

### 5. [Verbesserung] analysis-1-4-rest.json · power-series-continuity · source
**Befund:** `source` ist `gleichmäßige-konvergenz`. Abgefragt wird Bemerkung 12 (Stetigkeit von
Potenzreihen) mit Anker `bem-12`.
**Korrektur:** `"source": "bem-12"`, `"sourceLabel": "§ 4.2 · Bemerkung 12"`

### 6. [Verbesserung] analysis-1-4-rest.json · uniform-continuity-definition · source
**Befund:** `source` ist `stetige-funktionen-auf-kompakten-mengen`. Abgefragt wird Definition 30 mit
Anker `def-30`.
**Korrektur:** `"source": "def-30"`

### 7. [Verbesserung] analysis-1-4-rest.json · compact-image-proof · source
**Befund:** `source` ist `stetige-funktionen-auf-kompakten-mengen`. Abgefragt wird Bemerkung 14
(„Stetige Bilder kompakter Mengen“) mit Anker `bem-14`.
**Korrektur:** `"source": "bem-14"`, `"sourceLabel": "§ 4.4 · Bemerkung 14"`

### 8. [Verbesserung] analysis-1-4-rest.json · algebra-minimum-proof · source
**Befund:** `source` ist `fundamentalsatz-der-algebra`. Abgefragt wird Lemma 5 („\(\lvert P(z)\rvert\)
hat auf \(\mathbb C\) ein Minimum“) mit Anker `lem-5`. Der `sourceLabel` lautet bereits
„§ 4.5 · Erstes Lemma“.
**Korrektur:** `"source": "lem-5"`

### 9. [Verbesserung] analysis-1-4-rest.json · algebra-zero-proof · source
**Befund:** `source` ist `fundamentalsatz-der-algebra`. Abgefragt wird Lemma 6 mit Anker `lem-6`.
Der Parallel-Eintrag `vo-4-5-richtung-und-rest` nutzt bereits `lem-6`.
**Korrektur:** `"source": "lem-6"`

### 10. [Verbesserung] altfragen-anki.json · mehrere IDs · source
**Befund:** Alle 17 Altfragen zu Kapitel 4/5 verweisen auf Abschnittsanker. Diese treffen den
Abschnitt richtig, für folgende Einträge gibt es aber einen genauen Elementanker:
**Korrektur:**
- anki-1635953503167, anki-1635953725009, anki-1635953764071 (Stetigkeit im Punkt / auf Intervall): `"source": "def-27"`
- anki-1635953605493 (Folgenkriterium beweisen), anki-1637508346435 (Folgenkriterium formulieren): `"source": "satz-3.1"`
- anki-1635953878573 (Nullstellensatz mit Beweis): `"source": "satz-3.5"`
- anki-1635953822171 (Zwischenwertsatz mit Beweis): `"source": "satz-3.6"`
- anki-1635953664726 (Gleichmäßige Stetigkeit definieren): `"source": "def-30"`
- anki-1635953573494 (Gleichmäßige Stetigkeit auf kompaktem Intervall): `"source": "satz-3.9"`
- anki-1635954410576 (Rechtsseitiger Grenzwert): `"source": "bem-19"` (optional, Definition steht direkt danach ohne eigenen Anker)

### 11. [Verbesserung] analysis-1-4-rest.json · power-series-continuity · solution
**Befund:** Die Lösung behauptet „Auf \(|x| \le r < R\) gilt \(|a_{n}x^{n}| \le |a_{n}|r^{n}\), und
die Reihe der Majoranten konvergiert“, nennt aber keinen Grund. Gerade das ist der Kern des
Arguments. Das Skriptum (`bem-12`): „Für jedes \(0<r<R\) konvergiert \(\sum\lvert a_n\rvert r^n\)
(Satz 2.24)“, also absolute Konvergenz im Inneren des Konvergenzkreises.
**Korrektur:** Im ersten Lösungsabsatz „und die Reihe der Majoranten konvergiert“ ersetzen durch
`"und \\(\\sum_{n}|a_{n}|r^{n}\\) konvergiert, weil eine Potenzreihe im Inneren ihres Konvergenzkreises absolut konvergiert (Satz 2.24, \\(r<R\\))"`
und in `checks` ergänzen: `"Die Konvergenz der Majorante wird mit der absoluten Konvergenz für \\(r<R\\) begründet."`

### 12. [Hinweis] analysis-1-4-vertiefung.json · vo-4-4-kompaktheit-bwe · type, question
**Befund:** Der Eintrag ist eine `card`, verlangt aber „Beweise auch die Rückrichtung“. Die
Rückrichtung (BWE ⇒ beschränkt und abgeschlossen) steht nicht im Skriptum. `def-29` sagt nur „Dann
hat \(K\) die Bolzano–Weierstraß-Eigenschaft“. Inhaltlich stimmt der Beweis.
**Korrektur (optional):** Entweder `"type": "proof"`, oder den Satz „Beweise auch die Rückrichtung,
wenn jede Folge eine Teilfolge mit Grenzwert in der Menge hat.“ als „(Zusatz, nicht im Skriptum)“
kennzeichnen.

### 13. [Hinweis] altfragen-anki.json · anki-1635954391603 · source/voSection
**Befund:** Der uneigentliche Grenzwert für komplexe Werte (\(|f(x)|>R\)) kommt im Skriptum § 5.2
nicht vor. Dort gibt es nur reelle \(\pm\infty\). Die Lösung kennzeichnet ihn als „historische
komplexe Fassung“, das ist in Ordnung. Ebenso geht `vo-5-2-zwei-seiten` (zweiseitiger Grenzwert ⇔
beide einseitigen gleich) über das Skriptum hinaus und ist korrekt. Kein Handlungsbedarf, nur
zur Kenntnis.

### 14. [Hinweis] (keine Datei) · § 5.3 Motivation reeller Exponenten
**Befund:** Die Bemerkung in § 5.3, reelle Exponenten über rationale Folgen \(p_n/q_n\to x\) seien
„nur mühsam“ und komplexe gingen so nicht, ist nicht abgefragt. Sie motiviert nur die
Funktionalgleichung und enthält keine eigene Aussage mit Beweis. Eine eigene Frage ist nicht nötig.
Man könnte sie als Satz in die Lösung von `vo-5-3-ganzzahlige-rationale-potenzen` aufnehmen.
