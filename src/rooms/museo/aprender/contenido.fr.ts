import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: "Le monde antique",
    moderna: 'Époque moderne et contemporaine',
    patrimonio: 'Patrimoine et mémoire',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'Les premières civilisations',
      teoria: [
        "Il y a environ 11 000 ans, dans le Croissant fertile (entre le Tigre et l'Euphrate, le Nil et le Levant), les humains ont commencé à cultiver et à élever des animaux : sont nés les villages puis, grâce aux surplus, les villes.",
        "En Mésopotamie, les Sumériens ont inventé l'écriture cunéiforme vers 3200 av. J.-C., sur des tablettes d'argile. Babylone a laissé l'un des premiers codes de lois, celui d'Hammurabi.",
        "En Égypte, le Nil et ses crues ont nourri un royaume gouverné par des pharaons, avec une écriture hiéroglyphique et des pyramides comme tombeaux royaux.",
      ],
      ejemplo: {
        enunciado: 'Pourquoi les premières civilisations naissent-elles près de grands fleuves ?',
        pasos: [{ texto: "Les fleuves donnent de l'eau pour irriguer et une terre fertile à chaque crue." }, { texto: "Plus de nourriture permet plus de monde, des villes et des métiers autres que l'agriculture." }],
      },
      preguntas: [
        { p: "Quel peuple a inventé l'écriture cunéiforme ?", o: ['Les Sumériens', 'Les Égyptiens', 'Les Grecs', 'Les Phéniciens'], c: 0 },
        { p: 'Entre quels fleuves se trouvait la Mésopotamie ?', o: ["Le Tigre et l'Euphrate", 'Le Nil et le Jourdain', "L'Indus et le Gange", 'Le Danube et le Rhin'], c: 0, x: 'Mésopotamie signifie « entre les fleuves ».' },
        { p: "Qu'était le code d'Hammurabi ?", o: ["L'un des premiers recueils de lois écrites", 'Un calendrier égyptien', 'Un poème épique grec', 'Une carte de Babylone'], c: 0 },
        { p: 'Pourquoi a-t-on construit les pyramides de Gizeh ?', o: ['Comme tombeaux de pharaons', 'Comme temples grecs', 'Comme greniers', 'Comme observatoires romains'], c: 0 },
        { p: "Quel changement a permis l'apparition des premières villes ?", o: ["L'agriculture", "L'imprimerie", 'La roue hydraulique', 'Le papier-monnaie'], c: 0 },
      ],
      fechas: [
        { t: 'Premiers villages agricoles dans le Croissant fertile', a: -9000 },
        { t: 'Écriture cunéiforme à Sumer', a: -3200 },
        { t: 'Grande pyramide de Gizeh', a: -2560 },
        { t: "Code d'Hammurabi", a: -1754 },
        { t: 'Règne de Toutânkhamon', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'La Grèce antique',
      teoria: [
        "La Grèce n'était pas un pays mais de nombreuses cités-États (poleis) indépendantes, comme Athènes et Sparte, qui partageaient langue, dieux et Jeux olympiques.",
        "Athènes a créé la démocratie : les citoyens hommes votaient les lois en assemblée (femmes, esclaves et étrangers en étaient exclus). Socrate, Platon et Aristote, fondateurs de la philosophie occidentale, y ont pensé.",
        "Alexandre le Grand, roi de Macédoine, a conquis de la Grèce jusqu'à l'Inde et répandu la culture grecque en Orient : l'époque hellénistique.",
      ],
      ejemplo: {
        enunciado: "En quoi la démocratie athénienne ressemble-t-elle à la nôtre, et en quoi non ?",
        pasos: [{ texto: 'Elle y ressemble : les lois sont votées.' }, { texto: 'Elle diffère : on votait directement, et seule une minorité de la population.' }],
      },
      preguntas: [
        { p: "Qu'était une polis ?", o: ['Une cité-État indépendante', 'Un temple', 'Un type de navire', 'Une armée'], c: 0 },
        { p: 'Quelle cité grecque est le berceau de la démocratie ?', o: ['Athènes', 'Sparte', 'Troie', 'Corinthe'], c: 0 },
        { p: "Qui fut le maître d'Alexandre le Grand ?", o: ['Aristote', 'Socrate', 'Homère', 'Pythagore'], c: 0 },
        { p: "Qui ne pouvait PAS voter dans l'Athènes classique ?", o: ['Les femmes, les esclaves et les étrangers', 'Seulement les esclaves', 'Les soldats', 'Les plus de 40 ans'], c: 0 },
        { p: "À qui attribue-t-on l'Iliade et l'Odyssée ?", o: ['Homère', 'Platon', 'Hérodote', 'Sophocle'], c: 0 },
      ],
      fechas: [
        { t: 'Premiers Jeux olympiques', a: -776 },
        { t: 'Réformes démocratiques de Clisthène à Athènes', a: -508 },
        { t: 'Bataille de Marathon', a: -490 },
        { t: 'Mort de Socrate', a: -399 },
        { t: "Mort d'Alexandre le Grand", a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Rome',
      teoria: [
        "Selon la légende, Romulus a fondé Rome en 753 av. J.-C. Elle fut un royaume, puis une république (gouvernée par des consuls et le Sénat) et, à partir d'Auguste, un empire.",
        "Rome a dominé toute la Méditerranée et a laissé le latin (mère du français, de l'espagnol, de l'italien…), le droit romain, des voies, des aqueducs et des villes dans toute l'Europe.",
        "En 395, l'empire s'est divisé en deux. Celui d'Occident est tombé en 476 ; celui d'Orient (Byzance) a duré jusqu'en 1453.",
      ],
      ejemplo: {
        enunciado: 'Pourquoi dit-on que le français est une langue romane ?',
        pasos: [{ texto: 'Il vient du latin parlé par les Romains en Gaule.' }, { texto: '« Roman » veut dire « à la manière de Rome ».' }],
      },
      preguntas: [
        { p: 'Qui fut le premier empereur romain ?', o: ['Auguste', 'Jules César', 'Néron', 'Constantin'], c: 0, x: 'Jules César fut dictateur, mais jamais empereur.' },
        { p: 'Quelle langue parlaient les Romains ?', o: ['Le latin', 'Le grec', "L'italien", "L'étrusque"], c: 0 },
        { p: "Quelle ville le Vésuve a-t-il ensevelie en l'an 79 ?", o: ['Pompéi', 'Rome', 'Carthage', 'Athènes'], c: 0 },
        { p: 'Quel organe avait beaucoup de pouvoir sous la République romaine ?', o: ['Le Sénat', 'Le pharaon', "L'assemblée de Sparte", 'Le Parlement anglais'], c: 0 },
        { p: "Quelle partie de l'empire a survécu jusqu'en 1453 ?", o: ["Celle d'Orient (Byzance)", "Celle d'Occident", "L'Hispanie", 'Aucune'], c: 0 },
      ],
      fechas: [
        { t: 'Fondation légendaire de Rome', a: -753 },
        { t: 'Naissance de la République romaine', a: -509 },
        { t: 'Assassinat de Jules César', a: -44 },
        { t: 'Le Vésuve ensevelit Pompéi', a: 79 },
        { t: "Chute de l'Empire romain d'Occident", a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'Les civilisations des Amériques',
      teoria: [
        "En Mésoamérique, les Olmèques furent l'une des premières cultures complexes. Vinrent ensuite Teotihuacan, les Mayas —avec leur propre écriture, un calendrier très précis et l'usage du zéro— puis, au XIVᵉ siècle, les Mexicas, qui fondèrent Tenochtitlan sur un îlot du lac Texcoco.",
        "Dans les Andes, les Incas bâtirent le plus grand empire d'Amérique, relié par des milliers de kilomètres de routes, avec Cuzco pour capitale et des cités comme le Machu Picchu.",
        "L'arrivée des Européens à partir de 1492 apporta la conquête, des épidémies qui décimèrent la population et un échange de plantes, d'animaux et de cultures entre continents.",
      ],
      ejemplo: {
        enunciado: "Quels produits d'Amérique ont changé l'alimentation du monde ?",
        pasos: [{ texto: 'Le maïs, la pomme de terre, la tomate, le cacao et le piment.' }, { texto: "Ils ont voyagé vers l'Europe, l'Afrique et l'Asie lors de l'échange colombien." }],
      },
      preguntas: [
        { p: 'Quelle culture utilisait le zéro et un calendrier très précis ?', o: ['Les Mayas', 'Les Incas', 'Les Olmèques', 'Les Guaranis'], c: 0 },
        { p: 'Où les Mexicas ont-ils fondé Tenochtitlan ?', o: ['Sur un îlot du lac Texcoco', 'Dans la péninsule du Yucatán', 'Dans les Andes', 'Au bord du Pacifique'], c: 0 },
        { p: "Quelle était la capitale de l'Empire inca ?", o: ['Cuzco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: "Lequel de ces aliments vient d'Amérique ?", o: ['Le cacao', 'Le blé', 'Le riz', 'La canne à sucre'], c: 0 },
        { p: "Qu'est-ce qui reliait l'Empire inca ?", o: ['Un réseau de routes', 'Un grand fleuve navigable', 'Un mur de pierre', 'Un chemin de fer'], c: 0 },
      ],
      fechas: [
        { t: 'Essor des Olmèques', a: -1200 },
        { t: 'Début de la période classique maya', a: 250 },
        { t: 'Fondation de Tenochtitlan', a: 1325 },
        { t: 'Construction du Machu Picchu', a: 1450 },
        { t: 'Chute de Tenochtitlan', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renaissance et grandes découvertes',
      teoria: [
        "Aux XVᵉ et XVIᵉ siècles, en Italie puis dans toute l'Europe, on se tourne de nouveau vers la Grèce et Rome : l'humanisme place l'être humain au centre. Léonard de Vinci, Michel-Ange et Raphaël en sont les grands artistes.",
        "L'imprimerie de Gutenberg (vers 1450) rend les livres moins chers et accélère la diffusion des idées, dont celles de Luther, qui lance en 1517 la Réforme protestante.",
        "Le Portugal et la Castille cherchent des routes maritimes vers l'Asie : Colomb atteint l'Amérique en 1492 et l'expédition de Magellan et Elcano fait le premier tour du monde.",
      ],
      ejemplo: {
        enunciado: "Pourquoi l'imprimerie a-t-elle aidé la Réforme ?",
        pasos: [{ texto: 'Les idées de Luther furent imprimées par milliers en quelques semaines.' }, { texto: 'Avant, copier un livre à la main prenait des mois.' }],
      },
      preguntas: [
        { p: 'Qui a peint la Joconde ?', o: ['Léonard de Vinci', 'Michel-Ange', 'Raphaël', 'Botticelli'], c: 0 },
        { p: 'Quelle invention de Gutenberg a changé la diffusion du savoir ?', o: ["L'imprimerie à caractères mobiles", 'Le télescope', 'La boussole', "L'horloge mécanique"], c: 0 },
        { p: 'Qui a lancé la Réforme protestante ?', o: ['Martin Luther', 'Jean Calvin', 'Érasme', 'Henri VIII'], c: 0 },
        { p: 'Quelle expédition a fait le premier tour du monde ?', o: ['Celle de Magellan et Elcano', 'Celle de Colomb', 'Celle de Vasco de Gama', 'Celle de Marco Polo'], c: 0 },
        { p: "Que plaçait l'humanisme au centre ?", o: ["L'être humain", "L'Église", 'Le roi', 'La nature sauvage'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg imprime avec des caractères mobiles', a: 1450 },
        { t: 'Chute de Constantinople', a: 1453 },
        { t: 'Colomb atteint l’Amérique', a: 1492 },
        { t: 'Luther publie ses 95 thèses', a: 1517 },
        { t: 'Fin du premier tour du monde', a: 1522 },
        { t: 'Copernic publie que la Terre tourne autour du Soleil', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: "L'ère des révolutions",
      teoria: [
        "Les Lumières (XVIIIᵉ siècle) défendent la raison, la liberté et la séparation des pouvoirs contre la monarchie absolue. Leurs idées inspirent l'indépendance des États-Unis (1776) et la Révolution française (1789), avec sa devise « liberté, égalité, fraternité ».",
        "Entre 1810 et 1825, presque toute l'Amérique espagnole devient indépendante de l'Espagne.",
        'Au même moment, la révolution industrielle commence en Grande-Bretagne : la machine à vapeur, les usines et le chemin de fer transforment le travail et les villes.',
      ],
      ejemplo: {
        enunciado: "Qu'ont en commun l'indépendance des États-Unis et la Révolution française ?",
        pasos: [{ texto: 'Toutes deux s’appuient sur les idées des Lumières.' }, { texto: "Elles rejettent le pouvoir absolu d'un roi et proclament des droits des citoyens." }],
      },
      preguntas: [
        { p: 'Quel événement marque le début de la Révolution française ?', o: ['La prise de la Bastille', 'Le sacre de Napoléon', 'La bataille de Waterloo', 'La mort de Louis XIV'], c: 0 },
        { p: 'Où la révolution industrielle a-t-elle commencé ?', o: ['En Grande-Bretagne', 'En France', 'Aux États-Unis', 'En Allemagne'], c: 0 },
        { p: 'Qui a proposé la séparation des pouvoirs ?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoléon'], c: 0 },
        { p: 'Quel mouvement du XVIIIᵉ siècle défendait la raison contre la tradition ?', o: ['Les Lumières', 'La Renaissance', 'Le romantisme', 'La Contre-Réforme'], c: 0 },
        { p: 'Quelle invention a fait tourner les premières usines ?', o: ['La machine à vapeur', 'Le moteur électrique', 'Le moteur à essence', "L'énergie nucléaire"], c: 0 },
      ],
      fechas: [
        { t: 'Watt brevette sa machine à vapeur', a: 1769 },
        { t: 'Indépendance des États-Unis', a: 1776 },
        { t: 'Prise de la Bastille', a: 1789 },
        { t: "Cri de Dolores : début de l'indépendance du Mexique", a: 1810 },
        { t: "Le Brésil abolit l'esclavage", a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'Le XXᵉ siècle',
      teoria: [
        "Deux guerres mondiales (1914–1918 et 1939–1945) ont marqué le siècle. La seconde, avec la Shoah et les bombes atomiques, a conduit à créer l'ONU en 1945.",
        "Puis vint la guerre froide entre les États-Unis et l'Union soviétique : course aux armements et course à l'espace, qui mena l'homme sur la Lune en 1969. Elle prit fin avec la chute du mur de Berlin (1989) et la fin de l'URSS (1991).",
        "Ce fut aussi le siècle de la décolonisation de l'Afrique et de l'Asie, du vote des femmes, des droits civiques et de la naissance d'internet.",
      ],
      ejemplo: {
        enunciado: 'Pourquoi la guerre froide fut-elle dite « froide » ?',
        pasos: [{ texto: "Les deux superpuissances ne se sont jamais affrontées directement." }, { texto: "Elles se sont concurrencées par les armes, l'espionnage, la propagande et des guerres dans d'autres pays." }],
      },
      preguntas: [
        { p: "Quelle organisation fut fondée en 1945 pour éviter une autre guerre mondiale ?", o: ["L'ONU", "L'OTAN", "L'Union européenne", 'La Société des Nations'], c: 0, x: 'La Société des Nations est celle de 1919, qui a échoué.' },
        { p: 'Qui fut le premier humain à marcher sur la Lune ?', o: ['Neil Armstrong', 'Youri Gagarine', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarine fut le premier à aller dans l’espace (1961).' },
        { p: 'Que symbolisa la chute du mur de Berlin ?', o: ['La fin de la guerre froide', 'Le début de la Seconde Guerre mondiale', "La fondation de l'ONU", "L'arrivée sur la Lune"], c: 0 },
        { p: 'Quel événement déclencha la Première Guerre mondiale ?', o: ["L'assassinat de l'archiduc François-Ferdinand", "L'invasion de la Pologne", "L'attaque de Pearl Harbor", 'La révolution russe'], c: 0, x: "L'invasion de la Pologne ouvrit la Seconde." },
        { p: 'Entre quelles puissances eut lieu la guerre froide ?', o: ["Les États-Unis et l'Union soviétique", "L'Allemagne et la France", 'La Chine et le Japon', "Le Royaume-Uni et l'Espagne"], c: 0 },
      ],
      fechas: [
        { t: 'Début de la révolution mexicaine', a: 1910 },
        { t: 'Début de la Première Guerre mondiale', a: 1914 },
        { t: 'Révolution russe', a: 1917 },
        { t: 'Début de la Seconde Guerre mondiale', a: 1939 },
        { t: 'Premiers pas sur la Lune', a: 1969 },
        { t: 'Chute du mur de Berlin', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: "Comment s'écrit l'histoire",
      teoria: [
        "L'histoire se reconstruit à partir de sources. Les sources primaires datent de l'époque (une lettre, une pièce de monnaie, une photo, un journal intime) ; les secondaires sont ce qu'on a écrit ensuite à partir d'elles (un manuel, un documentaire).",
        "Toute source a un auteur avec ses intérêts : il faut se demander qui l'a produite, quand, pour qui et ce qu'elle tait. Croiser plusieurs sources est la base du métier.",
        "L'archéologie étudie les vestiges matériels et les date par des méthodes comme le carbone 14 ; les musées les conservent et les expliquent au public.",
      ],
      ejemplo: {
        enunciado: 'Un journal de 1810 qui relate le Cri de Dolores, quelle source est-ce ?',
        pasos: [{ texto: "Il date de la même époque que l'événement." }, { texto: "C'est une source primaire, à lire en tenant compte de son parti pris." }],
      },
      preguntas: [
        { p: 'Laquelle est une source primaire sur la Révolution française ?', o: ['Une lettre écrite à Paris en 1789', 'Un manuel actuel', 'Un film de 2010', 'Un article de Wikipédia'], c: 0 },
        { p: 'À quoi sert le carbone 14 ?', o: ['À dater des restes organiques', 'À nettoyer des tableaux', 'À traduire des inscriptions', "À mesurer la hauteur d'un bâtiment"], c: 0 },
        { p: 'Croiser les sources signifie…', o: ['Les comparer pour voir où elles concordent ou non', 'Garder la plus ancienne', 'Copier la plus longue', 'Écarter celles qui déplaisent'], c: 0 },
        { p: 'Quelle discipline étudie le passé par ses vestiges matériels ?', o: ["L'archéologie", "L'astrologie", 'La géologie', 'La philologie'], c: 0 },
        { p: 'Un documentaire sur les Mayas réalisé en 2020 est une source…', o: ['Secondaire', 'Primaire', 'Archéologique', 'Orale'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mythes et dieux',
      teoria: [
        "Les mythes sont des récits qui expliquent l'origine du monde, des dieux et des coutumes d'un peuple. Ils ne prétendent pas être de l'histoire : ils transmettent des valeurs et une manière de voir le monde.",
        'Chaque culture avait son panthéon : Zeus et les Olympiens en Grèce (Jupiter à Rome), Rê et Osiris en Égypte, Odin et Thor chez les Nordiques, Quetzalcóatl et Huitzilopochtli en Mésoamérique.',
        "Beaucoup de mythes partagent des motifs : le déluge, le héros qui descend aux enfers, la création à partir du chaos.",
      ],
      ejemplo: {
        enunciado: "Qu'explique le mythe de Prométhée ?",
        pasos: [{ texto: 'Prométhée vole le feu aux dieux pour le donner aux humains.' }, { texto: "Il explique l'origine de la technique et le châtiment de qui défie les dieux." }],
      },
      preguntas: [
        { p: 'Qui était le roi des dieux grecs ?', o: ['Zeus', 'Apollon', 'Poséidon', 'Hadès'], c: 0 },
        { p: 'Sous quel nom les Romains connaissaient-ils Zeus ?', o: ['Jupiter', 'Mars', 'Neptune', 'Saturne'], c: 0 },
        { p: 'Quel dieu mésoaméricain était le « serpent à plumes » ?', o: ['Quetzalcóatl', 'Tláloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: "Les Mayas l'appelaient Kukulcán." },
        { p: 'Quel dieu nordique porte un marteau ?', o: ['Thor', 'Odin', 'Loki', 'Freyr'], c: 0 },
        { p: 'À quoi servaient les mythes ?', o: ['À expliquer le monde et transmettre des valeurs', 'À noter des dates exactes', 'À lever des impôts', 'À écrire des lois'], c: 0 },
      ],
    },
  },
}
