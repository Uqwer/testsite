# [#exponentialfunktion-logarithmus-und-winkelfunktionen] 6 Exponentialfunktion, Logarithmus und Winkelfunktionen

## [#charakterisierung-der-exponentialfunktion-ausgearbeiteter-beweis] 6.1 Charakterisierung der Exponentialfunktion (ausgearbeiteter Beweis)

Satz 3.12 (Exponentialfunktion, ausgearbeitete Fassung)

Sei $f : \mathbb{C} \to \mathbb{C}$ eine Funktion mit den Eigenschaften:

- 
 $f(s+t) = f(s)f(t)$ für alle $s, t \in \mathbb{C}$ ,

- 
 $\lim_{s \to 0} \frac{f(s) - 1}{s} = c \in \mathbb{C}$ .

Dann gilt für alle $z \in \mathbb{C}$ : $f(z) = \sum_{n=0}^{\infty} \frac{(cz)^n}{n!}.$ 

[#lem-7] 

Lemma 7

Sei $(g_n)_{n \in \mathbb{N}}$ eine auf $U \subseteq \mathbb{C}$ gleichmäßig konvergente Folge stetiger Funktionen und $g$ ihre Grenzfunktion. Sei weiters $(z_n)_{n \in \mathbb{N}}$ eine Folge in $U$ mit $z = \lim_{n \to \infty} z_n \in U$ . Dann gilt: $g(z) = \lim_{n \to \infty} g_n(z_n).$ 

Beweis. Als gleichmäßiger Grenzwert stetiger Funktionen ist $g$ stetig auf $U$ . Damit gilt $g(z) = \lim_{n \to \infty} g(z_n)$ . Sei $\varepsilon > 0$ . Dann existiert ein $N_1 \in \mathbb{N}$ , sodass für alle $n \ge N_1$ gilt: $|g(z) - g(z_n)| < \frac{\varepsilon}{2}.$ Da $(g_n)_{n \in \mathbb{N}}$ auf $U$ gleichmäßig gegen $g$ konvergiert, existiert ein $N_2 \in \mathbb{N}$ , sodass für alle $n \ge N_2$ und alle $w \in U$ gilt: $|g_n(w) - g(w)| < \frac{\varepsilon}{2}.$ Setze $N := \max\{N_1, N_2\}$ . Für alle $n \ge N$ folgt mit der Dreiecksungleichung (insbesondere für $w = z_n \in U$ ): $|g(z) - g_n(z_n)| \le |g(z) - g(z_n)| + |g(z_n) - g_n(z_n)| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$ Somit gilt $\lim_{n \to \infty} g_n(z_n) = g(z)$ . :3

[#lem-8] 

Lemma 8

Seien $x_1, \dots, x_n \in [0, 1]$ . Dann gilt: $\prod_{j=1}^{n} (1 - x_j) \ge 1 - \sum_{j=1}^{n} x_j.$ 

Beweis. Wir führen den Beweis mittels vollständiger Induktion über $n \in \mathbb{N}$ :

Induktionsanfang ( $n = 1$ ): Es gilt $1 - x_1 \ge 1 - x_1$ , was offensichtlich wahr ist.

Induktionsschritt ( $n \to n+1$ ): Gelte die Ungleichung für ein $n \in \mathbb{N}$ . Da $x_{n+1} \in [0,1]$ ist, gilt $1 - x_{n+1} \ge 0$ , und wir dürfen die Induktionsvoraussetzung mit $(1 - x_{n+1})$ multiplizieren: $\begin{aligned}
 \prod_{j=1}^{n+1} (1 - x_j) &= \left(\prod_{j=1}^{n} (1 - x_j)\right)(1 - x_{n+1}) \\
 &\ge \left(1 - \sum_{j=1}^{n} x_j\right)(1 - x_{n+1}) \\
 &= 1 - \sum_{j=1}^{n} x_j - x_{n+1} + \underbrace{x_{n+1} \sum_{j=1}^{n} x_j}_{\ge 0} \\
 &\ge 1 - \sum_{j=1}^{n+1} x_j. \qedhere
\end{aligned}$  :3

Beweis von Satz 3.12 (ausgearbeitete Fassung). Schritt 1: $f(0) = 1$ . Aus der Funktionalgleichung folgt $f(0) = f(0)^2$ , also $f(0) \in \{0, 1\}$ . Wäre $f(0) = 0$ , so wäre $f(s) = f(s)f(0) = 0$ für alle $s$ , also $\frac{f(s)-1}{s} = -\frac{1}{s}$ , und dieser Ausdruck besitzt für $s \to 0$ keinen Grenzwert – im Widerspruch zu Eigenschaft 2. Also ist $f(0) = 1$ . Insbesondere stimmt die Behauptung für $z = 0$ , denn $\sum_{k=0}^\infty \frac{0^k}{k!} = 1$ .

Schritt 2: Vorbereitung. Sei $z \in \mathbb{C} \setminus \{0\}$ beliebig. Aus $f(s+t) = f(s)f(t)$ folgt induktiv $f(z) = \bigl(f(\tfrac{z}{n})\bigr)^n$ für alle $n \in \mathbb{N}$ . Definiere $w_n := n\left(f\left(\tfrac{z}{n}\right) - 1\right) = z \cdot \frac{f(z/n) - 1}{z/n}, \qquad\text{also}\qquad f\left(\tfrac{z}{n}\right) = 1 + \frac{w_n}{n}.$ Wegen $\frac{z}{n} \to 0$ ( $\frac{z}{n} \ne 0$ ) gilt nach Eigenschaft 2 $\lim_{n \to \infty} w_n = cz =: \zeta$ . (Dieses Vorgehen kommt ohne Division durch $c$ aus und funktioniert daher auch für $c = 0$ .) Mit dem binomischen Lehrsatz erhält man $f(z) = \left(1 + \frac{w_n}{n}\right)^n = \sum_{k=0}^{n} \binom{n}{k} \frac{w_n^k}{n^k} = \sum_{k=0}^{n} \frac{w_n^k}{k!} P_{n,k}, \qquad P_{n,k} := \prod_{j=1}^{k-1} \left(1 - \frac{j}{n}\right).$ Da $(w_n)_{n \in \mathbb{N}}$ konvergiert, ist die Folge beschränkt: Es gibt ein $M > 0$ mit $|w_n| \le M$ für alle $n$ und $|\zeta| \le M$ .

Schritt 3: Zerlegung. Mit der Dreiecksungleichung gilt für jedes $n$ : $\left| f(z) - \sum_{k=0}^{\infty} \frac{\zeta^k}{k!} \right| \le \underbrace{\left| f(z) - \sum_{k=0}^{n} \frac{w_n^k}{k!} \right|}_{=: A_n} + \underbrace{\left| \sum_{k=0}^{n} \frac{w_n^k}{k!} - \sum_{k=0}^{\infty} \frac{\zeta^k}{k!} \right|}_{=: B_n}.$ 

Erster Summand $A_n$ . Für $2 \le k \le n$ sind $x_j = \frac{j}{n} \in [0,1]$ ( $j = 1, \dots, k-1$ ), und Lemma 8 liefert $P_{n,k} \ge 1 - \frac{1}{n}\sum_{j=1}^{k-1} j = 1 - \frac{k(k-1)}{2n}$ , d. h. wegen $P_{n,k} \le 1$ $0 \le 1 - P_{n,k} \le \frac{k(k-1)}{2n}.$ Damit folgt $\begin{aligned}
 A_n = \left| \sum_{k=2}^{n} \frac{w_n^k}{k!} (P_{n,k} - 1) \right| &\le \sum_{k=2}^{n} \frac{M^k}{k!} \cdot \frac{k(k-1)}{2n} \\
 &= \frac{M^2}{2n} \sum_{k=2}^{n} \frac{M^{k-2}}{(k-2)!} \le \frac{M^2}{2n}\sum_{l=0}^{\infty} \frac{M^l}{l!} \xrightarrow{n \to \infty} 0.
\end{aligned}$ 

Zweiter Summand $B_n$ . Die Partialsummen $S_m(w) := \sum_{k=0}^{m} \frac{w^k}{k!}$ sind stetig (Polynome) und konvergieren auf $U := \{w \in \mathbb{C} : |w| \le M\}$ gleichmäßig gegen $S(w) := \sum_{k=0}^{\infty} \frac{w^k}{k!}$ (Potenzreihe mit Konvergenzradius $\infty$ ). Es ist $w_n \in U$ und $\zeta = \lim w_n \in U$ . Nach Lemma 7 gilt daher $B_n = |S_n(w_n) - S(\zeta)| \xrightarrow{n \to \infty} 0.$ 

Schluss. Die linke Seite $\bigl| f(z) - \sum_{k} \frac{\zeta^k}{k!} \bigr|$ hängt nicht von $n$ ab und ist $\le A_n + B_n \to 0$ . Also ist sie $0$ , d. h. $f(z) = \sum_{k=0}^{\infty} \frac{(cz)^k}{k!}. \qedhere$  :3

[#bem-21] 

Bemerkung 21

Der Beweis zeigt allgemeiner: Gilt $w_n \to \zeta$ in $\mathbb{C}$ , so folgt $\bigl(1 + \frac{w_n}{n}\bigr)^n \to \sum_{k=0}^\infty \frac{\zeta^k}{k!}$ . Mit der konstanten Folge $w_n = \zeta$ ergibt sich $\lim_{n \to \infty} \left(1 + \frac{\zeta}{n}\right)^n = \sum_{k=0}^\infty \frac{\zeta^k}{k!} \qquad (\zeta \in \mathbb{C}).$ 

[#ng-1] 

Nebengedanken 1

Frage: Was wurde hier gezeigt? Wäre das hier nicht einfach $\left(1 - \frac{cz}{n}\right)^n$ für $n \to \infty$ ?

Gezeigt wurde, dass die Funktionalgleichung zusammen mit dem Verhalten nahe $0$ die Funktion $f$ eindeutig als diese Potenzreihe festlegt. Im Grenzwert ergibt sich tatsächlich $\lim_{n \to \infty} \left(1 + \frac{cz}{n}\right)^n$ (mit einem Plus, nicht Minus, da $\frac{f(z/n)-1}{z/n} \to c$ bedeutet $f(z/n) \approx 1 + \frac{cz}{n}$ ). Da aber $w_n$ noch von $n$ abhängt und nur gegen $cz$ konvergiert, ist nicht von vornherein klar, dass $\lim_{n \to \infty} (1 + \frac{w_n}{n})^n$ denselben Wert hat wie $\lim_{n \to \infty} (1 + \frac{cz}{n})^n$ . Genau dafür braucht man den Umweg über die Reihe und die gleichmäßige Konvergenz (Lemma 7).

## [#die-exponentialfunktion-und-die-eulersche-zahl] 6.2 Die Exponentialfunktion und die Eulersche Zahl

[#def-33] 

Definition 33 (Exponentialfunktion)

Die Funktion $\exp : \mathbb{C} \to \mathbb{C}$ , gegeben durch $\exp(z) := \sum_{k=0}^{\infty} \frac{z^k}{k!},$ heißt Exponentialfunktion. Schreibweise: $e^z := \exp(z)$ .

[#bem-22] 

Bemerkung 22

Es gilt für die Eulersche Zahl $e$ : $e = \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = \sum_{k=0}^{\infty} \frac{1}{k!} = \exp(1).$ 

[#ng-2] 

Nebengedanken 2

Frage: Könnte man das nicht durch Induktion beweisen, indem man $e^k = \lim_{n \to \infty}\left(1 + \frac{k}{n}\right)^n = \sum_{m=0}^{\infty} \frac{k^m}{m!}$ für $k \in \mathbb{N}$ zeigt?

Der Induktionsanfang $k=1$ ist bereits die eigentliche Behauptung $\lim_{n \to \infty}(1+\frac{1}{n})^n = \exp(1)$ und muss ohnehin direkt mit der Abschätzung der Produkte $\prod (1 - \frac{j}{n})$ aus Lemma 8 bewiesen werden. Auch der Induktionsschritt wäre nicht trivial, da $\left(1 + \frac{k}{n}\right)^n$ keine einfache Potenz von $\left(1 + \frac{1}{n}\right)^n$ ist. Außerdem würde eine Induktion nur natürliche Exponenten $k$ erfassen, nicht beliebige $z \in \mathbb{C}$ . Der direkte Beweis für $\left(1 + \frac{z}{n}\right)^n$ (siehe obige Bemerkung) liefert alles auf einmal.

[#bem-23] 

Bemerkung 23

Die Zahl $e$ ist irrational ( $e \notin \mathbb{Q}$ ).

Beweis. Angenommen, $e \in \mathbb{Q}$ . Da $e > 0$ , existieren $p, q \in \mathbb{N}$ mit $e = \frac{p}{q}$ . Einsetzen in die Reihendarstellung und Multiplikation mit $q!$ liefert, wenn man bei $k = q$ aufspaltet: $p(q-1)! = \sum_{k=0}^{q} \frac{q!}{k!} + \sum_{k=q+1}^{\infty} \frac{q!}{k!}.$ Da $p(q-1)! \in \mathbb{N}$ und $\frac{q!}{k!} \in \mathbb{N}$ für alle $0 \le k \le q$ , muss auch die Restreihe $R := \sum_{k=q+1}^{\infty} \frac{q!}{k!}$ eine natürliche Zahl sein ( $R \in \mathbb{N}$ ). Andererseits gilt für alle $k \ge q+1$ : $\frac{q!}{k!} = \frac{1}{(q+1)(q+2)\cdots k} \le \frac{1}{(q+1)^{k-q}} \quad (\text{mit striktem } < \text{ für } k \ge q+2).$ Mit der Indexverschiebung $l = k - (q+1)$ und der geometrischen Reihe folgt: $0 < R < \sum_{k=q+1}^{\infty} \frac{1}{(q+1)^{k-q}} = \frac{1}{q+1} \sum_{l=0}^{\infty} \left(\frac{1}{q+1}\right)^l = \frac{1}{q+1} \cdot \frac{1}{1 - \frac{1}{q+1}} = \frac{1}{q} \le 1.$ Zwischen $0$ und $1$ liegt keine natürliche Zahl – Widerspruch zu $R \in \mathbb{N}$ . Also ist $e \notin \mathbb{Q}$ . :3

[#ng-3] 

Nebengedanken 3

Frage: Kommt es nicht schon direkt von der Definition, dass $e$ irrational ist?

Nein. Die Definition legt $e = \sum_{k=0}^\infty \frac{1}{k!}$ nur als unendliche Summe rationaler Zahlen fest. Eine unendliche Reihe rationaler Zahlen kann aber problemlos einen rationalen Grenzwert haben (z. B. die geometrische Reihe $\sum_{k=0}^\infty \frac{1}{2^k} = 2 \in \mathbb{Q}$ ). Die Irrationalität ist eine zusätzliche Eigenschaft, die erst bewiesen werden muss.

[#bem-24] 

Bemerkung 24

Für $n \in \mathbb{Z}$ gilt $\exp(n) = e^n$ , und für $p \in \mathbb{Z}$ , $q \in \mathbb{N}$ gilt $\exp\left(\frac{p}{q}\right) = e^{p/q} = \sqrt[q]{e^p}$ . Zudem ist $\exp$ die einzige auf $\mathbb{R}$ stetige Lösung der Funktionalgleichung $f(x+y) = f(x)f(y)$ ( $x, y \in \mathbb{R}$ ) mit $f(1) = e$ .

[#ng-4] 

Nebengedanken 4

Frage: Heißt das, wenn $x = 0{,}5 = y$ , dann kriegen wir $e$ raus? Wie würde es für $\mathbb{C}$ statt $\mathbb{R}$ aussehen?

Ja: Aus $f(0{,}5 + 0{,}5) = f(0{,}5) \cdot f(0{,}5)$ folgt $f(0{,}5)^2 = f(1) = e$ , und wegen $f(x) = f(x/2)^2 > 0$ ist $f(0{,}5) = \sqrt{e}$ eindeutig festgelegt.

Auf $\mathbb{C}$ reicht die Bedingung $f(1) = e$ (selbst mit Stetigkeit) hingegen nicht für die Eindeutigkeit aus: Da $\exp(2\pi i k) = 1$ für alle $k \in \mathbb{Z}$ gilt (siehe Eulersche Formel unten), erfüllen unendlich viele verschiedene Funktionen der Form $f_k(z) = \exp((1 + 2\pi i k)z)$ die Funktionalgleichung und $f_k(1) = e$ . Auf $\mathbb{C}$ braucht man daher die Vorgabe $\lim_{s \to 0} \frac{f(s)-1}{s} = 1$ aus Satz 3.12.

## [#die-reelle-exponentialfunktion-und-der-logarithmus] 6.3 Die reelle Exponentialfunktion und der Logarithmus

Betrachtet man die Einschränkung $\exp : \mathbb{R} \to \mathbb{R}$ , so gelten folgende Eigenschaften:

- 
 $\exp(x) > 0$ für alle $x \in \mathbb{R}$ , denn $\exp(x) = \left(\exp\left(\frac{x}{2}\right)\right)^2 \ge 0$ und $\exp(x)\exp(-x) = \exp(0) = 1 \neq 0$ .

- 
Strenge Monotonie: Für $x < y$ ist $t := y - x > 0$ , also $\exp(t) = \sum_{n=0}^{\infty} \frac{t^n}{n!} > 1$ , und somit $\exp(y) = \exp(x)\exp(t) > \exp(x)$ .

- 
Für alle $M > 0$ existiert ein $n \in \mathbb{N}$ mit $\exp(n) = e^n > M$ .

- 
Für alle $\varepsilon > 0$ existiert ein $n \in \mathbb{N}$ mit $\exp(-n) = e^{-n} < \varepsilon$ .

- 
Mit dem Zwischenwertsatz folgt daraus, dass $\exp : \mathbb{R} \to \mathbb{R}_+$ surjektiv ist. Aus der strengen Monotonie folgt die Injektivität ( $x_1 \neq x_2 \implies \exp(x_1) \neq \exp(x_2)$ ). Somit ist $\exp : \mathbb{R} \to \mathbb{R}_+$ bijektiv.

[#ng-5] 

Nebengedanken 5

Frage 1: Was wäre, wenn $x \to -\infty$ geht?

Für jedes reelle $x$ bleibt $\exp(x) > 0$ , die Funktion erreicht die $0$ also nie. Im Grenzwert $x \to -\infty$ nähert sie sich beliebig nahe von oben an $0$ an ( $\lim_{x \to -\infty} \exp(x) = 0$ ), was genau durch die vierte Eigenschaft (für jedes $\varepsilon > 0$ gibt es ein $n \in \mathbb{N}$ mit $0 < \exp(-n) < \varepsilon$ ) ausgedrückt wird.

Frage 2: Ist $M \in \mathbb{N}$ ?

Nein, $M > 0$ ist eine beliebige positive reelle Zahl ( $M \in \mathbb{R}_+$ ). Da $e > 2$ gilt, ist $e^n > 2^n > n$ , und nach dem Archimedischen Axiom findet man zu jedem reellen $M > 0$ ein $n \in \mathbb{N}$ mit $n > M$ .

[#bem-25] 

Bemerkung 25 (Wachstumsverhalten)

Für jedes feste $m \in \mathbb{N}$ gilt: $\lim_{x \to \infty} \frac{e^x}{x^m} = \infty.$ 

Beweis. Für $x > 0$ sind alle Summanden der Exponentialreihe positiv, also gilt: $e^x = \sum_{k=0}^{\infty} \frac{x^k}{k!} > \frac{x^{m+1}}{(m+1)!} \implies \frac{e^x}{x^m} > \frac{x}{(m+1)!} \xrightarrow{x \to \infty} \infty.$ Daraus folgen unmittelbar $\lim_{x \to \infty} \frac{x^m}{e^x} = 0$ sowie (mittels Substitution $t = -x$ ) $\lim_{x \to -\infty} e^x x^m = \lim_{t \to \infty} (-1)^m \frac{t^m}{e^t} = 0$ . :3

[#ng-6] 

Nebengedanken 6

Frage: Was wäre, wenn $m$ auch gegen $\infty$ geht?

Wenn $m = m(x)$ ebenfalls mit $x \to \infty$ wächst, hängt der Grenzwert davon ab, wie $m(x)$ im Vergleich zu $\frac{x}{\ln x}$ wächst. Es ist $\frac{e^x}{x^{m(x)}} = \exp\bigl(x - m(x)\ln x\bigr)$ , und daher:

- 
Gilt $x - m(x)\ln x \to +\infty$ (z. B.  $m(x) = \sqrt{x}$ oder $m(x) = \ln x$ ), so gilt $\frac{e^x}{x^{m(x)}} \to \infty$ .

- 
Gilt $x - m(x)\ln x \to -\infty$ (z. B.  $m(x) = x$ , dann ist $\frac{e^x}{x^x} = \left(\frac{e}{x}\right)^x \to 0$ ), so gilt $\frac{e^x}{x^{m(x)}} \to 0$ .

- 
Für $m(x) = \frac{x}{\ln x}$ ist $x^{m(x)} = \exp(m(x)\ln x) = e^x$ , also ist der Quotient konstant $1$ .

[#bem-26] 

Bemerkung 26

[#bem:ln] Da $\exp : \mathbb{R} \to \mathbb{R}_+$ bijektiv ist, existiert die Umkehrfunktion $\ln : \mathbb{R}_+ \to \mathbb{R}, \quad y \mapsto \exp^{-1}(y),$ genannt der natürliche Logarithmus (logarithmus naturalis).

[#ng-7] 

Nebengedanken 7

Frage: Wenn $e^x = \lim_{n \to \infty}\left(1 + \frac{x}{n}\right)^n$ ist, wie würde man damit die Umkehrfunktion bilden?

(Hinweis: In der Grenzformel steht ein Plus, da $(1 - \frac{x}{n})^n \to e^{-x}$ konvergiert.) Löst man die Näherung $y = \left(1 + \frac{x}{n}\right)^n$ für festes $n \in \mathbb{N}$ schrittweise nach $x$ auf, indem man erst die $n$ -te Wurzel zieht ( $y^{1/n} = 1 + \frac{x}{n}$ ) und dann umstellt, erhält man $x = n\left(y^{1/n} - 1\right)$ . Im Grenzwert $n \to \infty$ ergibt das die Darstellung $\ln(y) = \lim_{n \to \infty} n\left(y^{1/n} - 1\right) \qquad (y > 0).$ Begründung: Für $y = 1$ ist beides $0$ . Sei $y \ne 1$ und $a := \ln y \ne 0$ , $w_n := \frac{a}{n} \to 0$ . Dann ist $y^{1/n} = \exp(w_n)$ und $n\left(y^{1/n} - 1\right) = a \cdot \frac{\exp(w_n) - 1}{w_n} \longrightarrow a \cdot 1 = \ln y,$ denn $\frac{\exp(w) - 1}{w} = \sum_{k=0}^\infty \frac{w^k}{(k+1)!}$ ist eine Potenzreihe, also stetig, mit Wert $1$ bei $w = 0$ .

[#def-34] 

Definition 34 (Monotonie)

Eine reelle Funktion $f : I \to \mathbb{R}$ auf einem Intervall $I \subseteq \mathbb{R}$ heißt:

- 
monoton wachsend, wenn für alle $x, y \in I$ mit $x \le y$ gilt: $f(x) \le f(y)$ ,

- 
streng monoton wachsend, wenn für alle $x, y \in I$ mit $x < y$ gilt: $f(x) < f(y)$ ,

- 
monoton fallend, wenn für alle $x, y \in I$ mit $x \le y$ gilt: $f(x) \ge f(y)$ ,

- 
streng monoton fallend, wenn für alle $x, y \in I$ mit $x < y$ gilt: $f(x) > f(y)$ .

[#bem-27] 

Bemerkung 27

Strenge Monotonie impliziert Injektivität.

[#satz:umkehr] 

[#satz-3.13] 

Satz 3.13 (Stetigkeit der Umkehrfunktion)

Seien $I, J \subseteq \mathbb{R}$ Intervalle und $f : I \to J$ eine stetige, streng monotone Funktion mit $f(I) = J$ . Dann ist die Umkehrfunktion $g : J \to I$ , $y \mapsto f^{-1}(y)$ , ebenfalls stetig.

Beweis. Sei $y_0 \in J$ beliebig und $x_0 := g(y_0) \in I$ , also $y_0 = f(x_0)$ . O. B. d. A. sei $f$ streng monoton wachsend (andernfalls kehren sich die Ungleichungen um) und $x_0$ ein innerer Punkt von $I$ (für Randpunkte argumentiert man analog einseitig). Dann ist auch $g$ streng monoton wachsend: Aus $y_1 < y_2$ und $g(y_1) \ge g(y_2)$ würde $y_1 = f(g(y_1)) \ge f(g(y_2)) = y_2$ folgen – ein Widerspruch.

Sei $\varepsilon > 0$ hinreichend klein, sodass $x_0 - \varepsilon, x_0 + \varepsilon \in I$ . Wegen der strengen Monotonie von $f$ gilt: $f(x_0 - \varepsilon) < f(x_0) = y_0 < f(x_0 + \varepsilon).$ Wähle nun $\delta > 0$ mit $\delta \le \min\{y_0 - f(x_0 - \varepsilon),\, f(x_0 + \varepsilon) - y_0\}$ (in der Skizze ist $\delta$ kleiner als dieses Minimum gewählt). Dann gilt $f(x_0 - \varepsilon) \le y_0 - \delta < y_0 < y_0 + \delta \le f(x_0 + \varepsilon).$ 

Für jedes $y \in J$ mit $|y - y_0| < \delta$ gilt dann $f(x_0 - \varepsilon) < y < f(x_0 + \varepsilon)$ . Da $g$ streng monoton wachsend ist, folgt durch Anwenden von $g$ : $x_0 - \varepsilon < g(y) < x_0 + \varepsilon \iff |g(y) - g(y_0)| < \varepsilon.$ Somit ist $g$ in $y_0$ stetig. Daraus folgt insbesondere, dass der natürliche Logarithmus $\ln$ stetig ist. :3

[#bem-28] 

Bemerkung 28

Die Funktion $\ln : \mathbb{R}_+ \to \mathbb{R}$ ist streng monoton wachsend, bijektiv und stetig.

[#def-35] 

Definition 35 (Allgemeine Exponential- und Potenzfunktion)

Sei $a > 0$ . Für $x \in \mathbb{R}$ definieren wir die Exponentialfunktion zur Basis $a$ durch [#txt:potenz] $a^x := \exp(x \ln(a)).$ Für $\alpha \in \mathbb{R}$ und $x > 0$ setzen wir entsprechend die allgemeine Potenz $x^\alpha := \exp(\alpha \ln(x)).$ 

[#bem-29] 

Bemerkung 29

Für $a > 0$ , $a \neq 1$ und $y > 0$ gilt: $a^x = y \iff \exp(x \ln(a)) = y \iff x \ln(a) = \ln(y) \iff x = \frac{\ln(y)}{\ln(a)} =: \log_a(y),$ der Logarithmus zur Basis $a$ . Weiters gilt für alle $x, y > 0$ die Funktionalgleichung $\ln(x \cdot y) = \ln(x) + \ln(y),$ denn $\exp\bigl(\ln(x) + \ln(y)\bigr) = \exp(\ln x)\exp(\ln y) = x y$ (historische Anwendung: Berechnung von Produkten mittels Addition auf dem Rechenschieber).

[#bem-30] 

Bemerkung 30 (Wachstumsverhalten des Logarithmus)

Für jedes $\alpha > 0$ gilt:

- 
 $\displaystyle \lim_{x \to \infty} \frac{\ln(x)}{x^\alpha} = 0$ .

Begründung: Mit der Substitution $x = e^{t/\alpha}$ (also $t = \alpha \ln(x) \to \infty$ für $x \to \infty$ , und $x^\alpha = e^t$ ) erhält man $\lim_{x \to \infty} \frac{\ln(x)}{x^\alpha} = \lim_{t \to \infty} \frac{t / \alpha}{e^t} = 0.$ 

- 
 $\displaystyle \lim_{x \to 0^+} x^\alpha \ln(x) = 0$ .

Begründung: Mit der Substitution $x = e^{-t/\alpha}$ (also $t = -\alpha \ln(x) \to \infty$ für $x \to 0^+$ , und $x^\alpha = e^{-t}$ ) erhält man $\lim_{x \to 0^+} x^\alpha \ln(x) = \lim_{t \to \infty} e^{-t} \left(-\frac{t}{\alpha}\right) = 0.$ 

## [#sec:logreihe] 6.4 Binomische Reihe und logarithmische Reihe

Für $s \in \mathbb{C}$ und $|x| < 1$ ist die binomische Reihe definiert durch $B_s(x) := \sum_{n=0}^{\infty} \binom{s}{n} x^n.$ Für festes $x$ mit $|x| < 1$ gilt für alle $s, t \in \mathbb{C}$ die Funktionalgleichung $B_{s+t}(x) = B_s(x) B_t(x)$ (Vandermonde und Cauchy-Produkt), sowie $B_n(x) = (1+x)^n$ für $n \in \mathbb{Z}$ .

Sei nun $x \in (-1, 1)$ fest. Die Abbildung $s \mapsto B_s(x)$ erfüllt die Funktionalgleichung aus Satz 3.12. Der Grenzwert $c := \lim_{s \to 0} \frac{B_s(x) - 1}{s} = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n}$ existiert (gleichmäßige Konvergenz für $|s| \le 1$ , siehe Abschnitt „Funktionsgrenzwerte“), und ist als Grenzwert reeller Zahlen reell. Nach Satz 3.12 gilt daher $B_s(x) = \exp(cs)$ für alle $s \in \mathbb{C}$ , und mit $s = 1$ folgt $\exp(c) = B_1(x) = 1 + x$ . Da $c$ reell ist, bedeutet das $c = \ln(1+x)$ . Also gilt $B_s(x) = \exp\bigl(s \ln(1+x)\bigr) = (1+x)^s \qquad (s \in \mathbb{C}),$ wobei $(1+x)^s := \exp(s\ln(1+x))$ wie oben definiert wird, und es ergibt sich für $x \in (-1, 1)$ die logarithmische Reihe: $\ln(1+x) = c = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n}.$ 

[#bem-31] 

Bemerkung 31

[#bem:ln2] Für $0 < x < 1$ ist $\ln(1+x) = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n}$ eine alternierende Reihe mit monoton fallenden Beträgen der Glieder. Nach dem Leibniz-Kriterium gilt für die Restgliedabschätzung der $n$ -ten Partialsumme: $\left| \ln(1+x) - \sum_{k=1}^{n} (-1)^{k-1} \frac{x^k}{k} \right| \le \frac{x^{n+1}}{n+1} \qquad (0 < x < 1).$ Da beide Seiten stetig in $x$ sind (der Logarithmus ist stetig), liefert der Grenzübergang $x \to 1^-$ : $\left| \ln(2) - \sum_{k=1}^{n} \frac{(-1)^{k-1}}{k} \right| \le \frac{1}{n+1}.$ Für $n \to \infty$ folgt daraus der Wert der alternierenden harmonischen Reihe: $\sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{k} = \ln(2).$ 

[#bem-32] 

Bemerkung 32

Für $x \in (-1, 1)$ gilt neben $\ln(1+x) = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{x^n}{n}$ durch Ersetzen von $x$ durch $-x$ auch $\ln(1-x) = -\sum_{n=1}^{\infty} \frac{x^n}{n} \quad \text{bzw.} \quad \ln\left(\frac{1}{1-x}\right) = \sum_{n=1}^{\infty} \frac{x^n}{n}.$ Addition der beiden Reihen liefert für alle $x \in (-1, 1)$ : $\begin{aligned}
 \ln\left(\frac{1+x}{1-x}\right) &= \ln(1+x) + \ln\left(\frac{1}{1-x}\right) \\
 &= \sum_{n=1}^{\infty} \left(1 + (-1)^{n-1}\right) \frac{x^n}{n} \\
 &= 2 \sum_{n=0}^{\infty} \frac{x^{2n+1}}{2n+1},
\end{aligned}$ wobei der Ausdruck $\frac{1+x}{1-x}$ für $x \in (-1, 1)$ alle positiven reellen Werte $\mathbb{R}_+$ annimmt (zu $y > 0$ ist $x = \frac{y-1}{y+1} \in (-1,1)$ ).

## [#winkelfunktionen] 6.5 Winkelfunktionen

Für $x \in \mathbb{R}$ lässt sich die absolut konvergente Reihe von $\exp(ix)$ in gerade und ungerade Glieder aufspalten. Mit $i^{2n} = (-1)^n$ und $i^{2n+1} = i(-1)^n$ folgt: $\begin{aligned}
 \exp(ix) &= \sum_{n=0}^{\infty} \frac{(ix)^n}{n!} = \sum_{n=0}^{\infty} \frac{i^n x^n}{n!} \\
 &= \sum_{n=0}^{\infty} \frac{i^{2n} x^{2n}}{(2n)!} + \sum_{n=0}^{\infty} \frac{i^{2n+1} x^{2n+1}}{(2n+1)!} \\
 &= \underbrace{\sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!}}_{=: \, \cos(x)} + \, i \underbrace{\sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!}}_{=: \, \sin(x)}.
\end{aligned}$ Damit ergibt sich die Eulersche Formel für $x \in \mathbb{R}$ : $e^{ix} = \exp(ix) = \cos(x) + i\sin(x).$ Direkt aus den Reihendefinitionen folgen die Symmetrieeigenschaften $\cos(-x) = \cos(x) \quad \text{und} \quad \sin(-x) = -\sin(x)$ sowie der trigonometrische Pythagoras: $1 = e^{ix} \cdot e^{-ix} = \big(\cos(x) + i\sin(x)\big)\big(\cos(x) - i\sin(x)\big) = \cos^2(x) + \sin^2(x).$ Geometrisch bedeutet dies, dass der Punkt $\big(\cos(t), \sin(t)\big) \in \mathbb{R}^2$ für alle $t \in \mathbb{R}$ auf dem Einheitskreis (Kreis um den Ursprung mit Radius $1$ ) liegt.

[#ng-8] 

Nebengedanken 8

Ergänzendes Koordinatensystem (Symmetrie und trigonometrischer Pythagoras am Einheitskreis):

Zeichnet man in dasselbe Koordinatensystem zusätzlich das rechtwinklige Projektionsdreieck sowie den gespiegelten Winkel $-t$ (Punkt $P'$ ) ein, lassen sich sowohl der trigonometrische Pythagoras $\cos^2(t) + \sin^2(t) = 1$ als auch die Symmetrieeigenschaften $\cos(-t) = \cos(t)$ und $\sin(-t) = -\sin(t)$ direkt ablesen:

Aus $e^{i(s+t)} = e^{is} e^{it}$ für $s, t \in \mathbb{R}$ folgt: $\cos(s+t) + i\sin(s+t) = \big(\cos(s) + i\sin(s)\big)\big(\cos(t) + i\sin(t)\big).$ Durch Vergleich von Real- und Imaginärteil erhält man die Additionstheoreme: $\begin{aligned}
 \cos(s+t) &= \cos(s)\cos(t) - \sin(s)\sin(t), \\
 \sin(s+t) &= \sin(s)\cos(t) + \cos(s)\sin(t).
\end{aligned}$ Für $s = t$ ergeben sich daraus (mit $\sin^2(t) = 1 - \cos^2(t)$ ) die Doppelwinkelsätze: $\begin{aligned}
 \cos(2t) &= \cos^2(t) - \sin^2(t) = 2\cos^2(t) - 1, \\
 \sin(2t) &= 2\sin(t)\cos(t).
\end{aligned}$ 

Wegen $\cos^2(x) + \sin^2(x) = 1$ und $\cos^2(x), \sin^2(x) \ge 0$ gilt für alle $x \in \mathbb{R}$ $-1 \le \sin(x) \le 1 \quad \text{und} \quad -1 \le \cos(x) \le 1.$ 

Ersetzt man in den Additionstheoremen $t$ durch $-t$ und verwendet $\cos(-t) = \cos(t)$ , $\sin(-t) = -\sin(t)$ , so erhält man $\begin{aligned}
 \cos(s-t) &= \cos(s)\cos(t) + \sin(s)\sin(t), \\
 \sin(s-t) &= \sin(s)\cos(t) - \cos(s)\sin(t).
\end{aligned}$ Addition bzw. Subtraktion der Formeln für $s+t$ und $s-t$ liefert $\begin{aligned}
 \cos(s+t) + \cos(s-t) &= 2\cos(s)\cos(t), &
 \cos(s+t) - \cos(s-t) &= -2\sin(s)\sin(t), \\
 \sin(s+t) + \sin(s-t) &= 2\sin(s)\cos(t), &
 \sin(s+t) - \sin(s-t) &= 2\cos(s)\sin(t).
\end{aligned}$ Aufgelöst nach den Produkten ergeben sich die Produktformeln: $\begin{aligned}
 \cos(s)\cos(t) &= \tfrac{1}{2}\big(\cos(s+t) + \cos(s-t)\big), \\
 \sin(s)\sin(t) &= \tfrac{1}{2}\big(\cos(s-t) - \cos(s+t)\big), \\
 \sin(s)\cos(t) &= \tfrac{1}{2}\big(\sin(s+t) + \sin(s-t)\big), \\
 \cos(s)\sin(t) &= \tfrac{1}{2}\big(\sin(s+t) - \sin(s-t)\big).
\end{aligned}$ Setzt man $s = \frac{x+y}{2}$ und $t = \frac{x-y}{2}$ , also $s + t = x$ und $s - t = y$ , so erhält man die Summenformeln: $\begin{aligned}
 \cos(x) + \cos(y) &= 2\cos\Big(\frac{x+y}{2}\Big)\cos\Big(\frac{x-y}{2}\Big), \\
 \cos(x) - \cos(y) &= -2\sin\Big(\frac{x+y}{2}\Big)\sin\Big(\frac{x-y}{2}\Big), \\
 \sin(x) + \sin(y) &= 2\sin\Big(\frac{x+y}{2}\Big)\cos\Big(\frac{x-y}{2}\Big), \\
 \sin(x) - \sin(y) &= 2\cos\Big(\frac{x+y}{2}\Big)\sin\Big(\frac{x-y}{2}\Big).
\end{aligned}$ 

[#bem-33] 

Bemerkung 33 (Formelübersicht: Exponentialfunktion und Winkelfunktionen)

Exponentialfunktion und Logarithmus.  $\exp(z) = e^z = \sum_{n=0}^{\infty} \frac{z^n}{n!}, \qquad \exp\colon \mathbb{C} \to \mathbb{C},$ $e^x\colon \mathbb{R} \to \mathbb{R}_+, \qquad \ln\colon \mathbb{R}_+ \to \mathbb{R}.$ 

Eulersche Formel und Reihen. Für $x \in \mathbb{R}$ : $e^{ix} = \cos(x) + i\sin(x), \qquad
 \cos(x) = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!}, \qquad
 \sin(x) = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!},$ $\cos^2(x) + \sin^2(x) = 1 \quad \Longrightarrow \quad -1 \le \sin(x), \cos(x) \le 1.$ 

Additionstheoreme.  $\begin{aligned}
 \cos(s+t) &= \cos(s)\cos(t) - \sin(s)\sin(t), &
 \sin(s+t) &= \sin(s)\cos(t) + \cos(s)\sin(t), \\
 \cos(s-t) &= \cos(s)\cos(t) + \sin(s)\sin(t), &
 \sin(s-t) &= \sin(s)\cos(t) - \cos(s)\sin(t).
\end{aligned}$ 

Summen und Differenzen.  $\begin{aligned}
 \cos(s+t) + \cos(s-t) &= 2\cos(s)\cos(t), &
 \cos(s+t) - \cos(s-t) &= -2\sin(s)\sin(t), \\
 \sin(s+t) + \sin(s-t) &= 2\sin(s)\cos(t), &
 \sin(s+t) - \sin(s-t) &= 2\cos(s)\sin(t).
\end{aligned}$ 

Produktformeln.  $\begin{aligned}
 \cos(s)\cos(t) &= \tfrac{1}{2}\big(\cos(s+t) + \cos(s-t)\big), &
 \sin(s)\sin(t) &= \tfrac{1}{2}\big(\cos(s-t) - \cos(s+t)\big), \\
 \sin(s)\cos(t) &= \tfrac{1}{2}\big(\sin(s+t) + \sin(s-t)\big), &
 \cos(s)\sin(t) &= \tfrac{1}{2}\big(\sin(s+t) - \sin(s-t)\big).
\end{aligned}$ 

Summenformeln. Mit $s = \frac{x+y}{2}$ , $t = \frac{x-y}{2}$ , also $s+t = x$ und $s-t = y$ : $\begin{aligned}
 \cos(x) + \cos(y) &= 2\cos\Big(\tfrac{x+y}{2}\Big)\cos\Big(\tfrac{x-y}{2}\Big), &
 \cos(x) - \cos(y) &= -2\sin\Big(\tfrac{x+y}{2}\Big)\sin\Big(\tfrac{x-y}{2}\Big), \\
 \sin(x) + \sin(y) &= 2\sin\Big(\tfrac{x+y}{2}\Big)\cos\Big(\tfrac{x-y}{2}\Big), &
 \sin(x) - \sin(y) &= 2\cos\Big(\tfrac{x+y}{2}\Big)\sin\Big(\tfrac{x-y}{2}\Big).
\end{aligned}$ 

## [#abschätzungen-für-sinus-und-kosinus-und-die-zahl-pi] 6.6 Abschätzungen für Sinus und Kosinus und die Zahl $\pi$ 

Ausgeschrieben lautet die Sinusreihe $\sin(x) = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots .$ Für $x \neq 0$ darf man durch $x$ teilen: $\frac{\sin(x)}{x} = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n+1)!} = 1 - \frac{x^2}{6} + \frac{x^4}{120} - \cdots \qquad (x \neq 0).$ Die rechte Seite ist eine Potenzreihe mit Konvergenzradius $\infty$ (ihre Glieder sind betragsmäßig höchstens die von $e^{\lvert x\rvert}$ ). Sie stellt daher eine stetige Funktion auf $\mathbb{R}$ dar, und ihr Wert bei $x = 0$ ist $1$ . Also $\lim_{x \to 0} \frac{\sin(x)}{x} = 1.$ 

[#lem-9] 

Lemma 9 (Abschätzungen auf $[0,2]$ )

[#lem:abschaetzung] Für $x \in [0,2]$ gilt $\begin{aligned}
 1 - \frac{x^2}{2} &\le \cos(x) \le 1 - \frac{x^2}{2} + \frac{x^4}{24}, \\
 x - \frac{x^3}{6} &\le \sin(x) \le x.
\end{aligned}$ 

Beweis. $\sin$ und $\cos$ sind durch alternierende Reihen gegeben. Wir prüfen, ab welchem Index die Beträge der Glieder monoton fallen, und wenden dann das Leibniz-Kriterium (Satz 2.23) samt Einschachtelung $S_{2n+1} \le S \le S_{2n}$ an.

Kosinus. Sei $0 \le x \le 2$ und $a_n := \frac{x^{2n}}{(2n)!}$ . Dann $a_n \ge a_{n+1} \iff \frac{x^{2n}}{(2n)!} \ge \frac{x^{2n+2}}{(2n+2)!} \iff (2n+2)(2n+1) \ge x^2 .$ Für $n = 0$ verlangt das $2 \ge x^2$ , was nur für $x \le \sqrt2$ gilt. Für $n \ge 1$ ist $(2n+2)(2n+1) \ge 12 \ge 4 \ge x^2$ erfüllt. Ab dem Glied $a_1$ fallen die Beträge also monoton gegen $0$ . Wir wenden Leibniz daher auf $\cos(x) = 1 - \Big(\underbrace{a_1 - a_2 + a_3 - \cdots}_{=:\,T}\Big)$ an. Für die Partialsummen von $T$ gilt $a_1 - a_2 \le T \le a_1 - a_2 + a_3$ , also $1 - \frac{x^2}{2} + \frac{x^4}{24} - \frac{x^6}{720} \;\le\; \cos(x) \;\le\; 1 - \frac{x^2}{2} + \frac{x^4}{24}.$ Die rechte Ungleichung ist die obere Schranke. Für die untere ist $\frac{x^4}{24} - \frac{x^6}{720} = \frac{x^4}{24}\Big(1 - \frac{x^2}{30}\Big) \ge 0,$ da $x^2 \le 4 < 30$ (für $x > 0$ sogar $> 0$ ). Damit folgt $1 - \frac{x^2}{2} \le \cos(x)$ . (Ebenso direkt aus $T \le a_1$ .)

Sinus. Sei $0 \le x \le 2$ und $b_n := \frac{x^{2n+1}}{(2n+1)!}$ . Dann $b_n \ge b_{n+1} \iff \frac{x^{2n+1}}{(2n+1)!} \ge \frac{x^{2n+3}}{(2n+3)!} \iff (2n+3)(2n+2) \ge x^2 ,$ und das gilt für alle $n \ge 0$ , weil schon $(2n+3)(2n+2) \ge 6 \ge 4 \ge x^2$ . Leibniz liefert $S_1 \le \sin(x) \le S_0$ , also $x - \frac{x^3}{6} \le \sin(x) \le x. \qedhere$  :3

[#ng-9] 

Nebengedanken 9

Warum fängt man beim Kosinus erst bei $n = 1$ an?

Für $\sqrt2 < x \le 2$ ist $a_1 = \frac{x^2}{2} > 1 = a_0$ , die Beträge fallen also anfangs nicht. Das Leibniz-Kriterium darf erst ab dem Index angewandt werden, ab dem die Folge monoton fällt. Das erste Glied $1$ wird deshalb abgespalten. Beim Sinus ist die Bedingung schon für $n=0$ erfüllt ( $6 \ge x^2$ ).

[#bem-34] 

Bemerkung 34 (Positivität des Sinus)

[#bem:sinpos] Für $0 \le x \le 2$ gilt $\sin(x) \ge 0$ , und für $0 < x \le 2$ sogar $\sin(x) > 0$ .

Beweis. Nach dem Lemma ist $\sin(x) \ge x - \frac{x^3}{6} = x\Big(1 - \frac{x^2}{6}\Big) \ge x\Big(1 - \frac46\Big) = \frac{x}{3},$ und $\frac x3 \ge 0$ bzw.  $> 0$ für $x > 0$ . :3

Für $0 < x \le 2$ liefert das Lemma außerdem $1 - \frac{x^2}{6} \le \frac{\sin(x)}{x} \le 1$ . Da $\frac{\sin(x)}{x}$ gerade ist, folgt $\lim_{x \to 0}\frac{\sin(x)}{x} = 1$ auch mit dem Einzwicksatz.

[#bem-35] 

Bemerkung 35 (Vorzeichenwechsel im Argument des Sinus)

[#bem:vorzeichen] Für alle $x, y \in \mathbb{R}$ gilt $\sin\Big(\frac{y-x}{2}\Big) = -\sin\Big(\frac{x-y}{2}\Big).$ 

Beweis. Der Sinus ist ungerade, $\sin(-u) = -\sin(u)$ für alle $u \in \mathbb{R}$ : In der Reihe $\sin(u) = \sum_{n=0}^\infty (-1)^n \frac{u^{2n+1}}{(2n+1)!}$ kommen nur ungerade Potenzen vor, und $(-u)^{2n+1} = -u^{2n+1}$ . Mit $u = \frac{x-y}{2}$ ist $-u = \frac{y-x}{2}$ , also $\sin\big(\frac{y-x}{2}\big) = \sin(-u) = -\sin(u) = -\sin\big(\frac{x-y}{2}\big)$ . :3

[#bem-36] 

Bemerkung 36 (Monotonie des Kosinus)

[#bem:cosmono] $\cos\colon [0,2] \to \mathbb{R}$ ist streng monoton fallend ( $streng monoton fallend$ ).

Beweis. Seien $0 \le x < y \le 2$ . Nach der Summenformel und der Bemerkung zum Vorzeichenwechsel, $-\sin\big(\frac{x-y}{2}\big) = \sin\big(\frac{y-x}{2}\big)$ , ist $\cos(x) - \cos(y) = -2\sin\Big(\frac{x+y}{2}\Big)\sin\Big(\frac{x-y}{2}\Big)
 = 2\,\underbrace{\sin\Big(\frac{x+y}{2}\Big)}_{>0}\,\underbrace{\sin\Big(\frac{y-x}{2}\Big)}_{>0} > 0 .$ Beide Faktoren sind positiv nach der Bemerkung zur Positivität, denn $\frac{x+y}{2} \in (0,2]$ und $\frac{y-x}{2} \in (0,1]$ . Also $\cos(x) > \cos(y)$ . :3

Existenz der Nullstelle.  $\cos$ ist als Potenzreihe stetig. Nach dem Lemma gilt $\left.
\begin{aligned}
 \cos(\sqrt2) &\ge 1 - \frac{(\sqrt2)^2}{2} = 0 \\
 \cos(2) &\le 1 - 2 + \frac{16}{24} = -\frac13 < 0
\end{aligned}
\right\}
\ \overset{\text{ZWS}}{\Longrightarrow}\ \cos \text{ hat eine Nullstelle in } [\sqrt2, 2].$ Der Zwischenwertsatz (Satz 3.6) liefert die Nullstelle, die strenge Monotonie ihre Eindeutigkeit in $[0,2]$ . Mit der feineren Schranke aus dem Beweis ist sogar $\cos(\sqrt2) \ge \frac{4}{24} - \frac{8}{720} = \frac{7}{45} > 0$ , also liegt die Nullstelle in $(\sqrt2, 2)$ .

[#def-36] 

Definition 36 (Die Zahl $\pi$ )

[#def:pi] Die einzige Nullstelle des Kosinus im Intervall $[0,2]$ heißt $\frac{\pi}{2}$ .

Aus $\sqrt2 < \frac\pi2 < 2$ folgt $2\sqrt2 \approx 2{,}83 < \pi < 4$ .

[#bem-37] 

Bemerkung 37 (Spezielle Werte)

[#bem:spezwerte] $\begin{array}{c|ccccc}
 x & 0 & \frac\pi2 & \pi & \frac{3\pi}2 & 2\pi \\ \hline
 \cos(x) & 1 & 0 & -1 & 0 & 1 \\
 \sin(x) & 0 & 1 & 0 & -1 & 0
\end{array}$ Insbesondere $e^{i\pi} = -1$ und $e^{2\pi i} = 1$ .

Beweis. Nach Definition ist $\cos(\frac\pi2) = 0$ . Aus $\cos^2(\frac\pi2) + \sin^2(\frac\pi2) = 1$ folgt $\sin^2(\frac\pi2) = 1$ , also $\sin(\frac\pi2) = \pm1$ . Da $\frac\pi2 \in (0,2]$ , ist $\sin(\frac\pi2) > 0$ nach der Bemerkung zur Positivität, also $\sin(\frac\pi2) = 1$ . Mit den Additionstheoremen: $\begin{aligned}
 \cos(\pi) &= \cos\big(\tfrac\pi2 + \tfrac\pi2\big) = \cos(\tfrac\pi2)\cos(\tfrac\pi2) - \sin(\tfrac\pi2)\sin(\tfrac\pi2) = 0 - 1 = -1, \\
 \sin(\pi) &= \sin(\tfrac\pi2)\cos(\tfrac\pi2) + \cos(\tfrac\pi2)\sin(\tfrac\pi2) = 0, \\
 \cos(\tfrac{3\pi}2) &= \cos(\pi)\cos(\tfrac\pi2) - \sin(\pi)\sin(\tfrac\pi2) = 0, \\
 \sin(\tfrac{3\pi}2) &= \sin(\pi)\cos(\tfrac\pi2) + \cos(\pi)\sin(\tfrac\pi2) = -1, \\
 \cos(2\pi) &= \cos(\pi)\cos(\pi) - \sin(\pi)\sin(\pi) = 1, \\
 \sin(2\pi) &= 2\sin(\pi)\cos(\pi) = 0.
\end{aligned}$ Mit der Eulerschen Formel folgen $e^{i\pi} = \cos(\pi) + i\sin(\pi) = -1$ und $e^{2\pi i} = 1$ . :3

## [#periodizität-monotonie-und-arcusfunktionen] 6.7 Periodizität, Monotonie und Arcusfunktionen

[#bem-38] 

Bemerkung 38 (Periodizität)

Für alle $x \in \mathbb{R}$ gilt $\cos(x + 2\pi) = \cos(x)$ und $\sin(x + 2\pi) = \sin(x)$ . Das heißt, $\cos$ und $\sin$ sind periodisch mit Periode $2\pi$ .

Beweis. Nach den speziellen Werten ist $\cos(2\pi) = \cos(\pi)\cos(\pi) - \sin(\pi)\sin(\pi) = 1$ und $\sin(2\pi) = 0$ . Mit den Additionstheoremen: $\left.
\begin{aligned}
 \cos(x + 2\pi) &= \cos(x)\cos(2\pi) - \sin(x)\sin(2\pi) = \cos(x) \\
 \sin(x + 2\pi) &= \sin(x)\cos(2\pi) + \cos(x)\sin(2\pi) = \sin(x)
\end{aligned}
\ \right\}
\ \text{d.\,h.\ $\cos$ und $\sin$ sind $2\pi$-periodisch.} \qedhere$  :3

Kosinus auf $[0, \pi]$ . Mit $\cos(\pi) = -1$ und $\sin(\pi) = 0$ gilt $\cos(\pi - x) = \cos(\pi)\cos(x) + \sin(\pi)\sin(x) = -\cos(x).$ Auf $[0, \frac\pi2] \subseteq [0,2]$ ist $\cos$ streng monoton fallend ( $streng monoton fallend$ ). Für $\frac\pi2 \le x < y \le \pi$ ist $0 \le \pi - y < \pi - x \le \frac\pi2$ , also $\cos(x) = -\cos(\pi - x) > -\cos(\pi - y) = \cos(y).$ Damit fällt $\cos$ auch auf $[\frac\pi2, \pi]$ streng monoton, also auf ganz $[0, \pi]$ .

Also ist $\cos\colon [0, \pi] \to [-1, 1]$ streng monoton fallend und damit injektiv. Wegen $\cos(0) = 1$ , $\cos(\pi) = -1$ und der Stetigkeit nimmt $\cos$ nach dem Zwischenwertsatz jeden Wert in $[-1,1]$ an, ist also surjektiv. Insgesamt ist $\cos\colon [0,\pi] \to [-1,1]$ bijektiv.

[#def-37] 

Definition 37 (Arcus cosinus)

[#def:arccos] Die Umkehrfunktion von $\cos\colon [0, \pi] \to [-1, 1]$ heißt Arcus cosinus, $\arccos\colon [-1, 1] \to [0, \pi].$ 

Nach Satz 3.13 ist $\arccos$ stetig, und als Umkehrfunktion einer fallenden Funktion ebenfalls streng monoton fallend.

Kosinus auf $[\pi, 2\pi]$ . Ebenso gilt $\cos(x + \pi) = \cos(x)\cos(\pi) - \sin(x)\sin(\pi) = -\cos(x)$ . Für $x \in [\pi, 2\pi]$ ist $x - \pi \in [0, \pi]$ und $\cos(x) = -\cos(x - \pi)$ . Da $\cos$ auf $[0,\pi]$ fällt, ist $\cos\colon [\pi, 2\pi] \to [-1, 1]$ streng monoton wachsend ( $streng monoton wachsend$ ).

Sinus als verschobener Kosinus. Mit $\cos(\frac\pi2) = 0$ und $\sin(\frac\pi2) = 1$ gilt $\begin{aligned}
 \cos\big(x - \tfrac\pi2\big) &= \cos(x)\cos(\tfrac\pi2) + \sin(x)\sin(\tfrac\pi2) = \sin(x), \\
 \sin\big(x - \tfrac\pi2\big) &= \sin(x)\cos(\tfrac\pi2) - \cos(x)\sin(\tfrac\pi2) = -\cos(x).
\end{aligned}$ Der Graph des Sinus ist also der um $\frac\pi2$ nach rechts verschobene Graph des Kosinus.

Sinus auf $[-\frac\pi2, \frac\pi2]$ . Für $x \in [-\frac\pi2, \frac\pi2]$ ist $\sin(x) = \cos(x - \frac\pi2)$ mit $x - \frac\pi2 \in [-\pi, 0]$ . Auf $[-\pi, 0]$ ist $\cos$ streng monoton wachsend, denn $\cos(u) = \cos(-u)$ und $-u$ läuft fallend durch $[0, \pi]$ , wo $\cos$ fällt. Also ist $\sin$ auf $[-\frac\pi2, \frac\pi2]$ streng monoton wachsend ( $streng monoton wachsend$ ). Wegen $\sin(-\frac\pi2) = -1$ , $\sin(\frac\pi2) = 1$ und dem Zwischenwertsatz ist $\sin\colon \big[-\tfrac\pi2, \tfrac\pi2\big] \to [-1, 1] \quad \text{streng monoton wachsend und surjektiv, also bijektiv.}$ 

[#def-38] 

Definition 38 (Arcus sinus)

[#def:arcsin] Die Umkehrfunktion von $\sin\colon [-\frac\pi2, \frac\pi2] \to [-1, 1]$ heißt Arcus sinus, $\arcsin\colon [-1, 1] \to \big[-\tfrac\pi2, \tfrac\pi2\big].$ 

Nach Satz 3.13 ist $\arcsin$ stetig und streng monoton wachsend.

[#bem-39] 

Bemerkung 39 (Kosinus und Sinus über die Exponentialfunktion)

[#bem:cossinexp] Für $x \in \mathbb{R}$ gilt $\cos(x) = \frac12\big(e^{ix} + e^{-ix}\big) = \operatorname{Re}\big(e^{ix}\big), \qquad
 \sin(x) = \frac{1}{2i}\big(e^{ix} - e^{-ix}\big) = \operatorname{Im}\big(e^{ix}\big).$ 

Beweis. Nach der Eulerschen Formel und den Symmetrien ist $e^{ix} = \cos(x) + i\sin(x)$ und $e^{-ix} = \cos(x) - i\sin(x)$ . Addition liefert $e^{ix} + e^{-ix} = 2\cos(x)$ , Subtraktion $e^{ix} - e^{-ix} = 2i\sin(x)$ . Da $\cos(x), \sin(x) \in \mathbb{R}$ , sind das gerade Real- und Imaginärteil von $e^{ix}$ . :3

[#ng-10] 

Nebengedanken 10

Gilt das auch für komplexe Argumente?

Die Reihen für $\cos$ und $\sin$ konvergieren für alle $z \in \mathbb{C}$ , und die Formeln $\cos(z) = \frac12(e^{iz} + e^{-iz})$ , $\sin(z) = \frac1{2i}(e^{iz} - e^{-iz})$ bleiben richtig (gleiche Rechnung mit den Reihen). Die Darstellung als $\operatorname{Re}(e^{iz})$ bzw.  $\operatorname{Im}(e^{iz})$ gilt aber nur für reelles $x$ : Für $z \notin \mathbb{R}$ sind $\cos(z)$ und $\sin(z)$ im Allgemeinen nicht reell und auch nicht durch $1$ beschränkt, z. B.  $\cos(i) = \frac12(e^{-1} + e) \approx 1{,}54$ .

## [#gerade-und-ungerade-funktionen-tangens-und-cotangens] 6.8 Gerade und ungerade Funktionen, Tangens und Cotangens

Zur Erinnerung: $\frac\pi2$ ist nach Definition die erste (positive) Nullstelle des Kosinus. Aus $\cos(\pi) = -1$ , $\sin(\pi) = 0$ und den Additionstheoremen folgen $\begin{aligned}
 \cos(x + 2\pi) &= \cos(x), & \qquad \cos(x + \pi) &= \cos(x)\cos(\pi) - \sin(x)\sin(\pi) = -\cos(x), \\
 \sin(x + 2\pi) &= \sin(x), & \qquad \sin(x + \pi) &= \sin(x)\cos(\pi) + \cos(x)\sin(\pi) = -\sin(x).
\end{aligned}$ 

[#def-39] 

Definition 39 (Gerade und ungerade Funktionen)

[#def:gerade] Eine Funktion $f\colon \mathbb{R} \to \mathbb{R}$ heißt

- 
gerade, wenn $\quad f(-x) = f(x) \quad$ für alle $x \in \mathbb{R}$ ,

- 
ungerade, wenn $\quad f(-x) = -f(x) \quad$ für alle $x \in \mathbb{R}$ .

Geometrisch: Bei einer geraden Funktion ist die $y$ -Achse Symmetrieachse des Graphen. Eine ungerade Funktion ist punktsymmetrisch bezüglich des Ursprungs. Beispiele: $x^2$ , $\lvert x\rvert$ sind gerade, $x$ , $x^3$ sind ungerade.

[#bem-40] 

Bemerkung 40 (Symmetrie von Kosinus und Sinus)

 $\cos$ ist eine gerade Funktion, $\sin$ ist eine ungerade Funktion.

Beweis. In der Reihe $\cos(x) = \sum_{n=0}^\infty (-1)^n \frac{x^{2n}}{(2n)!}$ kommen nur gerade Potenzen vor, und $(-x)^{2n} = x^{2n}$ . Also $\cos(-x) = \cos(x)$ . In der Sinusreihe kommen nur ungerade Potenzen vor, und $(-x)^{2n+1} = -x^{2n+1}$ . Also $\sin(-x) = -\sin(x)$ (vgl. die Bemerkung zum Vorzeichenwechsel im Argument des Sinus). :3

[#bem-41] 

Bemerkung 41 (Nullstellen von Kosinus und Sinus)

[#bem:nullstellen] $\cos(x) = 0 \iff x \in \tfrac\pi2 + \pi\mathbb{Z}, \qquad\qquad \sin(x) = 0 \iff x \in \pi\mathbb{Z}.$ 

Beweis. Auf $[0, \pi]$ ist $\cos$ streng monoton fallend, hat dort also höchstens eine Nullstelle, nämlich $\frac\pi2$ . Wegen $\cos(x + \pi) = -\cos(x)$ hat $\cos$ in jedem Intervall $[k\pi, (k+1)\pi]$ , $k \in \mathbb{Z}$ , genau die Nullstelle $\frac\pi2 + k\pi$ . Für den Sinus ist $\sin(x) = \cos(x - \frac\pi2)$ , also $\sin(x) = 0 \iff x - \frac\pi2 \in \frac\pi2 + \pi\mathbb{Z} \iff x \in \pi\mathbb{Z}$ . :3

[#def-40] 

Definition 40 (Tangens und Cotangens)

Die Funktionen $\begin{aligned}
 \tan(x) &= \frac{\sin(x)}{\cos(x)} \qquad \text{für } x \in \mathbb{R} \setminus \big(\tfrac\pi2 + \pi\mathbb{Z}\big), \\
 \cot(x) &= \frac{\cos(x)}{\sin(x)} \qquad \text{für } x \in \mathbb{R} \setminus \pi\mathbb{Z}
\end{aligned}$ heißen Tangens und Cotangens. (Statt $\cot$ schreibt man manchmal auch $\operatorname{ctg}$ .)

Die ausgenommenen Punkte sind nach der vorigen Bemerkung genau die Nullstellen des Nenners.

Tangens auf $(-\frac\pi2, \frac\pi2)$ . Betrachte $\tan\colon (-\frac\pi2, \frac\pi2) \to \mathbb{R}$ .

- 
Monotonie auf $(0, \frac\pi2)$ : Für $0 < x < y < \frac\pi2$ ist $0 < \sin(x) < \sin(y)$ ( $\sin streng monoton wachsend$ ) und $\cos(x) > \cos(y) > 0$ ( $\cos streng monoton fallend$ ). Also $\tan(x) = \frac{\sin(x)}{\cos(x)} < \frac{\sin(y)}{\cos(x)} < \frac{\sin(y)}{\cos(y)} = \tan(y).$ $\tan$ ist auf $[0, \frac\pi2)$ also streng monoton wachsend ( $streng monoton wachsend$ ), mit $\tan(0) = 0$ und $\tan > 0$ auf $(0,\frac\pi2)$ .

- 
Symmetrie: $\tan(-x) = \frac{\sin(-x)}{\cos(-x)} = \frac{-\sin(x)}{\cos(x)} = -\tan(x)$ , der Tangens ist ungerade. Damit wächst $\tan$ auch auf $(-\frac\pi2, 0]$ streng und ist dort $\le 0$ . Zusammen ist $\tan$ auf ganz $(-\frac\pi2, \frac\pi2)$ streng monoton wachsend, also injektiv.

- 
Grenzwerte an den Rändern: $\lim_{x \to \frac\pi2 -} \tan(x) = \lim_{x \to \frac\pi2 -} \frac{\sin(x)}{\cos(x)} = +\infty, \qquad
 \lim_{x \to -\frac\pi2 +} \tan(x) = -\infty.$ Ausgeschrieben: Für alle $c > 0$ gibt es ein $\delta > 0$ mit $\tfrac\pi2 - \delta < x < \tfrac\pi2 \ \Longrightarrow\ \tan(x) > c.$ Denn $\sin$ und $\cos$ sind stetig mit $\sin(\frac\pi2) = 1$ , $\cos(\frac\pi2) = 0$ . Es gibt also ein $\delta \in (0, \frac\pi2)$ , sodass für $\frac\pi2 - \delta < x < \frac\pi2$ gilt: $\sin(x) > \frac12$ und $0 < \cos(x) < \frac1{2c}$ (positiv, da $x \in (0,\frac\pi2)$ ). Dann ist $\tan(x) > \frac{1/2}{1/(2c)} = c$ . Der linke Rand folgt aus $\tan(-x) = -\tan(x)$ .

- 
Surjektivität: Sei $y \in \mathbb{R}$ . Wegen der Grenzwerte gibt es $a < b$ in $(-\frac\pi2, \frac\pi2)$ mit $\tan(a) < y < \tan(b)$ . $\tan$ ist auf $[a,b]$ stetig, nach dem Zwischenwertsatz gibt es also $x \in (a,b)$ mit $\tan(x) = y$ .

Also ist $\tan\colon \big(-\tfrac\pi2, \tfrac\pi2\big) \to \mathbb{R}
 \quad \underbrace{\text{injektiv}}_{\text{streng monoton wachsend}}
 \ \text{und}\ \underbrace{\text{surjektiv}}_{\text{Grenzwerte + ZWS}},
 \quad\text{also bijektiv.}$ 

[#def-41] 

Definition 41 (Arcus tangens)

[#def:arctan] Die Umkehrfunktion von $\tan\colon (-\frac\pi2, \frac\pi2) \to \mathbb{R}$ heißt Arcus tangens, $\arctan\colon \mathbb{R} \to \big(-\tfrac\pi2, \tfrac\pi2\big).$ 

 $\arctan$ ist stetig (Satz 3.13), streng monoton wachsend und ungerade, mit $\lim_{x \to +\infty} \arctan(x) = \frac\pi2, \qquad \lim_{x \to -\infty} \arctan(x) = -\frac\pi2.$ Die senkrechten Geraden $x = \pm\frac\pi2$ beim Tangens (Polstellen) werden beim Arcus tangens zu waagrechten Asymptoten $y = \pm\frac\pi2$ .

[#bem-42] 

Bemerkung 42 (Periode $\pi$ )

 $\tan(x + \pi) = \tan(x)$ und $\cot(x + \pi) = \cot(x)$ . Tangens und Cotangens haben also die Periode $\pi$ .

Beweis. $\tan(x + \pi) = \frac{\sin(x+\pi)}{\cos(x+\pi)} = \frac{-\sin(x)}{-\cos(x)} = \tan(x)$ , ebenso für $\cot$ . :3

Cotangens auf $(0, \pi)$ . Auf $(0,\pi)$ ist $\sin > 0$ , also $\cot$ dort definiert. Mit $\sin(x - \frac\pi2) = -\cos(x)$ und $\cos(x - \frac\pi2) = \sin(x)$ gilt $\cot(x) = \frac{\cos(x)}{\sin(x)} = -\frac{\sin(x - \frac\pi2)}{\cos(x - \frac\pi2)} = -\tan\big(x - \tfrac\pi2\big), \qquad x - \tfrac\pi2 \in \big(-\tfrac\pi2, \tfrac\pi2\big).$ Der Cotangens auf $(0,\pi)$ ist also der verschobene und gespiegelte Tangens. Daraus folgt alles Weitere: $\lim_{x \to 0+} \cot(x) = +\infty, \qquad \lim_{x \to \pi-} \cot(x) = -\infty,$ und $\cot\colon (0, \pi) \to \mathbb{R}$ ist streng monoton fallend ( $streng monoton fallend$ ) und bijektiv, mit Nullstelle $\frac\pi2$ .

[#def-42] 

Definition 42 (Arcus cotangens)

Die Umkehrfunktion von $\cot\colon (0, \pi) \to \mathbb{R}$ heißt Arcus cotangens, $\operatorname{arccot}\colon \mathbb{R} \to (0, \pi).$ 

 $\operatorname{arccot}$ ist stetig und streng monoton fallend, mit $\lim_{x \to -\infty} \operatorname{arccot}(x) = \pi$ und $\lim_{x \to +\infty} \operatorname{arccot}(x) = 0$ .

[#bem-43] 

Bemerkung 43 (Additionstheorem des Tangens)

Für $x, y \in \mathbb{R}$ mit $\cos(x), \cos(y), \cos(x+y) \neq 0$ gilt $\tan(x + y) = \frac{\tan(x) + \tan(y)}{1 - \tan(x)\tan(y)}.$ 

Beweis. Mit den Additionstheoremen von $\sin$ und $\cos$ , dann Zähler und Nenner durch $\cos(x)\cos(y) \neq 0$ geteilt: $\tan(x+y) = \frac{\sin(x+y)}{\cos(x+y)}
 = \frac{\sin(x)\cos(y) + \cos(x)\sin(y)}{\cos(x)\cos(y) - \sin(x)\sin(y)}
 = \frac{\frac{\sin(x)}{\cos(x)} + \frac{\sin(y)}{\cos(y)}}{1 - \frac{\sin(x)}{\cos(x)} \cdot \frac{\sin(y)}{\cos(y)}}
 = \frac{\tan(x) + \tan(y)}{1 - \tan(x)\tan(y)}.$ Der Nenner $1 - \tan(x)\tan(y) = \frac{\cos(x+y)}{\cos(x)\cos(y)}$ ist $\neq 0$ , weil $\cos(x+y) \neq 0$ . :3

[#bem-44] 

Bemerkung 44 (Additionstheorem des Arcus tangens)

[#bem:arctanadd] Für $s, t \in \mathbb{R}$ mit $st < 1$ gilt $\arctan(s) + \arctan(t) = \arctan\Big(\frac{s + t}{1 - st}\Big).$ 

Beweis. Setze $x = \arctan(s)$ und $y = \arctan(t)$ , also $s = \tan(x)$ , $t = \tan(y)$ mit $x, y \in (-\frac\pi2, \frac\pi2)$ .

Schritt 1: $st < 1 \Rightarrow x + y \in (-\frac\pi2, \frac\pi2)$ . Haben $x$ und $y$ verschiedene Vorzeichen oder ist eines $0$ , so ist $\lvert x + y\rvert < \frac\pi2$ ohnehin. Seien $x, y > 0$ . Dann ist $\frac\pi2 - x \in (0, \frac\pi2)$ und $\tan(\frac\pi2 - x) = \frac{\cos(x)}{\sin(x)} = \frac{1}{\tan(x)}$ . Weil $\tan$ auf $(0,\frac\pi2)$ streng wächst, gilt $x + y < \tfrac\pi2 \iff y < \tfrac\pi2 - x \iff \tan(y) < \frac{1}{\tan(x)} \iff st < 1.$ Für $x, y < 0$ folgt dasselbe mit $-x, -y$ , da $\tan$ ungerade ist.

Schritt 2. Wegen $x + y \in (-\frac\pi2, \frac\pi2)$ ist $\cos(x+y) > 0$ , das Additionstheorem des Tangens gibt $\tan(x + y) = \frac{s + t}{1 - st}.$ Da $x + y$ im Wertebereich $(-\frac\pi2, \frac\pi2)$ des $\arctan$ liegt, folgt $x + y = \arctan\big(\frac{s+t}{1-st}\big)$ . :3

[#ng-11] 

Nebengedanken 11

Was passiert für $st \ge 1$ ?

Für $st = 1$ ist der Bruch nicht definiert. Dann ist $x + y = \pm\frac\pi2$ , z. B.  $\arctan(s) + \arctan(\frac1s) = \frac\pi2$ für $s > 0$ . Für $st > 1$ liegt $x + y$ außerhalb von $(-\frac\pi2, \frac\pi2)$ , und man muss $\pm\pi$ korrigieren: Für $s, t > 0$ gilt dann $\arctan(s) + \arctan(t) = \arctan\big(\frac{s+t}{1-st}\big) + \pi$ . Beispiel: $s = t = 2$ ergibt links etwa $2{,}21$ , rechts $\arctan(-\frac43) + \pi \approx -0{,}93 + 3{,}14 = 2{,}21$ .

## [#der-einheitskreis] 6.9 Der Einheitskreis

Für $t \in \mathbb{R}$ sei $\vec{x}(t) = \begin{pmatrix} x(t) \\ y(t) \end{pmatrix} = \begin{pmatrix} \cos(t) \\ \sin(t) \end{pmatrix} \in \mathbb{R}^2 .$ Wegen $x(t)^2 + y(t)^2 = \cos^2(t) + \sin^2(t) = 1$ liegt $\vec{x}(t)$ auf dem Einheitskreis $\{(x,y) \in \mathbb{R}^2 : x^2 + y^2 = 1\}.$ $\cos(t)$ ist die $x$ -Koordinate, $\sin(t)$ die $y$ -Koordinate des Punktes. Besondere Punkte: $t = 0:\ (1,0), \qquad t = \tfrac\pi2:\ (0,1), \qquad t = \pi:\ (-1,0), \qquad t = \tfrac{3\pi}2:\ (0,-1).$ 

 $\tan$ und $\cot$ am Einheitskreis. Verlängert man den Strahl durch $\vec x(t)$ bis zur senkrechten Geraden $x = 1$ , so schneidet er sie in der Höhe $\tan(t)$ . Nach dem Strahlensatz verhält sich diese Höhe zu $1$ wie $\sin(t)$ zu $\cos(t)$ : $\frac{\text{Höhe}}{1} = \frac{\sin(t)}{\cos(t)} = \tan(t).$ Ebenso schneidet der Strahl die waagrechte Gerade $y = 1$ an der Stelle $\frac{\cos(t)}{\sin(t)} = \cot(t)$ . (Gezeichnet ist der Fall $0 < t < \frac\pi2$ .)

Monotonie am Kreis abgelesen. Läuft $t$ von $0$ bis $\pi$ , so durchläuft $\vec{x}(t)$ den oberen Halbkreis gegen den Uhrzeigersinn, und die $x$ -Koordinate $\cos(t)$ wandert von $1$ nach $-1$ . Läuft $t$ von $\pi$ bis $2\pi$ , so durchläuft $\vec x(t)$ den unteren Halbkreis, wieder gegen den Uhrzeigersinn, und $\cos(t)$ wandert von $-1$ zurück nach $1$ : $\cos\colon [0, \pi] \to [-1, 1]\ \ streng monoton fallend , \qquad\qquad \cos\colon [\pi, 2\pi] \to [-1, 1]\ \ streng monoton wachsend .$ 

[#ng-12] 

Nebengedanken 12

Warum heißt $t$ „ Winkel“?

Bisher ist $t$ nur der Parameter in $\vec x(t)$ . Man kann zeigen (siehe den Abschnitt zur Bogenlänge am Einheitskreis), dass der Kreisbogen von $(1,0)$ bis $\vec{x}(t)$ genau die Länge $t$ hat. $t$ ist also der Winkel im Bogenmaß, und $2\pi$ ist der Umfang des Einheitskreises. Das passt zur Periode $2\pi$ : Nach einem vollen Umlauf ist man wieder am Ausgangspunkt.

## [#polarkoordinaten-und-n-te-wurzeln] 6.10 Polarkoordinaten und $n$ -te Wurzeln

[#bem-45] 

Bemerkung 45 (Parametrisierung des Einheitskreises)

[#bem:param] Die Abbildung $[0, 2\pi) \to \{(x,y) \in \mathbb{R}^2 : x^2 + y^2 = 1\}, \qquad t \mapsto \begin{pmatrix} \cos(t) \\ \sin(t) \end{pmatrix}$ ist eine Bijektion zwischen dem Intervall $[0, 2\pi)$ und der Kreislinie.

Beweis. Surjektiv: Sei $x^2 + y^2 = 1$ . Dann ist $x \in [-1, 1]$ , und $t_0 := \arccos(x) \in [0, \pi]$ (Arcus cosinus) erfüllt $\cos(t_0) = x$ und $\sin(t_0) = \sqrt{1 - x^2} = \lvert y\rvert$ (denn $\sin \ge 0$ auf $[0,\pi]$ ). Ist $y \ge 0$ , so nimm $t = t_0$ . Ist $y < 0$ , so ist $\lvert x\rvert < 1$ , also $t_0 \in (0, \pi)$ , und $t = 2\pi - t_0 \in (\pi, 2\pi)$ erfüllt $\cos(t) = \cos(t_0) = x$ und $\sin(t) = -\sin(t_0) = y$ .

Injektiv: Seien $s, t \in [0, 2\pi)$ mit gleichem Bildpunkt. Auf $[0, \pi]$ ist $\sin \ge 0$ , auf $(\pi, 2\pi)$ ist $\sin < 0$ . Wegen $\sin(s) = \sin(t)$ liegen $s$ und $t$ also beide in $[0, \pi]$ oder beide in $(\pi, 2\pi)$ . Auf beiden Intervallen ist $\cos$ streng monoton, also injektiv. Aus $\cos(s) = \cos(t)$ folgt $s = t$ . :3

Der komplexe Einheitskreis. Mit der Eulerschen Formel ist $\cos(t) + i\sin(t) = e^{it}$ . Die Abbildung $t \mapsto e^{it}, \qquad t \in [0, 2\pi),$ durchläuft also genau einmal den komplexen Einheitskreis $\{z \in \mathbb{C} : \lvert z\rvert = 1\}$ . Wir bezeichnen $\vec{x}(t)$ bzw.  $e^{it}$ als die Standard-Parametrisierung des Einheitskreises.

[#bem-46] 

Bemerkung 46

[#bem:intervall] Es ist gelegentlich günstig, den Parameter $t$ im Intervall $(-\pi, \pi]$ laufen zu lassen. Auch $(-\pi, \pi] \to \{\lvert z\rvert = 1\}$ , $t \mapsto e^{it}$ , ist eine Bijektion. Das folgt aus der Bemerkung oben und $e^{i(t + 2\pi)} = e^{it}$ .

[#ng-13] 

Nebengedanken 13

Wann ist $e^{ia} = e^{ib}$ ?[#ng:eia] 

Genau dann, wenn $a - b \in 2\pi\mathbb{Z}$ . Denn $e^{ia} = e^{ib} \iff e^{i(a-b)} = 1$ . Schreibe $a - b = 2\pi m + t$ mit $m \in \mathbb{Z}$ , $t \in [0, 2\pi)$ . Dann ist $e^{i(a-b)} = e^{it}$ , und $e^{it} = 1 = e^{i0}$ gilt wegen der Injektivität nur für $t = 0$ . Diese Tatsache brauchen wir unten bei den $n$ -ten Wurzeln.

Polarkoordinaten. Sei $(x, y) \in \mathbb{R}^2 \setminus \{(0,0)\}$ und $r := \sqrt{x^2 + y^2} > 0$ . Dann $(x, y) = \underbrace{\sqrt{x^2 + y^2}}_{=\, r}\ \underbrace{\Big(\frac{x}{\sqrt{x^2+y^2}}, \frac{y}{\sqrt{x^2+y^2}}\Big)}_{\text{Punkt auf dem Einheitskreis}} .$ Der zweite Faktor hat Länge $1$ . Nach der Bemerkung zur Parametrisierung gibt es also genau ein $\varphi \in [0, 2\pi)$ mit $(x, y) = r\,\big(\cos(\varphi), \sin(\varphi)\big) = \big(r\cos(\varphi),\ r\sin(\varphi)\big), \qquad r > 0,\ \varphi \in [0, 2\pi).$ 

Die Darstellung $(x,y) = (r\cos(\varphi), r\sin(\varphi))$ mit $r > 0$ und $\varphi \in [0, 2\pi)$ der Punkte von $\mathbb{R}^2 \setminus \{(0,0)\}$ heißt Darstellung in Polarkoordinaten. Dabei ist $r = \sqrt{x^2+y^2}$ der Abstand zum Ursprung und $\varphi$ der Winkel zur positiven $x$ -Achse.

Polarkoordinatendarstellung komplexer Zahlen. Für $z = x + iy \in \mathbb{C} \setminus \{0\}$ ist $r = \lvert z\rvert$ , und es gilt $z = \lvert z\rvert\, e^{i\varphi}, \qquad \varphi =: \operatorname{Arg}(z) \in [0, 2\pi) \quad \text{(\emph{Argument} von $z$)}.$ Für $z = 0$ ist kein Argument definiert. (Viele Bücher wählen das Argument in $(-\pi, \pi]$ , siehe die Bemerkung oben. Für die Rechnungen ist das egal.)

 $n$ -te Wurzeln. Sei $n \in \mathbb{N}$ , $n \ge 1$ , und $w \in \mathbb{C} \setminus \{0\}$ mit $w = \lvert w\rvert\, e^{i\Phi}$ , $\Phi = \operatorname{Arg}(w)$ . Gesucht sind alle $z$ mit $z^n = w$ .

Für $z = \lvert z\rvert e^{i\varphi}$ ist wegen der Funktionalgleichung $z^n = \lvert z\rvert^n e^{in\varphi}$ . Eine Lösung findet man sofort: Mit $\lvert z\rvert = \sqrt[n]{\lvert w\rvert}, \qquad n\varphi = \Phi, \quad \text{also}\quad z = \sqrt[n]{\lvert w\rvert}\; e^{i\Phi/n},$ ist $z^n = \lvert w\rvert\, e^{i\Phi} = w$ . Dabei ist $\sqrt[n]{\lvert w\rvert}$ die (positive, reelle) $n$ -te Wurzel der Zahl $\lvert w\rvert > 0$ . Das so gebaute $z$ ist eine $n$ -te Wurzel aus $w$ .

Alle Lösungen. $z^n = w$ bedeutet $\lvert z\rvert^n e^{in\varphi} = \lvert w\rvert e^{i\Phi}$ . Vergleich der Beträge gibt $\lvert z\rvert = \sqrt[n]{\lvert w\rvert}$ . Dann bleibt $e^{in\varphi} = e^{i\Phi}$ , und nach den Nebengedanken oben ist das äquivalent zu $n\varphi = \Phi + 2k\pi, \quad k \in \mathbb{Z}, \qquad\text{also}\qquad \varphi = \frac{\Phi}{n} + \frac{2k\pi}{n}.$ Verlangt man $\varphi \in [0, 2\pi)$ , so bleiben wegen $0 \le \frac\Phi n < \frac{2\pi}{n}$ genau die Werte $k \in \{0, \dots, n-1\}$ .

[#bem-47] 

Bemerkung 47 ( $n$ -te Wurzeln komplexer Zahlen)

[#bem:nwurzeln] Sei $w = \lvert w\rvert e^{i\Phi} \in \mathbb{C} \setminus \{0\}$ und $n \ge 1$ . Dann sind $z_k = \sqrt[n]{\lvert w\rvert}\; e^{i\frac{\Phi}{n}}\; e^{i\frac{2k\pi}{n}}, \qquad k = 0, \dots, n-1,$ die $n$ verschiedenen Lösungen von $z^n = w$ .

Die Lösungen liegen auf dem Kreis mit Radius $\sqrt[n]{\lvert w\rvert}$ und bilden die Ecken eines regelmäßigen $n$ -Ecks. Von einer zur nächsten kommt man durch Multiplikation mit $e^{2\pi i/n}$ . Für $w = 1$ heißen die $z_k = e^{2k\pi i/n}$ die $n$ -ten Einheitswurzeln.

Lernbeispiel: $z^3 = -8$ 

Hier ist $\lvert w\rvert = 8$ , $\Phi = \pi$ , $n = 3$ , also $\sqrt[3]{8} = 2$ und $z_0 = 2e^{i\pi/3} = 1 + i\sqrt3, \qquad z_1 = 2e^{i\pi} = -2, \qquad z_2 = 2e^{i5\pi/3} = 1 - i\sqrt3 .$ Probe für $z_1$ : $(-2)^3 = -8$ .

[#bem-48] 

Bemerkung 48 (Fundamentalsatz der Algebra)

[#bem:fda-wurzeln] Damit ist der Fundamentalsatz der Algebra (Satz 3.10) vollständig bewiesen.

Im Beweis von Satz 3.10 wurde benutzt, dass man in $\mathbb{C}$ $k$ -te Wurzeln ziehen kann: Zu $b \neq 0$ braucht man ein $\alpha \in \mathbb{C}$ mit $\alpha^k b = -1$ , also $\alpha^k = -\frac1b$ . Nach der Bemerkung über $n$ -te Wurzeln komplexer Zahlen (mit $w = -\frac1b \neq 0$ , $n = k$ ) gibt es ein solches $\alpha$ .

## [#bogenlänge-am-einheitskreis] 6.11 Bogenlänge am Einheitskreis

Wir wollen den Parameter $t$ in $e^{it}$ geometrisch identifizieren: $t$ ist die Länge des Kreisbogens von $1 = e^{i0}$ bis $e^{it}$ . Dazu nähern wir den Bogen durch Polygonzüge an.

Sei $0 < t \le 2\pi$ . Eine Zerlegung von $[0,t]$ ist $Z\colon\ t_0 = 0 < t_1 < t_2 < \dots < t_n = t, \qquad n \in \mathbb{N}.$ Die Punkte $e^{it_0}, e^{it_1}, \dots, e^{it_n}$ liegen auf dem Einheitskreis. Die Länge des Polygonzugs durch diese Punkte ist $L(Z) = \sum_{\ell=0}^{n-1} \lvert e^{it_{\ell+1}} - e^{it_\ell}\rvert .$ 

Länge einer Sehne. Mit dem Mittelwert $m_\ell = \frac{t_\ell + t_{\ell+1}}{2}$ und der halben Differenz $d_\ell = \frac{t_{\ell+1} - t_\ell}{2}$ ist $t_{\ell+1} = m_\ell + d_\ell$ und $t_\ell = m_\ell - d_\ell$ , also $\lvert e^{it_{\ell+1}} - e^{it_\ell}\rvert
 = \underbrace{\lvert e^{im_\ell}\rvert}_{=\,1} \cdot \underbrace{\lvert e^{id_\ell} - e^{-id_\ell}\rvert}_{=\,\lvert 2i\sin(d_\ell)\rvert}
 = 2\sin\Big(\frac{t_{\ell+1} - t_\ell}{2}\Big).$ Dabei ist $e^{id} - e^{-id} = 2i\sin(d)$ (Bemerkung zu Kosinus und Sinus über die Exponentialfunktion), und der Betrag fällt weg, weil $0 < d_\ell \le \frac t2 \le \pi$ und $\sin \ge 0$ auf $[0, \pi]$ .

Obere Schranke. Für $x \ge 0$ gilt $\sin(x) \le x$ (für $x \in [0,2]$ nach dem Lemma über die Abschätzungen, für $x > 2$ wegen $\sin(x) \le 1 < x$ ). Also $L(Z) = \sum_{\ell=0}^{n-1} 2\sin\Big(\frac{t_{\ell+1} - t_\ell}{2}\Big)
 \le \sum_{\ell=0}^{n-1} 2 \cdot \frac{t_{\ell+1} - t_\ell}{2}
 = \sum_{\ell=0}^{n-1} (t_{\ell+1} - t_\ell) = t_n - t_0 = t .$ Die Summe teleskopiert. Jeder Polygonzug ist also höchstens $t$ lang, und damit $\sup_Z L(Z) \le t$ .

Äquidistante Zerlegungen. Sei $Z_n\colon t_\ell = \frac{\ell t}{n}$ , $\ell = 0, \dots, n$ . Alle Abstände sind $\frac tn$ , also $L(Z_n) = n \cdot 2\sin\Big(\frac{t}{2n}\Big) = \frac{\sin\big(\frac{t}{2n}\big)}{\frac{t}{2n}} \cdot t
 \ \xrightarrow{\ n \to \infty\ }\ 1 \cdot t = t,$ wegen $\frac{t}{2n} \to 0$ und $\lim_{x\to0} \frac{\sin(x)}{x} = 1$ .

Zusammen.  $\left.
\begin{aligned}
 &\sup_Z L(Z) \le t \\
 &\sup_Z L(Z) \ge \lim_{n\to\infty} L(Z_n) = t
\end{aligned}
\ \right\}
\ \Longrightarrow\ \sup_Z L(Z) = t .$ 

Das Supremum $\sup_Z L(Z)$ der Längen aller einbeschriebenen Polygonzüge ist die Länge des Bogens von $1$ bis $e^{it}$ .

[#bem-49] 

Bemerkung 49 (Bogenmaß und Kreisumfang)

[#bem:umfang] Für $0 < t \le 2\pi$ hat der Bogen von $1$ bis $e^{it}$ die Länge $t$ . Der Parameter $t$ ist also der Winkel im Bogenmaß. Insbesondere (mit $t = 2\pi$ ) ist $2\pi$ der Umfang des Einheitskreises.

[#ng-14] 

Nebengedanken 14

Warum das Supremum und kein Grenzwert?

Jede Sehne ist kürzer als der Bogen darüber, und durch Einfügen weiterer Punkte wird der Polygonzug nur länger (Dreiecksungleichung). Der Bogen ist also die kleinste obere Schranke aller Polygonzüge. Die äquidistanten $Z_n$ zeigen, dass diese Schranke $t$ tatsächlich erreicht wird.

## [#multiplikation-in-polarform-und-die-komplexe-exponentialfunktion] 6.12 Multiplikation in Polarform und die komplexe Exponentialfunktion

Wie in der Bemerkung zum Bogenmaß gezeigt, ist $2\pi$ der Umfang des Einheitskreises. Das Argument einer komplexen Zahl ist also wirklich ein Winkel, und das macht die Multiplikation geometrisch durchsichtig.

[#bem-50] 

Bemerkung 50 (Multiplikation in Polarform)

[#bem:multpolar] Seien $z_1 = \lvert z_1\rvert\, e^{i\varphi_1}$ und $z_2 = \lvert z_2\rvert\, e^{i\varphi_2}$ in $\mathbb{C} \setminus \{0\}$ . Dann ist $z_1 z_2 = \lvert z_1\rvert\lvert z_2\rvert\, e^{i(\varphi_1 + \varphi_2)} .$ Beim Multiplizieren werden die Beträge multipliziert und die Winkel addiert.

Beweis. Nach der Funktionalgleichung der Exponentialfunktion ist $e^{i\varphi_1} e^{i\varphi_2} = e^{i(\varphi_1 + \varphi_2)}$ . :3

Ist $\varphi_1 + \varphi_2 \ge 2\pi$ , so ist $\operatorname{Arg}(z_1 z_2) = \varphi_1 + \varphi_2 - 2\pi$ , da $\operatorname{Arg}$ in $[0,2\pi)$ liegt und $e^{i(\varphi - 2\pi)} = e^{i\varphi}$ . In jedem Fall gilt $\operatorname{Arg}(z_1 z_2) - (\varphi_1 + \varphi_2) \in 2\pi\mathbb{Z}$ .

[#bem-51] 

Bemerkung 51 (Multiplikation als Drehstreckung)

Sei $a \in \mathbb{C} \setminus \{0\}$ . Die Abbildung $\mathbb{C} \to \mathbb{C}, \qquad z \mapsto az$ ist eine Drehstreckung: eine Drehung um den Ursprung um den Winkel $\operatorname{Arg}(a)$ , zusammen mit einer Streckung um den Faktor $\lvert a\rvert$ .

Beweis. Für $z = \lvert z\rvert e^{i\varphi}$ ist nach der Multiplikation in Polarform $az = \lvert a\rvert \lvert z\rvert\, e^{i(\varphi + \operatorname{Arg}(a))}$ . Der Betrag wird mit $\lvert a\rvert$ multipliziert, der Winkel um $\operatorname{Arg}(a)$ vergrößert. Für $z = 0$ ist $az = 0$ . :3

[#bem-52] 

Bemerkung 52 (Exponentialfunktion in Real- und Imaginärteil)

[#bem:expreim] Für $z = x + iy$ mit $x, y \in \mathbb{R}$ gilt $\exp(z) = \exp(x + iy) = e^x e^{iy} = e^x\big(\cos(y) + i\sin(y)\big).$ Daraus folgt $\lvert e^z\rvert = e^{\operatorname{Re}(z)}, \qquad \operatorname{Arg}(e^z) = \operatorname{Im}(z) + 2k\pi \ \text{ für ein } k \in \mathbb{Z},$ das heißt $\operatorname{Arg}(e^z) - \operatorname{Im}(z) \in 2\pi\mathbb{Z}$ .

Beweis. Die erste Zeile ist die Funktionalgleichung zusammen mit der Eulerschen Formel. Da $e^x > 0$ reell ist und $\lvert e^{iy}\rvert = 1$ , ist $e^z = e^x \cdot e^{iy}$ schon die Polarform mit Betrag $e^x = e^{\operatorname{Re}(z)}$ und Winkel $y = \operatorname{Im}(z)$ . Insbesondere ist $e^z \neq 0$ , das Argument also definiert. Der Winkel $y$ liegt im Allgemeinen nicht in $[0, 2\pi)$ . Nach den Nebengedanken zu $e^{ia} = e^{ib}$ unterscheidet er sich vom Argument um ein Vielfaches von $2\pi$ . :3

[#ng-15] 

Nebengedanken 15

Was folgt daraus?

- 
Periode $2\pi i$ : $e^{z + 2\pi i} = e^z e^{2\pi i} = e^z$ . Die komplexe Exponentialfunktion ist also periodisch, anders als die reelle.

- 
Wertebereich: $\exp\colon \mathbb{C} \to \mathbb{C} \setminus \{0\}$ ist surjektiv. Zu $w \neq 0$ wähle $z = \ln\lvert w\rvert + i\operatorname{Arg}(w)$ . Dann ist $\lvert e^z\rvert = \lvert w\rvert$ und $e^z$ hat das Argument von $w$ , also $e^z = w$ .

- 
Nicht injektiv: Wegen der Periode hat jedes $w \neq 0$ unendlich viele Urbilder $z + 2k\pi i$ , $k \in \mathbb{Z}$ .

## [#der-komplexe-logarithmus] 6.13 Der komplexe Logarithmus

Wie bildet $\exp$ ab? Nach der Bemerkung zur Exponentialfunktion in Real- und Imaginärteil ist $e^{x+iy} = e^x e^{iy}$ . Daraus liest man ab:

- 
Eine senkrechte Gerade $\operatorname{Re}(z) = x$ (fest) geht in den Kreis $\lvert w\rvert = e^x$ über. Ein Stück der Höhe $2\pi$ wird dabei genau einmal herumgewickelt.

- 
Eine waagrechte Gerade $\operatorname{Im}(z) = y$ (fest) geht in den Strahl vom Ursprung mit Winkel $y$ über (ohne den Ursprung selbst).

Der Streifen $\{z : 0 \le \operatorname{Im}(z) < 2\pi\}$ wird dabei bijektiv auf $\mathbb{C} \setminus \{0\}$ abgebildet. Wegen der Periode $2\pi i$ wiederholt sich das in jedem Streifen der Höhe $2\pi$ .

Senkrechte Strecken im Streifen $0 \le \operatorname{Im}(z) < 2\pi$ (blau) werden zu Kreisen um $0$ , waagrechte Geraden (rot) zu Strahlen. Der Punkt $0$ wird nicht getroffen.

[#bem-53] 

Bemerkung 53 (Lösungen von $e^z = w$ )

[#bem:expgleich] Sei $w \in \mathbb{C} \setminus \{0\}$ . Dann gilt $e^z = w \iff z = \ln\lvert w\rvert + i\big(\operatorname{Arg}(w) + 2k\pi\big) \ \text{ für ein } k \in \mathbb{Z}.$ Für $w = 0$ gibt es keine Lösung.

Beweis. Sei $z = x + iy$ . Nach der Bemerkung zur Exponentialfunktion in Real- und Imaginärteil ist $e^z = e^x e^{iy}$ mit $e^x > 0$ . Andererseits ist $w = \lvert w\rvert\, e^{i\operatorname{Arg}(w)}$ . Vergleich der Beträge: $\lvert w\rvert = e^x \iff x = \ln\lvert w\rvert$ (natürlicher Logarithmus, $\lvert w\rvert > 0$ ). Danach bleibt $e^{iy} = e^{i\operatorname{Arg}(w)}$ , und das ist nach den Nebengedanken zu $e^{ia} = e^{ib}$ äquivalent zu $y = \operatorname{Arg}(w) + 2k\pi, \qquad k \in \mathbb{Z}.$ Für $w = 0$ : $\lvert e^z\rvert = e^{\operatorname{Re}(z)} > 0$ , also nie $e^z = 0$ . :3

[#txt:hauptzweig] 

Hauptzweig des komplexen Logarithmus. Die Gleichung $e^z = w$ hat also unendlich viele Lösungen. Wählt man in jedem Punkt die mit $k = 0$ , erhält man $\log\colon \mathbb{C} \setminus \mathbb{R}_0^- \to \mathbb{C}, \qquad w \mapsto \ln\lvert w\rvert + i\operatorname{Arg}(w),$ den Hauptzweig des komplexen Logarithmus. Dabei ist $\mathbb{R}_0^- = (-\infty, 0]$ die nichtpositive reelle Achse, und das Argument ist hier im Intervall $(-\pi, \pi)$ zu nehmen (vgl. die Bemerkung zum Parameterintervall $(-\pi,\pi]$ ). Es gilt $e^{\log(w)} = w$ für alle $w \in \mathbb{C} \setminus \mathbb{R}_0^-$ , und für reelle $w > 0$ ist $\log(w) = \ln(w)$ .

[#ng-16] 

Nebengedanken 16

Warum wird gerade $\mathbb{R}_0^-$ herausgenommen?

Die $0$ muss weg, weil $e^z \neq 0$ für alle $z$ . Die negative reelle Achse wird herausgenommen, damit $\log$ stetig ist. Läuft $w$ auf dem Einheitskreis gegen den Uhrzeigersinn über die negative Achse, so springt das Argument mit Werten in $(-\pi, \pi]$ von knapp unter $\pi$ auf knapp über $-\pi$ , und $\log(w)$ springt im Imaginärteil um $2\pi$ . Mit der Konvention $\operatorname{Arg} \in [0, 2\pi)$ läge dieser Sprung auf der positiven reellen Achse, und man müsste stattdessen $[0, \infty)$ herausnehmen. Für den Hauptzweig ist es üblich, $(-\pi,\pi)$ zu verwenden, damit $\log$ auf den positiven reellen Zahlen mit $\ln$ übereinstimmt und dort stetig ist.

Vorsicht bei Rechenregeln.

 $\log(e^z) = z$ gilt nur für $-\pi < \operatorname{Im}(z) < \pi$ , und $\log(z_1 z_2) = \log(z_1) + \log(z_2)$ gilt im Allgemeinen nicht. Beispiel: $z_1 = z_2 = e^{3\pi i/4}$ . Dann ist $\log(z_1) + \log(z_2) = \frac{3\pi i}{2}$ , aber $z_1 z_2 = e^{3\pi i/2} = e^{-\pi i/2}$ , also $\log(z_1 z_2) = -\frac{\pi i}{2}$ . Die beiden Werte unterscheiden sich um $2\pi i$ .

## [#die-logarithmische-reihe-im-komplexen-und-die-leibniz-reihe-für-pi] 6.14 Die logarithmische Reihe im Komplexen und die Leibniz-Reihe für $\pi$ 

Für den Hauptzweig $\log$ wählen wir ab jetzt das Argument mit $-\pi < \operatorname{Arg}(z) < \pi \qquad (z \in \mathbb{C} \setminus \mathbb{R}_0^-).$ 

Die logarithmische Reihe für komplexe $z$ . Sei $l(z) = \sum_{n=1}^{\infty} (-1)^{n-1} \frac{z^n}{n}, \qquad \lvert z\rvert < 1 .$ Genau wie im reellen Fall zeigt man mit der binomischen Reihe $\lim_{s \to 0} \frac{B_s(z) - 1}{s} = l(z), \qquad B_s(z) = e^{s\, l(z)},$ und mit $s = 1$ folgt $e^{l(z)} = B_1(z) = 1 + z \qquad (\lvert z\rvert < 1).$ Für reelle $x$ ist das die bekannte Reihe: $l(x) = \ln(1 + x)$ für $-1 < x \le 1$ (der Randpunkt $x = 1$ nach der Bemerkung zur alternierenden harmonischen Reihe).

Warum liegt $1 + z$ im Definitionsbereich von $\log$ ? Für $\lvert z\rvert < 1$ ist $\operatorname{Re}(z) \ge -\lvert z\rvert > -1$ , also $\operatorname{Re}(1 + z) > 0 .$ Die Punkte $1 + z$ liegen in der offenen Kreisscheibe um $1$ mit Radius $1$ , und die liegt ganz in der rechten Halbebene, weit weg vom herausgenommenen Strahl $\mathbb{R}_0^-$ .

[#bem-54] 

Bemerkung 54 (Logarithmische Reihe und Hauptzweig)

[#bem:lgleichlog] Für $\lvert z\rvert < 1$ gilt $l(z) = \log(1 + z) .$ 

Beweis. Beide Seiten sind Lösungen von $e^w = 1 + z$ , also unterscheiden sie sich nach der Bemerkung über die Lösungen von $e^z = w$ um ein Vielfaches von $2\pi i$ : $l(z) - \log(1 + z) = 2\pi i\, k(z), \qquad k(z) \in \mathbb{Z}.$ Es bleibt $k(z) = 0$ zu zeigen. Halte $z$ fest und betrachte $f(t) := \frac{1}{2\pi}\operatorname{Im}\big(l(tz) - \log(1+tz)\big)$ für $t \in [0, 1]$ . Dann gilt:

- 
 $t \mapsto l(tz) = \sum_{n\ge1} (-1)^{n-1}\frac{z^n}{n}\, t^n$ ist eine Potenzreihe in $t$ (Konvergenzradius $\ge \frac{1}{\lvert z\rvert} > 1$ ), also stetig.

- 
Da $\operatorname{Re}(1 + tz) > 0$ , ist $\operatorname{Arg}(1+tz) \in (-\frac\pi2, \frac\pi2)$ und $\tan\big(\operatorname{Arg}(1+tz)\big) = \frac{\operatorname{Im}(1+tz)}{\operatorname{Re}(1+tz)}$ . Also $\operatorname{Arg}(1+tz) = \arctan\Big(\frac{\operatorname{Im}(1+tz)}{\operatorname{Re}(1+tz)}\Big)$ , und das ist stetig in $t$ . Ebenso ist $\ln\lvert 1+tz\rvert$ stetig.

Also ist $f$ stetig auf $[0,1]$ und nimmt nur ganze Zahlen als Werte an. Nach dem Zwischenwertsatz ist $f$ konstant, sonst nähme $f$ auch einen Wert zwischen zwei ganzen Zahlen an. Wegen $f(0) = \frac{1}{2\pi}\operatorname{Im}\big(l(0) - \log(1)\big) = 0$ ist $k(z) = f(1) = 0$ . :3

Der Punkt $1 + ix$ . Sei jetzt $x \in \mathbb{R}$ mit $\lvert x\rvert < 1$ und $z = ix$ . Der Punkt $1 + ix$ liegt auf der senkrechten Geraden $\operatorname{Re}(w) = 1$ . Sein Abstand zum Ursprung ist $\sqrt{1 + x^2}$ , und sein Winkel $\varphi$ erfüllt $\tan(\varphi) = \frac{x}{1}$ mit $\varphi \in (-\frac\pi2, \frac\pi2)$ , also $\varphi = \arctan(x)$ (Arcus tangens). Damit $\log(1 + ix) = \ln\lvert 1 + ix\rvert + i\operatorname{Arg}(1 + ix) = \ln\sqrt{1 + x^2} + i\arctan(x) = \tfrac12 \ln(1 + x^2) + i\arctan(x).$ 

Dasselbe über die Reihe. Nach der Bemerkung oben ist $\log(1 + ix) = l(ix)$ . Die Reihe konvergiert absolut, man darf sie also in gerade $n = 2m$ und ungerade $n = 2m+1$ Indizes aufteilen. Mit $i^{2m} = (-1)^m$ und $i^{2m+1} = i\,(-1)^m$ : $\begin{aligned}
 \log(1 + ix) &= \sum_{n=1}^{\infty} (-1)^{n-1}\frac{(ix)^n}{n}
 = \sum_{m=1}^{\infty} (-1)^{2m-1}\frac{i^{2m} x^{2m}}{2m} + \sum_{m=0}^{\infty} (-1)^{2m}\frac{i^{2m+1} x^{2m+1}}{2m+1} \\
 &= \underbrace{\sum_{m=1}^{\infty} (-1)^{m-1}\frac{x^{2m}}{2m}}_{=\,\frac12 \ln(1 + x^2)}
 \;+\; i\,\underbrace{\sum_{m=0}^{\infty} (-1)^{m}\frac{x^{2m+1}}{2m+1}}_{=\,\arctan(x)} .
\end{aligned}$ Der Realteil ist $\frac12 l(x^2) = \frac12 \ln(1 + x^2)$ . Vergleich der Imaginärteile mit der geometrischen Rechnung oben liefert:

[#bem-55] 

Bemerkung 55 (Arcus-tangens-Reihe)

[#bem:arctanreihe] Für $\lvert x\rvert < 1$ gilt $\arctan(x) = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{2n+1} = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots .$ 

Im grünen Bereich $\lvert x\rvert < 1$ schmiegen sich die Partialsummen immer enger an $\arctan$ an. Außerhalb laufen sie abwechselnd nach oben und unten weg: Die Reihe divergiert dort.

Der Randpunkt $x = 1$ . Für $0 < x < 1$ ist die Reihe alternierend, und die Beträge $\frac{x^{2n+1}}{2n+1}$ fallen monoton gegen $0$ . Nach dem Leibniz-Kriterium gilt die Restgliedabschätzung $\Big| \arctan(x) - \sum_{n=0}^{N} (-1)^n \frac{x^{2n+1}}{2n+1} \Big| \le \frac{x^{2N+3}}{2N+3}.$ Beide Seiten sind stetig in $x$ ( $\arctan$ nach Satz 3.13). Der Grenzübergang $x \to 1^-$ liefert $\Big| \arctan(1) - \sum_{n=0}^{N} \frac{(-1)^n}{2n+1} \Big| \le \frac{1}{2N+3} \xrightarrow{\ N \to \infty\ } 0 .$ Es bleibt $\arctan(1)$ zu bestimmen. Aus $\sin(x) = \cos(x - \frac\pi2)$ und der Symmetrie des Kosinus folgt $\sin(\frac\pi4) = \cos(-\frac\pi4) = \cos(\frac\pi4)$ , also $\tan(\frac\pi4) = 1$ und $\arctan(1) = \frac\pi4$ .

[#bem-56] 

Bemerkung 56 (Leibniz-Reihe)

[#bem:leibnizpi] $\sum_{n=0}^{\infty} \frac{(-1)^n}{2n+1} = 1 - \frac13 + \frac15 - \frac17 + \cdots = \frac{\pi}{4}.$ 

Partialsummen $S_N = \sum_{n=0}^{N} \frac{(-1)^n}{2n+1}$ . Sie springen abwechselnd über und unter $\frac\pi4$ und bleiben im blauen Schlauch der Breite $\pm\frac{1}{2N+3}$ . Die Konvergenz ist sehr langsam.

## [#die-berechnung-von-pi] 6.15 Die Berechnung von $\pi$ 

Rückblick.  $\cos$ , $\sin$ , $\tan$ und $\cot$ haben wir aus der Exponentialfunktion mit imaginärem Argument gewonnen. $e^{it}$ beschreibt den Einheitskreis, daraus folgten das Wurzelziehen in $\mathbb{C}$ , die Abbildungseigenschaften von $\exp\colon \mathbb{C} \to \mathbb{C}$ und der Hauptzweig $\log\colon \mathbb{C} \setminus \mathbb{R}_0^- \to \mathbb{C}$ . Zuletzt hatten wir $\log(1 + ix) = \sum_{n=1}^{\infty} (-1)^{n-1}\frac{x^{2n}}{2n} + i\sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{2n+1}
 = \ln\lvert 1+ix\rvert + i\operatorname{Arg}(1+ix) = \tfrac12\ln(1+x^2) + i\arctan(x),$ wobei $\varphi = \operatorname{Arg}(1+ix)$ wegen $\tan(\varphi) = x$ gerade $\arctan(x)$ sein muss.

[#bem-57] 

Bemerkung 57 (Arcus tangens über den Logarithmus)

[#bem:arctanlog] Für $x \in \mathbb{R}$ gilt $\log\Big(\frac{1 + ix}{1 - ix}\Big) = 2i\arctan(x), \qquad\text{also}\qquad \arctan(x) = \frac{1}{2i}\log\Big(\frac{1 + ix}{1 - ix}\Big).$ 

Beweis. Wie bei der Rechnung oben (Punkt $1 + ix$ , logarithmische Reihe im Komplexen) ist $1 + ix = \sqrt{1+x^2}\, e^{i\arctan(x)}, \qquad 1 - ix = \sqrt{1+x^2}\, e^{-i\arctan(x)},$ denn $1 - ix$ ist das Spiegelbild von $1 + ix$ an der reellen Achse. Also ist $\frac{1+ix}{1-ix} = e^{2i\arctan(x)}$ . Wegen $2\arctan(x) \in (-\pi, \pi)$ ist $2\arctan(x)$ genau das Argument (im Sinne des Hauptzweigs) dieser Zahl vom Betrag $1$ , und $\log$ liefert $0 + 2i\arctan(x)$ . Für $\lvert x\rvert < 1$ folgt das auch durch Subtraktion von $\log(1 + ix) = \tfrac12\ln(1+x^2) + i\arctan(x), \qquad \log(1 - ix) = \tfrac12\ln(1+x^2) - i\arctan(x). \qedhere$  :3

Beim Teilen werden die Winkel subtrahiert: $\arctan(x) - (-\arctan(x)) = 2\arctan(x)$ , und die Beträge kürzen sich.

Die Idee von Machin. Die Leibniz-Reihe $\frac\pi4 = \arctan(1)$ konvergiert sehr langsam, weil $x = 1$ am Rand des Konvergenzbereichs liegt. Viel schneller geht es mit kleinen $x$ . Wir zerlegen $\frac\pi4$ deshalb in Arcus tangens kleiner Zahlen. Dazu benutzen wir $\text{(I)}\qquad \arctan(s) + \arctan(t) = \arctan\Big(\frac{s + t}{1 - st}\Big) \qquad \text{für } s, t \in \mathbb{R},\ st < 1$ (Additionstheorem des Arcus tangens). Ersetzt man $t$ durch $-t$ und benutzt, dass $\arctan$ ungerade ist, erhält man $\text{(I')}\qquad \arctan(s) - \arctan(t) = \arctan\Big(\frac{s - t}{1 + st}\Big) \qquad \text{für } st > -1 .$ 

Zweimaliges Anwenden von (I) mit $s = t$ : $\begin{aligned}
 2\arctan\big(\tfrac15\big) &= \arctan\Bigg(\frac{\frac25}{1 - \frac{1}{25}}\Bigg) = \arctan\Big(\frac{10}{24}\Big) = \arctan\Big(\frac{5}{12}\Big), \\
 4\arctan\big(\tfrac15\big) &= 2\arctan\Big(\frac{5}{12}\Big) \overset{\text{(I)}}{=} \arctan\Bigg(\frac{\frac{5}{6}}{1 - \frac{25}{144}}\Bigg) = \arctan\Big(\frac{120}{119}\Big).
\end{aligned}$ Die Bedingung $st < 1$ ist jeweils erfüllt ( $\frac{1}{25} < 1$ und $\frac{25}{144} < 1$ ). Mit $\frac15$ landet man also schon sehr nahe bei $\arctan(1) = \frac\pi4$ , denn $\frac{120}{119} \approx 1{,}008$ . Den kleinen Rest korrigiert man mit (I’): $\begin{aligned}
 \arctan\Big(\frac{120}{119}\Big) - \arctan\Big(\frac{1}{239}\Big)
 &\overset{\text{(I')}}{=} \arctan\Bigg(\frac{\frac{120}{119} - \frac{1}{239}}{1 + \frac{120}{119}\cdot\frac{1}{239}}\Bigg)
 = \arctan\Big(\frac{120 \cdot 239 - 119}{119 \cdot 239 + 120}\Big) \\
 &= \arctan\Big(\frac{28561}{28561}\Big) = \arctan(1) = \frac\pi4 .
\end{aligned}$ 

[#bem-58] 

Bemerkung 58 (Machinsche Formel, 1706)

[#bem:machin] $\frac\pi4 = 4\arctan\Big(\frac15\Big) - \arctan\Big(\frac{1}{239}\Big)
 = \sum_{n=0}^{\infty} \frac{(-1)^n}{2n+1}\Big(\frac{4}{5^{2n+1}} - \frac{1}{239^{2n+1}}\Big).$ 

Beweis. Die erste Gleichung ist die Rechnung oben. Für die zweite setzt man die Arcus-tangens-Reihe für $x = \frac15$ und $x = \frac{1}{239}$ ein (beide $\lvert x\rvert < 1$ ) und fasst die beiden konvergenten Reihen gliedweise zusammen. :3

Warum ist das so gut? Bei $x = \frac15$ schrumpft jedes Glied gegenüber dem vorigen ungefähr um den Faktor $x^2 = \frac{1}{25}$ . Wegen $\log_{10}(25) \approx 1{,}4$ gewinnt man mit jedem Summanden etwa $1{,}4$ korrekte Nachkommastellen. Der Beitrag von $\frac{1}{239}$ ist noch viel kleiner. (Natürlich geht das auch mit anderen Zahlen, aber dann werden die Brüche oft viel scheußlicher.)

 $N$ 
 $4\cdot\sum_{n=0}^{N}$ Machin
Fehler Machin
Fehler Leibniz ( $4 S_N$ )

 $0$ 
 $3{,}18326\ldots$ 
 $4{,}2 \cdot 10^{-2}$ 
 $0{,}86$ 

 $1$ 
 $3{,}14059\ldots$ 
 $1{,}0 \cdot 10^{-3}$ 
 $0{,}47$ 

 $2$ 
 $3{,}141621\ldots$ 
 $2{,}8 \cdot 10^{-5}$ 
 $0{,}33$ 

 $3$ 
 $3{,}14159177\ldots$ 
 $8{,}8 \cdot 10^{-7}$ 
 $0{,}25$ 

 $4$ 
 $3{,}1415926824\ldots$ 
 $2{,}9 \cdot 10^{-8}$ 
 $0{,}20$ 

 $5$ 
 $3{,}14159265261\ldots$ 
 $9{,}7 \cdot 10^{-10}$ 
 $0{,}17$ 

Logarithmische Skala: Bei Machin fällt der Fehler pro Summand um etwa $1{,}4$ Zehnerpotenzen (eine Gerade). Bei Leibniz verbessert sich kaum etwas.

## [#rationale-approximation-dirichlet-und-kettenbrüche] 6.16 Rationale Approximation: Dirichlet und Kettenbrüche

Bekannte rationale Näherungen an $\pi$ sind $\frac{22}{7} = 3{,}142\ldots, \qquad \frac{333}{106} = 3{,}14150\ldots, \qquad \frac{355}{113} = 3{,}1415929\ldots .$ Wie gut kann man eine Zahl durch Brüche mit nicht zu großem Nenner annähern?

Fehlerabschätzung I. Sei $\alpha \in \mathbb{R} \setminus \mathbb{Q}$ . Da $\mathbb{Q}$ dicht in $\mathbb{R}$ liegt, gibt es zu jedem $\varepsilon > 0$ Zahlen $p, q$ mit $\lvert \alpha - \frac pq\rvert < \varepsilon$ . Das sagt aber nichts darüber, wie groß $q$ sein muss. Ohne Mühe bekommt man zu jedem $q \in \mathbb{N}$ : Mit $p = \lfloor q\alpha \rfloor$ ist $0 < q\alpha - p < 1$ , also $\Big\lvert \alpha - \frac pq \Big\rvert < \frac1q .$ Beachte: $q\,\big\lvert \alpha - \frac pq \big\rvert = \lvert q\alpha - p\rvert$ .

Die Idee von Dirichlet. Sei $Q \in \mathbb{N}$ . Für $k = 0, 1, 2, \dots, Q$ betrachte die Nachkommaanteile $k\alpha - \lfloor k\alpha \rfloor \in [0, 1).$ Teile $[0,1)$ in die $Q$ Intervalle $\big[\frac\ell Q, \frac{\ell+1}{Q}\big)$ , $\ell = 0, \dots, Q-1$ . Das sind $Q + 1$ Zahlen in $Q$ Intervallen. Nach dem Schubfachschluss liegen zwei davon im selben Intervall, etwa für $k_1 > k_2$ : $\big\lvert (k_1\alpha - \lfloor k_1\alpha \rfloor) - (k_2\alpha - \lfloor k_2\alpha \rfloor) \big\rvert < \frac1Q .$ Umsortieren gibt $\big\lvert \underbrace{(k_1 - k_2)}_{=:\,q}\,\alpha - \underbrace{(\lfloor k_1\alpha \rfloor - \lfloor k_2\alpha \rfloor)}_{=:\,p} \big\rvert < \frac1Q, \qquad 1 \le q \le Q .$ 

[#bem-59] 

Bemerkung 59 (Dirichletscher Approximationssatz, Fehlerabschätzung II)

[#bem:dirichlet] Sei $\alpha \in \mathbb{R}$ und $Q \in \mathbb{N}$ . Dann gibt es $p \in \mathbb{Z}$ und $q \in \mathbb{N}$ mit $1 \le q \le Q$ und $\lvert q\alpha - p\rvert < \frac1Q, \qquad\text{also}\qquad \Big\lvert \alpha - \frac pq \Big\rvert < \frac{1}{qQ} \le \frac{1}{q^2}.$ 

Beweis. Das ist die Rechnung oben. Die letzte Ungleichung gilt wegen $q \le Q$ . :3

Für irrationales $\alpha$ ist $\lvert q\alpha - p\rvert > 0$ . Lässt man $Q$ wachsen, muss man immer neue Brüche finden, es gibt also unendlich viele $\frac pq$ mit $\lvert \alpha - \frac pq\rvert < \frac{1}{q^2}$ . Das ist viel besser als die Fehlerabschätzung I.

Lernbeispiel: Dirichlet für $\alpha = \pi$ , $Q = 8$ 

Die Nachkommaanteile von $k\pi$ für $k = 0, \dots, 8$ (Zahl über dem Punkt ist $k$ ). $k = 1$ ( $0{,}1416$ ) und $k = 8$ ( $0{,}1327$ ) liegen beide in $[\frac18, \frac28)$ . Also $q = 8 - 1 = 7$ und $p = \lfloor 8\pi \rfloor - \lfloor \pi \rfloor = 25 - 3 = 22$ : $\lvert 7\pi - 22\rvert \approx 0{,}0089 < \tfrac18, \qquad \Big\lvert \pi - \frac{22}{7} \Big\rvert \approx 0{,}0013 < \frac{1}{7 \cdot 8} \le \frac{1}{49}.$ 

Kettenbrüche. Bis jetzt haben wir Zahlen im Dezimalsystem dargestellt. Eine andere Darstellung von $\alpha \in \mathbb{R}$ ist der Kettenbruch $\alpha = \lfloor \alpha \rfloor + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cfrac{1}{a_3 + \cdots}}}, \qquad a_1, a_2, \ldots \in \mathbb{N}.$ Die $a_n$ bestimmt man nacheinander: Man nimmt den Nachkommaanteil, bildet den Kehrwert und schneidet den ganzzahligen Teil ab. $\begin{aligned}
 \alpha_0 &= \alpha - \lfloor\alpha\rfloor \in [0,1), &\qquad \frac{1}{\alpha_0} &= a_1 + \cfrac{1}{a_2 + \cdots}, & a_1 &= \Big\lfloor \frac{1}{\alpha_0} \Big\rfloor, \\
 \alpha_1 &= \frac{1}{\alpha_0} - \Big\lfloor \frac{1}{\alpha_0} \Big\rfloor, & \frac{1}{\alpha_1} &= a_2 + \cdots, & a_2 &= \Big\lfloor \frac{1}{\alpha_1} \Big\rfloor, \\
 \alpha_2 &= \frac{1}{\alpha_1} - \Big\lfloor \frac{1}{\alpha_1} \Big\rfloor, & & & & \ldots
\end{aligned}$ Der Rest $\frac{1}{a_2 + \cdots}$ ist jeweils $< 1$ , deshalb ist $a_1$ genau der ganzzahlige Teil von $\frac{1}{\alpha_0}$ . Ist $\alpha$ rational, so wird irgendwann $\alpha_n = 0$ und der Kettenbruch bricht ab. Für irrationales $\alpha$ läuft er unendlich weiter.

Kettenbruchnäherungen. Bricht man nach $a_n$ ab, erhält man eine rationale Zahl $\frac{p_n}{q_n} = \lfloor\alpha\rfloor + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cfrac{1}{\ddots + \cfrac{1}{a_n}}}} \in \mathbb{Q}.$ Man kann zeigen (ohne Beweis), dass sie den Fehler aus Dirichlet einhält: $\Big\lvert \frac{p_n}{q_n} - \alpha \Big\rvert < \frac{1}{q_n^2}.$ Die Kettenbruchnäherungen sind also die guten Brüche, deren Existenz Dirichlet garantiert, und man kann sie direkt ausrechnen. Das gehört zum Gebiet der diophantischen Approximation.

Lernbeispiel: Kettenbruch von $\pi$ 

Für $\pi = 3{,}14159\ldots$ : $\begin{aligned}
 \alpha_0 &= 0{,}14159\ldots, & \tfrac{1}{\alpha_0} &= 7{,}0625\ldots, & a_1 &= 7, \\
 \alpha_1 &= 0{,}0625\ldots, & \tfrac{1}{\alpha_1} &= 15{,}9966\ldots, & a_2 &= 15, \\
 \alpha_2 &= 0{,}9966\ldots, & \tfrac{1}{\alpha_2} &= 1{,}0034\ldots, & a_3 &= 1, \\
 \alpha_3 &= 0{,}0034\ldots, & \tfrac{1}{\alpha_3} &= 292{,}63\ldots, & a_4 &= 292 .
\end{aligned}$ Mit $a_1 = 7$ und $a_2 = 15$ : $3 + \cfrac{1}{7 + \cfrac{1}{15}} = 3 + \frac{1}{\frac{106}{15}} = 3 + \frac{15}{106} = \frac{333}{106},$ eine gute Approximation. Die ersten Näherungen:

 $n$ 
 $\frac{p_n}{q_n}$ 
 $\big\lvert \pi - \frac{p_n}{q_n} \big\rvert$ 
 $\frac{1}{q_n^2}$ 

 $0$ 
 $3$ 
 $1{,}4 \cdot 10^{-1}$ 
 $1$ 

 $1$ 
 $\dfrac{22}{7}$ 
 $1{,}3 \cdot 10^{-3}$ 
 $2{,}0 \cdot 10^{-2}$ 

 $2$ 
 $\dfrac{333}{106}$ 
 $8{,}3 \cdot 10^{-5}$ 
 $8{,}9 \cdot 10^{-5}$ 

 $3$ 
 $\dfrac{355}{113}$ 
 $2{,}7 \cdot 10^{-7}$ 
 $7{,}8 \cdot 10^{-5}$ 

 $4$ 
 $\dfrac{103993}{33102}$ 
 $5{,}8 \cdot 10^{-10}$ 
 $9{,}1 \cdot 10^{-10}$ 

 $\frac{355}{113}$ ist besonders gut, weil danach das große $a_4 = 292$ kommt: Der weggelassene Rest $\frac{1}{292 + \cdots}$ ist winzig.

Transzendenz von $\pi$ .  $\pi$ ist nicht nur irrational. $\pi$ löst überhaupt keine polynomiale Gleichung $c_n x^n + \dots + c_1 x + c_0 = 0$ mit ganzzahligen Koeffizienten (nicht alle $0$ ). Bezeichnet $\overline{\mathbb{Q}}$ die Menge der Zahlen, die eine solche Gleichung lösen (die algebraischen Zahlen), so ist also $\pi \notin \overline{\mathbb{Q}}$ : $\pi$ ist transzendent (Lindemann 1882, ohne Beweis).

## [#hyperbelfunktionen] 6.17 Hyperbelfunktionen

Für $x \in \mathbb{R}$ (oder auch $x \in \mathbb{C}$ ) heißen $\cosh(x) = \frac12\big(e^x + e^{-x}\big) \quad \text{\emph{Cosinus hyperbolicus}}, \qquad
 \sinh(x) = \frac12\big(e^x - e^{-x}\big) \quad \text{\emph{Sinus hyperbolicus}},$ sowie $\tanh(x) = \frac{\sinh(x)}{\cosh(x)} = \frac{e^x - e^{-x}}{e^x + e^{-x}} = \frac{e^{2x} - 1}{e^{2x} + 1}, \qquad
 \coth(x) = \frac{\cosh(x)}{\sinh(x)} = \frac{e^{2x} + 1}{e^{2x} - 1} \quad (x \neq 0).$ (Bei $\tanh$ und $\coth$ wurden Zähler und Nenner mit $e^x$ erweitert.)

[#bem-60] 

Bemerkung 60 (Reihendarstellung und Symmetrie)

[#bem:hypreihe] Für alle $x$ gilt $\cosh(x) = \sum_{n=0}^{\infty} \frac{x^{2n}}{(2n)!}, \qquad \sinh(x) = \sum_{n=0}^{\infty} \frac{x^{2n+1}}{(2n+1)!}.$ Insbesondere ist $\cosh$ gerade, $\cosh(-x) = \cosh(x)$ , und $\sinh$ ist ungerade, $\sinh(-x) = -\sinh(x)$ .

Beweis. Mit der Exponentialreihe ist $\cosh(x) = \frac12\sum_{n=0}^{\infty}\Big(\frac{x^n}{n!} + (-1)^n\frac{x^n}{n!}\Big) = \frac12\sum_{n=0}^{\infty} \frac{x^n}{n!}\big(1 + (-1)^n\big).$ Für ungerade $n$ ist $1 + (-1)^n = 0$ , diese Glieder fallen heraus. Für gerade $n$ ist $1 + (-1)^n = 2$ , das kürzt sich mit dem $\frac12$ . Es bleibt $\sum_{n} \frac{x^{2n}}{(2n)!}$ . Ebenso fallen bei $\sinh(x) = \frac12\sum_{n=0}^{\infty} \frac{x^n}{n!}\big(1 - (-1)^n\big)$ die geraden $n$ heraus, und es bleibt $\sum_n \frac{x^{2n+1}}{(2n+1)!}$ . Die Symmetrie liest man an den geraden bzw. ungeraden Potenzen ab. :3

Verwandtschaft mit $\cos$ und $\sin$ . Vergleicht man mit $\cos(x) = \frac12(e^{ix} + e^{-ix})$ und $\sin(x) = \frac1{2i}(e^{ix} - e^{-ix})$ (Kosinus und Sinus über die Exponentialfunktion), so sieht man $\cosh(ix) = \cos(x), \qquad \sinh(ix) = i\sin(x).$ Auch in den Reihen fehlen gegenüber $\cos$ und $\sin$ nur die Vorzeichen $(-1)^n$ .

 $\cosh$ ist der Mittelwert von $e^x$ und $e^{-x}$ (Kettenlinie, Minimum $1$ bei $x = 0$ ). Für große $\lvert x\rvert$ schmiegen sich $\cosh$ und $\pm\sinh$ an $\frac12 e^{\lvert x\rvert}$ an.

Monotonie von $\cosh$ . Für $0 \le x < y$ ist $x^{2n} < y^{2n}$ für alle $n \ge 1$ , also nach der Reihendarstellung $\cosh(x) < \cosh(y)$ . Das heißt, $\cosh\colon \mathbb{R}_0^+ \to \mathbb{R}$ ist streng monoton wachsend ( $streng monoton wachsend$ ). Außerdem ist $\cosh(0) = 1$ , und $\cosh(x) \ge \frac12 e^x$ wird beliebig groß. Da $\cosh$ stetig ist, nimmt es nach dem Zwischenwertsatz jeden Wert in $[1, \infty)$ an. Also ist $\cosh\colon \mathbb{R}_0^+ \to [1, \infty) \quad \text{bijektiv}.$ Die Umkehrfunktion $\operatorname{Arcosh}\colon [1, \infty) \to \mathbb{R}_0^+$ heißt Area cosinus hyperbolicus.

Monotonie von $\sinh$ . Ebenso ist $\sinh$ auf $\mathbb{R}_0^+$ streng monoton wachsend, und weil $\sinh$ ungerade ist, auch auf ganz $\mathbb{R}$ . Es gilt $\sinh(x) \ge \tfrac12\big(e^x - 1\big) \ \text{ für } x > 0, \qquad \sinh(x) \le -\tfrac12\big(e^{-x} - 1\big) \ \text{ für } x < 0,$ denn $e^{-x} \le 1$ für $x \ge 0$ . Also wird $\sinh$ beliebig groß und beliebig klein, und mit dem Zwischenwertsatz ist $\sinh\colon \mathbb{R} \to \mathbb{R} \quad \text{bijektiv}.$ Die Umkehrfunktion $\operatorname{Arsinh}\colon \mathbb{R} \to \mathbb{R}$ heißt Area sinus hyperbolicus.

 $\tanh$ und $\coth$ . Es ist $\tanh(x) = \frac{e^{2x} - 1}{e^{2x} + 1} = 1 - \frac{2}{e^{2x} + 1}.$ Weil $e^{2x}$ streng wächst, wächst $\tanh$ streng ( $streng monoton wachsend$ ), und $\lim_{x \to +\infty} \tanh(x) = 1, \qquad \lim_{x \to -\infty} \tanh(x) = -1 .$ Also ist $\tanh\colon \mathbb{R} \to (-1, 1)$ injektiv und (Zwischenwertsatz) surjektiv, also bijektiv. Die Umkehrfunktion $\operatorname{Artanh}\colon (-1, 1) \to \mathbb{R}$ heißt Area tangens hyperbolicus.

Für $x \neq 0$ ist $\coth(x) = \frac{1}{\tanh(x)}$ . Auf $\mathbb{R}^+$ läuft $\tanh$ streng wachsend durch $(0,1)$ , also läuft $\coth$ streng fallend durch $(1, \infty)$ . Auf $\mathbb{R}^-$ entsprechend durch $(-\infty, -1)$ : $\coth\colon \mathbb{R}^- \to (-\infty, -1), \qquad \coth\colon \mathbb{R}^+ \to (1, \infty) \qquad \text{bijektiv}.$ Die Umkehrfunktion ist $\operatorname{Arcoth}\colon (-\infty, -1) \cup (1, \infty) \to \mathbb{R} \setminus \{0\}$ .

Links $\tanh$ mit den waagrechten Asymptoten $y = \pm1$ . Rechts $\coth$ : Polstelle bei $0$ , Werte nur außerhalb von $[-1,1]$ .

Formeln für die Areafunktionen. Man kann die Umkehrfunktionen mit $\ln$ ausdrücken, indem man nach $x$ auflöst.

Arcosh. Sei $y \ge 1$ und $\cosh(x) = y$ mit $x \ge 0$ , also $x = \operatorname{Arcosh}(y)$ . Dann $\tfrac12\big(e^x + e^{-x}\big) = y \iff e^{2x} + 1 = 2y\,e^x \iff e^{2x} - 2y\,e^x + 1 = 0 .$ Das ist eine quadratische Gleichung in $X = e^x$ : $X^2 - 2yX + 1 = 0, \qquad X_{1,2} = y \pm \sqrt{y^2 - 1}, \qquad x = \ln\big(y \pm \sqrt{y^2 - 1}\big).$ Wegen $(y + \sqrt{y^2-1})(y - \sqrt{y^2-1}) = 1$ ist $\ln(y + \sqrt{y^2-1}) = -\ln(y - \sqrt{y^2-1})$ . Die Lösung mit „ $-$ “ ist also $\le 0$ und gehört zum anderen Ast ( $\cosh$ ist gerade). Da $\operatorname{Arcosh}(y) \ge 0$ : $\operatorname{Arcosh}(y) = \ln\big(y + \sqrt{y^2 - 1}\big), \qquad y \ge 1 .$ 

Arsinh. Sei $y \in \mathbb{R}$ und $\sinh(x) = y$ . Dann $e^{2x} - 2y\,e^x - 1 = 0, \qquad X^2 - 2yX - 1 = 0, \qquad X_{1,2} = y \pm \sqrt{y^2 + 1}.$ Die Lösung mit „ $-$ “ ist negativ und daher unmöglich, denn $X = e^x > 0$ . Also $\operatorname{Arsinh}(y) = \ln\big(y + \sqrt{y^2 + 1}\big), \qquad y \in \mathbb{R}.$ 

Artanh und Arcoth. Sei $\lvert y\rvert < 1$ und $\tanh(x) = y$ . Dann $y = \frac{e^{2x} - 1}{e^{2x} + 1} \iff y\,e^{2x} + y = e^{2x} - 1 \iff (y - 1)\,e^{2x} = -1 - y \iff e^{2x} = \frac{1 + y}{1 - y},$ also $\operatorname{Artanh}(y) = \frac12\ln\Big(\frac{1 + y}{1 - y}\Big), \qquad \lvert y\rvert < 1 .$ Wegen $\coth(x) = y \iff \tanh(x) = \frac1y$ ist für $\lvert y\rvert > 1$ $\operatorname{Arcoth}(y) = \operatorname{Artanh}\Big(\frac1y\Big) = \frac12\ln\Bigg(\frac{1 + \frac1y}{1 - \frac1y}\Bigg) = \frac12\ln\Big(\frac{y + 1}{y - 1}\Big).$ Beides zusammen: $\frac12\ln\Big\lvert\frac{1 + y}{1 - y}\Big\rvert =
 \begin{cases}
 \operatorname{Artanh}(y) & \text{für } \lvert y\rvert < 1, \\
 \operatorname{Arcoth}(y) & \text{für } \lvert y\rvert > 1 .
 \end{cases}$ 

Die Areafunktionen sind die Spiegelbilder von $\sinh$ , $\cosh|_{\mathbb{R}_0^+}$ und $\tanh$ an der Winkelhalbierenden.

Verbindung zum Arcus tangens. Setzt man in die Formel für $\operatorname{Artanh}$ formal $iy$ ein und nimmt den komplexen Logarithmus, so erhält man mit dem Arcus tangens über den Logarithmus $\operatorname{Artanh}(iy) = \frac12\log\Big(\frac{1 + iy}{1 - iy}\Big) = \frac12 \cdot 2i\arctan(y) = i\arctan(y).$ Das passt zu $\tanh(ix) = \frac{\sinh(ix)}{\cosh(ix)} = \frac{i\sin(x)}{\cos(x)} = i\tan(x)$ .

Verbindung zum Arcus cosinus. Ebenso für $\operatorname{Arcosh}$ , wenn man $\lvert y\rvert \le 1$ zulässt. Dann ist $y^2 - 1 \le 0$ , und man schreibt $\sqrt{y^2-1} = i\sqrt{1 - y^2}$ : $\operatorname{Arcosh}(y) = \log\big(y + \sqrt{y^2 - 1}\big) = \log\big(y + i\sqrt{1 - y^2}\big), \qquad \lvert y\rvert \le 1, \text{ das wird komplex.}$ Mit $t = \arccos(y) \in [0, \pi]$ (Arcus cosinus) ist $y = \cos(t)$ und $\sqrt{1 - y^2} = \sin(t)$ (da $\sin \ge 0$ auf $[0,\pi]$ ). Der Punkt $y + i\sqrt{1 - y^2} = e^{it}$ liegt also auf dem oberen Halbkreis. Für $-1 < y \le 1$ ist $t \in [0, \pi)$ , der Punkt liegt nicht auf $\mathbb{R}_0^-$ , und $\log\big(y + i\sqrt{1 - y^2}\big) = \log\big(e^{it}\big) = it = i\arccos(y).$ Für $y = -1$ ist $e^{i\pi} = -1 \in \mathbb{R}_0^-$ , dort ist der Hauptzweig nicht definiert. Ein sehr schöner Zusammenhang zwischen $\operatorname{Arcosh}$ und $\arccos$ über die komplexen Zahlen, passend zu $\cosh(ix) = \cos(x)$ .

## [#die-hyperbel] 6.18 Die Hyperbel

Überblick. Die Hyperbelfunktionen und ihre Umkehrfunktionen:

Funktion
Umkehrfunktion

 $\sinh(x) = \frac12\big(e^x - e^{-x}\big)$ 
 $\operatorname{Arsinh}(y)$ 

 $\cosh(x) = \frac12\big(e^x + e^{-x}\big)$ 
 $\operatorname{Arcosh}(y)$ 

 $\tanh(x) = \dfrac{\sinh(x)}{\cosh(x)}$ 
 $\operatorname{Artanh}(y)$ 

 $\coth(x) = \dfrac{\cosh(x)}{\sinh(x)}$ 
 $\operatorname{Arcoth}(y)$ 

[#bem-61] 

Bemerkung 61 (Hyperbelgleichung von $\cosh$ und $\sinh$ )

[#bem:coshsinh] Für alle $t$ gilt $\cosh^2(t) - \sinh^2(t) = 1$ .

Beweis. Mit der dritten binomischen Formel und $\cosh(t) \pm \sinh(t) = e^{\pm t}$ : $\cosh^2(t) - \sinh^2(t) = \big(\cosh(t) + \sinh(t)\big)\big(\cosh(t) - \sinh(t)\big) = e^t \cdot e^{-t} = 1. \qedhere$  :3

Der Punkt $(\cosh(t), \sinh(t))$ erfüllt also $x^2 - y^2 = 1$ . Wir zeigen jetzt, dass das tatsächlich eine Hyperbel im geometrischen Sinn ist.

Geometrische Beschreibung der Hyperbel. Seien $a > 0$ , die beiden Punkte $A = (-a, 0)$ und $B = (a, 0)$ (die Brennpunkte) und eine Zahl $l > 0$ gegeben. Die Hyperbel ist die Menge aller Punkte, deren Abstände zu $A$ und $B$ sich um genau $l$ unterscheiden: $\big\{ X \in \mathbb{R}^2 : \lvert \overline{XA} - \overline{XB}\rvert = l \big\}.$ 

Gezeichnet für $a = 2$ , $l = 2$ : Auf dem rechten Ast ist $\overline{XA} - \overline{XB} = l$ , auf dem linken $\overline{XB} - \overline{XA} = l$ . Gestrichelt die Asymptoten.

Wann gibt es solche Punkte? Ist $2a > l$ ? Ja, das muss man voraussetzen. Nach der Dreiecksungleichung ist für jeden Punkt $X$ $\lvert \overline{XA} - \overline{XB}\rvert \le \overline{AB} = 2a ,$ mit Gleichheit nur, wenn $X$ auf der $x$ -Achse außerhalb der Strecke $AB$ liegt. Für $l > 2a$ ist die Menge also leer, für $l = 2a$ besteht sie nur aus den beiden Halbgeraden $(-\infty, -a]$ und $[a, \infty)$ auf der $x$ -Achse. Eine echte Hyperbel gibt es nur für $0 < l < 2a .$ 

Herleitung der Gleichung. Sei $X = (x,y)$ . Dann ist $\overline{XA} = \sqrt{(x+a)^2 + y^2}$ und $\overline{XB} = \sqrt{(x-a)^2 + y^2}$ , und die Bedingung lautet nach Quadrieren $\Big(\sqrt{(x-a)^2 + y^2} - \sqrt{(x+a)^2 + y^2}\Big)^2 = l^2 .$ Ausmultiplizieren: $(x-a)^2 + y^2 + (x+a)^2 + y^2 - 2\sqrt{\big((x-a)^2 + y^2\big)\big((x+a)^2 + y^2\big)} = l^2 .$ Hier ist $(x \pm a)^2 = x^2 \pm 2ax + a^2$ . Die gemischten Terme heben sich in der Summe weg, und unter der Wurzel steht ein Produkt der Form $(S - 2ax)(S + 2ax)$ mit $S = x^2 + y^2 + a^2$ : $2x^2 + 2y^2 + 2a^2 - 2\sqrt{(x^2 + y^2 + a^2)^2 - 4a^2x^2} = l^2 .$ Die Wurzel isolieren: $2x^2 + 2y^2 + 2a^2 - l^2 = 2\sqrt{(x^2 + y^2 + a^2)^2 - 4a^2x^2} .$ Nochmals quadrieren: $4(x^2 + y^2 + a^2)^2 - 4l^2(x^2 + y^2 + a^2) + l^4 = 4(x^2 + y^2 + a^2)^2 - 16a^2x^2 .$ Der Term $4(x^2 + y^2 + a^2)^2$ steht auf beiden Seiten und fällt weg. Ordnen nach $x^2$ und $y^2$ ergibt $(4l^2 - 16a^2)\,x^2 + 4l^2\,y^2 = l^4 - 4a^2 l^2 = l^2(l^2 - 4a^2).$ 

[#bem-62] 

Bemerkung 62 (Hyperbelgleichung)

[#bem:hyperbel] Sei $0 < l < 2a$ und $\alpha := \frac l2, \qquad \beta := \sqrt{a^2 - \alpha^2} > 0 .$ Dann erfüllen die Punkte der Hyperbel $\big\{X : \lvert \overline{XA} - \overline{XB}\rvert = l\big\}$ die Gleichung $\frac{x^2}{\alpha^2} - \frac{y^2}{\beta^2} = 1 .$ 

Beweis. Wegen $l < 2a$ ist $l^2 - 4a^2 < 0$ , insbesondere $\neq 0$ . Mit $4l^2 - 16a^2 = 4(l^2 - 4a^2)$ teilen wir die letzte Gleichung durch $l^2(l^2 - 4a^2)$ : $\frac{4x^2}{l^2} + \frac{4y^2}{l^2 - 4a^2} = 1 .$ Hier ist $\frac{4}{l^2} = \frac{1}{\alpha^2}$ und $\frac{4}{l^2 - 4a^2} = \frac{1}{\alpha^2 - a^2} = -\frac{1}{\beta^2}$ . :3

Hier sieht man, warum $2a > l$ gebraucht wird: Für $l > 2a$ wäre $\alpha^2 - a^2 > 0$ , und dieselbe Rechnung lieferte die Gleichung einer Ellipse $\frac{x^2}{\alpha^2} + \frac{y^2}{\alpha^2 - a^2} = 1$ . Deren Punkte erfüllen die ursprüngliche Bedingung aber nicht. Sie sind beim zweimaligen Quadrieren dazugekommen, und die Menge selbst ist ja leer. Für $0 < l < 2a$ gilt auch die Umkehrung: Jeder Punkt mit $\frac{x^2}{\alpha^2} - \frac{y^2}{\beta^2} = 1$ erfüllt $\lvert \overline{XA} - \overline{XB}\rvert = l$ . Denn mit $y^2 = \beta^2\big(\frac{x^2}{\alpha^2} - 1\big)$ und $\beta^2 = a^2 - \alpha^2$ ist $\overline{XA}^2 = (x + a)^2 + y^2 = \frac{a^2x^2}{\alpha^2} + 2ax + \alpha^2 = \Big(\frac{ax}{\alpha} + \alpha\Big)^2,
 \qquad
 \overline{XB}^2 = \Big(\frac{ax}{\alpha} - \alpha\Big)^2 .$ Aus der Gleichung folgt $\lvert x\rvert \ge \alpha$ , also $\frac{a\lvert x\rvert}{\alpha} \ge a > \alpha$ . Beide Klammern haben deshalb dasselbe Vorzeichen wie $x$ , und $\lvert \overline{XA} - \overline{XB}\rvert = \Big\lvert \Big\lvert\frac{ax}{\alpha} + \alpha\Big\rvert - \Big\lvert\frac{ax}{\alpha} - \alpha\Big\rvert \Big\rvert = 2\alpha = l .$ 

[#bem-63] 

Bemerkung 63 (Parametrisierung mit $\cosh$ und $\sinh$ )

[#bem:hyperbelparam] Die Abbildung $\mathbb{R} \to \Big\{(x,y) : \frac{x^2}{\alpha^2} - \frac{y^2}{\beta^2} = 1,\ x > 0\Big\}, \qquad t \mapsto \big(\alpha\cosh(t),\ \beta\sinh(t)\big)$ ist eine Bijektion auf den rechten Ast der Hyperbel. (Den linken Ast erhält man mit $-\alpha\cosh(t)$ .)

Beweis. Nach der Hyperbelgleichung von $\cosh$ und $\sinh$ ist $\frac{\alpha^2\cosh^2(t)}{\alpha^2} - \frac{\beta^2\sinh^2(t)}{\beta^2} = 1$ , und $\alpha\cosh(t) > 0$ . Umgekehrt sei $(x,y)$ auf dem rechten Ast. Setze $t = \operatorname{Arsinh}\big(\frac y\beta\big)$ , dann ist $\beta\sinh(t) = y$ , und $x = \alpha\sqrt{1 + \frac{y^2}{\beta^2}} = \alpha\sqrt{1 + \sinh^2(t)} = \alpha\cosh(t),$ wegen $x > 0$ und $\cosh > 0$ . Eindeutig ist $t$ , weil $\sinh$ injektiv ist. :3

Für $\alpha = \beta = 1$ (also $a = \sqrt2$ , $l = 2$ ) ist das genau der Punkt $(\cosh(t), \sinh(t))$ auf $x^2 - y^2 = 1$ . Daher der Name „ Hyperbelfunktionen“: $\cosh$ und $\sinh$ parametrisieren die Hyperbel so, wie $\cos$ und $\sin$ den Kreis parametrisieren. Die Asymptoten der Hyperbel sind die Geraden $y = \pm\frac{\beta}{\alpha}x$ , denn für große $t$ ist $\cosh(t) \approx \sinh(t) \approx \frac12 e^t$ .

[#bem-64] 

Bemerkung 64 (Fläche des Hyperbelsektors)

[#bem:hypsektor] Für $t > 0$ hat das Flächenstück zwischen der $x$ -Achse, der Strecke vom Ursprung zum Punkt $(\cosh(t), \sinh(t))$ und dem Hyperbelbogen von $(1,0)$ bis $(\cosh(t), \sinh(t))$ den Flächeninhalt $\frac t2$ .

Das können wir noch nicht ausrechnen, dafür braucht man die Integralrechnung. Wir nehmen es bis dahin als wahr an (ohne Beweis). Es ist das genaue Gegenstück zum Kreis: Der Kreissektor mit Winkel $t$ im Einheitskreis hat ebenfalls die Fläche $\frac t2$ . So wie $t$ beim Kreis der Winkel (Bogenmaß) ist, ist $t$ bei der Hyperbel die doppelte Sektorfläche.

## [#kegelschnitte] 6.19 Kegelschnitte

Kreis, Ellipse, Parabel und Hyperbel entstehen alle, wenn man einen Doppelkegel mit einer Ebene schneidet. Welche Kurve entsteht, hängt davon ab, wie steil die Ebene im Vergleich zur Mantellinie des Kegels steht:

- 
Kreis: Die Ebene steht senkrecht zur Kegelachse.

- 
Ellipse: Die Ebene ist flacher geneigt als die Mantellinie und schneidet nur einen Kegel, ganz herum.

- 
Parabel: Die Ebene ist genau parallel zu einer Mantellinie.

- 
Hyperbel: Die Ebene ist steiler als die Mantellinie und schneidet beide Kegel. Daher die zwei Äste.

Seitenansicht des Doppelkegels; die Schnittebene erscheint als Gerade. Darunter die Schnittkurve.

Dandelinsche Kugeln. Bei der Ellipse kann man zwei Kugeln in den Kegel legen, die den Kegelmantel entlang eines Kreises und die Schnittebene in genau einem Punkt berühren, eine über und eine unter der Ebene. Die beiden Berührpunkte $F_1, F_2$ mit der Ebene sind genau die Brennpunkte der Ellipse. Für jeden Punkt $P$ der Ellipse ist $\overline{PF_1} + \overline{PF_2}$ konstant: Beide Strecken sind Tangentenabschnitte an die Kugeln und gleich lang wie die Stücke der Mantellinie durch $P$ zwischen den beiden Berührkreisen. Bei der Hyperbel liegt je eine Kugel in jedem der beiden Kegel, und man erhält entsprechend $\lvert \overline{PF_1} - \overline{PF_2}\rvert = \text{konstant}$ , die Beschreibung der Hyperbel aus dem vorigen Abschnitt.

[#viz-slot] 

[#vdim] 

[#viz] 
 [#vstage] 

 [#vlabels] 

[#vname] Ellipse[#vsub] Ebene flacher geneigt als die Mantellinien

 [#vhud] 

 [#vmax] ⤢ Maximieren
 [#vload] 
3D-Ansicht wird geladen …

Kegelschnitt

 [#vpresets] 
KreisEllipseParabelHyperbel

Öffnungswinkel α [#voalpha] [#valpha] 

Neigung der Ebene φ [#vophi] [#vphi] 

Abstand der Ebene d [#vodd] [#vdd] 

Punkt P auf der Kurve

[#vplay] ❚❚[#vpu] 

 [#vscone] Kegel
 [#vsplane] Ebene
 [#vssph] Kugeln
 [#vsdir] Leitlinien
 [#vsgen] Mantellinie
 [#vcam] Ansicht zurücksetzen

Warum das gilt

 [#vinfo] 

 [#vnote] 

Interaktiv: Ziehen dreht die Ansicht, mit Schwung loslassen lässt sie weiterdrehen, ein Klick stoppt. Mausrad oder zwei Finger zoomen. Mit Maximieren füllt die Ansicht das Browserfenster, Esc verkleinert wieder.

Dandelin'sche Kugeln als eigene Seite öffnen →

Leitgerade und Exzentrizität. Ellipse (außer dem Kreis), Parabel und Hyperbel lassen sich auch einheitlich in der Ebene beschreiben. Man gibt einen Brennpunkt $F$ , eine Gerade $L$ (die Leitgerade) und eine Zahl $\varepsilon > 0$ (die Exzentrizität) vor und nimmt alle Punkte $P$ mit $\overline{PF} = \varepsilon \cdot \operatorname{dist}(P, L).$ Für $\varepsilon < 1$ entsteht eine Ellipse, für $\varepsilon = 1$ eine Parabel, für $\varepsilon > 1$ eine Hyperbel. Der Kreis ist der Grenzfall $\varepsilon \to 0$ .

Bei der Parabel sind beide Abstände gleich lang ( $\varepsilon = 1$ ).

## [#additionstheoreme-der-hyperbelfunktionen] 6.20 Additionstheoreme der Hyperbelfunktionen

[#bem-65] 

Bemerkung 65 (Additionstheoreme von $\cosh$ und $\sinh$ )

[#bem:hypadd] Für alle $s, t$ gilt $\begin{aligned}
 \cosh(s + t) &= \cosh(s)\cosh(t) + \sinh(s)\sinh(t), \\
 \sinh(s + t) &= \sinh(s)\cosh(t) + \cosh(s)\sinh(t).
\end{aligned}$ 

Beweis. Einsetzen der Definitionen und Ausmultiplizieren: $\begin{aligned}
 &\cosh(s)\cosh(t) + \sinh(s)\sinh(t)
 = \tfrac12\big(e^s + e^{-s}\big)\cdot\tfrac12\big(e^t + e^{-t}\big) + \tfrac12\big(e^s - e^{-s}\big)\cdot\tfrac12\big(e^t - e^{-t}\big) \\
 &\quad= \tfrac14\Big(e^{s+t} + e^{-(s+t)} + e^{s-t} + e^{t-s} + e^{s+t} + e^{-(s+t)} - e^{s-t} - e^{t-s}\Big) \\
 &\quad= \tfrac12\big(e^{s+t} + e^{-(s+t)}\big) = \cosh(s + t).
\end{aligned}$ Die gemischten Terme $e^{s-t}$ und $e^{t-s}$ heben sich weg. Genauso: $\begin{aligned}
 &\sinh(s)\cosh(t) + \cosh(s)\sinh(t) \\
 &\quad= \tfrac14\Big(e^{s+t} + e^{s-t} - e^{t-s} - e^{-(s+t)} + e^{s+t} - e^{s-t} + e^{t-s} - e^{-(s+t)}\Big)
 = \tfrac12\big(e^{s+t} - e^{-(s+t)}\big) = \sinh(s + t). \qedhere
\end{aligned}$  :3

Vergleich mit den Additionstheoremen von $\cos$ und $\sin$ : Nur das Vorzeichen bei $\cosh$ ist anders ( $+\sinh\sinh$ statt $-\sin\sin$ ). Das passt zu $\cosh(ix) = \cos(x)$ und $\sinh(ix) = i\sin(x)$ , denn $i \cdot i = -1$ .

## [#zusammenfassung-elementare-funktionen] 6.21 Zusammenfassung: elementare Funktionen

Exponentialfunktion und Logarithmus.  $\exp\colon \mathbb{R} \to \mathbb{R}^+$ ist streng monoton wachsend und bijektiv, ihre Umkehrfunktion ist $\ln\colon \mathbb{R}^+ \to \mathbb{R}$ (natürlicher Logarithmus).

Allgemeine Exponentialfunktion. Für $a > 0$ ist (allgemeine Potenz) $a^x = e^{x\ln(a)}.$ Für $a > 1$ ist $\ln(a) > 0$ und $a^x$ streng wachsend. Für $0 < a < 1$ ist $\ln(a) < 0$ und $a^x$ streng fallend. Für $a = 1$ ist $a^x = 1$ konstant. Immer gilt $a^0 = 1$ .

Potenzfunktionen. Für $x > 0$ und $\alpha \in \mathbb{R}$ ist $x^\alpha = e^{\alpha\ln(x)}.$ Alle Graphen gehen durch $(1,1)$ . Für $\alpha > 1$ liegt $x^\alpha$ für $x > 1$ über der Geraden $y = x$ , für $0 < \alpha < 1$ darunter (aber über $1$ ). $\alpha = 1$ ist die Gerade selbst, $\alpha = 0$ die Konstante $1$ . Für $\alpha < 0$ ist $x^\alpha$ streng fallend und geht für $x \to 0^+$ gegen $\infty$ .

Trigonometrische Funktionen.  $\cos, \sin\colon \mathbb{R} \to [-1, 1]$ sind $2\pi$ -periodisch. Der Sinus ist der um $\frac\pi2$ verschobene Kosinus: $\cos\big(x - \tfrac\pi2\big) = \cos(x)\cos(\tfrac\pi2) + \sin(x)\sin(\tfrac\pi2) = \sin(x).$ 

[#bem-66] 

Bemerkung 66 (Alle Lösungen von $\cos(x) = y$ )

[#bem:cosloes] Sei $y \in \mathbb{R}$ .

- 
Für $\lvert y\rvert < 1$ sind $x_k = \arccos(y) + 2k\pi \quad\text{und}\quad \tilde{x}_k = -\arccos(y) + 2k\pi, \qquad k \in \mathbb{Z},$ alle Lösungen von $\cos(x) = y$ .

- 
 $\cos(x) = 1 \iff x = 2k\pi$ , $k \in \mathbb{Z}$ .

- 
 $\cos(x) = -1 \iff x = (2k+1)\pi$ , $k \in \mathbb{Z}$ .

- 
Für $\lvert y\rvert > 1$ gibt es keine (reelle) Lösung.

Beweis. Wegen der Periode $2\pi$ genügt es, die Lösungen in $[-\pi, \pi]$ zu bestimmen. Auf $[0, \pi]$ ist $\cos$ streng fallend und bijektiv auf $[-1,1]$ , dort ist $x = \arccos(y)$ (Arcus cosinus) die einzige Lösung. Weil $\cos$ gerade ist, ist auf $[-\pi, 0]$ genau $-\arccos(y)$ die Lösung. Für $\lvert y\rvert < 1$ ist $\arccos(y) \in (0, \pi)$ , die beiden Lösungen sind verschieden. Für $y = 1$ fallen beide in $0$ zusammen, für $y = -1$ ergeben sich $\pm\pi$ , die sich um $2\pi$ unterscheiden. :3

[#bem-67] 

Bemerkung 67 (Alle Lösungen von $\sin(x) = y$ )

[#bem:sinloes] Sei $y \in \mathbb{R}$ .

- 
Für $\lvert y\rvert < 1$ sind $x_k = \arcsin(y) + 2k\pi \quad\text{und}\quad \tilde{x}_k = -\arcsin(y) + (2k+1)\pi, \qquad k \in \mathbb{Z},$ alle Lösungen von $\sin(x) = y$ .

- 
 $\sin(x) = 1 \iff x = \frac\pi2 + 2k\pi$ , $k \in \mathbb{Z}$ .

- 
 $\sin(x) = -1 \iff x = \frac{3\pi}{2} + 2k\pi$ , $k \in \mathbb{Z}$ .

- 
Für $\lvert y\rvert > 1$ gibt es keine (reelle) Lösung.

Beweis. Wegen der Periode $2\pi$ genügt das Intervall $[-\frac\pi2, \frac{3\pi}2]$ . Auf $[-\frac\pi2, \frac\pi2]$ ist $\sin$ streng wachsend, dort ist $\arcsin(y)$ (Arcus sinus) die einzige Lösung. Wegen $\sin(\pi - x) = \sin(\pi)\cos(x) - \cos(\pi)\sin(x) = \sin(x)$ ist auf $[\frac\pi2, \frac{3\pi}2]$ genau $\pi - \arcsin(y)$ die Lösung. Für $y = 1$ fallen beide in $\frac\pi2$ zusammen, für $y = -1$ ergeben sich $-\frac\pi2$ und $\frac{3\pi}2$ , die sich um $2\pi$ unterscheiden. :3

Die waagrechte Gerade auf Höhe $y$ schneidet $\cos$ bzw.  $\sin$ in jeder Periode genau zweimal ( $\lvert y\rvert < 1$ ). Markiert sind die Lösungen aus den beiden Familien $x_k$ und $\tilde x_k$ .

## [#das-argument-mit-arccos-und-ein-beispiel-für-n-te-wurzeln] 6.22 Das Argument mit $\arccos$ und ein Beispiel für $n$ -te Wurzeln

Sei $z = x + iy \neq 0$ in Polarform $z = r\,e^{i\varphi} = r\big(\cos(\varphi) + i\sin(\varphi)\big) = x + iy, \qquad r = \lvert z\rvert = \sqrt{x^2+y^2},\quad \varphi = \operatorname{Arg}(z) \in (-\pi, \pi].$ 

[#bem-68] 

Bemerkung 68 (Argument über den Arcus cosinus)

[#bem:argarccos] Für $z = x + iy \neq 0$ und $\operatorname{Arg}(z) \in (-\pi, \pi]$ gilt $\operatorname{Arg}(z) =
 \begin{cases}
 \phantom{-}\arccos\Big(\dfrac{x}{\sqrt{x^2+y^2}}\Big) & \text{für } y \ge 0, \\[3mm]
 -\arccos\Big(\dfrac{x}{\sqrt{x^2+y^2}}\Big) & \text{für } y < 0 .
 \end{cases}$ 

Beweis. Vergleich der Realteile gibt $r\cos(\varphi) = x$ , also $\cos(\varphi) = \frac{x}{\sqrt{x^2+y^2}} \in [-1,1]$ . Nach den Lösungen von $\cos(x) = y$ kommen in $(-\pi, \pi]$ nur $\varphi = \pm\arccos\big(\frac{x}{r}\big)$ in Frage. Das Vorzeichen entscheidet der Imaginärteil $y = r\sin(\varphi)$ : Auf $[0, \pi]$ ist $\sin \ge 0$ , auf $(-\pi, 0)$ ist $\sin < 0$ . Also wählt man $\varphi \ge 0$ für $y \ge 0$ und $\varphi < 0$ für $y < 0$ . :3

 $n$ -te Wurzeln. Zur Erinnerung ( $n$ -te Wurzeln komplexer Zahlen): Ist $w = \lvert w\rvert\, e^{i\psi} \neq 0$ , so sind die Lösungen von $z^n = w$ $z_k = \sqrt[n]{\lvert w\rvert}\; e^{i\frac{\psi}{n}}\; e^{\frac{2k\pi i}{n}}, \qquad k \in \{0, 1, \dots, n-1\}.$ Dabei darf $\psi$ ein beliebiges Argument von $w$ sein, also auch das aus $(-\pi, \pi]$ .

Lernbeispiel: $z^5 = 2 - i$ 

Hier ist $\lvert w\rvert = \sqrt{2^2 + 1^2} = \sqrt5$ . Wegen $y = -1 < 0$ ist nach der Bemerkung oben $\psi = -\arccos\Big(\frac{2}{\sqrt5}\Big) \approx -0{,}4636, \qquad 2 - i = \sqrt5\, e^{-0{,}4636\, i}.$ Der Betrag der Lösungen ist $\sqrt[5]{\sqrt5} = \sqrt[10]{5} \approx 1{,}1746$ , der Winkel von $z_0$ ist $\frac{\psi}{5} \approx -0{,}0927$ , und von einer Lösung zur nächsten kommen $\frac{2\pi}{5} \approx 1{,}2566$ dazu: $\begin{aligned}
 z_0 &= \sqrt[10]{5}\, e^{-0{,}0927\, i} \approx \phantom{-}1{,}1696 - 0{,}1088\, i, \\
 z_1 &= \sqrt[10]{5}\, e^{\phantom{-}1{,}1639\, i} \approx \phantom{-}0{,}4649 + 1{,}0787\, i, \\
 z_2 &= \sqrt[10]{5}\, e^{\phantom{-}2{,}4205\, i} \approx -0{,}8823 + 0{,}7755\, i, \\
 z_3 &= \sqrt[10]{5}\, e^{\phantom{-}3{,}6772\, i} \approx -1{,}0101 - 0{,}5995\, i, \\
 z_4 &= \sqrt[10]{5}\, e^{\phantom{-}4{,}9338\, i} \approx \phantom{-}0{,}2580 - 1{,}1459\, i.
\end{aligned}$ Ein $z_5$ gibt es nicht als neue Lösung: $z_5 = z_0 \cdot e^{2\pi i} = z_0$ . Die fünf Lösungen bilden ein regelmäßiges Fünfeck.

[#ng-17] 

Nebengedanken 17

Wie berechnet man $\cos\big(\frac{2\pi}{5}\big)$ ? (Typische Übungsaufgabe)

Sei $\zeta = e^{2\pi i/5}$ . Dann ist $\zeta^5 = 1$ , $\zeta \neq 1$ , also wegen $\zeta^5 - 1 = (\zeta - 1)(1 + \zeta + \zeta^2 + \zeta^3 + \zeta^4)$ : $1 + \zeta + \zeta^2 + \zeta^3 + \zeta^4 = 0 .$ Mit $c = \cos\big(\frac{2\pi}5\big)$ ist $\zeta + \zeta^4 = \zeta + \overline\zeta = 2c$ und $\zeta^2 + \zeta^3 = 2\cos\big(\frac{4\pi}5\big) = 2(2c^2 - 1)$ (Additionstheorem). Einsetzen: $1 + 2c + 4c^2 - 2 = 0 \iff 4c^2 + 2c - 1 = 0 \iff c = \frac{-1 \pm \sqrt5}{4}.$ Da $\frac{2\pi}{5} < \frac\pi2$ , ist $c > 0$ , also $\cos\big(\frac{2\pi}{5}\big) = \frac{\sqrt5 - 1}{4} \approx 0{,}309$ . Weil darin nur eine Quadratwurzel vorkommt, kann man den Winkel $\frac{2\pi}5$ und damit das regelmäßige Fünfeck mit Zirkel und Lineal konstruieren.

## [#konstruierbare-regelmäßige-n-ecke] 6.23 Konstruierbare regelmäßige $n$ -Ecke

Welche regelmäßigen $n$ -Ecke kann man mit Zirkel und Lineal konstruieren? Das ist dieselbe Frage wie: Für welche $n$ kann man den Winkel $\frac{2\pi}{n}$ konstruieren, also die $n$ -ten Einheitswurzeln $e^{2k\pi i/n}$ ?

- 
Sechseck: trivial, denn die Seitenlänge ist gleich dem Radius. Man trägt den Radius sechsmal auf dem Kreis ab.

- 
Dreieck: Man nimmt jede zweite Ecke des Sechsecks.

- 
Viereck: trivial (zwei senkrechte Durchmesser).

- 
Achteck, 16-Eck, …: Man halbiert die Winkel. Aus dem $n$ -Eck bekommt man immer das $2n$ -Eck.

- 
Fünfeck: möglich, wegen $\cos\big(\frac{2\pi}5\big) = \frac{\sqrt5 - 1}4$ (siehe die Nebengedanken oben).

- 
Siebeneck: nicht möglich.

Blau: mit Zirkel und Lineal konstruierbar. Rot gestrichelt: nicht konstruierbar ( $n = 7$ und $n = 9 = 3 \cdot 3$ ).

[#bem-69] 

Bemerkung 69 (Satz von Gauß über konstruierbare $n$ -Ecke)

[#bem:gauss] Das regelmäßige $n$ -Eck ist genau dann mit Zirkel und Lineal konstruierbar, wenn $n = 2^k \cdot p_1 \cdot p_2 \cdots p_r$ mit $k \in \mathbb{N}_0$ und paarweise verschiedenen Primzahlen der Form $p_l = 2^{2^m} + 1, \qquad m \in \mathbb{N}_0 .$ (ohne Beweis)

Primzahlen dieser Form heißen Fermatsche Primzahlen. Man kennt nur fünf:

 $m$ 
 $0$ 
 $1$ 
 $2$ 
 $3$ 
 $4$ 
 $5$ 

 $2^{2^m} + 1$ 
 $3$ 
 $5$ 
 $17$ 
 $257$ 
 $65537$ 
 $4294967297 = 641 \cdot 6700417$ 

Für $m = 5$ ist die Zahl nicht prim (Euler). Gauß hat 1796 gezeigt, dass das 17-Eck konstruierbar ist. Dass die Bedingung auch notwendig ist, bewies Wantzel 1837. Beispiele: $n = 7$ ist keine Fermatsche Primzahl, $n = 9 = 3 \cdot 3$ enthält die $3$ doppelt, beide sind nicht konstruierbar. $n = 15 = 3 \cdot 5$ und $n = 51 = 3 \cdot 17$ sind konstruierbar.

## [#zusammenfassung-arcusfunktionen-tangens-und-hyperbelfunktionen] 6.24 Zusammenfassung: Arcusfunktionen, Tangens und Hyperbelfunktionen

Arcus sinus und Arcus cosinus.  $\arcsin\colon [-1,1] \to [-\frac\pi2, \frac\pi2]$ ist streng wachsend, $\arccos\colon [-1,1] \to [0, \pi]$ streng fallend (Arcus sinus, Arcus cosinus).

Tangens und Cotangens.  $\tan$ und $\cot$ haben die Periode $\pi$ . Es ist $\tan(\frac\pi4) = 1$ , denn $\sin(\frac\pi4) = \cos(\frac\pi4)$ . Die Polstellen von $\tan$ liegen bei $\frac\pi2 + k\pi$ , die von $\cot$ bei $k\pi$ .

Arcus tangens.  $\arctan\colon \mathbb{R} \to (-\frac\pi2, \frac\pi2)$ ist streng wachsend mit den waagrechten Asymptoten $\pm\frac\pi2$ (Arcus tangens).

 $\cosh$ und $\sinh$ , die Kettenlinie. Eine an zwei Punkten aufgehängte Kette (oder ein Seil) hängt nicht in Form einer Parabel durch, wie man lange dachte (Galilei), sondern hat die Form $y = a\cosh\Big(\frac xa\Big), \qquad a > 0 .$ Das zeigten 1691 Jakob Bernoulli, Leibniz und Huygens. Daher heißt der Graph von $\cosh$ auch Kettenlinie. Der Parameter $a$ hängt vom Verhältnis der horizontalen Zugkraft zum Gewicht pro Länge ab: Je straffer die Kette gespannt ist, desto größer $a$ und desto flacher hängt sie durch.

Die Kettenlinie $\cosh$ (zwischen den grauen Aufhängepunkten) und zum Vergleich die Parabel $1 + \frac{x^2}{2}$ , die nur in der Nähe von $0$ übereinstimmt (die ersten beiden Glieder der Reihe von $\cosh$ ).

Aus der LaTeX-Quelle erzeugt. Die Formeln sind mit KaTeX gesetzt, die Abbildungen stammen direkt aus den TikZ-Zeichnungen.

[#peek] 
 
[#peekt] Verweis[#peekgo] Zur Stelle springen[#peekx] ✕

 [#peekb]
