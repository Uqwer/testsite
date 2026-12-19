# [#reihen] 3 Reihen

## [#partialsummen-teleskopreihen-und-harmonische-reihe] 3.1 Partialsummen, Teleskopreihen und harmonische Reihe

[#def-20] 

Definition 20 (Reihe)

Zu reellen oder komplexen Gliedern $a_k$ gehört die Reihe $\sum_{k=0}^\infty a_k$ . Sie konvergiert, wenn die Partialsummen $s_N=\sum_{k=0}^Na_k$ gegen einen Grenzwert $s$ konvergieren. Dann ist $s$ ihre Summe.

Endlich viele Startglieder beeinflussen die Konvergenzfrage nicht. Der Wert einer konvergenten Reihe ändert sich dabei um die entsprechende endliche Summe.

Formale Umklammerung und Partialsummen. Für den Ausdruck $s=1-1+1-1+\cdots$ stehen $\begin{aligned}
(1-1)+(1-1)+\cdots&=0,\\
1+(-1+1)+(-1+1)+\cdots&=1.
\end{aligned}$ Beim formalen Addieren von $s=1-1+1-\cdots$ und der verschobenen Darstellung $s=0+1-1+1-\cdots$ erhält man $2s=1$ und $s=1/2$ . Zur Definition der Konvergenz gehören aber die Partialsummen $s_{2j}=1,\qquad s_{2j+1}=0.$ Sie haben keinen Grenzwert. Die Reihe divergiert. Der Wert $1/2$ erscheint später wieder als Grenzwert der Cesàro-Mittel.

Teleskopieren. Mit $1/[(k+1)(k+2)]=1/(k+1)-1/(k+2)$ gilt $\sum_{k=0}^N\frac1{(k+1)(k+2)}=\Bigl(1-\frac12\Bigr)+\Bigl(\frac12-\frac13\Bigr)+\cdots+\Bigl(\frac1{N+1}-\frac1{N+2}\Bigr)=1-\frac1{N+2}.$ Die mittleren Terme löschen sich paarweise aus. Für die unendliche Reihe ergibt sich die Summe $1$ . Jede Folge lässt sich als Folge solcher Summen schreiben, $a_n=a_0+\sum_{k=0}^{n-1}(a_{k+1}-a_k).$ Existiert $\lim a_n=a$ , dann ist $a=a_0+\sum_{k=0}^\infty(a_{k+1}-a_k)$ .

[#satz-2.11] 

Satz 2.11 (Reihen mit nichtnegativen Gliedern)

Für $a_k\ge0$ konvergiert die Reihe genau dann, wenn ihre Partialsummen nach oben beschränkt sind.

Beweis. Sei $s_n=\sum_{k=0}^na_k$ . Aus $s_{n+1}-s_n=a_{n+1}\ge0$ folgt, dass die Folge der Partialsummen wächst. Gibt es $M$ mit $s_n\le M$ für alle $n$ , so ist sie monoton und beschränkt und konvergiert nach Satz 2.2. Umgekehrt ist jede konvergente Folge beschränkt, also auch $(s_n)$ , falls die Reihe konvergiert. :3

Für nichtnegative Glieder bedeutet $\sum a_k<\infty$ also Konvergenz.

Harmonische Reihe. Für $s_N=\sum_{k=1}^N1/k$ gruppiere bis $N=2^n$ . Die ausgeschriebene Zeile zeigt den Fall $n\ge4$ . $s_{2^n}=1+\underbrace{\frac12}_{j=1}+\underbrace{\Bigl(\frac13+\frac14\Bigr)}_{j=2}+\underbrace{\Bigl(\frac15+\dots+\frac18\Bigr)}_{j=3}+\cdots+\sum_{k=2^{n-1}+1}^{2^n}\frac1k.$ Im bei $2^j$ endenden Block gibt es $2^j-2^{j-1}=2^{j-1}$ Glieder, jedes mindestens $1/2^j$ . Damit $\sum_{k=2^{j-1}+1}^{2^j}\frac1k\ge2^{j-1}\frac1{2^j}=\frac12,\qquad s_{2^n}\ge1+\sum_{j=1}^n\frac12=1+\frac n2\longrightarrow+\infty.$ Auch die schwächere Schranke $(n+1)/2$ reicht aus. Wegen Monotonie folgt $s_N\to+\infty$ .

Lernbeispiel: Die Blöcke bei $N=8$ 

Für $3,4$ rechnet man $1/3+1/4\ge2\cdot(1/4)=1/2$ . Für $5,6,7,8$ rechnet man $\sum_{k=5}^81/k\ge4\cdot(1/8)=1/2$ . Mit dem Startglied und dem Block $\{2\}$ ergibt sich $s_8\ge5/2$ .

## [#verallgemeinerte-harmonische-reihe-und-vergleich] 3.2 Verallgemeinerte harmonische Reihe und Vergleich

Betrachte $s_N=\sum_{k=1}^Nk^{-s}$ , zuerst für $s\in\mathbb{Q}$ . Wähle $m$ mit $2^{m-1}\le N<2^m$ .

Konvergenz für $s>1$ . Die Blöcke beginnen bei $1,2,4,8,\dots$ . Im Block ab $2^j$ gibt es höchstens $2^j$ Terme, jeder höchstens $(2^j)^{-s}$ . Für den letzten Block verwendet man $N+1-2^{m-1}\le2^{m-1}$ . Mit $q=2^{1-s}<1$ folgt $s_N\le\sum_{j=0}^{m-2}\sum_{k=2^j}^{2^{j+1}-1}\frac1{k^s}+\sum_{k=2^{m-1}}^N\frac1{k^s}\le\sum_{j=0}^{m-1}\frac{2^j}{(2^j)^s}=\sum_{j=0}^{m-1}q^j=\frac{1-q^m}{1-q}<\frac1{1-q}.$ Die Partialsummen sind nach oben beschränkt. Satz 2.11 gibt Konvergenz.

Divergenz für $s\le1$ . Für $0<s\le1$ verwendet man die Blöcke, die bei $2^j$ enden. Bis $N$ sind die Blöcke $j=1,\dots,m-1$ vollständig. $s_N\ge1+\sum_{j=1}^{m-1}\sum_{k=2^{j-1}+1}^{2^j}\frac1{k^s}\ge1+\sum_{j=1}^{m-1}\frac{2^{j-1}}{(2^j)^s}=1+\frac12\sum_{j=1}^{m-1}q^j.$ Hier $q=2^{1-s}\ge1$ , also wächst die rechte Seite unbeschränkt. Für $s\le0$ ist jedes $k^{-s}\ge1$ , also $s_N\ge N$ . Dieselbe Schwelle gilt für reelle Potenzen $s\in\mathbb{R}$ . Man notiert auch $\zeta(s)=\sum_{k=1}^\infty k^{-s}\qquad(\operatorname{Re}s>1).$ Wegen $\lvert k^{-s}\rvert=k^{-\operatorname{Re}s}$ konvergiert diese Darstellung bei $\operatorname{Re}s>1$ absolut.

[#satz-2.12] 

Satz 2.12 (Majoranten- und Minorantenkriterium)

Sei $0\le a_n\le b_n$ . Konvergiert $\sum b_n$ , so konvergiert $\sum a_n$ . Divergiert $\sum a_n$ , so divergiert $\sum b_n$ . Es reicht, dass die Schranke ab einem Index gilt.

Beweis. Für $B_n=\sum_{k=0}^nb_k$ liefert die Konvergenz eine obere Schranke $M$ . Aus $0\le a_n\le b_n$ folgt $0\le\sum_{k=0}^na_k\le\sum_{k=0}^nb_k=B_n\le M.$ Satz 2.11 liefert $\sum a_n<\infty$ . Die zweite Richtung ist die Kontraposition dieser Implikation. Gilt die Gliederabschätzung erst ab einem Index, wendet man dieselbe Rechnung auf beide Reste an. :3

Anwendung. Aus $\lvert \binom{1/2}n\rvert\sim1/(2p\,n^{3/2})$ mit $p>0$ aus dem Wallis-Abschnitt folgt $\lvert \binom{1/2}n\rvert\le M/(2p\,n^{3/2})$ für ein $M>1$ und alle $n\ge1$ . Die $3/2$ -Reihe konvergiert. So auch $\sum_{n=0}^\infty\lvert \binom{1/2}n\rvert$ , deren Startglied $1$ ist.

Bei $a_n\ge0$ und $b_n>0$ ab einer Schwelle reicht $\limsup a_n/b_n<\infty$ zusammen mit der Konvergenz von $\sum b_n$ . Jede feste Schranke $M>\limsup a_n/b_n$ gibt schließlich $a_n\le Mb_n$ . Für Divergenz reicht $\liminf a_n/b_n>0$ zusammen mit der Divergenz von $\sum b_n$ . Bei endlichem $C=\liminf a_n/b_n>0$ gilt schließlich $a_n\ge(C/2)b_n$ . Ist $C=+\infty$ , geht jede feste positive Vergleichskonstante.

Lernbeispiel: Vergleich mit einer $p$ -Reihe

Für $n\ge1$ gilt $0<1/(n^2+3n)\le1/n^2$ . Die rechte Reihe konvergiert wegen $2>1$ . Daher konvergiert auch $\sum_{n=1}^\infty1/(n^2+3n)$ . Umgekehrt ist $1/(2n-1)\ge1/(2n)$ für $n\ge1$ . Die divergente halbe harmonische Reihe ist eine Minorante.

## [#geometrische-reihe-und-dezimaldarstellung] 3.3 Geometrische Reihe und Dezimaldarstellung

Für $q\neq1$ gilt $(1-q)\sum_{n=0}^Nq^n=1-q^{N+1}.$ Bei $\lvert q\rvert<1$ folgt $\sum_{n=0}^\infty q^n=1/(1-q)$ . Bei $q=1$ lautet die Partialsumme $N+1$ , bei $q>1$ lautet sie $(q^{N+1}-1)/(q-1)$ . Beide gehen gegen $+\infty$ .

Für $\varepsilon_k\in\{0,\dots,9\}$ konvergiert $\sum_{k=1}^\infty\varepsilon_k/10^k$ durch Vergleich mit $\sum_{k=1}^\infty9/10^k=1$ . Jeder Wert $x\in[0,1]$ hat eine solche Dezimaldarstellung. Für $0\le x<1$ definiere $\lfloor y\rfloor=\max\{n\in\mathbb{Z}:n\le y\},\qquad T(x)=10x-\lfloor10x\rfloor,\qquad\varepsilon_n=\lfloor10\,T^{(n-1)}(x)\rfloor,$ wobei $T^{(0)}(x)=x$ und $T^{(j+1)}=T\circ T^{(j)}$ . So sind $\varepsilon_1=\lfloor10x\rfloor$ und $\varepsilon_2=\lfloor10T(x)\rfloor$ . Die Abbildung verschiebt die Ziffern um eine Stelle. Aus $T^{(j)}(x)=(\varepsilon_{j+1}+T^{(j+1)}(x))/10$ folgt durch wiederholtes Einsetzen $x=\sum_{k=1}^n\frac{\varepsilon_k}{10^k}+\frac{T^{(n)}(x)}{10^n}.$ Der Rest liegt in $[0,10^{-n})$ . Damit gilt $x=0{,}\varepsilon_1\varepsilon_2\ldots$ . Eine abbrechende Darstellung erhält nachfolgende Nullen. Bei $x=1$ liefert die geometrische Summe $0{,}999\ldots=1$ .

Lernbeispiel: Dezimalziffern per Iteration

Für $x=3/8=0{,}375$ ist

 $T^{(j)}(x)$ 
 $\lfloor10T^{(j)}(x)\rfloor$ 
 $T^{(j+1)}(x)$ 

 $0{,}375$ 
 $3$ 
 $0{,}75$ 

 $0{,}75$ 
 $7$ 
 $0{,}5$ 

 $0{,}5$ 
 $5$ 
 $0$ 

Also $x=3/10+7/100+5/1000$ .

## [#quotienten--wurzel--und-raabe-kriterium] 3.4 Quotienten-, Wurzel- und Raabe-Kriterium

[#satz-2.13] 

Satz 2.13 (Quotientenkriterium)

Für $a_n>0$ gilt $\limsup\frac{a_{n+1}}{a_n}<1\implies\sum a_n\text{ konvergiert},\qquad\liminf\frac{a_{n+1}}{a_n}>1\implies\sum a_n\text{ divergiert}.$ 

Beweis. Sei zuerst $q=\limsup a_{n+1}/a_n<1$ . Man wählt $Q=\frac{1+q}2,\qquad q<Q<1.$ Ab einem $N$ gilt $a_{n+1}/a_n\le Q$ , also für $m\ge1$ $\frac{a_{N+m}}{a_N}=\frac{a_{N+1}}{a_N}\frac{a_{N+2}}{a_{N+1}}\cdots\frac{a_{N+m}}{a_{N+m-1}}\le Q^m.$ Damit $a_{N+m}\le a_NQ^m$ , auch für $m=0$ . Die Majorante $a_N\sum_{m=0}^\infty Q^m=a_N/(1-Q)$ konvergiert.

Sei nun $q=\liminf a_{n+1}/a_n>1$ . Bei endlichem $q$ wähle $Q=(1+q)/2$ ; bei $q=+\infty$ reicht jedes $Q>1$ . Ab einem $N$ gilt $a_{n+1}/a_n\ge Q$ . Dieselbe Produktrechnung gibt $a_{N+m}\ge a_NQ^m$ . Die geometrische Minorante divergiert. :3

Existiert der Quotientengrenzwert $q$ , genügen $q<1$ bzw.  $q>1$ . Bei den Binomialreihen mit $s\in\mathbb{C}\setminus\mathbb{N}_0$ und $x>0$ ergibt sich für $b_n=\lvert \binom sn\rvert x^n$ $\frac{b_{n+1}}{b_n}=x\frac{\lvert s-n\rvert}{n+1}\longrightarrow x.$ Somit konvergiert die Betragsreihe für $x<1$ und divergiert für $x>1$ . Bei $x=1$ bleibt das Kriterium offen. Für komplexes $x$ gilt derselbe Vergleich mit $\lvert x\rvert$ . Bei $x=0$ bleibt das konstante Glied, und für $s\in\mathbb{N}_0$ bricht die Reihe nach endlich vielen Gliedern ab.

[#satz-2.14] 

Satz 2.14 (Wurzelkriterium)

Für $a_n>0$ und $n\ge1$ sei $q=\limsup a_n^{1/n}$ . Ist $q<1$ , konvergiert $\sum a_n$ . Ist $q>1$ , divergiert $\sum a_n$ .

Beweis. Für $q<1$ setze $Q=(1+q)/2$ . Ab einem Index $N$ gilt $a_n^{1/n}\le Q<1\implies a_n\le Q^n.$ Die geometrische Majorante konvergiert.

Für $q>1$ wähle $Q=(1+q)/2$ bei endlichem $q$ und beliebig $Q>1$ bei $q=+\infty$ . Es gibt unendlich viele Indizes mit $a_n^{1/n}\ge Q$ . Für diese gilt $s_n=\sum_{k\le n}a_k\ge a_n\ge Q^n.$ Die Partialsummen sind unbeschränkt, also divergiert $\sum a_n$ . :3

Existiert $q=\lim a_{n+1}/a_n$ , gilt auch $\lim a_n^{1/n}=q$ . Für $0<q<\infty$ umschließen $0<L<q<U$ ab einer Schwelle $N$ die Quotienten, also $a_NL^{n-N}\le a_n\le a_NU^{n-N}$ . Die $n$ -ten Wurzeln der Schranken gehen gegen $L$ und $U$ . Die Ränder $q=0$ bzw.  $q=+\infty$ folgen mit beliebigem $U>0$ bzw.  $L>0$ auf der jeweils passenden Seite. Dieselben Schranken gelten schon bei $L<\liminf a_{n+1}/a_n$ bzw.  $U>\limsup a_{n+1}/a_n$ . Somit deckt das Wurzelkriterium die Fälle ab, in denen das Quotientenkriterium entscheidet.

Für gerade $n$ sei $a_n=(1/2)^n$ , für ungerade $n$ sei $a_n=(1/3)^n$ . Die Wurzeln haben Limes superior $1/2$ , daher konvergiert die Reihe. Die Quotienten sind für gerade $n$ $(1/3)(2/3)^n\to0$ und für ungerade $n$ $(1/2)(3/2)^n\to+\infty$ . Das Quotientenkriterium bleibt offen. Bei $a_n=n^{-s}$ mit $s>0$ führen sowohl $(n/(n+1))^s$ als auch $(n^{1/n})^{-s}$ zum Wert $1$ . Dort entscheidet die Blockabschätzung.

[#satz-2.15] 

Satz 2.15 (Raabe-Test)

Seien alle $a_n>0$ . Gilt für ein festes $\beta>1$ und alle $n\ge N$ $\frac{a_n}{a_{n-1}}\le1-\frac\beta n,$ so konvergiert $\sum a_n$ . Gilt für alle $n\ge N$ die Ungleichung $a_n/a_{n-1}\ge1-1/n$ , divergiert die Reihe.

Beweis. Wähle $N\ge2$ . Aus der ersten Voraussetzung folgt $\begin{aligned}
\frac{a_n}{a_{n-1}}\le1-\frac\beta n&\implies na_n\le(n-\beta)a_{n-1}\\
&\implies na_n\le(n-1)a_{n-1}+(1-\beta)a_{n-1}\\
&\implies0<(\beta-1)a_{n-1}\le(n-1)a_{n-1}-na_n.
\end{aligned}$ Die Folge $na_n$ fällt ab $N-1$ und ist durch $0$ nach unten beschränkt. Man summiert die Differenz: $\sum_{n=N}^{N+m}\bigl((n-1)a_{n-1}-na_n\bigr)=(N-1)a_{N-1}-(N+m)a_{N+m}\le(N-1)a_{N-1}.$ Die Summe konvergiert bei $m\to\infty$ , da $na_n$ konvergiert. Aus der Gliederabschätzung $0<a_{n-1}\le\frac{(n-1)a_{n-1}-na_n}{\beta-1}$ folgt die Konvergenz von $\sum_{n=N}^\infty a_{n-1}$ , also jene von $\sum a_n$ .

Im zweiten Fall liefert Multiplikation mit $na_{n-1}$ $\frac{a_n}{a_{n-1}}\ge1-\frac1n\implies na_n\ge(n-1)a_{n-1}.$ Damit $na_n\ge Na_N=:C>0$ für $n\ge N$ und $a_n\ge C/n$ . Die harmonische Minorante divergiert. :3

Die Ausdrücke $n(1-a_n/a_{n-1})\ge\beta>1$ bzw.  $n(1-a_n/a_{n-1})\le1$ sind die beiden äquivalenten Voraussetzungen ab einer Schwelle. Ist $\beta'=\liminf n(1-a_n/a_{n-1})>1$ , wähle $1<\beta<\beta'$ . Dann gilt die Konvergenzbedingung ab einer Schwelle. Bei $\beta'=+\infty$ reicht jedes feste $\beta>1$ .

Lernbeispiel: Raabe bei $a_n=1/n^2$ 

Für $n\ge2$ ist $\frac{a_n}{a_{n-1}}=\Bigl(\frac{n-1}n\Bigr)^2=1-\frac2n+\frac1{n^2},\qquad n\Bigl(1-\frac{a_n}{a_{n-1}}\Bigr)=2-\frac1n.$ Die letzte Zahl ist für $n\ge2$ mindestens $3/2$ . Man kann also $\beta=3/2$ wählen. Bei $a_n=1/n$ ist der Raabe-Ausdruck dagegen genau $1$ , und die Divergenzbedingung trifft zu.

## [#cauchy-kriterium-und-absolute-konvergenz] 3.5 Cauchy-Kriterium und absolute Konvergenz

[#satz-2.16] 

Satz 2.16 (Cauchy-Kriterium für Reihen)

Die Reihe $\sum_{k=0}^\infty a_k$ konvergiert genau dann, wenn $\forall\varepsilon>0\ \exists N\ \forall n\ge N\ \forall m\in\mathbb{N}_0:\ \left\lvert \sum_{k=n}^{n+m}a_k\right\rvert<\varepsilon.$ 

Beweis. Sei $s_n=\sum_{k=0}^na_k$ . Der Satz über Cauchy-Folgen liefert die Äquivalenz zwischen Konvergenz und $\forall\varepsilon>0\ \exists N\ \forall n\ge N\ \forall\ell\in\mathbb{N}_0:\ \lvert s_{n+\ell}-s_n\rvert<\varepsilon.$ Für $\ell\ge1$ ist $s_{n+\ell}-s_n=\sum_{k=0}^{n+\ell}a_k-\sum_{k=0}^na_k=\sum_{k=n+1}^{n+\ell}a_k.$ Schreibt man $j=n+1$ und $m=\ell-1$ , wird daraus $\sum_{k=j}^{j+m}a_k$ . Aus $n\ge N$ wird $j\ge N+1$ . Die Rückrichtung nimmt umgekehrt $\ell=m+1$ ; bei $\ell=0$ ist die Partialsummendifferenz null. :3

Bei $m=0$ folgt $a_n\to0$ als notwendige Bedingung. Die harmonische Reihe zeigt, dass die Bedingung allein zu schwach ist. Für $n\ge1$ gilt $\sum_{k=n}^{2n}1/k\ge(n+1)/(2n)>1/2$ , sodass das Cauchy-Kriterium mit $\varepsilon=1/2$ scheitert.

[#satz-2.17] 

Satz 2.17 (Absolute Konvergenz)

Eine Reihe heißt absolut konvergent, wenn $\sum\lvert a_k\rvert$ konvergiert. Jede absolut konvergente Reihe konvergiert.

Beweis. Sei $\sum\lvert a_k\rvert$ konvergent. Zu jedem $\varepsilon>0$ gibt es nach Satz 2.16 ein $N$ mit $\forall n\ge N\ \forall m\in\mathbb{N}_0:\ \sum_{k=n}^{n+m}\lvert a_k\rvert<\varepsilon.$ Für dieselben $n,m$ liefert die Dreiecksungleichung $\left\lvert \sum_{k=n}^{n+m}a_k\right\rvert\le\sum_{k=n}^{n+m}\lvert a_k\rvert<\varepsilon.$ Also ist $\sum a_k$ nach Satz 2.16 konvergent. :3

## [#cauchy-produkt] 3.6 Cauchy-Produkt

Seien $A=\sum_{k=0}^\infty a_k$ und $B=\sum_{\ell=0}^\infty b_\ell$ konvergente Reihen. Das Produkt $AB$ lässt sich als iterierte Summe $\sum_k\bigl(\sum_\ell a_kb_\ell\bigr)$ lesen.

[#def-21] 

Definition 21 (Cauchy-Produkt)

Das Cauchy-Produkt ordnet die Produkte nach der Diagonale $k+\ell=n$ . Seine Glieder und Partialsummen sind $c_n=\sum_{k=0}^na_kb_{n-k},\qquad C_N=\sum_{n=0}^Nc_n=\sum_{\substack{k,\ell\ge0\\k+\ell\le N}}a_kb_\ell.$ 

Ob $\sum c_n$ konvergiert, hängt von den Ausgangsreihen ab.

Eine Diagonale gehört zu einem Produktglied $c_n$ , das gesamte Dreieck bis $N$ zur Partialsumme $C_N$ .

Lernbeispiel: Was bedeutet $k+\ell=2$ ?

Bei $n=2$ liegen auf der Diagonale die Paare $(0,2),(1,1),(2,0)$ . Also $c_2=a_0b_2+a_1b_1+a_2b_0$ . Für $a_k=(1/2)^k$ und $b_\ell=(1/3)^\ell$ ist $c_2=\frac19+\frac16+\frac14=\frac{19}{36}.$ Die Partialsumme $C_2$ nimmt außerdem die kürzeren Diagonalen $k+\ell=0$ und $k+\ell=1$ mit.

[#satz-2.18] 

Satz 2.18 (Produkt zweier absolut konvergenter Reihen)

Sind $A=\sum a_k$ und $B=\sum b_\ell$ absolut konvergent, dann konvergiert $\sum c_n$ absolut und hat Summe $AB$ .

Beweis. Setze $\tilde A=\sum_{k=0}^\infty\lvert a_k\rvert$ und $\tilde B=\sum_{\ell=0}^\infty\lvert b_\ell\rvert$ . $\begin{aligned}
\lvert c_n\rvert&=\left\lvert \sum_{k=0}^na_kb_{n-k}\right\rvert\le\sum_{k=0}^n\lvert a_k\rvert\lvert b_{n-k}\rvert,\\
\sum_{n=0}^N\lvert c_n\rvert&\le\sum_{n=0}^N\sum_{k=0}^n\lvert a_k\rvert\lvert b_{n-k}\rvert
=\sum_{\substack{k,\ell\ge0\\k+\ell\le N}}\lvert a_k\rvert\lvert b_\ell\rvert\\
&\le\sum_{k=0}^N\sum_{\ell=0}^N\lvert a_k\rvert\lvert b_\ell\rvert=\Bigl(\sum_{k=0}^N\lvert a_k\rvert\Bigr)\Bigl(\sum_{\ell=0}^N\lvert b_\ell\rvert\Bigr)\le\tilde A\tilde B.
\end{aligned}$ Dabei wurde erst das Indexdreieck umgeschrieben und dann zum Quadrat erweitert. Satz 2.11 liefert die Konvergenz von $\sum\lvert c_n\rvert$ und Satz 2.17 somit auch die von $\sum c_n$ . Der Summenwert folgt mit dem Lemma und Satz 2.19. :3

[#lem-2] 

Lemma 2

Sei $A=\sum_{k=0}^\infty a_k$ absolut konvergent und $B_j\to B$ . Dann gilt $\sum_{k=0}^na_kB_{n-k}\to AB$ .

Beweis. Fall $B=0$ . Setze $\tilde A=\sum_{k=0}^\infty\lvert a_k\rvert$ . Ist $\tilde A=0$ , so sind alle $a_k=0$ . Sonst wähle eine gemeinsame Schranke $K>0$ für die Beträge $\lvert B_j\rvert$ . Wähle $N$ so, dass $\lvert B_j\rvert<\frac\varepsilon{2\tilde A}\ \ (j\ge N),\qquad\sum_{k=N}^{N+m}\lvert a_k\rvert<\frac\varepsilon{2K}\ \ (m\ge0).$ Für $n\ge2N$ teilt man bei $k=n-N$ : $\begin{aligned}
\left\lvert \sum_{k=0}^na_kB_{n-k}\right\rvert&\le\sum_{k=0}^{n-N}\lvert a_k\rvert\lvert B_{n-k}\rvert+\sum_{k=n-N+1}^n\lvert a_k\rvert\lvert B_{n-k}\rvert\\
&\le\frac\varepsilon{2\tilde A}\sum_{k=0}^{n-N}\lvert a_k\rvert+K\sum_{k=n-N+1}^n\lvert a_k\rvert\\
&<\frac\varepsilon{2\tilde A}\tilde A+K\frac\varepsilon{2K}=\varepsilon.
\end{aligned}$ Im ersten Bereich gilt $n-k\ge N$ . Im zweiten beginnt die Summe nach $N$ , deshalb ist sie höchstens $\sum_{k=N}^n\lvert a_k\rvert<\varepsilon/(2K)$ .

Beliebiges $B$ . In der Reihe $AB=\sum_{k=0}^\infty a_kB$ trenne bei $n$ ab: $\begin{aligned}
\sum_{k=0}^na_kB_{n-k}-AB&=\sum_{k=0}^na_k(B_{n-k}-B)-B\sum_{k=n+1}^\infty a_k,\\
\left\lvert \sum_{k=0}^na_kB_{n-k}-AB\right\rvert&\le\left\lvert \sum_{k=0}^na_k(B_{n-k}-B)\right\rvert+\lvert B\rvert\sum_{k=n+1}^\infty\lvert a_k\rvert.
\end{aligned}$ Der erste Term auf der rechten Seite geht nach dem Fall $B=0$ , angewandt auf $B_j-B$ , gegen null. Für den Rest liefert das Cauchy-Kriterium zu $\delta>0$ ein $N$ mit $\sum_{k=n+1}^{n+m}\lvert a_k\rvert<\delta\qquad(n\ge N,\ m\ge1).$ Mit $m\to\infty$ folgt $\sum_{k=n+1}^\infty\lvert a_k\rvert\le\delta$ . Auch der zweite Term geht gegen null. Der gesuchte Grenzwert ist $AB$ . :3

[#satz-2.19] 

Satz 2.19 (Satz von Mertens)

Ist $A=\sum a_k$ absolut konvergent und $B=\sum b_\ell$ konvergent, dann konvergiert das Cauchy-Produkt gegen $AB$ . Wegen der Symmetrie darf auch die zweite statt der ersten Reihe absolut konvergieren.

Beweis. Schreibe $B_j=\sum_{\ell=0}^jb_\ell$ . Beide ersten Summen laufen über das Indexdreieck $0\le k\le n\le N$ . $C_N=\sum_{n=0}^Nc_n=\sum_{n=0}^N\sum_{k=0}^na_kb_{n-k}=\sum_{k=0}^N\sum_{n=k}^Na_kb_{n-k}=\sum_{k=0}^Na_k\sum_{\ell=0}^{N-k}b_\ell=\sum_{k=0}^Na_kB_{N-k}.$ In der inneren Summe läuft $\ell=n-k$ von $0$ bis $N-k$ . Weil $B_j\to B$ , liefert das Lemma $C_N\to AB$ . :3

Für festes $n$ läuft $k=0,\dots,n$ . Beim Wechsel der Summationsreihenfolge läuft für festes $k$ der Index $n=k,\dots,N$ .

## [#produkt-und-randwerte-der-binomialreihe] 3.7 Produkt und Randwerte der Binomialreihe

Für $\lvert x\rvert<1$ konvergiert $B_s(x)=\sum_{n=0}^\infty\binom snx^n$ nach dem Quotientenkriterium absolut. Das Cauchy-Produkt von $B_s(x)$ und $B_t(x)$ hat das Glied $c_n=\sum_{k=0}^n\binom skx^k\binom t{n-k}x^{n-k}=x^n\sum_{k=0}^n\binom sk\binom t{n-k}=\binom{s+t}nx^n$ nach der Vandermonde-Identität. Satz 2.18 gibt $B_s(x)B_t(x)=B_{s+t}(x)$ . Insbesondere $B_{1/2}(x)^2=B_1(x)=1+x,\qquad B_{1/2}(x)=1+\frac x2-\frac{x^2}8+\frac{x^3}{16}+\cdots.$ Die bereits gezeigte Abschätzung durch $Cn^{-3/2}$ liefert absolute Konvergenz von $B_{1/2}(x)$ auch bei $x=\pm1$ . Derselbe Produktbeweis ergibt $B_{1/2}(-1)^2=0$ und $B_{1/2}(1)^2=2$ . Für $n\ge1$ ist $\binom{1/2}n(-1)^n<0$ , denn das Zählerprodukt hat $n-1$ negative Faktoren. Weil $B_{1/2}(-1)=0$ , gilt $\sum_{n=1}^\infty\binom{1/2}n(-1)^n=-1,\qquad\sum_{n=0}^\infty\left\lvert \binom{1/2}n\right\rvert=2.$ Somit ist für reelles $\lvert x\rvert\le1$ $B_{1/2}(x)\ge1-\sum_{n=1}^\infty\left\lvert \binom{1/2}n\right\rvert\lvert x\rvert^n\ge0.$ Das bestimmt das Vorzeichen der Wurzel und liefert $\sqrt{1+x}=B_{1/2}(x)$ auf $[-1,1]$ , insbesondere $B_{1/2}(1)=\sqrt2$ .

Die ersten Koeffizienten und die Betragssumme: $\binom{1/2}1=\frac12,\qquad\binom{1/2}2=\frac{(1/2)(-1/2)}{2!}=-\frac18,\qquad\binom{1/2}3=\frac{(1/2)(-1/2)(-3/2)}{3!}=\frac1{16}.$ Am Randpunkt $x=-1$ hebt man das konstante Glied hervor: $\begin{aligned}
0&=B_{1/2}(-1)=1+\sum_{n=1}^\infty\binom{1/2}n(-1)^n,\\
\sum_{n=0}^\infty\left\lvert \binom{1/2}n\right\rvert&=1-\sum_{n=1}^\infty\binom{1/2}n(-1)^n=1-(-1)=2.
\end{aligned}$ 

[#bem-7] 

Bemerkung 7 (Ergänzung)

Das Quadrat $B_{1/2}(x)^2=1+x$ allein bestimmt das Vorzeichen von $B_{1/2}(x)$ noch nicht. Die vorherige Betragsabschätzung stellt sicher, dass die Reihe für reelle $x\in[-1,1]$ die nichtnegative Wurzel liefert.

## [#cesàro-mittel-des-cauchy-produkts] 3.8 Cesàro-Mittel des Cauchy-Produkts

[#satz-2.20] 

Satz 2.20 (Summenwert eines konvergenten Cauchy-Produkts)

Sind $\sum a_k=A$ , $\sum b_\ell=B$ und ihr Cauchy-Produkt $\sum c_n=C$ konvergent, dann ist $C=AB$ .

Beweis. Setze $A_n=\sum_{k=0}^na_k$ , $B_n=\sum_{\ell=0}^nb_\ell$ und $C_n=\sum_{j=0}^nc_j$ . Für die ersten beiden Folgen gilt $A_n\to A$ , $B_n\to B$ .

Die linke und die rechte Summe entwickeln.  $\begin{aligned}
\sum_{n=0}^NC_n&=\sum_{n=0}^N\sum_{j=0}^n\sum_{r=0}^ja_rb_{j-r}=\sum_{n=0}^N\sum_{\substack{k,\ell\ge0\\k+\ell\le n}}a_kb_\ell\\
&=\sum_{\substack{k,\ell\ge0\\k+\ell\le N}}a_kb_\ell\sum_{n=k+\ell}^N1=\sum_{\substack{k,\ell\ge0\\k+\ell\le N}}(N+1-k-\ell)\,a_kb_\ell.
\end{aligned}$ Hier $k=r$ , $\ell=j-r$ . Für die andere Seite: $\begin{aligned}
\sum_{n=0}^NA_nB_{N-n}&=\sum_{n=0}^N\sum_{k=0}^n\sum_{\ell=0}^{N-n}a_kb_\ell=\sum_{\substack{k,\ell\ge0\\k+\ell\le N}}a_kb_\ell\sum_{n=k}^{N-\ell}1\\
&=\sum_{\substack{k,\ell\ge0\\k+\ell\le N}}(N+1-k-\ell)\,a_kb_\ell.
\end{aligned}$ Für feste $k,\ell$ läuft $n$ links von $k+\ell$ bis $N$ , rechts von $k$ bis $N-\ell$ . Beide Längen sind $N+1-(k+\ell)$ . Damit steht $\sum_{n=0}^NC_n=\sum_{n=0}^NA_nB_{N-n}.$ 

Die Produktdifferenz für große $k,\ell$ . Zu jedem $\varepsilon>0$ existiert $M\in\mathbb{N}$ mit $\forall k,\ell\ge M:\ \lvert A_kB_\ell-AB\rvert<\varepsilon.$ Man addiert und subtrahiert $A_kB$ . $\lvert A_kB_\ell-AB\rvert=\lvert A_kB_\ell-A_kB+A_kB-AB\rvert\le\lvert A_k\rvert\lvert B_\ell-B\rvert+\lvert B\rvert\lvert A_k-A\rvert.$ Wegen $A_k\to A$ , $B_\ell\to B$ und Beschränktheit von $(A_k)$ kann man die beiden Terme für $k,\ell\ge M$ gemeinsam kleiner als $\varepsilon$ machen. Für alle $k,\ell\ge0$ gibt es zudem eine gemeinsame Schranke $K$ für $\lvert A_kB_\ell-AB\rvert$ , da beide Folgen beschränkt sind.

Die drei Gruppen. Für $N\ge2M$ benutzt man die Randbereiche $k\le M$ und $\ell\le M$ und dazwischen $k,\ell\ge M$ . $\begin{aligned}
\left\lvert \frac 1{N+1}\sum_{k+\ell=N}(A_kB_\ell-AB)\right\rvert&\le\frac1{N+1}\sum_{k=0}^M\lvert A_kB_{N-k}-AB\rvert\\
&\quad+\frac1{N+1}\sum_{\substack{k+\ell=N\\k,\ell\ge M}}\lvert A_kB_\ell-AB\rvert\\
&\quad+\frac1{N+1}\sum_{\ell=0}^M\lvert A_{N-\ell}B_\ell-AB\rvert\\
&\le\frac{M+1}{N+1}K+\frac{N+1-2M}{N+1}\varepsilon+\frac{M+1}{N+1}K.
\end{aligned}$ Die äußeren Summen enthalten je $M+1$ Summanden. In der Mitte läuft $k=M,\dots,N-M$ , also gibt es $N+1-2M$ Summanden. An $k=M$ oder $\ell=M$ können Beträge in mehr als einer Gruppe stehen. Für die obere Abschätzung ist das zulässig. Für festes $M$ liefert $N\to\infty$ $0\le\limsup_{N\to\infty}\left\lvert \frac 1{N+1}\sum_{k+\ell=N}(A_kB_\ell-AB)\right\rvert\le0+\varepsilon+0=\varepsilon.$ Da dies für jedes $\varepsilon>0$ gilt, ist dieser Limes superior $0$ . Weil es entlang $k+\ell=N$ genau $N+1$ Indexpaarungen gibt: $\frac1{N+1}\sum_{n=0}^NA_nB_{N-n}\longrightarrow AB,\qquad\frac1{N+1}\sum_{n=0}^NC_n\longrightarrow AB.$ Als Übung: $C_n\to C\implies\frac1{N+1}\sum_{n=0}^NC_n\to C.$ Damit gilt für den Fall $C_n\to C$ nach Eindeutigkeit $C=AB$ . :3

Bei festem $n$ enthält $C_n$ genau das kleinere Dreieck bis $k+\ell=n$ . Ein Paar zählt in allen Dreiecken, in denen es liegt.

Lernbeispiel: Dieselbe Zählung mit $N=6$ , $M=2$ 

Schreibe entlang der Diagonale nur die $k$ -Indizes. $k\le2:\ \{0,1,2\},\qquad k,\ell\ge2:\ \{2,3,4\},\qquad\ell\le2:\ \{4,5,6\}.$ Die $2$ und $4$ werden in der oberen Schranke doppelt gezählt. So entstehen $3K/7+3\varepsilon/7+3K/7$ , genau mit den Faktoren $M+1$ , $N+1-2M$ , $M+1$ aus der Rechnung.

[#bem-8] 

Bemerkung 8 (Ergänzung)

Für die Übung wähle $m$ mit $\lvert C_n-C\rvert<\varepsilon/2$ für $n\ge m$ . Dann gilt für $N\ge m$ $\left\lvert \frac{\sum_{n=0}^NC_n}{N+1}-C\right\rvert\le\frac{\sum_{n=0}^{m-1}\lvert C_n-C\rvert}{N+1}+\frac{N+1-m}{N+1}\cdot\frac\varepsilon 2.$ Die erste Summe hat eine feste Anzahl von Gliedern. Also ist die rechte Seite ab einem $N$ kleiner als $\varepsilon$ .

[#def-22] 

Definition 22 (Cesàro-Mittel)

Die Cesàro-Mittel sind die arithmetischen Mittel $(N+1)^{-1}\sum_{n=0}^NC_n$ .

Für zwei konvergente Ausgangsreihen gehen die Cesàro-Mittel der Produktpartialsummen immer gegen $AB$ , wie die erste Hälfte des Beweises zeigt. Für die Folge $C_n=(-1)^n$ gehen die Mittelwerte gegen $0$ , obwohl die Folge divergiert.

Schreibt man $C_n=\sum_{k=0}^nc_k$ , erscheint $c_k$ in $C_k,\dots,C_N$ . Somit $\frac1{N+1}\sum_{n=0}^NC_n=\frac1{N+1}\sum_{k=0}^Nc_k\sum_{n=k}^N1=\sum_{k=0}^Nc_k\Bigl(1-\frac k{N+1}\Bigr).$ 

Die Geraden für $N+1=4,6,8$ sind bei größerem $N$ flacher. Bei festem $k$ geht das Gewicht gegen $1$ .

Bei der Reihe $\sum_{n=0}^\infty(-1)^n$ lauten die Partialsummen $C_n=(1+(-1)^n)/2$ . Daher $\frac1{N+1}\sum_{n=0}^NC_n=\frac12+\frac1{2(N+1)}\sum_{n=0}^N(-1)^n\longrightarrow\frac12.$ Hier ist $c_n=(-1)^n$ das Reihenglied. Der Wert $1/2$ entsteht aus dem Mittel der Partialsummen $1,0,1,0,\dots$ .

## [#umordnung-absolut-und-bedingt-konvergenter-reihen] 3.9 Umordnung absolut und bedingt konvergenter Reihen

[#satz-2.21] 

Satz 2.21 (Umordnung absolut konvergenter Reihen)

Ist $A=\sum_{n=0}^\infty a_n$ absolut konvergent und $\sigma:\mathbb{N}_0\to\mathbb{N}_0$ bijektiv, dann konvergiert $\sum_{n=0}^\infty a_{\sigma(n)}$ absolut und hat Summe $A$ .

Beweis. Zu $\varepsilon>0$ wähle $N$ nach Cauchy mit $\sum_{j=n+1}^{n+m}\lvert a_j\rvert<\varepsilon\qquad(n\ge N,\ m\in\mathbb{N}).$ Schreibe $A_n=\sum_{j=0}^na_j$ . Wegen Bijektivität gibt es ein $K$ mit $\{0,\dots,N\}\subseteq\sigma(\{0,\dots,K\})$ . Konkret $K=\max_{0\le j\le N}\sigma^{-1}(j)$ . Setze für $k\ge K$ $\tilde A_k=\sum_{r=0}^ka_{\sigma(r)}.$ Seien $n\ge N$ und $k\ge K$ fest. Wähle $M$ so, dass alle Indizes in den zwei endlichen Summen höchstens $N+M$ sind. Die Indizes $0,\dots,N$ liegen in beiden. Für die restlichen $j$ definiert man $\delta_j=\begin{cases}1,&j\text{ liegt nur in }A_n,\\-1,&j\text{ liegt nur in }\tilde A_k,\\0,&j\text{ liegt in beiden oder in keiner Summe.}\end{cases}$ Damit $\lvert A_n-\tilde A_k\rvert=\left\lvert \sum_{j=N+1}^{N+M}a_j\delta_j\right\rvert\le\sum_{j=N+1}^{N+M}\lvert a_j\rvert\lvert \delta_j\rvert\le\sum_{j=N+1}^{N+M}\lvert a_j\rvert<\varepsilon.$ Für festes $k\ge K$ und $n\to\infty$ ergibt sich $\lvert A-\tilde A_k\rvert\le\varepsilon$ . Beginnt man mit $\varepsilon/2$ , erhält man die strenge Abschätzung $\lvert A-\tilde A_k\rvert<\varepsilon$ . Folglich $\sum_{n=0}^\infty a_{\sigma(n)}=A$ . Dieselbe Rechnung mit $\lvert a_j\rvert$ liefert absolute Konvergenz der Umordnung. :3

Bei absoluter Konvergenz ist daher auch die reihenfolgefreie Schreibweise $\sum_{n\in\mathbb{N}_0}a_n$ möglich.

[#def-23] 

Definition 23 (Bedingte Konvergenz)

Eine Reihe heißt bedingt konvergent, wenn sie konvergiert und $\sum\lvert a_n\rvert=+\infty$ .

Skizze zum Umordnungssatz Die Partialsummen springen abwechselnd über und unter den Zielwert $\alpha$ mit schrumpfender Weite.

[#satz-2.22] 

Satz 2.22 (Riemannscher Umordnungssatz)

Für jede bedingt konvergente reelle Reihe $\sum a_n$ und jeden Zielwert $\alpha\in\mathbb{R}$ gibt es eine Bijektion $\sigma:\mathbb{N}_0\to\mathbb{N}_0$ mit $\sum_{n=0}^\infty a_{\sigma(n)}=\alpha$ .

Beweis. Schreibe $P=\{k:a_k>0\}$ und $\mathcal N=\{k:a_k<0\}$ . Sei $P_j=\sum_{0\le k\le j,\,k\in P}a_k$ und $N_j=\sum_{0\le k\le j,\,k\in\mathcal N}a_k$ . Dann gilt $P_j-N_j=\sum_{k=0}^j\lvert a_k\rvert\longrightarrow+\infty,\qquad P_j+N_j=\sum_{k=0}^ja_k\longrightarrow A.$ Die Differenz wächst unbeschränkt, während die Summe beschränkt bleibt. Addieren und Subtrahieren der beiden Zeilen liefert $P_j\to+\infty$ und $N_j\to-\infty$ . Aus Konvergenz folgt außerdem $a_k\to0$ . Die Indizes seien aufsteigend geordnet $P=\{p_0<p_1<\cdots\},\qquad\mathcal N=\{n_0<n_1<\cdots\}.$ 

Abwechselnd obere und untere Seite des Zielwerts treffen. Für $\alpha\ge0$ gibt es ein erstes $m_1\ge0$ mit $\sum_{m=0}^{m_1-1}a_{p_m}\le\alpha<\sum_{m=0}^{m_1}a_{p_m}.$ Die leere Summe ist $0$ . Für den ersten negativen Block gibt es ein erstes $m_2\ge0$ mit $\sum_{m=0}^{m_1}a_{p_m}+\sum_{r=0}^{m_2-1}a_{n_r}\ge\alpha,\qquad\sum_{m=0}^{m_1}a_{p_m}+\sum_{r=0}^{m_2}a_{n_r}<\alpha.$ Nun verwendet man aus $P$ wieder die folgenden Indizes bis zum nächsten Überschreiten und aus $\mathcal N$ bis zum nächsten Unterschreiten. Die Reihenfolge ist $p_0,\dots,p_{m_1},\ n_0,\dots,n_{m_2},\ p_{m_1+1},\dots,p_{m_3},\ n_{m_2+1},\dots,n_{m_4},\ \dots.$ Für $\alpha<0$ beginne mit einem negativen Block. Wegen $P_j\to+\infty$ und $N_j\to-\infty$ endet jeder Block nach endlich vielen Schritten. Die Abweichung direkt nach dem Wechsel der Seite ist höchstens der Betrag des zuletzt verwendeten Glieds. Dieser geht gegen null. Zwischen zwei Blockenden liegen die Partialsummen monoton zwischen den Endwerten. Also konvergiert die ganze umgeordnete Reihe gegen $\alpha$ . Jeder Block verbraucht wenigstens einen neuen Index. Die positiven und negativen Indizes kommen daher alle vor. Nach jedem Block kann zusätzlich der nächste noch unbenutzte Nullindex eingesetzt werden. So erhält man eine Bijektion. :3

Lernbeispiel: Die ersten Blöcke für $\alpha=0$ 

Verwende die alternierende harmonische Reihe, die nach Satz 2.23 bedingt konvergiert. Der erste positive Block besteht aus $1$ . Die negativen Glieder liefern $1-\frac12=\frac12,\quad1-\frac12-\frac14=\frac14,\quad1-\frac12-\frac14-\frac16=\frac1{12},\quad1-\frac12-\frac14-\frac16-\frac18=-\frac1{24}.$ Jetzt kommt aus den positiven Gliedern $1/3$ dazu. Die Summe ist $7/24>0$ , also beginnt der nächste negative Block.

## [#alternierende-reihen-und-leibniz-kriterium] 3.10 Alternierende Reihen und Leibniz-Kriterium

[#def-24] 

Definition 24 (Alternierende Reihe)

Eine Reihe $\sum_{n=0}^\infty(-1)^na_n=a_0-a_1+a_2-a_3+\cdots$ mit $a_n\ge0$ heißt alternierend.

[#satz:leibniz] 

[#satz-2.23] 

Satz 2.23 (Leibniz-Kriterium)

Ist $(a_n)$ eine monoton nicht wachsende Nullfolge, so konvergiert $\sum_{n=0}^\infty(-1)^na_n$ . Zu $S_n=\sum_{k=0}^n(-1)^ka_k$ und $S=\lim S_n$ gilt $\lvert S-S_n\rvert\le a_{n+1}.$ 

Beweis. Setze $S_n=\sum_{k=0}^n(-1)^ka_k$ . Man gruppiert die neuen Summanden in Zweierblöcken: $\begin{aligned}
S_{2n}&=S_{2n-2}+\underbrace{(-a_{2n-1}+a_{2n})}_{\le0}\le S_{2n-2}\qquad(n\ge1),\\
S_{2n+1}&=S_{2n-1}+\underbrace{(a_{2n}-a_{2n+1})}_{\ge0}\ge S_{2n-1}\qquad(n\ge1).
\end{aligned}$ Die geraden Partialsummen fallen, die ungeraden steigen. Weiter $S_{2n+1}=S_{2n}-a_{2n+1}\le S_{2n}.$ So sind die geraden Partialsummen durch $S_1$ nach unten und die ungeraden durch $S_0$ nach oben beschränkt. Beide Teilfolgen konvergieren nach Satz 2.2. Wegen $S_{2n+1}-S_{2n}=-a_{2n+1}\longrightarrow0$ haben sie denselben Grenzwert $S$ . Also $S_n\to S$ und $S_1\le S_3\le S_5\le\cdots\le S\le\cdots\le S_4\le S_2\le S_0.$ 

Restglied bei geradem und ungeradem Index.  $\underbrace{S_{2n+1}\le S\le S_{2n}}_{\text{Intervalllänge }a_{2n+1}}\implies\lvert S-S_{2n}\rvert\le a_{2n+1}.$ Ebenso $\underbrace{S_{2n+1}\le S\le S_{2n+2}}_{\text{Intervalllänge }a_{2n+2}}\implies\lvert S-S_{2n+1}\rvert\le a_{2n+2}.$ Zusammen ist das $\lvert S-S_n\rvert\le a_{n+1}$ . :3

Die Beispiele sind $1-\frac12+\frac13-\frac14+\cdots=\sum_{n=1}^\infty\frac{(-1)^{n-1}}n=\ln2,\qquad1-\frac13+\frac15-\frac17+\cdots=\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}=\frac\pi4.$ Die Konvergenz folgt aus dem Leibniz-Kriterium. Die Summenwerte stehen ohne Herleitung.

Lernbeispiel: $\pi/4$ mit zwei Partialsummen einschließen

Für $a_n=1/(2n+1)$ erhält man $S_2=1-\frac13+\frac15=\frac{13}{15},\qquad S_3=S_2-\frac17=\frac{76}{105}.$ Also $76/105\le\pi/4\le13/15$ . Für die Näherung $13/15$ ist der Fehler höchstens $1/7$ , der Betrag des nächsten Glieds.

Ende von Analysis 1a

## [#potenzreihen-und-konvergenzradius] 3.11 Potenzreihen und Konvergenzradius

[#def-25] 

Definition 25 (Potenzreihe)

Sei $(a_n)_{n\in\mathbb{N}_0}$ eine Folge reeller oder komplexer Zahlen und $x$ reell oder komplex. Dann heißt $\sum_{n=0}^\infty a_nx^n$ eine Potenzreihe (PR). Beispiel: die Binomialreihe $B_s(x)=\sum_{n=0}^\infty\binom sn x^n$ .

[#lem-3] 

Lemma 3

[#lem:pr] Konvergiert die PR $\sum_{n=0}^\infty a_nx^n$ für $x=z_0\in\mathbb{C}$ , so konvergiert sie für jedes $z\in\mathbb{C}$ mit $\lvert z\rvert<\lvert z_0\rvert$ absolut.

Beweis. Da $\sum_{n=0}^\infty a_nz_0^n$ konvergiert, ist $(a_nz_0^n)_{n\in\mathbb{N}_0}$ eine Nullfolge, insbesondere beschränkt: Es gibt $K$ mit $\lvert a_n\rvert\lvert z_0\rvert^n\le K$ für alle $n\in\mathbb{N}_0$ . Wegen $\lvert z\rvert<\lvert z_0\rvert$ ist $z_0\ne0$ und $q:=\lvert z/z_0\rvert<1$ . Damit gilt $\lvert a_nz^n\rvert=\lvert a_n\rvert\lvert z_0\rvert^n\Bigl|\frac z{z_0}\Bigr|^n\le K\,q^n.$ Da die geometrische Reihe $\sum_{n=0}^\infty Kq^n$ konvergiert, konvergiert nach dem Majorantenkriterium $\sum_{n=0}^\infty\lvert a_n\rvert\lvert z\rvert^n$ . :3

[#def-26] 

Definition 26 (Konvergenzradius)

Sei $P(x)=\sum_{n=0}^\infty a_nx^n$ eine PR. Dann heißt $R=\sup\bigl\{r\ge0\;:\;P(r)\text{ konvergiert}\bigr\}\in[0,\infty]$ der Konvergenzradius. (Die Menge ist nicht leer, denn für $x=0$ konvergiert $\sum_{n=0}^\infty a_n0^n$ immer.)

[#satz-2.24] 

Satz 2.24 (Konvergenzkreis)

Sei $P(x)=\sum_{n=0}^\infty a_nx^n$ eine PR mit Konvergenzradius $R$ . Dann konvergiert $P(x)$ für jedes $x$ mit $\lvert x\rvert<R$ absolut und divergiert für jedes $x$ mit $\lvert x\rvert>R$ .

Beweis. Sei $\lvert x\rvert<R$ . Nach Definition des Supremums gibt es $r$ mit $\lvert x\rvert<r\le R$ , für das $P(r)$ konvergiert. Nach dem Lemma konvergiert dann $P(x)$ absolut.

Sei $\lvert x\rvert>R$ und angenommen, $P(x)$ konvergiert. Dann gibt es ein reelles $r$ mit $R<r<\lvert x\rvert$ , und nach dem Lemma konvergiert $P(r)$ . Das widerspricht der Definition von $R$ als Supremum ( $r>R$ ). :3

[#bem-9] 

Bemerkung 9

 $R=0$ bedeutet „nirgends konvergent“ (außer für $x=0$ , wo die Reihe trivialerweise konvergiert). $R=\infty$ bedeutet „beständig konvergent“. Für $\lvert x\rvert=R$ ist keine allgemeine Aussage möglich.

Berechnung des Konvergenzradius. Wurzeltest: $\limsup_{n\to\infty}\sqrt[n]{\lvert a_nx^n\rvert}=\lvert x\rvert\cdot\limsup_{n\to\infty}\sqrt[n]{\lvert a_n\rvert}
\begin{cases}>1&\Rightarrow\text{Divergenz},\\<1&\Rightarrow\text{Konvergenz}.\end{cases}$ Daraus folgt die Formel von Cauchy–Hadamard $R=\frac1{\displaystyle\limsup_{n\to\infty}\sqrt[n]{\lvert a_n\rvert}}\qquad(\text{mit }1/0=\infty,\ 1/\infty=0).$ Quotiententest (für $a_n\neq0$ ): $\limsup_{n\to\infty}\frac{\lvert a_{n+1}\rvert\lvert x\rvert^{n+1}}{\lvert a_n\rvert\lvert x\rvert^n}=\lvert x\rvert\cdot\limsup_{n\to\infty}\frac{\lvert a_{n+1}\rvert}{\lvert a_n\rvert}<1$ liefert Konvergenz, also $\lvert x\rvert<\liminf_{n\to\infty}\frac{\lvert a_n\rvert}{\lvert a_{n+1}\rvert}\ \Rightarrow\ \text{Konvergenz},\qquad
\lvert x\rvert>\limsup_{n\to\infty}\frac{\lvert a_n\rvert}{\lvert a_{n+1}\rvert}\ \Rightarrow\ \text{Divergenz}.$ (Im zweiten Fall ist ab einem Index $\lvert a_{n+1}x^{n+1}\rvert\ge q\,\lvert a_nx^n\rvert$ mit $q>1$ , die Glieder bilden also keine Nullfolge.) Existiert $\displaystyle\lim_{n\to\infty}\frac{\lvert a_n\rvert}{\lvert a_{n+1}\rvert}$ , so ist dieser Grenzwert der Konvergenzradius $R$ .

[#lem-4] 

Lemma 4

[#lem:prlim] Sei $P(x)=\sum_{k=0}^\infty a_kx^k$ eine PR mit Konvergenzradius $R>0$ und $(z_n)_{n\in\mathbb{N}}$ eine Folge komplexer Zahlen mit $0<\lvert z_n\rvert<R$ und $\lim_{n\to\infty}z_n=0$ . Dann gilt $\lim_{n\to\infty}P(z_n)=a_0.$ 

Beweis. Sei $0<r<R$ ; nach Satz 2.24 konvergiert $\sum_k\lvert a_k\rvert r^k$ . Sei $\varepsilon>0$ . Dann gibt es $M$ mit $\sum_{k=M+1}^\infty\lvert a_k\rvert r^k<\varepsilon$ , und es gibt $N_1$ mit $\lvert z_n\rvert<r$ für alle $n\ge N_1$ . Für $n\ge N_1$ gilt $\lvert P(z_n)-a_0\rvert\le\sum_{k=1}^M\lvert a_k\rvert\lvert z_n\rvert^k+\sum_{k=M+1}^\infty\lvert a_k\rvert\lvert z_n\rvert^k
\le\underbrace{\sum_{k=1}^M\lvert a_k\rvert\lvert z_n\rvert^k}_{\to0\ (n\to\infty)}+\varepsilon.$ Die endliche Summe konvergiert gegen $0$ , also ist $\limsup_{n\to\infty}\lvert P(z_n)-a_0\rvert\le\varepsilon$ . Das gilt für alle $\varepsilon>0$ , daher ist $\limsup_{n\to\infty}\lvert P(z_n)-a_0\rvert=0$ und somit $\lim_{n\to\infty}P(z_n)=a_0$ . :3

[#satz-2.25] 

Satz 2.25 (Identitätssatz für Potenzreihen)

Seien $A(x)=\sum_{k=0}^\infty a_kx^k$ und $B(x)=\sum_{k=0}^\infty b_kx^k$ zwei PR mit positiven Konvergenzradien $R_A,R_B>0$ . Gelte für eine Folge $(z_n)_{n\in\mathbb{N}}$ komplexer Zahlen mit $0<\lvert z_n\rvert<\min(R_A,R_B)$ und $\lim_{n\to\infty}z_n=0$ die Gleichheit $A(z_n)=B(z_n)$ . Dann gilt $a_k=b_k$ für alle $k\in\mathbb{N}_0$ (also $A=B$ ).

Beweis. Angenommen, es gibt $k$ mit $a_k\ne b_k$ . Sei $K:=\min\{k\in\mathbb{N}_0:\ a_k\ne b_k\}$ . Für $0<\lvert x\rvert<\min(R_A,R_B)$ ist $\frac{A(x)-B(x)}{x^K}=\frac1{x^K}\sum_{k=K}^\infty(a_k-b_k)x^k=\sum_{k=K}^\infty(a_k-b_k)x^{k-K}=\sum_{\ell=0}^\infty(a_{\ell+K}-b_{\ell+K})x^\ell .$ Die rechte Seite ist eine PR, die für diese $x$ konvergiert, ihr Konvergenzradius ist also mindestens $\min(R_A,R_B)>0$ . Nach dem Lemma gilt für die Folge $(z_n)$ $\lim_{n\to\infty}\frac{A(z_n)-B(z_n)}{z_n^K}=a_K-b_K.$ Nach Voraussetzung ist aber $A(z_n)-B(z_n)=0$ für alle $n$ , also ist die linke Seite $0$ . Daher $a_K=b_K$ – ein Widerspruch zur Definition von $K$ . :3

## [#weierstraßscher-doppelreihensatz-und-identitätssatz] 3.12 Weierstraßscher Doppelreihensatz und Identitätssatz

[#satz-2.26] 

Satz 2.26 (Weierstraßscher Doppelreihensatz)

Sei $\displaystyle\sum_{k=0}^\infty\sum_{\ell=0}^\infty\lvert a_{k\ell}\rvert$ ( $a_{k\ell}\in\mathbb{C}$ ) konvergent. Dann gilt $\sum_{k=0}^\infty\sum_{\ell=0}^\infty a_{k\ell}
=\sum_{\ell=0}^\infty\sum_{k=0}^\infty a_{k\ell}
=\sum_{n=0}^\infty\sum_{k=0}^n a_{k,n-k}.$ 

[#bem-10] 

Bemerkung 10

Die zweite Gleichung impliziert Satz 2.18.

Beweis. Zerlege $a_{k\ell}=x_{k\ell}+i\,y_{k\ell}$ sowie $x_{k\ell}=x_{k\ell}^+-x_{k\ell}^-,\qquad y_{k\ell}=y_{k\ell}^+-y_{k\ell}^-,$ mit $x_{k\ell}^+=\max(x_{k\ell},0),\quad y_{k\ell}^+=\max(y_{k\ell},0),\qquad
x_{k\ell}^-=\max(-x_{k\ell},0),\quad y_{k\ell}^-=\max(-y_{k\ell},0).$ Es gilt $\lvert x_{k\ell}\rvert=x_{k\ell}^++x_{k\ell}^-$ (ebenso für $y$ ) und $0\le x_{k\ell}^{\pm},y_{k\ell}^{\pm}\le\lvert a_{k\ell}\rvert$ . Aus der Konvergenz von $\sum_k\sum_\ell\lvert a_{k\ell}\rvert$ folgt daher die Konvergenz der vier Reihen $\sum_k\sum_\ell x_{k\ell}^{\pm}$ und $\sum_k\sum_\ell y_{k\ell}^{\pm}$ .

Es genügt also, den Satz für Reihen mit nichtnegativen Gliedern zu beweisen, $z_{k\ell}\ge0$ (der allgemeine Fall folgt durch Linearität konvergenter Reihen aus den vier Teilen). Sei $S=\sum_{k=0}^\infty\sum_{\ell=0}^\infty z_{k\ell}<\infty .$ Für alle $K,L$ gilt wegen $z_{k\ell}\ge0$ $\sum_{k=0}^K\sum_{\ell=0}^L z_{k\ell}\ \le\ \sum_{k=0}^K\sum_{\ell=0}^\infty z_{k\ell}\ \le\ S,
\qquad\text{also (endliche Summen vertauschbar)}\qquad
\sum_{\ell=0}^L\sum_{k=0}^K z_{k\ell}\le S.$ Für festes $L$ ist die linke Seite in $K$ monoton wachsend und beschränkt, der Grenzwert $K\to\infty$ existiert also (jede Reihe $\sum_k z_{k\ell}$ konvergiert) und es gilt $\sum_{\ell=0}^L\sum_{k=0}^\infty z_{k\ell}\le S\qquad\text{für alle }L.$ Nun ist auch diese Folge in $L$ monoton und beschränkt, und mit $L\to\infty$ folgt $S'=\sum_{\ell=0}^\infty\sum_{k=0}^\infty z_{k\ell}\ \le\ S.$ Vertauscht man die Rollen von $k$ und $\ell$ , so liefert dasselbe Argument (jetzt für $S'<\infty$ ) $S\le S'$ , und damit $S=S'$ .

Sei nun $\varepsilon>0$ . Dann gibt es $K$ mit $\sum_{k=0}^K\sum_{\ell=0}^\infty z_{k\ell}>S-\frac\varepsilon 2.$ Dann gibt es ein $L$ , sodass $\displaystyle\sum_{k=0}^K\sum_{\ell=0}^L z_{k\ell}>S-\varepsilon$ . Mit $N=\max(K,L)$ ist wegen $z_{k\ell}\ge0$ $S-\varepsilon<S_N:=\sum_{k=0}^N\sum_{\ell=0}^N z_{k\ell}\le S,\quad\text{also}\quad\lim_{N\to\infty}S_N=S.$ 

Das Dreieck $k+\ell\le N$ enthält das Quadrat $[0,\lfloor N/2\rfloor]^2$ und liegt im Quadrat $[0,N]^2$ . Für die Diagonalsumme gilt daher $S_{\lfloor N/2\rfloor}\le\sum_{n=0}^N\sum_{k=0}^n z_{k,n-k}\le S_N\le S.$ Daraus folgt $\lim_{N\to\infty}S_{\lfloor N/2\rfloor}=S\le\lim_{N\to\infty}\sum_{n=0}^N\sum_{k=0}^n z_{k,n-k}\le S
\ \Longrightarrow\ S=\sum_{n=0}^\infty\sum_{k=0}^n z_{k,n-k}.\qedhere$  :3

Umentwicklung einer Potenzreihe um $z_0$ . Mit dem binomischen Lehrsatz gilt $\begin{aligned}
\sum_{n=0}^\infty a_n\sum_{k=0}^n\binom nk(z-z_0)^k z_0^{\,n-k}
&=\sum_{k=0}^\infty(z-z_0)^k\underbrace{\sum_{n=k}^\infty a_n\binom nk z_0^{\,n-k}}_{b_k(z_0)},\\
A(z)&=\sum_{k=0}^\infty b_k(z_0)\,(z-z_0)^k\qquad\text{(PR in }z-z_0).
\end{aligned}$ $z_0$ heißt Entwicklungspunkt.

[#satz-2.27] 

Satz 2.27 (Identitätssatz für Potenzreihen)

Sei $A(z)=\sum_{n=0}^\infty a_nz^n$ eine PR mit $R>0$ , $\lvert z_0\rvert<R$ , und gelte für eine Folge $(z_n)_{n\in\mathbb{N}}$ mit $\lvert z_n\rvert<R$ , $z_n\neq z_0$ und $z_0=\lim_{n\to\infty}z_n$ : $A(z_n)=0$ . Dann gilt $A(z)\equiv0$ (also $a_0=a_1=\dots=0$ ).

Beweis. Sei $A(z)=\sum_{n=0}^\infty a_nz^n$ mit Konvergenzradius $R>0$ und $\lvert z_0\rvert<R$ . Schreibe $\sum_{n=0}^\infty a_n\bigl((z-z_0)+z_0\bigr)^n.$ Sei $z$ mit $\lvert z-z_0\rvert+\lvert z_0\rvert<R$ . Dann konvergiert $\sum_{n=0}^\infty\lvert a_n\rvert\bigl(\lvert z-z_0\rvert+\lvert z_0\rvert\bigr)^n,$ denn eine PR konvergiert innerhalb des Konvergenzkreises absolut.

Für $\lvert z-z_0\rvert<R-\lvert z_0\rvert$ gilt daher $A(z)=\sum_{k=0}^\infty b_k(z_0)(z-z_0)^k$ . Wende auf $A(z)$ in dieser Form den Satz 2.25 an $\Rightarrow$ $b_k(z_0)=0$ für alle $k$ .

Damit verschwindet $A$ auf der Kreisscheibe $\{z:\lvert z-z_0\rvert<R-\lvert z_0\rvert\}$ . Sei $z_1$ ein weiterer Punkt dieser Scheibe und $A(z)=\sum_{k=0}^\infty b_k(z_1)(z-z_1)^k$ die Entwicklung um $z_1$ . Dann gilt $A(z_n')=0$ für jede Folge $z_n'\to z_1$ ( $z_n'\neq z_1$ ) in dieser Scheibe, und Satz 2.25 liefert $b_k(z_1)=0$ für $k\in\mathbb{N}_0$ , also $A\equiv0$ auf $\{z:\lvert z-z_1\rvert<R-\lvert z_1\rvert\}$ .

Fortsetzung: Wir wiederholen dies und wandern auf den Ursprung zu. Ist $\lvert z_\ell\rvert\ge R/2$ und $d_\ell:=R-\lvert z_\ell\rvert$ , so wähle $z_{\ell+1}$ auf der Strecke von $z_\ell$ zu $0$ mit $\lvert z_{\ell+1}\rvert=\lvert z_\ell\rvert-\frac{d_\ell}2$ ; dieser Punkt liegt in der Scheibe um $z_\ell$ mit Radius $d_\ell$ . Es ist $d_{\ell+1}=\frac32d_\ell$ ; nach endlich vielen Schritten gilt daher $\lvert z_\ell\rvert<R/2$ .

Für $\lvert z_\ell\rvert<R/2$ gilt $R-\lvert z_\ell\rvert>\lvert z_\ell\rvert$ , also $0\in\{z\in\mathbb{C}:\ \lvert z-z_\ell\rvert<R-\lvert z_\ell\rvert\}.$ Also $A(z_n'')=0$ für eine Folge $z_n''\to0$ , $z_n''\neq0$ (in dieser Scheibe). Satz 2.25 liefert $A(z)\equiv0$ . :3
