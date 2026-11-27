import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: "L'électricité à la maison",
    obra: 'Mesurer, couper et peindre',
    mantenimiento: 'Eau, bois et béton',
    energia: 'Énergie et réseaux à la maison',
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
        { p: 'Dans un circuit en série, si une ampoule grille…', o: ['Toutes s’éteignent', 'Les autres brillent plus', 'Rien ne se passe', 'Une autre s’allume'], c: 0 },
        { p: 'Que fait l’interrupteur dans un circuit ?', o: ['Il ouvre ou ferme le chemin du courant', 'Il augmente la tension', 'Il stocke l’énergie', 'Il refroidit les fils'], c: 0 },
        { p: 'Avec quoi vérifies-tu l’absence de tension avant de travailler ?', o: ['Avec un testeur de tension', 'Avec la main', 'Avec un marteau', 'Avec un niveau'], c: 0 },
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
        { p: 'Quel tournevis va sur une vis à tête cruciforme ?', o: ['Phillips (cruciforme)', 'Plat', 'Torx', 'Allen'], c: 0 },
        { p: 'Quel foret utilise-t-on pour le métal ?', o: ['En acier rapide (HSS)', 'À pointe carbure', 'Une mèche plate à bois', 'Aucun : on ne perce pas le métal'], c: 0 },
        { p: 'Pourquoi utiliser une clé exactement à la taille de l’écrou ?', o: ['Pour ne pas arrondir les angles de l’écrou', 'Pour serrer plus vite', 'Parce qu’elle est moins chère', 'Pour ne pas le salir'], c: 0 },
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
    'tal-plomeria': {
      titulo: 'Plomberie de base',
      teoria: [
        'Deux réseaux arrivent dans une maison : l’eau potable, sous pression (tuyaux en cuivre, PVC-C ou PER), et l’évacuation, qui descend par gravité (tuyaux en PVC plus gros, posés en pente). Avant de toucher un tuyau, ferme le robinet d’arrêt.',
        'Sous chaque lavabo et chaque douche il y a un siphon (en U ou en P) qui garde un peu d’eau et empêche les odeurs des égouts de remonter. Beaucoup de bouchons s’enlèvent en le démontant.',
        'Les fuites les plus courantes sont des joints usés dans les robinets et le clapet (la soupape de chasse) des toilettes. Pour étanchéifier un filetage, on utilise du ruban téflon, enroulé dans le sens du filetage.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Un réservoir de 1100 L se remplit avec un robinet qui donne 20 L/min. Combien de temps faut-il ?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ minutes.' }],
      },
      preguntas: [
        { p: 'Que faut-il faire avant de réparer un tuyau ?', o: ['Fermer le robinet d’arrêt', 'Ouvrir tous les robinets', 'Chauffer le tuyau', 'Couper le courant'], c: 0 },
        { p: 'À quoi sert le siphon sous le lavabo ?', o: ['À empêcher les odeurs des égouts de remonter', 'À augmenter la pression', 'À chauffer l’eau', 'À filtrer l’eau potable'], c: 0 },
        { p: 'Comment l’eau descend-elle dans l’évacuation ?', o: ['Par gravité, grâce à la pente', 'Avec une pompe', 'Par la pression du réseau', 'Par aspiration'], c: 0 },
        { p: 'À quoi sert le ruban téflon ?', o: ['À étanchéifier les filetages', 'À isoler des fils', 'À coller du carrelage', 'À poncer du bois'], c: 0 },
        { p: 'Dans quel sens enroule-t-on le ruban téflon ?', o: ['Dans le sens du filetage', 'À l’inverse du filetage', 'Peu importe', 'Le long du tuyau'], c: 0 },
        { p: 'Un robinet qui goutte a généralement…', o: ['Un joint usé', 'Trop d’électricité', 'Un réservoir vide', 'Une évacuation cassée'], c: 0 },
        { p: 'Quel matériau est typique de l’évacuation d’une maison ?', o: ['Le PVC', 'Le cuivre fin', 'Le verre', 'L’aluminium'], c: 0 },
        { p: 'Quelle pièce des toilettes fait souvent couler l’eau sans arrêt ?', o: ['Le clapet (soupape de chasse)', 'L’abattant', 'La lunette', 'Les vis du sol'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Le bois et les assemblages',
      teoria: [
        'Le bois massif a un fil : il est plus résistant dans le sens du fil et se fend facilement dans cette direction. Les panneaux (contreplaqué, MDF, aggloméré) sont plus stables et moins chers, mais le MDF craint l’humidité.',
        'Pour assembler, il y a les vis (avec un avant-trou pour ne pas fendre), les clous, la colle blanche (qui demande des serre-joints jusqu’au séchage) et des assemblages comme tenon et mortaise ou les tourillons. L’assemblage le plus solide combine souvent colle et fixation mécanique.',
        'La scie mange de la matière : chaque coupe (le « trait de scie ») fait 2 à 3 mm. Compte-le en prévoyant les coupes, et mesure deux fois avant de couper une fois.',
      ],
      formula: 'pièces = (longueur + trait) / (pièce + trait), sans décimales',
      ejemplo: {
        enunciado: 'Combien de pièces de 30 cm sortent d’une planche de 244 cm si la scie enlève 3 mm par coupe ?',
        pasos: [{ texto: 'Chaque pièce utilise $30 + 0.3 = 30.3$ cm ; on ajoute un trait à la longueur car la dernière pièce n’a pas besoin de coupe.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → on obtient 8 pièces.' }],
      },
      preguntas: [
        { p: 'Dans quel sens le bois massif est-il le plus résistant ?', o: ['Dans le sens du fil', 'En travers du fil', 'Pareil dans tous les sens', 'En diagonale'], c: 0 },
        { p: 'Pourquoi percer un avant-trou avant de visser ?', o: ['Pour que le bois ne se fende pas', 'Pour que la vis brille', 'Pour économiser la colle', 'Pour mesurer la pièce'], c: 0 },
        { p: 'Quel panneau craint le plus l’humidité ?', o: ['Le MDF', 'Le contreplaqué marine', 'Le bois de cèdre', 'Une tôle d’acier'], c: 0 },
        { p: 'De quoi la colle blanche a-t-elle besoin pour un bon assemblage ?', o: ['De serre-joints jusqu’au séchage', 'De la chaleur d’un chalumeau', 'D’eau par-dessus', 'D’un ponçage juste après'], c: 0 },
        { p: 'Qu’est-ce que le « trait de scie » ?', o: ['La largeur de matière que la coupe enlève', 'La longueur de la lame', 'La vitesse du moteur', 'La poignée'], c: 0 },
        { p: '« Mesurer deux fois, couper une fois » sert à…', o: ['Éviter des erreurs irréparables', 'Couper plus vite', 'Affûter la scie', 'Économiser du papier de verre'], c: 0 },
        { p: 'Qu’est-ce qu’un assemblage à tenon et mortaise ?', o: ['Une pièce qui s’emboîte dans un trou de l’autre', 'Deux pièces clouées en angle', 'Une charnière métallique', 'Un type de papier de verre'], c: 0 },
        { p: 'Pourquoi combiner colle et vis ?', o: ['Ensemble, elles donnent un assemblage plus solide', 'La colle desserre les vis', 'Pour que le meuble pèse moins', 'Pour le démonter facilement'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Le béton et les mélanges',
      teoria: [
        'Le béton, c’est du ciment, du sable, du gravier et de l’eau. Le ciment réagit avec l’eau (il prend) et lie le tout ; le sable comble les vides et le gravier donne du corps. Le mortier n’a pas de gravier et sert à monter des parpaings ou des briques et à enduire les murs.',
        'On dose les mélanges en volume, avec le même seau : une proportion typique pour une dalle est 1:2:3 (ciment : sable : gravier). Plus d’eau le rend plus facile à travailler, mais beaucoup plus faible.',
        'Le béton ne sèche pas : il prend et durcit. Il faut en faire la cure, c’est-à-dire le garder humide plusieurs jours pour qu’il ne se fissure pas ; il atteint presque toute sa résistance à 28 jours. Dalles et poteaux sont armés de barres d’acier.',
      ],
      formula: 'ciment : sable : gravier = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'Combien de seaux de sable et de gravier vont avec 4 seaux de ciment en proportion 1:2:3 ?',
        pasos: [{ texto: 'Sable : $4 · 2 = 8$ seaux.' }, { texto: 'Gravier : $4 · 3 = 12$ seaux.' }],
      },
      preguntas: [
        { p: 'Quel composant du béton réagit avec l’eau et lie le tout ?', o: ['Le ciment', 'Le gravier', 'Le sable', 'L’acier'], c: 0 },
        { p: 'Qu’est-ce qui distingue le mortier du béton ?', o: ['Le mortier n’a pas de gravier', 'Le mortier n’a pas de ciment', 'Le mortier contient de l’acier', 'Il n’y a aucune différence'], c: 0 },
        { p: 'Dans la proportion 1:2:3, que représente le 3 ?', o: ['Le gravier', 'Le ciment', 'Le sable', 'L’eau'], c: 0 },
        { p: 'Que se passe-t-il si tu mets trop d’eau dans le mélange ?', o: ['Il devient beaucoup plus faible', 'Il durcit plus vite', 'Il devient imperméable', 'Rien ne change'], c: 0 },
        { p: 'Que veut dire faire la cure du béton ?', o: ['Le garder humide plusieurs jours pour qu’il ne se fissure pas', 'Le peindre', 'Le poncer', 'Le chauffer au chalumeau'], c: 0 },
        { p: 'Au bout de combien de jours atteint-il presque toute sa résistance ?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Pourquoi une dalle est-elle armée d’acier ?', o: ['Pour résister à la traction et ne pas se casser', 'Pour peser moins', 'Pour sécher plus vite', 'Pour être imperméable'], c: 0 },
        { p: 'À quoi sert le mortier ?', o: ['À monter des parpaings et enduire les murs', 'À couler des poteaux sans armature', 'À peindre', 'À étanchéifier des tuyaux'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'L’énergie solaire',
      teoria: [
        'Un panneau photovoltaïque transforme la lumière du Soleil en électricité en courant continu ; un onduleur la convertit en courant alternatif pour l’utiliser à la maison. La puissance du panneau (par exemple 450 W) est ce qu’il fournit en plein soleil.',
        'Ce qu’il produit par jour dépend des heures d’ensoleillement maximal de ta région : $énergie = puissance · heures$. Un panneau de 450 W avec 5 heures de soleil donne $450 · 5 = 2250$ Wh, soit 2.25 kWh par jour.',
        'Installe-les sans ombre, orientés vers l’équateur (au sud dans l’hémisphère nord) et inclinés à peu près selon ta latitude. Les batteries stockent l’énergie pour la nuit ; sans elles, l’installation raccordée au réseau y injecte le surplus.',
      ],
      formula: 'énergie (kWh) = puissance (W) · heures / 1000',
      ejemplo: {
        enunciado: 'Ta maison consomme 9 kWh par jour et chaque panneau de 450 W reçoit 5 heures de soleil. Combien de panneaux te faut-il ?',
        pasos: [{ texto: 'Chaque panneau : $450 · 5 / 1000 = 2.25$ kWh par jour.' }, { texto: '$9 / 2.25 = 4$ panneaux.' }],
      },
      preguntas: [
        { p: 'Que fait un panneau photovoltaïque ?', o: ['Il transforme la lumière du Soleil en électricité', 'Il chauffe l’eau au soleil', 'Il stocke l’énergie pour la nuit', 'Il transforme le vent en électricité'], c: 0 },
        { p: 'À quoi sert l’onduleur ?', o: ['À convertir le courant continu en alternatif', 'À stocker l’énergie', 'À nettoyer les panneaux', 'À mesurer le soleil'], c: 0 },
        { p: 'Combien de kWh par jour donne un panneau de 400 W avec 5 heures de soleil ?', o: ['2', '20', '0.4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, soit 2 kWh.' },
        { p: 'Vers où orienter les panneaux dans l’hémisphère nord ?', o: ['Vers le sud', 'Vers le nord', 'Vers le sol', 'Peu importe'], c: 0 },
        { p: 'Qu’est-ce qui fait le plus baisser la production des panneaux ?', o: ['L’ombre', 'Le froid', 'Le vent', 'Une petite pluie'], c: 0 },
        { p: 'À quoi servent les batteries dans une installation solaire ?', o: ['À stocker l’énergie pour la nuit', 'À augmenter la puissance du panneau', 'À refroidir l’onduleur', 'À orienter les panneaux'], c: 0 },
        { p: 'Que sont les « heures d’ensoleillement maximal » ?', o: ['Les heures équivalentes de soleil à pleine puissance', 'Toutes les heures de jour', 'Seulement midi', 'Les heures les plus chaudes'], c: 0 },
        { p: 'Quel courant produit un panneau solaire ?', o: ['Continu', 'Alternatif', 'Triphasé', 'Aucun'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Économiser l’énergie à la maison',
      teoria: [
        'L’énergie la moins chère est celle qu’on ne consomme pas. Une ampoule LED donne la même lumière qu’une ampoule à incandescence en consommant environ un huitième, et dure bien plus longtemps.',
        'Les gros consommateurs d’une maison sont en général l’eau chaude, le réfrigérateur, le chauffage ou la climatisation, et le fer à repasser ou le sèche-linge. Et éteindre avec la télécommande ne suffit pas : beaucoup d’appareils en veille consomment toute la journée (la « consommation fantôme »).',
        'Bien isoler fenêtres, portes et toits empêche la chaleur ou le froid de s’échapper. Pour comparer, fais le calcul : $économie = (puissance avant − puissance après) · heures$.',
      ],
      formula: 'économie (kWh) = (W avant − W après) · heures / 1000',
      ejemplo: {
        enunciado: 'Tu remplaces une ampoule de 60 W par une LED de 9 W et tu l’utilises 5 heures par jour. Combien économises-tu en 30 jours ?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh par jour.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh par mois.' }],
      },
      preguntas: [
        { p: 'Combien consomme environ une LED par rapport à une ampoule à incandescence pour la même lumière ?', o: ['Environ un huitième', 'Le double', 'Autant', 'Exactement la moitié'], c: 0 },
        { p: 'Qu’est-ce que la « consommation fantôme » ?', o: ['Ce que consomment les appareils en veille', 'Une erreur du compteur', 'L’énergie des panneaux la nuit', 'Un type d’ampoule'], c: 0 },
        { p: 'Qu’est-ce qui consomme le plus d’énergie dans une maison, en général ?', o: ['L’eau chaude et le chauffage ou la climatisation', 'Un chargeur de téléphone', 'Une ampoule LED', 'Une horloge murale'], c: 0 },
        { p: 'À quoi sert d’isoler fenêtres et toits ?', o: ['À empêcher la chaleur ou le froid de s’échapper', 'À faire entrer plus de lumière', 'À baisser la pression de l’eau', 'À améliorer le wifi'], c: 0 },
        { p: 'Tu remplaces une ampoule de 100 W par une LED de 14 W. Combien économises-tu quand elle est allumée ?', o: ['86 W', '14 W', '114 W', 'Rien'], c: 0 },
        { p: 'Que faire des appareils que tu n’utilises pas ?', o: ['Les débrancher ou les éteindre vraiment', 'Les laisser en veille', 'Les couvrir', 'Les mettre au soleil'], c: 0 },
        { p: 'Dans quelle unité l’électricité est-elle facturée ?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Un appareil de 1000 W allumé pendant 2 heures consomme…', o: ['2 kWh', '2000 kWh', '0.5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'Le réseau de ta maison',
      teoria: [
        'Le modem relie ta maison à Internet ; le routeur partage cette connexion entre tes appareils, par câble (Ethernet) ou par wifi. Chaque appareil reçoit une adresse IP dans le réseau de la maison.',
        'Le wifi 2.4 GHz porte plus loin et traverse mieux les murs ; le 5 GHz est plus rapide mais porte moins loin. Place le routeur en hauteur et au centre, loin du micro-ondes et des murs épais.',
        'Protège le réseau : change le mot de passe d’origine du routeur, utilise le chiffrement WPA2 ou WPA3 et mets à jour son firmware. Pour ce qui ne bouge pas (la télé, la console, l’ordinateur fixe), le câble reste le plus stable.',
      ],
      ejemplo: {
        enunciado: 'Le wifi arrive faiblement dans une chambre du fond. Que fais-tu ?',
        pasos: [{ texto: 'Place le routeur en hauteur et au centre, et essaie la bande 2.4 GHz, qui traverse mieux les murs.' }, { texto: 'Si cela ne suffit pas, ajoute un répéteur ou un système maillé (mesh) à mi-chemin.' }],
      },
      preguntas: [
        { p: 'Qu’est-ce qui partage la connexion entre les appareils de la maison ?', o: ['Le routeur', 'Le compteur électrique', 'Le câble d’antenne', 'Le modem du voisin'], c: 0 },
        { p: 'Quelle bande wifi porte plus loin et traverse mieux les murs ?', o: ['2.4 GHz', '5 GHz', '60 GHz', 'Elles se valent'], c: 0 },
        { p: 'Quelle bande est généralement plus rapide mais porte moins loin ?', o: ['5 GHz', '2.4 GHz', '900 MHz', 'Aucune'], c: 0 },
        { p: 'Où placer le routeur ?', o: ['En hauteur et au centre', 'Dans un meuble métallique', 'À côté du micro-ondes', 'Au sol de la cave'], c: 0 },
        { p: 'Quelle est la première chose à faire pour protéger le routeur ?', o: ['Changer le mot de passe d’origine', 'Le peindre', 'L’éteindre la nuit', 'Lui mettre une housse'], c: 0 },
        { p: 'Quel chiffrement wifi est recommandé aujourd’hui ?', o: ['WPA2 ou WPA3', 'Aucun', 'WEP', 'Un réseau ouvert'], c: 0 },
        { p: 'Qu’est-ce qu’une adresse IP ?', o: ['Le numéro qui identifie un appareil sur le réseau', 'Le mot de passe du wifi', 'Le débit Internet', 'Le nom du routeur'], c: 0 },
        { p: 'Quelle connexion est la plus stable pour une télé ou une console fixe ?', o: ['Le câble Ethernet', 'Le wifi le plus éloigné', 'Le Bluetooth', 'Les données du téléphone'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Comprendre l’électricité de la maison te permet de changer une prise, choisir un câble ou savoir combien consomme un appareil, sans risque.',
      errores: [
        'Travailler sous tension : coupe au tableau et vérifie avec un testeur.',
        'Confondre watts (puissance) et kWh (énergie consommée sur une durée).',
        'Utiliser un câble plus fin que ce que demande le courant : il chauffe.',
      ],
      consejo: 'Garde $V = I · R$ et $P = V · I$ sous la main : presque tous les calculs électriques de la maison en découlent.',
    },
    obra: {
      intro: 'Bien mesurer, choisir le bon outil et calculer le matériel, c’est ce qui sépare un travail professionnel d’un bricolage improvisé.',
      errores: [
        'Couper sans mesurer deux fois.',
        'Mélanger pouces et millimètres sur le même plan.',
        'Acheter juste assez de peinture : prends-en un peu plus pour la deuxième couche et les retouches.',
      ],
      consejo: 'Tiens un carnet de chantier avec mesures, calculs et liste d’achats avant d’aller à la quincaillerie.',
    },
    mantenimiento: {
      intro: 'Eau, bois et béton : ce qu’il faut pour réparer une fuite, monter un meuble ou couler une petite dalle.',
      errores: [
        'Réparer un tuyau sans fermer le robinet d’arrêt.',
        'Ajouter trop d’eau au mélange pour qu’il soit facile à travailler : il perd sa résistance.',
        'Oublier le trait de scie en prévoyant les coupes.',
      ],
      consejo: 'Avant chaque travail, fais la liste : matériel, outils, protection et où couper l’eau ou le courant.',
    },
    energia: {
      intro: 'Produire ta propre énergie, consommer moins et avoir un réseau domestique rapide et sûr : ce qu’on attend aujourd’hui d’une maison moderne.',
      errores: [
        'Calculer des panneaux sans tenir compte des heures de soleil de ta région.',
        'Penser qu’éteindre avec la télécommande suffit : les appareils en veille continuent de consommer.',
        'Laisser le routeur avec son mot de passe d’origine.',
      ],
      consejo: 'Prends ta facture d’électricité : avec les kWh du mois et ces formules, tu sauras combien de panneaux ou quelle économie te concernent.',
    },
  },
}
