# [#stetigkeit] 4 Stetigkeit

## [#stetigkeit-und-folgenkriterium] 4.1 Stetigkeit und Folgenkriterium

[#def-27] 

Definition 27 (Stetigkeit)

Sei $U\subseteq\mathbb{R}$ (oder $\mathbb{C}$ ) und $f:U\to\mathbb{R}$ (oder $\mathbb{C}$ ). Dann heißt $f$ stetig in $x_0\in U$ , wenn $\forall\varepsilon>0\ \exists\delta>0\ \forall x\in U:\ \lvert x-x_0\rvert<\delta\ \Rightarrow\ \lvert f(x)-f(x_0)\rvert<\varepsilon.$ $f$ heißt stetig, wenn $f$ in jedem Punkt von $U$ stetig ist. Gibt es ein $L\ge0$ mit $\lvert f(x)-f(y)\rvert\le L\lvert x-y\rvert$ für alle $x,y\in U$ , so heißt $f$ Lipschitz-stetig; Lipschitz-stetige Funktionen sind stetig (wähle $\delta=\varepsilon/L$ für $L>0$ ).

Lernbeispiel: $f(x)=x^2$ auf $\lbrack -1,1\rbrack$ 

Für $x,y\in[-1,1]$ gilt $\lvert f(x)-f(y)\rvert=\lvert x^2-y^2\rvert=\lvert x-y\rvert\cdot\underbrace{\lvert x+y\rvert}_{\le2}\le2\lvert x-y\rvert.$ Also ist $f$ Lipschitz-stetig mit $L=2$ und damit stetig.

[#satz-3.1] 

Satz 3.1 (Folgenkriterium)

Sei $f:U\to\mathbb{R}$ (oder $\mathbb{C}$ ). Dann ist $f$ genau dann in $x_0\in U$ stetig, wenn für jede Folge $(x_n)_{n\in\mathbb{N}}$ von Punkten in $U$ mit $x_0=\lim_{n\to\infty}x_n$ auch $f(x_0)=\lim_{n\to\infty}f(x_n)$ gilt, d. h.  $f\bigl(\lim_{n\to\infty}x_n\bigr)=\lim_{n\to\infty}f(x_n)$ .

Beweis. „ $\Rightarrow$ “: Sei $f$ stetig in $x_0$ , $x_n\to x_0$ und $\varepsilon>0$ . Wähle $\delta$ wie in der Definition und $N$ mit $\lvert x_n-x_0\rvert<\delta$ für $n\ge N$ . Dann gilt $\lvert f(x_n)-f(x_0)\rvert<\varepsilon$ für $n\ge N$ .

„ $\Leftarrow$ “: Angenommen, $f$ ist nicht stetig in $x_0$ . Dann gibt es $\varepsilon>0$ , sodass es zu jedem $\delta=\frac1n$ ein $x_n\in U$ mit $\lvert x_n-x_0\rvert<\frac1n$ , aber $\lvert f(x_n)-f(x_0)\rvert\ge\varepsilon$ gibt. Dann gilt $x_n\to x_0$ , aber $f(x_n)\not\to f(x_0)$ – Widerspruch. :3

[#satz-3.2] 

Satz 3.2 (Verkettung stetiger Funktionen)

Sei $f:U\to\mathbb{R}$ in $x_0$ stetig und $g:V\to\mathbb{R}$ mit $f(U)\subseteq V$ in $y_0=f(x_0)$ stetig. Dann ist $g\circ f:U\to\mathbb{R},\quad x\mapsto g(f(x))$ in $x_0$ stetig.

Beweis. Sei $(x_n)_{n\in\mathbb{N}}$ eine Folge in $U$ mit $x_0=\lim_{n\to\infty}x_n$ . Dann gilt mit $y_n=f(x_n)\in V$ wegen der Stetigkeit von $f$ in $x_0$ (Satz 3.1) $\lim_{n\to\infty}y_n=y_0=f(x_0) \quad\overset{\text{Stetigkeit von $g$ in $y_0$}}{\Longrightarrow}\quad \lim_{n\to\infty}g(y_n)=g(y_0),$ also $\lim_{n\to\infty}g(f(x_n))=g(f(x_0))$ . Nach Satz 3.1 ist $g\circ f$ stetig in $x_0$ . :3

Lernbeispiel: Polynome sind stetig

Sei $p(x)=a_\ell x^\ell+a_{\ell-1}x^{\ell-1}+\dots+a_1x+a_0$ und $x_0\in\mathbb{R}$ . Dann ist $p(x)-p(x_0)=a_\ell(x^\ell-x_0^\ell)+a_{\ell-1}(x^{\ell-1}-x_0^{\ell-1})+\dots+a_1(x-x_0)$ mit $x^j-x_0^j=(x-x_0)(x^{j-1}+x^{j-2}x_0+\dots+x_0^{j-1})$ . Also $\begin{aligned}
\lvert p(x)-p(x_0)\rvert\le\lvert x-x_0\rvert\cdot\Bigl(&\lvert a_\ell\rvert\cdot\lvert x^{\ell-1}+x^{\ell-2}x_0+\dots+x_0^{\ell-1}\rvert\\
&+\lvert a_{\ell-1}\rvert\cdot\lvert x^{\ell-2}+x^{\ell-3}x_0+\dots+x_0^{\ell-2}\rvert+\dots+\lvert a_1\rvert\Bigr).
\end{aligned}$ Für $\lvert x-x_0\rvert\le1$ ist $\lvert x\rvert=\lvert x-x_0+x_0\rvert\le\lvert x-x_0\rvert+\lvert x_0\rvert\le\lvert x_0\rvert+1$ , also besteht die $j$ -te Klammer aus $j$ Summanden vom Betrag höchstens $(\lvert x_0\rvert+1)^{j-1}$ . Damit gilt $\lvert p(x)-p(x_0)\rvert\le C\,\lvert x-x_0\rvert,\qquad C:=\sum_{j=1}^\ell j\,\lvert a_j\rvert\,(\lvert x_0\rvert+1)^{j-1}.$ Zu $\varepsilon>0$ wähle $\delta=\min\{1,\varepsilon/(C+1)\}$ ; dann folgt aus $\lvert x-x_0\rvert<\delta$ , dass $\lvert p(x)-p(x_0)\rvert<\varepsilon$ . Also ist $p$ stetig in $x_0$ .

## [#gleichmäßige-konvergenz] 4.2 Gleichmäßige Konvergenz

[#def-28] 

Definition 28 (Gleichmäßige Konvergenz)

Eine Folge $(f_n)_{n\in\mathbb{N}}$ von reellen Funktionen auf $U$ konvergiert gleichmäßig gegen eine Funktion $f:U\to\mathbb{R}$ , wenn $\forall\varepsilon>0\ \exists N\ \forall n\ge N\ \forall x\in U:\ \lvert f_n(x)-f(x)\rvert<\varepsilon.$ 

[#satz-3.3] 

Satz 3.3 (Gleichmäßiger Grenzwert stetiger Funktionen)

Sei $(f_n)_{n\in\mathbb{N}}$ eine Folge von Funktionen auf $U$ , die in $x_0\in U$ stetig sind. Wenn $(f_n)_{n\in\mathbb{N}}$ gleichmäßig gegen $f$ konvergiert, dann ist $f$ stetig in $x_0$ .

Beweis. Sei $\varepsilon>0$ . Wähle $N$ mit $\lvert f_N(x)-f(x)\rvert<\frac\varepsilon 3$ für alle $x\in U$ . Da $f_N$ in $x_0$ stetig ist, gibt es $\delta>0$ mit $\lvert f_N(x)-f_N(x_0)\rvert<\frac\varepsilon 3$ für alle $x\in U$ mit $\lvert x-x_0\rvert<\delta$ . Für diese $x$ gilt $\lvert f(x)-f(x_0)\rvert\le\lvert f(x)-f_N(x)\rvert+\lvert f_N(x)-f_N(x_0)\rvert+\lvert f_N(x_0)-f(x_0)\rvert<\frac\varepsilon 3+\frac\varepsilon 3+\frac\varepsilon 3=\varepsilon. \qedhere$  :3

[#satz-3.4] 

Satz 3.4 (Weierstraßscher Majorantentest)

Seien $f_n:U\to\mathbb{R}$ Funktionen und $(a_n)_{n\in\mathbb{N}_0}$ eine Folge mit $\forall x\in U:\ \lvert f_n(x)\rvert\le a_n .$ Konvergiert $\sum_{n=0}^\infty a_n$ , dann konvergiert $\sum_{n=0}^\infty f_n(x)$ gleichmäßig auf $U$ .

Beweis. Aus $\lvert f_n(x)\rvert\le a_n$ und der Konvergenz von $\sum_{n=0}^\infty a_n$ folgt (Majorantenkriterium), dass die Reihe $f(x)=\sum_{n=0}^\infty f_n(x)$ für jedes $x\in U$ absolut konvergiert. Sei $F_n(x)=\sum_{\ell=0}^n f_\ell(x)\qquad\text{(Partialsumme).}$ Dann gilt für alle $x\in U$ $\lvert F_n(x)-f(x)\rvert=\left\lvert \sum_{\ell=n+1}^\infty f_\ell(x)\right\rvert\le\sum_{\ell=n+1}^\infty\lvert f_\ell(x)\rvert\le\sum_{\ell=n+1}^\infty a_\ell .$ Sei $\varepsilon>0$ . Wegen der Konvergenz von $\sum_{\ell=0}^\infty a_\ell$ gibt es ein $N\in\mathbb{N}$ , sodass $\sum_{\ell=n+1}^\infty a_\ell<\varepsilon$ für $n\ge N$ . Also $\forall\varepsilon>0\ \exists N\ \forall n\ge N\ \forall x\in U:\ \lvert F_n(x)-f(x)\rvert<\varepsilon,$ d. h. gleichmäßige Konvergenz. :3

[#bem-11] 

Bemerkung 11

Wenn die Funktionen $f_n:U\to\mathbb{R}$ in Satz 3.4 stetig sind, dann sind auch die Partialsummen $F_n$ stetig, und nach Satz 3.3 ist die Grenzfunktion $f=\sum_{n=0}^\infty f_n$ stetig.

[#bem-12] 

Bemerkung 12 (Stetigkeit von Potenzreihen)

Sei $f(x)=\sum_{n=0}^\infty a_nx^n$ eine PR mit Konvergenzradius $R>0$ . Für jedes $0<r<R$ konvergiert $\sum_{n=0}^\infty\lvert a_n\rvert r^n$ (Satz 2.24). Für $\lvert x\rvert\le r$ gilt $\lvert a_nx^n\rvert\le\lvert a_n\rvert r^n,$ und nach Satz 3.4 konvergiert die Reihe dort gleichmäßig. Also stellt $f(x)=\sum_{n=0}^\infty a_nx^n$ auf $[-r,r]$ ( $r<R$ ) eine stetige Funktion dar. Damit ist $f$ eine stetige Funktion auf $\bigcup_{r<R}[-r,r]=(-R,R).$ (Dasselbe Argument zeigt die Stetigkeit auf der Kreisscheibe $\{z\in\mathbb{C}:\lvert z\rvert<R\}$ .)

## [#nullstellensatz-und-zwischenwertsatz] 4.3 Nullstellensatz und Zwischenwertsatz

[#satz-3.5] 

Satz 3.5 (Nullstellensatz)

Sei $f:[a,b]\to\mathbb{R}$ stetig mit $f(a)\cdot f(b)<0$ . Dann gibt es ein $\xi\in(a,b)$ mit $f(\xi)=0$ .

Beweis. Setze $a_0=a$ , $b_0=b$ , $I_0=[a_0,b_0]$ ; o. B. d. A. sei $f(a)<0$ und $f(b)>0$ (sonst betrachte $-f$ ).

Sei $m_1=\frac{a_0+b_0}2$ . Ist $f(m_1)>0$ , so setze $b_1=m_1$ , $a_1=a_0$ ; ist $f(m_1)<0$ , so setze $a_1=m_1$ , $b_1=b_0$ ; ist $f(m_1)=0$ , so ist $\xi=m_1$ und wir sind fertig. Allgemein: Ist $I_n=[a_n,b_n]$ mit $f(a_n)<0$ , $f(b_n)>0$ konstruiert, so sei $m_{n+1}=\frac{a_n+b_n}2$ und $f(m_{n+1})\begin{cases}>0: & b_{n+1}=m_{n+1},\ a_{n+1}=a_n,\\ <0: & a_{n+1}=m_{n+1},\ b_{n+1}=b_n,\\ =0: & \xi=m_{n+1}\ \checkmark .\end{cases}$ Bricht das Verfahren nicht ab, so ist $I_0\supseteq I_1\supseteq I_2\supseteq\cdots$ mit $\lvert I_n\rvert=2^{-n}(b-a)$ , also eine Intervallschachtelung. Es gibt daher genau ein $\xi\in\bigcap_{n=0}^\infty I_n,$ und $(a_n)_{n\in\mathbb{N}_0}$ und $(b_n)_{n\in\mathbb{N}_0}$ sind konvergente Folgen mit $\xi=\lim_{n\to\infty}a_n=\lim_{n\to\infty}b_n$ . Da $f(a_n)<0$ , $f(b_n)>0$ und $f$ stetig auf $[a,b]$ ist, gilt nach Satz 3.1 $f(\xi)=\underbrace{\lim_{n\to\infty}f(a_n)}_{\le0}=\underbrace{\lim_{n\to\infty}f(b_n)}_{\ge0}\ \Longrightarrow\ f(\xi)=0.$ Wegen $f(a)\ne0\ne f(b)$ ist $\xi\in(a,b)$ . :3

[#satz:zws] 

[#satz-3.6] 

Satz 3.6 (Zwischenwertsatz, ZWS)

Sei $f:[a,b]\to\mathbb{R}$ eine stetige Funktion und $\min\bigl(f(a),f(b)\bigr)\le y\le\max\bigl(f(a),f(b)\bigr).$ Dann gibt es ein $\xi\in[a,b]$ mit $f(\xi)=y$ .

Beweis. Ist $y=f(a)$ oder $y=f(b)$ , so wähle $\xi=a$ bzw.  $\xi=b$ . Sei also $\min<y<\max$ und $g(x)=f(x)-y$ . Dann ist $g$ stetig und $g(a)\cdot g(b)=\bigl(f(a)-y\bigr)\bigl(f(b)-y\bigr)<0\ \overset{\text{Satz 3.5}}{\Longrightarrow}\ \exists\,\xi:\ g(\xi)=0\iff f(\xi)=y.\qedhere$  :3

Lernbeispiel: Existenz der $\ell$ -ten Wurzel

Sei $a>0$ , $\ell\in\mathbb{N}$ und $f(x)=x^\ell-a$ . Dann ist $f(0)=-a<0$ und nach Bernoulli $f(1+a)=(1+a)^\ell-a\ge1+\ell a-a\ge1>0.$ Auf $[0,1+a]$ liefert Satz 3.6: Es gibt $\xi\in[0,1+a]$ mit $f(\xi)=0$ , also $\xi^\ell=a$ .

Eindeutigkeit (unter den $\xi\ge0$ ): Angenommen, es gibt zwei Lösungen $0\le\xi_1<\xi_2$ . Dann wäre $a=\xi_1^\ell<\xi_2^\ell=a$ – Widerspruch.

## [#stetige-funktionen-auf-kompakten-mengen] 4.4 Stetige Funktionen auf kompakten Mengen

[#def-29] 

Definition 29 (Kompakte Menge)

Eine Menge $K\subseteq\mathbb{R}$ (bzw.  $\mathbb{C}$ ) heißt kompakt, wenn $K$ beschränkt und abgeschlossen ist. Dann hat $K$ die Bolzano–Weierstraß-Eigenschaft (BWE): Jede Folge in $K$ besitzt eine konvergente Teilfolge, deren Grenzwert in $K$ liegt.

[#satz-3.7] 

Satz 3.7 (Beschränktheit)

Sei $K$ eine kompakte Menge ( $\subseteq\mathbb{R}$ oder $\subseteq\mathbb{C}$ ) und $f:K\to\mathbb{R}$ (oder $\mathbb{C}$ ) eine stetige Funktion. Dann ist $f$ beschränkt auf $K$ : $\exists M\ \forall x\in K:\ \lvert f(x)\rvert\le M.$ 

Beweis. Angenommen, $f$ wäre nicht beschränkt. Dann gilt $\forall n\ \exists x_n\in K:\ \lvert f(x_n)\rvert\ge n.$ Dann ist $(x_n)_{n\in\mathbb{N}}$ eine Folge von Punkten in $K$ , und nach der BWE gibt es eine konvergente Teilfolge $(x_{n_k})_{k\in\mathbb{N}}$ mit $K\ni\xi=\lim_{k\to\infty}x_{n_k}.$ Nach Satz 3.1 gilt $f(\xi)=\lim_{k\to\infty}f(x_{n_k})$ , also ist $(f(x_{n_k}))_{k\in\mathbb{N}}$ konvergent und damit beschränkt. Andererseits ist $\lvert f(x_{n_k})\rvert\ge n_k\to\infty$ – Widerspruch. :3

Zusammenfassung: Stetige Funktionen auf kompakten Mengen sind beschränkt.

[#satz-3.8] 

Satz 3.8 (Satz vom Minimum und Maximum)

Sei $K\neq\emptyset$ kompakt und $f:K\to\mathbb{R}$ eine stetige Funktion. Dann gibt es $x_{\min},x_{\max}\in K$ , sodass $\forall x\in K:\ f(x_{\min})\le f(x)\le f(x_{\max}).$ 

Beweis. Nach Satz 3.7 ist $f(K)$ eine beschränkte Teilmenge von $\mathbb{R}$ und besitzt damit Infimum und Supremum: $s_*=\inf f(K),\qquad s^*=\sup f(K).$ Nach Definition des Supremums gilt $\forall n\in\mathbb{N}\ \exists x_n\in K:\ s^*\ge f(x_n)>s^*-\frac1n.$ Nach der BWE hat $(x_n)_{n\in\mathbb{N}}$ eine konvergente Teilfolge $(x_{n_k})_{k\in\mathbb{N}}$ mit $\xi=\lim_{k\to\infty}x_{n_k}\in K$ . Nach Satz 3.1 ist $f(\xi)=\lim_{k\to\infty}f(x_{n_k})=s^*,$ also $x_{\max}=\xi$ . Analog (mit $s_*$ ) erhält man $x_{\min}$ . :3

Ist $K$ kompakt und $f$ stetig auf $K$ , so gilt $\forall x_0\in K\ \forall\varepsilon>0\ \exists\delta>0\ \forall x\in K:\ \lvert x-x_0\rvert<\delta\ \Rightarrow\ \lvert f(x)-f(x_0)\rvert<\varepsilon.$ Dabei hängt $\delta=\delta(\varepsilon,x_0)$ von $\varepsilon$ und von $x_0$ ab. Wir wollen die Abhängigkeit von $x_0$ streichen.

[#def-30] 

Definition 30 (Gleichmäßige Stetigkeit)

Eine Funktion $f:U\to\mathbb{R}$ (oder $\mathbb{C}$ ) heißt gleichmäßig stetig, wenn $\forall\varepsilon>0\ \exists\delta>0\ \forall x_1,x_2\in U:\ \lvert x_1-x_2\rvert<\delta\ \Rightarrow\ \lvert f(x_1)-f(x_2)\rvert<\varepsilon.$ 

[#satz-3.9] 

Satz 3.9 (Gleichmäßige Stetigkeit auf Kompakta)

Sei $K$ kompakt und $f$ stetig auf $K$ . Dann ist $f$ gleichmäßig stetig.

Beweis. Angenommen, $f$ wäre stetig, aber nicht gleichmäßig stetig: $\exists\varepsilon>0\ \forall\delta>0\ \exists x_1,x_2\in K:\ \lvert x_1-x_2\rvert<\delta\ \wedge\ \lvert f(x_1)-f(x_2)\rvert\ge\varepsilon.$ Mit $\delta=\frac1n$ erhält man $x_n,y_n\in K$ mit $\lvert x_n-y_n\rvert<\frac1n,\qquad\lvert f(x_n)-f(y_n)\rvert\ge\varepsilon.$ Nach der BWE besitzt $(x_n)_{n\in\mathbb{N}}$ eine konvergente Teilfolge $(x_{n_k})_{k\in\mathbb{N}}$ mit $\xi=\lim_{k\to\infty}x_{n_k}\in K$ . Wegen $\lvert x_{n_k}-y_{n_k}\rvert<\frac1{n_k}$ gilt auch $\xi=\lim_{k\to\infty}y_{n_k}$ . Mit der Stetigkeit von $f$ in $\xi$ folgt $0=\lvert f(\xi)-f(\xi)\rvert=\lim_{k\to\infty}\lvert f(x_{n_k})-f(y_{n_k})\rvert\ge\varepsilon>0$ – Widerspruch. :3

[#bem-13] 

Bemerkung 13

Sei $f:[a,b]\to\mathbb{R}$ stetig und $B:=[f(x_{\min}),f(x_{\max})]$ (Satz 3.8). Wendet man den ZWS auf das Intervall zwischen $x_{\min}$ und $x_{\max}$ an, so sieht man: Jeder Wert in $B$ wird angenommen. Die Abbildung $f:[a,b]\to B$ ist also surjektiv, d. h.  $f([a,b])=B$ .

[#bem-14] 

Bemerkung 14 (Stetige Bilder kompakter Mengen)

Sei $U\subseteq\mathbb{R}$ oder $\mathbb{C}$ , $K\subseteq U$ kompakt und $f:U\to\mathbb{R}$ (oder $\mathbb{C}$ ) stetig. Dann ist $f(K)$ kompakt: Sei $(y_n)_{n\in\mathbb{N}}$ eine Folge in $f(K)$ . Dann gibt es $x_n\in K$ mit $f(x_n)=y_n$ . $(x_n)_{n\in\mathbb{N}}$ ist eine Folge von Punkten in $K$ , besitzt also eine konvergente Teilfolge $(x_{n_k})_{k\in\mathbb{N}}$ mit $\xi=\lim_{k\to\infty}x_{n_k}\in K$ . Damit gilt $y_{n_k}=f(x_{n_k})\longrightarrow f(\xi)\in f(K)$ (BWE für $f(K)$ ).

## [#fundamentalsatz-der-algebra] 4.5 Fundamentalsatz der Algebra

[#satz:fda] 

[#satz-3.10] 

Satz 3.10 (Fundamentalsatz der Algebra)

Sei $n\ge1$ und $P(z)=a_nz^n+a_{n-1}z^{n-1}+\dots+a_1z+a_0$ ein Polynom vom Grad $n$ ( $a_n\ne0$ ) mit komplexen Koeffizienten. Dann gibt es ein $\xi\in\mathbb{C}$ , sodass $P(\xi)=0$ gilt.

[#lem-5] 

Lemma 5

 $\lvert P(z)\rvert$ hat auf $\mathbb{C}$ ein Minimum.

Beweis. Sei $R=\max\Bigl(\Bigl|\frac{a_{n-1}}{a_n}\Bigr|,\Bigl|\frac{a_{n-2}}{a_n}\Bigr|,\dots,\Bigl|\frac{a_0}{a_n}\Bigr|\Bigr)$ . Ist $R=0$ , so ist $P(z)=a_nz^n$ und $\lvert P\rvert$ hat das Minimum $0$ bei $z=0$ . Sei also $R>0$ und $\lvert z\rvert\ge2R+1$ . Dann gilt $\begin{aligned}
\lvert P(z)\rvert&\ge\lvert a_n\rvert\Bigl(\lvert z\rvert^n-\Bigl(\frac{\lvert a_{n-1}\rvert}{\lvert a_n\rvert}\lvert z\rvert^{n-1}+\dots+\frac{\lvert a_1\rvert}{\lvert a_n\rvert}\lvert z\rvert+\frac{\lvert a_0\rvert}{\lvert a_n\rvert}\Bigr)\Bigr)\\
&\ge\lvert a_n\rvert\Bigl(\lvert z\rvert^n-R\bigl(\lvert z\rvert^{n-1}+\dots+\lvert z\rvert+1\bigr)\Bigr)
=\lvert a_n\rvert\Bigl(\lvert z\rvert^n-R\,\frac{\lvert z\rvert^n-1}{\lvert z\rvert-1}\Bigr)\\
&\ge\lvert a_n\rvert\Bigl(\lvert z\rvert^n-R\,\frac{\lvert z\rvert^n-1}{2R}\Bigr)\ \ge\ \frac12\lvert a_n\rvert\cdot\lvert z\rvert^n,
\end{aligned}$ wobei $\lvert z\rvert-1\ge2R$ verwendet wurde. Wähle $R'\ge2R+1$ so groß, dass $\frac12\lvert a_n\rvert\cdot\lvert z\rvert^n>\lvert a_0\rvert=\lvert P(0)\rvert$ für $\lvert z\rvert\ge R'$ . Für $\lvert z\rvert\ge R'$ nimmt $\lvert P\rvert$ also nur Werte $>\lvert P(0)\rvert$ an. Auf der kompakten Kreisscheibe $\lvert z\rvert\le R'$ nimmt die stetige Funktion $\lvert P(z)\rvert$ nach Satz 3.8 ein Minimum an; da $0$ in dieser Scheibe liegt, ist dieses Minimum $\le\lvert P(0)\rvert$ und damit kleiner oder gleich allen Werten $\lvert P(z)\rvert$ für $z\in\mathbb{C}$ . :3

[#lem-6] 

Lemma 6

Sei $z_0$ ein Minimum von $\lvert P(z)\rvert$ . Dann gilt $P(z_0)=0$ .

Beweis. Angenommen, $\lvert P(z_0)\rvert\le\lvert P(z)\rvert$ für alle $z\in\mathbb{C}$ und $P(z_0)\ne0$ . Setze $p(w)=\frac{P(z_0+w)}{P(z_0)}.$ Dann ist $p$ ein Polynom vom Grad $n\ge1$ mit $p(0)=1$ und $\lvert p(w)\rvert\ge1$ für alle $w$ . Es gibt ein $k\ge1$ und ein $b\ne0$ mit $p(w)=1+bw^k+\text{Terme höherer Ordnung}.$ Wir setzen voraus, dass man in $\mathbb{C}$ $k$ -te Wurzeln ziehen kann (das folgt später aus der Eulerschen Formel, siehe die Bemerkung zum Fundamentalsatz in Kapitel 6). Dann gibt es $\alpha\in\mathbb{C}$ mit $\alpha^kb=-1$ , und für $x>0$ gilt $p(\alpha x)=1-x^k+\underbrace{\text{Terme höherer Ordnung}}_{=:R(x)} .$ Da $R(x)/x^k$ ein Polynom in $x$ ohne konstanten Term ist, gibt es ein $\varepsilon\in(0,1]$ mit $\Bigl|\frac{R(x)}{x^k}\Bigr|<\frac12\quad\text{für }0<x<\varepsilon.$ Für diese $x$ gilt (wegen $0<x^k<1$ ) $\lvert p(\alpha x)\rvert\le(1-x^k)+\frac12x^k=1-\frac12x^k<1 .$ $p$ nimmt also Werte mit $\lvert \cdot\rvert<1$ an, d. h.  $\lvert P(z)\rvert$ nimmt Werte $<\lvert P(z_0)\rvert$ an – Widerspruch. :3

Beweis von Satz 3.10. Nach dem ersten Lemma hat $\lvert P\rvert$ ein Minimum in einem Punkt $z_0\in\mathbb{C}$ , nach dem zweiten Lemma ist $P(z_0)=0$ . Setze $\xi=z_0$ . :3
