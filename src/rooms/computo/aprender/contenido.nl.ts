import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Hoofdrekenen',
    aritmetica: 'Rekenen',
    fracciones: 'Breuken en verhoudingen',
    algebra: 'Algebra',
    funciones: 'Functies',
    geometria: 'Meetkunde',
    probabilidad: 'Kansrekening en statistiek',
    calculo: 'Analyse',
    lineal: 'Lineaire algebra',
    logica: 'Logica en discrete wiskunde',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Optellen en aftrekken uit je hoofd',
      teoria: [
        'Uit je hoofd reken je niet onder elkaar: je splitst het tweede getal in honderdtallen, tientallen en eenheden en telt stukje voor stukje op, van groot naar klein.',
        'Een andere truc is afronden: om 49 op te tellen tel je 50 op en haal je er 1 af. Het belangrijkste is nooit meer dan één getal tegelijk te onthouden.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Reken $67 + 25$ uit je hoofd uit.',
        pasos: [{ texto: 'Splits 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Tafels van vermenigvuldiging',
      teoria: [
        'De tafels zijn de basis van al het hoofdrekenen. Weet je er een niet uit je hoofd, bouw hem dan op vanuit een makkelijke: de tafels van 5 en 10 kloppen bijna altijd.',
        'Splits de factor: $7 \\times 8$ is $7 \\times 5 + 7 \\times 3$. En bij de tafels van 11 tot 15 is $13 \\times 6$ gelijk aan $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Reken $7 \\times 8$ uit.',
        pasos: [{ texto: '$7 \\times 5 = 35$ en $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Trucs bij vermenigvuldigen',
      teoria: [
        'Sommige getallen verbergen een kortere weg. Keer 5 is keer 10 en de helft; keer 9 is keer 10 min één keer het getal; keer 25 is keer 100 gedeeld door 4; keer 99 is keer 100 min één keer het getal.',
        'Keer 11 bij een getal van twee cijfers: tel de cijfers op en zet de uitkomst in het midden. $36 \\times 11$: $3 + 6 = 9$, dus 396. Is de som groter dan 9, dan komt er 1 bij het eerste cijfer.',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Reken $48 \\times 25$ uit.',
        pasos: [{ texto: 'Keer 100: $4800$.' }, { texto: 'Gedeeld door 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Procenten uit je hoofd',
      teoria: [
        '10% is de komma één plaats naar links verschuiven, en 50% is de helft. Bijna elk percentage bouw je met die twee stukjes.',
        '5% is de helft van 10%; 20% is het dubbele van 10%; 15% is 10% + 5%; 25% is een kwart; 75% is 50% + 25%.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'Hoeveel is een fooi van 15% op 240?',
        pasos: [{ texto: '10%: $24$. 5%: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Volgorde van bewerkingen',
      teoria: [
        'Als een uitdrukking verschillende bewerkingen mengt, reken je niet zomaar van links naar rechts: er is een afgesproken volgorde, zodat iedereen dezelfde uitkomst krijgt.',
        'Eerst haakjes, dan machten en wortels, daarna vermenigvuldigen en delen, en als laatste optellen en aftrekken. Bij bewerkingen van hetzelfde niveau ga je van links naar rechts.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Bereken $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Macht: $2^2 = 4$.' }, { texto: 'Vermenigvuldigen: $4 \\times 4 = 16$.' }, { texto: 'Optellen: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Deelbaarheid en priemgetallen',
      teoria: [
        'Een priemgetal is alleen deelbaar door 1 en door zichzelf: 2, 3, 5, 7, 11… Elk geheel getal groter dan 1 kun je op precies één manier schrijven als product van priemgetallen.',
        'Met die ontbinding vind je de grootste gemene deler (gemeenschappelijke priemfactoren met de kleinste exponent) en het kleinste gemene veelvoud (alle priemfactoren met de grootste exponent).',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Vind $\\gcd(12, 18)$ en $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Ontbind: $12 = 2^2 \\cdot 3$ en $18 = 2 \\cdot 3^2$.' },
          { texto: 'Gemeenschappelijk, kleinste exponent: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Alle, grootste exponent: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Machten en wortels',
      teoria: [
        'Een macht is herhaald vermenigvuldigen: $a^n$ vermenigvuldigt het grondtal $a$ $n$ keer met zichzelf. De vierkantswortel doet het omgekeerde: die zoekt het getal dat in het kwadraat het getal onder de wortel geeft.',
        'Bij hetzelfde grondtal tel je bij vermenigvuldigen de exponenten op en trek je ze bij delen af. Een macht tot een macht verheffen vermenigvuldigt de exponenten.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Vereenvoudig $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Vermenigvuldigen telt op: $x^{5+3} = x^8$.' }, { texto: 'Delen trekt af: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Wetenschappelijke notatie',
      teoria: [
        'Hiermee schrijf je heel grote of heel kleine getallen zonder een rij nullen: een getal tussen 1 en 10 maal een macht van 10.',
        'De exponent telt hoeveel plaatsen de komma is verschoven: positief bij grote getallen, negatief bij getallen kleiner dan 1. Bij vermenigvuldigen vermenigvuldig je de getallen en tel je de exponenten op.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Schrijf $0.00052$ in wetenschappelijke notatie.',
        pasos: [{ texto: 'De komma schuift 4 plaatsen naar rechts tot $5.2$.' }, { texto: 'Negatieve exponent: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Rekenen met breuken',
      teoria: [
        'Een breuk $\\frac{a}{b}$ is $a$ delen van een geheel dat in $b$ stukken is verdeeld. Je vereenvoudigt hem door teller en noemer door hetzelfde getal te delen.',
        'Om op te tellen of af te trekken heb je een gemeenschappelijke noemer nodig. Bij vermenigvuldigen doe je teller maal teller en noemer maal noemer. Bij delen vermenigvuldig je met de omgekeerde breuk.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Bereken $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Gemeenschappelijke noemer 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Tel de tellers op: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Decimale getallen',
      teoria: [
        'Een decimaal getal is een andere manier om een breuk te schrijven: $\\frac{3}{4}$ is $3 \\div 4 = 0.75$. Breuken waarvan de noemer alleen de priemfactoren 2 en 5 heeft, geven een eindig decimaal getal.',
        'Om decimale getallen te vermenigvuldigen reken je alsof het hele getallen zijn en zet je daarna zoveel cijfers achter de komma als beide factoren samen hebben.',
      ],
      ejemplo: {
        enunciado: 'Bereken $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'In totaal twee cijfers achter de komma: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Procenten',
      teoria: [
        'Een percentage is een breuk met noemer 100: 25% is $\\frac{25}{100} = 0.25$. $p$% van een hoeveelheid berekenen is die vermenigvuldigen met $\\frac{p}{100}$.',
        'Om met $p$% te verhogen vermenigvuldig je met $1 + \\frac{p}{100}$; voor korting met $1 - \\frac{p}{100}$. Zo reken je het in één stap uit.',
      ],
      formula: 'p\\,\\% \\text{ van } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Een jas van 800 krijgt 15% korting. Hoeveel betaal je?',
        pasos: [{ texto: 'Factor: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Verhoudingstabel',
      teoria: [
        'Twee grootheden zijn recht evenredig als de ene verdubbelt wanneer de andere verdubbelt (meer schriften, meer geld). Dan zijn hun verhoudingen gelijk en los je het op door kruislings te vermenigvuldigen.',
        'Ze zijn omgekeerd evenredig als de ene halveert wanneer de andere verdubbelt (meer mensen, minder dagen). Dan blijft het product gelijk.',
      ],
      formula: '\\text{recht: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{omgekeerd: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Als 3 kg 45 kost, hoeveel kost 5 kg dan?',
        pasos: [{ texto: 'Recht evenredig: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Algebraïsche uitdrukkingen',
      teoria: [
        'In de algebra staan letters voor getallen die kunnen variëren. Een uitdrukking als $3x^2 - 2x + 1$ heeft termen; termen met dezelfde letter ($5x$ en $-2x$) zijn gelijksoortig en kun je optellen.',
        'Ontbinden in factoren betekent een uitdrukking als product schrijven. Een drieterm $x^2 + bx + c$ ontbind je door twee getallen te zoeken die opgeteld $b$ en vermenigvuldigd $c$ geven.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Ontbind $x^2 - 5x + 6$ in factoren.',
        pasos: [{ texto: 'Twee getallen met som $-5$ en product $6$: $-2$ en $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Lineaire vergelijkingen',
      teoria: [
        'Een vergelijking is een gelijkheid met een onbekende. Oplossen betekent de waarde vinden die haar waar maakt. De gouden regel: wat je aan de ene kant doet, doe je ook aan de andere kant.',
        'Werk de haakjes weg, zet de $x$-en aan één kant en de getallen aan de andere, en deel tot slot door de coëfficiënt van $x$. Je kunt altijd controleren door in te vullen.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Los op: $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Haakjes wegwerken: $2x + 6 = 5x - 9$.' }, { texto: 'Groeperen: $6 + 9 = 5x - 2x$, dus $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Kwadratische vergelijkingen',
      teoria: [
        'Een kwadratische vergelijking heeft de vorm $ax^2 + bx + c = 0$ en kan twee, één of geen reële oplossingen hebben: de punten waar de parabool de x-as snijdt.',
        'Als je makkelijk kunt ontbinden, geeft elke factor gelijk aan nul een oplossing. Anders werkt de abc-formule altijd; de discriminant $\\Delta = b^2 - 4ac$ vertelt hoeveel oplossingen er zijn.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Los op: $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Ontbinden: $(x - 3)(x + 2) = 0$.' }, { texto: 'Oplossingen: $x = 3$ en $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Stelsels van vergelijkingen',
      teoria: [
        'Een 2×2-stelsel bestaat uit twee vergelijkingen met twee onbekenden; de oplossing is het paar $(x, y)$ dat aan beide tegelijk voldoet: het snijpunt van twee lijnen.',
        'Bij eliminatie vermenigvuldig je de vergelijkingen zodat één onbekende wegvalt bij optellen. Bij substitutie druk je één onbekende uit en vul je die in de andere vergelijking in.',
      ],
      ejemplo: {
        enunciado: 'Los op: $x + y = 7$ en $x - y = 1$.',
        pasos: [{ texto: 'Tel ze op: $2x = 8$, dus $x = 4$.' }, { texto: 'Invullen: $4 + y = 7$, dus $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Ongelijkheden',
      teoria: [
        'Een ongelijkheid vergelijkt met $<$, $>$, $\\le$ of $\\ge$, en de oplossing is geen getal maar een interval: alle waarden die eraan voldoen.',
        'Je lost haar op als een vergelijking, met één belangrijk verschil: als je vermenigvuldigt of deelt door een negatief getal, draait het ongelijkheidsteken om.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Los op: $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Trek 4 af: $-3x \\ge 6$.' }, { texto: 'Deel door $-3$ en draai het teken om: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'Wat een functie is',
      teoria: [
        'Een functie is een regel die aan elke invoer $x$ precies één uitvoer $f(x)$ koppelt. Haar uitrekenen betekent $x$ vervangen door een getal.',
        'Het domein zijn de toegestane invoerwaarden: niet delen door nul, geen wortel uit negatieve getallen, en de logaritme accepteert alleen positieve. Samenstellen, $f(g(x))$, is de uitvoer van de ene gebruiken als invoer van de andere.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Als $f(x) = 2x + 1$, bereken $f(3)$.',
        pasos: [{ texto: 'Invullen: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Lineaire functies en helling',
      teoria: [
        'Een lineaire functie $y = mx + b$ is een rechte lijn. De helling $m$ zegt hoeveel $y$ stijgt per eenheid dat $x$ toeneemt; het startgetal $b$ is waar de lijn de y-as snijdt.',
        'Met twee punten krijg je de helling door de verandering in $y$ te delen door de verandering in $x$. Vul daarna een punt in om $b$ te vinden.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Lijn door $(1, 3)$ en $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, dus $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Kwadratische functies',
      teoria: [
        'De grafiek van $y = ax^2 + bx + c$ is een parabool: een dalparabool als $a > 0$ en een bergparabool als $a < 0$. Het uiterste punt is de top.',
        'De $x$ van de top is $-\\frac{b}{2a}$; de $y$ vind je door in te vullen. De discriminant zegt hoe vaak de parabool de x-as snijdt: twee keer als hij positief is, één keer bij nul, nooit als hij negatief is.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Top van $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: top $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Exponentiële functies en logaritmen',
      teoria: [
        'Bij een exponentiële functie $b^x$ staat de variabele in de exponent: ze groeit door te vermenigvuldigen, niet door op te tellen. Zo groeien samengestelde rente en populaties.',
        'De logaritme is de omgekeerde bewerking: $\\log_b y$ vraagt tot welke macht je $b$ moet verheffen om $y$ te krijgen. De logaritme van een product is de som van de logaritmen.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Los op: $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Dus $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Goniometrische functies',
      teoria: [
        'Sinus en cosinus beschrijven wat zich herhaalt: golven, slingers, seizoenen. De hoeken van 30°, 45° en 60° hebben exacte waarden die handig zijn om te kennen.',
        'In de wiskunde meet je hoeken vaak in radialen: 180° is $\\pi$. De periode van $\\sin(bx)$ is $\\frac{2\\pi}{b}$: hoe groter $b$, hoe sneller ze zich herhaalt.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Zet $60^\\circ$ om naar radialen.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Hoeken',
      teoria: [
        'Twee hoeken zijn complementair als ze samen 90° zijn en supplementair als ze samen 180° zijn. De drie hoeken van elke driehoek zijn samen altijd 180°.',
        'Een veelhoek met $n$ zijden kun je verdelen in $n - 2$ driehoeken, dus de hoeken zijn samen $180° (n - 2)$. Is hij regelmatig, dan is elke hoek die som gedeeld door $n$.',
      ],
      formula: '\\text{som} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Binnenhoek van een regelmatige zeshoek.',
        pasos: [{ texto: 'Som: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Oppervlakte en omtrek',
      teoria: [
        'De omtrek is de lengte van de rand van een figuur; de oppervlakte, wat erbinnen ligt. Een rechthoek heeft basis maal hoogte, een driehoek de helft daarvan.',
        'Een cirkel heeft oppervlakte $\\pi r^2$ en omtrek $2\\pi r$. $\\pi$ is ongeveer 3,1416.',
      ],
      formula: 'A_{\\triangle} = \\frac{b \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Oppervlakte van een cirkel met straal 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Stelling van Pythagoras',
      teoria: [
        'In een rechthoekige driehoek is het kwadraat van de schuine zijde (de langste zijde) gelijk aan de som van de kwadraten van de rechthoekszijden.',
        'Zo vind je elke zijde uit de andere twee, en meet je afstanden: de afstand tussen twee punten in het vlak is een schuine zijde.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Rechthoekszijden 6 en 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Inhoud',
      teoria: [
        'De inhoud meet de ruimte die een lichaam inneemt. Een prisma of een cilinder heeft grondvlak maal hoogte.',
        'Een kegel heeft een derde van de inhoud van de cilinder met hetzelfde grondvlak en dezelfde hoogte, en een bol neemt $\\frac{4}{3}\\pi r^3$ in.',
      ],
      formula: 'V_{\\text{cil}} = \\pi r^2 h \\qquad V_{\\text{bol}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Cilinder met straal 2 en hoogte 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Goniometrie in de driehoek',
      teoria: [
        'In een rechthoekige driehoek verbindt elke scherpe hoek twee zijden: sinus is overstaand gedeeld door schuin, cosinus aanliggend gedeeld door schuin en tangens overstaand gedeeld door aanliggend.',
        'Met één zijde en één hoek vind je de andere zijden zonder ze te meten: zo bereken je de hoogte van een gebouw uit zijn schaduw.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{ov}}{\\text{sch}} \\quad \\cos\\theta = \\frac{\\text{aan}}{\\text{sch}} \\quad \\tan\\theta = \\frac{\\text{ov}}{\\text{aan}}',
      ejemplo: {
        enunciado: 'Schuine zijde 10 en hoek van 30°: overstaande zijde.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Gemiddelde, mediaan en modus',
      teoria: [
        'Ze vatten een reeks gegevens samen in één getal. Het gemiddelde is de som gedeeld door het aantal. De modus is de waarde die het vaakst voorkomt.',
        'De mediaan is de middelste waarde nadat je ze op volgorde hebt gezet; bij een even aantal het gemiddelde van de twee middelste. Hij is minder gevoelig voor uitschieters dan het gemiddelde.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Mediaan van $3, 9, 4, 7$.',
        pasos: [{ texto: 'Op volgorde: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Kansen',
      teoria: [
        'De kans meet hoe waarschijnlijk een gebeurtenis is, van 0 (onmogelijk) tot 1 (zeker). Zijn alle uitkomsten even waarschijnlijk, dan is het gunstige gedeeld door mogelijke uitkomsten.',
        'Bij twee gebeurtenissen na elkaar vermenigvuldig je de kansen. Zonder terugleggen verandert de tweede telling: er is één element minder.',
      ],
      formula: 'P(A) = \\frac{\\text{gunstig}}{\\text{mogelijk}}',
      ejemplo: {
        enunciado: 'Kans op een 6 met één dobbelsteen.',
        pasos: [{ texto: 'Eén gunstige uitkomst op zes: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Combinatoriek',
      teoria: [
        'Tellen zonder op te sommen. $n$ verschillende dingen kun je op $n!$ manieren ordenen ($n$ faculteit). Kies je er maar $k$ en telt de volgorde, dan is het $n(n-1)\\cdots$ met $k$ factoren.',
        'Telt de volgorde niet (een team, geen podium), dan deel je door de $k!$ manieren om de gekozenen te ordenen: dat zijn combinaties.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Teams van 2 uit 4 mensen.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Normale verdeling',
      teoria: [
        'Veel metingen (lengtes, fouten, cijfers) verdelen zich als een klok rond het gemiddelde $\\mu$; de standaardafwijking $\\sigma$ zegt hoe breed die is.',
        '68-95-99,7-regel: ongeveer 68% van de gegevens ligt binnen één standaardafwijking van het gemiddelde, 95% binnen twee en 99,7% binnen drie. De z-score zegt hoeveel standaardafwijkingen een waarde ervan af ligt.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Gemiddelde 100, standaardafwijking 15: z-score van 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Limieten',
      teoria: [
        'De limiet zegt naar welke waarde $f(x)$ gaat als $x$ naar een getal gaat, ook als de functie die waarde daar niet aanneemt. Is de functie continu, zoals een veelterm, dan vul je gewoon in.',
        'Geeft invullen $\\frac{0}{0}$, dan is er nog geen antwoord: het is een onbepaalde vorm. Ontbind in factoren, vereenvoudig de factor die nul wordt en vul opnieuw in. Naar oneindig bepalen de termen van de hoogste graad.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Bereken $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Invullen geeft $\\frac{0}{0}$: ontbind $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Vereenvoudig: er blijft $x + 3$ over.' }, { texto: 'Vul in: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Afgeleiden',
      teoria: [
        'De afgeleide meet hoe snel een functie verandert: het is de helling van de raaklijn in elk punt. Is de positie $f(t)$, dan is haar afgeleide de snelheid.',
        'Voor veeltermen volstaat de machtsregel: haal de exponent als factor naar voren en trek er één van af. De afgeleide van een som is de som van de afgeleiden, en die van een constante is nul.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Differentieer $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Rekenregels voor afgeleiden',
      teoria: [
        'Sommige afgeleiden ken je best uit je hoofd: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ en $(\\cos x)\' = -\\sin x$.',
        'Voor een product gebruik je de productregel, en voor een functie in een andere de kettingregel: differentieer de buitenste en laat de binnenkant staan, en vermenigvuldig met de afgeleide van de binnenkant.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Differentieer $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Buiten: $3(2x + 1)^2$.' }, { texto: 'Binnen: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Integralen',
      teoria: [
        'Integreren is de weg terug van differentiëren: je zoekt een functie $F$ waarvan de afgeleide de gegeven functie is. Omdat constanten verdwijnen bij het differentiëren, tel je er een $C$ bij op.',
        'De bepaalde integraal tussen $a$ en $b$ meet de (getekende) oppervlakte onder de kromme. Je berekent ze met een primitieve: $F(b) - F(a)$. Om een integraal te controleren, differentieer je het resultaat.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Bereken $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Een primitieve is $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Toepassingen van analyse',
      teoria: [
        'In een maximum of minimum is de raaklijn horizontaal, dus de afgeleide is nul. Dat heten kritieke punten, en zo optimaliseer je: de doos met het grootste volume, de laagste kosten.',
        'De bepaalde integraal berekent oppervlaktes, afgelegde afstanden uit de snelheid of hoeveelheden die zich in de tijd ophopen.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{max of min}',
      ejemplo: {
        enunciado: 'Waar heeft $f(x) = x^2 - 6x + 2$ haar minimum?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vectoren',
      teoria: [
        'Een vector heeft een grootte en een richting; in het vlak schrijf je hem met twee componenten. Vectoren tel je op en vermenigvuldig je met een getal component voor component.',
        'Het inproduct vermenigvuldigt component voor component en telt op: is het nul, dan staan de vectoren loodrecht. De lengte van de vector bereken je met Pythagoras.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Inproduct van $(2, 3)$ en $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrices',
      teoria: [
        'Een matrix is een tabel met getallen in rijen en kolommen. Twee matrices van dezelfde grootte tel je element voor element op.',
        'Bij vermenigvuldigen is elk element van het resultaat een rij van de eerste maal een kolom van de tweede: vermenigvuldig op volgorde en tel op. De volgorde telt: $AB$ is bijna nooit gelijk aan $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Element (1,1) van $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Rij 1 maal kolom 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinanten',
      teoria: [
        'De determinant is een getal dat je uit een vierkante matrix berekent. Is hij nul, dan heeft de matrix geen inverse en het bijbehorende stelsel geen unieke oplossing.',
        'Bij een 2×2 is het de hoofddiagonaal min de andere. Bij een 3×3 ontwikkel je naar een rij: elk element maal de determinant van wat overblijft als je zijn rij en kolom wegstreept, met afwisselende tekens.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Determinant van $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Stelsels met matrices',
      teoria: [
        'Een stelsel vergelijkingen schrijf je als $Ax = b$: de coëfficiëntenmatrix maal de vector van onbekenden. Als $\\det A \\neq 0$ is er precies één oplossing.',
        'De regel van Cramer geeft die met determinanten: voor elke onbekende vervang je haar kolom door $b$ en deel je door $\\det A$. Je kunt ook de inverse gebruiken: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Los op: $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, dus $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Beweringen en waarheidstabellen',
      teoria: [
        'Een bewering is waar (1) of onwaar (0). Je combineert ze met connectieven: niet ($\\lnot$), en ($\\land$), of ($\\lor$), als… dan ($\\rightarrow$) en dan en slechts dan als ($\\leftrightarrow$).',
        'De implicatie $p \\rightarrow q$ is alleen onwaar als $p$ waar is en $q$ onwaar. Een waarheidstabel probeert alle combinaties; is ze overal waar, dan is het een tautologie.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Met $p = 1$ en $q = 0$: wat is $p \\rightarrow q$?',
        pasos: [{ texto: 'Uit iets waars volgt iets onwaars: de implicatie is onwaar, ze is $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Verzamelingen',
      teoria: [
        'Een verzameling is een collectie elementen zonder herhaling. De vereniging $A \\cup B$ voegt die van beide samen; de doorsnede $A \\cap B$ houdt de gemeenschappelijke.',
        'Bij het tellen van een vereniging zou je de gemeenschappelijke dubbel tellen: daarom trek je ze af (inclusie-exclusie). Een verzameling met $n$ elementen heeft $2^n$ deelverzamelingen.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 voetballen, 15 basketballen en 5 doen allebei. Hoeveel doen er iets?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Talstelsels',
      teoria: [
        'Wij tellen in het tientallige stelsel, maar computers gebruiken grondtal 2 (binair): alleen de cijfers 0 en 1. Elke positie is een macht van het grondtal waard: 1, 2, 4, 8, 16…',
        'Naar decimaal tel je de waarden van de posities op. Naar binair deel je steeds door 2 en lees je de resten van onder naar boven. Hexadecimaal (grondtal 16) gebruikt A tot F voor 10 tot 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Zet $13$ om naar binair.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'Van onder naar boven: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Rijen en inductie',
      teoria: [
        'Inductie bewijst dat iets geldt voor alle natuurlijke getallen: je controleert het voor het eerste en toont aan dat, als het geldt voor $n$, het ook geldt voor $n + 1$. Zoals een rij dominostenen.',
        'Zo bewijs je formules als de som van Gauss of die van de oneven getallen. Een recursieve rij legt elke term vast op basis van de vorige.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Som van 1 tot 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Hoofdrekenen traint je werkgeheugen en vertelt je meteen of een uitkomst klopt. Het gaat niet om pure snelheid, maar om getallen in makkelijke stukken te knippen.',
      errores: [
        'Onder elkaar optellen in je hoofd: dan raak je de onthouden cijfers kwijt. Werk van groot naar klein.',
        'Vergeten te compenseren na het afronden: heb je 50 opgeteld in plaats van 49, trek er dan 1 af.',
        '10 % verwarren met delen door 100: het is delen door 10.',
      ],
      consejo: 'Weinig maar vaak: één ronde per dag levert meer op dan tien op zondag. Schat de uitkomst eerst in je hoofd voordat je de rekenmachine pakt.',
    },
    aritmetica: {
      intro: 'Rekenen is de basis van al het andere: de volgorde van bewerkingen, priemgetallen en machten komen terug in elke eenheid die volgt.',
      errores: [
        'Van links naar rechts rekenen zonder de volgorde te respecteren: eerst haakjes, dan machten, dan vermenigvuldigen en delen.',
        'Denken dat $(-3)^2$ en $-3^2$ hetzelfde zijn: het eerste is 9 en het tweede −9.',
        'Exponenten optellen bij het optellen van machten: $2^3 + 2^2$ is niet $2^5$.',
      ],
      consejo: 'Schrijf elke stap op een nieuwe regel. Als je iets fout hebt, open dan \'Stappen tonen\' en zoek de precieze regel waar je afweek.',
    },
    fracciones: {
      intro: 'Breuken, kommagetallen en procenten zijn drie manieren om hetzelfde te schrijven: een deel van een geheel. Verhoudingen gebruik je voor recepten, kaarten, kortingen en omrekeningen.',
      errores: [
        'Tellers en noemers optellen: $\\frac{1}{2} + \\frac{1}{3}$ is niet $\\frac{2}{5}$. Zoek een gemeenschappelijke noemer.',
        'Twee kortingen na elkaar optellen: 20 % en daarna 10 % is geen 30 %.',
        'Een rechtstreekse verhouding gebruiken bij een omgekeerde: meer werkers hebben minder dagen nodig.',
      ],
      consejo: 'Stap over op de vorm die het handigst is: procent naar kommagetal om te vermenigvuldigen, breuk om te vereenvoudigen. En vraag je eerst af of de uitkomst groter of kleiner moet zijn.',
    },
    algebra: {
      intro: 'Algebra gebruikt letters voor getallen die je nog niet kent. Oplossen betekent aan beide kanten van de vergelijking hetzelfde doen tot de onbekende alleen staat.',
      errores: [
        'Een term naar de andere kant brengen zonder het teken om te draaien.',
        'Vergeten het ongelijkheidsteken om te draaien bij vermenigvuldigen of delen door een negatief getal.',
        'Termen wegstrepen in een breuk: in $\\frac{x + 2}{2}$ valt de 2 niet weg.',
      ],
      consejo: 'Controleer elke oplossing door hem in de oorspronkelijke vergelijking in te vullen: klopt het niet, dan zit er een fout in een stap.',
    },
    funciones: {
      intro: 'Een functie beschrijft hoe de ene grootheid van de andere afhangt. De grafiek lezen (waar ze stijgt, waar ze de assen snijdt, hoe snel ze groeit) is net zo belangrijk als haar uitrekenen.',
      errores: [
        '$f(x + 1)$ verwarren met $f(x) + 1$.',
        'Het domein vergeten: wortels uit negatieve getallen, delen door nul en logaritmen van niet-positieve getallen.',
        'Graden en radialen door elkaar halen bij goniometrische functies.',
      ],
      consejo: 'Plot elke functie met \'Probeer het in de tool\' en verander telkens één getal om te zien wat het met de kromme doet.',
    },
    geometria: {
      intro: 'Meetkunde meet vormen en ruimtes: hoeken, oppervlaktes, inhouden en afstanden. Pythagoras en goniometrie verbinden lengtes met hoeken.',
      errores: [
        'Omtrek (de rand) verwarren met oppervlakte (het vlak).',
        'De diameter gebruiken in plaats van de straal in $\\pi r^2$.',
        'Vierkante of kubieke eenheden vergeten: m² voor oppervlaktes, m³ voor inhouden.',
      ],
      consejo: 'Maak altijd een schets, ook al is die uit de losse hand, en zet de gegevens en wat je zoekt erin.',
    },
    probabilidad: {
      intro: 'Statistiek vat gegevens samen en kansrekening meet onzekerheid. Samen helpen ze je beslissen met onvolledige informatie.',
      errores: [
        'De kansen optellen van gebeurtenissen die tegelijk kunnen gebeuren.',
        'Vergeten dat zonder terugleggen het totaal verandert bij de tweede trekking.',
        'Permutaties gebruiken als de volgorde niet uitmaakt, of combinaties als die wel uitmaakt.',
      ],
      consejo: 'Tel voor je gaat rekenen hoeveel uitkomsten mogelijk zijn en beslis of de volgorde telt. Een snelle schatting voorkomt onmogelijke antwoorden, zoals een kans groter dan 1.',
    },
    calculo: {
      intro: 'Analyse bestudeert verandering: de afgeleide meet hoe snel iets verandert en de integraal hoeveel zich ophoopt. Het is de taal van natuurkunde, economie en techniek.',
      errores: [
        'Een limiet die $\\frac{0}{0}$ geeft als klaar beschouwen: het is een onbepaalde vorm en je moet vereenvoudigen.',
        'Een product differentiëren door de afgeleiden te vermenigvuldigen: gebruik de productregel.',
        'Vergeten te vermenigvuldigen met de afgeleide van de binnenkant bij de kettingregel.',
      ],
      consejo: 'Controleer je integralen door de uitkomst te differentiëren, en je afgeleiden door naar de helling in de grafiek te kijken.',
    },
    lineal: {
      intro: 'Lineaire algebra werkt met veel getallen tegelijk in vectoren en matrices. Ze zit achter 3D-graphics, kunstmatige intelligentie en grote stelsels vergelijkingen.',
      errores: [
        'Matrices element voor element vermenigvuldigen: het product is rij maal kolom.',
        'Aannemen dat $AB = BA$: dat klopt bijna nooit.',
        'Vergeten de tekens af te wisselen bij het ontwikkelen van een 3×3-determinant.',
      ],
      consejo: 'Schrijf matrices netjes uitgelijnd en neem je tijd, en controleer de oplossing van een stelsel door haar in alle vergelijkingen in te vullen.',
    },
    logica: {
      intro: 'Logica bestudeert wat waaruit volgt, en discrete wiskunde telt en ordent losse objecten. Ze vormen de basis van programmeren en van bewijzen.',
      errores: [
        'Denken dat een implicatie met een onware premisse onwaar is: ze is alleen onwaar als de premisse waar is en de conclusie onwaar.',
        'De gemeenschappelijke elementen dubbel tellen bij het verenigen van verzamelingen.',
        'De resten van boven naar beneden lezen bij het omzetten naar binair: ze gaan van onder naar boven.',
      ],
      consejo: 'Twijfel je, maak dan de hele tabel of schrijf alle gevallen uit: in de discrete wiskunde is alles opsommen een geldige manier om te controleren.',
    },
  },
}
