import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Les mots et la phrase',
    literatura: 'Littérature',
    comunicacion: 'Communication et argumentation',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Les classes de mots',
      teoria: [
        'Les mots se répartissent en classes selon leur rôle dans la phrase. Le nom désigne des êtres, des choses ou des idées (chien, ville, joie) ; le verbe exprime une action, un état ou un processus (courir, être, grandir) ; l\'adjectif indique comment est un nom (grand, rouge, aimable).',
        'L\'adverbe modifie un verbe, un adjectif ou un autre adverbe et indique souvent la manière, le temps, le lieu ou la quantité (vite, hier, ici, très). Le pronom remplace un nom pour éviter de le répéter (elle, nous, ceci).',
        'Les prépositions (dans, avec, de) et les conjonctions (et, mais, parce que) relient des mots et des propositions. Un même mot peut changer de classe selon l\'emploi : dans « le rire », un verbe fonctionne comme un nom.',
      ],
      ejemplo: {
        enunciado: 'Dans « La fillette curieuse lit rapidement un livre », quelle est la classe de chaque mot ?',
        pasos: [
          { texto: '« fillette » et « livre » sont des noms ; « curieuse » est un adjectif qui dit comment est la fillette.' },
          { texto: '« lit » est le verbe et « rapidement » un adverbe de manière ; « la » et « un » sont des articles (déterminants).' },
        ],
      },
      preguntas: [
        { p: 'Quelle classe de mots désigne des êtres, des choses ou des idées ?', o: ['Le nom', 'Le verbe', 'L\'adverbe', 'La préposition'], c: 0 },
        { p: 'Qu\'exprime le verbe ?', o: ['Des actions, des états ou des processus', 'Comment est un objet', 'Un lieu précis', 'Le lien entre deux propositions'], c: 0 },
        { p: 'Dans « une maison immense », qu\'est-ce que « immense » ?', o: ['Un adjectif', 'Un verbe', 'Un pronom', 'Une conjonction'], c: 0 },
        { p: 'À quoi sert un pronom ?', o: ['À remplacer un nom', 'À décrire une action', 'À relier deux propositions', 'À indiquer une quantité exacte'], c: 0 },
        { p: 'Dans « elle court très vite », qu\'est-ce que « très » ?', o: ['Un adverbe', 'Un nom', 'Un adjectif', 'Un verbe'], c: 0, x: '« très » modifie un autre adverbe (« vite ») : seul un adverbe peut le faire.' },
        { p: 'À quoi servent les conjonctions comme « et », « mais » ou « parce que » ?', o: ['À relier des mots ou des propositions', 'À nommer des objets', 'À exprimer des actions', 'À indiquer un lieu'], c: 0 },
        { p: 'Lequel de ces mots est un nom abstrait ?', o: ['Joie', 'Table', 'Courir', 'Bleu'], c: 0, x: 'Il désigne une idée ou un sentiment, quelque chose qu\'on ne peut pas toucher.' },
        { p: 'Un mot peut-il changer de classe selon son emploi ?', o: ['Oui, par exemple un verbe employé comme nom', 'Non, jamais', 'Seulement en poésie', 'Seulement les nombres'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'La phrase : sujet et prédicat',
      teoria: [
        'La phrase est la plus petite unité qui a un sens complet. Le plus souvent, elle a deux parties : le sujet, ce dont on parle, et le prédicat, ce qu\'on en dit. Le cœur du prédicat est le verbe, qui s\'accorde avec le sujet en nombre et en personne.',
        'Le prédicat se complète par des compléments : le complément d\'objet direct (COD) reçoit l\'action (« j\'ai acheté du pain »), le complément d\'objet indirect (COI) indique à qui ou pour qui (« j\'ai donné un livre à Ana ») et les compléments circonstanciels disent quand, où, comment ou pourquoi (« hier », « à la maison »).',
        'La phrase simple a un seul verbe conjugué ; la phrase complexe en a deux ou plus, reliés par des conjonctions ou par la ponctuation. Certaines langues, comme l\'espagnol ou l\'italien, peuvent omettre le sujet, car la terminaison du verbe l\'indique. En français, le sujet est presque toujours exprimé ; l\'exception principale est l\'impératif, où il est sous-entendu : « Ferme la porte ! » (tu).',
      ],
      ejemplo: {
        enunciado: 'Analyse : « Mon frère a envoyé une lettre à sa grand-mère lundi. »',
        pasos: [
          { texto: 'Sujet : « Mon frère ». Prédicat : tout le reste, avec le verbe « a envoyé » comme noyau.' },
          { texto: 'COD : « une lettre » ; COI (on dit aussi complément d\'objet second) : « à sa grand-mère » ; complément circonstanciel de temps : « lundi ».' },
        ],
      },
      preguntas: [
        { p: 'Qu\'est-ce que le sujet d\'une phrase ?', o: ['Ce dont on dit quelque chose', 'Ce qu\'on dit du sujet', 'Le lieu de l\'action', 'Le temps du verbe'], c: 0 },
        { p: 'Quel est le noyau du prédicat ?', o: ['Le verbe', 'Le nom', 'L\'adjectif', 'L\'article'], c: 0 },
        { p: 'Dans « J\'ai acheté du pain », quelle est la fonction de « du pain » ?', o: ['Complément d\'objet direct', 'Sujet', 'Complément d\'objet indirect', 'Complément circonstanciel de lieu'], c: 0 },
        { p: 'Qu\'indiquent les compléments circonstanciels ?', o: ['Quand, où, comment ou pourquoi', 'Qui fait l\'action', 'Quel objet reçoit l\'action', 'Le genre du mot'], c: 0 },
        { p: 'Dans « J\'ai offert un cadeau à Luis », qu\'est-ce que « à Luis » ?', o: ['Complément d\'objet indirect', 'Complément d\'objet direct', 'Sujet', 'Attribut du sujet'], c: 0 },
        { p: 'Combien de verbes conjugués a une phrase simple ?', o: ['Un', 'Aucun', 'Deux', 'Trois ou plus'], c: 0 },
        { p: 'Dans « Ferme la porte ! », où est le sujet ?', o: ['Il est sous-entendu : « tu »', 'C\'est « porte »', 'Ce n\'est pas une phrase', 'C\'est « ferme »'], c: 0 },
        { p: 'Le sujet et le verbe s\'accordent en…', o: ['Nombre et personne', 'Couleur et taille', 'Temps et lieu', 'Longueur'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'Le sens des mots',
      teoria: [
        'La sémantique étudie le sens. Les synonymes veulent dire la même chose ou presque (commencer, débuter) ; les antonymes, le contraire (froid, chaud). Un mot polysémique a plusieurs sens liés (la « feuille » d\'un arbre et la « feuille » de papier), tandis que des homonymes se prononcent pareil sans avoir de lien (« verre », « vert », « ver »).',
        'La dénotation est le sens objectif d\'un mot ; la connotation, ce qu\'il suggère ou évoque. « Maison » et « foyer » dénotent presque la même chose, mais « foyer » connote la chaleur et la famille.',
        'La pragmatique étudie le sens en contexte. « Tu as l\'heure ? » ne demande pas si tu possèdes une montre : on te demande l\'heure. L\'ironie dit le contraire de ce qu\'on pense, et on ne la comprend que grâce au contexte et au ton.',
      ],
      ejemplo: {
        enunciado: 'Quelqu\'un arrive trempé et dit : « Quelle belle journée ! » Qu\'est-ce que ça veut dire ?',
        pasos: [
          { texto: 'Au sens littéral, il fait l\'éloge de la journée, mais le contexte (il est trempé) le contredit.' },
          { texto: 'C\'est de l\'ironie : il veut dire que la journée est mauvaise. C\'est la pragmatique qui l\'explique, pas le dictionnaire.' },
        ],
      },
      preguntas: [
        { p: 'Que sont les synonymes ?', o: ['Des mots de sens identique ou proche', 'Des mots de sens opposé', 'Des mots qui se prononcent pareil', 'Des mots d\'une autre langue'], c: 0 },
        { p: 'Quel est un antonyme d\'« ouvrir » ?', o: ['Fermer', 'Déboucher', 'Commencer', 'Casser'], c: 0 },
        { p: 'Un mot qui a plusieurs sens liés est…', o: ['Polysémique', 'Synonyme', 'Antonyme', 'Étranger'], c: 0 },
        { p: 'Qu\'est-ce que la connotation ?', o: ['Ce qu\'un mot suggère ou évoque', 'Son sens de dictionnaire', 'Son nombre de lettres', 'Son origine historique'], c: 0 },
        { p: 'Qu\'étudie la pragmatique ?', o: ['Le sens en contexte', 'Les sons de la langue', 'L\'ordre des mots', 'L\'orthographe'], c: 0 },
        { p: 'Face à « Tu peux me passer le sel ? », qu\'attend-on de toi ?', o: ['Que tu passes le sel, pas que tu répondes « oui, je peux »', 'Que tu expliques ce qu\'est le sel', 'Que tu dises si tu aimes le sel', 'Rien'], c: 0, x: 'C\'est une demande qui a la forme d\'une question : c\'est le contexte qui lui donne son sens.' },
        { p: 'Dire le contraire de ce qu\'on pense, pour qu\'on le comprenne, c\'est…', o: ['L\'ironie', 'La synonymie', 'La définition', 'La traduction'], c: 0 },
        { p: '« Maison » et « foyer » se distinguent surtout par…', o: ['La connotation', 'La dénotation', 'La classe grammaticale', 'Le nombre'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Les genres littéraires',
      teoria: [
        'Traditionnellement, la littérature se divise en trois grands genres. Le genre narratif raconte une histoire par la voix d\'un narrateur (roman, nouvelle, épopée) ; la poésie lyrique exprime des sentiments et des émotions, presque toujours en vers (poème, ode, sonnet) ; le théâtre présente l\'histoire à travers le dialogue des personnages pour être joué sur scène.',
        'On y ajoute souvent aujourd\'hui l\'essai : un texte en prose où l\'auteur réfléchit à un sujet avec un style personnel. Le vers s\'organise en lignes rythmées, parfois rimées ; la prose occupe toute la ligne.',
        'Tout récit a un narrateur, qui n\'est pas l\'auteur. Il peut raconter à la première personne, comme héros ou comme témoin, ou à la troisième personne ; le narrateur omniscient sait tout, même ce que pensent les personnages. L\'ordre des faits peut être bousculé par des retours en arrière (analepses) ou des anticipations.',
      ],
      ejemplo: {
        enunciado: 'Un texte commence ainsi : « Ce matin-là, je ne savais pas que ma vie allait changer. » Quel genre, et quel narrateur ?',
        pasos: [
          { texto: 'Il raconte une histoire : c\'est un récit, donc le genre narratif.' },
          { texto: 'Il dit « je » et celui qui raconte vit les faits : narrateur à la première personne, personnage principal.' },
        ],
      },
      preguntas: [
        { p: 'Quel genre exprime surtout des sentiments, souvent en vers ?', o: ['La poésie lyrique', 'Le genre narratif', 'Le théâtre', 'Le journalisme'], c: 0 },
        { p: 'Quel genre est fait pour être joué ?', o: ['Le théâtre', 'La poésie lyrique', 'L\'essai', 'Le roman'], c: 0 },
        { p: 'Le roman et la nouvelle appartiennent…', o: ['Au genre narratif', 'À la poésie lyrique', 'Au théâtre', 'À l\'art oratoire'], c: 0 },
        { p: 'Qu\'est-ce qu\'un essai ?', o: ['Un texte en prose qui réfléchit à un sujet', 'Un poème de quatorze vers', 'Une courte pièce de théâtre', 'Un article d\'actualité'], c: 0 },
        { p: 'Le narrateur est-il la même personne que l\'auteur ?', o: ['Non, c\'est une voix créée par l\'auteur', 'Oui, toujours', 'Seulement dans les romans', 'Seulement à la première personne'], c: 0 },
        { p: 'Que sait le narrateur omniscient ?', o: ['Tout, même ce que pensent les personnages', 'Seulement ce qu\'il voit', 'Rien de la fin', 'Seulement sa propre vie'], c: 0 },
        { p: 'Qu\'est-ce qu\'une analepse ?', o: ['Un retour en arrière dans le temps du récit', 'Une rime', 'Un type de théâtre', 'La fin d\'une nouvelle'], c: 0 },
        { p: 'Qu\'est-ce qui distingue le vers de la prose ?', o: ['Il s\'organise en lignes rythmées', 'Il est toujours plus long', 'Il n\'a pas de mots', 'Il ne sert que dans la presse'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Les figures de style',
      teoria: [
        'Les figures de style (ou de rhétorique) utilisent la langue de façon particulière pour l\'embellir ou la rendre plus expressive. La comparaison rapproche deux choses avec un outil de comparaison (« tes yeux sont comme la mer ») ; la métaphore les assimile sans outil (« tes yeux sont la mer »).',
        'La personnification prête des qualités humaines à des choses ou à des animaux (« le vent murmurait ») ; l\'hyperbole exagère (« je te l\'ai dit mille fois ») ; l\'anaphore répète des mots au début de plusieurs vers ou phrases pour créer un rythme et insister.',
        'L\'allitération répète des sons ; l\'antithèse oppose des idées contraires (« L\'amour est si court, l\'oubli si long »). Elles ne sont pas réservées à la poésie : on les trouve dans la publicité, les discours et la conversation de tous les jours.',
      ],
      ejemplo: {
        enunciado: 'Quelle figure y a-t-il dans « La ville dormait sous la pluie » ?',
        pasos: [
          { texto: 'Dormir, c\'est ce que font les êtres vivants, pas les villes.' },
          { texto: 'On prête une action humaine à une chose : c\'est une personnification.' },
        ],
      },
      preguntas: [
        { p: '« Tes dents sont des perles » est…', o: ['Une métaphore', 'Une comparaison', 'Une hyperbole', 'Une anaphore'], c: 0 },
        { p: '« Rapide comme l\'éclair » est…', o: ['Une comparaison', 'Une métaphore', 'Une personnification', 'Une antithèse'], c: 0, x: 'Il y a l\'outil « comme » : on compare sans assimiler.' },
        { p: '« Le soleil nous souriait » est…', o: ['Une personnification', 'Une hyperbole', 'Une allitération', 'Une comparaison'], c: 0 },
        { p: '« Je meurs de faim » est…', o: ['Une hyperbole', 'Une métaphore', 'Une anaphore', 'Une antithèse'], c: 0 },
        { p: 'Répéter des mots au début de plusieurs vers, c\'est…', o: ['L\'anaphore', 'L\'hyperbole', 'La comparaison', 'L\'ironie'], c: 0 },
        { p: 'Qu\'est-ce que l\'antithèse ?', o: ['Opposer des idées contraires', 'Exagérer', 'Répéter des sons', 'Comparer avec « comme »'], c: 0 },
        { p: 'La répétition de sons pour créer un effet s\'appelle…', o: ['L\'allitération', 'La métaphore', 'La personnification', 'L\'analepse'], c: 0 },
        { p: 'Où trouve-t-on les figures de style ?', o: ['Dans la poésie, la publicité et la langue de tous les jours', 'Seulement dans la poésie ancienne', 'Seulement dans les dictionnaires', 'Seulement au théâtre'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Les grandes œuvres de la littérature',
      teoria: [
        'Le plus ancien texte littéraire qui nous soit parvenu est l\'Épopée de Gilgamesh, venue de Mésopotamie. Dans la Grèce antique, l\'Iliade et l\'Odyssée, attribuées à Homère, ont fixé les modèles de l\'épopée. Au Japon, vers l\'an 1000, Murasaki Shikibu a écrit le Dit du Genji, souvent considéré comme le premier roman.',
        'Au Moyen Âge, Dante a composé la Divine Comédie, un voyage à travers l\'Enfer, le Purgatoire et le Paradis. Au début du XVIIe siècle, Cervantès a publié Don Quichotte, fondement du roman moderne, et Shakespeare a écrit des tragédies comme Hamlet.',
        'Le XIXe siècle a vu naître le grand roman réaliste (Jane Austen, Tolstoï, Dostoïevski), et le XXe l\'a renouvelé avec de nouvelles techniques : le monologue intérieur ou le réalisme magique de Cent ans de solitude, de Gabriel García Márquez. Lire des traductions ouvre les littératures du monde entier.',
      ],
      ejemplo: {
        enunciado: 'Pourquoi dit-on que Don Quichotte inaugure le roman moderne ?',
        pasos: [
          { texto: 'Il mêle la parodie des romans de chevalerie à des personnages complexes qui évoluent au fil de l\'œuvre.' },
          { texto: 'Il joue avec l\'acte même de raconter et avec plusieurs points de vue, ce que reprendront les romans suivants.' },
        ],
      },
      preguntas: [
        { p: 'Quelle est la plus ancienne œuvre littéraire qui nous soit parvenue ?', o: ['L\'Épopée de Gilgamesh', 'L\'Iliade', 'Don Quichotte', 'Hamlet'], c: 0 },
        { p: 'À qui attribue-t-on l\'Iliade et l\'Odyssée ?', o: ['À Homère', 'À Dante', 'À Cervantès', 'À Tolstoï'], c: 0 },
        { p: 'Qui a écrit le Dit du Genji ?', o: ['Murasaki Shikibu', 'Confucius', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'De quoi parle la Divine Comédie ?', o: ['D\'un voyage à travers l\'Enfer, le Purgatoire et le Paradis', 'Des aventures d\'un chevalier fou', 'De la guerre de Troie', 'D\'un prince qui venge son père'], c: 0 },
        { p: 'Qui a écrit Don Quichotte ?', o: ['Miguel de Cervantès', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet est une tragédie de…', o: ['William Shakespeare', 'Homère', 'Murasaki Shikibu', 'Fiodor Dostoïevski'], c: 0 },
        { p: 'À quel courant associe-t-on Cent ans de solitude ?', o: ['Au réalisme magique', 'Au romantisme', 'À l\'épopée grecque', 'Au théâtre de l\'absurde'], c: 0 },
        { p: 'Quel type de roman a dominé le XIXe siècle ?', o: ['Le roman réaliste', 'Le roman de chevalerie', 'L\'épopée', 'Le roman graphique'], c: 0 },
      ],
      fechas: [
        { t: 'Version babylonienne de l\'Épopée de Gilgamesh', a: -1800 },
        { t: 'L\'Iliade', a: -750 },
        { t: 'Le Dit du Genji', a: 1008 },
        { t: 'La Divine Comédie', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Don Quichotte (première partie)', a: 1605 },
        { t: 'Orgueil et Préjugés', a: 1813 },
        { t: 'Guerre et Paix', a: 1869 },
        { t: 'Cent ans de solitude', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Types de textes et registres',
      teoria: [
        'Selon leur intention, les textes peuvent être narratifs (ils racontent des faits), descriptifs (ils disent comment est quelque chose), explicatifs (ils informent ou expliquent, comme un manuel), argumentatifs (ils défendent une opinion) ou injonctifs (ils donnent des étapes, comme une recette).',
        'Un bon texte a de la cohérence, parce que toutes ses parties tournent autour d\'un sujet avec logique, et de la cohésion, parce que ses phrases sont bien reliées par des connecteurs (« de plus », « cependant », « donc ») et par des pronoms qui évitent les répétitions.',
        'Le registre de langue, c\'est le degré de formalité : on n\'écrit pas à un ami comme on rédige une lettre de candidature. S\'adapter au destinataire, au but et à la situation compte autant que l\'orthographe.',
      ],
      ejemplo: {
        enunciado: 'Un texte dit : « D\'abord, préchauffe le four ; ensuite, mélange la farine avec les œufs. » De quel type est-il ?',
        pasos: [
          { texto: 'Il donne des étapes dans l\'ordre pour faire quelque chose.' },
          { texto: 'C\'est un texte injonctif ; « d\'abord » et « ensuite » sont des connecteurs chronologiques qui lui donnent sa cohésion.' },
        ],
      },
      preguntas: [
        { p: 'Un mode d\'emploi est un texte…', o: ['Injonctif', 'Narratif', 'Lyrique', 'Argumentatif'], c: 0 },
        { p: 'Que fait un texte argumentatif ?', o: ['Il défend une opinion avec des raisons', 'Il raconte un conte', 'Il décrit un paysage', 'Il donne les étapes d\'une recette'], c: 0 },
        { p: 'Un article d\'encyclopédie qui explique la photosynthèse est…', o: ['Explicatif', 'Narratif', 'Injonctif', 'Théâtral'], c: 0 },
        { p: 'Qu\'est-ce que la cohésion d\'un texte ?', o: ['Le fait que ses phrases soient bien reliées', 'Le fait qu\'il soit très long', 'Le fait qu\'il ait un titre', 'Le fait qu\'il emploie des mots difficiles'], c: 0 },
        { p: 'Qu\'est-ce que la cohérence ?', o: ['Le fait que tout tourne autour d\'un sujet avec logique', 'Le fait qu\'il rime', 'Le fait qu\'il n\'ait pas de connecteurs', 'Le fait qu\'il n\'emploie que des phrases courtes'], c: 0 },
        { p: 'Lequel de ces mots est un connecteur d\'opposition ?', o: ['Cependant', 'De plus', 'D\'abord', 'Par exemple'], c: 0 },
        { p: 'Qu\'est-ce que le registre de langue ?', o: ['Le degré de formalité du langage', 'Une liste de mots', 'La taille des lettres', 'La langue du texte'], c: 0 },
        { p: 'Quel registre convient à une lettre de candidature ?', o: ['Soutenu', 'Familier, avec des blagues', 'Avec des abréviations de SMS', 'Peu importe'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Argumenter et repérer les sophismes',
      teoria: [
        'Argumenter, c\'est défendre une idée, la thèse, avec des raisons ou des arguments : des faits, des exemples, l\'avis d\'experts ou des liens de cause à effet. Un bon texte argumentatif présente la thèse, l\'étaye, répond aux objections et se termine par une conclusion.',
        'Un sophisme est un raisonnement qui semble valable mais ne l\'est pas. L\'attaque personnelle (ad hominem) critique la personne au lieu de son argument ; l\'homme de paille déforme la position de l\'autre pour la réfuter facilement ; le faux dilemme ne présente que deux options alors qu\'il y en a d\'autres.',
        'Autres sophismes fréquents : l\'appel à la majorité (« tout le monde le fait »), l\'appel à une autorité qui n\'est pas experte du sujet, ou la pente glissante, qui suppose sans preuve une chaîne de conséquences catastrophiques. Savoir les reconnaître aide à débattre et à ne pas se laisser manipuler.',
      ],
      ejemplo: {
        enunciado: '« N\'écoute pas sa proposition sur les transports : elle ne sait même pas s\'habiller. » De quel sophisme s\'agit-il ?',
        pasos: [
          { texto: 'On ne discute pas la proposition, mais une caractéristique de la personne qui la fait.' },
          { texto: 'C\'est une attaque personnelle (ad hominem) : la façon de s\'habiller ne dit rien de la qualité de la proposition.' },
        ],
      },
      preguntas: [
        { p: 'Qu\'est-ce que la thèse d\'un texte argumentatif ?', o: ['L\'idée qu\'on défend', 'Le titre', 'Toujours la première phrase', 'Un chiffre'], c: 0 },
        { p: 'Qu\'est-ce qu\'un sophisme ?', o: ['Un raisonnement qui semble valable mais ne l\'est pas', 'Une donnée fausse', 'Une figure de style', 'Une question rhétorique'], c: 0 },
        { p: 'Critiquer la personne au lieu de son argument, c\'est…', o: ['L\'argument ad hominem', 'L\'homme de paille', 'Le faux dilemme', 'La pente glissante'], c: 0 },
        { p: '« Tu es avec moi ou contre moi » est…', o: ['Un faux dilemme', 'Un argument ad hominem', 'Un appel à l\'autorité', 'Un argument valable'], c: 0 },
        { p: 'Déformer la position de l\'autre pour la réfuter facilement, c\'est…', o: ['L\'homme de paille', 'La pente glissante', 'L\'ironie', 'L\'anaphore'], c: 0 },
        { p: '« Si on autorise ça, bientôt ce sera le chaos », sans preuve, c\'est…', o: ['La pente glissante', 'L\'argument ad hominem', 'L\'homme de paille', 'Une comparaison'], c: 0 },
        { p: '« Ça doit être vrai, puisque beaucoup de gens le croient » fait appel…', o: ['À la majorité', 'À la logique', 'Aux données', 'À l\'expérience personnelle'], c: 0 },
        { p: 'Que fait un bon argumentateur face aux objections ?', o: ['Il y répond', 'Il les ignore', 'Il attaque ceux qui les formulent', 'Il change de sujet'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'L\'article de presse et le journalisme',
      teoria: [
        'Un article d\'information rend compte d\'un fait actuel et important. Il répond à six questions de base : quoi, qui, quand, où, comment et pourquoi. Il comporte un titre, un chapeau (le premier paragraphe, avec l\'essentiel) et un corps avec les détails.',
        'Il suit la structure de la pyramide inversée : le plus important d\'abord, les détails ensuite, pour que le lecteur sache l\'essentiel même s\'il s\'arrête en route. Il faut distinguer l\'information (des faits vérifiables) de l\'opinion (éditoriaux, chroniques).',
        'Le bon journalisme recoupe les sources et vérifie les faits. Face à une information douteuse, regarde qui la publie, sa date, si d\'autres médias la confirment et si le titre correspond au contenu : les titres sensationnalistes cherchent les clics plus qu\'à informer.',
      ],
      ejemplo: {
        enunciado: 'Tu reçois un message alarmant, sans source, qui te demande de « partager tout de suite ! ». Que fais-tu ?',
        pasos: [
          { texto: 'Méfie-toi de l\'urgence et de l\'absence de source : ce sont des signes typiques de désinformation.' },
          { texto: 'Cherche l\'information dans des médias fiables ou sur des sites de vérification avant de la partager.' },
        ],
      },
      preguntas: [
        { p: 'À quelles questions répond un article d\'information ?', o: ['Quoi, qui, quand, où, comment et pourquoi', 'Seulement quoi et quand', 'Seulement l\'avis de l\'auteur', 'À aucune en particulier'], c: 0 },
        { p: 'Qu\'est-ce que la pyramide inversée ?', o: ['Placer le plus important au début', 'Mettre la conclusion au début et le titre à la fin', 'Écrire en vers', 'Classer par ordre alphabétique'], c: 0 },
        { p: 'Qu\'est-ce que le chapeau ?', o: ['Le premier paragraphe, avec l\'essentiel', 'La photo de une', 'Le nom du journal', 'La dernière ligne'], c: 0 },
        { p: 'Une chronique signée qui donne le point de vue de l\'auteur est…', o: ['Un texte d\'opinion', 'Un article d\'information', 'Une publicité', 'Une interview'], c: 0 },
        { p: 'Que fait un bon journaliste avec les faits ?', o: ['Il les vérifie et recoupe les sources', 'Il les invente s\'il en manque', 'Il recopie le premier qu\'il voit', 'Il les exagère'], c: 0 },
        { p: 'Quel est un signe possible de désinformation ?', o: ['L\'urgence à partager et aucune source', 'Plusieurs sources qui concordent', 'Une date et un auteur clairs', 'Un ton calme'], c: 0 },
        { p: 'Que cherchent les titres sensationnalistes ?', o: ['Les clics plus qu\'à informer', 'À informer avec précision', 'À bien résumer le texte', 'À citer leurs sources'], c: 0 },
        { p: 'Pourquoi la pyramide inversée aide-t-elle le lecteur ?', o: ['Il sait l\'essentiel même s\'il s\'arrête de lire', 'Elle l\'oblige à lire jusqu\'au bout', 'Elle lui cache le sujet', 'Elle lui garde la fin pour la dernière ligne'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'Les pièces avec lesquelles on construit n\'importe quel message : les classes de mots, la construction de la phrase et la façon dont le sens change selon le contexte.',
      errores: [
        'Confondre l\'adjectif (il dit comment est un nom) et l\'adverbe (il modifie un verbe ou un adjectif).',
        'Chercher toujours le sujet au début : il peut être placé après le verbe (« Arrive alors le train ») ou sous-entendu à l\'impératif.',
        'Ne lire que le sens littéral : le contexte et le ton peuvent changer ce qu\'on veut dire.',
      ],
      consejo: 'Pour trouver le sujet, pose la question « qui est-ce qui ? » ou « qu\'est-ce qui ? » devant le verbe.',
    },
    literatura: {
      intro: 'Les genres, les figures avec lesquelles s\'écrit la littérature et quelques œuvres à connaître, de Gilgamesh au XXe siècle.',
      errores: [
        'Penser que le narrateur est l\'auteur : c\'est une voix que l\'auteur invente.',
        'Confondre la métaphore et la comparaison : la comparaison utilise un outil comme « comme ».',
        'Croire que les figures de style n\'existent que dans les poèmes : on les trouve aussi dans les pubs et les discours.',
      ],
      consejo: 'Quand tu lis, souligne une figure de style par page et demande-toi quel effet elle cherche.',
    },
    comunicacion: {
      intro: 'Comment écrire avec un but clair, défendre une idée sans tricher et lire l\'actualité avec un œil critique.',
      errores: [
        'Écrire de la même façon dans toutes les situations : le registre doit s\'adapter au destinataire.',
        'Attaquer la personne au lieu de répondre à son argument.',
        'Partager une information à cause de son titre sans la lire ni vérifier la source.',
      ],
      consejo: 'Avant de partager quelque chose, demande-toi : qui le dit, quand, et une autre source le confirme-t-elle ?',
    },
  },
}
