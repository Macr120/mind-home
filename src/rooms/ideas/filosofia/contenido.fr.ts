import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'Les grandes questions',
    conocer: 'Connaître et raisonner',
    etica: 'Éthique et société',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'Qu\'est-ce que la philosophie ?',
      teoria: [
        'Philosophie signifie « amour de la sagesse ». Elle est née lorsque, au lieu d\'expliquer le monde par des mythes, certains penseurs se sont mis à chercher des raisons : en Grèce, vers le VIe siècle av. J.-C., Thalès de Milet a proposé que tout venait de l\'eau. À la même époque, Confucius en Chine et le Bouddha en Inde réfléchissaient à la manière de vivre.',
        'Socrate n\'a rien écrit, mais il a changé la façon de penser : il questionnait encore et encore jusqu\'à montrer que ce qu\'on croyait savoir n\'était pas clair (la méthode socratique). « Je sais que je ne sais rien » résume son point de départ. Son disciple Platon a fondé l\'Académie, et Aristote, élève de Platon, le Lycée.',
        'La philosophie se divise en branches : la métaphysique se demande ce qui existe ; l\'épistémologie, ce que nous pouvons connaître ; la logique, comment bien raisonner ; l\'éthique, comment nous devons agir ; l\'esthétique, ce qu\'est la beauté ; et la philosophie politique, comment organiser la société.',
      ],
      ejemplo: {
        enunciado: 'Quelqu\'un dit : « Être courageux, c\'est ne pas avoir peur. » Que répondrait Socrate ?',
        pasos: [
          { texto: 'Par une question : « Et celui qui n\'a pas peur parce qu\'il ne voit pas le danger, est-il courageux ou imprudent ? »' },
          { texto: 'La définition se révèle incomplète et il faut l\'affiner : le courageux est peut-être celui qui agit bien MALGRÉ la peur.' },
        ],
      },
      preguntas: [
        { p: 'Que signifie « philosophie » ?', o: ['Amour de la sagesse', 'Science des nombres', 'Étude des dieux', 'Art de bien parler'], c: 0 },
        { p: 'Qu\'est-ce qui caractérise la méthode socratique ?', o: ['Questionner pour examiner ce qu\'on croit savoir', 'Écrire de longs traités', 'Faire des expériences en laboratoire', 'Répéter ce que disent les sages'], c: 0 },
        { p: 'Qui a fondé l\'Académie ?', o: ['Platon', 'Socrate', 'Thalès', 'Confucius'], c: 0 },
        { p: 'Qui fut l\'élève de Platon et fonda le Lycée ?', o: ['Aristote', 'Socrate', 'Descartes', 'Kant'], c: 0 },
        { p: 'Quelle branche de la philosophie étudie comment nous devons agir ?', o: ['L\'éthique', 'La logique', 'L\'esthétique', 'La métaphysique'], c: 0 },
        { p: 'Que se demande l\'épistémologie ?', o: ['Ce que nous pouvons connaître, et comment', 'Ce qui est beau', 'Comment gouverner un pays', 'Quelle est la taille de l\'univers'], c: 0 },
        { p: 'Qu\'est-ce qui a changé quand la philosophie est née en Grèce ?', o: ['On a cherché des raisons plutôt que des mythes', 'On a cessé de penser à la nature', 'On a interdit les questions', 'On a inventé l\'écriture'], c: 0 },
        { p: 'Quel penseur chinois a réfléchi à la vertu et à la société au VIe siècle av. J.-C. ?', o: ['Confucius', 'Platon', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Thalès de Milet prédit une éclipse', a: -585 },
        { t: 'Mort de Socrate', a: -399 },
        { t: 'Platon fonde l\'Académie', a: -387 },
        { t: 'Aristote fonde le Lycée', a: -335 },
        { t: 'Augustin d\'Hippone écrit ses Confessions', a: 397 },
        { t: 'Descartes publie le Discours de la méthode', a: 1637 },
        { t: 'Kant publie la Critique de la raison pure', a: 1781 },
        { t: 'Simone de Beauvoir publie Le Deuxième Sexe', a: 1949 },
        { t: 'Rawls publie Théorie de la justice', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'L\'esprit et la conscience',
      teoria: [
        'Le problème corps-esprit demande comment les pensées et les sentiments sont liés au corps et au cerveau. René Descartes a défendu le dualisme : l\'esprit et le corps seraient deux substances distinctes, l\'une qui pense et l\'autre qui occupe de l\'espace.',
        'Le matérialisme (ou physicalisme) soutient que l\'esprit est ce que fait le cerveau : il n\'y a rien d\'autre que de la matière. Le fonctionnalisme définit les états mentaux par ce qu\'ils font et non par ce dont ils sont faits ; c\'est pourquoi il laisse ouverte la possibilité qu\'une machine pense.',
        'Le « problème difficile » de la conscience demande pourquoi l\'expérience subjective existe : l\'« effet que ça fait » de voir du rouge. Alan Turing a proposé de juger si une machine pense selon que sa conversation se distingue ou non de celle d\'une personne : c\'est le test de Turing, de nouveau débattu à l\'heure de l\'intelligence artificielle.',
      ],
      ejemplo: {
        enunciado: 'Un chatbot converse comme une personne. D\'après le test de Turing, pense-t-il ? Qu\'objecterait un critique ?',
        pasos: [
          { texto: 'Pour Turing, si nous ne pouvons pas le distinguer d\'une personne, nous avons la même raison de dire qu\'il pense.' },
          { texto: 'Un critique répondrait qu\'imiter une conversation ne prouve ni la compréhension ni l\'expérience subjective.' },
        ],
      },
      preguntas: [
        { p: 'Que demande le problème corps-esprit ?', o: ['Comment l\'esprit et le corps sont liés', 'Combien pèse le cerveau', 'Pourquoi nous rêvons', 'Comment on apprend une langue'], c: 0 },
        { p: 'Qu\'a défendu Descartes ?', o: ['Le dualisme : l\'esprit et le corps sont des substances distinctes', 'Que l\'esprit n\'existe pas', 'Que tout est eau', 'Que les machines pensent'], c: 0 },
        { p: 'Que soutient le matérialisme au sujet de l\'esprit ?', o: ['Qu\'il est ce que fait le cerveau', 'Qu\'il est une âme immortelle', 'Qu\'il se trouve hors du corps', 'Qu\'on ne peut pas l\'étudier'], c: 0 },
        { p: 'Comment le fonctionnalisme définit-il un état mental ?', o: ['Par ce qu\'il fait, non par ce dont il est fait', 'Par son poids', 'Par sa couleur', 'Par l\'âge de la personne'], c: 0 },
        { p: 'Qu\'est-ce que le « problème difficile » de la conscience ?', o: ['Pourquoi l\'expérience subjective existe', 'Comment mémoriser plus vite', 'Combien il y a de neurones', 'Pourquoi nous oublions'], c: 0 },
        { p: 'Que propose le test de Turing ?', o: ['Juger si une machine pense selon que sa conversation semble humaine', 'Mesurer l\'intelligence par des chiffres', 'Vérifier si une machine ressent la douleur', 'Compter les mots d\'un texte'], c: 0 },
        { p: 'Quelle théorie laisse ouverte la possibilité qu\'une machine ait un esprit ?', o: ['Le fonctionnalisme', 'Le dualisme des substances', 'Le mythe', 'Aucune'], c: 0 },
        { p: 'Quelle critique adresse-t-on au test de Turing ?', o: ['Imiter une conversation ne prouve pas la compréhension', 'Il est trop difficile à faire passer', 'Il ne vaut que pour les animaux', 'Il n\'utilise pas de questions'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Liberté et déterminisme',
      teoria: [
        'Le déterminisme soutient que tout ce qui arrive, y compris nos décisions, est causé par ce qui s\'est passé avant et par les lois de la nature. Si c\'était le cas, aurions-nous pu agir autrement ?',
        'Les libertariens pensent que nous sommes réellement libres et que le déterminisme est faux, du moins pour nos décisions. Les compatibilistes, comme David Hume, soutiennent que liberté et déterminisme ne s\'opposent pas : tu es libre si tu agis selon tes propres désirs et que personne ne t\'y oblige, même si ces désirs ont des causes.',
        'L\'existentialisme, avec Jean-Paul Sartre, a placé la liberté au centre : nous sommes « condamnés à être libres », car même ne pas choisir, c\'est choisir, et nous sommes responsables de ce que nous faisons de nous-mêmes. La question compte dans la vie réelle : d\'elle dépend la façon dont nous concevons la responsabilité et la sanction.',
      ],
      ejemplo: {
        enunciado: 'Ana choisit un thé plutôt qu\'un café parce qu\'elle en a envie. Son choix a des causes (goûts, habitudes). Est-elle libre ?',
        pasos: [
          { texto: 'Un compatibiliste dirait oui : elle agit selon son propre désir et personne ne l\'y oblige.' },
          { texto: 'Un déterministe strict répondrait que, vu les causes, elle ne pouvait pas choisir autre chose ; un libertarien, qu\'elle le pouvait.' },
        ],
      },
      preguntas: [
        { p: 'Que soutient le déterminisme ?', o: ['Que tout, y compris les décisions, a des causes antérieures', 'Que tout arrive par hasard', 'Que nous sommes totalement libres', 'Que le futur n\'existe pas'], c: 0 },
        { p: 'Qu\'affirment les compatibilistes ?', o: ['Que liberté et déterminisme peuvent coexister', 'Que personne n\'est libre', 'Que tout est hasard', 'Que les lois de la nature n\'existent pas'], c: 0 },
        { p: 'Quel philosophe est un compatibiliste classique ?', o: ['David Hume', 'Platon', 'Thalès', 'Confucius'], c: 0 },
        { p: 'Que pensent les libertariens de la liberté ?', o: ['Que nous sommes réellement libres et que le déterminisme est faux', 'Qu\'elle n\'existe pas', 'Que seuls les rois sont libres', 'Qu\'elle dépend de l\'argent'], c: 0 },
        { p: '« Nous sommes condamnés à être libres » est une idée de…', o: ['Sartre', 'Aristote', 'Hume', 'Descartes'], c: 0 },
        { p: 'Pour un compatibiliste, quand es-tu libre ?', o: ['Quand tu agis selon tes désirs sans y être obligé', 'Jamais', 'Seulement si tes actes n\'ont pas de cause', 'Seulement en dormant'], c: 0 },
        { p: 'Pourquoi le débat sur la liberté est-il important ?', o: ['Il touche à notre conception de la responsabilité', 'Il n\'a aucune conséquence', 'Il ne compte qu\'en mathématiques', 'Il ne concerne que le climat'], c: 0 },
        { p: 'Selon Sartre, ne pas choisir, c\'est…', o: ['Encore un choix', 'Une façon de ne pas être responsable', 'Impossible', 'Le plus libre'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Bien raisonner : la logique',
      teoria: [
        'Un argument a des prémisses (les raisons) et une conclusion. Dans un argument déductif, si les prémisses sont vraies, la conclusion l\'est forcément : « Tous les hommes sont mortels ; Socrate est un homme ; donc Socrate est mortel. » Ce schéma s\'appelle un syllogisme, et Aristote l\'a étudié.',
        'Un argument est valide si sa forme garantit la conclusion, même si les prémisses sont fausses : « tous les poissons volent ; Nemo est un poisson ; donc Nemo vole » est valide mais faux. Il est solide lorsque, en plus, ses prémisses sont vraies.',
        'L\'induction généralise à partir de cas : « tous les cygnes que j\'ai vus sont blancs, donc tous les cygnes le sont ». Elle est utile mais ne donne pas de certitude : il existe des cygnes noirs en Australie. Beaucoup de sciences raisonnent ainsi, toujours prêtes à se corriger.',
      ],
      ejemplo: {
        enunciado: '« S\'il pleut, le sol est mouillé. Le sol est mouillé. Donc il a plu. » Est-ce valide ?',
        pasos: [
          { texto: 'Non : le sol peut être mouillé pour une autre raison, par exemple un arroseur.' },
          { texto: 'C\'est le sophisme de l\'affirmation du conséquent. La forme valide serait : « il pleut, donc le sol est mouillé ».' },
        ],
      },
      preguntas: [
        { p: 'Que sont les prémisses d\'un argument ?', o: ['Les raisons qui soutiennent la conclusion', 'La conclusion', 'Le titre', 'Les questions'], c: 0 },
        { p: 'Dans un argument déductif valide aux prémisses vraies, la conclusion est…', o: ['Nécessairement vraie', 'Probablement fausse', 'Toujours douteuse', 'Sans importance'], c: 0 },
        { p: 'Qui a étudié le syllogisme ?', o: ['Aristote', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '« Tous les poissons volent ; Nemo est un poisson ; donc Nemo vole » est…', o: ['Valide mais pas solide', 'Solide', 'Non valide', 'Inductif'], c: 0, x: 'La forme est correcte (valide), mais une prémisse est fausse : il n\'est donc pas solide.' },
        { p: 'Qu\'est-ce que l\'induction ?', o: ['Généraliser à partir de cas observés', 'Déduire avec une certitude absolue', 'Inventer des prémisses', 'Nier la conclusion'], c: 0 },
        { p: 'Que montre l\'exemple des cygnes noirs ?', o: ['L\'induction ne donne pas de certitude', 'Tous les cygnes sont blancs', 'La déduction échoue toujours', 'Les cygnes n\'existent pas'], c: 0 },
        { p: '« S\'il pleut, le sol est mouillé ; il est mouillé ; donc il a plu » est…', o: ['Un sophisme : l\'affirmation du conséquent', 'Un argument valide', 'Un syllogisme correct', 'Une induction parfaite'], c: 0 },
        { p: 'Un argument est solide quand…', o: ['Il est valide et ses prémisses sont vraies', 'Il est long', 'Il convainc la majorité', 'Il emploie des mots techniques'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'Que pouvons-nous savoir ?',
      teoria: [
        'Depuis Platon, la connaissance est définie comme une croyance vraie et justifiée : il ne suffit pas de tomber juste par chance, il faut de bonnes raisons. L\'épistémologie étudie ce qui compte comme une bonne raison.',
        'Les rationalistes, comme Descartes, faisaient confiance à la raison : en doutant de tout, il est arrivé à quelque chose d\'indubitable, « je pense, donc je suis ». Les empiristes, comme John Locke et David Hume, soutenaient que toute connaissance vient de l\'expérience : l\'esprit commence comme une table rase.',
        'Emmanuel Kant a tenté d\'unir les deux positions : la connaissance commence avec l\'expérience, mais l\'esprit l\'ordonne selon ses propres formes, comme l\'espace, le temps et la causalité. Le scepticisme, lui, nous rappelle que nous pouvons nous tromper et qu\'il vaut mieux réexaminer nos certitudes.',
      ],
      ejemplo: {
        enunciado: 'Tu regardes une horloge arrêtée qui, par hasard, indique l\'heure exacte. Sais-tu quelle heure il est ?',
        pasos: [
          { texto: 'Ta croyance est vraie et semble justifiée, puisque tu as regardé une horloge.' },
          { texto: 'Mais tu as eu raison par chance : beaucoup de philosophes diraient que ce n\'est pas une connaissance. Ce genre de cas met à l\'épreuve la définition classique.' },
        ],
      },
      preguntas: [
        { p: 'Comment la connaissance a-t-elle été définie classiquement ?', o: ['Une croyance vraie et justifiée', 'N\'importe quelle opinion', 'Ce que dit la majorité', 'Ce que l\'on ressent'], c: 0 },
        { p: '« Je pense, donc je suis » est de…', o: ['Descartes', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: 'Que soutiennent les empiristes ?', o: ['Que toute connaissance vient de l\'expérience', 'Que nous naissons en sachant tout', 'Que la raison ne sert à rien', 'Que rien n\'existe'], c: 0 },
        { p: 'À quoi les rationalistes faisaient-ils confiance ?', o: ['À la raison', 'Seulement aux sens', 'À la tradition', 'Au hasard'], c: 0 },
        { p: 'Quel philosophe a tenté d\'unir rationalisme et empirisme ?', o: ['Kant', 'Socrate', 'Thalès', 'Sartre'], c: 0 },
        { p: 'L\'image de l\'esprit comme « table rase » vient de…', o: ['L\'empirisme', 'Le rationalisme', 'L\'existentialisme', 'L\'utilitarisme'], c: 0 },
        { p: 'Qu\'apporte le scepticisme ?', o: ['Il rappelle que nous pouvons nous tromper', 'Une certitude absolue', 'Le rejet de toute question', 'Croire tout ce qu\'on entend'], c: 0 },
        { p: 'Lire l\'heure juste sur une horloge arrêtée montre que…', o: ['Une croyance vraie n\'est pas forcément une connaissance', 'Les horloges ne servent à rien', 'Tout est connaissance', 'Le temps n\'existe pas'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Philosophie des sciences',
      teoria: [
        'La philosophie des sciences se demande ce qui rend une théorie scientifique. Francis Bacon a défendu l\'observation et l\'expérimentation plutôt que la confiance dans l\'autorité : c\'est l\'origine de la méthode expérimentale.',
        'Karl Popper a proposé le critère de réfutabilité : une théorie est scientifique si une observation pourrait montrer qu\'elle est fausse. « Tous les métaux se dilatent sous l\'effet de la chaleur » est réfutable ; « quelque chose de mystérieux guide notre destin » ne l\'est pas. Pour Popper, la science progresse en mettant ses théories à l\'épreuve et en essayant de les réfuter.',
        'Thomas Kuhn a décrit la science comme travaillant au sein d\'un paradigme, un cadre partagé, jusqu\'à ce que les anomalies s\'accumulent et qu\'arrive une révolution scientifique, comme le passage du modèle de Ptolémée, avec la Terre au centre, à celui de Copernic.',
      ],
      ejemplo: {
        enunciado: '« Ce bracelet améliore ton énergie d\'une façon qu\'aucun appareil ne peut mesurer. » Est-ce une affirmation scientifique ?',
        pasos: [
          { texto: 'Aucune observation possible ne pourrait montrer qu\'elle est fausse.' },
          { texto: 'Selon Popper, elle n\'est pas réfutable et n\'est donc pas scientifique, même si elle s\'habille de mots techniques.' },
        ],
      },
      preguntas: [
        { p: 'Qu\'est-ce que la réfutabilité selon Popper ?', o: ['Le fait qu\'une observation puisse montrer qu\'une théorie est fausse', 'Le fait qu\'une théorie soit fausse', 'Le fait que personne ne la comprenne', 'Le fait qu\'elle soit très ancienne'], c: 0 },
        { p: 'Laquelle de ces affirmations est réfutable ?', o: ['Tous les métaux se dilatent sous l\'effet de la chaleur', 'Une force invisible et indétectable nous guide', 'Le destin est écrit', 'Tout arrive pour une raison'], c: 0 },
        { p: 'Qu\'est-ce qu\'un paradigme pour Kuhn ?', o: ['Un cadre partagé au sein duquel travaille la science', 'Une expérience ratée', 'Une loi physique', 'Un manuel scolaire'], c: 0 },
        { p: 'Quel est l\'exemple classique de révolution scientifique ?', o: ['De Ptolémée à Copernic', 'De la roue à la charrette', 'Du papier à l\'écran', 'Du latin au français'], c: 0 },
        { p: 'Qu\'a défendu Francis Bacon ?', o: ['Observer et expérimenter plutôt que se fier à l\'autorité', 'Ne se fier qu\'aux Anciens', 'Ne pas faire d\'expériences', 'Que la science est impossible'], c: 0 },
        { p: 'Pour Popper, la science progresse…', o: ['En essayant de réfuter ses théories', 'En confirmant toujours la même chose', 'En ignorant les données', 'Par un vote'], c: 0 },
        { p: 'Qu\'est-ce qui provoque une révolution scientifique selon Kuhn ?', o: ['L\'accumulation d\'anomalies', 'Un changement de gouvernement', 'La mode', 'Le pur hasard'], c: 0 },
        { p: 'Une affirmation qu\'aucune observation ne pourrait réfuter est, selon Popper…', o: ['Non scientifique', 'La plus scientifique', 'Toujours vraie', 'Une loi'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Les théories éthiques',
      teoria: [
        'L\'utilitarisme, de Jeremy Bentham et John Stuart Mill, juge les actions à leurs conséquences : est juste ce qui produit le plus grand bien-être pour le plus grand nombre.',
        'L\'éthique déontologique d\'Emmanuel Kant juge les actions selon le devoir, et non selon leurs résultats. Son impératif catégorique demande d\'agir uniquement selon des règles dont tu pourrais vouloir que tout le monde les suive, et de traiter les personnes toujours comme des fins, jamais simplement comme des moyens.',
        'L\'éthique de la vertu, d\'Aristote, demande quel genre de personne tu veux être : les vertus comme le courage ou la générosité sont un juste milieu entre deux extrêmes et s\'acquièrent par la pratique, en visant une vie accomplie (eudaimonia).',
      ],
      ejemplo: {
        enunciado: 'Est-il bien de mentir à un ami pour ne pas le blesser ? Que dirait chaque théorie ?',
        pasos: [
          { texto: 'Un utilitariste pèserait les conséquences : si le mensonge évite un mal plus grand, il pourrait être justifié.' },
          { texto: 'Kant dirait que non : tu ne pourrais pas vouloir que tout le monde mente. Aristote chercherait le juste milieu entre la cruauté et la tromperie : dire la vérité avec tact.' },
        ],
      },
      preguntas: [
        { p: 'Comment l\'utilitarisme juge-t-il les actions ?', o: ['À leurs conséquences', 'À la seule intention', 'Selon la tradition', 'Selon la loi'], c: 0 },
        { p: 'Qui sont des auteurs utilitaristes ?', o: ['Bentham et Mill', 'Platon et Socrate', 'Kant et Descartes', 'Popper et Kuhn'], c: 0 },
        { p: 'Sur quoi repose l\'éthique de Kant ?', o: ['Sur le devoir', 'Sur le plaisir', 'Sur le résultat', 'Sur la majorité'], c: 0 },
        { p: 'Traiter les personnes comme des fins et jamais simplement comme des moyens est une idée de…', o: ['Kant', 'Bentham', 'Aristote', 'Hume'], c: 0 },
        { p: 'Pour Aristote, la vertu est…', o: ['Un juste milieu entre deux extrêmes', 'Faire toujours ce que dit la loi', 'Rechercher le plus grand plaisir', 'Obéir sans réfléchir'], c: 0 },
        { p: 'Comment s\'acquièrent les vertus selon Aristote ?', o: ['Par la pratique', 'À la naissance', 'En lisant un livre', 'Par tirage au sort'], c: 0 },
        { p: 'Le courage est le juste milieu entre…', o: ['La lâcheté et la témérité', 'La joie et la tristesse', 'La richesse et la pauvreté', 'Le jour et la nuit'], c: 0 },
        { p: '« Le plus grand bien-être pour le plus grand nombre » résume…', o: ['L\'utilitarisme', 'La déontologie', 'L\'éthique de la vertu', 'Le scepticisme'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Justice et société',
      teoria: [
        'Les théories du contrat social expliquent l\'État comme un accord entre les personnes. Thomas Hobbes pensait que sans État la vie serait « solitaire, besogneuse, pénible, quasi animale et brève », et que nous acceptons un pouvoir fort en échange de la sécurité. John Locke a défendu des droits naturels à la vie, à la liberté et à la propriété, que le gouvernement doit protéger.',
        'Jean-Jacques Rousseau a parlé de la « volonté générale » : les lois légitimes sont celles que le peuple se donne à lui-même. Ces idées ont inspiré les révolutions et les démocraties modernes.',
        'Au XXe siècle, John Rawls a proposé le voile d\'ignorance : choisir les règles d\'une société sans savoir quelle place on y occupera (riche ou pauvre, en bonne santé ou malade). Ainsi, disait-il, nous choisirions des règles justes pour tous. Robert Nozick a soutenu au contraire que la justice consiste à respecter la propriété légitimement acquise.',
      ],
      ejemplo: {
        enunciado: 'Tu dois concevoir le système de santé d\'un pays sans savoir si tu seras riche ou pauvre. Que ferais-tu ?',
        pasos: [
          { texto: 'C\'est l\'expérience de pensée du voile d\'ignorance de Rawls.' },
          { texto: 'Comme tu pourrais être pauvre ou malade, tu garantirais probablement des soins minimaux pour tous.' },
        ],
      },
      preguntas: [
        { p: 'Qu\'explique le contrat social ?', o: ['L\'État comme un accord entre les personnes', 'L\'origine de l\'univers', 'Comment rédiger un contrat de travail', 'L\'évolution des espèces'], c: 0 },
        { p: 'Selon Hobbes, sans État, la vie serait…', o: ['Solitaire, besogneuse, pénible, quasi animale et brève', 'Heureuse et paisible', 'La même qu\'aujourd\'hui', 'Plus juste'], c: 0 },
        { p: 'Quels droits naturels Locke a-t-il défendus ?', o: ['La vie, la liberté et la propriété', 'La nourriture, les vêtements et le logement', 'Seulement voter et être élu', 'Aucun'], c: 0 },
        { p: 'À qui associe-t-on la « volonté générale » ?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'Qu\'est-ce que le voile d\'ignorance de Rawls ?', o: ['Choisir des règles sans savoir quelle place on occupera', 'Ne pas savoir lire', 'Cacher les lois', 'Voter à bulletin secret'], c: 0 },
        { p: 'Qu\'a soutenu Nozick face à Rawls ?', o: ['Que la justice consiste à respecter la propriété légitimement acquise', 'Que tout doit être partagé à parts égales', 'Qu\'il ne faut ni État ni lois', 'Que le voile est obligatoire'], c: 0 },
        { p: 'Qu\'ont inspiré les théories du contrat social ?', o: ['Les révolutions et les démocraties modernes', 'Les monarchies absolues médiévales', 'L\'agriculture', 'La philosophie grecque'], c: 0 },
        { p: 'Pour Hobbes, nous acceptons un pouvoir fort en échange de…', o: ['La sécurité', 'La richesse', 'Le divertissement', 'Les voyages'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioéthique et éthique appliquée',
      teoria: [
        'La bioéthique applique l\'éthique à la médecine, à la biologie et à la technologie. Ses quatre principes classiques sont : l\'autonomie (respecter les décisions de chacun sur son propre corps), la bienfaisance (faire le bien), la non-malfaisance (ne pas nuire) et la justice (répartir les ressources de façon équitable).',
        'De l\'autonomie naît le consentement éclairé : avant un traitement ou une participation à une recherche, la personne doit en comprendre les risques et accepter librement. Beaucoup de dilemmes surgissent quand les principes s\'opposent, par exemple quand ce que veut quelqu\'un risque de lui nuire.',
        'L\'éthique appliquée étudie aussi les nouvelles technologies : l\'édition génétique, la protection des données ou l\'intelligence artificielle soulèvent des questions comme : qui est responsable des décisions d\'une machine, ou comment éviter qu\'elle discrimine ? Il n\'y a pas de réponses automatiques : il s\'agit de bien argumenter.',
      ],
      ejemplo: {
        enunciado: 'Un hôpital veut utiliser un algorithme pour décider qui soigner en premier. Quelles questions éthiques cela pose-t-il ?',
        pasos: [
          { texto: 'Justice : traite-t-il tout le monde de la même façon, ou discrimine-t-il certains groupes à cause de la façon dont il a été entraîné ?' },
          { texto: 'Responsabilité et transparence : qui répond de ses erreurs, et les patients peuvent-ils savoir pourquoi la décision a été prise ?' },
        ],
      },
      preguntas: [
        { p: 'Qu\'étudie la bioéthique ?', o: ['L\'éthique appliquée à la médecine, à la biologie et à la technologie', 'La biologie des plantes', 'L\'histoire de la médecine', 'La chimie des médicaments'], c: 0 },
        { p: 'Que demande le principe d\'autonomie ?', o: ['Respecter les décisions de chacun sur lui-même', 'Que le médecin décide toujours', 'Que personne ne décide rien', 'Faire ce que dit la majorité'], c: 0 },
        { p: 'Que signifie « non-malfaisance » ?', o: ['Ne pas nuire', 'Faire le bien à tout prix', 'Répartir les ressources', 'Faire plus de recherche'], c: 0 },
        { p: 'Qu\'est-ce que le consentement éclairé ?', o: ['Accepter librement un traitement en comprenant ses risques', 'Signer sans lire', 'Laisser la famille décider à ta place', 'Une assurance maladie'], c: 0 },
        { p: 'Quel principe demande de répartir les ressources de façon équitable ?', o: ['La justice', 'L\'autonomie', 'La bienfaisance', 'La non-malfaisance'], c: 0 },
        { p: 'Quand surgissent les dilemmes bioéthiques ?', o: ['Quand les principes s\'opposent entre eux', 'Jamais', 'Seulement dans les films', 'Seulement avec les animaux'], c: 0 },
        { p: 'Quelle question éthique pose l\'intelligence artificielle ?', o: ['Qui répond des décisions d\'une machine', 'De quelle couleur elle est', 'Combien elle pèse', 'Quelle langue elle parle'], c: 0 },
        { p: 'Combien de principes classiques compte la bioéthique ?', o: ['Quatre', 'Deux', 'Dix', 'Un'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Ce qu\'est la philosophie et comment elle est née, et deux de ses grandes questions : qu\'est-ce que l\'esprit, et sommes-nous libres ?',
      errores: [
        'Croire que la philosophie ne donne que des opinions : elle cherche des raisons et les met à l\'épreuve.',
        'Confondre le déterminisme et le fatalisme : il ne dit pas que rien n\'a d\'importance, mais que tout a des causes.',
        'Penser que le test de Turing prouve qu\'une machine ressent quelque chose : il ne regarde que sa façon de converser.',
      ],
      consejo: 'Prends l\'une de tes croyances et demande-toi trois fois de suite « pourquoi ? », comme le ferait Socrate.',
    },
    conocer: {
      intro: 'Comment bien raisonner, ce qui compte comme savoir quelque chose et ce qui distingue la science de ce qui n\'en a que l\'air.',
      errores: [
        'Confondre un argument valide et un argument vrai : la validité tient à la forme.',
        'Croire que l\'induction donne une certitude : elle généralise, et peut se tromper.',
        'Penser qu\'une théorie est d\'autant plus scientifique qu\'on ne peut pas la réfuter : c\'est l\'inverse.',
      ],
      consejo: 'Face à une affirmation, demande-toi : quelle observation pourrait montrer qu\'elle est fausse ?',
    },
    etica: {
      intro: 'Les grandes théories éthiques, ce qui rend une société juste et comment tout cela s\'applique à la médecine et à la technologie.',
      errores: [
        'Penser qu\'une théorie résout tous les dilemmes : chacune éclaire quelque chose de différent.',
        'Réduire l\'utilitarisme à « la fin justifie les moyens » : il compte le bien-être de toutes les personnes concernées.',
        'Voir l\'éthique comme une liste d\'interdits : c\'est apprendre à argumenter sur ce qu\'il vaut mieux faire.',
      ],
      consejo: 'Prends un dilemme dans l\'actualité et analyse-le avec les trois théories : conséquences, devoir et vertu.',
    },
  },
}
