# [#zahlensystem-und-algebraische-grundlagen] 1 Zahlensystem und algebraische Grundlagen

## [#natürliche-ganze-und-rationale-zahlen] 1.1 Natürliche, ganze und rationale Zahlen

Natürliche Zahlen und Rechenoperationen.  $\mathbb{N}=\{1,2,3,\dots\}$ , $\mathbb{N}_0=\mathbb{N}\cup\{0\}$ . Die Peano-Axiome legen Anfang und Nachfolger fest. Für feste $n$ werden Addition und Multiplikation durch Induktion nach $m$ fortgesetzt. $\begin{aligned}
n+0&=n, & n+(m+1)&=(n+m)+1,\\
n\cdot 0&=0, & n(m+1)&=nm+n.
\end{aligned}$ Für $n\in\mathbb{N}$ gilt $n>0$ .

Ganze Zahlen und Subtraktion.  $\mathbb{Z}=\{-n:n\in\mathbb{N}\}\cup\{0\}\cup\mathbb{N}$ . Für $m,n\in\mathbb{N}_0$ schreibt man $n-m=\begin{cases} k, & n=m+k,\ k\in\mathbb{N}_0,\\ -\ell, & n+\ell=m,\ \ell\in\mathbb{N}_0.\end{cases}$ Die negativen Zahlen erfüllen $-n<0$ für $n\in\mathbb{N}$ . Die Ordnungsrechnung lautet $n>m\iff n-m>0\iff \exists k\in\mathbb{N}:\ n=m+k.$ 

Rationale Zahlen und Bruchrechnung. Für $a\in\mathbb{N}$ , $b\in\mathbb{Z}$ motiviert die Gleichung $ax=b$ die Zahl $x=b/a$ . Es gilt $\mathbb{Q}=\Bigl\{\tfrac{m}{n}: m\in\mathbb{Z},\ n\in\mathbb{N}\Bigr\}$ mit Zähler $m$ und Nenner $n$ . Die Rechenregeln sind $\begin{aligned}
\frac{m_1}{n_1}+\frac{m_2}{n_2}&=\frac{m_1n_2}{n_1n_2}+\frac{m_2n_1}{n_1n_2}=\frac{m_1n_2+m_2n_1}{n_1n_2},\\
\frac{m_1}{n_1}\cdot\frac{m_2}{n_2}&=\frac{m_1m_2}{n_1n_2},\qquad
\frac{1}{m/n}=\frac nm\ (m\neq0),\qquad \frac nm\cdot\frac mn=\frac{nm}{mn}=1.
\end{aligned}$ Bei positivem Nenner ist $m/n>0$ genau für $m>0$ . Der Vergleich wird auf eine Differenz zurückgeführt. $\frac{m_1}{n_1}>\frac{m_2}{n_2}\iff\frac{m_1}{n_1}-\frac{m_2}{n_2}>0.$ $\mathbb{Q}$ ist mit diesen Rechenoperationen und der Ordnung ein angeordneter Körper.

Lernbeispiel: Brüche vergleichen

 $\dfrac35-\dfrac47=\dfrac{21-20}{35}=\dfrac1{35}>0$ . Damit $\dfrac35>\dfrac47$ .

[#satz-1.1] 

Satz 1.1 (Wohlordnung von $\mathbb{N}$ )

Jede nichtleere Teilmenge $A\subseteq\mathbb{N}$ besitzt ein kleinstes Element.

Beweis. Angenommen, $A\neq\emptyset$ habe kein kleinstes Element. Induktionsbehauptung $P(n):\quad \{1,2,\dots,n\}\cap A=\emptyset.$ Für $n=1$ müsste $1$ , falls $1\in A$ , bereits das kleinste Element sein. Also gilt $P(1)$ . Für den Induktionsschritt gelte $P(n)$ . Dann $\{1,\dots,n+1\}\cap A=(\{1,\dots,n\}\cap A)\cup(\{n+1\}\cap A)=\{n+1\}\cap A.$ Wäre $n+1\in A$ , wäre $n+1$ das kleinste Element. Daher gilt $P(n+1)$ . $A=A\cap\bigcup_{n\in\mathbb{N}}\{1,\dots,n\}=\bigcup_{n\in\mathbb{N}}\bigl(\{1,\dots,n\}\cap A\bigr)=\emptyset.$ Das widerspricht $A\neq\emptyset$ . :3

[#satz-1.2] 

Satz 1.2 (Schranken in $\mathbb{Z}$ )

Jede nichtleere nach unten beschränkte Teilmenge von $\mathbb{Z}$ besitzt ein Minimum, jede nichtleere nach oben beschränkte ein Maximum.

Beweis. Für den unteren Fall wähle $m\in\mathbb{Z}$ mit $m<n$ für alle $n\in A$ . Dann $B=\{-m+n:n\in A\}\subseteq\mathbb{N},\qquad B\neq\emptyset.$ Nach Satz 1.1 besitzt $B$ ein kleinstes Element $n_0$ . Es gilt $n_0+m\in A,\qquad \forall n\in A:\ n-m\ge n_0\implies n\ge n_0+m.$ Damit ist $n_0+m=\min A$ . Für die obere Variante hat $-A=\{-n:n\in A\}$ ein Minimum. Sein Negatives ist $\max A$ . :3

[#def-1] 

Definition 1 (Axiome des angeordneten Körpers $K$ )

In den Formeln seien $x,y,z\in K$ , soweit sie auftreten.

 $\exists 0\in K\ \forall x\in K:\ 0+x=x$ .

 $x+y=y+x$ .

 $(x+y)+z=x+(y+z)$ .

 $\forall x\in K\ \exists y\in K:\ x+y=0$ ,   $-x:=y$ .

 $\exists 1\in K$ , $1\neq0$ , $\forall x\in K:\ 1x=x$ .

 $xy=yx$ .

 $x(yz)=(xy)z$ .

 $\forall x\neq0\ \exists y\in K:\ xy=1$ ,   $x^{-1}:=y$ .

 $(x+y)z=xz+yz$ .

A1 und M1 geben die neutralen Elemente, A2 und M2 die Kommutativität, A3 und M3 die Assoziativität, A4 und M4 die Inversen und D die Distributivität.

Genau eine der Aussagen $x<0$ , $x=0$ , $x>0$ gilt.

 $x>0,\ y>0\implies x+y>0$ .

 $x>0,\ y>0\implies xy>0$ .

Aus $x>0$ folgt $-x<0$ . Für $x,y>0$ ist $xy>0,\qquad xy+(-x)y=(x-x)y=0\implies (-x)y=-xy<0.$ Beim Multiplizieren einer Ungleichung mit einer negativen Zahl kehrt sich die Richtung um. Für $x\neq0$ ist $x^2>0$ , im negativen Fall weil $x^2=(-x)^2$ und $-x>0$ . Für $x=0$ ist $x^2=0$ .

[#def-2] 

Definition 2 (Archimedisches Axiom)

 $\forall x\in K\ \exists n\in\mathbb{N}:\ n>x.$ 

Für $p/q\in\mathbb{Q}$ mit $q\in\mathbb{N}$ gilt je nach Vorzeichen $p/q\le p$ bei $p\ge0$ bzw.  $p/q<0$ bei $p<0$ . Also genügt $n=\max(1,p+1)$ . Für $x,y>0$ liefert Archimedes außerdem $\exists n\in\mathbb{N}:\ n>\frac yx\implies nx>y.$ 

[#bem-1] 

Bemerkung 1 (Nichtarchimedisches Beispiel)

Für $K=\mathbb{Q}(\xi)$ nimmt man Quotienten von Polynomen in einer Unbestimmten $\xi$ mit rationalen Koeffizienten. Für $p,q\neq0$ mit führenden Koeffizienten $p_m,q_n$ ist die Ordnung durch $\frac{p_0+p_1\xi+\dots+p_m\xi^m}{q_0+q_1\xi+\dots+q_n\xi^n}>0\iff\frac{p_m}{q_n}>0$ gegeben. Folglich für jedes $n\in\mathbb{N}$ $-n+\xi^1>0\implies \xi>n\implies 0<\frac1\xi<\frac1n.$ 

[#def-3] 

Definition 3 (Absolutbetrag)

 $\lvert x\rvert=\begin{cases}x,&x\ge0,\\-x,&x<0.\end{cases}\qquad \lvert x\rvert\ge0.$ $\begin{aligned}
\lvert x\rvert=0&\iff x=0 &&(\text{Abs 1}),\\
\lvert -x\rvert&=\lvert x\rvert &&(\text{Abs 2}),\\
\lvert x+y\rvert&\le\lvert x\rvert+\lvert y\rvert &&(\text{Abs 3}).
\end{aligned}$ 

Die beiden Abschätzungen $\pm x\le\lvert x\rvert$ und $\pm y\le\lvert y\rvert$ liefern mit jeweils demselben Vorzeichen $\pm(x+y)=\pm x\pm y\le\lvert x\rvert+\lvert y\rvert.$ Dies ist Abs 3. Für $\lvert x\rvert\ge\lvert y\rvert$ erhält man $\lvert x\rvert=\lvert (x-y)+y\rvert\le\lvert x-y\rvert+\lvert y\rvert\implies \lvert x\rvert-\lvert y\rvert\le\lvert x-y\rvert.$ Vertauscht man $x,y$ , erhält man zusammen die umgekehrte Dreiecksungleichung $\bigl|\,\lvert x\rvert-\lvert y\rvert\,\bigr|\le\lvert x-y\rvert.$ Mit Archimedes gilt außerdem für $x\neq0$ $\exists n\in\mathbb{N}:\ n\lvert x\rvert>1,\quad\text{also}\quad \lvert nx\rvert>1.$ 

[#lem-1] 

Lemma 1 (zur Bernoulli-Ungleichung)

Für $x>-1$ und $n\in\mathbb{N}$ gilt $(1+x)^n\ge1+nx$ .

Beweis. Für $n=1$ steht auf beiden Seiten $1+x$ . Im Schritt $n\to n+1$ multipliziert man mit $1+x>0$ . $\begin{aligned}
(1+x)^{n+1}&=(1+x)^n(1+x)\ge(1+nx)(1+x)\\
&=1+(n+1)x+nx^2\ge1+(n+1)x.
\end{aligned}$  :3

Für $\varepsilon>0$ wähle $n_0$ mit $n_0\varepsilon>1$ . Dann $n\ge n_0\implies n\varepsilon\ge n_0\varepsilon>1\implies\frac1n<\varepsilon.$ Für $0<\lvert q\rvert<1$ schreibe $\lvert q\rvert=1/(1+x)$ mit $x>0$ . $\lvert q^n\rvert=\frac1{(1+x)^n}\le\frac1{1+nx}<\frac1{nx}=\frac1x\cdot\frac1n.$ Die rechte Seite wird kleiner als jedes vorgegebene $\varepsilon>0$ . Für $q=0$ gilt $q^n=0$ für $n\ge1$ .

Lernbeispiel: Bernoulli bei negativem $x$ 

Für $x=-1/4$ , $n=3$ ist $\Bigl(1-\frac14\Bigr)^3=\frac{27}{64}\ \ge\ 1-\frac34=\frac14.$ Der Faktor $1+x=3/4$ im Induktionsschritt ist trotz $x<0$ positiv.

## [#reelle-zahlen-und-vollständigkeit] 1.2 Reelle Zahlen und Vollständigkeit

Die reellen Zahlen sind ein archimedisch angeordneter Körper mit dem Vollständigkeitsaxiom (V). Die Klammern geben an, welche Randpunkte dazugehören. $\begin{aligned}
(a,b)&=\{x:a<x<b\}, & [a,b]&=\{x:a\le x\le b\},\\
(a,b]&=\{x:a<x\le b\}, & [a,b)&=\{x:a\le x<b\},\\
[a,\infty)&=\{x:x\ge a\}, & (-\infty,b]&=\{x:x\le b\}.
\end{aligned}$ 

[#def-4] 

Definition 4 (Vollständigkeitsaxiom (V): Intervallschachtelung)

Sind $I_n=[a_n,b_n]\neq\emptyset$ abgeschlossen, $I_{n+1}\subseteq I_n$ und $\forall\varepsilon>0\ \exists n:\ b_n-a_n<\varepsilon$ , dann gibt es genau ein $s\in\bigcap_n I_n$ . Die Zugehörigkeit zum Schnitt bedeutet $s\in I_n$ für jedes $n$ .

Geschachtelte Intervalle mit gemeinsamem Punkt, etwa $s=\pi$ .

In Mengenschreibweise $\{s\}=\bigcap_{n\ge0}I_n=\{x\in\mathbb{R}:\ \forall n\ge0,\ x\in I_n\}.$ Das entspricht für zwei Mengen der Formel $A\cap B=\{x:x\in A\wedge x\in B\}$ .

[#satz-1.3] 

Satz 1.3 (Positive Wurzeln)

Für $x>0$ und $k\in\mathbb{N}$ existiert genau ein $y>0$ mit $y^k=x$ .

Beweis. Zuerst $x>1$ und $k\ge2$ . Der Fall $k=1$ ist $y=x$ , der Fall $x=1$ ist $y=1$ . Setze $I_0=[1,x]$ . Die Endpunkte erfüllen $1^k=1<x<x^k.$ Für $a>b>0$ gilt $a^2>ab=ba>b^2$ ; ebenso sind die positiven $k$ -ten Potenzen streng monoton.

Sei $I_n=[a_n,b_n]$ bereits gewählt und $a_n^k\le x\le b_n^k$ . Setze $m_n=(a_n+b_n)/2$ . Es gilt die Fallunterscheidung $\begin{aligned}
m_n^k<x&:\quad I_{n+1}=[m_n,b_n],\ a_{n+1}=m_n,\ b_{n+1}=b_n,\\
m_n^k=x&:\quad y=m_n,\\
m_n^k>x&:\quad I_{n+1}=[a_n,m_n],\ a_{n+1}=a_n,\ b_{n+1}=m_n.
\end{aligned}$ In den beiden Fortsetzungsfällen bleibt $a_{n+1}^k\le x\le b_{n+1}^k$ . Falls kein Mittelpunkt die Gleichung löst, gilt $I_0\supseteq I_1\supseteq\cdots,\qquad \lvert I_n\rvert=(x-1)2^{-n},\qquad \bigcap_{n\ge0}I_n=\{y\}\ \text{ nach (V)}.$ Nun $J_n=[a_n^k,b_n^k]$ . Wegen der Monotonie sind auch die $J_n$ ineinander geschachtelt. Aus $1\le a_n\le b_n\le x$ folgt $\begin{aligned}
\lvert J_n\rvert=b_n^k-a_n^k&=(b_n-a_n)\bigl(b_n^{k-1}+b_n^{k-2}a_n+\dots+a_n^{k-1}\bigr)\\
&\le(b_n-a_n)\,kx^{k-1}=kx^{k-1}(x-1)2^{-n}.
\end{aligned}$ Damit ist $(J_n)$ eine Intervallschachtelung. Da $a_n^k\le x\le b_n^k$ , gilt $\bigcap J_n=\{x\}$ . Zugleich $a_n\le y\le b_n\implies a_n^k\le y^k\le b_n^k\implies y^k\in J_n.$ Also $y^k=x$ . Die strikte Monotonie gibt Eindeutigkeit.

Für $0<x<1$ kann man mit $I_0=[x,1]$ beginnen oder die Konstruktion auf $1/x>1$ anwenden. Ist $z^k=1/x$ , so $(1/z)^k=x$ . :3

Lernbeispiel: Die ersten Halbierungen für $\sqrt2$ 

Hier $x=2$ , $k=2$ . Der Vergleich erfolgt jedes Mal mit $2$ .

 $I_n$ 
 $m_n^2$ 
 $I_{n+1}$ 

 $[1,2]$ 
 $(3/2)^2=9/4>2$ 
 $[1,3/2]$ 

 $[1,3/2]$ 
 $(5/4)^2=25/16<2$ 
 $[5/4,3/2]$ 

 $[5/4,3/2]$ 
 $(11/8)^2=121/64<2$ 
 $[11/8,3/2]$ 

 $[11/8,3/2]$ 
 $(23/16)^2=529/256>2$ 
 $[11/8,23/16]$ 

Der gemeinsame Punkt liegt bereits zwischen $1{,}375$ und $1{,}4375$ .

Die beiden Hälften und die Endpunkte.

[#def-5] 

Definition 5 (Schranken)

 $b$ ist obere Schranke von $M\subseteq\mathbb{R}$ , wenn alle $x\in M$ die Ungleichung $x\le b$ erfüllen. Für eine untere Schranke $a$ gilt entsprechend $a\le x$ . Hat $M$ beide Arten von Schranken, heißt $M$ beschränkt.

[#satz-1.4] 

Satz 1.4 (Supremum und Infimum)

Eine nichtleere nach oben beschränkte Menge besitzt eine kleinste obere Schranke $s=\sup M$ . Äquivalent dazu sind $\forall x\in M:\ x\le s,\qquad \forall s'<s\ \exists x\in M:\ x>s'.$ Eine nichtleere nach unten beschränkte Menge besitzt eine größte untere Schranke $i=\inf M$ , mit $i\le x$ für alle $x\in M$ und $\forall i'>i\ \exists x\in M:\ x<i'$ .

Beweis. Beginne mit $I_0=[a_0,b_0]$ . Wähle $b_0$ als obere Schranke und $a_0$ so, dass $\exists x\in M:\ x>a_0$ . Für $m_n=(a_n+b_n)/2$ lautet die Fortsetzung $(a_{n+1},b_{n+1})=\begin{cases}(a_n,m_n),&\text{wenn }m_n\text{ obere Schranke ist},\\(m_n,b_n),&\text{sonst}.\end{cases}$ Damit bleiben $b_n$ obere Schranke und $a_n$ keine obere Schranke. $I_0\supseteq I_1\supseteq\cdots,\qquad b_n-a_n=(b_0-a_0)2^{-n},\qquad \{s\}=\bigcap_nI_n\ \text{ nach (V)}.$ 

 $s$ ist obere Schranke. Angenommen, $x\in M$ und $x>s$ . Wähle $n$ mit $b_n-a_n<x-s$ . Da $a_n\le s\le b_n$ , $0\le b_n-s\le b_n-a_n<x-s\implies b_n<x.$ Das widerspricht $x\le b_n$ .

Jedes $s'<s$ wird von einem Element aus $M$ überschritten. Wähle $n$ mit $b_n-a_n<s-s'$ . Dann $0\le s-a_n\le b_n-a_n<s-s'\implies s'<a_n.$ Weil $a_n$ keine obere Schranke ist, gilt für ein $x\in M$ : $x>a_n>s'$ . Damit erfüllt $s$ genau die zwei geforderten Eigenschaften. Für das Infimum wende das Ergebnis auf $-M$ an und nimm $i=-\sup(-M)$ . :3

[#bem-2] 

Bemerkung 2

Ist $O$ die Menge der oberen Schranken von $M$ , so gilt unter den Voraussetzungen $\sup M=\inf O$ . In den erweiterten reellen Zahlen setzt man $\sup\emptyset=-\infty$ , $\inf\emptyset=+\infty$ . Ohne obere Schranke setzt man $\sup M=+\infty$ , ohne untere Schranke $\inf M=-\infty$ .

Mini-Beispiel. Für $M=(-1,2]$ ist $\inf M=-1$ und $\sup M=2$ . Der Wert $2$ ist das Maximum. Das Infimum liegt außerhalb von $M$ .

[#satz-1.5] 

Satz 1.5 (Äquivalenz zur Intervallschachtelung)

Die Existenz von Supremum und Infimum für die betreffenden nichtleeren beschränkten Mengen ist äquivalent zu (V).

Beweis. Die Richtung von (V) zur Existenz der Schranken ist Satz 1.4. Umgekehrt sei $I_n=[a_n,b_n]$ eine Intervallschachtelung. $I_0\supseteq I_1\supseteq\cdots,\qquad a_0\le a_1\le\cdots,\qquad b_0\ge b_1\ge\cdots.$ Setze $L=\{a_n:n\ge0\},\quad R=\{b_n:n\ge0\},\quad \ell=\sup L,\quad r=\inf R.$ Aus der Schachtelung gilt $a_n\le b_m$ für alle $n,m$ . Jedes $b_m$ ist obere Schranke von $L$ . Daher $\ell\le b_m$ für jedes $m$ , also ist $\ell$ untere Schranke von $R$ und $\ell\le r$ . $\forall n:\ a_n\le\ell\le r\le b_n\implies 0\le r-\ell\le b_n-a_n.$ Für jedes $\varepsilon>0$ gibt es ein $n$ mit $b_n-a_n<\varepsilon$ . Damit $0\le r-\ell<\varepsilon$ für jedes $\varepsilon>0$ , also $r-\ell=0$ . Es folgt $\ell=r\in I_n$ für jedes $n$ . Jedes $x\in\bigcap I_n$ liegt zugleich oberhalb aller $a_n$ und unterhalb aller $b_n$ ; somit $\ell\le x\le r$ und $x=\ell$ . :3

Irrationalität von $\sqrt2$ . Ein angenommener gekürzter Bruch $p/q=\sqrt2$ liefert $p^2=2q^2$ . Daher ist $p$ gerade, $p=2p'$ , und $q^2=2(p')^2$ . Dann ist auch $q$ gerade. Das widerspricht der Teilerfremdheit.

## [#dichtheit-und-mächtigkeit] 1.3 Dichtheit und Mächtigkeit

[#satz-1.6] 

Satz 1.6 (Dichtheit von $\mathbb{Q}$ )

Für $x<y$ gibt es ein $r\in\mathbb{Q}$ mit $x<r<y$ .

Beweis. Sei $x<y$ . Nach Archimedes gibt es $n\in\mathbb{N}$ mit $n(y-x)>1$ . Setze $L=\{k\in\mathbb{Z}:k>nx\}$ . Die Menge ist aufgrund von Archimedes nichtleer und nach unten beschränkt. Satz 1.2 liefert $m=\min L$ . $m\in L,\ m-1\notin L\implies m-1\le nx<m.$ Durch $n>0$ teilen und $n(y-x)>1$ benutzen. $\frac mn-\frac1n\le x<\frac mn,\qquad x<\frac mn\le x+\frac1n<y.$ Also $m/n\in(x,y)\cap\mathbb{Q}$ . :3

Jedes offene Intervall $(a,b)$ ist Vereinigung der darin enthaltenen offenen Intervalle mit rationalen Endpunkten. Für jedes $x\in(a,b)$ wähle $a<r<x<s<b$ mit $r,s\in\mathbb{Q}$ . Die Familie dieser Intervalle ist höchstens abzählbar.

[#def-6] 

Definition 6 (Abzählbarkeit und Vergleich von Mächtigkeiten)

In dieser Terminologie heißt eine Menge abzählbar, wenn eine Bijektion von $\mathbb{N}$ auf sie existiert. Gleiche Mächtigkeit bedeutet die Existenz einer Bijektion. $\lvert A\rvert\le\lvert B\rvert$ bezeichnet die Existenz einer Injektion $A\to B$ .

Abzählung von $\mathbb{Z}$ in der Reihenfolge $0,1,-1,2,-2,3,-3,\dots$ .

Lernbeispiel: Eine rationale Zahl zwischen $0{,}32$ und $0{,}34$ 

Wähle $n=100$ . Dann $n(y-x)=2>1$ und $nx=32$ . Das kleinste ganze $m>32$ ist $33$ . Der Beweis liefert $m/n=0{,}33$ .

[#satz-1.7] 

Satz 1.7 (Schröder–Bernstein)

Aus Injektionen $f:A\to B$ und $g:B\to A$ folgt eine Bijektion $F:A\to B$ .

Beweis. Setze $C_0=A\setminus g(B),\qquad C_{n+1}=g(f(C_n)),\qquad C=\bigcup_{n\ge0}C_n.$ Dann $C=C_0\cup g(f(C)),\qquad A\setminus C\subseteq A\setminus C_0=g(B).$ Somit ist die folgende Abbildung wohldefiniert: $F:A\to B,\qquad F(x)=\begin{cases}f(x),&x\in C,\\ g^{-1}(x),&x\in A\setminus C.\end{cases}$ Auf $C$ ist $F$ injektiv, da $f$ injektiv ist. Auf $A\setminus C$ ist $F$ injektiv, da $g^{-1}$ auf $g(B)$ injektiv ist. Für $x_1\in C$ , $x_2\in A\setminus C$ würde $F(x_1)=F(x_2)$ liefern $f(x_1)=g^{-1}(x_2)\implies x_2=g(f(x_1))\in g(f(C))\subseteq C,$ ein Widerspruch. Also ist $F$ injektiv.

Sei $y\in B$ . Ist $y\in f(C)$ , trifft $F$ den Wert $y$ auf $C$ . Ist $y\notin f(C)$ , gilt $g(y)\in g(B),\qquad g(y)\notin g(f(C))\implies g(y)\notin C_0\cup g(f(C))=C.$ Hier folgt $g(y)\notin g(f(C))$ aus der Injektivität von $g$ . Somit $F(g(y))=g^{-1}(g(y))=y$ . Also ist $F$ surjektiv. :3

Zusammensetzen von $F$ aus $f$ auf $C$ und der Umkehrung von $g$ auf $A\setminus C$ .

Iterationsskizze zu $C_0\xrightarrow{f}f(C_0)\xrightarrow{g}C_1\xrightarrow{f}f(C_1)$ . Die Ovale ordnen die Mengen ihren Bereichen $A$ und $B$ zu.

Die Schreibweise $\lvert A\rvert$ bezeichnet die Kardinalzahl von $A$ . Man schreibt $\lvert A\rvert\le\lvert B\rvert$ , wenn es eine Injektion $A\to B$ gibt. $\aleph_0=\lvert \mathbb{N}\rvert$ ist die kleinste unendliche Kardinalzahl, und $n\mapsto n-1$ zeigt $\lvert \mathbb{N}_0\rvert=\aleph_0$ .

Die Inklusion $\mathbb{Z}\hookrightarrow\mathbb{Q}$ und eine Injektion $\mathbb{Q}\hookrightarrow\mathbb{Z}$ zeigen $\lvert \mathbb{Q}\rvert=\lvert \mathbb{Z}\rvert=\aleph_0$ . Dazu schreibe jeden Bruch eindeutig gekürzt mit positivem Nenner, verschränke die Ziffern von $\lvert m\rvert$ und $n$ vom Einer her und übertrage das Vorzeichen des Zählers. Führende Nullen der Ziffernpaare kann man beim Auslesen ergänzen. Null wird separat auf $0$ abgebildet.

Lernbeispiel: Ziffern eines gekürzten Bruchs verschränken

Für $13/24$ schreibe die Ziffern paarweise vom Einer her. Die Zehner ergeben $12$ , die Einer $34$ . Der Code ist $1234$ . Zum Rücklesen nimmt man $1,3$ für den Zähler und $2,4$ für den Nenner. Für $-13/24$ setzt man das Minuszeichen vor den ganzen Code.

[#satz-1.8] 

Satz 1.8 (Überabzählbarkeit und das Kontinuum)

 $\mathbb{R}$ ist überabzählbar und $\lvert \mathbb{R}\rvert=\lvert [0,1]\rvert=\lvert \{0,1\}^\mathbb{N}\rvert=\lvert \mathcal{P}(\mathbb{N})\rvert$ .

Beweis. Überabzählbarkeit. Angenommen, $x_1,x_2,\dots$ zählen alle reellen Zahlen auf. Beginne mit $I_1=[x_1+1,x_1+2],\qquad x_1\notin I_1.$ Sei $I_n=L_n\cup R_n$ mit der linken und rechten abgeschlossenen Hälfte $L_n,R_n$ . Wähle für $I_{n+1}$ eine Hälfte, in der $x_{n+1}$ nicht liegt. Fällt $x_{n+1}$ auf den gemeinsamen Mittelpunkt, wähle ein abgeschlossenes Randviertel. Dann $I_{n+1}\subseteq I_n,\qquad \lvert I_{n+1}\rvert\le\tfrac12\lvert I_n\rvert,\qquad x_{n+1}\notin I_{n+1}.$ Nach (V) existiert $a\in\bigcap_{n\ge1}I_n$ . Wegen $a\in I_n$ und $x_n\notin I_n$ gilt $a\neq x_n$ für alle $n$ . Das widerspricht der angenommenen Aufzählung.

 $[0,1]$ und $\mathbb{R}$ . Die eine Injektion ist $[0,1]\hookrightarrow\mathbb{R}$ . Für die andere Richtung schreibt man $g:\mathbb{R}\to[0,1],\qquad g(x)=\begin{cases}\dfrac1{2(1+x)},&x\ge0,\\[2mm] \dfrac12+\dfrac1{2(1-x)},&x<0.\end{cases}$ Der erste Zweig trifft $(0,1/2]$ , der zweite $(1/2,1)$ . Beide Zweige sind für sich injektiv. Nach Satz 1.7 gilt $\lvert [0,1]\rvert=\lvert \mathbb{R}\rvert$ .

Binärintervalle. Ordne $x\in[0,1]$ eine Bitfolge $(a_1,a_2,\dots)$ zu. Halbiere fortgesetzt, links bedeutet $a_j=0$ , rechts $a_j=1$ . $S_n=\sum_{j=1}^n\frac{a_j}{2^j},\qquad x\in[S_n,S_n+2^{-n}].$ Am gemeinsamen Mittelpunkt wähle rechts. Damit ist die Darstellung dyadischer Zahlen unter $1$ abbrechend, und $1$ entspricht lauter Einsen. Die Intervalle haben Längen $2^{-n}$ , also gehört zu denselben Ziffern höchstens ein $x$ . Dies gibt die Injektion $[0,1]\to\{0,1\}^\mathbb{N}$ .

Ternärintervalle. Für die Rückrichtung sei $(a_j)\in\{0,1\}^\mathbb{N}$ . Die Ternärziffern sind $2a_j$ . Die beiden Endpunkte lassen sich schreiben als $T_n=\sum_{j=1}^n\frac{2a_j}{3^j},\qquad J_n=[T_n,\,T_n+2\cdot3^{-n}].$ Es gilt $T_{n+1}\ge T_n$ und $T_{n+1}+2\cdot3^{-(n+1)}=T_n+(2a_{n+1}+2)3^{-(n+1)}\le T_n+4\cdot3^{-(n+1)}\le T_n+2\cdot3^{-n}.$ Damit $J_{n+1}\subseteq J_n$ . Die Längen gehen gegen $0$ . Der gemeinsame Punkt ist $\sum_{j=1}^\infty\frac{2a_j}{3^j}\in\Bigl[0,\sum_{j=1}^\infty\frac2{3^j}\Bigr]=[0,1].$ Weichen zwei Bitfolgen erstmals beim Index $j$ ab, so ist der Betrag der Differenz der beiden Grenzwerte mindestens $2\cdot3^{-j}-\sum_{r=j+1}^\infty2\cdot3^{-r}=2\cdot3^{-j}-3^{-j}=3^{-j}>0.$ Die Zuordnung ist injektiv. Satz 1.7 ergibt die Gleichmächtigkeit.

Schließlich entspricht eine Funktion $a:\mathbb{N}\to\{0,1\}$ bijektiv der Menge $\{j:a_j=1\}\subseteq\mathbb{N}$ . Die Rückrichtung ordnet einer Teilmenge ihre Indikatorfunktion zu. Also $\lvert \{0,1\}^\mathbb{N}\rvert=\lvert \mathcal{P}(\mathbb{N})\rvert$ . :3

[#bem-3] 

Bemerkung 3 (Kontinuum)

Die Mächtigkeit des Kontinuums ist $\mathfrak c=\lvert \mathbb{R}\rvert>\aleph_0$ . Die Kontinuumshypothese lautet $\mathfrak c=\aleph_1$ . Unter der üblichen Konsistenzannahme ist sie unabhängig von ZFC. Die abzählbare Teilmenge $\mathbb{Q}$ bleibt in der überabzählbaren Menge $\mathbb{R}$ dicht.

Offene Intervalle mit rationalen Endpunkten.  $(a,b)=\bigcup_{\substack{r,s\in\mathbb{Q}\\ a\le r<s\le b}}(r,s).$ Für jede Paarung in der Vereinigung gilt $(r,s)\subseteq(a,b)$ . Zu $x\in(a,b)$ liefert die Dichtheit rationale Zahlen $a<r<x<s<b$ , also $x\in(r,s)$ . Die Vereinigung ist höchstens abzählbar, weil $\mathbb{Q}^2$ abzählbar ist.

[#bem-4] 

Bemerkung 4 (Ergänzung)

Die tatsächliche Restziffernsumme ab $n+1$ ist höchstens $3^{-n}$ . Mit den engeren Intervallen $[T_n,T_n+3^{-n}]$ erhält man denselben Punkt. Einzelne Intervalle $J_n$ dürfen über $1$ hinausragen.

Lernbeispiel: Binärziffern und Schachtelung

Für $x=5/8$ wählt man rechts, links, rechts. Die Ziffern sind $101$ . Es gilt $S_3=1/2+0/4+1/8=5/8$ und $I_3=[5/8,6/8]$ . An diesem linken Rand lassen sich die weiteren Ziffern als Nullen wählen.

## [#komplexe-zahlen] 1.4 Komplexe Zahlen

Quadratische Ergänzung und imaginäre Einheit. Für $ax+b=0$ und $a\neq0$ ist $x=-b/a$ . Für eine normierte quadratische Gleichung schreibt man $\begin{aligned}
x^2+px+q=0&\iff\Bigl(x+\frac p2\Bigr)^2+q-\Bigl(\frac p2\Bigr)^2=0\\
&\iff\Bigl(x+\frac p2\Bigr)^2=\Bigl(\frac p2\Bigr)^2-q.
\end{aligned}$ Ist $p^2/4-q\ge0$ , ergibt sich $x=-\frac p2\pm\sqrt{\frac{p^2}4-q}.$ Ist $p^2/4-q<0$ , hat die Gleichung keine reelle Lösung. Für $y>0$ benötigt man für $-y$ eine Zahl, deren Quadrat $-y$ ist. Mit der imaginären Einheit $i$ gilt $i^2=-1,\qquad(\pm i)^2=-1,\qquad(\pm i\sqrt y)^2=-y.$ Aus reellen Zahlen und $i$ entstehen mit $+,-,\cdot$ die Elemente $a+bi$ von $\mathbb{R}[i]$ .

[#def-7] 

Definition 7 (Komplexe Zahlen)

 $\mathbb{C}=\{a+bi:a,b\in\mathbb{R}\}$ . Für $z=a+bi$ sind $a=\operatorname{Re}z$ und $b=\operatorname{Im}z$ . Die Rechenregeln lauten $\begin{aligned}
(a+bi)+(c+di)&=(a+c)+(b+d)i,\\
(a+bi)(c+di)&=(ac-bd)+(ad+bc)i.
\end{aligned}$ Die konjugierte Zahl ist $\overline{z}=a-bi$ .

Die ausmultiplizierte Produktrechnung benutzt $i^2=-1$ : $(a+bi)(c+di)=ac+adi+bci+bdi^2=(ac-bd)+(ad+bc)i.$ Für das Körperaxiom M4 gilt die folgende Rechnung. $\begin{aligned}
z\overline{z}&=(a+bi)(a-bi)=a^2-abi+abi-b^2i^2=a^2+b^2,\\
wz=1&\implies wz\overline{z}=\overline{z}\implies w(a^2+b^2)=a-bi,\\
z^{-1}&=\frac{\overline{z}}{a^2+b^2}=\frac a{a^2+b^2}-\frac b{a^2+b^2}\,i\qquad(z\neq0).
\end{aligned}$ $\mathbb{C}$ erfüllt A1–A4, M1–M4 und D und ist somit ein Körper. Eine Körperordnung würde $z^2\ge0$ für jedes $z\in\mathbb{C}$ erzwingen. Wegen $i^2=-1<0$ ist das unmöglich. Die Konjugation ist ein Körperautomorphismus mit $\overline{z+w}=\overline{z}+\overline{w},\qquad\overline{zw}=\overline{z}\,\overline{w},\qquad\overline{\overline{z}}=z,\qquad z=\overline{z}\iff z\in\mathbb{R}.$ 

Komplexe Konjugation als Spiegelung an der reellen Achse.

Komplexe Quadratwurzeln. Für $w=a+bi$ und $z=x+yi$ liefert $z^2=w$ $x^2-y^2+2xyi=a+bi\implies x^2-y^2=a,\quad 2xy=b.$ Multipliziere mit der konjugierten Gleichung. $\begin{aligned}
z^2\,\overline{z}^{\,2}&=w\overline{w}=a^2+b^2,\\
(z\overline{z})^2&=(x^2+y^2)^2=a^2+b^2,\\
x^2+y^2&=\sqrt{a^2+b^2}.
\end{aligned}$ Durch Addieren und Subtrahieren folgt $x^2=\frac{a+\sqrt{a^2+b^2}}2,\qquad y^2=\frac{-a+\sqrt{a^2+b^2}}2.$ Beide rechten Seiten sind nichtnegativ. Ziehe die Wurzeln und wähle die Vorzeichen so, dass $2xy=b$ . Dies ist möglich, weil $4x^2y^2=(a^2+b^2)-a^2=b^2$ . Für $w\neq0$ ergeben sich zwei entgegengesetzte Wurzeln, für $w=0$ die doppelte Wurzel $0$ . Entsprechend erhält man aus der quadratischen Ergänzung die beiden komplexen Lösungen mit Vielfachheit.

Lernbeispiel: $\sqrt{3+4i}$ ausrechnen

 $\sqrt{3^2+4^2}=5$ , daher $x^2=(5+3)/2=4$ , $y^2=(5-3)/2=1$ . Aus $2xy=4$ müssen $x,y$ dasselbe Vorzeichen haben. Die Wurzeln sind $2+i$ und $-2-i$ , denn $(2+i)^2=4-1+4i$ .

Dritte Einheitswurzeln. Aus $x^3-1=(x-1)(x^2+x+1)$ erhält man $1,\zeta,\overline{\zeta}$ mit $\zeta=(-1+i\sqrt3)/2$ und $\overline{\zeta}=\zeta^2$ .

Die dritten Einheitswurzeln bilden ein gleichseitiges Dreieck.

[#def-8] 

Definition 8 (Betrag in $\mathbb{C}$ )

Für $z=x+iy$ ist $\lvert z\rvert=\sqrt{z\overline{z}}=\sqrt{x^2+y^2}.$ 

Aus der Formel folgt $\lvert z\rvert=0\iff z=0$ . Wegen $(zw)\,\overline{zw}=z\overline{z}\,w\overline{w}$ gilt $\lvert zw\rvert=\lvert z\rvert\lvert w\rvert$ . Für die Dreiecksungleichung rechnet man quadratisch. $\begin{aligned}
\lvert z+w\rvert^2&=(z+w)(\overline{z}+\overline{w})\\
&=z\overline{z}+w\overline{w}+z\overline{w}+\overline{z}\,w\\
&=\lvert z\rvert^2+\lvert w\rvert^2+2\operatorname{Re}(z\overline{w})\\
&\le\lvert z\rvert^2+\lvert w\rvert^2+2\lvert z\rvert\lvert w\rvert=(\lvert z\rvert+\lvert w\rvert)^2.
\end{aligned}$ Der vorletzte Schritt benutzt $\operatorname{Re}(z\overline{w})\le\lvert \operatorname{Re}(z\overline{w})\rvert\le\lvert z\overline{w}\rvert=\lvert z\rvert\lvert \overline{w}\rvert=\lvert z\rvert\lvert w\rvert.$ Beide Seiten sind nichtnegativ, also $\lvert z+w\rvert\le\lvert z\rvert+\lvert w\rvert$ .

Kubische Gleichung nach Cardano. Gegeben sei $x^3+ax^2+bx+c=0$ . Die Substitution $x=y-a/3$ ergibt $x^2=y^2-\frac{2a}3y+\frac{a^2}9,\qquad x^3=y^3-ay^2+\frac{a^2}3y-\frac{a^3}{27}.$ Einsetzen und nach Potenzen von $y$ ordnen: $\begin{aligned}
0&=y^3-ay^2+\frac{a^2}3y-\frac{a^3}{27}+ay^2-\frac{2a^2}3y+\frac{a^3}9+by-\frac{ab}3+c\\
&=y^3+\underbrace{\Bigl(b-\frac{a^2}3\Bigr)}_{p}y+\underbrace{\Bigl(\frac{2a^3}{27}-\frac{ab}3+c\Bigr)}_{q}.
\end{aligned}$ Setze $y=u+v$ . Dann $\begin{aligned}
0&=(u+v)^3+p(u+v)+q\\
&=u^3+v^3+3uv(u+v)+p(u+v)+q\\
&=u^3+v^3+(3uv+p)(u+v)+q.
\end{aligned}$ Wähle $3uv+p=0$ und $u^3+v^3=-q$ . Dadurch sind Summe und Produkt von $u^3,v^3$ bekannt: $u^3+v^3=-q,\qquad u^3v^3=(uv)^3=-\Bigl(\frac p3\Bigr)^3.$ Also $(z-u^3)(z-v^3)=z^2-(u^3+v^3)z+u^3v^3=z^2+qz-\Bigl(\frac p3\Bigr)^3.$ Mit $\Delta=(q/2)^2+(p/3)^3$ liefert die quadratische Formel $u^3=-\frac q2+\sqrt\Delta,\qquad v^3=-\frac q2-\sqrt\Delta.$ Kopple die Kubikwurzeln durch $uv=-p/3$ . Bei $u\neq0$ kann man nach Wahl von $u$ den Wert $v=-p/(3u)$ setzen. Falls $u^3=0$ und $v^3\neq0$ , setzt man $u=0$ und wählt eine Kubikwurzel von $v^3$ . Verschwinden beide, so gilt $p=q=0$ und $y=0$ ist dreifache Wurzel.

Mit der dritten Einheitswurzel $\zeta$ und $\zeta\overline{\zeta}=1$ schreibt man $y_1=u+v,\qquad y_2=\zeta u+\overline{\zeta }v,\qquad y_3=\overline{\zeta }u+\zeta v,\qquad x_j=y_j-\frac a3.$ Bei reellen Koeffizienten und $\Delta\ge0$ können reelle Kubikwurzeln gewählt werden. Für $\Delta<0$ treten bei drei verschiedenen reellen Wurzeln komplexe Zwischenwerte auf (casus irreducibilis).

Lernbeispiel: Cardano an $y^3+3y-4=0$ 

 $p=3$ , $q=-4$ , $\Delta=2^2+1=5$ . Für $u=\sqrt[3]{2+\sqrt5}$ und $v=\sqrt[3]{2-\sqrt5}$ gilt $uv=-1$ und $u^3+v^3=4$ . Damit erfüllt $y=u+v$ die Gleichung. Durch Substitution sieht man auch $y=1$ . Die Division $y^3+3y-4=(y-1)(y^2+y+4)$ zeigt, dass dies die einzige reelle Lösung ist, also $u+v=1$ .

## [#polynome-und-der-binomische-lehrsatz] 1.5 Polynome und der binomische Lehrsatz

Eine Funktion $f:X\to\mathbb{R}$ ist reellwertig, eine Funktion $f:X\to\mathbb{C}$ komplexwertig. Summe und Produkt sind punktweise definiert, und $(f/g)(x)=f(x)/g(x)$ ist an Stellen mit $g(x)\neq0$ definiert.

Polynomring.  $\mathbb{R}[x]$ besteht aus endlichen Summen $\sum_{k=0}^na_kx^k$ . Für $a_n\neq0$ ist $n$ der Grad. Beim Multiplizieren erhält man den Koeffizienten zu $x^k$ durch Summieren aller $a_jb_\ell$ mit $j+\ell=k$ . Für $k=2$ ist er $a_0b_2+a_1b_1+a_2b_0$ .

An einer festen Stelle $x$ werden die Funktionswerte verrechnet: $(f\pm g)(x)=f(x)\pm g(x),\qquad(fg)(x)=f(x)g(x),\qquad(f/g)(x)=\frac{f(x)}{g(x)}\ \ (g(x)\neq0).$ Der Ring $\mathbb{R}[x]$ entsteht aus $\mathbb{R}$ und der Unbestimmten $x$ durch $+,-,\cdot$ . Hier gelten A1–A4, M1–M3 und D. Die ersten Koeffizienten im Produkt sind $p(x)q(x)=a_0b_0+(a_0b_1+a_1b_0)x+(a_0b_2+a_1b_1+a_2b_0)x^2+\cdots.$ In jedem Summanden zum Koeffizienten vor $x^2$ ist die Summe der Indizes gleich $2$ .

Satz (Division mit Rest)

Für $q\neq0$ gibt es eindeutig $d,r$ mit $p=dq+r$ und $r=0$ oder $\deg r<\deg q$ .

Beweis. Fixiere $q(x)=b_0+\dots+b_mx^m$ , $b_m\neq0$ . Induktion nach $n=\deg p$ .

Ist $p=0$ oder $\deg p<m$ , setze $d=0$ , $r=p$ . Für $n=m$ sei $d=a_m/b_m$ . Dann heben sich in $p-\frac{a_m}{b_m}q=a_mx^m+\cdots-\frac{a_m}{b_m}b_mx^m-\cdots$ die Terme vom Grad $m$ auf, und der Rest hat Grad $<m$ oder ist null.

Sei $n>m$ und die Aussage für kleinere Grade bewiesen. Subtrahiere das passende Vielfache, damit der führende Term verschwindet: $p_1=p-\frac{a_n}{b_m}x^{n-m}q,\qquad\deg p_1<n\ \text{ oder }\ p_1=0.$ Nach Induktionsannahme $p_1=\tilde dq+r$ , $r=0$ oder $\deg r<m$ . Folglich $p=\Bigl(\tilde d+\frac{a_n}{b_m}x^{n-m}\Bigr)q+r.$ Sind $dq+r=d'q+r'$ zwei Zerlegungen, dann $(d-d')q=r'-r.$ Für $d\neq d'$ ist die linke Seite von null verschieden mit Grad mindestens $m$ , während rechts der Grad kleiner als $m$ ist oder die Seite null ist. Damit $d=d'$ und $r=r'$ . :3

Lernbeispiel: Schriftliche Polynomdivision

Die Analogie lautet $23=5\cdot4+3$ mit den Rollen $p=dq+r$ . Gegeben seien $p=5x^4+7x^3-2x+5$ und $q=x^2-7x+3$ . $\begin{aligned}
5x^4/x^2&=5x^2, & 5x^2q&=5x^4-35x^3+15x^2,\\
p-5x^2q&=42x^3-15x^2-2x+5,\\
42x^3/x^2&=42x, & 42xq&=42x^3-294x^2+126x,\\
(p-5x^2q)-42xq&=279x^2-128x+5,\\
279x^2/x^2&=279, & 279q&=279x^2-1953x+837,\\
(p-5x^2q-42xq)-279q&=1825x-832.
\end{aligned}$ $d=5x^2+42x+279,\qquad r=1825x-832,\qquad\deg r<\deg q.$ 

Einsetzhomomorphismus. Zur Stelle $\alpha$ gehört $x\mapsto\alpha$ , $p\mapsto p(\alpha)$ . Er erfüllt $(pq)(\alpha)=p(\alpha)q(\alpha),\qquad(p\pm q)(\alpha)=p(\alpha)\pm q(\alpha).$ Auch in Polynome mit reellen Koeffizienten kann man komplexe $\alpha$ einsetzen.

Nullstellen und Vielfachheit. Bei Division durch $x-\alpha$ ist der Rest konstant und wegen Einsetzen gleich $p(\alpha)$ . Daher gilt $p(\alpha)=0$ genau dann, wenn $x-\alpha$ ein Faktor ist. Jede weitere Division durch einen solchen Faktor vermindert den Grad um eins. Die Vielfachheit ist die Anzahl der nacheinander möglichen Abspaltungen desselben Faktors. Ein von null verschiedenes Polynom vom Grad $n$ hat höchstens $n$ Nullstellen mit Vielfachheit. Stimmen zwei Polynome vom Grad höchstens $n$ an $n+1$ verschiedenen Stellen überein, ist ihre Differenz das Nullpolynom.

Satz (Fundamentalsatz der Algebra)

Über $\mathbb{C}$ hat jedes Polynom vom Grad $n\ge1$ genau $n$ Wurzeln mit Vielfachheit. Die vollständige Zerlegung hat die Form $p(x)=a_n\prod_{j=1}^s(x-\beta_j)^{k_j}\quad\text{mit paarweise verschiedenen }\beta_j.$ 

Der Beweis folgt später. Bei reellen Koeffizienten gilt $p(\overline{z})=\overline{p(z)}$ . Durch Konjugieren der Koeffizienten sieht man, dass $\overline{z}$ dieselbe Vielfachheit wie $z$ hat.

Abspalten einer Nullstelle.  $\begin{aligned}
p(x)&=q(x)(x-\alpha)+r,\qquad r\text{ konstant},\\
p(\alpha)&=q(\alpha)(\alpha-\alpha)+r=r,\\
p(\alpha)=0&\iff r=0\iff(x-\alpha)\mid p.
\end{aligned}$ Für den nächsten Faktor schreibt man $p_2(x)=(x-\alpha_2)p_3(x)$ , wobei $p_2=q$ und $p_2(\alpha_2)=0$ . Jede Abspaltung senkt den Grad um eins. Bei reellen $a_j$ gilt $p(\overline{\alpha})=\sum_{j=0}^na_j\overline{\alpha}^{\,j}=\overline{\sum_{j=0}^na_j\alpha^j}=\overline{p(\alpha)}.$ Hat $p=(x-\alpha)^kr(x)$ mit $r(\alpha)\neq0$ reelle Koeffizienten, ergibt die Konjugation der Koeffizienten $p=(x-\overline{\alpha})^k\,\overline{r}(x)$ und $\overline{r}(\overline{\alpha})=\overline{r(\alpha)}\neq0$ . Also ist auch die Vielfachheit gleich.

Lernbeispiel: Eine doppelte Nullstelle erkennen

 $x^3-3x+2=(x-1)(x^2+x-2)=(x-1)^2(x+2)$ . $\alpha=1$ kann zweimal abgespalten werden und $\alpha=-2$ einmal.

Satz (Binomischer Lehrsatz)

 $(1+x)^n=\sum_{k=0}^n\binom nk x^k$ .

Beweis. Bei der Ausmultiplikation wählt man $k$ verschiedene Faktoren für den Beitrag $x$ . Es gibt $n(n-1)\cdots(n-k+1)$ geordnete Auswahlen und $k!$ Reihenfolgen pro Teilmenge. Somit $\binom nk=n!/[k!(n-k)!]$ .

Für die Induktion ist $n=0$ der Anfang. Multipliziere im Schritt mit $1+x$ . Die zweite Summe wird mit $\ell=k+1$ umindiziert. $\begin{aligned}
(1+x)^{n+1}&=\Bigl(\sum_{k=0}^n\binom nkx^k\Bigr)(1+x)\\
&=\sum_{k=0}^n\binom nkx^k+\sum_{k=0}^n\binom nkx^{k+1}\\
&=\sum_{\ell=0}^n\binom n\ell x^\ell+\sum_{\ell=1}^{n+1}\binom n{\ell-1}x^\ell\\
&=1+\sum_{\ell=1}^n\Bigl[\binom n\ell+\binom n{\ell-1}\Bigr]x^\ell+x^{n+1}.
\end{aligned}$ Für $1\le\ell\le n$ klammert man aus: $\begin{aligned}
\binom n\ell+\binom n{\ell-1}&=\frac{n(n-1)\cdots(n-\ell+2)}{(\ell-1)!}\Bigl(\frac{n-\ell+1}\ell+1\Bigr)\\
&=\frac{(n+1)n(n-1)\cdots(n-\ell+2)}{\ell!}=\binom{n+1}\ell.
\end{aligned}$ Für $\ell=1$ ist das ausgeklammerte Zählerprodukt leer und gleich $1$ . Die Skizze gibt dieselbe Identität kombinatorisch. :3

Pascal-Identität durch Aufteilen danach, ob $n+1$ gewählt wird.

Satz (Vandermonde-Identität)

Für $m,n,k\in\mathbb{N}_0$ gilt $\binom{m+n}k=\sum_{\ell=0}^k\binom m\ell\binom n{k-\ell}.$ 

Beweis. Vergleiche den Koeffizienten von $x^k$ in $(1+x)^m(1+x)^n=(1+x)^{m+n}$ . Mit $\ell+r=k$ folgt die Behauptung; unmögliche Wahlen geben null. Die Zeichnung stellt eine Auswahl von $\ell$ Kugeln aus $m$ und $k-\ell$ Kugeln aus $n$ dar. :3

Eine Auswahl aus beiden Gruppen hat insgesamt $k$ Elemente.

Im Koeffizientenvergleich steht die gesamte Doppelsumme: $\begin{aligned}
(1+x)^m(1+x)^n&=\sum_{\ell=0}^m\sum_{r=0}^n\binom m\ell\binom nrx^{\ell+r}\\
&=\sum_{k=0}^{m+n}x^k\sum_{\ell+r=k}\binom m\ell\binom nr\\
&=\sum_{k=0}^{m+n}x^k\sum_{\ell=0}^k\binom m\ell\binom n{k-\ell}.
\end{aligned}$ Andererseits ist der Koeffizient vor $x^k$ in $(1+x)^{m+n}$ gleich $\binom{m+n}k$ .

[#def-9] 

Definition 9 (Binomialkoeffizient für $s\in\mathbb{C}$ )

Für $s\in\mathbb{C}$ definiert man $\binom s0=1,\qquad\binom sk=\frac{s(s-1)\cdots(s-k+1)}{k!}\quad(k\ge1).$ 

Es gilt dieselbe Vandermonde-Identität für $s,t\in\mathbb{C}$ . Bei festem natürlichem $m$ sind beide Seiten Polynome in $s$ . Ihre Übereinstimmung auf allen natürlichen Zahlen macht die Differenz zum Nullpolynom. Danach fixiert man ein beliebiges $s$ und wendet denselben Schluss in der zweiten Variablen an.

Die Fortsetzung lässt sich mit den Polynomnamen $p_1,p_2,q_1,q_2$ schreiben: $\begin{aligned}
p_1(s)&=\sum_{\ell=0}^k\binom m\ell\binom s{k-\ell}, & p_2(s)&=\binom{m+s}k,\\
q_1(t)&=\sum_{\ell=0}^k\binom t\ell\binom s{k-\ell}, & q_2(t)&=\binom{s+t}k.
\end{aligned}$ Zuerst ist $m\in\mathbb{N}$ fest. Weil $p_1(n)=p_2(n)$ für alle $n\in\mathbb{N}$ , gilt $p_1=p_2$ . Dann ist $s\in\mathbb{C}$ fest. Der erste Schritt gibt $q_1(m)=q_2(m)$ für alle $m\in\mathbb{N}$ . Damit $q_1=q_2$ und nach Umindizieren $\binom{s+t}k=\sum_{\ell=0}^k\binom s\ell\binom t{k-\ell}\qquad(s,t\in\mathbb{C}).$ 

Lernbeispiel: Zwei Kugeln aus zwei Gruppen

Für $m=2$ , $n=3$ , $k=2$ gibt es $\binom20\binom32+\binom21\binom31+\binom22\binom30=3+6+1=10=\binom52.$ Die drei Beiträge $3,6,1$ zählen null, eine bzw. zwei Kugeln aus der ersten Gruppe.

## [#rationale-funktionen-und-partialbrüche] 1.6 Rationale Funktionen und Partialbrüche

Eine rationale Funktion $p/q$ ist definiert, wo $q(x)\neq0$ . Zuerst spaltet die Polynomdivision den Polynomanteil $d$ ab. Es bleibt ein echter Bruch $r/q$ mit $\deg r<\deg q$ oder $r=0$ .

[#satz-1.9] 

Satz 1.9 (Partialbruchzerlegung)

Sei $q(x)=\prod_{j=1}^s(x-\beta_j)^{k_j}$ normiert, mit paarweise verschiedenen $\beta_j$ . Dann gilt für den echten Bruch $\frac{p(x)}{q(x)}=\sum_{j=1}^s\sum_{\ell=1}^{k_j}\frac{A_{j,\ell}}{(x-\beta_j)^\ell}.$ 

Beweis. Induktion über $n=\deg q$ . Für $n=1$ gilt $q=x-\beta_1$ und $p$ ist konstant. Sei jetzt $n>1$ . $q(x)=(x-\beta_1)^{k_1}\tilde q(x),\qquad\tilde q(\beta_1)\neq0,\qquad C=\frac{p(\beta_1)}{\tilde q(\beta_1)}.$ Dann lautet die Abspaltung $\frac pq-\frac C{(x-\beta_1)^{k_1}}=\frac{p-C\tilde q}{(x-\beta_1)^{k_1}\tilde q},\qquad(p-C\tilde q)(\beta_1)=0.$ Somit $p-C\tilde q=(x-\beta_1)p_1$ . Nach Kürzen bleibt $\frac pq=\frac C{(x-\beta_1)^{k_1}}+\frac{p_1}{(x-\beta_1)^{k_1-1}\tilde q}.$ Der neue Nenner hat Grad $n-1$ . Weil $\deg(p-C\tilde q)<n$ , gilt $p_1=0$ oder $\deg p_1<n-1$ . Auf diesen echten Bruch wendet man die Induktionsannahme an. Die Bestimmung des höchsten Polterms durch Multiplikation mit $(x-\beta_1)^{k_1}$ und Einsetzen von $\beta_1$ zeigt nach demselben Schritt auch Eindeutigkeit. :3

Bei reellen Ausgangskoeffizienten sind die Koeffizienten an reellen Polen reell. An konjugierten Polen gehören zu gleicher Potenz konjugierte Koeffizienten. $\begin{aligned}
\frac{x+3}{(x-1)(x-2)}&=-\frac4{x-1}+\frac5{x-2},\\
\frac{3x^2-7x+5}{(x+1)(x-2)(x+3)}&=-\frac5{2(x+1)}+\frac1{5(x-2)}+\frac{53}{10(x+3)},\\
\frac{3x+2}{(x+1)^2}&=\frac3{x+1}-\frac1{(x+1)^2}.
\end{aligned}$ 

Erstes Originalbeispiel.  $\begin{aligned}
\frac{x+3}{(x-1)(x-2)}&=\frac A{x-1}+\frac B{x-2},\\
x+3&=A(x-2)+B(x-1)=(A+B)x-2A-B,\\
A+B&=1,\quad-2A-B=3,\\
-A&=4,\quad A=-4,\quad B=5.
\end{aligned}$ 

Drei einfache Faktoren. Multipliziere mit $q=(x+1)(x-2)(x+3)$ . Für $p=3x^2-7x+5$ gilt $p=A(x-2)(x+3)+B(x+1)(x+3)+D(x+1)(x-2).$ $\begin{aligned}
x=-1&:\ 15=-6A\ \Rightarrow\ A=-5/2,\\
x=2&:\ 3=15B\ \Rightarrow\ B=1/5,\\
x=-3&:\ 53=10D\ \Rightarrow\ D=53/10.
\end{aligned}$ 

Doppelter Faktor.  $3x+2=3(x+1)-1\implies\frac{3x+2}{(x+1)^2}=\frac3{x+1}-\frac1{(x+1)^2}.$
