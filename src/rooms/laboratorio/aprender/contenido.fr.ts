import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'La matière',
    movimiento: 'Mouvement et énergie',
    vida: 'Le vivant',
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
      ],
    },
  },
}
