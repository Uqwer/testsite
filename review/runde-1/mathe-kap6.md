# Mathematische Korrektheit · Kapitel 6 · Runde 1

Geprüft: analysis-1-6-vo-a.json (15 Einträge), analysis-1-6-vo-b.json (18), analysis-1-6-vo-c.json (16),
analysis-1-6-vo-d.json (20), zusammen 69 Einträge (nur `card`/`proof`, kein Quiz). Feld für Feld
gegen Skriptum Kapitel 6, Abschnitte 6.1–6.24 (review/skriptum/kapitel-6.md). Alle Rechnungen
nachgerechnet (u. a. 7/45, 120/119, 28561, 333/106, 355/113, Hyperbelgleichung, Areaformeln,
Leibniz-Schranken, Binomialreihen-Majorante). `node tools/check-learn-content.mjs`: keine Fehler.
Ergebnis: 1 Fehler, 11 Verbesserungen, 4 Hinweise

Hinweis zum Gesamtbild: Die übrigen Einträge sind mathematisch korrekt. Quantoren, Voraussetzungen,
Definitionsbereiche, Ungleichungsrichtungen, Indexgrenzen und die Konventionen des Skriptums
(Arg in [0,2π) in 6.10, Hauptzweig mit Arg in (−π,π) ab 6.13, arccos/arcsin/arctan-Intervalle,
Arcosh/Arsinh/Artanh/Arcoth) passen.

## Befunde

### 1. [Fehler] analysis-1-6-vo-c.json · vo-6-10-wurzel-fundamentalsatz · question, solution
**Befund:** Die Frage spricht von einem „normierten Polynom“, die Lösung vom „führenden Term“.
Beide Wörter haben eine feste Standardbedeutung, die hier nicht gemeint ist: „normiert“ heißt
Leitkoeffizient 1, „führender Term“ ist der Term **höchsten** Grades. Im Skriptum
(kapitel-4.md, Beweis des Lemmas zu Satz 3.10; Verweis in [#bem-48]) ist dagegen
\(p(w)=P(z_0+w)/P(z_0)\) mit **\(p(0)=1\)** gemeint, und \(bw^k\) ist der Term **niedrigster**
nichtkonstanter Ordnung: „\(p(w)=1+bw^k+\text{Terme höherer Ordnung}\)“. Gelesen mit der
Standardbedeutung ist der Satz „Damit wird der führende Term … negativ reell und kann den Betrag
für hinreichend kleine Schritte verkleinern“ falsch: Für kleine \(t\) dominiert gerade der
Term niedrigster Ordnung, und die Verkleinerung von \(|p|\) unter 1 funktioniert nur, weil der
konstante Term 1 ist.
**Korrektur:**
- `question`: `"Im Beweis des Fundamentalsatzes betrachtet man \\(p(w)=P(z_0+w)/P(z_0)\\) mit \\(p(0)=1\\), also \\(p(w)=1+bw^k+\\text{Terme höherer Ordnung}\\) mit \\(b\\ne0\\) und \\(k\\ge1\\). Welche Gleichung muss die Richtung \\(\\alpha\\) erfüllen, damit bei \\(w=\\alpha t\\) (mit \\(t>0\\)) der Term \\(bw^k\\) zu \\(-t^k\\) wird? Warum kann man diese Richtung wählen?"`
- `hints[0]`: `"Der niedrigste nichtkonstante Term soll in Richtung \\(\\alpha\\) negativ reell werden, damit er die Konstante \\(1\\) verkleinert."`
- `solution[0]`: `"Man wählt zu \\(b\\ne0\\) ein \\(\\alpha\\) mit \\(b\\alpha^k=-1\\). Dann ist \\(p(\\alpha t)=1-t^k+R(t)\\), wobei \\(R(t)\\) nur höhere Potenzen von \\(t\\) enthält. Für hinreichend kleine \\(t>0\\) ist \\(|R(t)|<\\tfrac12t^k\\), also \\(|p(\\alpha t)|\\le1-\\tfrac12t^k<1=|p(0)|\\). Das widerspricht der Minimalität von \\(|P(z_0)|\\)."`

### 2. [Verbesserung] analysis-1-6-vo-a.json · vo-6-1-potenzgrenzwert-variabel · solution / checks
**Befund:** `checks[2]` verlangt „Die Substitution ergibt \(cz\) und funktioniert auch für \(c=0\)“,
die Lösung erwähnt den Fall \(c=0\) aber nicht. Das Skriptum betont ihn ([#charakterisierung-der-exponentialfunktion-ausgearbeiteter-beweis], Schritt 2:
„Dieses Vorgehen kommt ohne Division durch \(c\) aus und funktioniert daher auch für \(c=0\)“).
**Korrektur:** In `solution[2]` nach „…\(\to cz\)“ einfügen: `" Dabei wird nicht durch \\(c\\) geteilt, das Argument gilt also auch für \\(c=0\\)."`

### 3. [Verbesserung] analysis-1-6-vo-a.json · vo-6-3-monotonie-arten · solution[1]
**Befund:** „Eine konstante Funktion auf einem Intervall mit zwei Punkten“ liest sich wie ein
Intervall aus genau zwei Punkten, das es nicht gibt. Gemeint ist ein Intervall mit mehr als
einem Punkt.
**Korrektur:** `"Bei strenger Monotonie haben zwei verschiedene Stellen verschiedene Werte. Eine konstante Funktion auf einem Intervall, das mehr als einen Punkt enthält, ist monoton wachsend, aber nicht injektiv. Schwache Monotonie allein genügt also nicht."`

### 4. [Verbesserung] analysis-1-6-vo-a.json · vo-6-4-logreihe-ungerade · solution[2]
**Befund:** Die Frage „Wie kann man damit \(\ln y\) für jedes \(y>0\) darstellen?“ wird nur
indirekt beantwortet. Die Formel selbst fehlt. Skriptum [#bem-32]: „zu \(y>0\) ist
\(x=\frac{y-1}{y+1}\in(-1,1)\)“.
**Korrektur:** `"Zu jedem \\(y>0\\) liegt \\(x=(y-1)/(y+1)\\) in \\((-1,1)\\), und es gilt \\((1+x)/(1-x)=y\\). Also ist \\[\\ln y=2\\sum_{n=0}^\\infty\\frac{1}{2n+1}\\left(\\frac{y-1}{y+1}\\right)^{2n+1}\\qquad(y>0).\\]"`

### 5. [Verbesserung] analysis-1-6-vo-b.json · vo-6-5-euler-pythagoras · solution[2]
**Befund:** „In der ersten Reihe kommen nur gerade, in der zweiten nur ungerade Potenzen vor.
Deshalb gilt \(1=e^{ix}e^{-ix}=\dots\)“. Aus den Symmetrien folgt nur
\(e^{-ix}=\cos x-i\sin x\). Für \(e^{ix}e^{-ix}=1\) braucht man die Funktionalgleichung
(\(e^{ix}e^{-ix}=e^0=1\)), die `checks[1]` auch verlangt, die Lösung aber nicht nennt.
**Korrektur:** `"In der ersten Reihe kommen nur gerade, in der zweiten nur ungerade Potenzen vor. Daher ist \\(\\cos(-x)=\\cos x\\), \\(\\sin(-x)=-\\sin x\\) und \\(e^{-ix}=\\cos x-i\\sin x\\). Mit der Funktionalgleichung folgt \\(1=e^0=e^{ix}e^{-ix}=(\\cos x+i\\sin x)(\\cos x-i\\sin x)=\\cos^2x+\\sin^2x\\). Insbesondere liegen beide (reellen) Funktionswerte in \\([-1,1]\\)."`

### 6. [Verbesserung] analysis-1-6-vo-b.json · vo-6-7-cos-sin-intervalle-beweis · solution[0]
**Befund:** „ist \(\cos\) auf \([0,\pi/2]\) nach der Abschätzung auf \([0,2]\) streng fallend“.
Die strenge Monotonie auf \([0,2]\) folgt nicht aus der Abschätzung (Lemma 9), sondern ist
Bemerkung 36 ([#bem-36], Beweis über die Summenformel und die Positivität des Sinus).
**Korrektur:** `"Weil \\(\\pi/2<2\\), ist \\(\\cos\\) auf \\([0,\\pi/2]\\) nach der Monotonie des Kosinus auf \\([0,2]\\) streng fallend. Mit \\(\\cos(\\pi-x)=-\\cos x\\) folgt strenges Fallen auf \\([\\pi/2,\\pi]\\). Zusammen ergibt sich strenges Fallen auf \\([0,\\pi]\\)."`

### 7. [Verbesserung] analysis-1-6-vo-c.json · vo-6-10-polarform-argument · source
**Befund:** `source: "bem-46"` zeigt auf die Bemerkung zum Parameterintervall \((-\pi,\pi]\).
Gefragt sind die Polarform mit \(\operatorname{Arg}\in[0,2\pi)\) und die Bedingung für
\(e^{ia}=e^{ib}\). Beides steht in [#ng-13] („Wann ist \(e^{ia}=e^{ib}\)?“) und im direkt
anschließenden, nicht verankerten Absatz „Polarkoordinaten“/„Polarkoordinatendarstellung
komplexer Zahlen“.
**Korrektur:** `"source": "ng-13"` (alternativ `"ng:eia"`).

### 8. [Verbesserung] analysis-1-6-vo-c.json · vo-6-12-polar-multiplikation · solution[0]
**Befund:** „Für \(z_j=r_je^{i\varphi_j}\) … Für den Winkel in \([0,2\pi)\) zieht man nötigenfalls
\(2\pi\) von \(\varphi_1+\varphi_2\) ab.“ Das stimmt nur, wenn \(\varphi_j\in[0,2\pi)\) die
Argumente sind. Für beliebige \(\varphi_j\) reicht einmaliges Abziehen nicht. Skriptum
(nach [#bem-50]): „Ist \(\varphi_1+\varphi_2\ge2\pi\), so ist \(\operatorname{Arg}(z_1z_2)=\varphi_1+\varphi_2-2\pi\), da \(\operatorname{Arg}\) in \([0,2\pi)\) liegt“.
**Korrektur:** `"Für \\(z_j=r_je^{i\\varphi_j}\\) mit \\(r_j>0\\) ergibt die Funktionalgleichung \\(z_1z_2=r_1r_2e^{i(\\varphi_1+\\varphi_2)}\\). Der Betrag ist \\(r_1r_2\\). Sind \\(\\varphi_j=\\operatorname{Arg}z_j\\in[0,2\\pi)\\), so ist \\(\\operatorname{Arg}(z_1z_2)=\\varphi_1+\\varphi_2\\) oder, falls \\(\\varphi_1+\\varphi_2\\ge2\\pi\\), \\(\\varphi_1+\\varphi_2-2\\pi\\). Allgemein gilt \\(\\operatorname{Arg}(z_1z_2)-(\\varphi_1+\\varphi_2)\\in2\\pi\\mathbb Z\\)."`

### 9. [Verbesserung] analysis-1-6-vo-c.json · vo-6-15-machin-reihe · solution[2]
**Befund:** Bemerkung 58 ([#bem-58]) besteht aus zwei Gleichungen. Die zweite, die Reihe
\(\sum_{n\ge0}\frac{(-1)^n}{2n+1}\big(\frac{4}{5^{2n+1}}-\frac{1}{239^{2n+1}}\big)\), kommt in der Lösung
nicht vor, obwohl die Frage „anhand der Potenzreihe“ erklären lässt.
**Korrektur:** Vor den bisherigen `solution[2]` einfügen: `"Einsetzen der Arcus-tangens-Reihe bei \\(x=1/5\\) und \\(x=1/239\\) (beide \\(|x|<1\\)) und gliedweises Zusammenfassen ergibt \\[\\frac\\pi4=\\sum_{n=0}^\\infty\\frac{(-1)^n}{2n+1}\\left(\\frac{4}{5^{2n+1}}-\\frac{1}{239^{2n+1}}\\right).\\]"`. Optional ergänzen: `"Bei \\(x=1/5\\) gewinnt man pro Summand etwa \\(\\log_{10}25\\approx1{,}4\\) Dezimalstellen."`

### 10. [Verbesserung] analysis-1-6-vo-d.json · vo-6-16-dirichlet-approximation · solution[2]
**Befund:** `checks[0]` („Die Anzahl der Intervalle und der zugeteilten Zahlen wird
unterschieden“) passt nicht zur Lösung. Diese nennt weder „\(Q+1\) Zahlen“ noch „\(Q\)
Intervalle“, und das ist der Kern des Schubfachschlusses (Skriptum vor [#bem-59]: „Das sind
\(Q+1\) Zahlen in \(Q\) Intervallen“).
**Korrektur:** `"Die \\(Q+1\\) Nachkommaanteile \\(k\\alpha-\\lfloor k\\alpha\\rfloor\\in[0,1)\\), \\(k=0,\\dots,Q\\), verteilen sich auf die \\(Q\\) Intervalle \\([\\ell/Q,(\\ell+1)/Q)\\), \\(\\ell=0,\\dots,Q-1\\). Nach dem Schubfachschluss liegen zwei davon, etwa für \\(k_1>k_2\\), im selben Intervall, ihr Abstand ist also \\(<1/Q\\). Mit \\(q=k_1-k_2\\) und \\(p=\\lfloor k_1\\alpha\\rfloor-\\lfloor k_2\\alpha\\rfloor\\) ist \\(|q\\alpha-p|<1/Q\\) und \\(1\\le q\\le Q\\)."`

### 11. [Verbesserung] analysis-1-6-vo-d.json · vo-6-16-kettenbruch-pi · solution
**Befund:** (a) Die Frage „Was bedeutet Abbruch?“ wird nur in eine Richtung beantwortet
(„passiert für rationale Zahlen“). Das Skriptum stellt beide Richtungen fest: „Ist \(\alpha\)
rational, so wird irgendwann \(\alpha_n=0\) … Für irrationales \(\alpha\) läuft er unendlich
weiter.“ (b) Die id und der Abschnitt verweisen auf das Lernbeispiel „Kettenbruch von \(\pi\)“,
der Eintrag enthält es aber nicht. Nachgerechnet: \(a_1=7,a_2=15,a_3=1,a_4=292\);
\(3+\frac{1}{7+1/15}=\frac{333}{106}\), \(3+\frac{1}{7+\frac{1}{15+1}}=\frac{355}{113}\).
**Korrektur:** An `solution[0]` anhängen: `" Umgekehrt sind bei irrationalem \\(\\alpha\\) alle Reste irrational, also nie \\(0\\). Der Kettenbruch bricht also genau dann ab, wenn \\(\\alpha\\) rational ist."` Neuen Absatz anfügen: `"Für \\(\\pi\\) ergibt die Rekursion \\(a_1=7,\\ a_2=15,\\ a_3=1,\\ a_4=292\\) und die Näherungsbrüche \\(3,\\ 22/7,\\ 333/106,\\ 355/113\\). \\(355/113\\) ist besonders gut, weil danach das große \\(a_4=292\\) kommt."`

### 12. [Verbesserung] analysis-1-6-vo-d.json · vo-6-17-area-cosh-sinh · checks[1]
**Befund:** Hier steht „\(\operatorname{arcosh}\)“ und „\(\operatorname{arsinh}\)“ in Kleinschreibung.
Frage, Lösung und Skriptum ([#hyperbelfunktionen]) schreiben \(\operatorname{Arcosh}\) und
\(\operatorname{Arsinh}\).
**Korrektur:** `"Für \\(\\operatorname{Arcosh}\\) gilt \\(e^x\\ge1\\), für \\(\\operatorname{Arsinh}\\) gilt \\(e^x>0\\)."`

### 13. [Hinweis] analysis-1-6-vo-a.json · vo-6-3-exp-log-wachstum · source
**Befund:** Die zweite Hälfte der Frage (\(\ln x/x^\alpha\to0\), \(x^\alpha\ln x\to0\)) ist
Bemerkung 30 ([#bem-30]), `source` nennt nur [#bem-25]. Die Mathematik stimmt
(\(t=\alpha\ln x\) liefert \(t/(\alpha e^t)\), \(t=-\alpha\ln x\) liefert \(-t/(\alpha e^t)\)).
**Korrektur:** optional `sourceLabel` auf `"§ 6.3, Bemerkungen 25 und 30"` ändern oder die Frage in zwei Einträge teilen.

### 14. [Hinweis] analysis-1-6-vo-d.json · vo-6-18-hyperbel-sektor · question, solution[0]
**Befund:** „dem Strahl vom Ursprung zum Punkt \((\cosh t,\sinh t)\)“. Das Skriptum ([#bem-64])
sagt „der Strecke vom Ursprung zum Punkt“. Die Fläche bleibt dieselbe, aber „Strecke“ ist die
genaue Begrenzung.
**Korrektur:** In `question` und `solution[0]` jeweils „Strahl“ durch „Strecke“ ersetzen (`"…der Strecke vom Ursprung zum Punkt \\((\\cosh t,\\sinh t)\\)…"`).

### 15. [Hinweis] analysis-1-6-vo-d.json · vo-6-21-potenz-monotonie · solution[1]
**Befund:** „\(x^\alpha=\exp(\alpha\ln x)\) wächst für \(\alpha>0\), fällt für \(\alpha<0\)“. Es gilt
sogar strenge Monotonie (das Skriptum sagt bei \(\alpha<0\) „streng fallend“), und `solution[0]`
sagt bei \(a^x\) auch „streng“.
**Korrektur:** `"\\(x^\\alpha=\\exp(\\alpha\\ln x)\\) wächst für \\(\\alpha>0\\) streng, fällt für \\(\\alpha<0\\) streng und ist für \\(\\alpha=0\\) konstant \\(1\\). …"` (Rest unverändert).

### 16. [Hinweis] analysis-1-6-vo-b.json · vo-6-5-additionstheoreme-beweisen, vo-6-5-euler-pythagoras · source / sourceLabel
**Befund:** Beide Herleitungen stehen im Fließtext von 6.5 ([#winkelfunktionen]). [#bem-33] ist
nur die Formelübersicht. Außerdem weicht `sourceLabel` „Additionstheoreme und Formelübersicht“
vom sonst einheitlichen „§ 6.5 der VO-Mitschrift“ ab.
**Korrektur:** optional `"source": "winkelfunktionen"` und `"sourceLabel": "§ 6.5 der VO-Mitschrift"`.
