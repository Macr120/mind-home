import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'La planète de l’intérieur',
    atmosfera: 'Météo et climat',
    mapas: 'Océans, relief et cartes',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Les couches de la Terre et les roches',
      teoria: [
        'La Terre est faite de couches, comme un oignon. La croûte est la plus fine (d’environ 5 km sous les océans à environ 70 km sous les montagnes) ; en dessous se trouve le manteau, une roche chaude qui s’écoule très lentement ; et au centre, le noyau de fer et de nickel : externe liquide et interne solide, à plus de 5 000 °C.',
        'Les roches se classent selon leur formation. Les roches magmatiques naissent du magma en refroidissant (granite, basalte) ; les roches sédimentaires, de couches de sédiments qui se tassent (grès, calcaire), et ce sont elles qui gardent les fossiles ; les roches métamorphiques, d’autres roches transformées par la chaleur et la pression (marbre, ardoise).',
        'Le cycle des roches relie les trois : l’érosion transforme n’importe quelle roche en sédiments, la chaleur la fond en magma et la pression la transforme. Les roches sont faites de minéraux, des solides naturels à la composition et à la structure cristalline définies, comme le quartz ou le feldspath.',
      ],
      ejemplo: {
        enunciado: 'Tu trouves une roche formée de couches, avec un coquillage fossile à l’intérieur. De quel type est-elle ?',
        pasos: [
          { texto: 'Les couches indiquent qu’elle s’est formée par accumulation de sédiments.' },
          { texto: 'Elle est sédimentaire : c’est le seul type qui conserve d’habitude les fossiles, car la chaleur qui forme les autres les détruit.' },
        ],
      },
      preguntas: [
        { p: 'Quelle est la couche la plus fine de la Terre ?', o: ['La croûte', 'Le manteau', 'Le noyau externe', 'Le noyau interne'], c: 0 },
        { p: 'De quoi le noyau est-il surtout constitué ?', o: ['De fer et de nickel', 'De granite', 'D’eau', 'De sable et d’argile'], c: 0 },
        { p: 'Comment est le noyau externe ?', o: ['Liquide', 'Solide', 'Gazeux', 'Creux'], c: 0 },
        { p: 'Les roches qui se forment quand le magma refroidit sont…', o: ['Magmatiques', 'Sédimentaires', 'Métamorphiques', 'Fossiles'], c: 0 },
        { p: 'Quel type de roche contient souvent des fossiles ?', o: ['Sédimentaire', 'Magmatique', 'Métamorphique', 'Volcanique'], c: 0 },
        { p: 'Le marbre est une roche…', o: ['Métamorphique', 'Magmatique', 'Sédimentaire', 'Lunaire'], c: 0, x: 'Il se forme quand le calcaire est transformé par la chaleur et la pression.' },
        { p: 'Qu’est-ce qu’un minéral ?', o: ['Un solide naturel à la composition et à la structure cristalline définies', 'N’importe quelle jolie pierre', 'Un fossile', 'Un type de sol'], c: 0 },
        { p: 'Que fait l’érosion dans le cycle des roches ?', o: ['Elle transforme les roches en sédiments', 'Elle fait fondre les roches', 'Elle crée de nouveaux minéraux dans le noyau', 'Elle arrête le cycle'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Plaques, séismes et volcans',
      teoria: [
        'La croûte est découpée en grandes plaques tectoniques qui se déplacent de quelques centimètres par an, à peu près la vitesse à laquelle poussent tes ongles, entraînées par la chaleur du manteau. En 1912, Alfred Wegener a proposé que les continents dérivent ; il y a environ 250 millions d’années, ils étaient réunis dans la Pangée.',
        'Là où les plaques s’écartent naît une nouvelle croûte (dorsales océaniques) ; là où elles se heurtent, l’une plonge sous l’autre (subduction) ou des chaînes de montagnes comme l’Himalaya se soulèvent ; là où elles glissent l’une contre l’autre se forment des failles comme celle de San Andreas. Presque tous les séismes et volcans se trouvent sur ces frontières, comme la ceinture de feu du Pacifique.',
        'Un séisme libère de l’énergie sous forme d’ondes : les ondes P, plus rapides, arrivent en premier, et les ondes S ensuite. Plus l’écart entre les S et les P est long, plus le séisme est loin (environ 8 km par seconde d’écart). Sur l’échelle de magnitude, chaque degré libère environ 32 fois plus d’énergie. Pendant un séisme : baisse-toi, abrite-toi et agrippe-toi, loin des fenêtres.',
      ],
      formula: 'distance ≈ 8 km · (secondes entre P et S)',
      ejemplo: {
        enunciado: 'Les ondes S arrivent 12 s après les ondes P. À quelle distance se trouve le séisme ?',
        pasos: [{ texto: 'Chaque seconde d’écart représente environ 8 km : $12 · 8 = 96$ km.' }, { texto: 'Le séisme se trouve à environ 96 km.' }],
      },
      preguntas: [
        { p: 'Qu’est-ce qui fait bouger les plaques tectoniques ?', o: ['La chaleur du manteau', 'Le vent', 'Les marées', 'La Lune'], c: 0 },
        { p: 'Qui a proposé la dérive des continents ?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galilée'], c: 0 },
        { p: 'Comment s’appelait le supercontinent d’il y a environ 250 millions d’années ?', o: ['La Pangée', 'L’Atlantide', 'Le Gondwana du Sud', 'L’Eurasie'], c: 0 },
        { p: 'Que se passe-t-il dans une zone de subduction ?', o: ['Une plaque plonge sous une autre', 'Les plaques s’écartent', 'Un désert se forme', 'Il n’y a pas de séismes'], c: 0 },
        { p: 'Comment l’Himalaya s’est-il formé ?', o: ['Par la collision de deux plaques', 'Par l’érosion d’un fleuve', 'Par une météorite', 'Par un volcan'], c: 0 },
        { p: 'Quelles ondes sismiques arrivent en premier ?', o: ['Les ondes P', 'Les ondes S', 'Les ondes de surface', 'Toutes en même temps'], c: 0 },
        { p: 'Où se concentrent les séismes et les volcans ?', o: ['Aux frontières des plaques', 'Au centre des continents', 'Aux pôles', 'Au hasard'], c: 0 },
        { p: 'Que faire pendant un séisme à l’intérieur ?', o: ['Se baisser, s’abriter et s’agripper, loin des fenêtres', 'Prendre l’ascenseur', 'Courir vers les fenêtres', 'Descendre les escaliers en courant'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fossiles et temps profond',
      teoria: [
        'La Terre a environ 4,54 milliards d’années. Pour s’y retrouver dans une telle durée, on la divise en éons, ères et périodes. La vie est apparue il y a plus de 3,5 milliards d’années, mais les grands animaux variés ne sont apparus qu’il y a environ 540 millions d’années (l’« explosion cambrienne »).',
        'Un fossile est un reste ou une trace d’un être vivant conservé dans la roche, presque toujours sédimentaire. Selon le principe de superposition, dans des couches non perturbées, celles du dessous sont les plus anciennes. Les dinosaures ont dominé jusqu’à il y a 66 millions d’années, quand un astéroïde a provoqué une extinction massive.',
        'Pour dater, on utilise des éléments radioactifs, qui se désintègrent à un rythme fixe : la demi-vie est le temps nécessaire pour que la moitié se désintègre. Le carbone 14, dont la demi-vie est de 5 730 ans, sert pour des restes jusqu’à environ 50 000 ans ; pour les roches anciennes, on en utilise d’autres, comme l’uranium.',
      ],
      formula: 'âge = demi-vies · 5730 ans (carbone 14)',
      ejemplo: {
        enunciado: 'Un morceau de bois a gardé 25 % de son carbone 14. Quel âge a-t-il ?',
        pasos: [{ texto: '$100 → 50 → 25$ : 2 demi-vies se sont écoulées.' }, { texto: '$2 · 5730 = 11 460$ ans.' }],
      },
      preguntas: [
        { p: 'Quel âge a la Terre, environ ?', o: ['Environ 4,54 milliards d’années', 'Environ 6 000 ans', 'Environ 10 millions d’années', 'Environ 100 milliards d’années'], c: 0 },
        { p: 'Qu’est-ce qu’un fossile ?', o: ['Un reste ou une trace d’un être vivant conservé dans la roche', 'Un minéral brillant', 'Un type de volcan', 'Une roche magmatique'], c: 0 },
        { p: 'Selon le principe de superposition, dans des couches non perturbées…', o: ['Celles du dessous sont plus anciennes', 'Celles du dessus sont plus anciennes', 'Toutes ont le même âge', 'On ne peut rien savoir'], c: 0 },
        { p: 'Quand les dinosaures non aviens ont-ils disparu ?', o: ['Il y a environ 66 millions d’années', 'Il y a 10 000 ans', 'Il y a 1 milliard d’années', 'Il y a 2 000 ans'], c: 0 },
        { p: 'Qu’est-ce que la demi-vie d’un élément radioactif ?', o: ['Le temps nécessaire pour que la moitié se désintègre', 'Le temps nécessaire pour que tout se désintègre', 'L’âge de l’élément', 'Son poids'], c: 0 },
        { p: 'Pour quels restes le carbone 14 est-il utile ?', o: ['Des restes jusqu’à environ 50 000 ans', 'Des roches de millions d’années', 'Des météorites', 'N’importe quelle roche volcanique'], c: 0 },
        { p: 'Qu’a été l’explosion cambrienne ?', o: ['L’apparition rapide d’animaux variés il y a environ 540 millions d’années', 'Une éruption géante', 'L’impact d’un astéroïde', 'L’origine de la Lune'], c: 0 },
        { p: 'Après 3 demi-vies, quelle fraction reste-t-il ?', o: ['Un huitième', 'Un tiers', 'La moitié', 'Un sixième'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'L’atmosphère',
      teoria: [
        'L’atmosphère est la couche de gaz qui enveloppe la Terre : 78 % d’azote, 21 % d’oxygène et un peu d’argon, de dioxyde de carbone et de vapeur d’eau. Elle nous donne de l’air à respirer, retient la chaleur et nous protège du rayonnement du Soleil.',
        'Elle se divise en couches. Dans la troposphère, la plus basse (environ 12 km), se produit la météo, et la température baisse d’environ 6,5 °C par km d’altitude : c’est pour cela qu’il fait froid en montagne. Au-dessus se trouve la stratosphère, avec la couche d’ozone qui filtre les rayons ultraviolets ; puis la mésosphère et la thermosphère.',
        'L’air a un poids : la pression atmosphérique au niveau de la mer est d’environ 1013 hectopascals et diminue avec l’altitude. Le vent, c’est de l’air qui se déplace des zones de haute pression vers les zones de basse pression, poussé par les différences de température.',
      ],
      formula: 'T(altitude) ≈ T(sol) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Il fait 20 °C au niveau de la mer. Quelle température fera-t-il sur un sommet à 3 km ?',
        pasos: [{ texto: 'Elle baisse de $6,5 · 3 = 19,5$ °C.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Quel est le gaz le plus abondant dans l’air ?', o: ['L’azote', 'L’oxygène', 'Le dioxyde de carbone', 'L’hydrogène'], c: 0 },
        { p: 'Quel pourcentage de l’air est de l’oxygène ?', o: ['Environ 21 %', 'Environ 78 %', 'Environ 50 %', 'Moins de 1 %'], c: 0 },
        { p: 'Dans quelle couche se produit la météo ?', o: ['La troposphère', 'La stratosphère', 'La mésosphère', 'La thermosphère'], c: 0 },
        { p: 'Où se trouve la couche d’ozone ?', o: ['Dans la stratosphère', 'Dans la troposphère', 'Dans le noyau', 'Dans les océans'], c: 0 },
        { p: 'Que filtre la couche d’ozone ?', o: ['Les rayons ultraviolets', 'La pluie', 'Le vent', 'Le son'], c: 0 },
        { p: 'De combien la température baisse-t-elle par km dans la troposphère ?', o: ['D’environ 6,5 °C', 'D’environ 50 °C', 'Elle ne baisse pas', 'Elle monte de 10 °C'], c: 0 },
        { p: 'Dans quel sens se déplace le vent ?', o: ['Des hautes pressions vers les basses pressions', 'Des basses pressions vers les hautes pressions', 'Toujours vers le nord', 'Uniquement vers le haut'], c: 0 },
        { p: 'Qu’arrive-t-il à la pression de l’air quand on monte une montagne ?', o: ['Elle diminue', 'Elle augmente', 'Elle ne change pas', 'Elle double'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'La météo : nuages et pluie',
      teoria: [
        'La météo, c’est l’état de l’atmosphère à un moment et à un endroit donnés : température, humidité, vent, nuages et précipitations. Le climat, lui, est la moyenne de cette météo sur au moins 30 ans.',
        'Le cycle de l’eau met tout en mouvement : le Soleil évapore l’eau des mers et des rivières ; en montant, la vapeur se refroidit et se condense en gouttelettes qui forment les nuages ; quand les gouttes grossissent, elles tombent en pluie, neige ou grêle (précipitations), et l’eau retourne aux rivières, aux sols et aux mers.',
        'Les nuages sont nommés d’après leur forme : les cumulus, cotonneux, annoncent le beau temps ; les stratus sont des couches grises qui couvrent le ciel ; les cirrus, fins et hauts, sont faits de glace ; et les cumulonimbus, d’énormes tours, apportent les orages. Un front est la rencontre de deux masses d’air différentes, et il apporte souvent un changement de temps.',
      ],
      ejemplo: {
        enunciado: 'L’après-midi, tu vois grandir un énorme nuage en forme de tour, sombre à sa base. À quoi t’attends-tu ?',
        pasos: [{ texto: 'C’est un cumulonimbus, le nuage des orages.' }, { texto: 'Il peut bientôt y avoir de fortes pluies, des éclairs et même de la grêle : mieux vaut se mettre à l’abri.' }],
      },
      preguntas: [
        { p: 'Quelle est la différence entre météo et climat ?', o: ['Le climat est la moyenne de la météo sur de nombreuses années', 'C’est la même chose', 'La météo dure 30 ans', 'Le climat ne mesure que la pluie'], c: 0 },
        { p: 'Comment se forment les nuages ?', o: ['La vapeur d’eau se refroidit et se condense', 'Le vent soulève de la poussière', 'La fumée monte dans le ciel', 'L’océan saute'], c: 0 },
        { p: 'Qu’est-ce qui fait tourner le cycle de l’eau ?', o: ['Le Soleil', 'La Lune', 'Les volcans', 'Le noyau terrestre'], c: 0 },
        { p: 'Quel nuage apporte les orages ?', o: ['Le cumulonimbus', 'Le cirrus', 'Le cumulus de beau temps', 'Aucun'], c: 0 },
        { p: 'Les nuages fins et hauts, faits de glace, sont des…', o: ['Cirrus', 'Stratus', 'Cumulonimbus', 'Brouillards'], c: 0 },
        { p: 'Qu’est-ce qu’un front ?', o: ['La rencontre de deux masses d’air différentes', 'Une montagne', 'Un type de nuage', 'L’avant d’une tempête de sable'], c: 0 },
        { p: 'Que sont les précipitations ?', o: ['L’eau qui tombe : pluie, neige ou grêle', 'La vapeur qui monte', 'Le brouillard', 'Le vent fort'], c: 0 },
        { p: 'Combien d’années faut-il au minimum pour définir le climat ?', o: ['Environ 30', 'Une', 'Cinq', 'Mille'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Climat et changement climatique',
      teoria: [
        'Le climat dépend surtout de la latitude : près de l’équateur, le Soleil arrive plus directement et il fait chaud toute l’année ; vers les pôles, il arrive de biais et il fait froid. L’altitude, la proximité de la mer et les courants océaniques jouent aussi. C’est ainsi que naissent les climats tropicaux, désertiques, tempérés et polaires.',
        'L’effet de serre est naturel et nécessaire : des gaz comme le dioxyde de carbone et le méthane retiennent une partie de la chaleur émise par la Terre. Sans lui, la température moyenne serait d’environ −18 °C au lieu d’environ 15 °C.',
        'En brûlant du charbon, du pétrole et du gaz, et en abattant des forêts, nous avons fortement augmenté le dioxyde de carbone dans l’air, et la planète s’est réchauffée de plus de 1 °C depuis l’ère préindustrielle. Conséquences : fonte des glaciers, montée du niveau de la mer et phénomènes extrêmes plus fréquents. On lutte contre en réduisant les émissions, avec des énergies propres et l’efficacité énergétique.',
      ],
      ejemplo: {
        enunciado: 'Deux villes sont à la même latitude, l’une sur la côte et l’autre à l’intérieur des terres. Laquelle aura des hivers plus doux ?',
        pasos: [{ texto: 'La mer se réchauffe et se refroidit lentement, ce qui adoucit les températures sur la côte.' }, { texto: 'La ville côtière aura des hivers plus doux et des étés plus frais.' }],
      },
      preguntas: [
        { p: 'Quel facteur influence le plus le climat d’un lieu ?', o: ['La latitude', 'Le nombre d’habitants', 'L’heure de la journée', 'La langue'], c: 0 },
        { p: 'Pourquoi fait-il plus froid aux pôles ?', o: ['Le Soleil y arrive très incliné', 'Ils sont plus loin du Soleil', 'Il n’y a pas d’air', 'Il y a plus de volcans'], c: 0 },
        { p: 'L’effet de serre est-il mauvais en soi ?', o: ['Non : sans lui, la Terre serait bien plus froide', 'Oui, toujours', 'Il n’existe pas', 'Il n’existe que dans les serres'], c: 0 },
        { p: 'Quel gaz augmente surtout quand on brûle des combustibles fossiles ?', o: ['Le dioxyde de carbone', 'L’oxygène', 'L’azote', 'L’hélium'], c: 0 },
        { p: 'De combien la planète s’est-elle réchauffée depuis l’ère préindustrielle ?', o: ['De plus de 1 °C', 'Pas du tout', 'D’environ 20 °C', 'Elle s’est refroidie'], c: 0 },
        { p: 'Quelle est une conséquence du réchauffement climatique ?', o: ['La montée du niveau de la mer', 'Plus de glace aux pôles', 'Des journées plus longues', 'Moins de pluie partout de la même façon'], c: 0 },
        { p: 'Comment la mer influence-t-elle le climat de la côte ?', o: ['Elle adoucit les températures', 'Elle les rend plus extrêmes', 'Elle n’a aucune influence', 'Elle n’apporte que du brouillard'], c: 0 },
        { p: 'Qu’est-ce qui aide à freiner le changement climatique ?', o: ['Réduire les émissions et utiliser des énergies propres', 'Abattre plus de forêts', 'Brûler plus de charbon', 'On ne peut rien faire'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Les océans',
      teoria: [
        'Les océans couvrent environ 71 % de la surface terrestre et contiennent 97 % de l’eau de la planète, qui est salée. Le plus grand et le plus profond est le Pacifique : dans la fosse des Mariannes, il dépasse 10 900 m de profondeur.',
        'Les courants océaniques sont des fleuves au sein de la mer qui répartissent la chaleur sur la planète. Le Gulf Stream transporte l’eau chaude des Caraïbes vers l’Europe et adoucit son climat. Les courants profonds, mus par les différences de température et de salinité, forment un « tapis roulant » mondial.',
        'Les marées sont les montées et descentes du niveau de la mer, causées surtout par l’attraction de la Lune et, dans une moindre mesure, du Soleil : il y a en général deux marées hautes et deux marées basses par jour. Les océans absorbent beaucoup de dioxyde de carbone et de chaleur, c’est pourquoi ils sont essentiels pour le climat.',
      ],
      ejemplo: {
        enunciado: 'Pourquoi Londres a-t-elle des hivers plus doux que des villes du Canada à la même latitude ?',
        pasos: [{ texto: 'Le Gulf Stream apporte de l’eau chaude des Caraïbes jusqu’aux côtes de l’Europe.' }, { texto: 'Cette chaleur de la mer tempère l’air et adoucit les hivers européens.' }],
      },
      preguntas: [
        { p: 'Quelle part de la surface terrestre les océans couvrent-ils ?', o: ['Environ 71 %', 'Environ 30 %', 'Exactement la moitié', '95 %'], c: 0 },
        { p: 'Quel est le plus grand océan ?', o: ['Le Pacifique', 'L’Atlantique', 'L’océan Indien', 'L’Arctique'], c: 0 },
        { p: 'Où se trouve le point le plus profond de l’océan ?', o: ['Dans la fosse des Mariannes', 'Dans la mer Méditerranée', 'Au pôle Sud', 'Dans la mer Morte'], c: 0 },
        { p: 'Que font les courants océaniques ?', o: ['Ils répartissent la chaleur sur la planète', 'Ils provoquent les séismes', 'Ils forment les nuages', 'Ils arrêtent les marées'], c: 0 },
        { p: 'Qu’est-ce qui cause principalement les marées ?', o: ['L’attraction de la Lune', 'Le vent', 'Les tremblements de terre', 'Les bateaux'], c: 0 },
        { p: 'Combien de marées hautes y a-t-il en général par jour ?', o: ['Deux', 'Une par semaine', 'Aucune', 'Dix'], c: 0 },
        { p: 'Quel courant adoucit le climat de l’Europe de l’Ouest ?', o: ['Le Gulf Stream', 'Le courant de Humboldt', 'Le courant de Californie', 'Aucun'], c: 0 },
        { p: 'Quel pourcentage de l’eau de la planète est salée ?', o: ['Environ 97 %', 'Environ 50 %', 'Environ 10 %', '100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Cartes, coordonnées et fuseaux',
      teoria: [
        'Une carte représente la Terre à l’échelle. À l’échelle 1:100 000, 1 cm sur la carte vaut 100 000 cm dans la réalité, c’est-à-dire 1 km. Plus le nombre après les deux-points est grand, plus on voit de terrain et moins on voit de détails.',
        'N’importe quel lieu se situe avec deux coordonnées. La latitude mesure les degrés au nord ou au sud de l’équateur (de 0° à 90°) ; la longitude, les degrés à l’est ou à l’ouest du méridien de Greenwich (de 0° à 180°). Les cartes planes déforment toujours quelque chose : sur la projection de Mercator, le Groenland paraît aussi grand que l’Afrique, alors qu’il est environ 14 fois plus petit.',
        'La Terre tourne de 360° en 24 heures, soit 15° par heure. C’est pourquoi le monde est divisé en fuseaux horaires : vers l’est il est plus tard, vers l’ouest plus tôt. Aujourd’hui, les cartes numériques et le GPS calculent notre position grâce aux satellites.',
      ],
      formula: 'réel = carte · E (échelle 1:E) · heures = degrés / 15',
      ejemplo: {
        enunciado: 'Sur une carte à l’échelle 1:50 000, deux villages sont à 6 cm. À combien de km sont-ils ?',
        pasos: [{ texto: '$6 · 50 000 = 300 000$ cm réels.' }, { texto: '$300 000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'À l’échelle 1:100 000, combien vaut 1 cm sur la carte ?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'Que mesure la latitude ?', o: ['Les degrés au nord ou au sud de l’équateur', 'Les degrés à l’est ou à l’ouest de Greenwich', 'L’altitude au-dessus de la mer', 'La distance au Soleil'], c: 0 },
        { p: 'À partir de quel méridien mesure-t-on la longitude ?', o: ['Greenwich', 'L’équateur', 'Le tropique du Cancer', 'Le pôle Nord'], c: 0 },
        { p: 'De combien de degrés la Terre tourne-t-elle par heure ?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Si tu voyages vers l’est, l’heure locale est…', o: ['Plus tardive', 'Plus matinale', 'La même', 'Toujours minuit'], c: 0 },
        { p: 'Que déforme la projection de Mercator ?', o: ['Elle agrandit les régions proches des pôles', 'Elle réduit l’équateur de moitié', 'Elle change les noms', 'Elle ne déforme rien'], c: 0 },
        { p: 'Quelle carte montre le plus de détails d’une ville ?', o: ['Une carte au 1:10 000', 'Une carte au 1:1 000 000', 'Une carte au 1:50 000 000', 'Toutes autant'], c: 0, x: 'Plus le nombre après les deux-points est petit, plus le terrain est dessiné en grand.' },
        { p: 'Quelle est la latitude de l’équateur ?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Le relief et l’érosion',
      teoria: [
        'Le relief, ce sont les formes de la surface : montagnes, plaines, plateaux, vallées. Les forces internes, comme la collision des plaques et les volcans, le soulèvent ; les forces externes, comme l’eau, le vent et la glace, l’usent. La géomorphologie étudie cette lutte.',
        'L’érosion arrache les matériaux ; le transport les emporte et la sédimentation les dépose. Les rivières creusent des vallées en V et forment des deltas à leur embouchure ; les glaciers taillent des vallées en U ; le vent modèle les dunes dans les déserts, et les vagues, les falaises et les plages.',
        'Ce sont des processus lents mais inexorables : le fleuve Colorado a mis des millions d’années à creuser le Grand Canyon. Les humains changent aussi le relief : la déforestation accélère l’érosion du sol, qui met des siècles à se former, et les barrages retiennent les sédiments qui alimentaient les plages.',
      ],
      ejemplo: {
        enunciado: 'Une vallée de montagne a un fond large et plat et des versants très raides, en forme de U. Qu’est-ce qui l’a creusée ?',
        pasos: [{ texto: 'Les rivières laissent des vallées en V, étroites au fond.' }, { texto: 'La forme en U est la marque d’un glacier qui a rempli toute la vallée.' }],
      },
      preguntas: [
        { p: 'Quelles forces soulèvent le relief ?', o: ['Les forces internes, comme la collision des plaques', 'Seulement la pluie', 'Le vent', 'La Lune'], c: 0 },
        { p: 'Quelle forme ont les vallées creusées par les rivières ?', o: ['En V', 'En U', 'Circulaire', 'Carrée'], c: 0 },
        { p: 'Quelle forme ont les vallées glaciaires ?', o: ['En U', 'En V', 'En zigzag', 'En étoile'], c: 0 },
        { p: 'Qu’est-ce que la sédimentation ?', o: ['Le dépôt des matériaux transportés', 'L’arrachement des roches', 'Une éruption', 'La formation des nuages'], c: 0 },
        { p: 'Que forme une rivière à son embouchure en déposant des sédiments ?', o: ['Un delta', 'Un glacier', 'Un volcan', 'Une dune'], c: 0 },
        { p: 'Qu’est-ce qui modèle les dunes ?', o: ['Le vent', 'Les glaciers', 'Les tremblements de terre', 'Les marées'], c: 0 },
        { p: 'Qu’est-ce qui a creusé le Grand Canyon ?', o: ['Le fleuve Colorado, pendant des millions d’années', 'Un séisme en un seul jour', 'Une météorite', 'Les humains'], c: 0 },
        { p: 'Quel effet la déforestation a-t-elle sur le sol ?', o: ['Elle accélère son érosion', 'Elle le protège', 'Elle n’a aucun effet', 'Elle le rend volcanique'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'De quoi est faite la Terre, pourquoi les continents bougent et comment on lit sa longue histoire dans les roches et les fossiles.',
      errores: [
        'Croire que le manteau est de la lave liquide : c’est une roche solide qui s’écoule très lentement.',
        'Penser que les continents sont immobiles : ils bougent de quelques centimètres par an.',
        'Confondre la demi-vie avec la durée de vie totale : c’est le temps pour que la MOITIÉ se désintègre.',
      ],
      consejo: 'Pour la distance d’un séisme, retiens : secondes entre P et S fois 8 km.',
    },
    atmosfera: {
      intro: 'L’air qui nous entoure, comment se forment les nuages et la pluie, ce qui détermine le climat de chaque lieu et pourquoi il change.',
      errores: [
        'Confondre la météo (celle d’aujourd’hui) avec le climat (la moyenne sur des décennies).',
        'Croire que l’effet de serre est mauvais en soi : le problème, c’est de le renforcer.',
        'Penser qu’il fait plus chaud au sommet d’une montagne parce qu’on est plus près du Soleil : il y fait froid.',
      ],
      consejo: 'Regarde le ciel aujourd’hui et nomme les nuages que tu vois : cumulus, stratus, cirrus ou cumulonimbus.',
    },
    mapas: {
      intro: 'Les océans et leurs courants, comment lire une carte et son échelle, et comment l’eau, le vent et la glace sculptent le paysage.',
      errores: [
        'Confondre latitude (nord-sud) et longitude (est-ouest).',
        'Croire qu’une échelle avec un plus grand nombre montre plus de détails : c’est l’inverse.',
        'Prendre la taille du Groenland sur une carte de Mercator pour la vraie.',
      ],
      consejo: 'Cherche les coordonnées de ta maison sur une carte numérique et vérifie dans quels hémisphères tu te trouves.',
    },
  },
}
