# [#folgen-grenzwerte-und-vollständigkeit] 2 Folgen, Grenzwerte und Vollständigkeit

## [#konvergenz-umgebungen-und-offene-mengen] 2.1 Konvergenz, Umgebungen und offene Mengen

Eine Folge ist eine Abbildung mit Definitionsmenge $\mathbb{N}$ oder $\mathbb{N}_0$ . Beispiele sind $a_n=\frac{3n+2}{7n+5},\qquad b_n=\sqrt[n]{n},\qquad c_0=1,\quad c_{n+1}=\sqrt{2+c_n}.$ 

[#def-10] 

Definition 10 (Konvergenz)

Eine reelle oder komplexe Folge $(a_n)$ konvergiert gegen $a$ , wenn $\forall\varepsilon>0\ \exists N\in\mathbb{N}\ \forall n\ge N:\ \lvert a_n-a\rvert<\varepsilon.$ Ohne Grenzwert heißt die Folge divergent.

Satz (Eindeutigkeit des Grenzwerts)

Eine konvergente Folge hat genau einen Grenzwert.

Beweis. Angenommen, $a_n\to a$ , $a_n\to b$ und $a\neq b$ . Wähle $\varepsilon=\lvert a-b\rvert/2>0$ . Es gibt $N_1,N_2$ mit $n\ge N_1\implies\lvert a_n-a\rvert<\varepsilon,\qquad n\ge N_2\implies\lvert a_n-b\rvert<\varepsilon.$ Für $n\ge\max(N_1,N_2)$ folgt $\lvert a-b\rvert=\lvert (a-a_n)+(a_n-b)\rvert\le\lvert a-a_n\rvert+\lvert a_n-b\rvert<2\varepsilon=\lvert a-b\rvert.$ Das ist ein Widerspruch. :3

Lernbeispiel: Ein konkreter Schwellenindex

Für $a_n=(3n+2)/(7n+5)$ ist $\left\lvert a_n-\frac 37\right\rvert=\frac{\lvert 21n+14-21n-15\rvert}{7(7n+5)}=\frac1{49n+35}<\frac1{49n}.$ Zu $\varepsilon=1/1000$ genügt $N=21$ , denn $49\cdot21>1000$ . Allgemein genügt jedes $N>1/(49\varepsilon)$ .

[#def-11] 

Definition 11 (Umgebung und offene Menge)

In $X=\mathbb{R}$ oder $\mathbb{C}$ ist $B_\varepsilon(a)=\{x\in X:\lvert x-a\rvert<\varepsilon\}$ die offene Kugel. Eine Umgebung von $a$ enthält eine solche Kugel. Eine Teilmenge $U\subseteq X$ ist offen, wenn sie Umgebung jedes ihrer Punkte ist.

[#bem-5] 

Bemerkung 5 (Eigenschaften von Umgebungen und offenen Mengen)

Jede Umgebung ist nichtleer, endliche Schnitte von Umgebungen sind Umgebungen, und Obermengen von Umgebungen sind Umgebungen. Bei einem Schnitt nimmt man den kleinsten der beteiligten Radien. Diese Eigenschaften bilden den Umgebungsfilter. $\emptyset$ und $X$ sind offen, ebenso endliche Schnitte und beliebige Vereinigungen offener Mengen. Eine Folge konvergiert gegen $a$ , wenn alle bis auf endlich viele Glieder in jeder Umgebung von $a$ liegen. Es genügt, die offenen Mengen zu betrachten, die $a$ enthalten.

In einer offenen Menge bleibt um jeden ihrer Punkte eine ganze Kugel in der Menge.

Umgebungen, Schnitt und Vereinigung. Für $U,V$ Umgebungen von $a$ wähle $r,s>0$ mit $B_r(a)\subseteq U$ und $B_s(a)\subseteq V$ . Dann $a\in B_{\min(r,s)}(a)\subseteq U\cap V.$ Sind $U,V$ offen, wendet man das für jedes $a\in U\cap V$ an. Für $a\in\bigcup_iU_i$ liegt $a$ in mindestens einem $U_i$ . Ist dieses offen, gilt für geeignetes $r>0$ $B_r(a)\subseteq U_i\subseteq\bigcup_iU_i.$ So erhält man die beiden Aussagen über offene Mengen.

Satz (Die fünf Grenzwerte)

- 
 $n^{-s}\to0$ für $s\in\mathbb{Q}$ , $s>0$ .

- 
 $a^{1/n}\to1$ für $a>0$ .

- 
 $n^{1/n}\to1$ .

- 
 $q^n\to0$ für $\lvert q\rvert<1$ .

- 
 $n^kq^n\to0$ für $\lvert q\rvert<1$ , $k\in\mathbb{N}_0$ .

Beweis. 1. Für $s\in\mathbb{Q}$ , $s>0$ und $\varepsilon>0$ gilt $\frac1{n^s}<\varepsilon\iff n^s>\frac1\varepsilon\iff n>\varepsilon^{-1/s}.$ Wähle $N>\varepsilon^{-1/s}$ nach Archimedes.

2. Für $a>1$ setze $a^{1/n}=1+x_n$ , $x_n>0$ . $a=(1+x_n)^n\ge1+nx_n\implies0<x_n\le\frac{a-1}n\longrightarrow0.$ Für $0<a<1$ setze $b=1/a>1$ . Dann $a^{1/n}=1/b^{1/n}\to1$ . Bei $a=1$ ist $a^{1/n}=1$ für jedes $n$ .

3. Wieder $n^{1/n}=1+x_n$ , $x_n\ge0$ . Für $n\ge2$ liest man aus dem binomischen Lehrsatz den quadratischen Term ab: $n=(1+x_n)^n=1+nx_n+\binom n2x_n^2+\dots+x_n^n\ge1+\frac{n(n-1)}2x_n^2.$ Daraus $\frac{n(n-1)}2x_n^2\le n-1$ und $0\le x_n\le\sqrt{2/n}\to0$ .

4. Der Fall $q=0$ ist direkt. Für $0<\lvert q\rvert<1$ schreibe $\lvert q\rvert=1/(1+x)$ mit $x>0$ . Wie üblich ergibt Bernoulli $\lvert q^n\rvert=\frac1{(1+x)^n}\le\frac1{1+nx}<\frac1{nx}\longrightarrow0.$ 

5. Für $q\neq0$ benutze wieder $\lvert q\rvert=1/(1+x)$ . Bei $n\ge k+1$ enthält $(1+x)^n$ den Term $\binom n{k+1}x^{k+1}$ . Für $n\ge2k$ gilt $n-j\ge n/2$ für $0\le j\le k$ . $n^k\lvert q\rvert^n\le\frac{n^k}{\binom n{k+1}x^{k+1}}=\frac{(k+1)!\,n^k}{n(n-1)\cdots(n-k)\,x^{k+1}}\le\frac{(k+1)!\,n^k}{(n/2)^{k+1}x^{k+1}}=\frac{2^{k+1}(k+1)!}{x^{k+1}\,n}\longrightarrow0.$ Für $q=0$ verschwinden alle Glieder mit $n\ge1$ . :3

[#satz-2.1] 

Satz 2.1 (Rechnen mit Grenzwerten)

Aus $a_n\to a$ , $b_n\to b$ folgen $a_n+b_n\to a+b$ , $a_nb_n\to ab$ und, sofern $b_n\neq0$ für alle $n$ und $b\neq0$ , $a_n/b_n\to a/b$ .

Beweis. Sei $\varepsilon>0$ .

Addition. Wähle $N_1,N_2$ zu den Abschätzungen $\lvert a_n-a\rvert<\varepsilon/2\ (n\ge N_1),\qquad\lvert b_n-b\rvert<\varepsilon/2\ (n\ge N_2).$ Ab $N=\max(N_1,N_2)$ gilt $\lvert (a_n+b_n)-(a+b)\rvert\le\lvert a_n-a\rvert+\lvert b_n-b\rvert<\varepsilon.$ 

Multiplikation. Zerlege die Differenz wie folgt: $\begin{aligned}
a_nb_n-ab&=a_nb_n-a_nb+a_nb-ab=a_n(b_n-b)+b(a_n-a),\\
\lvert a_nb_n-ab\rvert&\le\lvert a_n\rvert\lvert b_n-b\rvert+\lvert b\rvert\lvert a_n-a\rvert.
\end{aligned}$ Für die drei Bedingungen wähle jeweils einen Schwellenindex: $\begin{aligned}
N_1&:\ \lvert a_n-a\rvert<1,\ \text{also }\lvert a_n\rvert\le\lvert a\rvert+1,\\
N_2&:\ \lvert b_n-b\rvert<\frac{\varepsilon}{2(\lvert a\rvert+2)},\\
N_3&:\ \lvert a_n-a\rvert<\frac{\varepsilon}{2(\lvert b\rvert+1)}.
\end{aligned}$ Für $n\ge\max(N_1,N_2,N_3)$ folgt $\lvert a_nb_n-ab\rvert\le\frac{\lvert a\rvert+1}{\lvert a\rvert+2}\cdot\frac\varepsilon 2+\frac{\lvert b\rvert}{\lvert b\rvert+1}\cdot\frac\varepsilon 2<\varepsilon.$ Hier sind die schwachen Vergleichsschritte auch für $b=0$ gültig.

Kehrwert und Quotient. Sei $b\neq0$ und $b_n\neq0$ für jedes $n$ . Wähle $N_1$ , sodass $\lvert b_n-b\rvert<\lvert b\rvert/2$ für $n\ge N_1$ . $\lvert b_n\rvert\ge\lvert b\rvert-\lvert b_n-b\rvert>\lvert b\rvert/2.$ Für $n\ge N_1$ folgt $\left\lvert \frac 1{b_n}-\frac 1b\right\rvert=\frac{\lvert b-b_n\rvert}{\lvert b_n\rvert\lvert b\rvert}\le\frac2{\lvert b\rvert^2}\lvert b-b_n\rvert.$ Wähle $N_2$ mit $\lvert b_n-b\rvert<\lvert b\rvert^2\varepsilon/2$ ab $N_2$ . Ab $\max(N_1,N_2)$ ist die rechte Seite kleiner als $\varepsilon$ . Also $1/b_n\to1/b$ und mit der Produktregel $a_n/b_n=a_n\cdot(1/b_n)\to a/b$ . :3

Lernbeispiel: Warum das Maximum der beiden Schwellen gewählt wird

Für $a_n=1/n$ , $b_n=2/n$ und $\varepsilon=0{,}2$ genügen $N_1=11$ und $N_2=21$ für die Toleranz $\varepsilon/2=0{,}1$ . Für $n\ge21$ sind beide Bedingungen erfüllt. Die Abschätzung der Summe gibt $1/n+2/n<0{,}2$ .

## [#beschränktheit-monotonie-und-rekursionen] 2.2 Beschränktheit, Monotonie und Rekursionen

[#def-12] 

Definition 12 (Beschränktheit und Monotonie)

Eine Folge heißt beschränkt, wenn $\lvert a_n\rvert\le M$ für alle $n$ und ein $M\ge0$ . Eine reelle Folge heißt monoton wachsend bzw. fallend bei $a_n\le a_{n+1}$ bzw.  $a_n\ge a_{n+1}$ . Strenge Monotonie erfordert die strikte Ungleichung. In der Notation markieren Pfeile die Richtung und Doppelpfeile den strengen Fall.

Konvergenz impliziert Beschränktheit. Ab einer Schwelle gilt $\lvert a_n-a\rvert<1$ und folglich $\lvert a_n\rvert\le\lvert a\rvert+1$ . Für den Anfang nimmt man das Maximum dieser Schranke und der endlich vielen vorherigen Beträge.

[#satz-2.2] 

Satz 2.2 (Monotone Konvergenz)

Jede monotone beschränkte reelle Folge konvergiert. Im wachsenden Fall ist der Grenzwert das Supremum der Glieder, im fallenden das Infimum.

Beweis. Für die wachsende Folge setze $s=\sup\{a_n:n\text{ ein Folgenindex}\}$ . Zu $\varepsilon>0$ ist $s-\varepsilon$ keine obere Schranke. $\begin{aligned}
\exists N:\ s-\varepsilon&<a_N,\\
n\ge N\implies s-\varepsilon&<a_N\le a_n\le s,\\
\implies 0&\le s-a_n<\varepsilon.
\end{aligned}$ Also $a_n\to s$ . Im fallenden Fall sei $i=\inf\{a_n:n\text{ ein Folgenindex}\}$ . Für ein $N$ gilt $a_N<i+\varepsilon$ . Daher $i\le a_n\le a_N<i+\varepsilon$ ab $N$ und $a_n\to i$ . :3

Rekursion.  $a_0=1,\qquad a_{n+1}=\frac{a_n+1}{a_n+2}=1-\frac1{a_n+2},\qquad(a_n)=1,\frac23,\frac58,\frac{13}{21},\dots.$ Positivität. $a_0=1>0,\qquad a_n>0\implies a_n+1>0,\ a_n+2>0\implies a_{n+1}>0.$ Monotonie. Es gilt $a_1=2/3<a_0$ . Aus $a_n\le a_{n-1}$ und Positivität folgt $a_n+2\le a_{n-1}+2\implies\frac1{a_n+2}\ge\frac1{a_{n-1}+2}\implies a_{n+1}\le a_n.$ Grenzwert. Die Folge fällt und ist nach unten durch $0$ beschränkt. Nach Satz 2.2 gibt es $a=\lim a_n\ge0$ . $a=\frac{a+1}{a+2}\implies a^2+2a=a+1\implies a^2+a-1=0.$ Die Lösungen der Gleichung sind $(-1\pm\sqrt5)/2$ . Wegen $a\ge0$ ist $a=(\sqrt5-1)/2$ .

## [#wallis-produkt-und-asymptotische-gleichheit] 2.3 Wallis-Produkt und asymptotische Gleichheit

 $p_n=\frac{2\cdot4\cdots2n}{1\cdot3\cdots(2n-1)},\qquad\frac{p_{n+1}}{p_n}=\frac{2n+2}{2n+1}\quad(n\ge1).$ Man vergleicht die Quadrate der Quotienten. $\begin{aligned}
\frac{(p_n/\sqrt n)^2}{(p_{n+1}/\sqrt{n+1})^2}&=\Bigl(\frac{2n+1}{2n+2}\Bigr)^2\frac{n+1}n=\frac{4n^2+4n+1}{4n^2+4n}>1,\\
\frac{(p_{n+1}/\sqrt{n+2})^2}{(p_n/\sqrt{n+1})^2}&=\Bigl(\frac{2n+2}{2n+1}\Bigr)^2\frac{n+1}{n+2}=\frac{4(n+1)^3}{(2n+1)^2(n+2)}>1.
\end{aligned}$ Im zweiten Quotienten ist die Differenz zwischen Zähler und Nenner $4(n+1)^3-(2n+1)^2(n+2)=3n+2>0$ . Also fällt $p_n/\sqrt n$ und wächst $p_n/\sqrt{n+1}$ . Zusammen: $\sqrt2=\frac{p_1}{\sqrt2}\le\frac{p_n}{\sqrt{n+1}}<\frac{p_n}{\sqrt n}\le p_1=2.$ Beide Folgen konvergieren nach Satz 2.2. Aus $\frac{p_n}{\sqrt{n+1}}=\frac{p_n}{\sqrt n}\sqrt{\frac n{n+1}},\qquad\sqrt{\frac n{n+1}}\longrightarrow1$ ergibt sich der gemeinsame Grenzwert $p>0$ . $\prod_{j=1}^n\frac{(2j)^2}{(2j-1)(2j+1)}=\frac{p_n^2}{2n+1}=\frac{p_n^2}n\cdot\frac n{2n+1}\longrightarrow\frac{p^2}2.$ 

[#def-13] 

Definition 13 (Asymptotische Gleichheit)

 $u_n\sim v_n$ bedeutet $u_n/v_n\to1$ , wobei der Nenner ab einem Index von null verschieden ist.

 $\binom{2n}n=\frac{(2n)!}{(n!)^2}=\frac{(2\cdot4\cdots2n)(1\cdot3\cdots(2n-1))}{(n!)^2}=\frac{4^n}{p_n}\sim\frac{4^n}{p\sqrt n}.$ Man vergleicht außerdem $\binom{2n}n<\sum_{\ell=0}^{2n}\binom{2n}\ell=4^n$ bei $n\ge1$ . $\binom{1/2}n=\frac{\tfrac12(-\tfrac12)(-\tfrac32)\cdots(\tfrac12-(n-1))}{n!}=(-1)^{n-1}\frac{1\cdot\prod_{j=1}^{n-1}(2j-1)}{2^nn!}=\frac{(-1)^{n-1}}{p_n(2n-1)}\quad(n\ge2).$ Für $n=1$ gilt die letzte Formel direkt. Schließlich $\frac{2p\,n^{3/2}}{p_n(2n-1)}=\frac{p\sqrt n}{p_n}\cdot\frac{2n}{2n-1}\longrightarrow1.$ Also $\left\lvert \binom{1/2}n\right\rvert\sim\bigl(2p\,n^{3/2}\bigr)^{-1}.$ 

## [#babylonisches-wurzelziehen] 2.4 Babylonisches Wurzelziehen

 $a_0=1,\quad a_{n+1}=\frac12\Bigl(a_n+\frac2{a_n}\Bigr),\quad a_1=\frac32,\quad a_2=\frac{17}{12},\quad a_1-a_2=\frac1{12}.$ Induktiv sind alle $a_n>0$ . Durch Ausmultiplizieren $a_{n+1}^2-2=\frac14\Bigl(a_n^2+4+\frac4{a_n^2}-8\Bigr)=\frac14\Bigl(a_n-\frac2{a_n}\Bigr)^2\ge0.$ Daraus $a_n\ge\sqrt2$ für $n\ge1$ . $a_{n+1}-a_n=\frac12\Bigl(\frac2{a_n}-a_n\Bigr)=\frac{2-a_n^2}{2a_n}\le0\qquad(n\ge1).$ Die Folge konvergiert nach Satz 2.2. Der Grenzwert $a\ge\sqrt2$ erfüllt $a=(a+2/a)/2$ , also $a^2=2$ und $a=\sqrt2$ .

Fehlerfolge. Bei $f_n=a_n^2-2$ gilt $f_1=\Bigl(\frac32\Bigr)^2-2=\frac14,\qquad f_2=\Bigl(\frac{17}{12}\Bigr)^2-2=\frac1{144}.$ Für $n\ge1$ liefert die vorherige Quadratrechnung $f_{n+1}=\frac{(a_n^2-2)^2}{4a_n^2}=\frac{f_n^2}{4a_n^2}\le\frac{f_n^2}8.$ Starte mit $f_1=2^{-2}$ und $g_1=2$ . $\begin{aligned}
f_n\le2^{-g_n}&\implies f_{n+1}\le2^{-(2g_n+3)},\\
g_{n+1}&=2g_n+3,\quad g_2=7,\\
g_{n+1}+3&=2(g_n+3),\quad g_n+3=5\cdot2^{n-1}.
\end{aligned}$ Damit $0\le a_n-\sqrt2=\frac{f_n}{a_n+\sqrt2}\le\frac{2^{-g_n}}{2\sqrt2}=\frac4{\sqrt2}\,2^{-5\cdot2^{n-1}}.$ 

Lernbeispiel: Wie schnell der Fehler fällt

Mit $a_2=17/12$ ist $a_3=\frac12(17/12+24/17)=577/408$ . Daher $f_3=(577^2-2\cdot408^2)/408^2=1/166464$ . Die Quadratrechnung erklärt, warum aus $f_2\approx0{,}00694$ schon $f_3\approx0{,}00000601$ wird.

## [#einzwicksatz-und-häufungspunkte] 2.5 Einzwicksatz und Häufungspunkte

[#satz-2.3] 

Satz 2.3 (Einzwicksatz)

Sind $a_n\le b_n\le c_n$ und $a_n,c_n\to a$ , dann $b_n\to a$ .

Beweis. Zu $\varepsilon>0$ wähle $N_1,N_2$ mit $a-\varepsilon<a_n<a+\varepsilon\ (n\ge N_1),\qquad a-\varepsilon<c_n<a+\varepsilon\ (n\ge N_2).$ Für $n\ge\max(N_1,N_2)$ ergibt sich $a-\varepsilon<a_n\le b_n\le c_n<a+\varepsilon\implies\lvert b_n-a\rvert<\varepsilon.$  :3

[#def-14] 

Definition 14 (Häufungspunkt)

Ein Häufungspunkt $a$ einer Folge in $\mathbb{R}$ oder $\mathbb{C}$ erfüllt $\forall\varepsilon>0\ \forall N\ \exists n\ge N:\ \lvert a_n-a\rvert<\varepsilon.$ Jede $\varepsilon$ -Umgebung enthält also Folgenglieder zu unendlich vielen Indizes. Wiederholte gleiche Werte zählen bei jedem Auftreten.

[#satz-2.4] 

Satz 2.4 (Bolzano–Weierstraß in $\mathbb{R}$ )

Jede beschränkte reelle Folge besitzt einen Häufungspunkt.

Beweis. Wähle $M>0$ mit $\lvert a_n\rvert\le M$ . Setze $I_0=[-M,M]=[b_0,c_0]$ . Ist $I_k=[b_k,c_k]$ schon gewählt und enthält Glieder zu unendlich vielen Indizes, setze $m_k=(b_k+c_k)/2$ . Die beiden Hälften $[b_k,m_k]$ und $[m_k,c_k]$ überdecken $I_k$ . Mindestens eine enthält Glieder zu unendlich vielen Indizes. Wähle diese als $I_{k+1}$ . $I_0\supseteq I_1\supseteq\cdots,\qquad\lvert I_k\rvert=2M\,2^{-k}\longrightarrow0,\qquad\bigcap_kI_k=\{a\}\ \text{ nach (V)}.$ Für $\varepsilon>0$ wähle $k$ mit $\lvert I_k\rvert<\varepsilon$ . Weil $a\in I_k$ , gilt für jedes $x\in I_k$ $\lvert x-a\rvert\le\lvert I_k\rvert<\varepsilon,\qquad I_k\subseteq(a-\varepsilon,a+\varepsilon).$ Die Umgebung enthält daher Glieder zu unendlich vielen Indizes. :3

Satz (Genau ein Häufungspunkt einer beschränkten Folge)

Eine beschränkte Folge konvergiert genau dann gegen $a$ , wenn $a$ ihr einziger Häufungspunkt ist.

Beweis. Konvergiert $a_n\to a$ , liegen in $B_\varepsilon(a)$ alle Glieder ab einem Index. Also ist $a$ ein Häufungspunkt. Für $b\neq a$ nimm $r=\lvert a-b\rvert/3$ . Wegen $B_r(a)\cap B_r(b)=\emptyset$ enthält $B_r(b)$ nur endlich viele Folgenglieder.

Umgekehrt sei $a$ der einzige Häufungspunkt und $\varepsilon>0$ . $A=\{n\in\mathbb{N}:\lvert a_n-a\rvert<\varepsilon\},\qquad\mathbb{N}\setminus A=\{n\in\mathbb{N}:\lvert a_n-a\rvert\ge\varepsilon\}.$ Wäre $\mathbb{N}\setminus A$ unendlich, zähle seine Indizes als $n_1<n_2<\cdots$ auf. Die beschränkte Folge $b_k=a_{n_k}$ hat nach Satz 2.4 einen Häufungspunkt $b$ . Dieser ist auch Häufungspunkt der Ausgangsfolge. Aus $\lvert b_k-a\rvert\ge\varepsilon$ folgt $b\neq a$ , Widerspruch. Somit ist $\mathbb{N}\setminus A$ endlich und $a_n\to a$ . :3

Das Beispiel $a_n=n^{(-1)^n}$ beginnt mit $1,\ 2,\ \frac13,\ 4,\ \frac15,\ 6,\ \dots,\qquad a_{2k}=2k,\quad a_{2k-1}=\frac1{2k-1}.$ Der einzige reelle Häufungspunkt ist $0$ , während die geraden Glieder unbeschränkt wachsen. Die Folge divergiert.

Lernbeispiel: Wert und Index unterscheiden

In $1,0,1,0,\dots$ kommt dieselbe Zahl $1$ zu unendlich vielen verschiedenen Indizes vor. Für jedes $\varepsilon>0$ liegen all diese Glieder in $B_\varepsilon(1)$ . Also ist $1$ ein Häufungspunkt. Dasselbe Argument gilt für $0$ .

## [#limes-superior-und-limes-inferior] 2.6 Limes superior und Limes inferior

Für eine beschränkte reelle Folge ist die Menge $H$ ihrer Häufungspunkte nach Satz 2.4 nichtleer. Aus $\lvert a_n\rvert\le M$ folgt $H\subseteq[-M,M]$ , also existieren $\sup H$ und $\inf H$ .

[#satz-2.5] 

Satz 2.5 (Äußerste Häufungspunkte)

Für eine beschränkte reelle Folge gibt es einen größten und einen kleinsten Häufungspunkt, $b^*=\limsup_{n\to\infty}a_n=\max H,\qquad b_*=\liminf_{n\to\infty}a_n=\min H.$ Man nennt sie auch obere und untere Häufungsgrenze. Für jedes $\varepsilon>0$ gilt

Bedingung an $a_n$ 
Anzahl passender Indizes

 $a_n>b^*+\varepsilon$ 
höchstens endlich viele

 $a_n>b^*-\varepsilon$ 
unendlich viele

 $a_n<b_*-\varepsilon$ 
höchstens endlich viele

 $a_n<b_*+\varepsilon$ 
unendlich viele

Beweis. Sei $\lvert a_n\rvert\le M$ . Wähle $b_0<-M$ , $c_0=M$ und $I_0=[b_0,c_0]$ . Die Konstruktionsbedingungen lauten $a_n>b_k\text{ für unendlich viele }n,\qquad a_n>c_k\text{ für höchstens endlich viele }n.$ Für $m_k=(b_k+c_k)/2$ wähle $I_{k+1}=\begin{cases}[m_k,c_k],&a_n>m_k\text{ für unendlich viele }n,\\ [b_k,m_k],&a_n>m_k\text{ für höchstens endlich viele }n.\end{cases}$ Beide Bedingungen bleiben erhalten. Die Längen halbieren sich. Sei $\{b^*\}=\bigcap_kI_k$ nach (V). Wähle $\lvert I_k\rvert<\varepsilon$ . Dann $b^*-\varepsilon<b_k\le b^*\le c_k<b^*+\varepsilon.$ Folglich $\{n:a_n>b^*+\varepsilon\}\subseteq\{n:a_n>c_k\},\qquad\{n:a_n>b_k\}\subseteq\{n:a_n>b^*-\varepsilon\}.$ Die erste Menge ist endlich, die letzte unendlich. Benutze nun die beiden Aussagen mit $\varepsilon/2$ . Nach Abzug der endlich vielen Indizes mit $a_n>b^*+\varepsilon/2$ bleiben unendlich viele mit $b^*-\varepsilon<a_n<b^*+\varepsilon$ . Somit ist $b^*$ ein Häufungspunkt. Für $b>b^*$ kann eine kleine Umgebung ganz oberhalb $b^*+\delta$ für ein $\delta>0$ gewählt werden. Dort liegen nur endlich viele Glieder. Also ist $b^*=\max H$ . Auf $(-a_n)$ angewandt liefert dieselbe Rechnung $b_*=-\limsup(-a_n)=\min H$ und die unteren Schwellen. :3

[#bem-6] 

Bemerkung 6

Eine beschränkte reelle Folge konvergiert genau dann, wenn $b_*=b^*$ . In diesem Fall ist der gemeinsame Wert der Grenzwert, denn $H$ hat genau ein Element.

Lernbeispiel: Die vier Schwellen an einer Folge

Für $a_n=4+(-1)^n$ gibt es nur die Werte $3$ und $5$ , jeden unendlich oft. Somit $b^*=5$ , $b_*=3$ . Bei $\varepsilon=1/2$ betrachten die oberen Aussagen $5{,}5$ und $4{,}5$ , die unteren Aussagen $2{,}5$ und $3{,}5$ . Kein Glied ist größer als $5{,}5$ oder kleiner als $2{,}5$ . Gerade Indizes geben $a_n>4{,}5$ , ungerade $a_n<3{,}5$ .

## [#kompaktheit-und-teilfolgen] 2.7 Kompaktheit und Teilfolgen

[#satz-2.6] 

Satz 2.6 (Bolzano–Weierstraß in $\mathbb{C}$ )

Jede beschränkte komplexe Folge besitzt einen Häufungspunkt.

Beweis. Setze $a_n=x_n+iy_n$ . Aus $\lvert a_n\rvert\le M$ folgt $\lvert x_n\rvert,\lvert y_n\rvert\le\lvert a_n\rvert\le M,\qquad(x_n,y_n)\in[-M,M]\times[-M,M].$ Teile das Quadrat in vier abgeschlossene Teilquadrate. Mindestens eines enthält Punkte zu unendlich vielen Indizes. Setze in diesem Quadrat fort und bezeichne die gewählten Quadrate mit $I_k\times J_k$ . Für die beiden Koordinaten gilt $I_{k+1}\subseteq I_k,\qquad J_{k+1}\subseteq J_k,\qquad\lvert I_k\rvert=\lvert J_k\rvert=2M\,2^{-k}.$ Nach (V) gilt $\bigcap_kI_k=\{x\},\qquad\bigcap_kJ_k=\{y\},\qquad z=x+iy\text{ liegt in jedem Quadrat.}$ Zu $\varepsilon>0$ wähle $k$ mit $\mathop{\mathrm{diam}}(I_k\times J_k)=2M\sqrt2\,2^{-k}<\varepsilon$ . Daraus folgt $\{u+iv:u\in I_k,\ v\in J_k\}\subseteq B_\varepsilon(z).$ Das gewählte Quadrat enthält unendlich viele Glieder nach Indizes gezählt, also auch die Kugel. Somit ist $z$ ein Häufungspunkt. :3

Die Schachtelung der Quadrate liefert zugleich zwei Schachtelungen von Intervallen.

[#def-15] 

Definition 15 (Abgeschlossene Menge)

Sei $X=\mathbb{R}$ oder $X=\mathbb{C}$ . Eine Menge $A\subseteq X$ heißt abgeschlossen, wenn zu jeder konvergenten Folge aus $A$ auch der Grenzwert in $A$ liegt.

[#satz-2.7] 

Satz 2.7 (Abgeschlossenheit und Komplement)

 $A$ ist genau dann abgeschlossen, wenn $X\setminus A$ offen ist.

Beweis. Abgeschlossenheit $\Rightarrow$ offenes Komplement. Sei $A$ abgeschlossen. Angenommen, $X\setminus A$ sei nicht offen. Dann existiert $x\in X\setminus A$ mit $\forall\varepsilon>0:\ B_\varepsilon(x)\cap A\neq\emptyset.$ Setze $\varepsilon=1/n$ und wähle $a_n\in B_{1/n}(x)\cap A$ . $\lvert a_n-x\rvert<\frac1n\implies a_n\to x.$ Aus Abgeschlossenheit müsste $x\in A$ folgen, im Widerspruch zur Wahl von $x$ .

Offenes Komplement $\Rightarrow$ Abgeschlossenheit. Sei $X\setminus A$ offen. Angenommen, $A$ sei nicht abgeschlossen. Dann gibt es $a_n\in A$ mit $a_n\to x$ und $x\in X\setminus A$ . Für ein $\varepsilon>0$ gilt wegen Offenheit $B_\varepsilon(x)\subseteq X\setminus A$ . Also $\forall y\in A:\ \lvert x-y\rvert\ge\varepsilon\implies\forall n:\ \lvert x-a_n\rvert\ge\varepsilon.$ Das widerspricht $a_n\to x$ . :3

Die erste Beweisrichtung. Wenn jede Kugel um $x$ die Menge $A$ trifft, wählt man $a_n$ in der Kugel mit Radius $1/n$ .

Für $a<b$ ist $(a,b)$ offen in $\mathbb{R}$ . In $\mathbb{C}$ enthält jede Kugel um einen Punkt des Intervalls auch Punkte außerhalb der reellen Achse. $[a,b]$ ist in beiden Räumen abgeschlossen. Es gibt Mengen, die weder offen noch abgeschlossen sind, in $\mathbb{R}$ etwa $[a,b)$ .

Eine Kreisscheibe in $\mathbb{C}$ um einen inneren Intervallpunkt reicht über die reelle Achse hinaus.

[#def-16] 

Definition 16 (Kompaktheit)

Eine Teilmenge $K$ von $\mathbb{R}$ oder $\mathbb{C}$ heißt kompakt, wenn sie abgeschlossen und beschränkt ist. Ein Beispiel ist die abgeschlossene Einheitskreisscheibe $\{z\in\mathbb{C}:\lvert z\rvert\le1\}$ .

[#satz-2.8] 

Satz 2.8 (Bolzano–Weierstraß-Eigenschaft kompakter Mengen)

 $K$ ist genau dann kompakt, wenn jede Folge aus $K$ einen Häufungspunkt in $K$ hat.

Beweis. Sei $K$ kompakt und $a_n\in K$ . Wegen Beschränktheit hat die Folge nach Satz 2.4 bzw. 2.6 einen Häufungspunkt $a$ . Wähle sukzessive aus immer kleineren Kugeln: $\begin{aligned}
n_1&:\ \lvert a_{n_1}-a\rvert<1,\\
n_2>n_1&:\ \lvert a_{n_2}-a\rvert<1/2,\\
n_k>n_{k-1}&:\ \lvert a_{n_k}-a\rvert<1/k.
\end{aligned}$ Bei jedem Schritt gibt es unendlich viele geeignete Indizes. Aus $1/k\to0$ folgt $a_{n_k}\to a$ . Da $K$ abgeschlossen ist, gilt $a\in K$ .

Umgekehrt habe jede Folge aus $K$ einen Häufungspunkt in $K$ . Zu $a_n\in K$ mit $a_n\to a$ ist $a$ ihr einziger Häufungspunkt. Also $a\in K$ , womit $K$ abgeschlossen ist. Wäre $K$ unbeschränkt, könnte man zu jedem $n\ge1$ ein $a_n\in K$ mit $\lvert a_n\rvert\ge n$ wählen. Für jede Kugel $B_r(z)$ gilt jedoch $a_n\in B_r(z)\implies n\le\lvert a_n\rvert\le\lvert a_n-z\rvert+\lvert z\rvert<r+\lvert z\rvert.$ Daher lägen in jeder solchen Kugel nur endlich viele Folgenglieder. Das widerspricht der Häufungspunkteigenschaft. Also ist $K$ beschränkt. :3

[#def-17] 

Definition 17 (Teilfolge)

Für streng wachsende natürliche Indizes $n_1<n_2<\cdots$ heißt $(a_{n_k})$ eine Teilfolge von $(a_n)$ . Mit $n_k=k$ erhält man die Ausgangsfolge selbst.

[#satz-2.9] 

Satz 2.9 (Häufungspunkte als Teilfolgengrenzwerte)

 $a$ ist genau dann Häufungspunkt von $(a_n)$ , wenn eine Teilfolge gegen $a$ konvergiert.

Beweis. Sei $a_{n_k}\to a$ . Zu $\varepsilon>0$ gibt es $K$ mit $k\ge K\implies\lvert a_{n_k}-a\rvert<\varepsilon.$ Die Indizes $n_K,n_{K+1},\dots$ sind paarweise verschieden. Damit enthält $B_\varepsilon(a)$ Glieder der Ausgangsfolge zu unendlich vielen Indizes.

Sei umgekehrt $a$ ein Häufungspunkt. Wähle $n_1$ mit $\lvert a_{n_1}-a\rvert<1$ . Sind $n_1<\dots<n_{k-1}$ schon gewählt, so gibt es unendlich viele Indizes $j$ mit $\lvert a_j-a\rvert<1/k$ . Wähle einen davon als $n_k>n_{k-1}$ . Dann gilt $0\le\lvert a_{n_k}-a\rvert<1/k\longrightarrow0.$ Also $a_{n_k}\to a$ . :3

Zwei Häufungspunkte lassen sich durch zwei Teilfolgen derselben Folge erreichen.

Satz 2.6 $'$ 

Jede beschränkte komplexe Folge besitzt eine konvergente Teilfolge.

Satz 2.8 $'$ 

 $K\subseteq\mathbb{R}$ oder $K\subseteq\mathbb{C}$ ist genau dann kompakt, wenn jede Folge aus $K$ eine Teilfolge mit Grenzwert in $K$ besitzt.

Lernbeispiel: Eine Teilfolge und ihre Indizes

Für $a_n=4+(-1)^n$ kann man $n_k=2k$ und $m_k=2k-1$ wählen. Dann $a_{n_k}=5\to5$ und $a_{m_k}=3\to3$ . Beide Teilfolgen werden mit $k=1,2,\dots$ nummeriert. Die ursprünglichen Indizes sind jeweils $2k$ bzw.  $2k-1$ .

## [#eulersche-zahl-und-cauchy-kriterium] 2.8 Euler’sche Zahl und Cauchy-Kriterium

Für $n\ge1$ sei $a_n=(1+1/n)^n$ . Man zeigt zuerst die Schranke und anschließend das Wachstum der Folge.

Beschränktheit.  $a_n=\sum_{k=0}^n\binom nk\frac1{n^k}\le\sum_{k=0}^n\frac1{k!}=2+\sum_{k=2}^n\frac1{k!}\le2+\sum_{k=2}^n2^{-(k-1)}=3-2^{-(n-1)}\le3.$ Im ersten Schritt ist $\binom nk=n(n-1)\cdots(n-k+1)/k!\le n^k/k!$ . Für $k\ge2$ sind die $k-1$ Faktoren von $2$ bis $k$ je mindestens $2$ , also $k!\ge2^{k-1}$ . Bei $n=1$ ist die Summe ab $2$ leer.

Monotonie. Der Nenner wird auf die Potenz $n+1$ gebracht: $\begin{aligned}
\frac{a_{n+1}}{a_n}&=\frac{(1+1/(n+1))^{n+1}}{(1+1/n)^n}=\Bigl(\frac{1+1/(n+1)}{1+1/n}\Bigr)^{n+1}\Bigl(1+\frac1n\Bigr)\\
&=\Bigl(\frac{n(n+2)}{(n+1)^2}\Bigr)^{n+1}\frac{n+1}n=\Bigl(1-\frac1{(n+1)^2}\Bigr)^{n+1}\frac{n+1}n\\
&\ge\Bigl(1-\frac{n+1}{(n+1)^2}\Bigr)\frac{n+1}n=1.
\end{aligned}$ Die Ungleichung ist Bernoulli. Weil $a_n>0$ gilt $a_{n+1}\ge a_n$ . Nach Satz 2.2 existiert der Grenzwert $e=\lim_{n\to\infty}\Bigl(1+\frac1n\Bigr)^n.$ 

[#def-18] 

Definition 18 (Cauchy-Folge)

Eine reelle oder komplexe Folge heißt Cauchy-Folge, wenn $\forall\varepsilon>0\ \exists N\ \forall m,n\ge N:\ \lvert a_m-a_n\rvert<\varepsilon.$ Dasselbe $N$ gilt für beide Indizes. Mit dem kleineren Index $n$ und ihrem Abstand $k$ lässt sich die Bedingung äquivalent schreiben als $\forall\varepsilon>0\ \exists N\ \forall n\ge N\ \forall k\in\mathbb{N}_0:\ \lvert a_{n+k}-a_n\rvert<\varepsilon.$ 

[#satz-2.10] 

Satz 2.10 (Cauchy-Kriterium)

Eine reelle oder komplexe Folge konvergiert genau dann, wenn sie eine Cauchy-Folge ist.

Beweis. Konvergenz $\Rightarrow$ Cauchy-Eigenschaft. Für $a_n\to a$ gibt es $N$ mit $\lvert a_j-a\rvert<\varepsilon/2$ für alle $j\ge N$ . Für $m,n\ge N$ folgt $\lvert a_m-a_n\rvert=\lvert (a_m-a)-(a_n-a)\rvert\le\lvert a_m-a\rvert+\lvert a_n-a\rvert<\varepsilon.$ 

Cauchy-Eigenschaft $\Rightarrow$ Beschränktheit. Wähle $N$ für $\varepsilon=1$ und setze $m=N$ . Dann $\lvert a_n-a_N\rvert<1,\qquad\lvert a_n\rvert\le\lvert a_n-a_N\rvert+\lvert a_N\rvert<1+\lvert a_N\rvert\quad(n\ge N).$ Das Maximum der endlich vielen vorherigen Beträge und $1+\lvert a_N\rvert$ beschränkt die Folge.

Konvergenz aus dem Teilfolgengrenzwert. Nach Satz 2.6 $'$ gibt es $a_{n_k}\to a$ . Zu $\varepsilon>0$ wähle $N$ für die Cauchy-Abschätzung $\lvert a_m-a_n\rvert<\varepsilon/2$ bei $m,n\ge N$ . Wähle $K$ mit $\lvert a_{n_k}-a\rvert<\varepsilon/2$ bei $k\ge K$ . Fixiere $k\ge K$ mit $n_k\ge N$ . Für jedes $n\ge N$ gilt $\lvert a_n-a\rvert=\lvert a_n-a_{n_k}+a_{n_k}-a\rvert\le\lvert a_n-a_{n_k}\rvert+\lvert a_{n_k}-a\rvert<\varepsilon.$ Also $a_n\to a$ . :3

Rekursion.  $a_0=0,\qquad a_{n+1}=\frac1{1+a_n}.$ Es gilt $a_1=1\in[1/2,1]$ . Im Induktionsschritt: $\frac12\le a_n\le1\implies\frac32\le1+a_n\le2\implies\frac12\le\frac1{1+a_n}\le\frac23\le1.$ Sei $m=n+k$ , $k\ge0$ . Für $n\ge2$ rechnet man $\lvert a_{n+k}-a_n\rvert=\left\lvert \frac 1{1+a_{n+k-1}}-\frac 1{1+a_{n-1}}\right\rvert=\frac{\lvert a_{n+k-1}-a_{n-1}\rvert}{(1+a_{n+k-1})(1+a_{n-1})}\le\frac49\lvert a_{n+k-1}-a_{n-1}\rvert.$ Jeder Nennerfaktor ist mindestens $3/2$ . Nach $n-1$ Anwendungen derselben Abschätzung gilt $\lvert a_{n+k}-a_n\rvert\le(4/9)^{n-1}\lvert a_{k+1}-a_1\rvert\le\frac12(4/9)^{n-1}.$ Die letzte Schranke gilt auch für $n=1$ . Wähle zu $\varepsilon>0$ ein $N$ , sodass $\frac12(4/9)^{n-1}<\varepsilon$ für alle $n\ge N$ . Dieses $N$ gilt für alle $k\ge0$ . Damit ist $(a_n)$ eine Cauchy-Folge. Aus $a=\lim a_n\in[1/2,1]$ und der Grenzwertregel für den Kehrwert folgt $a=\lim_{n\to\infty}a_{n+1}=\frac1{1+a}\implies a^2+a-1=0\implies a=\frac{\sqrt5-1}2.$ 

Lernbeispiel: Die Cauchy-Schranke einsetzen

Für $n=6$ ist $\frac12(4/9)^5=512/59049<0{,}01$ . Also beträgt der Abstand von $a_6$ zu jedem $a_{6+k}$ weniger als $0{,}01$ . Dieselbe obere Schranke reicht auch für jedes Paar $m,n\ge6$ .

## [#äquivalente-formen-der-vollständigkeit] 2.9 Äquivalente Formen der Vollständigkeit

Vollständigkeit in $\mathbb{R}$ . Die Aussagen zu $\sup$ , $\inf$ , $\limsup$ und $\liminf$ betreffen passend beschränkte Mengen und Folgen.

Für eine beschränkte Folge definieren $\inf_N\sup_{n\ge N}a_n$ und $\sup_N\inf_{n\ge N}a_n$ die beiden Häufungsgrenzen aus Satz 2.5. Beim oberen Wert $s$ liegt etwa ab einer Schwelle jedes Glied unterhalb $s+\varepsilon$ , denn ein Restsupremum liegt darunter. Außerdem liegt in jedem Rest ein Glied oberhalb $s-\varepsilon$ , da jedes Restsupremum mindestens $s$ ist. Damit gewinnt man aus der Supremumseigenschaft einen Häufungspunkt. Aus Bolzano–Weierstraß folgt das Cauchy-Kriterium wie in Satz 2.10.

Aus dem Cauchy-Kriterium zurück zu (V). Sei $I_0\supseteq I_1\supseteq\cdots$ mit $I_n=[a_n,b_n]$ eine Intervallschachtelung. Zu $\varepsilon>0$ wähle $N$ mit $b_N-a_N<\varepsilon$ . Für $m,n\ge N$ liegen alle vier Endpunkte in $I_N$ , daher $\lvert a_m-a_n\rvert\le b_N-a_N<\varepsilon,\qquad\lvert b_m-b_n\rvert\le b_N-a_N<\varepsilon.$ Nach dem Cauchy-Kriterium existieren $a=\lim a_n$ und $b=\lim b_n$ . Bei festem $n$ gilt $a_n\le a_m\le b_m\le b_n$ für $m\ge n$ . Also $a_n\le a\le b\le b_n$ . Aus $0\le b_n-a_n\le b_N-a_N<\varepsilon$ für $n\ge N$ folgt $b-a=\lim_{n\to\infty}(b_n-a_n)=0.$ Damit ist $a=b$ der gemeinsame Punkt. Zwei Punkte des Schnitts haben Abstand höchstens $b_n-a_n$ für jedes $n$ , sind also gleich.

[#def-19] 

Definition 19 (Erweiterte Grenzwertnotation)

Für reelle Folgen gelten die folgenden Bedeutungen. Für $\limsup a_n=+\infty$ bzw.  $\liminf a_n=-\infty$ findet man zu jeder Schranke oberhalb jeder Indexschwelle ein passendes Glied.

Schreibweise
Bedingung

 $\lim a_n=+\infty$ 
 $\forall M>0\ \exists N\ \forall n\ge N:\ a_n\ge M$ 

 $\lim a_n=-\infty$ 
 $\forall M>0\ \exists N\ \forall n\ge N:\ a_n\le-M$ 

 $\limsup a_n=+\infty$ 
 $\forall M>0\ \forall N\ \exists n\ge N:\ a_n\ge M$ 

 $\liminf a_n=-\infty$ 
 $\forall M>0\ \forall N\ \exists n\ge N:\ a_n\le-M$
