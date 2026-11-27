import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Société et culture',
    economia: 'Économie',
    politica: 'Politique et citoyenneté',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Vivre en société',
      teoria: [
        'La sociologie étudie la façon dont les personnes s’organisent en groupes et en sociétés. Dès la naissance, nous apprenons les normes, les valeurs et les coutumes de notre entourage : c’est la socialisation, et ses premiers agents sont la famille, l’école, les amis et les médias.',
        'Chaque personne occupe des positions, ou statuts (fille, élève, travailleuse), et à chacune correspond un rôle, c’est-à-dire un comportement attendu. Les institutions — la famille, l’école, l’État, le marché ou les religions — sont des façons stables d’organiser la vie en commun.',
        'Les sociétés sont stratifiées : les ressources, le pouvoir et le prestige ne sont pas répartis également, ce qui forme des classes ou des couches sociales. La mobilité sociale est la possibilité de changer de position ; les sociologues étudient ce qui la favorise ou la freine, comme l’éducation ou l’origine familiale.',
      ],
      ejemplo: {
        enunciado: 'Un enfant apprend à saluer en serrant la main parce qu’il le voit à la maison et à l’école. De quel processus s’agit-il ?',
        pasos: [{ texto: 'Il apprend une norme de son entourage par l’intermédiaire de la famille et de l’école.' }, { texto: 'C’est la socialisation : c’est ainsi que les coutumes se transmettent de génération en génération.' }],
      },
      preguntas: [
        { p: 'Qu’étudie la sociologie ?', o: ['La façon dont les personnes s’organisent en groupes et en sociétés', 'Les astres', 'Les roches', 'Le corps humain'], c: 0 },
        { p: 'Qu’est-ce que la socialisation ?', o: ['Apprendre les normes et les valeurs de son entourage', 'Utiliser les réseaux sociaux', 'Aller à des fêtes', 'Changer de pays'], c: 0 },
        { p: 'Quel est généralement le premier agent de socialisation ?', o: ['La famille', 'Le gouvernement', 'L’entreprise', 'L’armée'], c: 0 },
        { p: 'Qu’est-ce qu’un rôle social ?', o: ['Le comportement attendu d’une position', 'Uniquement un rôle dans une pièce de théâtre', 'Un type d’impôt', 'Un réseau social'], c: 0 },
        { p: 'Lequel de ces éléments est une institution sociale ?', o: ['L’école', 'Un nuage', 'Une rivière', 'Un volcan'], c: 0 },
        { p: 'Qu’est-ce que la stratification sociale ?', o: ['La répartition inégale des ressources, du pouvoir et du prestige en couches', 'La division du sol en strates', 'L’agencement d’un bâtiment', 'Un type d’élection'], c: 0 },
        { p: 'Qu’est-ce que la mobilité sociale ?', o: ['La possibilité de changer de position sociale', 'Déménager', 'La circulation dans une ville', 'Voyager à l’étranger'], c: 0 },
        { p: 'Quel facteur favorise généralement la mobilité sociale ?', o: ['L’éducation', 'Le climat', 'La taille', 'Le signe astrologique'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Culture et diversité',
      teoria: [
        'En sciences sociales, la culture désigne tout ce qu’un groupe apprend et partage : la langue, les croyances, les coutumes, la cuisine, l’art, les techniques et les valeurs. Elle ne s’hérite pas par les gènes, elle se transmet, et elle évolue avec le temps et au contact d’autres peuples.',
        'L’anthropologie étudie la diversité des cultures humaines. Sa méthode classique est le travail de terrain : vivre pendant des mois avec une communauté et l’observer en y participant. Bronisław Malinowski l’a popularisé au début du XXe siècle aux îles Trobriand.',
        'L’ethnocentrisme consiste à juger les autres cultures selon les critères de la sienne, comme si celle-ci était la « normale ». Le relativisme culturel propose de comprendre chaque pratique dans son contexte. Les identités s’expriment par des symboles et des rituels : drapeaux, fêtes, rites de passage comme un mariage ou une remise de diplôme.',
      ],
      ejemplo: {
        enunciado: 'Un voyageur dit que la cuisine d’un autre pays est « bizarre » parce qu’elle ne ressemble pas à la sienne. Quelle attitude montre-t-il ?',
        pasos: [{ texto: 'Il juge une autre culture en prenant la sienne comme mesure de ce qui est normal.' }, { texto: 'C’est de l’ethnocentrisme ; le relativisme culturel l’inviterait à comprendre cette cuisine dans son contexte.' }],
      },
      preguntas: [
        { p: 'Qu’est-ce que la culture en sciences sociales ?', o: ['Tout ce qu’un groupe apprend et partage', 'Seulement l’art des musées', 'Ce qui s’hérite par les gènes', 'Seulement la musique classique'], c: 0 },
        { p: 'Comment la culture se transmet-elle ?', o: ['Elle s’apprend et se transmet', 'Elle s’hérite par les gènes', 'Elle s’achète', 'Elle ne se transmet pas'], c: 0 },
        { p: 'Qu’étudie l’anthropologie ?', o: ['La diversité des cultures humaines', 'Les minéraux', 'Le climat', 'Les planètes'], c: 0 },
        { p: 'En quoi consiste le travail de terrain ?', o: ['Vivre avec une communauté et l’observer en y participant', 'Cultiver un champ', 'Faire uniquement des sondages par téléphone', 'Lire des livres en bibliothèque'], c: 0 },
        { p: 'Qu’est-ce que l’ethnocentrisme ?', o: ['Juger les autres cultures selon les critères de la sienne', 'Étudier en profondeur d’autres cultures', 'Parler plusieurs langues', 'Vivre au centre-ville'], c: 0 },
        { p: 'Que propose le relativisme culturel ?', o: ['Comprendre chaque pratique dans son contexte', 'Qu’une culture est supérieure', 'Que toutes les cultures sont identiques en tout', 'Interdire les coutumes'], c: 0 },
        { p: 'Un mariage ou une remise de diplôme sont des exemples de…', o: ['Rites de passage', 'Institutions économiques', 'Lois', 'Recensements'], c: 0 },
        { p: 'Qui a popularisé le travail de terrain aux îles Trobriand ?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Platon'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Population, migrations et villes',
      teoria: [
        'La démographie étudie la population à l’aide des chiffres. Le taux de natalité compte les naissances pour 1 000 habitants en un an (‰), et le taux de mortalité, les décès. Leur différence est l’accroissement naturel ; en y ajoutant les migrations, on obtient l’accroissement réel.',
        'L’humanité a dépassé les 8 milliards de personnes en 2022. Beaucoup de pays ont connu la « transition démographique » : d’abord la mortalité baisse grâce à la médecine et à l’hygiène, la population croît vite, puis la natalité baisse à son tour. Aujourd’hui, plusieurs pays vieillissent et ont peu de naissances.',
        'Les migrations déplacent des personnes pour le travail, les études, la famille ou pour fuir des conflits et des catastrophes. Depuis 2007, plus de la moitié de l’humanité vit en ville. La densité de population (habitants par km²) aide à comparer des territoires très différents.',
      ],
      formula: 'natalité (‰) = naissances / population · 1000 · densité = habitants / km²',
      ejemplo: {
        enunciado: 'Une ville de 200 000 habitants compte 3 000 naissances et 1 600 décès en un an. Quel est son accroissement naturel ?',
        pasos: [{ texto: 'Natalité : $3000 / 200 000 · 1000 = 15$ ‰. Mortalité : $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Accroissement naturel : $15 − 8 = 7$ ‰, soit $0,7$ %.' }],
      },
      preguntas: [
        { p: 'Qu’étudie la démographie ?', o: ['La population', 'Les volcans', 'Les lois', 'Les prix'], c: 0 },
        { p: 'Comment exprime-t-on le taux de natalité ?', o: ['En naissances pour 1 000 habitants', 'En naissances par pays', 'En habitants par km²', 'En pourcentage de personnes âgées'], c: 0 },
        { p: 'Qu’est-ce que l’accroissement naturel ?', o: ['La natalité moins la mortalité', 'La natalité plus les migrations', 'Le nombre total d’habitants', 'La superficie d’un pays'], c: 0 },
        { p: 'Quand l’humanité a-t-elle dépassé les 8 milliards de personnes ?', o: ['En 2022', 'En 1900', 'En 1950', 'Pas encore'], c: 0 },
        { p: 'Qu’est-ce qui baisse en premier lors de la transition démographique ?', o: ['La mortalité', 'La natalité', 'Les migrations', 'La superficie'], c: 0 },
        { p: 'Comment calcule-t-on la densité de population ?', o: ['Habitants divisés par les km²', 'Km² divisés par les habitants', 'Naissances divisées par les décès', 'Habitants par famille'], c: 0 },
        { p: 'Depuis quand plus de la moitié de l’humanité vit-elle en ville ?', o: ['Depuis 2007 environ', 'Depuis le Moyen Âge', 'Depuis 1800', 'Cela n’est jamais arrivé'], c: 0 },
        { p: 'Quel est un motif fréquent de migration ?', o: ['Chercher du travail', 'Changer de signe astrologique', 'Apprendre à nager', 'Voir une éclipse'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Offre, demande et choix',
      teoria: [
        'L’économie étudie comment nous utilisons des ressources rares pour satisfaire nos besoins. Comme on ne peut pas tout avoir, choisir, c’est renoncer : le coût d’opportunité est la valeur de la meilleure option à laquelle tu renonces. Une heure de révision coûte l’heure de jeu que tu n’as pas eue.',
        'Sur un marché, la demande est la quantité que les consommateurs veulent acheter à chaque prix : plus c’est cher, moins on achète. L’offre est la quantité que les producteurs veulent vendre : plus c’est cher, plus on en propose. Là où elles se croisent se trouve le prix d’équilibre.',
        'Si le prix est au-dessus de l’équilibre, il y a trop de produit (excès d’offre) ; s’il est en dessous, il en manque (pénurie). Un prix maximum fixé par la loi en dessous de l’équilibre provoque une pénurie. Quand la demande d’un produit augmente, par exemple à cause d’une mode, son prix a tendance à monter.',
      ],
      formula: 'équilibre : Qd = Qs',
      ejemplo: {
        enunciado: 'La demande est Qd = 100 − 2·P et l’offre Qs = 20 + 2·P. Quel est le prix d’équilibre ?',
        pasos: [{ texto: 'On égalise : $100 − 2·P = 20 + 2·P$, donc $80 = 4·P$.' }, { texto: '$P = 20$, et il s’échange $Q = 20 + 2 · 20 = 60$ unités.' }],
      },
      preguntas: [
        { p: 'Qu’est-ce que le coût d’opportunité ?', o: ['La valeur de la meilleure option à laquelle tu renonces', 'Le prix d’un produit en promotion', 'Un impôt', 'Le salaire minimum'], c: 0 },
        { p: 'Si le prix d’un produit augmente, la quantité demandée, en général…', o: ['Baisse', 'Augmente', 'Ne change pas', 'Disparaît complètement'], c: 0 },
        { p: 'Si le prix augmente, la quantité offerte, en général…', o: ['Augmente', 'Baisse', 'Ne change pas', 'Tombe à zéro'], c: 0 },
        { p: 'Qu’est-ce que le prix d’équilibre ?', o: ['Le prix où la quantité demandée égale la quantité offerte', 'Le prix le plus élevé possible', 'Le prix toujours fixé par le gouvernement', 'Le prix de revient'], c: 0 },
        { p: 'Si le prix est en dessous de l’équilibre, il y a…', o: ['Une pénurie', 'Un excès d’offre', 'Un équilibre', 'Forcément de l’inflation'], c: 0 },
        { p: 'Que provoque un prix maximum fixé en dessous de l’équilibre ?', o: ['Une pénurie', 'Un surplus de produit', 'Davantage d’offre', 'Rien'], c: 0 },
        { p: 'Si un produit devient à la mode et que sa demande augmente, son prix a tendance à…', o: ['Monter', 'Baisser', 'Rester toujours le même', 'Tomber à zéro'], c: 0 },
        { p: 'Qu’étudie l’économie ?', o: ['Comment utiliser des ressources rares pour satisfaire des besoins', 'Seulement l’argent des banques', 'Seulement la Bourse', 'Les roches et les minéraux'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'PIB, inflation et emploi',
      teoria: [
        'La macroéconomie s’intéresse à l’économie d’un pays tout entier. Le produit intérieur brut (PIB) est la valeur de tous les biens et services finaux produits en un an ; divisé par la population, il donne le PIB par habitant, utile pour comparer les pays, même s’il ne mesure ni la répartition des richesses ni le bien-être.',
        'L’inflation est la hausse générale des prix : avec la même somme, on achète moins de choses. On la mesure avec l’indice des prix d’un panier de produits. Une inflation faible et stable est jugée saine ; une inflation très forte appauvrit, surtout ceux qui vivent d’un revenu fixe.',
        'Le chômage compte les personnes qui cherchent un emploi sans en trouver. Les gouvernements utilisent la politique budgétaire (impôts et dépenses publiques) et les banques centrales la politique monétaire (taux d’intérêt) : relever les taux renchérit le crédit et freine généralement l’inflation.',
      ],
      formula: 'inflation (%) = (nouveau prix − ancien prix) / ancien prix · 100',
      ejemplo: {
        enunciado: 'Un panier coûtait 500 et, un an plus tard, il coûte 530. Quelle a été l’inflation ?',
        pasos: [{ texto: 'Il a augmenté de $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'Que mesure le PIB ?', o: ['La valeur des biens et services finaux produits en un an', 'Le nombre d’habitants', 'La dette des ménages', 'Le prix du pétrole'], c: 0 },
        { p: 'Qu’est-ce que le PIB par habitant ?', o: ['Le PIB divisé par la population', 'Le PIB d’une ville', 'Le salaire minimum', 'Les impôts par personne'], c: 0 },
        { p: 'Que mesure mal le PIB par habitant ?', o: ['La répartition des richesses', 'La production totale', 'La taille de l’économie', 'La valeur de ce qui est produit'], c: 0 },
        { p: 'Qu’est-ce que l’inflation ?', o: ['La hausse générale des prix', 'La baisse des salaires', 'L’augmentation de la population', 'Un type d’impôt'], c: 0 },
        { p: 'À qui une forte inflation nuit-elle le plus ?', o: ['À ceux qui vivent d’un revenu fixe', 'À personne', 'Seulement aux banques', 'Seulement aux touristes'], c: 0 },
        { p: 'Qu’est-ce que la politique budgétaire ?', o: ['Les impôts et les dépenses publiques', 'Les décisions de la police', 'Le code de la route', 'Le contrôle des frontières'], c: 0 },
        { p: 'Que fait généralement une banque centrale pour freiner l’inflation ?', o: ['Elle relève les taux d’intérêt', 'Elle imprime plus de monnaie', 'Elle baisse tous les impôts', 'Elle ferme les commerces'], c: 0 },
        { p: 'Qui est considéré comme chômeur ?', o: ['Celui qui cherche un emploi sans en trouver', 'Toute personne sans salaire', 'Les étudiants', 'Les retraités'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Commerce et mondialisation',
      teoria: [
        'Les pays commercent parce que personne ne produit bien tout. Adam Smith a défendu la spécialisation et David Ricardo a expliqué l’avantage comparatif : il vaut mieux produire ce pour quoi ton coût d’opportunité est le plus faible et échanger le reste, même si un autre est meilleur en tout.',
        'Les exportations sont ce qu’un pays vend à l’étranger et les importations ce qu’il achète. Les droits de douane sont des taxes sur les importations : ils renchérissent les produits étrangers et protègent les producteurs locaux, mais font monter les prix pour les consommateurs. La balance commerciale compare exportations et importations.',
        'La mondialisation est l’interconnexion croissante des économies du monde. Un téléphone est conçu dans un pays, ses pièces sont fabriquées dans d’autres et il est assemblé dans un autre encore : c’est une chaîne de valeur mondiale. Elle apporte des produits moins chers et de la croissance, mais aussi une dépendance entre pays et des difficultés pour certains secteurs.',
      ],
      ejemplo: {
        enunciado: 'Un pays impose un droit de douane de 20 % sur les voitures importées. Quels effets attends-tu ?',
        pasos: [{ texto: 'Les voitures étrangères deviennent plus chères, ce qui favorise les constructeurs locaux.' }, { texto: 'Les consommateurs paient plus cher et ont moins d’options bon marché.' }],
      },
      preguntas: [
        { p: 'Pourquoi les pays commercent-ils ?', o: ['Parce que personne ne produit bien tout', 'Parce que l’ONU les y oblige', 'Seulement pour le tourisme', 'Ils ne commercent pas'], c: 0 },
        { p: 'Qui a expliqué l’avantage comparatif ?', o: ['David Ricardo', 'Karl Marx', 'Aristote', 'Newton'], c: 0 },
        { p: 'Que sont les exportations ?', o: ['Ce qu’un pays vend à l’étranger', 'Ce qu’un pays achète à l’étranger', 'Les impôts intérieurs', 'Les touristes qui arrivent'], c: 0 },
        { p: 'Qu’est-ce qu’un droit de douane ?', o: ['Une taxe sur les importations', 'Une subvention aux exportations', 'Un type de monnaie', 'Un traité de paix'], c: 0 },
        { p: 'À qui un droit de douane nuit-il généralement ?', o: ['Aux consommateurs, qui paient plus cher', 'Aux producteurs locaux', 'À personne', 'Seulement au gouvernement'], c: 0 },
        { p: 'Qu’est-ce que la balance commerciale ?', o: ['La comparaison entre exportations et importations', 'Une balance de marché', 'Le budget familial', 'Le nombre d’entreprises'], c: 0 },
        { p: 'Qu’est-ce qu’une chaîne de valeur mondiale ?', o: ['La production d’un bien répartie entre plusieurs pays', 'Une chaîne de magasins', 'Un bijou', 'Une banque internationale'], c: 0 },
        { p: 'Qu’a défendu Adam Smith ?', o: ['La spécialisation et l’échange', 'Que chaque pays produise tout seul', 'L’interdiction du commerce', 'La suppression de la monnaie'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'L’État et le gouvernement',
      teoria: [
        'Un État possède un territoire, une population et un gouvernement doté d’un pouvoir souverain : il peut faire des lois, prélever des impôts et rendre la justice. Max Weber l’a défini par le monopole de l’usage légitime de la force sur son territoire.',
        'Il existe différentes formes de gouvernement. Dans une démocratie, le pouvoir vient des citoyens, qui élisent leurs représentants lors d’élections libres et régulières ; dans une autocratie, le pouvoir est concentré entre les mains d’une personne ou d’un groupe sans contrôle réel. Une monarchie peut être absolue ou parlementaire, et une république a un chef d’État élu.',
        'Montesquieu a proposé de séparer les pouvoirs pour qu’ils se contrôlent mutuellement : le législatif fait les lois, l’exécutif les applique et gouverne, et le judiciaire juge si elles sont respectées. La Constitution est la loi suprême qui organise l’État et reconnaît les droits.',
      ],
      ejemplo: {
        enunciado: 'Un tribunal annule une loi parce qu’elle contredit la Constitution. Quel principe est à l’œuvre ?',
        pasos: [{ texto: 'Le pouvoir judiciaire contrôle ce qu’a fait le législatif.' }, { texto: 'C’est la séparation des pouvoirs, avec la Constitution comme loi suprême.' }],
      },
      preguntas: [
        { p: 'Quels éléments possède un État ?', o: ['Un territoire, une population et un gouvernement souverain', 'Seulement un drapeau', 'Seulement une armée', 'Seulement une capitale'], c: 0 },
        { p: 'Comment Weber a-t-il défini l’État ?', o: ['Par le monopole de l’usage légitime de la force', 'Par sa richesse', 'Par sa langue', 'Par sa religion'], c: 0 },
        { p: 'Dans une démocratie, d’où vient le pouvoir ?', o: ['Des citoyens', 'D’une seule famille', 'De l’armée', 'Des banques'], c: 0 },
        { p: 'Qui a proposé la séparation des pouvoirs ?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'Que fait le pouvoir législatif ?', o: ['Il fait les lois', 'Il juge les délits', 'Il dirige l’armée en exclusivité', 'Il perçoit les amendes de circulation'], c: 0 },
        { p: 'Que fait le pouvoir judiciaire ?', o: ['Il juge si les lois sont respectées', 'Il fait les lois', 'Il gouverne au quotidien', 'Il organise toujours les élections'], c: 0 },
        { p: 'Qu’est-ce que la Constitution ?', o: ['La loi suprême qui organise l’État', 'Un règlement scolaire', 'Un contrat de travail', 'L’hymne national'], c: 0 },
        { p: 'Qu’est-ce qui distingue une république ?', o: ['Son chef d’État est élu', 'Elle a toujours un roi', 'Elle n’a pas de lois', 'Elle n’a pas de gouvernement'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Droits de l’homme et citoyenneté',
      teoria: [
        'Les droits de l’homme sont ceux que possède toute personne du simple fait d’être humaine, sans distinction d’origine, de sexe, de religion ou d’opinion. Ils sont universels, inaliénables (on ne peut ni les retirer ni les vendre) et indivisibles. La Déclaration universelle des droits de l’homme a été adoptée par l’ONU en 1948.',
        'On les regroupe souvent en droits civils et politiques (vie, liberté d’expression, vote, procès équitable) et en droits économiques, sociaux et culturels (éducation, santé, travail, logement). Plus récemment, on parle aussi de droits collectifs, comme le droit à un environnement sain.',
        'La citoyenneté est l’appartenance à une communauté politique, avec des droits et des devoirs : voter, payer ses impôts, respecter les lois, participer. Les droits sont protégés par les tribunaux, les défenseurs des droits et les organisations internationales, et ils s’élargissent grâce à la participation de la société.',
      ],
      ejemplo: {
        enunciado: 'Une personne est arrêtée et condamnée sans procès ni avocat. Quel droit est bafoué ?',
        pasos: [{ texto: 'Toute personne accusée a le droit de se défendre devant un tribunal indépendant.' }, { texto: 'C’est le droit à un procès équitable qui est bafoué, un droit civil reconnu par la Déclaration universelle.' }],
      },
      preguntas: [
        { p: 'Qui a des droits de l’homme ?', o: ['Toute personne, du simple fait d’être humaine', 'Seulement les citoyens d’un pays', 'Seulement les adultes', 'Seulement ceux qui paient des impôts'], c: 0 },
        { p: 'Quand la Déclaration universelle des droits de l’homme a-t-elle été adoptée ?', o: ['En 1948', 'En 1789', 'En 1918', 'En 2000'], c: 0 },
        { p: 'Que signifie le fait que les droits sont inaliénables ?', o: ['Qu’on ne peut ni les retirer ni les vendre', 'Qu’ils sont réservés aux étrangers', 'Qu’ils changent chaque année', 'Qu’ils s’achètent'], c: 0 },
        { p: 'Lequel est un droit civil et politique ?', o: ['La liberté d’expression', 'Le logement', 'La santé', 'Les congés payés'], c: 0 },
        { p: 'Lequel est un droit économique, social ou culturel ?', o: ['L’éducation', 'Le vote', 'Le procès équitable', 'La liberté de réunion'], c: 0 },
        { p: 'Qu’est-ce que la citoyenneté ?', o: ['Appartenir à une communauté politique avec des droits et des devoirs', 'Habiter en ville', 'Avoir un passeport pour voyager', 'Payer les transports en commun'], c: 0 },
        { p: 'Lequel est un devoir du citoyen ?', o: ['Respecter les lois', 'Avoir une voiture', 'Voyager à l’étranger', 'Utiliser les réseaux sociaux'], c: 0 },
        { p: 'Qui protège les droits lorsqu’ils sont bafoués ?', o: ['Les tribunaux, les défenseurs des droits et les organisations internationales', 'Personne', 'Seulement les médias', 'Les entreprises'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Relations internationales',
      teoria: [
        'Les relations internationales étudient la façon dont interagissent les États et d’autres acteurs : organisations internationales, entreprises et organisations de la société civile. Les traités de Westphalie de 1648 sont souvent considérés comme l’origine du système d’États souverains qui se reconnaissent comme égaux.',
        'La diplomatie règle les différends par la négociation, au moyen d’ambassades et de traités. Après la Seconde Guerre mondiale, l’Organisation des Nations unies (ONU) a été fondée en 1945 pour maintenir la paix et favoriser la coopération ; son Conseil de sécurité compte cinq membres permanents dotés d’un droit de veto.',
        'Il existe aussi des organisations régionales et thématiques : l’Union européenne, l’Union africaine, l’Organisation mondiale du commerce ou l’Organisation mondiale de la santé. Les grands défis — le climat, les pandémies, les migrations — ne s’arrêtent pas aux frontières et exigent une coopération, comme l’Accord de Paris sur le climat.',
      ],
      ejemplo: {
        enunciado: 'Deux pays se disputent une frontière et acceptent qu’un tribunal international tranche. Quelle voie choisissent-ils ?',
        pasos: [{ texto: 'Ils renoncent à la force et cherchent une solution conforme au droit international.' }, { texto: 'C’est une voie pacifique, comme celle qu’offre la Cour internationale de justice de l’ONU.' }],
      },
      preguntas: [
        { p: 'Quel traité est considéré comme l’origine du système d’États souverains ?', o: ['Les traités de Westphalie', 'L’Accord de Paris', 'La Magna Carta', 'Le traité de Maastricht'], c: 0 },
        { p: 'Quand l’ONU a-t-elle été fondée ?', o: ['En 1945', 'En 1918', 'En 1648', 'En 1989'], c: 0 },
        { p: 'Pourquoi l’ONU a-t-elle été fondée ?', o: ['Pour maintenir la paix et favoriser la coopération', 'Pour gouverner tous les pays', 'Pour organiser les Jeux olympiques', 'Pour émettre une monnaie mondiale'], c: 0 },
        { p: 'Combien de membres permanents compte le Conseil de sécurité ?', o: ['Cinq', 'Dix', 'Un', 'Tous les pays'], c: 0 },
        { p: 'Qu’est-ce que la diplomatie ?', o: ['Régler les différends par la négociation', 'Déclarer la guerre', 'Fermer les frontières', 'Augmenter les droits de douane'], c: 0 },
        { p: 'Quelle organisation s’occupe du commerce mondial ?', o: ['L’Organisation mondiale du commerce', 'L’Organisation mondiale de la santé', 'L’UNESCO', 'La FIFA'], c: 0 },
        { p: 'Pourquoi les défis mondiaux exigent-ils une coopération ?', o: ['Parce qu’ils ne s’arrêtent pas à une seule frontière', 'Parce que c’est à la mode', 'Parce qu’ils sont petits', 'Ils ne l’exigent pas'], c: 0 },
        { p: 'De quoi traite l’Accord de Paris ?', o: ['Du changement climatique', 'Du commerce du vin', 'De la Révolution française', 'Du football'], c: 0 },
      ],
      fechas: [
        { t: 'Traités de Westphalie', a: 1648 },
        { t: 'Constitution des États-Unis', a: 1787 },
        { t: 'Déclaration des droits de l’homme et du citoyen', a: 1789 },
        { t: 'Fondation de l’ONU', a: 1945 },
        { t: 'Déclaration universelle des droits de l’homme', a: 1948 },
        { t: 'Traité de Maastricht (Union européenne)', a: 1992 },
        { t: 'Création de l’Organisation mondiale du commerce', a: 1995 },
        { t: 'Accord de Paris sur le climat', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Comment nous nous organisons en société, ce qu’est la culture et comment évoluent la population, les migrations et les villes.',
      errores: [
        'Croire que la culture s’hérite par les gènes : elle s’apprend.',
        'Juger d’autres coutumes « bizarres » sans comprendre leur contexte.',
        'Confondre l’accroissement naturel (naissances moins décès) avec l’accroissement total, qui ajoute les migrations.',
      ],
      consejo: 'Pense à trois rôles que tu as aujourd’hui et à ce qu’on attend de toi dans chacun.',
    },
    economia: {
      intro: 'Comment nous faisons des choix avec des ressources rares, comment se forment les prix et ce que mesurent le PIB, l’inflation et le commerce entre pays.',
      errores: [
        'Oublier le coût d’opportunité : choisir quelque chose, c’est toujours renoncer à autre chose.',
        'Confondre la hausse d’UN prix avec l’inflation, qui est une hausse générale.',
        'Prendre le PIB par habitant pour une mesure du bien-être de tous : il ne dit rien de la répartition.',
      ],
      consejo: 'Pour trouver l’équilibre, égalise la demande et l’offre, puis isole P.',
    },
    politica: {
      intro: 'Ce qu’est l’État, comment le pouvoir est réparti, quels droits nous avons et comment les pays interagissent.',
      errores: [
        'Confondre l’État et le gouvernement : le gouvernement change, l’État demeure.',
        'Penser que les droits de l’homme ne concernent que les citoyens d’un pays : ils appartiennent à toute personne.',
        'Croire que l’ONU est un gouvernement mondial : elle coordonne des États souverains.',
      ],
      consejo: 'Cherche la Constitution de ton pays et repère comment elle répartit les trois pouvoirs.',
    },
  },
}
