import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'La matière',
    movimiento: 'Mouvement et énergie',
    vida: 'Le vivant',
    quimica: 'Réactions chimiques',
    ondas: 'Chaleur, ondes et lumière',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'États de la matière et masse volumique',
      teoria: [
        "Tout ce qui occupe de l'espace et a une masse est de la matière. Ses états les plus courants sont solide (forme et volume fixes), liquide (volume fixe, prend la forme du récipient) et gaz (ni forme ni volume fixes). Le plasma est un quatrième état, celui des étoiles.",
        "Les changements d'état dépendent de la température et de la pression : fusion (solide → liquide), vaporisation (liquide → gaz), condensation (gaz → liquide), solidification et sublimation (solide → gaz sans passer par le liquide).",
        "La masse volumique indique combien de masse tient dans un volume : $ρ = m / V$. L'eau fait 1 g/cm³ ; ce qui est moins dense qu'elle flotte.",
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Un bloc de 54 g occupe 20 cm³. Quelle est sa masse volumique ?',
        pasos: [{ texto: 'Divise la masse par le volume : $54 / 20$.' }, { texto: "$ρ = 2.7$ g/cm³ : c'est de l'aluminium, et il coule dans l'eau." }],
      },
      preguntas: [
        { p: "Comment s'appelle le passage de solide à gaz sans passer par le liquide ?", o: ['Sublimation', 'Fusion', 'Condensation', 'Vaporisation'], c: 0, x: 'La glace carbonique (CO₂ solide) se sublime à température ambiante.' },
        { p: "Quel état a un volume fixe mais prend la forme du récipient ?", o: ['Liquide', 'Solide', 'Gaz', 'Plasma'], c: 0 },
        { p: "Un objet de masse volumique 0.8 g/cm³ posé dans l'eau…", o: ['Flotte', 'Coule', 'Reste à mi-hauteur', 'Se dissout'], c: 0, x: "Il flotte car il est moins dense que l'eau (1 g/cm³)." },
        { p: "Comment s'appelle le passage de gaz à liquide ?", o: ['Condensation', 'Sublimation', 'Fusion', 'Solidification'], c: 0, x: "C'est ce qui forme des gouttes sur un verre froid." },
        { p: "À quelle température l'eau bout-elle au niveau de la mer ?", o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212, ce sont des degrés Fahrenheit, pas Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: "L'atome",
      teoria: [
        "L'atome a un noyau minuscule avec des protons (charge positive) et des neutrons (sans charge), entouré d'un nuage d'électrons (charge négative), bien plus légers.",
        "Le nombre de protons est le numéro atomique (Z) et décide de l'élément : tout atome à 6 protons est du carbone. Si le nombre de neutrons change, c'est un isotope du même élément ; s'il gagne ou perd des électrons, c'est un ion.",
        'Le nombre de masse (A) est la somme des protons et des neutrons : $neutrons = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Le carbone 14 a Z = 6. Combien a-t-il de neutrons ?',
        pasos: [{ texto: 'Le nombre de masse est 14.' }, { texto: '$N = 14 − 6 = 8$ neutrons.' }],
      },
      preguntas: [
        { p: "Quelle particule décide de l'élément d'un atome ?", o: ['Le proton', 'Le neutron', "L'électron", 'Le photon'], c: 0, x: 'Leur nombre est le numéro atomique Z.' },
        { p: "Quelle charge a l'électron ?", o: ['Négative', 'Positive', 'Aucune', "Ça dépend de l'élément"], c: 0 },
        { p: 'Deux atomes avec les mêmes protons mais des neutrons différents sont…', o: ['Des isotopes', 'Des ions', 'Des molécules', 'Des éléments différents'], c: 0 },
        { p: 'Un atome avec A = 23 et Z = 11 a… neutrons', o: ['12', '11', '23', '34'], c: 0, x: "23 − 11 = 12. C'est du sodium." },
        { p: 'Un atome qui a perdu un électron devient…', o: ['Chargé positivement (cation)', 'Chargé négativement (anion)', 'Neutre', 'Un autre élément'], c: 0 },
        { p: 'Où se trouve presque toute la masse de l’atome ?', o: ['Dans le noyau', 'Dans les électrons', 'Dans le vide', 'Répartie également'], c: 0 },
        { p: 'Quelle charge a le neutron ?', o: ['Aucune', 'Positive', 'Négative', 'Double positive'], c: 0 },
        { p: 'Le carbone a Z = 6. Si l’atome est neutre, combien d’électrons a-t-il ?', o: ['6', '12', '3', '0'], c: 0, x: 'Un atome neutre a autant d’électrons que de protons.' },
      ],
    },
    'lab-tabla': {
      titulo: 'Le tableau périodique et les liaisons',
      teoria: [
        "Le tableau périodique range les éléments par numéro atomique. Les lignes sont des périodes et les colonnes des groupes : les éléments d'un même groupe se comportent de façon semblable car ils ont les mêmes électrons sur leur couche externe.",
        'À gauche les métaux (brillants, conducteurs), à droite les non-métaux et dans la dernière colonne les gaz nobles, qui ne réagissent presque pas.',
        "Les atomes se lient pour compléter leur couche externe : dans la liaison ionique, l'un cède des électrons à l'autre (sel : NaCl) ; dans la covalente, ils les partagent (eau : H₂O) ; dans la métallique, ils forment une mer d'électrons.",
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: "Quelle liaison y a-t-il dans la molécule d'eau, H₂O ?",
        pasos: [{ texto: "L'hydrogène et l'oxygène sont des non-métaux : aucun ne cède, ils partagent." }, { texto: "C'est une liaison covalente." }],
      },
      preguntas: [
        { p: "Qu'ont en commun les éléments d'un même groupe ?", o: ['Les électrons de la couche externe', 'La même masse', 'Le même nombre de neutrons', 'La même année de découverte'], c: 0 },
        { p: 'Lequel est un gaz noble ?', o: ['Le néon', "L'oxygène", "L'azote", 'Le chlore'], c: 0 },
        { p: 'Quel est le symbole du fer ?', o: ['Fe', 'F', 'Ir', 'Fr'], c: 0, x: 'Il vient du latin ferrum.' },
        { p: 'Dans le sel de table (NaCl), la liaison est…', o: ['Ionique', 'Covalente', 'Métallique', 'Hydrogène'], c: 0, x: 'Le sodium cède un électron au chlore.' },
        { p: 'Où sont les métaux dans le tableau périodique ?', o: ['Surtout à gauche et au centre', 'Seulement dans la dernière colonne', 'Seulement en haut à droite', 'Dispersés sans ordre'], c: 0 },
        { p: 'Quel élément est O dans le tableau périodique ?', o: ['L’oxygène', 'L’or', 'L’osmium', 'L’ozone'], c: 0 },
        { p: 'Dans l’eau ($H₂O$), les atomes…', o: ['Partagent des électrons (liaison covalente)', 'Se cèdent complètement des électrons', 'Ne sont pas liés', 'Forment une liaison métallique'], c: 0 },
        { p: 'Qui a établi le premier tableau périodique moderne ?', o: ['Mendeleïev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Vitesse et accélération',
      teoria: [
        'La vitesse moyenne est la distance parcourue divisée par le temps mis : $v = d / t$. Dans le Système international, elle se mesure en mètres par seconde (m/s) ; 1 m/s vaut 3.6 km/h.',
        "L'accélération est de combien la vitesse change chaque seconde : $a = Δv / t$, en m/s². Freiner, c'est aussi accélérer, avec un signe négatif.",
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Un coureur fait 100 m en 12.5 s. Quelle est sa vitesse moyenne ?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, soit $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: 'Combien de km/h font 10 m/s ?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'On multiplie par 3.6.' },
        { p: 'Une voiture passe de 0 à 20 m/s en 4 s. Son accélération ?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: "En quelle unité se mesure l'accélération ?", o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: "Si la vitesse ne change pas, l'accélération est…", o: ['Nulle', 'Égale à la vitesse', 'Négative', 'Infinie'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Forces et lois de Newton',
      teoria: [
        "Première loi (inertie) : un corps reste immobile ou en ligne droite à vitesse constante si rien ne le pousse.",
        'Deuxième loi : la force résultante est la masse fois l’accélération, $F = m · a$, mesurée en newtons (N). Avec la même force, le plus lourd accélère moins.',
        "Troisième loi : à toute action correspond une réaction égale et opposée. Le poids est la force avec laquelle la Terre t'attire : $P = m · g$, avec $g ≈ 9.8$ m/s².",
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'Quelle force faut-il pour accélérer 50 kg à 2 m/s² ?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: "En sautant d'une barque sur le quai, la barque s'éloigne. Quelle loi est-ce ?", o: ['La troisième (action-réaction)', 'La première (inertie)', 'La deuxième (F = m · a)', 'Celle de la gravitation'], c: 0 },
        { p: "Quand le bus freine et que tu pars vers l'avant, c'est à cause de…", o: ["L'inertie", 'La réaction du siège', 'La gravité', "Le frottement de l'air"], c: 0 },
        { p: 'Combien pèse, en newtons, une masse de 10 kg sur Terre ?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'P = 10 · 9.8 = 98 N.' },
        { p: "Avec la même force, si tu doubles la masse, l'accélération…", o: ['Est divisée par deux', 'Double', 'Ne change pas', 'Quadruple'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: "L'énergie et sa conservation",
      teoria: [
        "L'énergie est la capacité à fournir un travail et se mesure en joules (J). L'énergie cinétique est celle du mouvement, $Ec = ½ · m · v²$ ; l'énergie potentielle de pesanteur est celle de la hauteur, $Ep = m · g · h$.",
        "L'énergie ne se crée ni ne se détruit : elle se transforme. Une balle qui tombe échange de l'énergie potentielle contre de la cinétique ; en s'arrêtant, une partie part en chaleur par frottement.",
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: "Quelle énergie cinétique a une balle de 2 kg à 3 m/s ?",
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: "Si la vitesse double, l'énergie cinétique…", o: ['Quadruple', 'Double', 'Ne change pas', 'Est divisée par deux'], c: 0, x: 'Elle dépend du carré de la vitesse : 2² = 4.' },
        { p: 'Au sommet de son rebond, une balle a surtout de l’énergie…', o: ['Potentielle', 'Cinétique', 'Chimique', 'Nucléaire'], c: 0 },
        { p: "En quelle unité se mesure l'énergie ?", o: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: "Le watt, c'est de l'énergie par seconde : la puissance." },
        { p: "Un panneau solaire transforme l'énergie…", o: ['Lumineuse en électrique', 'Électrique en lumineuse', 'Chimique en thermique', 'Cinétique en potentielle'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'La cellule',
      teoria: [
        "La cellule est la plus petite unité du vivant. Les procaryotes (bactéries) n'ont pas de noyau ; les eucaryotes (animaux, plantes, champignons) gardent leur ADN dans un noyau.",
        "Parties clés : la membrane contrôle ce qui entre et sort ; les mitochondries produisent l'énergie par la respiration cellulaire ; les ribosomes fabriquent les protéines. Les cellules végétales ont en plus une paroi et des chloroplastes, où a lieu la photosynthèse.",
      ],
      formula: '6CO₂ + 6H₂O + lumière → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: "Quel organite distingue une cellule de feuille d'une cellule de muscle ?",
        pasos: [{ texto: 'La feuille fait la photosynthèse, pas le muscle.' }, { texto: 'Ce sont les chloroplastes (et aussi la paroi).' }],
      },
      preguntas: [
        { p: "Quel organite produit l'essentiel de l'énergie de la cellule ?", o: ['La mitochondrie', 'Le ribosome', 'Le noyau', 'La vacuole'], c: 0 },
        { p: "Quelles cellules n'ont PAS de noyau ?", o: ['Les procaryotes (bactéries)', 'Celles des plantes', 'Celles des champignons', 'Les neurones'], c: 0 },
        { p: 'Où a lieu la photosynthèse ?', o: ['Dans les chloroplastes', 'Dans les mitochondries', 'Dans le noyau', 'Dans la membrane'], c: 0 },
        { p: 'Que fabriquent les ribosomes ?', o: ['Des protéines', 'Des sucres', "De l'ADN", 'Des graisses'], c: 0 },
        { p: 'Quel gaz les plantes libèrent-elles pendant la photosynthèse ?', o: ["L'oxygène", 'Le dioxyde de carbone', "L'azote", 'Le méthane'], c: 0 },
        { p: 'Quelle structure contrôle ce qui entre et sort de la cellule ?', o: ['La membrane', 'Le noyau', 'Le ribosome', 'La mitochondrie'], c: 0 },
        { p: 'Qu’ont les cellules végétales que n’ont pas les cellules animales ?', o: ['Une paroi cellulaire et des chloroplastes', 'Un noyau', 'Une membrane', 'Des mitochondries'], c: 0 },
        { p: 'Où une cellule eucaryote garde-t-elle son ADN ?', o: ['Dans le noyau', 'Dans la paroi cellulaire', 'Dans les ribosomes', 'Hors de la cellule'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'ADN, gènes et hérédité',
      teoria: [
        "L'ADN est une double hélice dont les « lettres » sont quatre bases : adénine (A), thymine (T), cytosine (C) et guanine (G). A s'apparie toujours avec T, et C avec G.",
        "Un gène est un segment d'ADN portant la recette d'une protéine. Chacun hérite de deux copies (allèles) de chaque gène, une de chaque parent ; un allèle dominant s'exprime même avec une seule copie, un récessif seulement avec deux.",
        'Les mutations modifient l’ADN ; la sélection naturelle favorise celles qui aident à survivre et à se reproduire, et c’est ainsi que les espèces évoluent.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Quel brin est complémentaire de ATGC ?',
        pasos: [{ texto: 'A avec T, T avec A, G avec C, C avec G.' }, { texto: 'Le complémentaire est TACG.' }],
      },
      preguntas: [
        { p: "Avec quelle base s'apparie l'adénine (A) ?", o: ['Thymine (T)', 'Guanine (G)', 'Cytosine (C)', 'Adénine (A)'], c: 0 },
        { p: "Qu'est-ce qu'un gène ?", o: ["Un segment d'ADN avec la recette d'une protéine", 'Un type de cellule', 'Un organite', 'Une maladie héréditaire'], c: 0 },
        { p: "Si les deux parents sont Aa, quelle est la probabilité d'un enfant aa ?", o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Sur les quatre combinaisons (AA, Aa, aA, aa), une seule est aa.' },
        { p: "Qui a proposé l'évolution par sélection naturelle ?", o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: "Mendel a découvert les lois de l'hérédité." },
        { p: "Quelle forme a la molécule d'ADN ?", o: ['Une double hélice', 'Une sphère', 'Une chaîne simple droite', 'Un anneau'], c: 0 },
        { p: 'Combien de bases différentes forment l’« alphabet » de l’ADN ?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'Qu’est-ce qu’une mutation ?', o: ['Un changement de l’ADN', 'Un type de cellule', 'Une protéine', 'Un organe'], c: 0 },
        { p: 'Un allèle dominant…', o: ['Se voit avec une seule copie', 'A besoin de deux copies pour se voir', 'Ne se voit jamais', 'N’apparaît que chez les grands-parents'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Réactions et équations chimiques',
      teoria: [
        'Dans une réaction chimique, des substances (les réactifs) se transforment en d’autres (les produits) aux propriétés différentes : des liaisons se rompent et d’autres se forment. Les signes sont un changement de couleur, des bulles de gaz, de la chaleur, de la lumière ou un solide qui apparaît (un précipité).',
        'La loi de conservation de la masse (Lavoisier) dit que les atomes ne se créent ni ne se détruisent : ils se réarrangent. C’est pourquoi on équilibre une équation chimique : le même nombre d’atomes de chaque élément de chaque côté, comme dans $2H₂ + O₂ → 2H₂O$.',
        'Types courants : synthèse ($A + B → AB$), décomposition ($AB → A + B$), combustion (avec l’oxygène, elle libère de l’énergie) et substitution. Les réactions exothermiques libèrent de la chaleur ; les endothermiques en absorbent.',
      ],
      formula: 'masse des réactifs = masse des produits',
      ejemplo: {
        enunciado: 'Équilibre la combustion du méthane : $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Carbone : 1 de chaque côté, c’est bon.' }, { texto: 'Hydrogène : 4 à gauche ; mets un 2 devant l’eau : $2H₂O$.' }, { texto: 'Oxygène : il y en a maintenant 4 à droite ; mets un 2 devant $O₂$ : $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'Que dit la loi de conservation de la masse ?', o: ['La masse des réactifs est égale à celle des produits', 'La masse augmente quand on chauffe', 'Les atomes sont détruits en réagissant', 'Les gaz n’ont pas de masse'], c: 0 },
        { p: 'Lequel est un changement chimique ?', o: ['Brûler du papier', 'Faire fondre de la glace', 'Casser un verre', 'Dissoudre du sucre dans l’eau'], c: 0, x: 'En brûlant, il se forme de nouvelles substances : dioxyde de carbone, eau et cendre.' },
        { p: 'Dans $2H₂ + O₂ → 2H₂O$, combien d’atomes d’hydrogène y a-t-il de chaque côté ?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Une réaction qui libère de la chaleur est…', o: ['Exothermique', 'Endothermique', 'Neutre', 'Réversible'], c: 0 },
        { p: '$AB → A + B$ est une réaction de…', o: ['Décomposition', 'Synthèse', 'Combustion', 'Neutralisation'], c: 0 },
        { p: 'De quoi toute combustion a-t-elle besoin ?', o: ['D’oxygène', 'D’eau', 'De lumière', 'De fer'], c: 0 },
        { p: 'Quel signe indique qu’une réaction chimique a eu lieu ?', o: ['Un gaz apparaît alors qu’il n’y en avait pas', 'L’eau gèle', 'Un objet change de place', 'Le sucre se dissout'], c: 0 },
        { p: 'Qui a formulé la loi de conservation de la masse ?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendeleïev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'La mole et la masse molaire',
      teoria: [
        'Les atomes sont si petits qu’on les compte par paquets : une mole, ce sont $6.022 × 10²³$ particules (le nombre d’Avogadro), comme une douzaine fait 12.',
        'La masse molaire (M) est la masse d’une mole, en g/mol ; on l’obtient en additionnant les masses atomiques du tableau : H = 1, C = 12, O = 16 ; ainsi $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Pour passer des grammes aux moles, on divise par la masse molaire : $n = m / M$. C’est ainsi qu’on calcule la quantité de réactif d’une « recette » chimique.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'Combien de moles y a-t-il dans 88 g de $CO₂$ ?',
        pasos: [{ texto: 'Masse molaire : $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Combien de particules y a-t-il dans une mole ?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Quelle est la masse molaire de l’eau ($H₂O$) ?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (hydrogène) + 16 (oxygène) = 18.' },
        { p: 'Quelle est la masse molaire du $CO₂$ ?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Quelle formule fait passer des grammes aux moles ?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Quelle est la masse atomique approximative du carbone ?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Une mole de n’importe quelle substance contient…', o: ['Le même nombre de particules', 'La même masse', 'Toujours le même volume', 'Un gramme'], c: 0 },
        { p: 'Combien pèse une mole de dioxygène ($O₂$) ?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'Comment s’appelle le nombre 6.022 × 10²³ ?', o: ['Le nombre d’Avogadro', 'La constante de Planck', 'Le nombre d’or', 'Le numéro atomique'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Acides, bases et pH',
      teoria: [
        'Les acides (citron, vinaigre, suc gastrique) libèrent des ions $H⁺$ dans l’eau et ont un goût aigre ; les bases (savon, bicarbonate, eau de Javel) les captent, sont glissantes au toucher et amères.',
        'Le pH mesure l’acidité de 0 à 14 : en dessous de 7 c’est acide, 7 est neutre (eau pure) et au-dessus de 7 c’est basique. L’échelle est logarithmique : chaque unité en moins, c’est 10 fois plus acide.',
        'Un acide et une base se neutralisent et donnent un sel et de l’eau : $HCl + NaOH → NaCl + H₂O$. Les indicateurs, comme le papier tournesol ou le jus de chou rouge, changent de couleur selon le pH.',
      ],
      formula: 'fois plus acide = 10^(différence de pH)',
      ejemplo: {
        enunciado: 'Combien de fois une solution de pH 3 est-elle plus acide qu’une solution de pH 6 ?',
        pasos: [{ texto: 'Différence : $6 − 3 = 3$ unités.' }, { texto: '$10³ = 1000$ fois plus acide.' }],
      },
      preguntas: [
        { p: 'Quel pH a une substance neutre ?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Une substance de pH 2 est…', o: ['Très acide', 'Neutre', 'Très basique', 'Légèrement basique'], c: 0 },
        { p: 'Laquelle est une base ?', o: ['Le bicarbonate de soude', 'Le jus de citron', 'Le vinaigre', 'Le soda au cola'], c: 0 },
        { p: 'Un pH 4 est combien de fois plus acide qu’un pH 5 ?', o: ['10', '1', '2', '100'], c: 0, x: 'Chaque unité de pH est un facteur 10.' },
        { p: 'Un acide plus une base donnent…', o: ['Un sel et de l’eau', 'Seulement du gaz', 'Un métal', 'Du sucre'], c: 0 },
        { p: 'Quels ions les acides libèrent-ils dans l’eau ?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'À quoi sert le papier tournesol ?', o: ['À savoir si quelque chose est acide ou basique', 'À mesurer la température', 'À filtrer l’eau', 'À peser des substances'], c: 0 },
        { p: 'Quel pH a environ le suc gastrique ?', o: ['1 à 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Température et chaleur',
      teoria: [
        'La température mesure à quel point les particules d’un corps s’agitent ; la chaleur est l’énergie qui passe d’un corps chaud à un corps froid jusqu’à ce qu’ils soient à la même température (équilibre thermique). Elle se mesure en joules (J) ou en calories.',
        'La chaleur se propage de trois façons : la conduction (par contact, comme une cuillère dans la soupe), la convection (courants dans les liquides et les gaz, comme l’eau qui bout) et le rayonnement (sans contact, comme la chaleur du Soleil).',
        'Pour chauffer quelque chose, il faut $Q = m · c · ΔT$, où c est la capacité thermique massique. Celle de l’eau est très élevée (4.18 J/g·°C) : elle met du temps à chauffer et à refroidir, c’est pourquoi elle adoucit le climat des côtes.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'Quelle énergie faut-il pour chauffer 200 g d’eau de 20 °C à 70 °C ?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'Que mesure la température ?', o: ['L’agitation des particules', 'L’énergie totale d’un corps', 'Le poids d’un corps', 'Le volume d’un gaz'], c: 0 },
        { p: 'Dans quel sens circule la chaleur ?', o: ['Du corps chaud vers le froid', 'Du froid vers le chaud', 'Toujours vers le haut', 'Elle ne circule pas'], c: 0 },
        { p: 'Comment la chaleur du Soleil arrive-t-elle sur Terre ?', o: ['Par rayonnement', 'Par conduction', 'Par convection', 'Par l’air'], c: 0, x: 'Entre le Soleil et la Terre il y a le vide : seul le rayonnement peut le traverser.' },
        { p: 'Une cuillère en métal chauffe dans la soupe par…', o: ['Conduction', 'Rayonnement', 'Convection', 'Évaporation'], c: 0 },
        { p: 'Les courants de l’eau qui bout sont un exemple de…', o: ['Convection', 'Conduction', 'Rayonnement', 'Fusion'], c: 0 },
        { p: 'Dans quelle unité du Système international mesure-t-on l’énergie ?', o: ['Le joule', 'Le degré Celsius', 'Le watt', 'Le newton'], c: 0 },
        { p: 'Pourquoi l’eau met-elle du temps à chauffer ?', o: ['Parce que sa capacité thermique est très élevée', 'Parce qu’elle est transparente', 'Parce qu’elle pèse peu', 'Parce qu’elle ne conduit pas la chaleur'], c: 0 },
        { p: 'Deux corps en contact finissent à la même température. Comment cela s’appelle-t-il ?', o: ['L’équilibre thermique', 'Le point d’ébullition', 'La chaleur latente', 'Le rayonnement'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Ondes et son',
      teoria: [
        'Une onde transporte de l’énergie d’un endroit à un autre sans transporter de matière. Sa longueur d’onde (λ) est la distance entre deux crêtes ; sa fréquence (f), le nombre de crêtes par seconde, en hertz (Hz) ; et sa vitesse vérifie $v = f · λ$.',
        'Le son est une onde mécanique : il a besoin d’un milieu (air, eau, solide) et ne se propage pas dans le vide. Dans l’air, il va à environ 340 m/s, et plus vite dans l’eau et les solides.',
        'La fréquence donne la hauteur : grave si elle est basse, aiguë si elle est haute. L’oreille humaine entend d’environ 20 à 20 000 Hz ; en dessous, ce sont les infrasons, au-dessus les ultrasons, qu’utilisent les chauves-souris et les échographies.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Quelle est la longueur d’onde d’un son de 680 Hz dans l’air ?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'Que transporte une onde ?', o: ['De l’énergie, sans transporter de matière', 'De la matière d’un endroit à un autre', 'Seulement de la lumière', 'Seulement du son'], c: 0 },
        { p: 'Dans quelle unité mesure-t-on la fréquence ?', o: ['En hertz (Hz)', 'En mètres', 'En décibels', 'En joules'], c: 0 },
        { p: 'Pourquoi n’entend-on pas de son dans l’espace ?', o: ['Parce que dans le vide il n’y a pas de milieu qui vibre', 'Parce qu’il fait très froid', 'Parce que la lumière le couvre', 'Parce qu’il va trop vite'], c: 0 },
        { p: 'À quelle vitesse environ le son voyage-t-il dans l’air ?', o: ['340 m/s', '3 m/s', '300 000 km/s', '34 000 m/s'], c: 0 },
        { p: 'Un son aigu a…', o: ['Une fréquence élevée', 'Une fréquence basse', 'Une amplitude nulle', 'Une longueur d’onde infinie'], c: 0 },
        { p: 'Qu’utilisent les chauves-souris pour s’orienter ?', o: ['Les ultrasons', 'Les infrasons', 'La lumière infrarouge', 'Les ondes radio'], c: 0 },
        { p: 'Quelle est la plage approximative de l’oreille humaine ?', o: ['De 20 à 20 000 Hz', 'De 1 à 10 Hz', 'De 20 000 à 100 000 Hz', 'Seulement 440 Hz'], c: 0 },
        { p: 'Si la fréquence augmente et que la vitesse ne change pas, la longueur d’onde…', o: ['Diminue', 'Augmente', 'Ne change pas', 'Devient nulle'], c: 0, x: 'Dans $v = f · λ$, si v est fixe, f et λ varient en sens inverse.' },
      ],
    },
    'lab-luz': {
      titulo: 'La lumière',
      teoria: [
        'La lumière est une onde électromagnétique : elle n’a pas besoin de milieu et, dans le vide, elle va à environ 300 000 km/s, la plus grande vitesse qui existe. La lumière du Soleil met environ 8 minutes à arriver sur Terre.',
        'Sur une surface, elle se réfléchit (dans un miroir, l’angle de sortie est égal à l’angle d’arrivée) ; en passant d’un milieu à un autre, elle se réfracte et change de direction : c’est pourquoi un crayon semble cassé dans l’eau. Les lentilles fonctionnent par réfraction.',
        'La lumière blanche mélange toutes les couleurs : un prisme ou les gouttes de pluie la décomposent en arc-en-ciel. Un objet nous paraît rouge parce qu’il réfléchit le rouge et absorbe les autres couleurs. Au-delà du visible, il y a l’infrarouge et l’ultraviolet.',
      ],
      ejemplo: {
        enunciado: 'Pourquoi un t-shirt noir chauffe-t-il plus au soleil qu’un blanc ?',
        pasos: [{ texto: 'Le noir absorbe presque toutes les couleurs de la lumière, et cette énergie devient de la chaleur.' }, { texto: 'Le blanc réfléchit presque toute la lumière, il absorbe donc moins d’énergie.' }],
      },
      preguntas: [
        { p: 'À quelle vitesse environ la lumière voyage-t-elle dans le vide ?', o: ['300 000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: 'Combien de temps la lumière du Soleil met-elle à arriver sur Terre ?', o: ['Environ 8 minutes', 'Un instant', 'Un jour', 'Un an'], c: 0 },
        { p: 'Pourquoi un crayon semble-t-il cassé dans un verre d’eau ?', o: ['À cause de la réfraction', 'À cause de la réflexion', 'À cause de l’écho', 'Parce que l’eau le plie'], c: 0 },
        { p: 'Dans un miroir plan, l’angle de réflexion est…', o: ['Égal à l’angle d’incidence', 'Le double de l’angle d’incidence', 'Toujours 90°', 'Nul'], c: 0 },
        { p: 'Qu’est-ce qui décompose la lumière blanche en couleurs ?', o: ['Un prisme', 'Un miroir plan', 'Une feuille de papier', 'Un aimant'], c: 0 },
        { p: 'Un objet paraît rouge parce qu’il…', o: ['Réfléchit le rouge et absorbe les autres couleurs', 'Absorbe le rouge', 'Émet toujours de la lumière rouge', 'Est chaud'], c: 0 },
        { p: 'Quel rayonnement invisible provoque les coups de soleil ?', o: ['L’ultraviolet', 'L’infrarouge', 'La lumière verte', 'Le son'], c: 0 },
        { p: 'La lumière a-t-elle besoin d’un milieu pour se propager ?', o: ['Non, elle voyage aussi dans le vide', 'Oui, elle a besoin d’air', 'Oui, elle a besoin d’eau', 'Elle ne voyage que dans les solides'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Tout ce que tu touches est de la matière. Ici tu vois de quoi elle est faite (les atomes), comment les éléments sont rangés et comment elle change d’état : c’est la base de toute la chimie.',
      errores: [
        'Confondre masse et volume : la masse volumique les relie, $ρ = m / V$.',
        'Croire que les neutrons décident de l’élément : c’est le nombre de protons (Z).',
        'Penser que les gaz nobles réagissent facilement : leur couche externe est complète.',
      ],
      consejo: 'Garde un tableau périodique sous les yeux pendant que tu étudies et repère chaque élément qui apparaît.',
    },
    movimiento: {
      intro: 'Vitesse, force et énergie expliquent tout, de la voiture qui freine à la balle qui tombe. Il y a peu de formules, mais il faut savoir laquelle utiliser.',
      errores: [
        'Mélanger les unités (km/h et m/s, grammes et kilogrammes) : convertis tout en unités SI avant de calculer.',
        'Oublier que dans $Ec = ½ · m · v²$ la vitesse est au carré : deux fois plus vite, c’est quatre fois plus d’énergie.',
        'Confondre masse (kg) et poids (N) : le poids vaut $m · g$.',
      ],
      consejo: 'Avant de calculer, écris les données avec leurs unités et ce que tu cherches, puis choisis la formule qui les relie.',
    },
    vida: {
      intro: 'De la cellule à l’ADN : comment fonctionne un être vivant de l’intérieur et comment les caractères passent des parents aux enfants.',
      errores: [
        'Croire que les plantes ne respirent pas : elles ont aussi des mitochondries.',
        'Penser qu’un caractère dominant est le plus fréquent dans la population.',
        'Confondre gène, allèle et chromosome : un chromosome porte de nombreux gènes, et chaque gène peut avoir plusieurs allèles.',
      ],
      consejo: 'Dessine un échiquier de Punnett sur papier pour chaque croisement : le voir évite presque toutes les erreurs.',
    },
    quimica: {
      intro: 'Dans une réaction, les atomes se réarrangent pour former de nouvelles substances. Ici tu apprends à équilibrer des équations, à compter les atomes en moles et à mesurer l’acidité avec le pH.',
      errores: [
        'Équilibrer en changeant les indices ($H₂O$ en $H₂O₂$) : seuls les nombres placés devant changent.',
        'Oublier que le pH est logarithmique : de pH 3 à pH 5, ce n’est pas le double mais 100 fois.',
        'Utiliser la masse atomique d’un élément au lieu de la masse molaire du composé entier.',
      ],
      consejo: 'Pour équilibrer, commence par l’élément présent dans le moins de substances et garde l’oxygène et l’hydrogène pour la fin.',
    },
    ondas: {
      intro: 'Chaleur, son et lumière sont de l’énergie qui voyage. Ici, tu vois comment la chaleur passe d’un corps à l’autre, comment se propagent les ondes et pourquoi nous voyons les couleurs.',
      errores: [
        'Confondre chaleur et température : la chaleur est de l’énergie qui passe ; la température, l’agitation des particules.',
        'Croire que le son voyage dans le vide : il a besoin d’un milieu ; la lumière, non.',
        'Oublier que dans $v = f · λ$, si la vitesse ne change pas, plus de fréquence signifie une longueur d’onde plus courte.',
      ],
      consejo: 'Cherche chaque idée chez toi : la cuillère dans la soupe, l’écho dans un couloir, l’arc-en-ciel dans un verre d’eau au soleil.',
    },
  },
}
