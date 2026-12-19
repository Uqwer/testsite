# [#funktionsgrenzwerte-und-exponentialfunktion] 5 Funktionsgrenzwerte und Exponentialfunktion

## [#funktionsgrenzwerte] 5.1 Funktionsgrenzwerte

Sei $f:U\to\mathbb{R}$ (oder $\mathbb{C}$ ) stetig, $x_0\notin U$ . Ist es möglich, $f$ auf $U\cup\{x_0\}$ stetig fortzusetzen?

[#def-31] 

Definition 31 (Häufungspunkt einer Menge)

Sei $U\subseteq\mathbb{R}$ (oder $\mathbb{C}$ ). Dann heißt $x_0\in\mathbb{R}$ (bzw.  $\mathbb{C}$ ), nicht notwendig $x_0\in U$ , ein Häufungspunkt von $U$ , wenn in jeder Umgebung von $x_0$ ein Punkt aus $U$ liegt: $\forall\varepsilon>0\ \exists x\in U:\ \lvert x-x_0\rvert<\varepsilon.$ 

[#bem-15] 

Bemerkung 15

Die Definition ist zur Folgendefinition nahe: $x_0$ ist ein HP von $U$ , wenn es eine Folge $(x_n)_{n\in\mathbb{N}}$ von Punkten in $U$ gibt, sodass $x_0=\lim_{n\to\infty}x_n$ . Ist $U$ abgeschlossen, so liegt jeder Häufungspunkt von $U$ schon in $U$ .

Sei $x_0$ ein HP von $U$ (nicht notwendig $\in U$ ). Können wir eine stetige Funktion auf $U$ im Punkt $x_0$ stetig fortsetzen? Sei $w_0=f(x_0)$ (beliebig). Dann lautet die Stetigkeit $\forall\varepsilon>0\ \exists\delta>0\ \forall x\in U:\ \lvert x-x_0\rvert<\delta\implies\lvert f(x)-w_0\rvert<\varepsilon.$ 

[#bem-16] 

Bemerkung 16

Es kann höchstens einen Wert $w_0$ mit dieser Eigenschaft geben.

Beweis. Angenommen $w_1\neq w_2$ . Wähle $\varepsilon=\dfrac{\lvert w_1-w_2\rvert}2$ . Dann gibt es $\delta>0$ mit: für alle $x\in U$ , $\lvert x-x_0\rvert<\delta$ gilt $\lvert f(x)-w_1\rvert<\varepsilon\quad\text{und}\quad\lvert f(x)-w_2\rvert<\varepsilon.$ Dann $\lvert w_1-w_2\rvert=\lvert (f(x)-w_1)-(f(x)-w_2)\rvert\ \overset{\triangle}{\le}\ \lvert f(x)-w_1\rvert+\lvert f(x)-w_2\rvert<2\varepsilon=\lvert w_1-w_2\rvert.$ Dabei wurde benutzt, dass es ein solches $x\in U$ gibt, da $x_0$ Häufungspunkt ist. Das ist ein Widerspruch.

[#def-32] 

Definition 32 (Grenzwert einer Funktion)

Sei $f$ stetig auf $U$ , $x_0$ ein HP von $U$ . Wenn es einen Wert $w_0$ mit der Eigenschaft $\forall\varepsilon>0\ \exists\delta>0\ \forall x\in U:\ \lvert x-x_0\rvert<\delta\implies\lvert f(x)-w_0\rvert<\varepsilon$ gibt, dann heißt dieser Wert der Grenzwert von $f$ für $x\to x_0$ . Schreibweise: $w_0=\lim_{x\to x_0}f(x).$ 

[#bem-17] 

Bemerkung 17 (Folgenkriterium)

 $\begin{aligned}w_0=\lim_{x\to x_0}f(x)\iff{}&\text{für jede Folge }(x_n)_{n\in\mathbb{N}}\text{ in }U\text{ mit }x_0=\lim_{n\to\infty}x_n\\&\text{gilt }w_0=\lim_{n\to\infty}f(x_n)\end{aligned}$ (Satz 3.1).

[#satz-3.11] 

Satz 3.11 (Cauchy-Kriterium für Funktionsgrenzwerte)

Der Grenzwert $w_0=\lim_{x\to x_0}f(x)$ existiert genau dann, wenn $(\circledast)\qquad\forall\varepsilon>0\ \exists\delta>0\ \forall x_1,x_2\in U:\ \lvert x_1-x_0\rvert,\lvert x_2-x_0\rvert<\delta\implies\lvert f(x_1)-f(x_2)\rvert<\varepsilon.$ 

Beweis. „ $\Leftarrow$ “. Es gelte $(\circledast)$ . Da $x_0$ Häufungspunkt von $U$ ist, gibt es eine Folge $(x_n)$ in $U$ mit $x_0=\lim_{n\to\infty}x_n$ . Sei $\varepsilon>0$ und $\delta>0$ wie in $(\circledast)$ . Wegen $x_n\to x_0$ gibt es $N$ mit $\forall n\ge N:\ \lvert x_n-x_0\rvert<\delta.$ Wegen $(\circledast)$ folgt für $m,n\ge N$ $\lvert f(x_m)-f(x_n)\rvert<\varepsilon,$ d. h.  $(f(x_n))_{n\in\mathbb{N}}$ ist eine Cauchy-Folge und daher konvergent. Setze $w_0=\lim_{n\to\infty}f(x_n).$ Sei nun wieder $\varepsilon>0$ , $\delta>0$ und $N$ wie oben und $x\in U$ mit $\lvert x-x_0\rvert<\delta$ . Dann gilt wegen $(\circledast)$ (angewandt auf $x$ und $x_n$ ) $\lvert f(x_n)-f(x)\rvert<\varepsilon\quad\text{für alle }n\ge N.$ Mit $n\to\infty$ folgt $\lvert w_0-f(x)\rvert\le\varepsilon,$ d. h.  $w_0=\lim_{x\to x_0}f(x)$ (die Schranke $\varepsilon$ statt $<\varepsilon$ ist unerheblich, da $\varepsilon$ beliebig ist).

„ $\Rightarrow$ “. Angenommen $w_0=\lim_{x\to x_0}f(x)$ , also $\forall\varepsilon>0\ \exists\delta>0\ \forall x\in U:\ \lvert x-x_0\rvert<\delta\implies\lvert f(x)-w_0\rvert<\frac\varepsilon 2.$ Für $x_1,x_2$ mit $\lvert x_i-x_0\rvert<\delta$ gilt $\lvert f(x_1)-f(x_2)\rvert=\lvert (f(x_1)-w_0)-(f(x_2)-w_0)\rvert\ \overset{\triangle}{\le}\ \lvert f(x_1)-w_0\rvert+\lvert f(x_2)-w_0\rvert<\frac\varepsilon 2+\frac\varepsilon 2=\varepsilon.\qedhere$  :3

Beispiel: Binomialreihe.  $B_s(x)=\sum_{n=0}^\infty\binom sn x^n$ (wissen wir schon: konvergiert absolut für $\lvert x\rvert<1$ für jedes $s$ ; für jedes $r<1$ konvergiert die Reihe gleichmäßig für $\lvert x\rvert\le r$ ). Es ist $B_s(0)=1$ . Der Ausdruck $\frac{B_s(x)-1}{x}$ ist nur für $x\in(-1,1)\setminus\{0\}=:U$ definiert ( $0$ ist HP von $U$ ).

Der Grenzwert bei $x\to0$ . Es gilt $B_s(x)-1=\sum_{n=1}^\infty\binom sn x^n$ und damit $\frac{B_s(x)-1}{x}=\sum_{n=1}^\infty\binom sn x^{n-1}\ (\text{Division durch }x\text{ gliedweise})
=\underbrace{\sum_{n=0}^\infty\binom s{n+1}x^n}_{\text{wieder Potenzreihe (stellt stetige Funktion dar)}}.$ Die Potenzreihe ist stetig bei $x=0$ , die stetige Ergänzung ist ihr Wert bei $x=0$ , also $\lim_{x\to0}\frac{B_s(x)-1}{x}=\binom s1=s.$ 

[#bem-18] 

Bemerkung 18 (Der Fall $s\in\mathbb{Q}$ )

Für $s\in\mathbb{Q}$ ist $B_s(x)=(1+x)^s$ . Für $s=\frac pq$ ( $p\in\mathbb{Z}$ , $q\in\mathbb{N}$ ) sagt Vandermonde: $\Bigl(B_{p/q}(x)\Bigr)^q=B_p(x)=(1+x)^p,$ dann $q$ -te Wurzel: $B_{p/q}(x)=\sqrt[q]{(1+x)^p}=(1+x)^{p/q}$ (für reelles $x\in(-1,1)$ ist $B_{p/q}(x)=B_{p/2q}(x)^2>0$ , die positive Wurzel ist also die richtige). Für $p<0$ gilt $B_p(x)\cdot B_{-p}(x)=B_0(x)=1$ (Vandermonde), also $B_p(x)=(1+x)^{p}$ . Damit $\lim_{x\to0}\frac{(1+x)^s-1}{x}=s\qquad\text{für }s\in\mathbb{Q}.$ 

Fixiertes $x$ , variables $s$ . Sei $\lvert x\rvert<1$ fest. $B_0(x)=1$ . Der Ausdruck $\dfrac{B_s(x)-1}{s}$ ist definiert für $s\in\mathbb{C}\setminus\{0\}$ . Wie davor: $\frac1s\sum_{n=1}^\infty\binom snx^n=\sum_{n=1}^\infty\frac{s(s-1)\cdots(s-n+1)}{n!}\cdot\frac1s\cdot x^n
=\underbrace{\sum_{n=1}^\infty\frac{(s-1)\cdots(s-n+1)}{n!}\,x^n}_{\text{wollen: stetig in }s\text{ (gleichmä\ss{}ig konvergent)}}.$ Wende Satz 3.4 für $\lvert s\rvert\le1$ an. Es gilt $\lvert (s-1)\cdots(s-n+1)\rvert\le2\cdot3\cdots n=n!$ (jeder Faktor $\lvert s-j\rvert\le j+1$ ), also $\left\lvert \frac{(s-1)(s-2)\cdots(s-n+1)}{n!}\,x^n\right\rvert\le\frac{n!}{n!}\lvert x\rvert^n,$ und wegen $\lvert x\rvert<1$ konvergiert $\sum_{n=1}^\infty\lvert x\rvert^n$ $\Rightarrow$ (Satz 3.4) $\sum_{n=1}^\infty\frac{(s-1)(s-2)\cdots(s-n+1)}{n!}\,x^n\quad\text{konvergiert gleichmä\ss{}ig für }\lvert s\rvert\le1.$ Für $s=0$ ergibt sich $\sum_{n=1}^\infty\frac{(-1)(-2)\cdots(-n+1)}{n!}\,x^n=\sum_{n=1}^\infty(-1)^{n-1}\frac{x^n}n=\lim_{s\to0}\frac{B_s(x)-1}{s}.$ 

## [#einseitige-und-uneigentliche-grenzwerte] 5.2 Einseitige und uneigentliche Grenzwerte

[#bem-19] 

Bemerkung 19

 $U$ ist meist ein Intervall bzw. ein Intervall mit Ausnahme eines Punktes.

Einseitige Grenzwerte.  $U=(a,b)$ hat die HP $a$ und $b$ . Sei $f$ stetig auf $U$ . $w_0=\lim_{x\to a+0}f(x)\ =\ \text{Schreibweise}\ \lim_{x\downarrow a}f(x)=\lim_{x\to a+}f(x)$ („kommt von rechts zu $a$ “; $a$ ist rechtsseitiger Grenzwert, da die Folge von rechts kommt): $\forall\varepsilon>0\ \exists\delta>0\ \forall x:\ a<x<a+\delta\implies\lvert f(x)-w_0\rvert<\varepsilon.$ Bzw. $w_1=\lim_{x\to b-0}f(x)\ =\ \text{Schreibweise}\ \lim_{x\uparrow b}f(x)=\lim_{x\to b-}f(x):$ $\forall\varepsilon>0\ \exists\delta>0\ \forall x:\ b-\delta<x<b\implies\lvert f(x)-w_1\rvert<\varepsilon.$ 

Uneigentliche Grenzwerte.  $\begin{aligned}
\lim_{x\to a}f(x)=+\infty&\iff\forall M>0\ \exists\delta>0\ \forall x\in U:\ 0<\lvert x-a\rvert<\delta\implies f(x)\ge M,\\
\lim_{x\to a}f(x)=-\infty&\iff\forall M>0\ \exists\delta>0\ \forall x\in U:\ 0<\lvert x-a\rvert<\delta\implies f(x)<-M,
\end{aligned}$ ebenso $\lim_{x\to a+}f(x)=+\infty\iff\forall M>0\ \exists\delta>0\ \forall x\in U:\ a<x<a+\delta\implies f(x)>M,$ und so weiter. Für $x\to+\infty$ : $\begin{aligned}
\lim_{x\to+\infty}f(x)=w_0&\iff\forall\varepsilon>0\ \exists M>0\ \forall x>M:\ \lvert f(x)-w_0\rvert<\varepsilon,\\
\lim_{x\to+\infty}f(x)=+\infty&\iff\forall M>0\ \exists K>0\ \forall x>K:\ f(x)>M,
\end{aligned}$ und so weiter.

[#bem-20] 

Bemerkung 20

 $\lim_{x\to a}\bigl(f(x)\pm g(x)\bigr)=\lim_{x\to a}f(x)\pm\lim_{x\to a}g(x).$ 

## [#elementare-funktionen-die-exponentialfunktion] 5.3 Elementare Funktionen: die Exponentialfunktion

Potenzen. Für $a\in\mathbb{C}\setminus\{0\}$ definiert man (Def.) $a^n\ \ (a^{n+1}=a^n\cdot a,\ a^0=1),\qquad a^{-n}=\frac1{a^n}, \qquad a^{n+m}=a^n\cdot a^m\quad\forall\,n,m\in\mathbb{Z}.$ Für $a>0$ sei $\sqrt[q]{a^p}=a^{p/q}$ ; dann gilt $a^{s_1+s_2}=a^{s_1}a^{s_2}$ für alle $s_1,s_2\in\mathbb{Q}$ .

Wollen reelle Exponenten (mit Folgen): $x\in\mathbb{R}$ , $\frac{p_n}{q_n}\in\mathbb{Q}$ mit $\lim_{n\to\infty}\frac{p_n}{q_n}=x$ und $a^{p_n/q_n}$ . Das geht nur mühsam und für komplexe Exponenten geht es nicht.

Funktionalgleichung. Wir suchen eine Funktion $f:\mathbb{C}\to\mathbb{C}$ , für die $\forall s,t\in\mathbb{C}:\quad f(s+t)=f(s)\cdot f(t)$ gilt (Funktionalgleichung). $f$ soll stetig sein und $f\not\equiv0$ (sonst wäre es zu leicht). Dann ist $f(s)\neq0$ für alle $s\in\mathbb{C}$ . (Wenn $f(s_0)=0$ , dann $f(s)=f(s-s_0+s_0)=f(s-s_0)\cdot f(s_0)=0$ .) Also $f(0)=1$ , denn $f(s)=f(s)\cdot f(0)$ .

Es existiere $\lim_{s\to0}\frac{f(s)-1}{s}=C.$ Dann ist $f$ stetig bei $s=0$ . Genauer: $\forall\varepsilon>0\ \exists\delta>0\ \forall s\in\mathbb{C}:\ 0<\lvert s\rvert<\delta\implies\left\lvert \frac{f(s)-1}{s}-C\right\rvert<\varepsilon.$ Mit $\varepsilon=1$ gibt es $\delta$ mit $0<\lvert s\rvert<\delta\Rightarrow\left\lvert \dfrac{f(s)-1}{s}-C\right\rvert<1$ , also $\left\lvert \frac{f(s)-1}{s}\right\rvert\ \overset{\triangle}{\le}\ \lvert C\rvert+1,\qquad \lvert f(s)-1\rvert\le(\lvert C\rvert+1)\cdot\lvert s-0\rvert.$ Das ist Lipschitz-Stetigkeit bei $0$ : $\lvert f(s)-f(0)\rvert\le(\lvert C\rvert+1)\cdot\lvert s-0\rvert\ \Longrightarrow\ f\text{ ist stetig bei }s=0.$ Für beliebiges $s_0$ : $\begin{aligned}
\lvert f(s)-f(s_0)\rvert&=\lvert f(s-s_0)\cdot f(s_0)-f(s_0)\rvert=\lvert f(s_0)\rvert\,\lvert f(s-s_0)-1\rvert\\
&\le\lvert f(s_0)\rvert\cdot(\lvert C\rvert+1)\cdot\lvert s-s_0\rvert\quad(\lvert s-s_0\rvert<\delta),
\end{aligned}$ also ist $f$ überall stetig.

[#satz-3.12] 

Satz 3.12 (Charakterisierung der Exponentialfunktion)

Zu jedem $C\in\mathbb{C}$ gibt es genau eine Funktion $f:\mathbb{C}\to\mathbb{C}$ , die die Eigenschaften

- 
 $\forall s,t\in\mathbb{C}:\ f(s+t)=f(s)f(t)$ ,

- 
 $\displaystyle\lim_{s\to0}\frac{f(s)-1}{s}=C$ 

besitzt. Diese Funktion ist durch die PR $f(z)=\sum_{n=0}^\infty\frac{(C\cdot z)^n}{n!}$ gegeben (Konvergenzradius $=\infty$ , siehe Quotiententest).

Beweis. Eindeutigkeit. Sei $f$ wie im Satz. Dann ist $f(0)=1$ (siehe oben; $f\not\equiv 0$ ). Für $z=0$ ist nichts zu zeigen, sei also $z\in\mathbb{C}\setminus\{0\}$ . Nach der Funktionalgleichung ist $f(z)=f\Bigl(\frac zn\Bigr)^n.$ Setze $w_n:=n\bigl(f(\tfrac zn)-1\bigr)=z\cdot\dfrac{f(z/n)-1}{z/n}$ . Dann gilt $\lim_{n\to\infty}w_n=Cz=:\zeta$ und $f\bigl(\frac zn\bigr)=1+\frac{w_n}n$ . Mit dem binomischen Lehrsatz folgt $f(z)=\Bigl(1+\frac{w_n}n\Bigr)^n\overset{\text{Binom.\ Lehrs.}}{=}\sum_{k=0}^n\binom nk\frac{w_n^k}{n^k}
=\sum_{k=0}^n\frac1{k!}\cdot\frac nn\cdot\frac{n-1}n\cdots\frac{n-k+1}n\,w_n^k.$ Mit $P_{n,k}:=1\cdot\bigl(1-\frac1n\bigr)\cdots\bigl(1-\frac{k-1}n\bigr)\in[0,1]$ ist damit $\begin{aligned}
\left\lvert f(z)-\sum_{k=0}^\infty\frac{\zeta^k}{k!}\right\rvert
&=\left\lvert \sum_{k=0}^n\frac 1{k!}\bigl[P_{n,k}w_n^k-\zeta^k\bigr]-\sum_{k=n+1}^\infty\frac{\zeta^k}{k!}\right\rvert\\
&\overset{\triangle}{\le}\sum_{k=0}^n\frac1{k!}\left\lvert P_{n,k}w_n^k-\zeta^k\right\rvert+\sum_{k=n+1}^\infty\frac{\lvert \zeta\rvert^k}{k!}.\tag{$*$}
\end{aligned}$ Sei $\varepsilon>0$ . Da die Reihe $\sum_k\frac{(\lvert \zeta\rvert+1)^k}{k!}$ konvergiert und $w_n\to\zeta$ , gibt es $N$ mit $\sum_{k=N+1}^\infty\frac{(\lvert \zeta\rvert+1)^k}{k!}<\frac\varepsilon 4\quad\text{und}\quad\lvert w_n\rvert<\lvert \zeta\rvert+1\ \ \text{für alle }n\ge N.$ Für $n\ge N$ und $N<k\le n$ gilt dann $\left\lvert P_{n,k}w_n^k-\zeta^k\right\rvert\le(\lvert \zeta\rvert+1)^k+\lvert \zeta\rvert^k\le2(\lvert \zeta\rvert+1)^k$ , also ist $(*)$ $\le\sum_{k=0}^N\frac1{k!}\left\lvert P_{n,k}w_n^k-\zeta^k\right\rvert+2\sum_{k=N+1}^\infty\frac{(\lvert \zeta\rvert+1)^k}{k!}+\sum_{k=N+1}^\infty\frac{\lvert \zeta\rvert^k}{k!}
<\sum_{k=0}^N\frac1{k!}\left\lvert P_{n,k}w_n^k-\zeta^k\right\rvert+\frac{3\varepsilon}4.$ Für festes $N$ konvergiert jeder der endlich vielen Summanden gegen $0$ (denn $P_{n,k}\to1$ und $w_n^k\to\zeta^k$ für $n\to\infty$ ), also ist die endliche Summe für alle großen $n$ kleiner als $\frac\varepsilon 4$ . Damit gilt für alle großen $n$ $\left\lvert f(z)-\sum_{k=0}^\infty\frac{\zeta^k}{k!}\right\rvert<\varepsilon.$ Die linke Seite hängt nicht von $n$ ab, und $\varepsilon>0$ war beliebig. Also ist sie $0$ : $f(z)=\sum_{k=0}^\infty\frac{(Cz)^k}{k!}.$ 

Existenz. Die Funktion $f(z):=\sum_{k=0}^\infty\frac{(Cz)^k}{k!}$ erfüllt die Funktionalgleichung (Cauchy-Produkt der absolut konvergenten Reihen und binomischer Lehrsatz) und es ist $\frac{f(s)-1}s=\sum_{k=1}^\infty\frac{C^ks^{k-1}}{k!}\to C$ für $s\to0$ , da dies eine Potenzreihe in $s$ ist. :3
