import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: "L'électricité à la maison",
    obra: 'Mesurer, couper et peindre',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Circuits et sécurité électrique',
      teoria: [
        "Un circuit est un chemin fermé où circule le courant : une source (le secteur ou une pile), des conducteurs (fils), une charge (une ampoule, un moteur) et un interrupteur qui ouvre ou ferme le passage.",
        "En série, les appareils sont l'un derrière l'autre et si l'un tombe en panne, tous s'éteignent. En parallèle, chacun a son propre chemin : c'est ainsi que sont câblées les prises d'une maison.",
        "Avant de toucher une installation, coupe le courant au tableau et vérifie avec un testeur qu'il n'y a plus de tension. Le fusible ou le disjoncteur coupe tout seul si trop de courant passe ; le différentiel coupe si du courant fuit vers la terre, par exemple à travers une personne.",
      ],
      ejemplo: {
        enunciado: "Une ampoule d'une vieille guirlande de Noël grille et toute la guirlande s'éteint. Pourquoi ?",
        pasos: [{ texto: 'Les ampoules sont en série : elles partagent un seul chemin.' }, { texto: "Quand l'une casse, le circuit est ouvert pour toutes." }],
      },
      preguntas: [
        { p: "Que fait-on en premier avant de changer une prise ?", o: ["Couper le courant au tableau et vérifier l'absence de tension", 'Mettre des gants en laine', 'Éteindre seulement la lumière de la pièce', 'Mouiller le tournevis'], c: 0 },
        { p: "Comment sont branchées les prises d'une maison ?", o: ['En parallèle', 'En série', 'Sans fils', "L'une dans l'autre"], c: 0, x: 'Voilà pourquoi on peut en débrancher une sans que les autres s’éteignent.' },
        { p: "Quel dispositif protège les personnes d'une électrocution ?", o: ['Le différentiel', "L'ampoule", 'La prise', 'La rallonge'], c: 0, x: 'Il détecte le courant qui fuit vers la terre et coupe en quelques millisecondes.' },
        { p: 'À quoi sert le fil de terre ?', o: ["À évacuer vers la terre le courant d'un défaut", "À faire consommer moins l'appareil", 'À augmenter la tension', "À décorer l'installation"], c: 0 },
        { p: 'Quel matériau est bon conducteur ?', o: ['Le cuivre', 'Le plastique', 'Le bois sec', 'Le verre'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: "Tension, courant et loi d'Ohm",
      teoria: [
        "La tension (V, en volts) est la poussée qui fait bouger les électrons ; le courant (I, en ampères) est combien en passent par seconde ; la résistance (R, en ohms, Ω) est combien le matériau s'oppose à leur passage.",
        "La loi d'Ohm les relie : $V = I · R$. Avec deux d'entre elles, tu trouves la troisième : $I = V / R$ et $R = V / I$.",
        'Un truc : le triangle. V en haut, I et R en bas. Cache ce que tu cherches et il reste l’opération.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Une résistance de 10 Ω est branchée sur une pile de 9 V. Quel courant passe ?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'En quelle unité se mesure la résistance ?', o: ['Ohms (Ω)', 'Volts (V)', 'Ampères (A)', 'Watts (W)'], c: 0 },
        { p: 'À tension égale, si la résistance double, le courant…', o: ['Est divisé par deux', 'Double', 'Ne change pas', 'Quadruple'], c: 0 },
        { p: 'Avec quel instrument mesure-t-on tension, courant et résistance ?', o: ['Le multimètre', 'Le pied à coulisse', 'Le niveau', "L'équerre"], c: 0 },
        { p: "Que mesure l'ampère ?", o: ['Le courant', 'La tension', 'La puissance', "L'énergie"], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Puissance et consommation',
      teoria: [
        "La puissance (P, en watts) est la quantité d'énergie qu'un appareil utilise chaque seconde : $P = V · I$. Une ampoule LED consomme environ 9 W ; un fer à repasser, plus de 1000 W.",
        "Ce que facture le fournisseur, c'est l'énergie, en kilowattheures : $kWh = W · heures / 1000$. Un appareil de 1000 W allumé une heure consomme 1 kWh.",
        "Connaître les ampères qu'appelle un appareil ($I = P / V$) te dit si un câble ou une rallonge le supporte.",
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: "Un four de 1500 W fonctionne 2 h. Quelle énergie consomme-t-il ?",
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Divisé par 1000 : $3$ kWh.' }],
      },
      preguntas: [
        { p: "Qu'est-ce qui consomme le plus d'énergie ?", o: ['Un fer de 1200 W pendant une heure', 'Une ampoule LED de 9 W pendant une heure', 'Un chargeur de 5 W pendant une heure', 'Une box de 10 W pendant une heure'], c: 0 },
        { p: 'Que mesure le kilowattheure (kWh) ?', o: ["L'énergie consommée", 'La puissance instantanée', 'La tension', 'La résistance'], c: 0 },
        { p: 'Remplacer une ampoule de 60 W par une LED de 9 W économise environ…', o: ["85 % d'énergie", "10 % d'énergie", 'Rien', 'Le double'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: "Si un appareil appelle plus d'ampères que le câble n'en supporte…", o: ['Le câble chauffe et peut provoquer un incendie', "L'appareil marche mieux", 'La facture baisse', "Il ne se passe rien"], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Bien mesurer : unités et pouces',
      teoria: [
        "À l'atelier cohabitent le système métrique (millimètres, centimètres) et l'impérial (pouces, pieds). Un pouce fait exactement 25.4 mm et un pied 12 pouces.",
        'Forets, tuyaux et clés viennent souvent en fractions de pouce : 1/4", 3/8", 1/2". Pour passer en millimètres, multiplie par 25.4.',
        "Mesure deux fois, coupe une fois : trace au crayon fin, mesure depuis le même bout et souviens-toi que la scie mange l'épaisseur de sa lame.",
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Combien de millimètres fait un foret de 3/8" ?',
        pasos: [{ texto: '$3/8 = 0.375$ pouce.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Combien de pouces dans un pied ?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Quel instrument mesure au dixième de millimètre ?', o: ['Le pied à coulisse', 'Le mètre ruban', 'Le niveau à bulle', "L'équerre"], c: 0 },
        { p: 'Quel foret est le plus gros ?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Pourquoi dit-on « mesure deux fois, coupe une fois » ?', o: ['Parce qu’une coupe ratée ne se rattrape pas', 'Parce que le mètre s’étire', 'Parce que c’est plus rapide', 'Parce que la norme électrique l’exige'], c: 0 },
        { p: 'À quoi sert le niveau à bulle ?', o: ['À vérifier que quelque chose est horizontal ou vertical', 'À mesurer des longueurs', 'À mesurer des angles de 45°', 'À mesurer la tension'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Les outils et leur usage sûr',
      teoria: [
        "Chaque outil a son travail : le tournevis du type et de la taille de la vis (plat, cruciforme Phillips, Torx), la clé de la taille exacte de l'écrou, le marteau arrache-clou pour planter et retirer les clous.",
        "Pour percer : foret à bois (pointe de centrage), à métaux (acier rapide, HSS) ou à béton (pointe carbure, avec percussion). Serre la pièce avec un serre-joint, jamais à la main.",
        'Protection : lunettes de sécurité dès que quelque chose peut sauter, protection auditive avec les machines bruyantes, masque contre la poussière, et pas de gants près des pièces qui tournent.',
      ],
      ejemplo: {
        enunciado: "Tu vas fixer une étagère sur un mur en béton. De quoi as-tu besoin ?",
        pasos: [{ texto: 'Une perceuse à percussion et un foret à béton.' }, { texto: 'Des chevilles du diamètre du foret et des vis assorties ; et des lunettes de sécurité.' }],
      },
      preguntas: [
        { p: 'Quel foret utiliser pour un mur en béton ?', o: ['À pointe carbure, avec percussion', 'Un foret à bois', 'Un foret HSS sans percussion', "N'importe lequel"], c: 0 },
        { p: "Pourquoi ne porte-t-on PAS de gants près d'une perceuse à colonne ?", o: ['La pièce qui tourne peut les happer', 'Ils salissent le foret', 'On perd en précision de mesure', 'Les gants sont interdits dans tout atelier'], c: 0 },
        { p: "Quelle protection est obligatoire avec une meuleuse d'angle ?", o: ['Des lunettes de sécurité', 'Une casquette', 'Des chaussures en toile', 'Aucune'], c: 0 },
        { p: 'À quoi sert une cheville ?', o: ['À ce que la vis tienne dans le mur', 'À couper du bois', 'À mesurer des angles', 'À dénuder des fils'], c: 0 },
        { p: 'Comment tient-on une petite pièce pour la percer ?', o: ['Avec un serre-joint ou un étau', 'À la main', 'Avec le pied', 'Sans la tenir'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Calculer le matériel : peinture et surfaces',
      teoria: [
        "Pour savoir combien de peinture acheter : calcule la surface des murs ($largeur · hauteur$), retire les grandes portes et fenêtres, multiplie par le nombre de couches et divise par le rendement indiqué sur le pot (m² par litre).",
        'Prépare avant de peindre : nettoie, rebouche les fissures, ponce et applique une sous-couche sur les murs neufs. Une bonne préparation économise de la peinture.',
        'Achète toujours un peu plus (environ 10 %) pour les retouches et pour que tout le lot ait la même teinte.',
      ],
      formula: 'litres = surface · couches / rendement',
      ejemplo: {
        enunciado: 'Un mur de 4 × 2.5 m, deux couches, peinture qui couvre 10 m²/L.',
        pasos: [{ texto: 'Surface : $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ litres.' }],
      },
      preguntas: [
        { p: 'Que fait-on avant de peindre un mur neuf en plâtre ?', o: ['Appliquer une sous-couche', "Le mouiller à l'eau", 'Peindre directement sans préparer', 'Le poncer au papier à métaux'], c: 0 },
        { p: 'Si tu passes deux couches au lieu d’une, la peinture nécessaire…', o: ['Double', 'Reste la même', 'Est divisée par deux', 'Triple'], c: 0 },
        { p: 'Que signifie « rendement de 10 m² par litre » ?', o: ['Un litre couvre 10 m² en une couche', 'Il faut 10 litres par m²', 'Elle sèche en 10 minutes', 'Elle dure 10 ans'], c: 0 },
        { p: "Quelle est la surface d'un mur de 3 m de large sur 2.5 m de haut ?", o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Pourquoi acheter un peu plus de peinture ?', o: ['Pour les retouches et pour que tout soit du même lot', 'Parce que la peinture s’évapore dans le pot', 'Parce que le magasin l’exige', "Pour la diluer à l'eau"], c: 0 },
      ],
    },
  },
}
