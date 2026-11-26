import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Calcul mental',
    aritmetica: 'Arithmétique',
    fracciones: 'Fractions et proportions',
    algebra: 'Algèbre',
    funciones: 'Fonctions',
    geometria: 'Géométrie',
    probabilidad: 'Probabilités et statistiques',
    calculo: 'Analyse',
    lineal: 'Algèbre linéaire',
    logica: 'Logique et mathématiques discrètes',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Additions et soustractions de tête',
      teoria: [
        "De tête, on ne pose pas l'addition en colonnes : on décompose le second nombre en centaines, dizaines et unités et on ajoute morceau par morceau, du plus grand au plus petit.",
        "Autre astuce, arrondir : pour ajouter 49, ajoute 50 et enlève 1. L'essentiel est de ne jamais garder plus d'un nombre à la fois en mémoire.",
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Calcule $67 + 25$ de tête.',
        pasos: [{ texto: 'Décompose 25 : $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Tables de multiplication',
      teoria: [
        "Les tables sont la base de tout le calcul mental. Si l'une ne vient pas de mémoire, reconstruis-la à partir d'une table facile : celles de 5 et de 10 ne trompent presque jamais.",
        'Décompose le facteur : $7 \\times 8$, c\'est $7 \\times 5 + 7 \\times 3$. Et pour les tables de 11 à 15, $13 \\times 6$, c\'est $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Calcule $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ et $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Astuces pour multiplier',
      teoria: [
        "Certains nombres cachent des raccourcis. Fois 5, c'est fois 10 et la moitié ; fois 9, fois 10 moins une fois le nombre ; fois 25, fois 100 divisé par 4 ; fois 99, fois 100 moins une fois le nombre.",
        "Fois 11, avec un nombre à deux chiffres : on additionne ses chiffres et on place le résultat au milieu. $36 \\times 11$ : $3 + 6 = 9$, donc 396. Si la somme dépasse 9, on retient 1 sur le premier chiffre.",
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Calcule $48 \\times 25$.',
        pasos: [{ texto: 'Fois 100 : $4800$.' }, { texto: 'Divisé par 4 : $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Pourcentages de tête',
      teoria: [
        "10 %, c'est décaler la virgule d'un rang vers la gauche, et 50 %, c'est la moitié. Presque tous les pourcentages se construisent avec ces deux pièces.",
        '5 % est la moitié de 10 % ; 20 % le double de 10 % ; 15 % fait 10 % + 5 % ; 25 % est le quart ; 75 % fait 50 % + 25 %.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'Combien fait un pourboire de 15 % sur 240 ?',
        pasos: [{ texto: '10 % : $24$. 5 % : $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Priorités opératoires',
      teoria: [
        "Quand une expression mélange plusieurs opérations, on ne calcule pas simplement de gauche à droite : il existe un ordre convenu pour que tout le monde arrive au même résultat.",
        "D'abord les parenthèses, puis les puissances et les racines, ensuite les multiplications et divisions, et enfin les additions et soustractions. Entre opérations de même niveau, on avance de gauche à droite.",
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Calcule $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Puissance : $2^2 = 4$.' }, { texto: 'Multiplication : $4 \\times 4 = 16$.' }, { texto: 'Addition : $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Divisibilité et nombres premiers',
      teoria: [
        "Un nombre premier n'est divisible que par 1 et par lui-même : 2, 3, 5, 7, 11… Tout entier supérieur à 1 s'écrit, d'une seule façon, comme produit de nombres premiers.",
        "Cette décomposition donne le plus grand diviseur commun (les facteurs communs avec leur plus petit exposant) et le plus petit multiple commun (tous les facteurs avec leur plus grand exposant).",
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Trouve $\\gcd(12, 18)$ et $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Décompose : $12 = 2^2 \\cdot 3$ et $18 = 2 \\cdot 3^2$.' },
          { texto: 'Facteurs communs, plus petit exposant : $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Tous les facteurs, plus grand exposant : $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Puissances et racines',
      teoria: [
        "Une puissance est une multiplication répétée : $a^n$ multiplie la base $a$ par elle-même $n$ fois. La racine carrée fait l'inverse : elle cherche le nombre qui, au carré, donne le radicande.",
        "Avec la même base, multiplier additionne les exposants et diviser les soustrait. Élever une puissance à une autre multiplie les exposants.",
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Simplifie $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Multiplier additionne : $x^{5+3} = x^8$.' }, { texto: 'Diviser soustrait : $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Notation scientifique',
      teoria: [
        "Elle sert à écrire des nombres très grands ou très petits sans une rangée de zéros : un nombre entre 1 et 10 multiplié par une puissance de 10.",
        "L'exposant compte de combien de rangs la virgule s'est déplacée : positif si le nombre est grand, négatif s'il est inférieur à 1. Pour multiplier, on multiplie les nombres et on additionne les exposants.",
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Écris $0.00052$ en notation scientifique.',
        pasos: [{ texto: "La virgule se déplace de 4 rangs vers la droite jusqu'à $5.2$." }, { texto: 'Exposant négatif : $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Opérations sur les fractions',
      teoria: [
        "Une fraction $\\frac{a}{b}$, ce sont $a$ parts d'un tout partagé en $b$. On la simplifie en divisant en haut et en bas par le même nombre.",
        "Pour additionner ou soustraire, il faut un dénominateur commun. Pour multiplier, numérateur par numérateur et dénominateur par dénominateur. Pour diviser, on multiplie par la fraction inversée.",
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Calcule $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Dénominateur commun 12 : $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Additionne les numérateurs : $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Nombres décimaux',
      teoria: [
        "Un décimal est une autre façon d'écrire une fraction : $\\frac{3}{4}$ vaut $3 \\div 4 = 0.75$. Les fractions dont le dénominateur ne contient que les facteurs 2 et 5 donnent des décimaux exacts.",
        "Pour multiplier des décimaux, on multiplie comme des entiers, puis on place autant de chiffres après la virgule qu'en ont les deux facteurs ensemble.",
      ],
      ejemplo: {
        enunciado: 'Calcule $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'Il y a deux décimales au total : $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Pourcentages',
      teoria: [
        "Un pourcentage est une fraction de dénominateur 100 : 25 % vaut $\\frac{25}{100} = 0.25$. Calculer $p$ % d'une quantité, c'est la multiplier par $\\frac{p}{100}$.",
        "Pour augmenter de $p$ %, on multiplie par $1 + \\frac{p}{100}$ ; pour une remise, par $1 - \\frac{p}{100}$. Ainsi, le calcul se fait en une étape.",
      ],
      formula: 'p\\,\\% \\text{ de } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Un manteau à 800 a une remise de 15 %. Combien paie-t-on ?',
        pasos: [{ texto: 'Coefficient : $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Règle de trois',
      teoria: [
        "Deux grandeurs sont proportionnelles si, quand l'une double, l'autre double aussi (plus de cahiers, plus d'argent). Leurs rapports sont alors égaux et on résout par un produit en croix.",
        "Elles sont inversement proportionnelles si, quand l'une double, l'autre est divisée par deux (plus de personnes, moins de jours). Dans ce cas, c'est le produit qui reste constant.",
      ],
      formula: '\\text{directe : } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{inverse : } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Si 3 kg coûtent 45, combien coûtent 5 kg ?',
        pasos: [{ texto: 'Directe : $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Expressions algébriques',
      teoria: [
        "En algèbre, les lettres représentent des nombres qui peuvent varier. Une expression comme $3x^2 - 2x + 1$ a des termes ; ceux qui ont la même partie littérale ($5x$ et $-2x$) sont semblables et peuvent s'additionner.",
        "Factoriser, c'est écrire une expression comme un produit. Un trinôme $x^2 + bx + c$ se factorise en cherchant deux nombres dont la somme fait $b$ et le produit $c$.",
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Factorise $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Deux nombres de somme $-5$ et de produit $6$ : $-2$ et $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Équations du premier degré',
      teoria: [
        "Une équation est une égalité avec une inconnue. La résoudre, c'est trouver la valeur qui la rend vraie. La règle d'or : ce que tu fais d'un côté, fais-le de l'autre.",
        "On développe les parenthèses, on regroupe les $x$ d'un côté et les nombres de l'autre, puis on divise par le coefficient de $x$. On peut toujours vérifier en remplaçant.",
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Résous $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Développe : $2x + 6 = 5x - 9$.' }, { texto: 'Regroupe : $6 + 9 = 5x - 2x$, donc $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Équations du second degré',
      teoria: [
        "Une équation du second degré a la forme $ax^2 + bx + c = 0$ et peut avoir deux, une ou aucune solution réelle : ce sont les points où la parabole coupe l'axe des x.",
        "Si elle se factorise facilement, chaque facteur égal à zéro donne une solution. Sinon, la formule générale marche toujours ; le discriminant $\\Delta = b^2 - 4ac$ indique combien il y a de solutions.",
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Résous $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Factorise : $(x - 3)(x + 2) = 0$.' }, { texto: 'Solutions : $x = 3$ et $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: "Systèmes d'équations",
      teoria: [
        "Un système 2×2, ce sont deux équations à deux inconnues ; la solution est le couple $(x, y)$ qui vérifie les deux à la fois : le point où deux droites se croisent.",
        "Par combinaison, on multiplie les équations pour qu'une inconnue s'annule en les additionnant. Par substitution, on isole une inconnue et on la remplace dans l'autre équation.",
      ],
      ejemplo: {
        enunciado: 'Résous $x + y = 7$ et $x - y = 1$.',
        pasos: [{ texto: 'Additionne les deux : $2x = 8$, donc $x = 4$.' }, { texto: 'Remplace : $4 + y = 7$, donc $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Inéquations',
      teoria: [
        "Une inéquation compare avec $<$, $>$, $\\le$ ou $\\ge$, et sa solution n'est pas un nombre mais un intervalle : toutes les valeurs qui la vérifient.",
        "On la résout comme une équation, avec une différence importante : quand on multiplie ou divise par un nombre négatif, le sens de l'inégalité s'inverse.",
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Résous $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Soustrais 4 : $-3x \\ge 6$.' }, { texto: 'Divise par $-3$ et inverse : $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: "Qu'est-ce qu'une fonction",
      teoria: [
        "Une fonction est une règle qui associe à chaque entrée $x$ exactement une sortie $f(x)$. L'évaluer, c'est remplacer $x$ par un nombre.",
        "Le domaine de définition, ce sont les entrées permises : pas de division par zéro, pas de racine carrée d'un négatif, et le logarithme n'accepte que des positifs. Composer, $f(g(x))$, c'est utiliser la sortie de l'une comme entrée de l'autre.",
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Si $f(x) = 2x + 1$, calcule $f(3)$.',
        pasos: [{ texto: 'Remplace : $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Fonctions affines et pente',
      teoria: [
        "Une fonction $y = mx + b$ se représente par une droite. La pente $m$ indique de combien $y$ monte quand $x$ avance d'une unité ; l'ordonnée à l'origine $b$ est l'endroit où elle coupe l'axe des y.",
        "Avec deux points, on obtient la pente en divisant la variation de $y$ par celle de $x$. Puis on remplace un point pour trouver $b$.",
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Droite passant par $(1, 3)$ et $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, donc $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Fonctions du second degré',
      teoria: [
        "La courbe de $y = ax^2 + bx + c$ est une parabole : elle est tournée vers le haut si $a > 0$ et vers le bas si $a < 0$. Son point extrême est le sommet.",
        "Le $x$ du sommet vaut $-\\frac{b}{2a}$ ; le $y$ s'obtient en remplaçant. Le discriminant dit combien de fois elle coupe l'axe des x : deux fois s'il est positif, une fois s'il est nul, jamais s'il est négatif.",
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Sommet de $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$ : sommet $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Exponentielles et logarithmes',
      teoria: [
        "Dans une fonction exponentielle $b^x$, la variable est dans l'exposant : elle croît en multipliant, pas en additionnant. Les intérêts composés et les populations croissent ainsi.",
        "Le logarithme est l'opération inverse : $\\log_b y$ demande à quel exposant il faut élever $b$ pour obtenir $y$. Le logarithme d'un produit est la somme des logarithmes.",
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Résous $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Donc $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Fonctions trigonométriques',
      teoria: [
        "Le sinus et le cosinus décrivent ce qui se répète : ondes, pendules, saisons. Les angles de 30°, 45° et 60° ont des valeurs exactes qu'il vaut la peine de connaître.",
        "En mathématiques, on mesure souvent les angles en radians : 180° valent $\\pi$. La période de $\\sin(bx)$ est $\\frac{2\\pi}{b}$ : plus $b$ est grand, plus elle se répète vite.",
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Convertis $60^\\circ$ en radians.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Angles',
      teoria: [
        "Deux angles sont complémentaires s'ils font 90° ensemble et supplémentaires s'ils font 180°. Les trois angles d'un triangle font toujours 180°.",
        "Un polygone à $n$ côtés se découpe en $n - 2$ triangles, donc ses angles font $180° (n - 2)$. S'il est régulier, chaque angle vaut cette somme divisée par $n$.",
      ],
      formula: '\\text{somme} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: "Angle intérieur d'un hexagone régulier.",
        pasos: [{ texto: 'Somme : $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Aires et périmètres',
      teoria: [
        "Le périmètre est la longueur du contour d'une figure ; l'aire, la surface qu'elle occupe. Un rectangle a pour aire base fois hauteur, et un triangle la moitié.",
        'Le disque a pour aire $\\pi r^2$ et le cercle pour longueur $2\\pi r$. $\\pi$ vaut environ 3,1416.',
      ],
      formula: 'A_{\\triangle} = \\frac{b \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: "Aire d'un disque de rayon 3.",
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Théorème de Pythagore',
      teoria: [
        "Dans un triangle rectangle, le carré de l'hypoténuse (le plus grand côté) est égal à la somme des carrés des deux autres côtés.",
        "Il permet de trouver n'importe quel côté à partir des deux autres, et de mesurer des distances : la distance entre deux points du plan est une hypoténuse.",
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Côtés de 6 et 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Volumes',
      teoria: [
        "Le volume mesure l'espace qu'occupe un solide. Un prisme ou un cylindre ont pour volume l'aire de la base fois la hauteur.",
        "Un cône a le tiers du volume du cylindre de même base et même hauteur, et une boule occupe $\\frac{4}{3}\\pi r^3$.",
      ],
      formula: 'V_{\\text{cyl}} = \\pi r^2 h \\qquad V_{\\text{boule}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Cylindre de rayon 2 et de hauteur 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Trigonométrie dans le triangle',
      teoria: [
        "Dans un triangle rectangle, chaque angle aigu relie deux côtés : le sinus est opposé sur hypoténuse, le cosinus adjacent sur hypoténuse et la tangente opposé sur adjacent.",
        "Avec un côté et un angle, on obtient les autres côtés sans les mesurer : c'est ainsi qu'on calcule la hauteur d'un immeuble à partir de son ombre.",
      ],
      formula: '\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}} \\quad \\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}} \\quad \\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}',
      ejemplo: {
        enunciado: 'Hypoténuse 10 et angle de 30° : côté opposé.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Moyenne, médiane et mode',
      teoria: [
        "Ils résument une série de données en un seul nombre. La moyenne est la somme divisée par le nombre de données. Le mode est la valeur la plus fréquente.",
        "La médiane est la valeur du milieu une fois les données rangées ; avec un nombre pair, c'est la moyenne des deux du milieu. Elle résiste mieux que la moyenne aux valeurs extrêmes.",
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Médiane de $3, 9, 4, 7$.',
        pasos: [{ texto: 'Range : $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Probabilités',
      teoria: [
        "La probabilité mesure à quel point un événement est possible, de 0 (impossible) à 1 (certain). Si tous les résultats sont équiprobables, c'est cas favorables sur cas possibles.",
        "Pour deux événements à la suite, on multiplie les probabilités. Sans remise, le second comptage change : il y a un élément de moins.",
      ],
      formula: 'P(A) = \\frac{\\text{favorables}}{\\text{possibles}}',
      ejemplo: {
        enunciado: 'Probabilité de faire 6 avec un dé.',
        pasos: [{ texto: 'Un cas favorable sur six : $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Dénombrement',
      teoria: [
        "Compter sans tout énumérer. On peut ranger $n$ objets distincts de $n!$ façons ($n$ factorielle). Si on n'en choisit que $k$ et que l'ordre compte, c'est $n(n-1)\\cdots$ avec $k$ facteurs.",
        "Si l'ordre ne compte pas (une équipe, pas un podium), on divise par les $k!$ façons de ranger les élus : ce sont les combinaisons.",
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Équipes de 2 parmi 4 personnes.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Loi normale',
      teoria: [
        "Beaucoup de mesures (tailles, erreurs, notes) se répartissent en cloche autour de la moyenne $\\mu$ ; l'écart-type $\\sigma$ indique sa largeur.",
        "Règle 68-95-99,7 : environ 68 % des données sont à un écart-type de la moyenne, 95 % à deux et 99,7 % à trois. Le score z dit à combien d'écarts-types se trouve une valeur.",
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Moyenne 100, écart-type 15 : score z de 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Limites',
      teoria: [
        'La limite indique la valeur dont $f(x)$ s\'approche quand $x$ s\'approche d\'un nombre, même si la fonction ne prend pas cette valeur à cet endroit. Si la fonction est continue, comme un polynôme, il suffit de remplacer.',
        'Si en remplaçant on obtient $\\frac{0}{0}$, il n\'y a pas encore de réponse : c\'est une forme indéterminée. On factorise, on simplifie le facteur qui s\'annule et on remplace à nouveau. À l\'infini, ce sont les termes de plus haut degré qui comptent.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Calcule $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Remplacer donne $\\frac{0}{0}$ : factorise $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Simplifie : il reste $x + 3$.' }, { texto: 'Remplace : $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Dérivées',
      teoria: [
        'La dérivée mesure à quelle vitesse une fonction change : c\'est la pente de la tangente en chaque point. Si la position est $f(t)$, sa dérivée est la vitesse.',
        'Pour les polynômes, la règle de la puissance suffit : on descend l\'exposant en facteur et on lui retire un. La dérivée d\'une somme est la somme des dérivées, et celle d\'une constante vaut zéro.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Dérive $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Règles de dérivation',
      teoria: [
        'Certaines dérivées valent la peine d\'être connues par cœur : $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ et $(\\cos x)\' = -\\sin x$.',
        'Pour un produit, on utilise la règle du produit, et pour une fonction dans une autre, la règle de la chaîne : on dérive la fonction extérieure en laissant l\'intérieur tel quel et on multiplie par la dérivée de l\'intérieur.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Dérive $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Extérieur : $3(2x + 1)^2$.' }, { texto: 'Intérieur : $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Intégrales',
      teoria: [
        'Intégrer, c\'est le chemin inverse de la dérivation : on cherche une fonction $F$ dont la dérivée est celle qu\'on a. Comme les constantes disparaissent en dérivant, on ajoute un $C$.',
        'L\'intégrale définie entre $a$ et $b$ mesure l\'aire (signée) sous la courbe. On la calcule avec une primitive : $F(b) - F(a)$. Pour vérifier une intégrale, dérive le résultat.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Calcule $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Une primitive est $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Applications de l\'analyse',
      teoria: [
        'En un maximum ou un minimum, la tangente est horizontale, donc la dérivée vaut zéro. Ces points s\'appellent points critiques, et c\'est ainsi qu\'on optimise : la boîte de plus grand volume, le coût le plus bas.',
        'L\'intégrale définie calcule des aires, des distances parcourues à partir de la vitesse ou des quantités accumulées dans le temps.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{max ou min}',
      ejemplo: {
        enunciado: 'Où $f(x) = x^2 - 6x + 2$ atteint-elle son minimum ?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vecteurs',
      teoria: [
        'Un vecteur a une norme et une direction ; dans le plan, il s\'écrit avec deux composantes. On les additionne et on les multiplie par un nombre composante par composante.',
        'Le produit scalaire multiplie composante par composante et additionne : s\'il vaut zéro, les vecteurs sont perpendiculaires. La norme est la longueur du vecteur, et on la calcule avec Pythagore.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Produit scalaire de $(2, 3)$ et $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrices',
      teoria: [
        'Une matrice est un tableau de nombres en lignes et en colonnes. Deux matrices de même taille s\'additionnent coefficient par coefficient.',
        'Pour multiplier, chaque coefficient du résultat est une ligne de la première fois une colonne de la seconde : on multiplie dans l\'ordre et on additionne. L\'ordre compte : $AB$ n\'est presque jamais égal à $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Coefficient (1,1) de $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Ligne 1 par colonne 1 : $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Déterminants',
      teoria: [
        'Le déterminant est un nombre calculé à partir d\'une matrice carrée. S\'il vaut zéro, la matrice n\'a pas d\'inverse et le système associé n\'a pas de solution unique.',
        'Pour une 2×2, c\'est la diagonale principale moins l\'autre. Pour une 3×3, on développe selon une ligne : chaque coefficient fois le déterminant de ce qui reste en barrant sa ligne et sa colonne, en alternant les signes.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Déterminant de $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Systèmes et matrices',
      teoria: [
        'Un système d\'équations s\'écrit $Ax = b$ : la matrice des coefficients fois le vecteur des inconnues. Si $\\det A \\neq 0$, il y a une solution unique.',
        'La règle de Cramer la donne avec des déterminants : pour chaque inconnue, on remplace sa colonne par $b$ et on divise par $\\det A$. On peut aussi utiliser l\'inverse : $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Résous $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, donc $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Propositions et tables de vérité',
      teoria: [
        'Une proposition est une affirmation vraie (1) ou fausse (0). On les combine avec des connecteurs : non ($\\lnot$), et ($\\land$), ou ($\\lor$), si… alors ($\\rightarrow$) et si et seulement si ($\\leftrightarrow$).',
        'L\'implication $p \\rightarrow q$ n\'est fausse que si $p$ est vraie et $q$ fausse. Une table de vérité essaie toutes les combinaisons ; si elle est vraie partout, c\'est une tautologie.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Avec $p = 1$ et $q = 0$, combien vaut $p \\rightarrow q$ ?',
        pasos: [{ texto: 'Du vrai mène au faux : l\'implication est fausse, elle vaut $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Ensembles',
      teoria: [
        'Un ensemble est une collection d\'éléments sans répétition. La réunion $A \\cup B$ rassemble ceux des deux ; l\'intersection $A \\cap B$ garde les éléments communs.',
        'En comptant une réunion, les éléments communs seraient comptés deux fois : c\'est pourquoi on les soustrait (principe d\'inclusion-exclusion). Un ensemble de $n$ éléments a $2^n$ sous-ensembles.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 jouent au football, 15 au basket et 5 aux deux. Combien jouent à quelque chose ?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Bases de numération',
      teoria: [
        'Nous comptons en base 10, mais les ordinateurs utilisent la base 2 (binaire) : seulement les chiffres 0 et 1. Chaque position vaut une puissance de la base : 1, 2, 4, 8, 16…',
        'Pour passer en décimal, on additionne les valeurs des positions. Pour passer en binaire, on divise par 2 encore et encore et on lit les restes de bas en haut. L\'hexadécimal (base 16) utilise A à F pour 10 à 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Convertis $13$ en binaire.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'De bas en haut : $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Suites et récurrence',
      teoria: [
        'La récurrence démontre qu\'une propriété est vraie pour tous les entiers naturels : on la vérifie pour le premier et on montre que, si elle est vraie pour $n$, elle l\'est aussi pour $n + 1$. C\'est comme une rangée de dominos.',
        'C\'est ainsi qu\'on démontre des formules comme la somme de Gauss ou celle des impairs. Une suite récurrente définit chaque terme à partir du précédent.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Somme de 1 à 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Le calcul mental entraîne la mémoire de travail et te dit tout de suite si un résultat a du sens. Il ne s\'agit pas de vitesse pure, mais de découper les nombres en morceaux faciles.',
      errores: [
        'Additionner en colonnes dans sa tête : on perd les retenues. Va du plus grand au plus petit.',
        'Oublier de compenser après avoir arrondi : si tu as ajouté 50 au lieu de 49, retire 1.',
        'Confondre 10 % avec diviser par 100 : c\'est diviser par 10.',
      ],
      consejo: 'Peu mais souvent : une série par jour vaut mieux que dix le dimanche. Avant d\'utiliser la calculatrice, estime le résultat de tête.',
    },
    aritmetica: {
      intro: 'L\'arithmétique est la base de tout le reste : l\'ordre des opérations, les nombres premiers et les puissances reviennent dans chaque unité suivante.',
      errores: [
        'Calculer de gauche à droite sans respecter les priorités : d\'abord les parenthèses, puis les puissances, ensuite multiplications et divisions.',
        'Croire que $(-3)^2$ et $-3^2$ sont pareils : le premier vaut 9 et le second −9.',
        'Additionner les exposants en additionnant des puissances : $2^3 + 2^2$ n\'est pas $2^5$.',
      ],
      consejo: 'Écris chaque étape sur une nouvelle ligne. Quand tu te trompes, ouvre « Voir les étapes » et cherche la ligne exacte où tu as dévié.',
    },
    fracciones: {
      intro: 'Fractions, décimaux et pourcentages sont trois façons d\'écrire la même chose : une partie d\'un tout. Les proportions servent pour les recettes, les cartes, les remises et les conversions.',
      errores: [
        'Additionner numérateurs et dénominateurs : $\\frac{1}{2} + \\frac{1}{3}$ n\'est pas $\\frac{2}{5}$. Cherche le dénominateur commun.',
        'Additionner deux remises successives : 20 % puis 10 % ne font pas 30 %.',
        'Utiliser une règle de trois directe pour une proportion inverse : plus d\'ouvriers mettent moins de jours.',
      ],
      consejo: 'Passe à la forme qui t\'arrange : le pourcentage en décimal pour multiplier, la fraction pour simplifier. Et demande-toi d\'abord si le résultat doit être plus grand ou plus petit.',
    },
    algebra: {
      intro: 'L\'algèbre utilise des lettres pour parler de nombres qu\'on ne connaît pas encore. Résoudre, c\'est faire la même chose des deux côtés de l\'équation jusqu\'à isoler l\'inconnue.',
      errores: [
        'Passer un terme de l\'autre côté sans changer son signe.',
        'Oublier d\'inverser l\'inégalité en multipliant ou en divisant par un négatif.',
        'Barrer des termes dans une fraction : dans $\\frac{x + 2}{2}$, le 2 ne se simplifie pas.',
      ],
      consejo: 'Vérifie chaque solution en la remplaçant dans l\'équation de départ : si elle ne marche pas, il y a une erreur dans une étape.',
    },
    funciones: {
      intro: 'Une fonction décrit comment une quantité dépend d\'une autre. Lire son graphique (où elle monte, où elle coupe les axes, à quelle vitesse elle croît) compte autant que la calculer.',
      errores: [
        'Confondre $f(x + 1)$ avec $f(x) + 1$.',
        'Oublier le domaine : racines de négatifs, divisions par zéro et logarithmes de nombres non positifs.',
        'Mélanger degrés et radians dans les fonctions trigonométriques.',
      ],
      consejo: 'Trace chaque fonction avec « Essayer dans l\'outil » et change un seul nombre à la fois pour voir ce qu\'il fait à la courbe.',
    },
    geometria: {
      intro: 'La géométrie mesure les formes et les espaces : angles, aires, volumes et distances. Pythagore et la trigonométrie relient les longueurs aux angles.',
      errores: [
        'Confondre le périmètre (le bord) avec l\'aire (la surface).',
        'Utiliser le diamètre au lieu du rayon dans $\\pi r^2$.',
        'Oublier les unités au carré ou au cube : m² pour les aires, m³ pour les volumes.',
      ],
      consejo: 'Fais toujours un dessin, même à main levée, et notes-y les données et ce que tu cherches.',
    },
    probabilidad: {
      intro: 'La statistique résume des données et la probabilité mesure l\'incertitude. Ensemble, elles servent à décider avec une information incomplète.',
      errores: [
        'Additionner les probabilités d\'événements qui peuvent arriver en même temps.',
        'Oublier que, sans remise, le total change au deuxième tirage.',
        'Utiliser des permutations quand l\'ordre ne compte pas, ou des combinaisons quand il compte.',
      ],
      consejo: 'Avant de calculer, compte combien de résultats sont possibles et décide si l\'ordre compte. Une estimation rapide évite les réponses impossibles, comme une probabilité supérieure à 1.',
    },
    calculo: {
      intro: 'L\'analyse étudie le changement : la dérivée mesure à quelle vitesse quelque chose change et l\'intégrale combien s\'accumule. C\'est la langue de la physique, de l\'économie et de l\'ingénierie.',
      errores: [
        'Considérer comme terminée une limite qui donne $\\frac{0}{0}$ : c\'est une forme indéterminée, il faut simplifier.',
        'Dériver un produit en multipliant les dérivées : il faut la règle du produit.',
        'Oublier de multiplier par la dérivée de l\'intérieur dans la règle de la chaîne.',
      ],
      consejo: 'Vérifie tes intégrales en dérivant le résultat, et tes dérivées en regardant la pente sur le graphique.',
    },
    lineal: {
      intro: 'L\'algèbre linéaire travaille avec beaucoup de nombres à la fois dans des vecteurs et des matrices. Elle est derrière les images 3D, l\'intelligence artificielle et les grands systèmes d\'équations.',
      errores: [
        'Multiplier des matrices coefficient par coefficient : le produit, c\'est ligne par colonne.',
        'Supposer que $AB = BA$ : c\'est presque jamais vrai.',
        'Oublier d\'alterner les signes en développant un déterminant 3×3.',
      ],
      consejo: 'Écris les matrices bien alignées et sans te presser, et vérifie la solution d\'un système en la remplaçant dans toutes les équations.',
    },
    logica: {
      intro: 'La logique étudie ce qui découle de quoi, et les mathématiques discrètes comptent et organisent des objets séparés. Ce sont les bases de la programmation et des démonstrations.',
      errores: [
        'Croire qu\'une implication avec une prémisse fausse est fausse : elle n\'est fausse que si la prémisse est vraie et la conclusion fausse.',
        'Compter deux fois les éléments communs en réunissant des ensembles.',
        'Lire les restes de haut en bas en passant au binaire : ils se lisent de bas en haut.',
      ],
      consejo: 'En cas de doute, fais la table complète ou écris tous les cas : en mathématiques discrètes, tout énumérer est une façon valable de vérifier.',
    },
  },
}
