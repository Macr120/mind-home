import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Pendule",
      "resumen": "Une masse suspendue à un fil qui va et vient. Son rythme dépend de la longueur du fil et de la gravité, presque pas du poids ni de l'endroit d'où tu le lâches.",
      "puntos": [
        "Quand tu le lâches, la gravité le tire vers le bas et échange hauteur contre vitesse : en bas il va le plus vite.",
        "La période (aller-retour) vaut 2π·√(longueur ÷ gravité) : un fil quatre fois plus long met deux fois plus de temps.",
        "Avec de petits angles, la période change à peine : c'est pourquoi on a utilisé les pendules pour mesurer le temps."
      ],
      "prueba": [
        "Emmène-le sur la Lune : combien plus lentement oscille-t-il ?",
        "Trouve la longueur qui donne une période de 2 secondes sur Terre."
      ],
      "vida": "Horloges à balancier, balançoires, le métronome, une grue avec sa charge."
    },
    "tiro": {
      "nombre": "Tir parabolique",
      "resumen": "Une balle lancée avec un angle dessine une parabole : elle avance à vitesse constante pendant que la gravité la freine en montant et l'accélère en descendant.",
      "puntos": [
        "La vitesse se divise en deux : l'horizontale ne change pas et la gravité agit sur la verticale.",
        "Elle monte jusqu'à ce que sa vitesse verticale soit nulle, puis retombe aussi vite qu'elle est montée.",
        "Sans air, la plus grande portée est à 45° ; des angles qui font 90° ensemble (30° et 60°) arrivent au même endroit."
      ],
      "prueba": [
        "Compare 30° et 60° : même portée, hauteur différente.",
        "Lance-la sur Jupiter et sur la Lune avec la même force."
      ],
      "vida": "Un coup franc, le jet d'un tuyau d'arrosage, un saut en longueur, les feux d'artifice."
    },
    "resorte": {
      "nombre": "Ressort et masse",
      "resumen": "Une masse suspendue à un ressort monte et descend. La loi de Hooke dit que le ressort pousse d'autant plus fort qu'on l'étire.",
      "puntos": [
        "Force = k × allongement : k mesure la dureté du ressort.",
        "Avec le poids, il reste étiré de mg ÷ k ; si tu le tires plus et le lâches, il oscille autour de ce point.",
        "La période vaut 2π·√(masse ÷ k) : elle ne dépend ni de combien tu le tires ni de la gravité."
      ],
      "prueba": [
        "Multiplie la masse par quatre : la période double-t-elle ?",
        "Trouve un ressort qui met exactement 1 seconde."
      ],
      "vida": "La suspension d'une voiture, un matelas, un peson à ressort, le trampoline."
    },
    "atomo": {
      "nombre": "L'atome",
      "resumen": "Un noyau de protons et de neutrons, avec des électrons autour rangés en couches. De l'hydrogène au calcium, le nombre de protons dit de quel élément il s'agit.",
      "puntos": [
        "Le numéro atomique (Z) est le nombre de protons ; un atome neutre a autant d'électrons.",
        "Les électrons remplissent des couches : 2 dans la première et 8 dans les suivantes (pour ces premiers éléments).",
        "Ceux de la dernière couche décident comment il réagit : avec la couche pleine (gaz nobles), il réagit à peine."
      ],
      "prueba": [
        "Passe du néon au sodium : que devient la dernière couche ?",
        "Trouve les éléments avec un seul électron sur la dernière couche."
      ],
      "vida": "Le carbone du vivant, l'oxygène que tu respires, le sodium et le chlore du sel, le calcium de tes os."
    },
    "moleculas": {
      "nombre": "Molécules en 3D",
      "resumen": "Des atomes reliés par des liaisons forment des molécules à la forme précise. Cette forme explique beaucoup de leurs propriétés.",
      "puntos": [
        "Chaque liaison est une paire d'électrons partagée ; une liaison double en partage deux.",
        "Les paires d'électrons se repoussent et s'écartent le plus possible : c'est de là que viennent les angles.",
        "L'eau est coudée parce que l'oxygène a deux paires libres qui poussent les hydrogènes."
      ],
      "prueba": [
        "Compare l'eau et le CO₂ : tous deux ont trois atomes, pourquoi l'un est-il droit ?",
        "Fais tourner le méthane et trouve sa forme de pyramide à quatre faces."
      ],
      "vida": "L'eau, le gaz des sodas (CO₂), le gaz naturel (méthane), les nettoyants à l'ammoniac, l'éthylène qui fait mûrir les fruits."
    },
    "gases": {
      "nombre": "Un gaz dans une boîte",
      "resumen": "Un gaz, ce sont des particules qui se cognent sans arrêt. La pression est la force de ces chocs contre les parois.",
      "puntos": [
        "Plus de chaleur = particules plus rapides = chocs plus forts et plus de pression.",
        "Moins de place = plus de chocs par seconde contre chaque paroi : la pression monte.",
        "La loi des gaz parfaits le résume : P·V = n·R·T."
      ],
      "prueba": [
        "Double la température : la pression double-t-elle aussi ?",
        "Réduis le volume de moitié et regarde ce qui arrive à la pression."
      ],
      "vida": "Un pneu gonflé, un autocuiseur, un ballon au soleil, un aérosol qui refroidit quand on l'utilise."
    },
    "celula": {
      "nombre": "La cellule",
      "resumen": "L'unité du vivant, vue de l'intérieur. Touche chaque partie pour voir ce qu'elle fait ; passe de la cellule animale à la végétale pour comparer.",
      "puntos": [
        "Le noyau garde l'ADN : les instructions pour fabriquer tout ce dont la cellule a besoin.",
        "Ribosomes, réticulum et appareil de Golgi forment une usine : ils fabriquent les protéines, les plient, les emballent et les expédient.",
        "Les mitochondries tirent l'énergie des aliments ; les plantes ont en plus des chloroplastes pour capter la lumière du soleil."
      ],
      "prueba": [
        "Trouve les trois choses que seule la cellule végétale possède.",
        "Suis le trajet d'une protéine : du noyau jusqu'à la membrane."
      ],
      "vida": "Ton corps compte environ 30 000 milliards de cellules ; une feuille d'épinard, des millions de chloroplastes."
    },
    "adn": {
      "nombre": "ADN",
      "resumen": "La double hélice qui garde l'information génétique : deux brins enroulés reliés par des paires de bases.",
      "puntos": [
        "Il y a quatre bases : A, T, G et C. A s'unit toujours à T et G à C.",
        "A–T s'unit par 2 liaisons hydrogène et G–C par 3 : plus de G et de C rendent l'ADN plus résistant à la chaleur.",
        "Chaque brin sert de modèle à l'autre : c'est ainsi que l'ADN se copie quand une cellule se divise."
      ],
      "prueba": [
        "Monte G et C à 100 % et compte les liaisons hydrogène.",
        "Lis le brin et écris toi-même le complémentaire avant de le regarder."
      ],
      "vida": "Tests de paternité, vaccins à ARN, police scientifique, le pain et la bière (levures)."
    },
    "poblacion": {
      "nombre": "Proie et prédateur",
      "resumen": "Des lapins et des renards dans un pré. Leurs populations montent et descendent en cycles : quand il y a beaucoup de lapins, les renards prospèrent, puis leur nourriture se fait rare.",
      "puntos": [
        "Les lapins se reproduisent seuls ; les renards ne grandissent que s'ils chassent des lapins.",
        "Beaucoup de lapins → plus de renards → moins de lapins → les renards ont faim et diminuent → les lapins se rétablissent.",
        "Le cycle des renards a un peu de retard sur celui des lapins (modèle de Lotka-Volterra)."
      ],
      "prueba": [
        "Commence pile à l'équilibre : y a-t-il des cycles ?",
        "Augmente la natalité : qui en profite le plus, lapins ou renards ?"
      ],
      "vida": "Lynx et lièvres au Canada, ravageurs et leurs prédateurs dans les champs, les poissons d'un lac."
    },
    "superficies": {
      "nombre": "Fonctions en 3D",
      "resumen": "Une fonction de deux variables, z = f(x, y), est un paysage : à chaque point du sol correspond une hauteur.",
      "puntos": [
        "Le paraboloïde est un bol avec un minimum ; la selle monte dans un sens et descend dans l'autre.",
        "Changer « a » étire le paysage vers le haut ; changer « b » le resserre ou l'élargit sur les côtés.",
        "Les couleurs indiquent la hauteur : c'est ainsi qu'on lit les cartes de relief et de température."
      ],
      "prueba": [
        "Trouve la fonction qui a un point minimum dans un sens et maximum dans l'autre.",
        "Augmente « b » sur l'onde et compte les sommets."
      ],
      "vida": "Cartes topographiques, antennes paraboliques, le toit de certains stades (paraboloïde hyperbolique), la courbe de Gauss."
    },
    "solidos": {
      "nombre": "Solides et volume",
      "resumen": "Cube, cylindre, cône, sphère et pyramide : ce qu'ils contiennent (volume) et combien de peau ils ont (aire).",
      "puntos": [
        "Le volume d'un prisme ou d'un cylindre, c'est sa base fois sa hauteur.",
        "Un cône ou une pyramide tient exactement trois fois dans le cylindre ou le prisme de même base et même hauteur.",
        "En doublant les mesures, l'aire est multipliée par 4 et le volume par 8."
      ],
      "prueba": [
        "Avec le même rayon et la même hauteur, compare le cylindre et le cône.",
        "Double le côté du cube et regarde de combien grandit le volume."
      ],
      "vida": "Une canette, un cornet de glace, un ballon, les pyramides, combien de litres tient une citerne."
    },
    "trigonometria": {
      "nombre": "Cercle trigonométrique",
      "resumen": "Un point qui tourne sur un cercle de rayon 1 : sa hauteur est le sinus et sa largeur le cosinus. En tournant, il dessine une onde.",
      "puntos": [
        "L'angle se mesure depuis la droite, dans le sens inverse des aiguilles d'une montre ; 360° = 2π radians.",
        "Sinus = hauteur du point, cosinus = distance vers le côté ; toujours sin² + cos² = 1.",
        "Si tu déroules la hauteur pendant qu'il tourne, tu obtiens la sinusoïde : la forme du son et de la lumière."
      ],
      "prueba": [
        "Trouve les angles où le sinus vaut 0,5.",
        "Dans quels quadrants le cosinus est-il négatif ?"
      ],
      "vida": "Les ondes sonores, le courant alternatif, les marées, la position d'une nacelle de grande roue."
    },
    "sistemaSolar": {
      "nombre": "Système solaire",
      "resumen": "Les huit planètes tournent autour du Soleil avec leurs durées réelles. Choisis-en une pour voir à quelle distance elle est, combien dure son année et combien tu y pèserais.",
      "puntos": [
        "La gravité du Soleil les garde en orbite : sans elle, elles partiraient en ligne droite.",
        "Plus c'est loin, plus c'est lent : Mercure fait le tour en 88 jours et Neptune met 165 ans.",
        "Troisième loi de Kepler : l'année au carré divisée par la distance au cube donne la même chose pour toutes (en années et en UA, presque 1)."
      ],
      "prueba": [
        "Augmente les jours par seconde et compte combien de tours fait Mercure pendant que la Terre en fait un.",
        "Compare la gravité de Jupiter à celle de la Terre : combien y pèserais-tu ?"
      ],
      "vida": "Le calendrier (une année = un tour du Soleil), les planètes visibles au crépuscule, les missions de la NASA vers Mars."
    },
    "estaciones": {
      "nombre": "Les saisons",
      "resumen": "La Terre tourne autour du Soleil avec son axe incliné. C'est cette inclinaison, et non la distance au Soleil, qui fait l'été et l'hiver.",
      "puntos": [
        "L'axe pointe toujours vers le même endroit du ciel : en milieu d'année le nord regarde le Soleil, et en fin d'année, le sud.",
        "Avec le Soleil plus haut, ses rayons arrivent plus droit et le jour dure plus longtemps : c'est l'été.",
        "C'est pourquoi quand c'est l'été au nord, c'est l'hiver au sud, et à l'équateur ça change à peine."
      ],
      "prueba": [
        "Mets l'inclinaison à 0° : y a-t-il encore des saisons ?",
        "Cherche ta latitude et compare les heures de jour du 21 juin (jour 172) et du 21 décembre (jour 355)."
      ],
      "vida": "Les longues journées d'été, le soleil de minuit en Norvège, les fêtes de décembre en plein été en Argentine."
    },
    "fasesLuna": {
      "nombre": "Phases de la Lune",
      "resumen": "La Lune a toujours une moitié éclairée par le Soleil ; selon sa place sur son orbite, depuis la Terre on voit plus ou moins de cette moitié.",
      "puntos": [
        "La Lune n'a pas de lumière propre : elle renvoie celle du Soleil.",
        "À la nouvelle lune, elle est entre la Terre et le Soleil (on voit sa face sombre) ; à la pleine lune, de l'autre côté.",
        "Un cycle complet dure environ 29,5 jours : c'est de là que vient l'idée de « mois »."
      ],
      "prueba": [
        "Trouve le jour où la moitié droite est éclairée (premier quartier).",
        "Trouve combien de jours séparent deux pleines lunes."
      ],
      "vida": "Les marées, les calendriers lunaires (Ramadan, Nouvel An chinois), Pâques, les éclipses."
    },
    "placas": {
      "nombre": "Tectonique des plaques",
      "resumen": "La croûte terrestre est découpée en plaques qui flottent sur le manteau et bougent de quelques centimètres par an. Là où elles se touchent naissent montagnes, volcans et séismes.",
      "puntos": [
        "Divergentes : les plaques s'écartent et le magma monte former un sol nouveau.",
        "Convergentes : elles se heurtent ; la plus dense plonge sous l'autre et des montagnes et des volcans surgissent.",
        "Transformantes : elles glissent côte à côte ; la tension s'accumule puis se libère d'un coup dans un séisme."
      ],
      "prueba": [
        "Combien de millions d'années faut-il pour ouvrir un océan de 3 000 km à 5 cm par an ?",
        "Compare la vitesse des plaques à celle de tes ongles."
      ],
      "vida": "Les séismes au Mexique et au Japon, l'Himalaya, les volcans de la ceinture de feu, l'Islande coupée en deux."
    },
    "refraccion": {
      "nombre": "La lumière qui se courbe",
      "resumen": "Un rayon de lumière passe de l'air à un matériau transparent et change de direction. Choisis l'eau, le verre ou le diamant et l'angle d'entrée.",
      "puntos": [
        "La lumière va plus lentement dans l'eau ou le verre ; en ralentissant de biais, le rayon se courbe vers la perpendiculaire (la normale).",
        "Loi de Snell-Descartes : n₁·sin(entrée) = n₂·sin(intérieur). Plus n est grand, plus il se courbe.",
        "À la sortie c'est l'inverse ; au-delà de l'angle limite, la lumière ne sort plus et rebondit en entier : réflexion totale."
      ],
      "prueba": [
        "Entre à 0° : le rayon se courbe-t-il ?",
        "Compare l'angle limite de l'eau et celui du diamant : pourquoi le diamant brille-t-il autant ?"
      ],
      "vida": "La cuillère qui semble cassée dans le verre, les lunettes, la fibre optique d'internet, l'arc-en-ciel."
    },
    "circuito": {
      "nombre": "Circuit électrique",
      "resumen": "Une pile et deux ampoules identiques, branchées l'une après l'autre (en série) ou chacune de son côté (en parallèle). Regarde le courant et leur éclat.",
      "puntos": [
        "La pile pousse les électrons ; la résistance de chaque ampoule les freine. Loi d'Ohm : courant = tension ÷ résistance.",
        "En série le courant traverse les deux ampoules : les résistances s'additionnent et les ampoules brillent moins.",
        "En parallèle chaque ampoule reçoit toute la tension : elles brillent plus, mais la pile fournit deux fois plus de courant et s'use plus vite."
      ],
      "prueba": [
        "Passe de série à parallèle : combien de fois plus de puissance reçoit chaque ampoule ?",
        "Double la tension : qu'arrive-t-il au courant et à la puissance ?"
      ],
      "vida": "Les maisons sont câblées en parallèle (éteindre une lampe n'éteint pas les autres) ; les vieilles guirlandes de Noël étaient en série."
    },
    "ph": {
      "nombre": "Acides et bases (pH)",
      "resumen": "Le pH indique à quel point un liquide est acide ou basique, de 0 à 14. L'indicateur universel change de couleur et chaque cran vaut dix fois le suivant.",
      "puntos": [
        "Les acides libèrent des ions H₃O⁺ dans l'eau ; les bases, des ions OH⁻ qui les leur prennent.",
        "7 est neutre (eau pure). En dessous c'est acide ; au-dessus, basique.",
        "L'échelle est logarithmique : pH 3 a dix fois plus de H₃O⁺ que pH 4 et cent fois plus que pH 5."
      ],
      "prueba": [
        "Combien de fois le citron (pH 2) est-il plus acide que le café (pH 5) ?",
        "Trouve la couleur de l'indicateur avec du savon."
      ],
      "vida": "Le suc gastrique, le jus de citron, le bicarbonate contre les brûlures d'estomac, l'eau de Javel, le pH de la piscine."
    },
    "estados": {
      "nombre": "Les états de l'eau",
      "resumen": "Chauffe ou refroidis de l'eau et regarde ce que font ses molécules : dans la glace elles vibrent sur place, dans le liquide elles glissent et dans la vapeur elles s'envolent.",
      "puntos": [
        "Plus de température, c'est plus de mouvement : les molécules s'agitent davantage et s'écartent.",
        "Au niveau de la mer la glace fond à 0 °C et l'eau bout à 100 °C.",
        "Pendant le changement d'état la température ne monte pas : la chaleur sert à libérer les molécules."
      ],
      "prueba": [
        "Trouve la température exacte où la glace devient liquide.",
        "Compare la vitesse des molécules à −50 °C et à 150 °C."
      ],
      "vida": "Les glaçons d'une boisson, l'autocuiseur, la vapeur de la douche ; en haute montagne l'eau bout sous 100 °C car la pression est plus faible."
    },
    "mendel": {
      "nombre": "Hérédité (Mendel)",
      "resumen": "Croise deux plants de petits pois et regarde de quelle couleur seront les fleurs de leurs descendants, avec l'échiquier de Punnett.",
      "puntos": [
        "Chaque plante a deux copies du gène de la couleur et en transmet une au hasard à chaque descendant.",
        "La copie violette (A) domine : une seule suffit pour que la fleur soit violette. Seul « aa » donne des fleurs blanches.",
        "C'est pourquoi deux plantes violettes Aa peuvent avoir des descendants blancs : un sur quatre, en moyenne."
      ],
      "prueba": [
        "Croise Aa × Aa : quelle proportion de fleurs violettes et blanches obtiens-tu ?",
        "Trouve un croisement où aucun descendant ne peut être blanc."
      ],
      "vida": "La couleur des yeux, les groupes sanguins, les maladies héréditaires, la sélection des plantes et des animaux."
    },
    "seleccion": {
      "nombre": "Sélection naturelle",
      "resumen": "Des papillons de nuit clairs et foncés vivent sur des troncs d'une couleur. Les oiseaux attrapent surtout ceux qu'on voit ; génération après génération, la couleur dominante change.",
      "puntos": [
        "Les papillons qui se confondent avec le tronc survivent mieux et ont plus de petits de leur couleur.",
        "Personne ne décide le changement : un petit avantage répété sur beaucoup de générations suffit.",
        "Si l'environnement change (la suie noircit les troncs ou l'air redevient propre), la couleur gagnante change aussi."
      ],
      "prueba": [
        "Avec des troncs couverts de suie, combien de générations faut-il aux papillons foncés pour dépasser 90 % ?",
        "Baisse la chasse à 5 % : est-ce que le résultat final change, ou seulement la vitesse ?"
      ],
      "vida": "La phalène du bouleau en Angleterre pendant la révolution industrielle, les bactéries résistantes aux antibiotiques, les insectes résistants aux pesticides."
    },
    "probabilidad": {
      "nombre": "Probabilités avec des dés",
      "resumen": "Lance des dés des centaines de fois et compare combien de fois sort chaque somme avec ce que dit la théorie.",
      "puntos": [
        "Avec un dé chaque face sort une fois sur six ; avec deux, le 7 est la somme la plus fréquente car on peut l'obtenir de plus de façons.",
        "Avec peu de lancers les résultats bougent beaucoup ; avec beaucoup ils se rapprochent de la théorie (loi des grands nombres).",
        "Avec plus de dés les barres prennent la forme d'une cloche."
      ],
      "prueba": [
        "Avec deux dés, de combien de façons peut-on faire 7 ? Et 12 ?",
        "Passe de 20 à 2 000 lancers : que devient l'écart entre les barres et les repères ?"
      ],
      "vida": "Les jeux de société, les sondages, les assurances, la météo."
    },
    "fractal": {
      "nombre": "Fractales",
      "resumen": "Un arbre construit en répétant une seule règle : chaque branche se divise en deux branches plus petites. Chaque morceau ressemble à l'arbre entier.",
      "puntos": [
        "Une fractale se répète elle-même à des échelles de plus en plus petites.",
        "Chaque niveau double les branches : avec 9 niveaux il y en a déjà 511.",
        "Si chaque nouvelle branche mesure la moitié ou plus, la longueur totale grandit sans fin en ajoutant des niveaux, même si l'arbre ne gagne presque pas en hauteur."
      ],
      "prueba": [
        "Change l'angle et la longueur jusqu'à ce qu'il ressemble à un vrai arbre.",
        "Avec 50 % de longueur, combien chaque nouveau niveau ajoute-t-il à la longueur totale ?"
      ],
      "vida": "Les arbres, les poumons, les fleuves vus d'avion, le chou romanesco, les éclairs, les côtes."
    },
    "eclipses": {
      "nombre": "Éclipses",
      "resumen": "Le Soleil, la Terre et la Lune alignés. Dans une éclipse solaire la Lune cache le Soleil ; dans une éclipse lunaire la Terre fait de l'ombre à la Lune.",
      "puntos": [
        "L'orbite de la Lune est inclinée d'environ 5° : elle passe presque toujours au-dessus ou en dessous de l'ombre.",
        "Il n'y a éclipse que si la nouvelle Lune (solaire) ou la pleine Lune (lunaire) tombe près d'un nœud, là où l'orbite croise le plan de la Terre.",
        "L'ombre de la Lune est petite et ne touche qu'une bande de la Terre ; celle de la Terre couvre toute la Lune et se voit depuis la moitié de la planète."
      ],
      "prueba": [
        "Éloigne la Lune du nœud jusqu'à ce que l'éclipse solaire ne soit plus totale.",
        "Pourquoi une éclipse lunaire dure-t-elle bien plus qu'une éclipse solaire ?"
      ],
      "vida": "L'éclipse totale du 11 août 1999 en France, la Lune rouge d'une éclipse lunaire. Ne regarde jamais le Soleil sans filtre spécial."
    },
    "cicloAgua": {
      "nombre": "Le cycle de l'eau",
      "resumen": "Le Soleil évapore l'eau de la mer, la vapeur monte, se refroidit et forme des nuages ; il pleut sur la montagne et la rivière la ramène à la mer.",
      "puntos": [
        "L'air chaud garde plus de vapeur : environ 7 % de plus par degré.",
        "En montant l'air se refroidit ; quand il atteint le point de rosée, la vapeur se condense en gouttelettes : le nuage naît.",
        "Avec plus d'humidité le point de rosée se rapproche de la température et les nuages naissent plus bas."
      ],
      "prueba": [
        "Mets l'humidité à 100 % : à quelle altitude naissent les nuages ?",
        "Avec la même humidité, compare l'eau dans l'air à 10 °C et à 35 °C."
      ],
      "vida": "La rosée sur l'herbe, le verre froid qui transpire, le brouillard du matin, les orages d'été."
    }
  },
  "opciones": {
    "tierra": "Terre",
    "luna": "Lune",
    "marte": "Mars",
    "jupiter": "Jupiter",
    "animal": "Animale",
    "vegetal": "Végétale",
    "paraboloide": "Paraboloïde",
    "silla": "Selle de cheval",
    "onda": "Onde",
    "campana": "Cloche",
    "cubo": "Cube",
    "cilindro": "Cylindre",
    "cono": "Cône",
    "esfera": "Sphère",
    "piramide": "Pyramide",
    "lineal": "Linéaire",
    "angular": "Coudée",
    "tetraedrica": "Tétraédrique",
    "piramidal": "Pyramide trigonale",
    "plana": "Plane",
    "mercurio": "Mercure",
    "venus": "Vénus",
    "saturno": "Saturne",
    "urano": "Uranus",
    "neptuno": "Neptune",
    "primavera": "Printemps",
    "verano": "Été",
    "otono": "Automne",
    "invierno": "Hiver",
    "nueva": "Nouvelle lune",
    "creciente": "Premier croissant",
    "cuartoCreciente": "Premier quartier",
    "gibosaCreciente": "Gibbeuse croissante",
    "llena": "Pleine lune",
    "gibosaMenguante": "Gibbeuse décroissante",
    "cuartoMenguante": "Dernier quartier",
    "menguante": "Dernier croissant",
    "divergente": "Divergente",
    "convergente": "Convergente",
    "transformante": "Transformante",
    "formaDivergente": "Dorsale océanique et nouveau plancher marin",
    "formaConvergente": "Montagnes, volcans et fosses",
    "formaTransformante": "Failles et séismes",
    "ejDivergente": "Dorsale médio-atlantique",
    "ejConvergente": "Les Andes · l'Himalaya",
    "ejTransformante": "Faille de San Andreas",
    "agua": "Eau",
    "vidrio": "Verre",
    "diamante": "Diamant",
    "serie": "En série",
    "paralelo": "En parallèle",
    "acido": "Acide",
    "neutro": "Neutre",
    "basico": "Basique",
    "phBateria": "Acide de batterie",
    "phLimon": "Jus de citron",
    "phVinagre": "Vinaigre",
    "phCafe": "Café",
    "phLeche": "Lait",
    "phAgua": "Eau pure",
    "phBicarbonato": "Bicarbonate dans l'eau",
    "phJabon": "Eau savonneuse",
    "phAmoniaco": "Ammoniaque ménagère",
    "phCloro": "Eau de Javel",
    "solido": "Solide (glace)",
    "liquido": "Liquide",
    "gas": "Gaz (vapeur)",
    "troncoClaro": "Clairs",
    "troncoHollin": "Couverts de suie",
    "solar": "Solaire",
    "lunar": "Lunaire",
    "total": "Éclipse totale",
    "parcial": "Éclipse partielle",
    "ninguno": "Pas d'éclipse",
    "franja": "Une bande étroite de la Terre",
    "mitadNoche": "Toute la moitié de la Terre où il fait nuit",
    "AA": "AA",
    "Aa": "Aa",
    "aa": "aa"
  },
  "elementos": [
    "Hydrogène",
    "Hélium",
    "Lithium",
    "Béryllium",
    "Bore",
    "Carbone",
    "Azote",
    "Oxygène",
    "Fluor",
    "Néon",
    "Sodium",
    "Magnésium",
    "Aluminium",
    "Silicium",
    "Phosphore",
    "Soufre",
    "Chlore",
    "Argon",
    "Potassium",
    "Calcium"
  ],
  "moleculas": {
    "agua": "Eau",
    "co2": "Dioxyde de carbone",
    "metano": "Méthane",
    "amoniaco": "Ammoniac",
    "oxigeno": "Dioxygène",
    "etileno": "Éthylène"
  },
  "organelos": {
    "membrana": [
      "Membrane cellulaire",
      "La peau de la cellule : elle décide ce qui entre et ce qui sort."
    ],
    "pared": [
      "Paroi cellulaire",
      "Une boîte rigide de cellulose à l'extérieur de la membrane : elle donne forme et soutien à la plante."
    ],
    "citoplasma": [
      "Cytoplasme",
      "Le liquide gélatineux où flottent les organites et où ont lieu de nombreuses réactions."
    ],
    "nucleo": [
      "Noyau",
      "Garde l'ADN et dirige la cellule : c'est de là que partent les ordres pour fabriquer les protéines."
    ],
    "mitocondria": [
      "Mitochondrie",
      "La centrale électrique : elle brûle le sucre avec l'oxygène et produit l'ATP, la « pile » de la cellule."
    ],
    "ribosomas": [
      "Ribosomes",
      "Ils lisent les instructions de l'ADN (copiées en ARN) et assemblent les protéines."
    ],
    "reticulo": [
      "Réticulum endoplasmique",
      "Un réseau de couloirs où les protéines sont pliées et où se fabriquent les graisses."
    ],
    "golgi": [
      "Appareil de Golgi",
      "La poste : il emballe les protéines dans des vésicules et les envoie à destination."
    ],
    "lisosoma": [
      "Lysosome",
      "Le recyclage : des sacs d'enzymes qui digèrent ce qui est usé ou ce qui vient de l'extérieur."
    ],
    "vacuola": [
      "Vacuole",
      "Un grand réservoir d'eau : il garde la plante ferme. S'il se vide, la plante se fane."
    ],
    "cloroplasto": [
      "Chloroplaste",
      "Capte la lumière du soleil avec la chlorophylle et fabrique du sucre à partir d'eau et de CO₂ : la photosynthèse."
    ]
  }
}
