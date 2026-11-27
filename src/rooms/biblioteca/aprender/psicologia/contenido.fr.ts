import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'L’esprit : attention et mémoire',
    desarrollo: 'Développement et personnalité',
    bienestar: 'Émotions et santé mentale',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Perception et attention',
      teoria: [
        'Percevoir, ce n’est pas enregistrer la réalité comme une caméra : le cerveau interprète ce qui arrive aux sens à partir de ce qu’il sait déjà. C’est pourquoi les illusions d’optique existent et pourquoi deux personnes peuvent voir la même chose différemment.',
        'L’attention est limitée : nous choisissons ce que nous traitons et laissons de côté presque tout le reste. Dans la célèbre expérience du gorille invisible, la moitié des personnes qui comptaient des passes de ballon n’ont pas vu quelqu’un déguisé en gorille traverser la scène (cécité d’inattention).',
        'Faire plusieurs choses à la fois (le « multitâche »), c’est en réalité sauter de l’une à l’autre, et chaque saut coûte du temps et des erreurs. Pour te concentrer, réduis les distractions et travaille par blocs d’une seule tâche.',
      ],
      ejemplo: {
        enunciado: 'Pourquoi écrire des messages en conduisant est-il dangereux, même si ce n’est « que quelques secondes » ?',
        pasos: [{ texto: 'L’attention est limitée : pendant que tu lis ou écris, tu cesses de traiter une bonne partie de ce qui se passe sur la route.' }, { texto: 'Revenir à la conduite demande un temps de réaction supplémentaire, juste au moment où il faudrait peut-être freiner.' }],
      },
      preguntas: [
        { p: 'Que montre une illusion d’optique ?', o: ['Que le cerveau interprète ce que nous voyons', 'Que nos yeux sont défectueux', 'Que la lumière est colorée', 'Que la mémoire est parfaite'], c: 0 },
        { p: 'Qu’a montré l’expérience du « gorille invisible » ?', o: ['On peut ne pas voir une chose évidente si l’attention est ailleurs', 'Les gorilles sont difficiles à voir', 'La vue s’améliore avec l’entraînement', 'Tout le monde voit la même chose'], c: 0 },
        { p: 'Que se passe-t-il vraiment quand on fait du « multitâche » ?', o: ['On saute d’une tâche à l’autre, au prix de temps et d’erreurs', 'On fait deux choses à la fois sans coût', 'La concentration augmente', 'La mémoire double'], c: 0 },
        { p: 'L’attention est…', o: ['Une ressource limitée', 'Infinie', 'Identique à tout moment', 'La même chose que la mémoire'], c: 0 },
        { p: 'Qu’est-ce qui aide à se concentrer ?', o: ['Réduire les distractions et faire une tâche à la fois', 'Avoir beaucoup d’onglets ouverts', 'Regarder son téléphone chaque minute', 'Dormir moins'], c: 0 },
        { p: 'Percevoir, c’est…', o: ['Interpréter les informations des sens', 'Enregistrer la réalité telle quelle', 'Se souvenir du passé', 'Imaginer l’avenir'], c: 0 },
        { p: 'Comment appelle-t-on le fait de ne pas remarquer une chose visible parce que l’attention est ailleurs ?', o: ['La cécité d’inattention', 'Le daltonisme', 'La myopie', 'L’amnésie'], c: 0 },
        { p: 'Pourquoi deux personnes peuvent-elles percevoir différemment la même scène ?', o: ['Parce que chaque cerveau l’interprète avec son expérience', 'Parce que l’une des deux ment', 'Parce que la lumière change de couleur', 'Parce qu’une seule a une bonne vue'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Comment fonctionne la mémoire',
      teoria: [
        'La mémoire a trois étapes : encoder (faire entrer l’information), stocker (la garder) et récupérer (la ressortir quand il faut). Échouer à n’importe laquelle des trois se vit comme un « oubli ».',
        'La mémoire de travail ne retient que très peu de choses à la fois, environ 4 à 7, pendant quelques secondes : c’est pourquoi un long numéro de téléphone est difficile à retenir et qu’il aide de le découper en blocs. La mémoire à long terme, elle, est immense et dure des années.',
        'Hermann Ebbinghaus a décrit la courbe de l’oubli : ce qu’on vient d’apprendre se perd très vite au début si on ne le révise pas. Se souvenir n’est pas rejouer un enregistrement : on reconstruit, et c’est pourquoi les souvenirs peuvent changer, voire être faux.',
      ],
      ejemplo: {
        enunciado: 'Pourquoi 55 123 4567 est-il plus facile à retenir que 551234567 ?',
        pasos: [{ texto: 'La mémoire de travail retient peu d’éléments à la fois.' }, { texto: 'Grouper transforme neuf chiffres en trois « paquets », qui tiennent mieux.' }],
      },
      preguntas: [
        { p: 'Quelles sont les trois étapes de la mémoire ?', o: ['Encoder, stocker et récupérer', 'Voir, entendre et toucher', 'Lire, écrire et compter', 'Dormir, rêver et se réveiller'], c: 0 },
        { p: 'Combien d’éléments retient environ la mémoire de travail ?', o: ['Environ 4 à 7', 'Environ 100', 'Un seul', 'Une infinité'], c: 0 },
        { p: 'Que décrit la courbe de l’oubli d’Ebbinghaus ?', o: ['On oublie très vite ce qui est nouveau si on ne le révise pas', 'On n’oublie jamais rien', 'On se souvient mieux avec les années', 'L’oubli est linéaire'], c: 0 },
        { p: 'Pourquoi grouper un numéro en blocs aide-t-il ?', o: ['Cela réduit le nombre d’éléments à retenir', 'Cela le rend plus long', 'Cela change les chiffres', 'Cela active la vue'], c: 0 },
        { p: 'Se souvenir de quelque chose, c’est…', o: ['Le reconstruire, et cela peut changer', 'Rejouer un enregistrement exact', 'Impossible au bout d’un an', 'La même chose que percevoir'], c: 0 },
        { p: 'Comment s’appelle la mémoire qui dure des années et a une capacité immense ?', o: ['La mémoire à long terme', 'La mémoire de travail', 'La mémoire sensorielle', 'La mémoire vive'], c: 0 },
        { p: 'Les faux souvenirs peuvent-ils exister ?', o: ['Oui, parce que la mémoire reconstruit', 'Non, la mémoire est exacte', 'Seulement en rêve', 'Seulement chez les enfants'], c: 0 },
        { p: 'Si tu n’arrives pas à retrouver un nom que tu connais, quelle étape échoue ?', o: ['La récupération', 'L’encodage', 'La perception', 'L’attention'], c: 0, x: 'L’information est stockée mais tu n’arrives pas à la sortir : le fameux « je l’ai sur le bout de la langue ».' },
      ],
    },
    'psi-aprender': {
      titulo: 'Comment mieux apprendre',
      teoria: [
        'Relire et surligner donnent une impression de maîtrise mais aident peu. Ce qui marche le mieux, c’est la pratique de la récupération : fermer le livre et essayer de se souvenir, ou répondre à des questions, comme dans ces séries.',
        'La répétition espacée profite de la courbe de l’oubli : réviser juste quand on commence à oublier, avec des intervalles de plus en plus longs (1 jour, 2, 4, 8…), fixe ce qu’on a appris avec moins d’effort au total. C’est ce que fait la « Révision du jour » de cette appli.',
        'Il aide aussi d’alterner les sujets plutôt que d’en étudier un seul d’affilée, d’expliquer ce qu’on a appris avec ses propres mots et de bien dormir : la mémoire se consolide pendant le sommeil. Se tromper en s’entraînant n’est pas un échec : cela fait partie de l’apprentissage.',
      ],
      formula: 'révision n = 1 + 2 + 4 + … (n intervalles)',
      ejemplo: {
        enunciado: 'Tu étudies aujourd’hui et révises avec des intervalles qui doublent : 1, 2, 4 jours. Quel jour tombe la troisième révision ?',
        pasos: [{ texto: 'Additionne les intervalles : $1 + 2 + 4$.' }, { texto: 'La troisième révision tombe $7$ jours après avoir étudié.' }],
      },
      preguntas: [
        { p: 'Quelle technique d’étude s’est montrée la plus efficace ?', o: ['La pratique de la récupération', 'Relire plusieurs fois', 'Tout surligner', 'Recopier le texte'], c: 0 },
        { p: 'Qu’est-ce que la répétition espacée ?', o: ['Réviser à des intervalles de plus en plus longs', 'Tout étudier la veille', 'Réviser toutes les heures', 'Ne jamais réviser'], c: 0 },
        { p: 'Pourquoi relire donne-t-il une fausse impression de maîtrise ?', o: ['Parce que reconnaître n’est pas se souvenir', 'Parce que cela fatigue les yeux', 'Parce que le texte change', 'Parce que c’est très lent'], c: 0 },
        { p: 'Qu’apporte un bon sommeil à l’apprentissage ?', o: ['Il consolide la mémoire', 'Il efface ce qu’on a appris', 'Rien', 'Seulement du repos physique'], c: 0 },
        { p: 'Qu’est-ce qu’alterner en étudiant ?', o: ['Mélanger des sujets ou des types de problèmes', 'Étudier un seul sujet par semaine', 'Étudier en musique', 'Prendre des notes à la main'], c: 0 },
        { p: 'Quel rôle jouent les erreurs en s’entraînant ?', o: ['Elles font partie de l’apprentissage', 'Elles prouvent qu’on est nul', 'Il faut toujours les éviter', 'Elles n’ont aucune importance'], c: 0 },
        { p: 'Avec des intervalles de 1, 2 et 4 jours, quand tombe la troisième révision ?', o: ['Au bout de 7 jours', 'Au bout de 4 jours', 'Au bout de 3 jours', 'Au bout de 8 jours'], c: 0 },
        { p: 'Qu’est-ce qui aide à comprendre et à retenir un sujet ?', o: ['L’expliquer avec ses propres mots', 'Le mémoriser sans le comprendre', 'Le lire une fois à voix basse', 'Y jeter un coup d’œil'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'Le développement de l’enfant',
      teoria: [
        'Jean Piaget a proposé que les enfants construisent leur pensée par stades : sensori-moteur (0–2 ans, apprendre par les sens et le mouvement), préopératoire (2–7, langage et jeu symbolique), opérations concrètes (7–11, logique avec des objets réels) et opérations formelles (dès 12 ans, pensée abstraite).',
        'Une étape clé du premier stade est la permanence de l’objet : comprendre qu’une chose existe toujours même quand on ne la voit pas. Lev Vygotski a souligné le rôle des autres : avec l’aide adéquate, un enfant réussit ce qu’il ne pourrait pas encore faire seul (la zone proximale de développement).',
        'L’attachement, le lien avec les personnes qui s’occupent de lui, donne à l’enfant une base sûre d’où explorer. Le jeu n’est pas du temps perdu : c’est ainsi que les enfants répètent des habiletés physiques, sociales et langagières.',
      ],
      ejemplo: {
        enunciado: 'Un bébé de 5 mois cesse de chercher un jouet quand tu le caches sous une couverture. Qu’est-ce que cela indique ?',
        pasos: [{ texto: 'Il n’a pas encore acquis la permanence de l’objet.' }, { texto: 'Vers la fin de la première année, il commencera à soulever la couverture pour le chercher.' }],
      },
      preguntas: [
        { p: 'Qui a proposé les stades du développement cognitif ?', o: ['Jean Piaget', 'Sigmund Freud', 'Ivan Pavlov', 'Carl Rogers'], c: 0 },
        { p: 'Qu’est-ce que la permanence de l’objet ?', o: ['Comprendre qu’une chose existe même quand on ne la voit pas', 'Se souvenir de tous les jouets', 'Ne jamais lâcher les objets', 'Savoir compter des objets'], c: 0 },
        { p: 'À quel stade apparaît la pensée abstraite, selon Piaget ?', o: ['Les opérations formelles', 'Le sensori-moteur', 'Le préopératoire', 'Les opérations concrètes'], c: 0 },
        { p: 'Qu’est-ce que la zone proximale de développement de Vygotski ?', o: ['Ce qu’un enfant réussit avec de l’aide mais pas encore seul', 'La partie du cerveau qui grandit', 'L’âge d’entrer à l’école', 'L’endroit où il joue'], c: 0 },
        { p: 'Qu’apporte un attachement sécurisant ?', o: ['Une base sûre d’où explorer', 'Une dépendance pour toujours', 'La peur des inconnus', 'Rien d’important'], c: 0 },
        { p: 'À quoi sert le jeu dans l’enfance ?', o: ['À répéter des habiletés physiques, sociales et langagières', 'Seulement à divertir', 'À perdre du temps', 'À remplacer le sommeil'], c: 0 },
        { p: 'Qu’est-ce qui caractérise le stade sensori-moteur (0–2 ans) ?', o: ['Apprendre par les sens et le mouvement', 'Raisonner par hypothèses', 'Lire et écrire', 'Faire des calculs'], c: 0 },
        { p: 'Qu’a souligné Vygotski dans le développement ?', o: ['Le rôle des autres et de la culture', 'Seulement la génétique', 'Seulement l’alimentation', 'Le rang dans la fratrie'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'La personnalité',
      teoria: [
        'La personnalité est la manière relativement stable de penser, de ressentir et d’agir d’une personne. Le modèle le plus utilisé en recherche est celui des « Big Five » : ouverture à l’expérience, conscienciosité, extraversion, agréabilité et névrosisme (instabilité émotionnelle).',
        'Chaque trait est un continuum, pas une case : presque tout le monde se situe quelque part au milieu. La personnalité naît d’un mélange de génétique et d’expérience et, bien qu’assez stable, elle change peu à peu au fil de la vie.',
        'Les tests populaires qui te classent dans des « types » fermés ont peu de base scientifique. Et le contexte compte : quelqu’un de réservé dans une fête peut être très bavard avec ses amis.',
      ],
      ejemplo: {
        enunciado: 'Une personne adore goûter des plats nouveaux, voyager et l’art. Dans quel trait a-t-elle un score élevé ?',
        pasos: [{ texto: 'Elle est attirée par ce qui est nouveau et différent.' }, { texto: 'C’est l’ouverture à l’expérience, l’un des Big Five.' }],
      },
      preguntas: [
        { p: 'Quel modèle de personnalité est le plus utilisé en recherche ?', o: ['Les Big Five', 'Les signes du zodiaque', 'Les quatre humeurs', 'Les groupes sanguins'], c: 0 },
        { p: 'Lequel de ceux-ci n’est PAS l’un des Big Five ?', o: ['L’intelligence', 'L’extraversion', 'L’agréabilité', 'La conscienciosité'], c: 0 },
        { p: 'Que mesure le névrosisme ?', o: ['La tendance à l’instabilité émotionnelle', 'L’intelligence', 'La force physique', 'La créativité'], c: 0 },
        { p: 'Les traits de personnalité sont…', o: ['Continus : presque tout le monde est au milieu', 'Des cases fermées', 'Identiques chez tous', 'Impossibles à mesurer'], c: 0 },
        { p: 'D’où vient la personnalité ?', o: ['D’un mélange de génétique et d’expérience', 'Seulement de la génétique', 'Seulement de l’éducation', 'Du mois de naissance'], c: 0 },
        { p: 'La personnalité change-t-elle avec les années ?', o: ['Oui, peu à peu', 'Jamais', 'Chaque semaine', 'Seulement dans l’enfance'], c: 0 },
        { p: 'Quelqu’un d’organisé, ponctuel et constant a un score élevé en…', o: ['Conscienciosité', 'Névrosisme', 'Extraversion', 'Ouverture'], c: 0 },
        { p: 'Quelle base scientifique ont les tests qui classent en « types » fermés ?', o: ['Peu', 'Totale', 'Autant qu’une prise de sang', 'Aucune différence avec les Big Five'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'L’esprit en groupe',
      teoria: [
        'La psychologie sociale étudie comment les autres influencent ce que nous pensons et faisons. Dans les expériences de Solomon Asch, beaucoup de gens donnaient une réponse clairement fausse sur la longueur de lignes uniquement parce que le groupe la donnait (conformisme).',
        'Dans les années 1960, Stanley Milgram a montré que beaucoup de gens obéissaient aux ordres d’une autorité même en croyant faire du mal à autrui. L’effet du témoin explique que plus il y a de personnes qui assistent à une urgence, moins il est probable que quelqu’un aide : chacun attend qu’un autre agisse.',
        'Notre pensée a des raccourcis avec des biais : le biais de confirmation nous fait chercher ce qui confirme ce que nous croyons déjà, et l’erreur d’attribution nous pousse à blâmer le caractère des autres et nos propres circonstances. Les connaître aide à les corriger.',
      ],
      ejemplo: {
        enunciado: 'Quelqu’un s’évanouit dans une rue bondée et personne ne s’approche. Qu’est-ce qui l’explique et que faire ?',
        pasos: [{ texto: 'C’est l’effet du témoin : la responsabilité se dilue entre beaucoup de gens.' }, { texto: 'Pour le rompre, agis et demande de l’aide à une personne précise : « Vous, en chemise bleue, appelez les secours ».' }],
      },
      preguntas: [
        { p: 'Qu’ont montré les expériences d’Asch ?', o: ['La pression du groupe peut nous faire donner une mauvaise réponse', 'La vue faiblit en groupe', 'Les lignes sont trompeuses', 'Les gens disent toujours la vérité'], c: 0 },
        { p: 'Qu’a étudié Milgram ?', o: ['L’obéissance à l’autorité', 'La mémoire des enfants', 'Les rêves', 'La perception des couleurs'], c: 0 },
        { p: 'Qu’est-ce que l’effet du témoin ?', o: ['Plus il y a de témoins, moins quelqu’un aide', 'Mieux voir en groupe', 'Applaudir au théâtre', 'Imiter les acteurs'], c: 0 },
        { p: 'Qu’est-ce que le biais de confirmation ?', o: ['Chercher ce qui confirme ce que l’on croit déjà', 'Confirmer un rendez-vous médical', 'Douter de tout', 'Tout retenir exactement'], c: 0 },
        { p: 'Qu’est-ce que le conformisme ?', o: ['Ajuster ce que l’on fait ou dit au groupe', 'Être de bonne humeur', 'Toujours contredire', 'Signer un contrat'], c: 0 },
        { p: 'Comment rompre l’effet du témoin lors d’une urgence ?', o: ['Donner des instructions à une personne précise', 'Attendre qu’un autre agisse', 'Filmer avec son téléphone', 'Partir vite'], c: 0 },
        { p: 'L’erreur d’attribution nous pousse à…', o: ['Blâmer le caractère des autres et nos propres circonstances', 'Toujours nous blâmer', 'Ne jamais juger', 'Mal retenir les dates'], c: 0 },
        { p: 'À quoi sert de connaître les biais ?', o: ['À les repérer et les corriger', 'À les supprimer complètement', 'À rien', 'À manipuler tout le monde'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Les émotions',
      teoria: [
        'Les émotions sont des réactions rapides qui préparent le corps à agir : la peur pour fuir ou se protéger, la colère pour défendre ses limites, la tristesse pour chercher du soutien et accepter une perte, la joie pour se rapprocher de ce qui nous fait du bien. Toutes ont une fonction.',
        'Paul Ekman a trouvé des émotions de base (joie, tristesse, peur, colère, dégoût et surprise) dont les expressions du visage sont reconnues dans des cultures très différentes. Une émotion comprend des changements dans le corps (pouls, respiration), une façon de penser et une envie d’agir.',
        'Réguler une émotion, ce n’est pas la réprimer : c’est la nommer, comprendre ce qui la déclenche et choisir quoi en faire. Respirer lentement, changer de regard sur la situation (réévaluation) et en parler à quelqu’un sont des stratégies qui marchent.',
      ],
      ejemplo: {
        enunciado: 'Tu te mets très en colère parce qu’un ami est arrivé en retard. Comment pourrais-tu réguler cette colère ?',
        pasos: [{ texto: 'Nomme-la et respire lentement : faire baisser l’activation aide à réfléchir.' }, { texto: 'Réévalue (a-t-il eu un imprévu ?) puis dis-lui calmement ce que tu as ressenti.' }],
      },
      preguntas: [
        { p: 'À quoi servent les émotions ?', o: ['Elles préparent le corps et l’esprit à agir', 'À rien', 'Seulement à nous gêner', 'À mieux dormir'], c: 0 },
        { p: 'Laquelle est une émotion de base selon Ekman ?', o: ['Le dégoût', 'La nostalgie', 'La fierté nationale', 'L’ennui'], c: 0 },
        { p: 'Qu’a trouvé Ekman sur les expressions du visage ?', o: ['Certaines sont reconnues dans des cultures très différentes', 'Chaque pays a des visages différents', 'Personne ne reconnaît les émotions des autres', 'Seuls les adultes les reconnaissent'], c: 0 },
        { p: 'Réguler une émotion, c’est…', o: ['La nommer, la comprendre et choisir quoi faire', 'La réprimer toujours', 'La laisser décider pour toi', 'Faire comme si elle n’existait pas'], c: 0 },
        { p: 'Quelle fonction remplit la tristesse ?', o: ['Chercher du soutien et accepter une perte', 'Aucune', 'Attaquer les autres', 'Fuir le danger'], c: 0 },
        { p: 'Qu’est-ce que réévaluer une situation ?', o: ['La voir sous un autre angle pour changer ce que l’on ressent', 'L’oublier', 'La raconter à tout le monde', 'L’exagérer'], c: 0 },
        { p: 'Qu’est-ce qui aide à apaiser une émotion très intense ?', o: ['Respirer lentement', 'Crier plus fort', 'Prendre des décisions rapides', 'Retenir sa respiration'], c: 0 },
        { p: 'Que comprend une émotion ?', o: ['Des changements dans le corps, dans la pensée et une envie d’agir', 'Seulement une pensée', 'Seulement un geste', 'Seulement un souvenir'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stress et anxiété',
      teoria: [
        'Le stress est la réponse du corps face à une exigence : l’adrénaline et le cortisol montent, le cœur s’accélère et l’esprit se met en alerte. À petites doses, il aide à être performant ; quand il est intense et dure, il use le sommeil, l’humeur, la digestion et les défenses.',
        'L’anxiété est une inquiétude ou une peur anticipée face à quelque chose qui pourrait arriver. La ressentir parfois est normal ; elle devient un problème quand elle est disproportionnée, dure des semaines et gêne la vie quotidienne.',
        'Ce qui aide le plus : bien dormir, faire de l’exercice, respirer lentement, découper les problèmes en petites étapes, parler à quelqu’un de confiance et limiter le café et les écrans. Éviter toujours ce qui fait peur soulage sur le moment mais fait grandir l’anxiété à long terme.',
      ],
      ejemplo: {
        enunciado: 'Tu as un examen dans une semaine et tu n’arrives pas à dormir en y pensant. Que pourrais-tu faire ?',
        pasos: [{ texto: 'Transforme l’inquiétude en plan : découpe le programme en parties et attribue-en une à chaque jour.' }, { texto: 'Prends soin du sommeil et de l’exercice, et pratique une respiration lente avant de te coucher.' }],
      },
      preguntas: [
        { p: 'Quelles hormones montent avec le stress ?', o: ['L’adrénaline et le cortisol', 'L’insuline et la mélatonine', 'La vitamine D', 'Aucune'], c: 0 },
        { p: 'Le stress est-il toujours mauvais ?', o: ['Non : à petites doses, il aide à être performant', 'Oui, toujours', 'Seulement le matin', 'Seulement chez les enfants'], c: 0 },
        { p: 'Qu’est-ce que l’anxiété ?', o: ['Une inquiétude ou une peur anticipée face à ce qui pourrait arriver', 'Une sorte d’allergie', 'Un manque de vitamines', 'Une émotion joyeuse'], c: 0 },
        { p: 'Quand l’anxiété devient-elle un problème ?', o: ['Quand elle est disproportionnée, dure et gêne la vie', 'Quand elle apparaît une fois', 'Jamais', 'Quand il fait froid'], c: 0 },
        { p: 'Quel effet a le fait d’éviter toujours ce qui fait peur ?', o: ['Un soulagement momentané mais plus d’anxiété à long terme', 'Cela guérit l’anxiété', 'Aucun effet', 'Un meilleur sommeil'], c: 0 },
        { p: 'Qu’est-ce qui aide à gérer le stress ?', o: ['Bien dormir, faire de l’exercice et découper les problèmes', 'Boire plus de café', 'S’isoler de tout le monde', 'Travailler sans pause'], c: 0 },
        { p: 'Que peut user le stress chronique ?', o: ['Le sommeil, l’humeur et les défenses', 'Seulement les cheveux', 'Rien', 'Seulement la vue'], c: 0 },
        { p: 'Comment transformer une inquiétude en quelque chose d’utile ?', o: ['En faire un plan de petites étapes', 'La ressasser toute la nuit', 'Ignorer le problème', 'Attendre qu’il se règle tout seul'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Santé mentale et demander de l’aide',
      teoria: [
        'La santé mentale fait partie de la santé : ce n’est pas seulement ne pas avoir de trouble, mais pouvoir faire face au stress, travailler, avoir des relations et profiter de la vie. Au cours de la vie, une personne sur quatre a un problème de santé mentale ; la dépression et les troubles anxieux sont les plus fréquents.',
        'La dépression, ce n’est pas « être triste un jour » : c’est une humeur basse ou une perte d’intérêt qui durent des semaines, avec des changements du sommeil, de l’appétit et de l’énergie. Elle se soigne : psychothérapie (comme la thérapie cognitivo-comportementale) et, dans certains cas, médicaments prescrits par un professionnel.',
        'Demander de l’aide est un acte de force, pas de faiblesse. Si quelqu’un parle de se faire du mal ou de ne plus vouloir vivre, prends-le au sérieux : écoute sans juger, ne le laisse pas seul et cherche une aide professionnelle ou le numéro d’urgence de ton pays. Si c’est toi qui te sens ainsi, parles-en aujourd’hui à quelqu’un de confiance.',
      ],
      ejemplo: {
        enunciado: 'Une amie n’a envie de rien depuis des semaines, dort mal et a abandonné ses loisirs. Que peux-tu faire ?',
        pasos: [{ texto: 'Dis-lui avec bienveillance ce que tu as remarqué, et écoute-la sans juger ni faire la morale.' }, { texto: 'Encourage-la à parler à un professionnel et propose de l’accompagner pour chercher de l’aide.' }],
      },
      preguntas: [
        { p: 'Qu’est-ce que la santé mentale ?', o: ['Pouvoir faire face au stress, avoir des relations et profiter de la vie, pas seulement ne pas avoir de trouble', 'Ne jamais pleurer', 'Être toujours heureux', 'Avoir beaucoup de mémoire'], c: 0 },
        { p: 'Quels sont les problèmes de santé mentale les plus fréquents ?', o: ['La dépression et les troubles anxieux', 'L’amnésie totale', 'Les phobies des couleurs', 'Aucun n’est fréquent'], c: 0 },
        { p: 'Qu’est-ce qui distingue la dépression d’un jour de tristesse ?', o: ['Elle dure des semaines et touche le sommeil, l’appétit et l’énergie', 'Rien, c’est pareil', 'Elle ne dure qu’une heure', 'Elle se voit toujours sur le visage'], c: 0 },
        { p: 'La dépression se soigne-t-elle ?', o: ['Oui : psychothérapie et parfois médicaments', 'Non, jamais', 'Seulement par la volonté', 'Seulement avec des vacances'], c: 0 },
        { p: 'Que faire si quelqu’un dit vouloir se faire du mal ?', o: ['Le prendre au sérieux, ne pas le laisser seul et chercher une aide professionnelle', 'Changer de sujet', 'Penser qu’il exagère', 'Garder le secret'], c: 0 },
        { p: 'Demander une aide psychologique, c’est…', o: ['Un acte de force et de soin de soi', 'Un signe de faiblesse', 'Seulement pour les cas extrêmes', 'Inutile'], c: 0 },
        { p: 'Comment soutenir quelqu’un qui va mal ?', o: ['L’écouter sans juger et l’encourager à chercher de l’aide', 'Lui dire que ce n’est pas grave', 'Lui donner plein de conseils sans écouter', 'L’éviter'], c: 0 },
        { p: 'Combien de personnes ont un problème de santé mentale au cours de leur vie, environ ?', o: ['Une sur quatre', 'Une sur mille', 'Personne', 'Tout le monde, tout le temps'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Comment nous percevons, faisons attention et retenons, et comment s’en servir pour mieux apprendre : la psychologie la plus utile pour étudier.',
      errores: [
        'Croire que nous voyons la réalité telle quelle : le cerveau interprète ce qu’il perçoit.',
        'Compter sur la relecture et le surlignage : s’entraîner à se souvenir marche bien mieux.',
        'Penser que la mémoire enregistre comme une caméra : elle reconstruit, et elle peut se tromper.',
      ],
      consejo: 'À la fin d’une leçon, ferme la théorie et essaie de l’expliquer à voix haute : c’est de la pratique de la récupération.',
    },
    desarrollo: {
      intro: 'Comment la pensée se construit dans l’enfance, ce qu’est la personnalité et comment les autres nous influencent.',
      errores: [
        'Voir les traits de personnalité comme des cases : ils sont continus et changent peu à peu.',
        'Croire qu’on ne se laisserait pas influencer par le groupe : les expériences montrent le contraire.',
        'Penser que le jeu des enfants est du temps perdu : c’est ainsi qu’ils apprennent.',
      ],
      consejo: 'La prochaine fois que tu juges quelqu’un, demande-toi quelles circonstances pourraient expliquer ce qu’il a fait.',
    },
    bienestar: {
      intro: 'Ce que sont les émotions, le stress et l’anxiété, comment les gérer et quand demander de l’aide. Ce sont des informations générales : elles ne remplacent pas l’accompagnement d’un professionnel.',
      errores: [
        'Confondre réguler une émotion et la réprimer.',
        'Éviter toujours ce qui fait peur : cela soulage un moment, mais l’anxiété grandit.',
        'Penser que demander de l’aide, c’est pour les faibles : c’est une façon de prendre soin de soi.',
      ],
      consejo: 'Si toi ou un proche traversez un moment difficile, en parler aujourd’hui à une personne de confiance ou à un professionnel est le premier pas.',
    },
  },
}
