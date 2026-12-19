# Mathematische Korrektheit · Kapitel 2 · Runde 1

Geprüft: `analysis-1-2-vo-a.json` (12 Einträge), `analysis-1-2-vo-b.json` (9 Einträge),
`analysis-1-2-vo-c.json` (7 Einträge), zusammen 28 Einträge, Feld für Feld (question, hints,
solution, checks, source, voSection). Skriptum-Abschnitte 2.1 bis 2.9
(`review/skriptum/kapitel-2.md`; Konvention aus 1.1: \(\mathbb N=\{1,2,\dots\}\)).
Alle Quellenanker existieren in `docs/analysis-1/index.html`; `node tools/check-learn-content.mjs`
meldet keine Fehler. Nachgerechnet (auch exakt mit Brüchen): Schwellenrechnung Wallis
(Differenz \(3n+2\)), \(\binom{2n}n=4^n/p_n\), \(\binom{1/2}n=(-1)^{n-1}/(p_n(2n-1))\) für
\(n=1,\dots,19\), Babylon-Fehlerrekursion (\(g_n+3=5\cdot2^{n-1}\)), Euler-Quotient mit Bernoulli,
Cauchy-Schranke \(|a_{n+k}-a_n|\le\frac12(4/9)^{n-1}\) für \(n\le19,\ k\le9\), Binomialabschätzung
\(n^kq^n\). Alle Rechnungen stimmen.
Ergebnis: 2 Fehler, 8 Verbesserungen, 2 Hinweise

## Befunde

### 1. [Fehler] analysis-1-2-vo-b.json · vo-2-6-limsup-liminf-schwellen · hints
**Befund:** Der Hinweis lautet „Außerhalb der beiden Extremwerte sind Überschreitungen
beziehungsweise Unterschreitungen höchstens endlich oft möglich.“ Wörtlich gelesen heißt das
„\(a_n>b^*\) nur endlich oft“, und das ist falsch: Für \(a_n=1/n\) ist \(b^*=0\), aber jedes Glied
überschreitet \(b^*\). Das Skriptum ([#satz-2.5]) sagt ausdrücklich nur „\(a_n>b^*+\varepsilon\)
höchstens endlich viele“ für jedes \(\varepsilon>0\). Der Hinweis lehrt also genau die typische
Fehlvorstellung, die die \(\varepsilon\)-Schwellen vermeiden sollen.
**Korrektur:** `hints` ersetzen durch
`["Nur das Überschreiten von \\(b^*+\\varepsilon\\) bzw. das Unterschreiten von \\(b_*-\\varepsilon\\) ist bei festem \\(\\varepsilon>0\\) höchstens endlich oft möglich. Die Werte \\(b^*\\) und \\(b_*\\) selbst dürfen unendlich oft über- bzw. unterschritten werden, etwa bei \\(a_n=1/n\\) mit \\(b^*=0\\)."]`

### 2. [Fehler] analysis-1-2-vo-b.json · vo-2-7-teilfolge-haeufungspunkt-aequivalenz · solution
**Befund:** Die Frage stellt ausdrücklich die Teilfrage „Warum müssen die gewählten Indizes strikt
wachsen?“. Die Lösung beantwortet sie nicht; sie erwähnt nur nebenbei „Die zugehörigen
ursprünglichen Indizes sind verschieden“. Der zweite Prüfpunkt („Wachsende Indizes garantieren eine
echte Auswahl verschiedener Folgenpositionen“) fragt damit etwas ab, das in der Lösung nicht steht.
Skriptum [#def-17]: „Für streng wachsende natürliche Indizes \(n_1<n_2<\cdots\) heißt
\((a_{n_k})\) eine Teilfolge“; [#satz-2.9]: „Die Indizes \(n_K,n_{K+1},\dots\) sind paarweise
verschieden.“
**Korrektur:** Als vierten Absatz an `solution` anhängen:
`"Strikt wachsende Indizes sind nötig, weil sonst ein einziger Index beliebig oft gewählt werden dürfte. Bei \\(a_n=n\\) wäre dann \\(a_1,a_1,a_1,\\dots\\) eine „Teilfolge“ mit Grenzwert \\(1\\), obwohl \\(1\\) kein Häufungspunkt ist: \\(B_{1/2}(1)\\) enthält nur das Glied zum Index \\(1\\). Erst paarweise verschiedene Indizes \\(n_K,n_{K+1},\\dots\\) liefern unendlich viele Indizes in jeder Kugel um \\(a\\)."`

### 3. [Verbesserung] analysis-1-2-vo-a.json · vo-2-1-schnitte-vereinigungen-offen · solution
**Befund:** Die Frage verlangt „Zeige …, dass endliche Schnitte und Obermengen wieder Umgebungen
sind“. Für Obermengen behauptet die Lösung nur „Obermengen einer Umgebung sind ebenfalls
Umgebungen.“ ohne Begründung, während der erste Prüfpunkt („dieselbe Kugel liegt auch in jeder
Obermenge“) die Begründung erwartet. Skriptum [#bem-5]: „Obermengen von Umgebungen sind Umgebungen.“
**Korrektur:** Im ersten Absatz den Satz „Obermengen einer Umgebung sind ebenfalls Umgebungen.“
ersetzen durch
`"Ist \\(U\\) Umgebung von \\(a\\) mit \\(B_r(a)\\subseteq U\\) und \\(U\\subseteq V\\), so gilt auch \\(B_r(a)\\subseteq V\\). Also ist jede Obermenge einer Umgebung wieder eine Umgebung."`

### 4. [Verbesserung] analysis-1-2-vo-a.json · vo-2-4-babylonisch-fehler · solution
**Befund:** „Da \(a_n-\sqrt2=f_n/(a_n+\sqrt2)\), gilt \(0\le a_n-\sqrt2\le2^{-g_n}/(2\sqrt2)\).“
Die Indexgrenze fehlt: Für \(n=0\) ist \(a_0-\sqrt2<0\), und \(a_n+\sqrt2\ge2\sqrt2\) gilt erst ab
\(n=1\) (Skriptum [#babylonisches-wurzelziehen]: „\(a_n\ge\sqrt2\) für \(n\ge1\)“). Außerdem fehlt
die im Skriptum angegebene explizite Endschranke.
**Korrektur:** Zweiten Absatz ersetzen durch
`"Da \\(a_n-\\sqrt2=f_n/(a_n+\\sqrt2)\\) und \\(a_n+\\sqrt2\\ge2\\sqrt2\\) für \\(n\\ge1\\), gilt für \\(n\\ge1\\) die Abschätzung \\(0\\le a_n-\\sqrt2\\le2^{-g_n}/(2\\sqrt2)=\\frac4{\\sqrt2}\\,2^{-5\\cdot2^{n-1}}\\)."`

### 5. [Verbesserung] analysis-1-2-vo-b.json · vo-2-6-limsup-schachtelung · hints
**Befund:** „An der unteren Schwelle sollen unendlich viele Glieder liegen, die sie überschreiten.“
„An der Schwelle liegen“ lässt sich als \(a_n=b_k\) lesen. Gemeint ist die Konstruktionsbedingung
aus [#satz-2.5]: „\(a_n>b_k\) für unendlich viele \(n\), \(a_n>c_k\) für höchstens endlich viele
\(n\)“. Die obere Bedingung fehlt im Hinweis ganz.
**Korrektur:** `hints` ersetzen durch
`["Schachtele Intervalle \\([b_k,c_k]\\) so, dass \\(b_k\\) von unendlich vielen Gliedern überschritten wird und \\(c_k\\) nur von höchstens endlich vielen."]`

### 6. [Verbesserung] analysis-1-2-vo-b.json · vo-2-7-bw-komplex · solution
**Befund:** Die Lösung endet mit „daher liegt eines der Quadrate in jeder \(\varepsilon\)-Kugel um
\(z\)“. Der eigentliche Schluss fehlt: dass die Kugel damit Glieder zu unendlich vielen Indizes
enthält und \(z\) Häufungspunkt ist. Skriptum [#satz-2.6]: „Das gewählte Quadrat enthält unendlich
viele Glieder nach Indizes gezählt, also auch die Kugel. Somit ist \(z\) ein Häufungspunkt.“
**Korrektur:** An den zweiten Absatz anhängen:
`" Weil dieses Quadrat Glieder zu unendlich vielen Indizes enthält, gilt das auch für \\(B_\\varepsilon(z)\\). Also ist \\(z\\) ein Häufungspunkt."`

### 7. [Verbesserung] analysis-1-2-vo-c.json · vo-2-8-cauchy-quantoren · solution
**Befund:** Die Teilfrage „Warum muss das \(N\) für alle \(k\) gelten?“ wird nur vage beantwortet
(„Ein von \(k\) abhängiges \(N\) würde kein gemeinsames Folgenschwanzintervall für sämtliche Paare
liefern“). Es fehlt die Aussage, dass die Bedingung dann echt schwächer wird, und ein Beispiel.
Skriptum [#def-18]: „Dasselbe \(N\) gilt für beide Indizes.“, Quantorenfolge
\(\forall\varepsilon\,\exists N\,\forall n\ge N\,\forall k\in\mathbb N_0\).
**Korrektur:** Zweiten Satz des zweiten Absatzes ersetzen durch
`"Darf \\(N\\) von \\(k\\) abhängen, so verlangt die Bedingung nur \\(a_{n+k}-a_n\\to0\\) für jedes feste \\(k\\). Das ist echt schwächer: Für \\(a_n=\\sqrt n\\) gilt \\(\\sqrt{n+k}-\\sqrt n=k/(\\sqrt{n+k}+\\sqrt n)\\to0\\) für jedes feste \\(k\\), aber die Folge ist unbeschränkt, also keine Cauchy-Folge."`

### 8. [Verbesserung] analysis-1-2-vo-c.json · vo-2-9-restsuprema · solution
**Befund:** Beweislücke am Kernschritt. Die Lösung zeigt für \(s=\inf_N\sup_{n\ge N}a_n\) die beiden
Schwellen und folgert, dass \(s\) ein Häufungspunkt ist. Dann behauptet sie „Diese zwei Schwellen
charakterisieren \(s=\limsup a_n\)“ ohne Begründung; genau das ist aber die zu begründende Formel.
Satz 2.5 ([#satz-2.5]) sagt nur, dass \(b^*\) die Schwellen erfüllt, nicht, dass sie \(b^*\) eindeutig
festlegen. Außerdem ist „liegt zu jeder Kugel um \(s\) unendlich viel in ihr“ sprachlich unvollständig.
**Korrektur:** Zweiten Absatz ersetzen durch
`"Mit Toleranz \\(\\varepsilon/2\\) liegen nach Abzug der endlich vielen Glieder oberhalb \\(s+\\varepsilon/2\\) in jedem Schwanz noch Glieder in \\(B_\\varepsilon(s)\\), also Glieder zu unendlich vielen Indizes. Somit ist \\(s\\) ein Häufungspunkt. Für \\(b>s\\) setze \\(\\varepsilon=(b-s)/2\\). Oberhalb \\(s+\\varepsilon\\) liegen nur endlich viele Glieder, also enthält \\(B_\\varepsilon(b)\\) nur endlich viele, und \\(b\\) ist kein Häufungspunkt. Daher ist \\(s=\\max H=\\limsup a_n\\). Auf \\((-a_n)\\) angewandt und negiert erhält man \\(\\liminf a_n=\\sup_N\\inf_{n\\ge N}a_n\\)."`

### 9. [Verbesserung] analysis-1-2-vo-c.json · vo-2-9-restsuprema · hints
**Befund:** „Ihre kleinste Annäherungsgrenze kontrolliert die Überschreitungen.“ „Kleinste
Annäherungsgrenze“ ist kein Begriff des Skriptums; gemeint ist das Infimum der Restsuprema.
**Korrektur:** `hints` ersetzen durch
`["Die Restsuprema \\(\\sup_{n\\ge N}a_n\\) fallen in \\(N\\) und sind nach unten beschränkt. Ihr Infimum \\(s\\) existiert. Nutze zweimal die Definition von Infimum bzw. Supremum: einmal für ein Restsupremum unter \\(s+\\varepsilon\\), einmal dafür, dass jedes Restsupremum mindestens \\(s\\) ist."]`

### 10. [Verbesserung] analysis-1-2-vo-c.json · vo-2-9-cauchy-schachtelung · checks
**Befund:** Die Frage hat zwei Teile (Schnittpunkt über Cauchy und die Schlusskette (V) →
Supremum → Häufungspunkt → Cauchy-Kriterium → (V)). Beide Prüfpunkte betreffen nur den ersten Teil;
der dritte Lösungsabsatz wird nicht abgefragt.
**Korrektur:** In `checks` ergänzen:
`"Die Schlusskette (V) \\(\\Rightarrow\\) Supremumseigenschaft \\(\\Rightarrow\\) Häufungspunkt beschränkter Folgen \\(\\Rightarrow\\) Cauchy-Kriterium \\(\\Rightarrow\\) (V) wird in der richtigen Reihenfolge genannt."`

### 11. [Hinweis] analysis-1-2-vo-b.json · vo-2-6-limsup-liminf-schwellen · source
**Befund:** Der Eintrag fragt vor allem die vier Schwellen ab, die in der Aussage von Satz 2.5 stehen
([#satz-2.5], Tabelle), und nur im letzten Satz Bemerkung 6. `source` zeigt auf `bem-6`. Das ist
vertretbar, weil Satz 2.5 schon durch `vo-2-6-limsup-schachtelung` belegt ist.
**Korrektur:** optional `"source": "satz-2.5"`, oder so lassen.

### 12. [Hinweis] analysis-1-2-vo-c.json · vo-2-8-rekursion-cauchy · title
**Befund:** „alternierenden Rekursion“: Die Glieder \(0,1,\tfrac12,\tfrac23,\tfrac35,\dots\) sind alle
nichtnegativ. Sie pendeln nur um den Grenzwert. „Alternierend“ wird in der Analysis meist für
wechselnde Vorzeichen gebraucht (z. B. alternierende Reihen). Das Skriptum nennt die Folge nur
„Rekursion“.
**Korrektur:** `"title": "Konvergenz einer Kettenbruch-Rekursion mit Cauchy"` (oder „… einer um den
Grenzwert pendelnden Rekursion …“).

## Ohne Befund

Die übrigen Einträge sind mathematisch korrekt und passen zum Skriptum: vo-2-1-konvergenz-umgebungen,
vo-2-1-grenzwerte-wurzeln, vo-2-1-polynomiell-geometrische-nullfolge, vo-2-1-grenzwertrechenregeln,
vo-2-2-beschraenkt-und-monoton, vo-2-2-monotone-konvergenz-beweis, vo-2-2-gebrochene-rekursion,
vo-2-3-wallis-produkt-konvergenz, vo-2-3-asymptotik-binomialkoeffizienten, vo-2-4-babylonisch-konvergenz,
vo-2-5-einzwick-satz, vo-2-5-bw-reell, vo-2-5-ein-haeufungspunkt-beschraenkt, vo-2-7-abgeschlossen-komplement,
vo-2-7-kompaktheit-aequivalenz, vo-2-8-eulersche-zahl-konvergenz, vo-2-8-cauchy-beweis,
vo-2-9-unendliche-grenzwertnotation.

Abdeckung (Nebenbeobachtung, nicht Teil dieser Spezialisierung): Die Anker `def-10`, `def-14`,
`def-15`, `def-16`, `def-17` werden in keinem Eintrag als `source` verwendet. Ihre Inhalte
werden aber innerhalb anderer Einträge mitabgefragt (z. B. Def. 14 in
vo-2-7-teilfolge-haeufungspunkt-aequivalenz, Def. 16 in vo-2-7-kompaktheit-aequivalenz). Das
sollte das Abdeckungs-Review bewerten.
