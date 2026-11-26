import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Calcolo mentale',
    aritmetica: 'Aritmetica',
    fracciones: 'Frazioni e proporzioni',
    algebra: 'Algebra',
    funciones: 'Funzioni',
    geometria: 'Geometria',
    probabilidad: 'Probabilità e statistica',
    calculo: 'Analisi',
    lineal: 'Algebra lineare',
    logica: 'Logica e matematica discreta',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Somme e sottrazioni a mente',
      teoria: [
        "A mente non si somma in colonna: si scompone il secondo numero in centinaia, decine e unità e si somma a pezzi, dal più grande al più piccolo.",
        "Un altro trucco è arrotondare: per sommare 49, somma 50 e togli 1. L'importante è non tenere in memoria più di un numero alla volta.",
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Calcola $67 + 25$ a mente.',
        pasos: [{ texto: 'Scomponi 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Tabelline',
      teoria: [
        "Le tabelline sono la base di tutto il calcolo mentale. Se una non viene a memoria, ricostruiscila da una facile: quelle del 5 e del 10 non sbagliano quasi mai.",
        'Scomponi il fattore: $7 \\times 8$ è $7 \\times 5 + 7 \\times 3$. E per quelle dall\'11 al 15, $13 \\times 6$ è $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Calcola $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ e $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Trucchi per moltiplicare',
      teoria: [
        'Alcuni numeri nascondono scorciatoie. Per 5 è per 10 e la metà; per 9 è per 10 meno una volta il numero; per 25 è per 100 diviso 4; per 99 è per 100 meno una volta il numero.',
        "Per 11, con un numero di due cifre: si sommano le cifre e il risultato va in mezzo. $36 \\times 11$: $3 + 6 = 9$, quindi fa 396. Se la somma supera 9, si riporta 1 sulla prima cifra.",
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Calcola $48 \\times 25$.',
        pasos: [{ texto: 'Per 100: $4800$.' }, { texto: 'Diviso 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Percentuali a mente',
      teoria: [
        "Il 10% è spostare la virgola di un posto a sinistra, e il 50% è la metà. Quasi ogni percentuale si costruisce con questi due pezzi.",
        "Il 5% è la metà del 10%; il 20% è il doppio del 10%; il 15% è 10% + 5%; il 25% è un quarto; il 75% è 50% + 25%.",
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'Quanto fa una mancia del 15% su 240?',
        pasos: [{ texto: '10%: $24$. 5%: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: "Ordine delle operazioni",
      teoria: [
        "Quando un'espressione mescola più operazioni, non si calcola semplicemente da sinistra a destra: c'è un ordine concordato perché tutti arrivino allo stesso risultato.",
        "Prima le parentesi, poi potenze e radici, quindi moltiplicazioni e divisioni, e infine addizioni e sottrazioni. Tra operazioni dello stesso livello si procede da sinistra a destra.",
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Calcola $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Potenza: $2^2 = 4$.' }, { texto: 'Moltiplicazione: $4 \\times 4 = 16$.' }, { texto: 'Addizione: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Divisibilità e numeri primi',
      teoria: [
        "Un numero primo è divisibile solo per 1 e per sé stesso: 2, 3, 5, 7, 11… Ogni intero maggiore di 1 si può scrivere, in un solo modo, come prodotto di numeri primi.",
        "Da questa scomposizione si ottengono il massimo comune divisore (i fattori comuni con l'esponente minore) e il minimo comune multiplo (tutti i fattori con l'esponente maggiore).",
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Trova $\\gcd(12, 18)$ e $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Scomponi: $12 = 2^2 \\cdot 3$ e $18 = 2 \\cdot 3^2$.' },
          { texto: "Comuni con l'esponente minore: $\\gcd = 2 \\cdot 3 = 6$." },
          { texto: "Tutti con l'esponente maggiore: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$." },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Potenze e radici',
      teoria: [
        "Una potenza è una moltiplicazione ripetuta: $a^n$ moltiplica la base $a$ per sé stessa $n$ volte. La radice quadrata fa il contrario: cerca il numero che, al quadrato, dà il radicando.",
        "Con la stessa base, moltiplicando si sommano gli esponenti e dividendo si sottraggono. Elevando una potenza a un'altra, gli esponenti si moltiplicano.",
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Semplifica $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Moltiplicare somma: $x^{5+3} = x^8$.' }, { texto: 'Dividere sottrae: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Notazione scientifica',
      teoria: [
        "Serve a scrivere numeri molto grandi o molto piccoli senza una fila di zeri: un numero tra 1 e 10 moltiplicato per una potenza di 10.",
        "L'esponente conta di quanti posti si è spostata la virgola: positivo se il numero è grande, negativo se è minore di 1. Per moltiplicare si moltiplicano i numeri e si sommano gli esponenti.",
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Scrivi $0.00052$ in notazione scientifica.',
        pasos: [{ texto: 'La virgola si sposta di 4 posti a destra fino a $5.2$.' }, { texto: 'Esponente negativo: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Operazioni con le frazioni',
      teoria: [
        "Una frazione $\\frac{a}{b}$ sono $a$ parti di un intero diviso in $b$. Si semplifica dividendo sopra e sotto per lo stesso numero.",
        "Per sommare o sottrarre serve un denominatore comune. Per moltiplicare, numeratore per numeratore e denominatore per denominatore. Per dividere si moltiplica per la frazione capovolta.",
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Calcola $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Denominatore comune 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Somma i numeratori: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Numeri decimali',
      teoria: [
        "Un decimale è un altro modo di scrivere una frazione: $\\frac{3}{4}$ è $3 \\div 4 = 0.75$. Le frazioni il cui denominatore contiene solo i fattori 2 e 5 danno decimali finiti.",
        "Per moltiplicare i decimali si moltiplica come se fossero interi e poi si mettono tante cifre decimali quante ne hanno insieme i due fattori.",
      ],
      ejemplo: {
        enunciado: 'Calcola $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'In totale ci sono due cifre decimali: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Percentuali',
      teoria: [
        "Una percentuale è una frazione con denominatore 100: il 25% è $\\frac{25}{100} = 0.25$. Calcolare il $p$% di una quantità significa moltiplicarla per $\\frac{p}{100}$.",
        "Per aumentare del $p$% si moltiplica per $1 + \\frac{p}{100}$; per uno sconto, per $1 - \\frac{p}{100}$. Così si calcola in un solo passaggio.",
      ],
      formula: 'p\\,\\% \\text{ di } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Un cappotto da 800 è scontato del 15%. Quanto si paga?',
        pasos: [{ texto: 'Fattore: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Proporzioni',
      teoria: [
        "Due grandezze sono direttamente proporzionali se, raddoppiando una, raddoppia anche l'altra (più quaderni, più soldi). Allora i loro rapporti sono uguali e si risolve moltiplicando in croce.",
        "Sono inversamente proporzionali se, raddoppiando una, l'altra si dimezza (più persone, meno giorni). In questo caso ciò che resta costante è il prodotto.",
      ],
      formula: '\\text{diretta: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{inversa: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Se 3 kg costano 45, quanto costano 5 kg?',
        pasos: [{ texto: 'Diretta: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Espressioni algebriche',
      teoria: [
        "In algebra le lettere rappresentano numeri che possono variare. Un'espressione come $3x^2 - 2x + 1$ ha dei termini; quelli con la stessa parte letterale ($5x$ e $-2x$) sono simili e si possono sommare.",
        "Scomporre significa scrivere un'espressione come prodotto. Un trinomio $x^2 + bx + c$ si scompone cercando due numeri che sommati diano $b$ e moltiplicati $c$.",
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Scomponi $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Due numeri con somma $-5$ e prodotto $6$: $-2$ e $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Equazioni di primo grado',
      teoria: [
        "Un'equazione è un'uguaglianza con un'incognita. Risolverla significa trovare il valore che la rende vera. La regola d'oro: ciò che fai da un lato, fallo anche dall'altro.",
        "Si sviluppano le parentesi, si raggruppano le $x$ da un lato e i numeri dall'altro, e alla fine si divide per il coefficiente di $x$. Puoi sempre verificare sostituendo.",
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Risolvi $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Sviluppa: $2x + 6 = 5x - 9$.' }, { texto: 'Raggruppa: $6 + 9 = 5x - 2x$, cioè $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Equazioni di secondo grado',
      teoria: [
        "Un'equazione di secondo grado ha la forma $ax^2 + bx + c = 0$ e può avere due, una o nessuna soluzione reale: sono i punti in cui la parabola taglia l'asse x.",
        "Se si scompone facilmente, ogni fattore posto uguale a zero dà una soluzione. Altrimenti la formula risolutiva funziona sempre; il discriminante $\\Delta = b^2 - 4ac$ dice quante soluzioni ci sono.",
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Risolvi $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Scomponi: $(x - 3)(x + 2) = 0$.' }, { texto: 'Soluzioni: $x = 3$ e $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Sistemi di equazioni',
      teoria: [
        "Un sistema 2×2 sono due equazioni in due incognite; la soluzione è la coppia $(x, y)$ che soddisfa entrambe insieme: il punto in cui si incrociano due rette.",
        "Con la riduzione si moltiplicano le equazioni perché un'incognita si annulli sommandole. Con la sostituzione si ricava un'incognita e la si sostituisce nell'altra equazione.",
      ],
      ejemplo: {
        enunciado: 'Risolvi $x + y = 7$ e $x - y = 1$.',
        pasos: [{ texto: 'Somma le due: $2x = 8$, quindi $x = 4$.' }, { texto: 'Sostituisci: $4 + y = 7$, quindi $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Disequazioni',
      teoria: [
        "Una disequazione confronta con $<$, $>$, $\\le$ o $\\ge$, e la sua soluzione non è un numero ma un intervallo: tutti i valori che la soddisfano.",
        "Si risolve come un'equazione, con una differenza importante: moltiplicando o dividendo per un numero negativo, il verso della disuguaglianza si inverte.",
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Risolvi $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Sottrai 4: $-3x \\ge 6$.' }, { texto: 'Dividi per $-3$ e inverti: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: "Che cos'è una funzione",
      teoria: [
        "Una funzione è una regola che a ogni ingresso $x$ associa esattamente un'uscita $f(x)$. Valutarla significa sostituire la $x$ con un numero.",
        "Il dominio sono gli ingressi ammessi: non si divide per zero, niente radici quadrate di negativi e il logaritmo accetta solo positivi. Comporre, $f(g(x))$, significa usare l'uscita di una come ingresso dell'altra.",
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Se $f(x) = 2x + 1$, calcola $f(3)$.',
        pasos: [{ texto: 'Sostituisci: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Funzioni lineari e pendenza',
      teoria: [
        "Una funzione lineare $y = mx + b$ ha come grafico una retta. La pendenza $m$ dice di quanto sale $y$ per ogni unità di cui avanza $x$; l'intercetta $b$ è dove taglia l'asse y.",
        "Con due punti si ottiene la pendenza dividendo la variazione di $y$ per la variazione di $x$. Poi si sostituisce un punto per ricavare $b$.",
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Retta per $(1, 3)$ e $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, quindi $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Funzioni quadratiche',
      teoria: [
        "Il grafico di $y = ax^2 + bx + c$ è una parabola: è rivolta verso l'alto se $a > 0$ e verso il basso se $a < 0$. Il suo punto estremo è il vertice.",
        "La $x$ del vertice è $-\\frac{b}{2a}$; la $y$ si ottiene sostituendo. Il discriminante dice quante volte taglia l'asse x: due se è positivo, una se è zero, nessuna se è negativo.",
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Vertice di $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: vertice $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Esponenziali e logaritmi',
      teoria: [
        "In una funzione esponenziale $b^x$ la variabile sta all'esponente: cresce moltiplicando, non sommando. Così crescono l'interesse composto e le popolazioni.",
        "Il logaritmo è l'operazione inversa: $\\log_b y$ chiede a quale esponente bisogna elevare $b$ per ottenere $y$. Il logaritmo di un prodotto è la somma dei logaritmi.",
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Risolvi $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Quindi $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Funzioni trigonometriche',
      teoria: [
        'Seno e coseno descrivono ciò che si ripete: onde, pendoli, stagioni. Gli angoli di 30°, 45° e 60° hanno valori esatti che conviene conoscere.',
        "In matematica gli angoli si misurano spesso in radianti: 180° sono $\\pi$. Il periodo di $\\sin(bx)$ è $\\frac{2\\pi}{b}$: più grande è $b$, più in fretta si ripete.",
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Converti $60^\\circ$ in radianti.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Angoli',
      teoria: [
        'Due angoli sono complementari se sommano 90° e supplementari se sommano 180°. I tre angoli di qualsiasi triangolo sommano sempre 180°.',
        "Un poligono di $n$ lati si può dividere in $n - 2$ triangoli, quindi i suoi angoli sommano $180° (n - 2)$. Se è regolare, ogni angolo è quella somma diviso $n$.",
      ],
      formula: '\\text{somma} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Angolo interno di un esagono regolare.',
        pasos: [{ texto: 'Somma: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Aree e perimetri',
      teoria: [
        "Il perimetro è la lunghezza del contorno di una figura; l'area, la superficie che racchiude. Un rettangolo ha area base per altezza, un triangolo la metà.",
        "Il cerchio ha area $\\pi r^2$ e circonferenza $2\\pi r$. $\\pi$ vale circa 3,1416.",
      ],
      formula: 'A_{\\triangle} = \\frac{b \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Area di un cerchio di raggio 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Teorema di Pitagora',
      teoria: [
        "In un triangolo rettangolo, il quadrato dell'ipotenusa (il lato più lungo) è uguale alla somma dei quadrati dei cateti.",
        'Serve a trovare qualsiasi lato conoscendo gli altri due e a misurare distanze: la distanza tra due punti del piano è un’ipotenusa.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Cateti di 6 e 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Volumi',
      teoria: [
        'Il volume misura lo spazio occupato da un solido. Un prisma o un cilindro hanno area di base per altezza.',
        'Un cono ha un terzo del volume del cilindro con la stessa base e altezza, e una sfera occupa $\\frac{4}{3}\\pi r^3$.',
      ],
      formula: 'V_{\\text{cil}} = \\pi r^2 h \\qquad V_{\\text{sfera}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Cilindro di raggio 2 e altezza 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Trigonometria nel triangolo',
      teoria: [
        "In un triangolo rettangolo, ogni angolo acuto lega due lati: il seno è opposto su ipotenusa, il coseno adiacente su ipotenusa e la tangente opposto su adiacente.",
        "Con un lato e un angolo si ottengono gli altri lati senza misurarli: così si calcola l'altezza di un edificio dalla sua ombra.",
      ],
      formula: '\\sin\\theta = \\frac{\\text{opp}}{\\text{ip}} \\quad \\cos\\theta = \\frac{\\text{adiac}}{\\text{ip}} \\quad \\tan\\theta = \\frac{\\text{opp}}{\\text{adiac}}',
      ejemplo: {
        enunciado: 'Ipotenusa 10 e angolo di 30°: cateto opposto.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Media, mediana e moda',
      teoria: [
        'Riassumono un insieme di dati in un solo numero. La media è la somma divisa per il numero dei dati. La moda è il valore che si ripete di più.',
        'La mediana è il dato centrale dopo averli ordinati; se sono in numero pari, è la media dei due centrali. Resiste meglio della media ai valori estremi.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Mediana di $3, 9, 4, 7$.',
        pasos: [{ texto: 'Ordina: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Probabilità',
      teoria: [
        "La probabilità misura quanto è possibile un evento, da 0 (impossibile) a 1 (certo). Se tutti i risultati sono ugualmente probabili, è casi favorevoli su casi possibili.",
        "Per due eventi di seguito si moltiplicano le probabilità. Senza reinserimento il secondo conteggio cambia: c'è un elemento in meno.",
      ],
      formula: 'P(A) = \\frac{\\text{favorevoli}}{\\text{possibili}}',
      ejemplo: {
        enunciado: 'Probabilità di fare 6 con un dado.',
        pasos: [{ texto: 'Un caso favorevole su sei: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Calcolo combinatorio',
      teoria: [
        "Contare senza elencare. $n$ oggetti diversi si possono ordinare in $n!$ modi ($n$ fattoriale). Se se ne scelgono solo $k$ e l'ordine conta, sono $n(n-1)\\cdots$ con $k$ fattori.",
        "Se l'ordine non conta (una squadra, non un podio), si divide per i $k!$ modi di ordinare gli scelti: sono le combinazioni.",
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Squadre di 2 tra 4 persone.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Distribuzione normale',
      teoria: [
        'Molte misure (stature, errori, voti) si distribuiscono a campana intorno alla media $\\mu$; la deviazione standard $\\sigma$ dice quanto è larga.',
        'Regola 68-95-99,7: circa il 68% dei dati sta entro una deviazione standard dalla media, il 95% entro due e il 99,7% entro tre. Il punteggio z dice a quante deviazioni si trova un dato.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Media 100, deviazione 15: punteggio z di 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Limiti',
      teoria: [
        'Il limite dice a quale valore si avvicina $f(x)$ quando $x$ si avvicina a un numero, anche se lì la funzione non assume quel valore. Se la funzione è continua, come un polinomio, basta sostituire.',
        'Se sostituendo si ottiene $\\frac{0}{0}$ non c\'è ancora risposta: è una forma indeterminata. Si scompone, si semplifica il fattore che si annulla e si sostituisce di nuovo. All\'infinito contano i termini di grado massimo.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Calcola $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Sostituendo viene $\\frac{0}{0}$: scomponi $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Semplifica: resta $x + 3$.' }, { texto: 'Sostituisci: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Derivate',
      teoria: [
        'La derivata misura quanto velocemente cambia una funzione: è la pendenza della retta tangente in ogni punto. Se la posizione è $f(t)$, la sua derivata è la velocità.',
        'Per i polinomi basta la regola della potenza: si porta giù l\'esponente come fattore e gli si toglie uno. La derivata di una somma è la somma delle derivate, e quella di una costante è zero.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Deriva $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Regole di derivazione',
      teoria: [
        'Alcune derivate conviene saperle a memoria: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ e $(\\cos x)\' = -\\sin x$.',
        'Per un prodotto si usa la regola del prodotto, e per una funzione dentro un\'altra, la regola della catena: si deriva quella esterna lasciando uguale l\'interno e si moltiplica per la derivata dell\'interno.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Deriva $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Esterno: $3(2x + 1)^2$.' }, { texto: 'Interno: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Integrali',
      teoria: [
        'Integrare è il percorso inverso del derivare: si cerca una funzione $F$ la cui derivata sia quella data. Poiché le costanti spariscono derivando, si aggiunge una $C$.',
        'L\'integrale definito tra $a$ e $b$ misura l\'area (con segno) sotto la curva. Si calcola con una primitiva: $F(b) - F(a)$. Per verificare un integrale, deriva il risultato.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Calcola $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Una primitiva è $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Applicazioni dell\'analisi',
      teoria: [
        'In un massimo o un minimo la tangente è orizzontale, quindi la derivata vale zero. Questi si chiamano punti critici, ed è così che si ottimizza: la scatola di volume massimo, il costo più basso.',
        'L\'integrale definito calcola aree, distanze percorse a partire dalla velocità o quantità accumulate nel tempo.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{max o min}',
      ejemplo: {
        enunciado: 'Dove ha il minimo $f(x) = x^2 - 6x + 2$?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vettori',
      teoria: [
        'Un vettore ha modulo e direzione; nel piano si scrive con due componenti. Si sommano e si moltiplicano per un numero componente per componente.',
        'Il prodotto scalare moltiplica componente per componente e somma: se fa zero, i vettori sono perpendicolari. Il modulo è la lunghezza del vettore e si calcola con Pitagora.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Prodotto scalare di $(2, 3)$ e $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrici',
      teoria: [
        'Una matrice è una tabella di numeri in righe e colonne. Due matrici della stessa dimensione si sommano elemento per elemento.',
        'Per moltiplicare, ogni elemento del risultato è una riga della prima per una colonna della seconda: si moltiplica in ordine e si somma. L\'ordine conta: $AB$ quasi mai è uguale a $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Elemento (1,1) di $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Riga 1 per colonna 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinanti',
      teoria: [
        'Il determinante è un numero che si calcola a partire da una matrice quadrata. Se vale zero, la matrice non ha inversa e il sistema associato non ha soluzione unica.',
        'In una 2×2 è la diagonale principale meno la secondaria. In una 3×3 si sviluppa lungo una riga: ogni elemento per il determinante di ciò che resta cancellando la sua riga e la sua colonna, alternando i segni.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Determinante di $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Sistemi con le matrici',
      teoria: [
        'Un sistema di equazioni si scrive come $Ax = b$: la matrice dei coefficienti per il vettore delle incognite. Se $\\det A \\neq 0$ c\'è una soluzione unica.',
        'La regola di Cramer la dà con i determinanti: per ogni incognita si sostituisce la sua colonna con $b$ e si divide per $\\det A$. Si può usare anche l\'inversa: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Risolvi $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, quindi $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Proposizioni e tavole di verità',
      teoria: [
        'Una proposizione è un\'affermazione vera (1) o falsa (0). Si combinano con i connettivi: non ($\\lnot$), e ($\\land$), o ($\\lor$), se… allora ($\\rightarrow$) e se e solo se ($\\leftrightarrow$).',
        'L\'implicazione $p \\rightarrow q$ è falsa solo quando $p$ è vera e $q$ falsa. Una tavola di verità prova tutte le combinazioni; se risulta vera in tutte, è una tautologia.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Con $p = 1$ e $q = 0$, quanto vale $p \\rightarrow q$?',
        pasos: [{ texto: 'Dal vero si arriva al falso: l\'implicazione è falsa, vale $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Insiemi',
      teoria: [
        'Un insieme è una collezione di elementi senza ripetizioni. L\'unione $A \\cup B$ mette insieme quelli di entrambi; l\'intersezione $A \\cap B$ tiene quelli comuni.',
        'Contando un\'unione, quelli comuni verrebbero contati due volte: per questo si sottraggono (principio di inclusione-esclusione). Un insieme di $n$ elementi ha $2^n$ sottoinsiemi.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 giocano a calcio, 15 a basket e 5 a entrambi. Quanti giocano a qualcosa?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Basi numeriche',
      teoria: [
        'Contiamo in base 10, ma i computer usano la base 2 (binario): solo le cifre 0 e 1. Ogni posizione vale una potenza della base: 1, 2, 4, 8, 16…',
        'Per passare in decimale si sommano i valori delle posizioni. Per passare in binario si divide per 2 più e più volte e si leggono i resti dal basso verso l\'alto. L\'esadecimale (base 16) usa da A a F per i valori da 10 a 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Converti $13$ in binario.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'Dal basso verso l\'alto: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Successioni e induzione',
      teoria: [
        'L\'induzione dimostra che qualcosa vale per tutti i numeri naturali: si verifica per il primo e si dimostra che, se vale per $n$, vale anche per $n + 1$. È come una fila di tessere del domino.',
        'Così si dimostrano formule come la somma di Gauss o quella dei dispari. Una successione per ricorrenza definisce ogni termine a partire dal precedente.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Somma da 1 a 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Il calcolo mentale allena la memoria di lavoro e ti dice subito se un risultato ha senso. Non è questione di pura velocità, ma di spezzare i numeri in pezzi facili.',
      errores: [
        'Fare le somme in colonna a mente: si perdono i riporti. Vai dal grande al piccolo.',
        'Dimenticare di compensare dopo aver arrotondato: se hai sommato 50 invece di 49, togli 1.',
        'Confondere il 10 % con dividere per 100: è dividere per 10.',
      ],
      consejo: 'Poco e spesso: una serie al giorno vale più di dieci la domenica. Prima di usare la calcolatrice, stima il risultato a mente.',
    },
    aritmetica: {
      intro: 'L\'aritmetica è la base di tutto il resto: l\'ordine delle operazioni, i numeri primi e le potenze compaiono in ogni unità che segue.',
      errores: [
        'Calcolare da sinistra a destra senza rispettare le precedenze: prima le parentesi, poi le potenze, poi moltiplicazioni e divisioni.',
        'Credere che $(-3)^2$ e $-3^2$ siano uguali: il primo fa 9 e il secondo −9.',
        'Sommare gli esponenti quando si sommano potenze: $2^3 + 2^2$ non è $2^5$.',
      ],
      consejo: 'Scrivi ogni passaggio su una riga nuova. Quando sbagli, apri «Vedi i passaggi» e cerca la riga esatta in cui hai deviato.',
    },
    fracciones: {
      intro: 'Frazioni, decimali e percentuali sono tre modi di scrivere la stessa cosa: una parte di un intero. Le proporzioni servono per ricette, mappe, sconti e conversioni.',
      errores: [
        'Sommare numeratori e denominatori: $\\frac{1}{2} + \\frac{1}{3}$ non è $\\frac{2}{5}$. Cerca il denominatore comune.',
        'Sommare due sconti di fila: il 20 % e poi il 10 % non fanno il 30 %.',
        'Usare la proporzione diretta in una inversa: più operai impiegano meno giorni.',
      ],
      consejo: 'Passa alla forma che ti conviene: la percentuale in decimale per moltiplicare, la frazione per semplificare. E chiediti prima se il risultato deve venire più grande o più piccolo.',
    },
    algebra: {
      intro: 'L\'algebra usa lettere per parlare di numeri che non conosci ancora. Risolvere significa fare la stessa cosa ai due lati dell\'equazione finché l\'incognita resta da sola.',
      errores: [
        'Portare un termine dall\'altra parte senza cambiargli segno.',
        'Dimenticare di invertire la disuguaglianza moltiplicando o dividendo per un negativo.',
        'Semplificare addendi in una frazione: in $\\frac{x + 2}{2}$ il 2 non si cancella.',
      ],
      consejo: 'Verifica ogni soluzione sostituendola nell\'equazione di partenza: se non torna, c\'è un errore in qualche passaggio.',
    },
    funciones: {
      intro: 'Una funzione descrive come una quantità dipende da un\'altra. Leggerne il grafico (dove sale, dove taglia gli assi, quanto in fretta cresce) conta quanto calcolarla.',
      errores: [
        'Confondere $f(x + 1)$ con $f(x) + 1$.',
        'Dimenticare il dominio: radici di negativi, divisioni per zero e logaritmi di numeri non positivi.',
        'Mescolare gradi e radianti nelle funzioni trigonometriche.',
      ],
      consejo: 'Disegna ogni funzione con «Prova nello strumento» e cambia un solo numero alla volta per vedere che cosa fa alla curva.',
    },
    geometria: {
      intro: 'La geometria misura forme e spazi: angoli, aree, volumi e distanze. Pitagora e la trigonometria collegano le lunghezze agli angoli.',
      errores: [
        'Confondere il perimetro (il bordo) con l\'area (la superficie).',
        'Usare il diametro al posto del raggio in $\\pi r^2$.',
        'Dimenticare le unità al quadrato o al cubo: m² per le aree, m³ per i volumi.',
      ],
      consejo: 'Fai sempre un disegno, anche a mano libera, e segnaci i dati e ciò che cerchi.',
    },
    probabilidad: {
      intro: 'La statistica riassume i dati e la probabilità misura l\'incertezza. Insieme servono a decidere con informazioni incomplete.',
      errores: [
        'Sommare le probabilità di eventi che possono accadere insieme.',
        'Dimenticare che, senza reinserimento, il totale cambia alla seconda estrazione.',
        'Usare le permutazioni quando l\'ordine non conta, o le combinazioni quando conta.',
      ],
      consejo: 'Prima di calcolare, conta quanti risultati sono possibili e decidi se l\'ordine conta. Una stima veloce evita risposte impossibili, come una probabilità maggiore di 1.',
    },
    calculo: {
      intro: 'L\'analisi studia il cambiamento: la derivata misura quanto in fretta cambia qualcosa e l\'integrale quanto si accumula. È la lingua della fisica, dell\'economia e dell\'ingegneria.',
      errores: [
        'Dare per finito un limite che viene $\\frac{0}{0}$: è una forma indeterminata e bisogna semplificare.',
        'Derivare un prodotto moltiplicando le derivate: serve la regola del prodotto.',
        'Dimenticare di moltiplicare per la derivata dell\'interno nella regola della catena.',
      ],
      consejo: 'Verifica i tuoi integrali derivando il risultato, e le tue derivate guardando la pendenza sul grafico.',
    },
    lineal: {
      intro: 'L\'algebra lineare lavora con tanti numeri insieme in vettori e matrici. Sta dietro alla grafica 3D, all\'intelligenza artificiale e ai grandi sistemi di equazioni.',
      errores: [
        'Moltiplicare le matrici elemento per elemento: il prodotto è riga per colonna.',
        'Supporre che $AB = BA$: quasi mai è vero.',
        'Dimenticare di alternare i segni sviluppando un determinante 3×3.',
      ],
      consejo: 'Scrivi le matrici ben allineate e con calma, e verifica la soluzione di un sistema sostituendola in tutte le equazioni.',
    },
    logica: {
      intro: 'La logica studia che cosa segue da che cosa, e la matematica discreta conta e organizza oggetti separati. Sono la base della programmazione e delle dimostrazioni.',
      errores: [
        'Credere che un\'implicazione con premessa falsa sia falsa: è falsa solo quando la premessa è vera e la conclusione falsa.',
        'Contare due volte gli elementi comuni unendo insiemi.',
        'Leggere i resti dall\'alto in basso passando in binario: vanno letti dal basso verso l\'alto.',
      ],
      consejo: 'Nel dubbio, fai la tavola completa o scrivi tutti i casi: nella matematica discreta, elencare è un modo valido di verificare.',
    },
  },
}
