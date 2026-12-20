# Fachprüfung · Kapitel 1 · Runde 2

Geprüft: `docs/learn/content/analysis-1-1-vo-a.json` (25 Einträge, §§ 1.1–1.3) und `docs/learn/content/analysis-1-1-vo-b.json` (19 Einträge, §§ 1.4–1.6), zusammen 44 Einträge, jeweils Frage, Hinweise, Lösung, Prüfpunkte, Quelle, Abschnitt, bei den 7 Quizzen alle Optionen, Feedbacks und `correct`. Grundlage: `review/skriptum/kapitel-1.md` (§§ 1.1–1.6 vollständig), Diff seit `ae85cdd`, `review/runde-1/korrektur-kap1.md`. Prüfskript: `334 Einträge, 334 IDs, 59 Abschnitte` / `Keine Fehler`.
Ergebnis: 0 Fehler, 6 Verbesserungen, 3 Hinweise

Nachgerechnet und ohne Befund: alle 7 Quizze (genau eine Option richtig, `correct` stimmt: 2, 1, 3, 1 in vo-a; 2, 0, 3 in vo-b; alle Feedbacks sachlich richtig), die Halbierungstabelle für \(\sqrt2\), das Beispiel \(x=\frac{-1+\min\{i',2\}}2\) in `vo-1-2-sup-inf-konventionen` (liegt in \((-1,2]\) und ist \(<i'\)), Cardano-Beispiel (\(\Delta=5\), \((y-1)(y^2+y+4)\)), die drei Schritte der Polynomdivision (\(d=5x^2+42x+279\), \(r=1825x-832\)), \(x^3-3x+2=(x-1)^2(x+2)\), Pascal-Rechnung, Vandermonde \(3+6+1=10\), alle Partialbruchkoeffizienten einschließlich der Probe \(A+B+D=3\), die Kopplungs- und Sonderfälle in `vo-1-4-cardano-ansatz`, die Realitäts- und Konjugationsaussage in `vo-1-6-partialbruch-induktion`. Durch die Korrekturen aus Runde 1 sind keine neuen mathematischen Fehler entstanden.

Abdeckung: Jede Definition (1–9), jeder Satz (1.1–1.9 sowie Division mit Rest, Fundamentalsatz, binomischer Lehrsatz, Vandermonde), Lemma 1, alle Beweise, alle Bemerkungen (1–4) und alle Lernbeispiele (Brüche vergleichen, Bernoulli bei negativem \(x\), Halbierungen für \(\sqrt2\), Mini-Beispiel \((-1,2]\), \(0{,}32/0{,}34\), Ziffernverschränkung, Binärziffern \(5/8\), \(\sqrt{3+4i}\), Cardano \(y^3+3y-4\), Polynomdivision, doppelte Nullstelle, zwei Kugelgruppen, drei Partialbruchbeispiele) haben eine passende Frage. Fehlende Fragen zu zentralen Aussagen: keine. Kleinere Textstellen ohne eigene Abfrage siehe Hinweis 9.

## Befunde

### 1. [Verbesserung] analysis-1-1-vo-a.json · vo-1-1-angeordneter-koerper · solution[2]
**Befund:** Die Frage verlangt seit Runde 1 ausdrücklich „Warum kehrt sich eine Ungleichung beim Multiplizieren mit einer negativen Zahl um“, und checks[2] verlangt, dass die Umkehr „begründet“ wird. Die Lösung zeigt nur \((-x)y=-xy<0\) und schließt dann mit „Deshalb kehrt sich … die Richtung um.“ Der Schritt von der Vorzeichenregel zur Ungleichung \(a<b,\ c<0\Rightarrow ac>bc\) fehlt. Das Skriptum ([#def-1]) nennt ihn ebenfalls nur als Satz („Beim Multiplizieren einer Ungleichung mit einer negativen Zahl kehrt sich die Richtung um.“). Wer die Karte mit checks[2] selbst bewertet, findet die verlangte Begründung in der Lösung nicht.
**Korrektur:** Letzten Satz von solution[2] ersetzen durch:
`"Ist \\(a<b\\) und \\(c<0\\), so sind \\(b-a>0\\) und \\(-c>0\\). Nach der Vorzeichenregel ist \\(c(b-a)=-\\bigl((-c)(b-a)\\bigr)<0\\), also \\(cb<ca\\). Beim Multiplizieren einer Ungleichung mit einer negativen Zahl kehrt sich die Richtung also um."`

### 2. [Verbesserung] analysis-1-1-vo-a.json · vo-1-2-schachtelung-aus-supremum · solution[1] (und question)
**Befund:** Satz 1.5 ([#satz-1.5]) ist eine Äquivalenz: „Die Existenz von Supremum und Infimum für die betreffenden nichtleeren beschränkten Mengen ist äquivalent zu (V).“ Der Eintrag beweist korrekt die Rückrichtung, nennt aber weder in Frage noch Lösung, dass zusammen mit Satz 1.4 die Äquivalenz entsteht. Der Satz selbst wird damit nirgends formuliert abgefragt; ein Lerner kennt am Ende nur die Beweisrichtung.
**Korrektur:** An solution[1] anhängen:
`" Zusammen mit Satz 1.4, der aus (V) die Existenz von Supremum und Infimum liefert, ergibt das Satz 1.5: Für nichtleere beschränkte Mengen ist die Existenz von Supremum und Infimum äquivalent zu (V)."`
Optional an die Frage anhängen: `" Welche Äquivalenz ergibt sich zusammen mit Satz 1.4?"` und als checks[2]: `"Beide Richtungen von Satz 1.5 werden zugeordnet: (V) ⇒ Supremum/Infimum ist Satz 1.4, die Umkehrung ist dieser Beweis."`

### 3. [Verbesserung] analysis-1-1-vo-a.json · vo-1-3-dichtheit-rational · solution[0]
**Befund:** „Die Menge \(\{k\in\mathbb Z:k>nx\}\) ist nichtleer und nach unten beschränkt.“ Die Begründung fehlt. Das Skriptum ([#satz-1.6]) sagt: „Die Menge ist aufgrund von Archimedes nichtleer und nach unten beschränkt.“ Gerade hier ist Archimedes nötig: \(nx\) ist reell, und Satz 1.2 braucht im Beweis eine *ganze* Zahl unterhalb aller Elemente. Die Frage betont „Beweise mit dem archimedischen Axiom“, die Lösung nutzt es aber nur für \(n(y-x)>1\).
**Korrektur:** solution[0] ersetzen durch:
`"Wähle nach Archimedes \\(n\\in\\mathbb N\\) mit \\(n(y-x)>1\\). Setze \\(L=\\{k\\in\\mathbb Z:k>nx\\}\\). Nach Archimedes gibt es \\(k\\in\\mathbb N\\) mit \\(k>nx\\), also ist \\(L\\) nichtleer, und ein \\(j\\in\\mathbb N\\) mit \\(j>-nx\\), also ist \\(-j\\) eine ganze untere Schranke von \\(L\\). Satz 1.2 liefert \\(m=\\min L\\)."`
checks[0] ergänzen: `"Archimedes liefert die Längenungleichung sowie Nichtleere und untere Schranke von \\(L\\)."`

### 4. [Verbesserung] analysis-1-1-vo-b.json · vo-1-4-cardano-ansatz · solution[3]
**Befund:** Das Skriptum ([#komplexe-zahlen], nach den Formeln für \(y_1,y_2,y_3\)) hat zwei Aussagen: „Bei reellen Koeffizienten und \(\Delta\ge0\) können reelle Kubikwurzeln gewählt werden. Für \(\Delta<0\) treten bei drei verschiedenen reellen Wurzeln komplexe Zwischenwerte auf (casus irreducibilis).“ solution[3] enthält nur den zweiten Teil. Der erste ist für das Verständnis der Kopplung wichtig (bei \(\Delta\ge0\) ist die Kopplung \(uv=-p/3\) für die reellen Kubikwurzeln automatisch erfüllt) und wird im Beispiel `vo-1-4-cardano-beispiel` („Mit den reellen Kubikwurzeln …“) stillschweigend benutzt. Außerdem nennt die Lösung \((q/2)^2+(p/3)^3\) „Diskriminante“, das Skriptum nur \(\Delta\); die Diskriminante der Kubik ist \(-108\Delta\). Das ist im Cardano-Kontext üblich, aber besser an die Notation des Skriptums anpassen.
**Korrektur:** solution[3] ersetzen durch:
`"Sei \\(\\Delta=(q/2)^2+(p/3)^3\\). Bei reellen Koeffizienten und \\(\\Delta\\ge0\\) sind \\(u^3,v^3\\) reell. Wählt man die reellen Kubikwurzeln, ist \\(uv\\) die reelle Kubikwurzel von \\(-(p/3)^3\\), also gilt die Kopplung \\(uv=-p/3\\) von selbst. Für \\(\\Delta<0\\) treten komplexe Zwischenwerte auf, obwohl die drei Nullstellen reell und verschieden sind (casus irreducibilis)."`

### 5. [Verbesserung] analysis-1-1-vo-b.json · vo-1-5-vandermonde-beispiel · question
**Befund:** Die Frage lautet „Werte \(\sum_{\ell=0}^{2}\binom2\ell\binom3{2-\ell}\) aus. Welche Zahl ergibt sich, und was zählen die Summanden?“ Die Optionen 0 und 3 sprechen dann von „Kugeln aus der ersten Gruppe“, die in der Frage nicht vorkommen. Das Lernbeispiel im Skriptum (nach [#def-9], „Zwei Kugeln aus zwei Gruppen“) legt die Gruppen fest. Ohne diese Angabe muss man die Deutung aus den Optionen erraten; die Unterscheidung von Option 0 (\(1,6,3\)) und Option 3 (\(3,6,1\)) hängt aber gerade davon ab, welche Gruppe „die erste“ ist.
**Korrektur:** question ersetzen durch:
`"Aus einer ersten Gruppe von \\(2\\) Kugeln und einer zweiten Gruppe von \\(3\\) Kugeln werden zusammen \\(2\\) Kugeln ausgewählt. Werte \\(\\sum_{\\ell=0}^{2}\\binom2\\ell\\binom3{2-\\ell}\\) aus. Welche Zahl ergibt sich, und was zählen die Summanden?"`

### 6. [Verbesserung] analysis-1-1-vo-b.json · vo-1-6-partialbruch-beispiele · solution[0], solution[1]
**Befund:** Die Frage verlangt „Zerlege in Partialbrüche“. In (a) und (b) endet die Lösung bei den Koeffizienten (\(A=-4,\ B=5\) bzw. \(A=-\tfrac52,\ B=\tfrac15,\ D=\tfrac{53}{10}\)); die Zerlegung selbst steht nur in (c). Das Skriptum ([#rationale-funktionen-und-partialbrüche]) gibt alle drei Endergebnisse an. Wer zur Selbstkontrolle die fertige Zerlegung vergleicht, findet sie nicht.
**Korrektur:** An solution[0] anhängen: `" Also \\(\\frac{x+3}{(x-1)(x-2)}=-\\frac4{x-1}+\\frac5{x-2}\\)."`
An solution[1] anhängen: `" Also \\(\\frac{3x^2-7x+5}{(x+1)(x-2)(x+3)}=-\\frac5{2(x+1)}+\\frac1{5(x-2)}+\\frac{53}{10(x+3)}\\)."`
(Probe bei \(x=0\): links \(-\tfrac56\), rechts \(-\tfrac52-\tfrac1{10}+\tfrac{53}{30}=-\tfrac56\).)

### 7. [Hinweis] analysis-1-1-vo-b.json · vo-1-4-quadratwurzel-komplex · solution[0], solution[1]
**Befund:** solution[0] endet mitten im Satz („Damit sind“), die Formel steht als eigener Absatz solution[1]. In der App erscheinen das als zwei Absätze; der Satz ist zerrissen.
**Korrektur:** solution[0] und solution[1] zu einem Absatz zusammenführen:
`"Es gilt \\(x^2-y^2=a\\) und \\(2xy=b\\). Aus \\(z^2\\overline z^{\\,2}=w\\overline w\\) folgt \\(x^2+y^2=\\sqrt{a^2+b^2}\\). Addieren und Subtrahieren ergibt \\[x^2=\\frac{\\sqrt{a^2+b^2}+a}{2},\\qquad y^2=\\frac{\\sqrt{a^2+b^2}-a}{2}.\\]"`
(Achtung: Die Indizes der folgenden Absätze verschieben sich; das betrifft nur `solution`, nicht den Lernstand.)

### 8. [Hinweis] analysis-1-1-vo-a.json · vo-1-1-bernoulli-geometrische-nullfolge · question
**Befund:** „Leite daraus ab, dass \(q^n\to0\) für \(|q|<1\).“ In Runde 1 wurde in `vo-1-2-supremum-schachtelung` „Längen gehen gegen 0“ bewusst ersetzt, weil Grenzwerte erst in Kapitel 2 kommen (korrektur-kap1, mathe-kap1#7). Das Skriptum ([#lem-1]) formuliert hier ebenfalls ohne Grenzwert: „Die rechte Seite wird kleiner als jedes vorgegebene \(\varepsilon>0\).“ Die Lösung ist bereits in dieser \(\varepsilon\)-Form; nur die Frage benutzt das Pfeilsymbol.
**Korrektur:** Im Fragetext ersetzen: `"Leite daraus ab, dass \\(|q^n|\\) für \\(|q|<1\\) kleiner als jedes vorgegebene \\(\\varepsilon>0\\) wird, sobald \\(n\\) groß genug ist."`

### 9. [Hinweis] beide Dateien · Abdeckung kleiner Textstellen
**Befund:** Drei kurze Stellen des Skriptums ohne eigenen Satz- oder Bemerkungsstatus werden nirgends abgefragt: (a) die Intervallschreibweisen \((a,b),[a,b],(a,b],[a,b),[a,\infty),(-\infty,b]\) am Anfang von [#reelle-zahlen-und-vollständigkeit]; (b) „Mit Archimedes gilt außerdem für \(x\neq0\): \(\exists n\in\mathbb N:\ n\lvert x\rvert>1\)“ am Ende von [#def-3]; (c) reell- und komplexwertige Funktionen mit punktweisen Operationen und \((f/g)(x)\) nur für \(g(x)\ne0\) am Anfang von [#polynome-und-der-binomische-lehrsatz]. Das ist Notation bzw. ein Einzeiler; eine eigene Frage ist nicht nötig.
**Korrektur:** optional (b) als Satz an solution[1] von `vo-1-1-archimedisch-rational` anhängen: `" Ebenso gibt es zu \\(x\\ne0\\) ein \\(n\\in\\mathbb N\\) mit \\(n|x|>1\\): Wende das Axiom auf \\(1/|x|\\) an."` Für (a) und (c) keine Änderung nötig.
