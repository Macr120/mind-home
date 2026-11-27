import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'Le corps humain',
    nutricion: 'Nutrition',
    prevencion: 'Prévention et premiers secours',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Les systèmes du corps',
      teoria: [
        'Le corps est organisé en niveaux : cellules, tissus, organes et systèmes. Chaque système réunit des organes qui travaillent ensemble : le digestif transforme les aliments, le respiratoire échange les gaz, le circulatoire distribue le sang, le nerveux coordonne et l’immunitaire défend.',
        'Les systèmes ne travaillent pas seuls : pour courir, le système nerveux donne l’ordre, les muscles et les os (l’appareil locomoteur) bougent, le respiratoire prend plus d’oxygène et le circulatoire l’apporte plus vite aux muscles.',
        'L’homéostasie est l’équilibre intérieur que le corps maintient : une température proche de 37 °C, l’eau, le sucre dans le sang, la pression. Quand quelque chose s’écarte, le corps réagit : transpirer quand il fait chaud ou frissonner quand il fait froid en sont des exemples.',
      ],
      ejemplo: {
        enunciado: 'Quels systèmes participent quand tu manges une pomme ?',
        pasos: [{ texto: 'Le digestif la broie, la digère et absorbe ses nutriments dans l’intestin.' }, { texto: 'Le circulatoire distribue ces nutriments, et le nerveux coordonne la mastication et la déglutition.' }],
      },
      preguntas: [
        { p: 'Quel est le bon ordre d’organisation du corps ?', o: ['Cellules, tissus, organes, systèmes', 'Organes, cellules, systèmes, tissus', 'Tissus, cellules, systèmes, organes', 'Systèmes, organes, cellules, tissus'], c: 0 },
        { p: 'Quel système échange l’oxygène et le dioxyde de carbone ?', o: ['Le respiratoire', 'Le digestif', 'Le nerveux', 'L’excréteur'], c: 0 },
        { p: 'Quel système défend le corps contre les microbes ?', o: ['L’immunitaire', 'Le squelettique', 'Le digestif', 'L’endocrinien'], c: 0 },
        { p: 'Qu’est-ce que l’homéostasie ?', o: ['L’équilibre intérieur que maintient le corps', 'Une maladie du sang', 'La croissance des os', 'La digestion des graisses'], c: 0 },
        { p: 'Pourquoi transpire-t-on quand il fait chaud ?', o: ['Pour faire baisser la température du corps', 'Pour gagner de l’eau', 'Pour mieux digérer', 'Pour produire de l’énergie'], c: 0, x: 'En s’évaporant, la sueur emporte la chaleur de la peau.' },
        { p: 'Quel organe filtre le sang et produit l’urine ?', o: ['Le rein', 'Le foie', 'Le poumon', 'L’estomac'], c: 0 },
        { p: 'Quelle est la température normale approximative du corps ?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Quel système produit des hormones, comme l’insuline ?', o: ['L’endocrinien', 'Le respiratoire', 'Le musculaire', 'Le lymphatique'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'Le cœur et la circulation',
      teoria: [
        'Le cœur est un muscle à quatre cavités (deux oreillettes et deux ventricules) qui pompe sans arrêt. Les artères emmènent le sang loin du cœur ; les veines le ramènent ; les capillaires, très fins, font l’échange avec chaque cellule.',
        'Il y a deux circuits : le pulmonaire, qui conduit le sang aux poumons pour se charger d’oxygène, et le général, qui le distribue dans tout le corps. Au repos, un adulte a en général entre 60 et 100 battements par minute.',
        'Le pouls se prend au poignet ou au cou : on compte les battements en 15 secondes et on multiplie par 4. Une estimation simple de la fréquence maximale est $220 − âge$, utile pour doser l’intensité de l’effort.',
      ],
      formula: 'FCmax ≈ 220 − âge',
      ejemplo: {
        enunciado: 'Tu comptes 18 battements en 15 secondes. Quel est ton pouls ?',
        pasos: [{ texto: '15 secondes, c’est le quart d’une minute : on multiplie par 4.' }, { texto: '$18 · 4 = 72$ battements par minute : normal au repos.' }],
      },
      preguntas: [
        { p: 'Combien de cavités a le cœur humain ?', o: ['Quatre', 'Deux', 'Trois', 'Six'], c: 0 },
        { p: 'Quels vaisseaux emmènent le sang du cœur vers le corps ?', o: ['Les artères', 'Les veines', 'Les nerfs', 'Les vaisseaux lymphatiques'], c: 0 },
        { p: 'Où se fait l’échange de substances avec les cellules ?', o: ['Dans les capillaires', 'Dans l’aorte', 'Dans les oreillettes', 'Dans les valves'], c: 0 },
        { p: 'À quoi sert la circulation pulmonaire ?', o: ['À charger le sang en oxygène', 'À digérer les aliments', 'À filtrer l’urine', 'À produire des hormones'], c: 0 },
        { p: 'Quel est le pouls normal d’un adulte au repos ?', o: ['Entre 60 et 100 battements par minute', 'Entre 20 et 40', 'Entre 150 et 200', 'Plus de 220'], c: 0 },
        { p: 'Où prend-on facilement le pouls ?', o: ['Au poignet ou au cou', 'Au genou', 'À l’oreille', 'Au coude'], c: 0 },
        { p: 'Avec la formule 220 − âge, quelle est la fréquence maximale estimée à 40 ans ?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ battements par minute.' },
        { p: 'Qu’est-ce qui aide à garder le cœur en bonne santé ?', o: ['L’exercice régulier et ne pas fumer', 'Dormir moins', 'Manger plus salé', 'Rester assis toute la journée'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'Le cerveau et les nerfs',
      teoria: [
        'Le système nerveux a une partie centrale (l’encéphale et la moelle épinière) et une partie périphérique (les nerfs qui atteignent tout le corps). Ses cellules, les neurones, communiquent par des signaux électriques et chimiques à travers les synapses.',
        'Chaque zone du cerveau se spécialise : le cortex frontal planifie et décide, le lobe occipital traite la vue, le cervelet coordonne le mouvement et l’équilibre, et le tronc cérébral contrôle la respiration et le rythme cardiaque.',
        'Les réflexes, comme retirer la main de quelque chose de chaud, passent par la moelle épinière sans attendre le cerveau : c’est pour cela qu’ils sont si rapides. Bien dormir est essentiel : pendant le sommeil, le cerveau consolide la mémoire et élimine ses déchets.',
      ],
      ejemplo: {
        enunciado: 'Tu touches une casserole brûlante et retires la main avant de sentir la douleur. Pourquoi ?',
        pasos: [{ texto: 'C’est un réflexe : le signal va du nerf à la moelle épinière et revient au muscle.' }, { texto: 'Le message au cerveau, qui produit la sensation de douleur, arrive un instant après.' }],
      },
      preguntas: [
        { p: 'Qu’est-ce qui forme le système nerveux central ?', o: ['L’encéphale et la moelle épinière', 'Les nerfs des bras et des jambes', 'Le cœur et les vaisseaux', 'Les yeux et les oreilles'], c: 0 },
        { p: 'Comment s’appellent les cellules qui transmettent l’influx nerveux ?', o: ['Les neurones', 'Les globules rouges', 'Les cellules osseuses', 'Les plaquettes'], c: 0 },
        { p: 'Comment s’appelle la connexion entre deux neurones ?', o: ['La synapse', 'L’artère', 'L’alvéole', 'Le tendon'], c: 0 },
        { p: 'Quelle partie de l’encéphale coordonne l’équilibre ?', o: ['Le cervelet', 'Le lobe frontal', 'L’hypophyse', 'Le thalamus'], c: 0 },
        { p: 'Que contrôle le tronc cérébral ?', o: ['La respiration et le rythme cardiaque', 'Le langage écrit', 'La vision des couleurs', 'L’odorat'], c: 0 },
        { p: 'Pourquoi les réflexes sont-ils si rapides ?', o: ['Parce que le signal passe par la moelle sans attendre le cerveau', 'Parce qu’ils sont volontaires', 'Parce que l’estomac les contrôle', 'Parce qu’ils passent par le sang'], c: 0 },
        { p: 'Quel lobe traite surtout la vue ?', o: ['L’occipital', 'Le frontal', 'Le temporal', 'Le pariétal'], c: 0 },
        { p: 'Que fait le cerveau pendant le sommeil, entre autres ?', o: ['Il consolide la mémoire', 'Il s’arrête complètement', 'Il fabrique des globules rouges', 'Il digère le dîner'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Les macronutriments',
      teoria: [
        'Les macronutriments sont ce que nous mangeons en plus grande quantité et ils nous donnent de l’énergie : glucides (pain, riz, fruits), protéines (viande, œufs, légumineuses) et lipides (huile, fruits à coque). L’énergie se mesure en kilocalories (kcal).',
        'Un gramme de glucides ou de protéines apporte environ 4 kcal ; un gramme de lipides, environ 9. C’est pourquoi les aliments gras concentrent beaucoup d’énergie dans un petit volume. Les fibres, un type de glucide, n’apportent presque pas d’énergie mais aident la digestion.',
        'Les protéines construisent et réparent les tissus ; les glucides sont le carburant préféré du cerveau et des muscles ; les lipides forment les membranes et transportent des vitamines. Une alimentation équilibrée combine les trois, avec plus de légumes, de légumineuses et de céréales complètes que d’ultra-transformés.',
      ],
      formula: 'kcal = 4 · glucides + 4 · protéines + 9 · lipides',
      ejemplo: {
        enunciado: 'Un yaourt contient 12 g de glucides, 6 g de protéines et 3 g de lipides. Combien de kcal apporte-t-il ?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Combien de kcal apporte environ un gramme de lipides ?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Combien de kcal apporte environ un gramme de protéines ?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Quel est le rôle principal des protéines ?', o: ['Construire et réparer les tissus', 'Colorer la peau', 'Stocker l’eau', 'Produire des fibres'], c: 0 },
        { p: 'Lequel de ces aliments est riche en glucides ?', o: ['Le riz', 'L’huile', 'L’œuf', 'Le beurre'], c: 0 },
        { p: 'Qu’apportent les fibres ?', o: ['Elles aident la digestion et n’apportent presque pas d’énergie', 'Beaucoup d’énergie rapide', 'Des protéines de qualité', 'De la vitamine D'], c: 0 },
        { p: 'Lequel de ces aliments est une bonne source de protéines végétales ?', o: ['Les lentilles', 'Le sucre', 'La laitue', 'L’eau'], c: 0 },
        { p: 'Pourquoi les fruits à coque sont-ils si caloriques ?', o: ['Parce qu’ils sont riches en lipides', 'Parce qu’ils contiennent beaucoup d’eau', 'Parce qu’ils ont des fibres', 'Parce qu’ils sont salés'], c: 0 },
        { p: 'Quel est le carburant préféré du cerveau ?', o: ['Le glucose (glucides)', 'Les graisses saturées', 'Les protéines', 'Le sel'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Poids, IMC et bilan énergétique',
      teoria: [
        'L’indice de masse corporelle relie le poids à la taille : $IMC = poids / taille²$ (kg et mètres). Chez l’adulte, de 18,5 à 24,9 on parle de poids normal ; de 25 à 29,9, de surpoids ; à partir de 30, d’obésité.',
        'L’IMC est un repère rapide, pas un diagnostic : il ne distingue pas le muscle de la graisse, si bien qu’un sportif musclé peut obtenir un chiffre élevé. Le tour de taille renseigne sur la graisse abdominale, la plus liée au risque cardiovasculaire.',
        'Le poids change selon le bilan énergétique : si tu manges plus d’énergie que tu n’en dépenses, le corps la stocke ; si tu en dépenses plus, il puise dans ses réserves. Bouger chaque jour, bien dormir et manger peu transformé aident plus que les régimes extrêmes.',
      ],
      formula: 'IMC = poids (kg) / taille² (m)',
      ejemplo: {
        enunciado: 'Une personne pèse 72 kg et mesure 1,75 m. Quel est son IMC ?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$ : poids normal.' }],
      },
      preguntas: [
        { p: 'Que relie l’IMC ?', o: ['Le poids à la taille', 'L’âge au pouls', 'La graisse à l’eau', 'La taille à l’âge'], c: 0 },
        { p: 'Chez l’adulte, quel IMC correspond à un poids normal ?', o: ['De 18,5 à 24,9', 'De 10 à 15', 'De 30 à 35', 'Plus de 40'], c: 0 },
        { p: 'Un IMC de 27 chez un adulte indique…', o: ['Un surpoids', 'Une maigreur', 'Un poids normal', 'Une obésité sévère'], c: 0 },
        { p: 'Quelle est une limite de l’IMC ?', o: ['Il ne distingue pas le muscle de la graisse', 'Il ne sert que pour les enfants', 'Il faut une prise de sang', 'Il change toutes les heures'], c: 0 },
        { p: 'Quelle mesure renseigne sur la graisse abdominale ?', o: ['Le tour de taille', 'La pointure', 'Le pouls', 'La température'], c: 0 },
        { p: 'Si tu manges plus d’énergie que tu n’en dépenses pendant des semaines, en général tu…', o: ['Prends du poids', 'Perds du poids', 'Restes toujours pareil', 'Grandis'], c: 0 },
        { p: 'Qu’est-ce qui aide le plus à garder un poids sain à long terme ?', o: ['Bouger chaque jour et manger peu transformé', 'Sauter des repas', 'Les régimes à un seul aliment', 'Dormir très peu'], c: 0 },
        { p: 'Une personne de 60 kg mesure 1,60 m. Quel est son IMC approximatif ?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitamines, minéraux et eau',
      teoria: [
        'Les micronutriments sont nécessaires en petites quantités mais indispensables. Les vitamines régulent des processus : la C aide les défenses et l’absorption du fer, la D fixe le calcium, la A sert à la vue, la B12 à former les globules rouges.',
        'Les minéraux forment des structures et règlent des fonctions : le calcium, les os ; le fer, l’hémoglobine qui transporte l’oxygène ; le sodium et le potassium, l’équilibre des liquides. L’excès de sel est lié à l’hypertension.',
        'L’eau représente plus de la moitié du poids du corps. On la perd en respirant, en transpirant et en urinant, et il faut la remplacer ; la soif et une urine foncée signalent qu’il en manque. Des fruits et légumes variés apportent presque tous les micronutriments.',
      ],
      ejemplo: {
        enunciado: 'Pourquoi vaut-il mieux manger un fruit riche en vitamine C avec des lentilles ?',
        pasos: [{ texto: 'Les lentilles apportent du fer d’origine végétale, difficile à absorber.' }, { texto: 'La vitamine C améliore cette absorption.' }],
      },
      preguntas: [
        { p: 'Quelle vitamine aide à fixer le calcium dans les os ?', o: ['La D', 'La C', 'La K', 'La B1'], c: 0 },
        { p: 'Quel minéral fait partie de l’hémoglobine ?', o: ['Le fer', 'Le sodium', 'L’iode', 'Le fluor'], c: 0 },
        { p: 'À quoi est lié l’excès de sel ?', o: ['À l’hypertension artérielle', 'À la myopie', 'À la chute des cheveux', 'Au manque de sommeil'], c: 0 },
        { p: 'Quelle vitamine est produite dans la peau grâce au soleil ?', o: ['La D', 'La A', 'La C', 'La B12'], c: 0 },
        { p: 'Quel signe montre qu’il manque de l’eau ?', o: ['La soif et une urine foncée', 'Une urine très claire', 'Plus d’énergie', 'Une envie de sucré'], c: 0 },
        { p: 'Quel minéral est essentiel pour les os et les dents ?', o: ['Le calcium', 'Le sodium', 'Le cuivre', 'Le fer'], c: 0 },
        { p: 'Quelle vitamine se trouve surtout dans les aliments d’origine animale et forme les globules rouges ?', o: ['La B12', 'La C', 'La E', 'La K'], c: 0 },
        { p: 'Quelle part du poids du corps est de l’eau, environ ?', o: ['Plus de la moitié', 'Environ 10 %', 'Environ 90 %', 'Presque rien'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Les bonnes habitudes',
      teoria: [
        'L’essentiel de la santé se joue au quotidien. Pour les adultes, la recommandation générale est d’au moins 150 minutes d’activité modérée par semaine (comme marcher vite), plus des exercices de renforcement deux fois par semaine, et de bouger souvent au lieu de rester assis des heures.',
        'Dormir de 7 à 9 heures permet au corps de se réparer et à l’esprit de consolider ce qu’il a appris. Des horaires réguliers, peu d’écrans avant le coucher et une chambre sombre et fraîche aident à mieux dormir.',
        'Ne pas fumer, limiter l’alcool, prendre soin de sa santé mentale et faire des contrôles réguliers (tension, analyses, dépistages selon l’âge) préviennent de nombreuses maladies. Les petits changements réguliers marchent mieux que les changements radicaux.',
      ],
      ejemplo: {
        enunciado: 'Tu marches vite 30 minutes, 5 jours par semaine. Respectes-tu la recommandation d’activité ?',
        pasos: [{ texto: '$30 · 5 = 150$ minutes d’activité modérée par semaine.' }, { texto: 'Oui : tu atteins le minimum. Ajoute du renforcement deux jours pour la compléter.' }],
      },
      preguntas: [
        { p: 'Combien d’activité modérée par semaine recommande-t-on à un adulte ?', o: ['Au moins 150 minutes', '10 minutes', '30 minutes', 'Seulement le week-end'], c: 0 },
        { p: 'Combien d’heures de sommeil recommande-t-on à un adulte ?', o: ['De 7 à 9', 'De 3 à 4', 'De 11 à 12', 'Peu importe'], c: 0 },
        { p: 'Qu’est-ce qui aide à mieux dormir ?', o: ['Des horaires réguliers et peu d’écrans avant le coucher', 'Du café le soir', 'Une chambre très éclairée', 'Un dîner copieux et très tardif'], c: 0 },
        { p: 'Combien de fois par semaine recommande-t-on le renforcement musculaire ?', o: ['Au moins deux', 'Jamais', 'Une fois par mois', 'Sept fois par jour'], c: 0 },
        { p: 'Laquelle de ces habitudes prévient le plus de maladies ?', o: ['Ne pas fumer', 'Sauter le petit-déjeuner', 'Boire des sodas', 'Dormir avec la télé allumée'], c: 0 },
        { p: 'À quoi servent les contrôles réguliers ?', o: ['À détecter les problèmes à temps', 'À ne plus avoir besoin de dormir', 'À remplacer l’exercice', 'À rien'], c: 0 },
        { p: 'Quel type de changement d’habitude dure en général le plus ?', o: ['Petit et régulier', 'Radical et du jour au lendemain', 'Seulement en vacances', 'Celui qu’on ne mesure pas'], c: 0 },
        { p: 'Que faire si tu restes assis de longues heures ?', o: ['Te lever et bouger souvent', 'Te tenir plus droit sans bouger', 'Manger plus', 'Rien'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Microbes, défenses et vaccins',
      teoria: [
        'Beaucoup de maladies sont causées par des microbes : bactéries, virus, champignons et parasites. Ils se transmettent par l’air, le contact, l’eau ou les aliments contaminés, ou par des piqûres. Se laver les mains est l’une des mesures les plus efficaces pour couper la contagion.',
        'Le système immunitaire reconnaît les envahisseurs et fabrique des anticorps ; il garde aussi une mémoire, c’est pourquoi certaines maladies ne reviennent pas. Les antibiotiques agissent contre les bactéries, pas contre les virus comme celui du rhume.',
        'Un vaccin apprend au système immunitaire à reconnaître un microbe sans passer par la maladie. Quand la majorité est vaccinée, le microbe circule moins et protège aussi ceux qui ne peuvent pas être vaccinés (immunité collective). Grâce à la vaccination, la variole a été éradiquée en 1980.',
      ],
      ejemplo: {
        enunciado: 'Pourquoi ne sert-il à rien de prendre des antibiotiques pour un rhume ?',
        pasos: [{ texto: 'Le rhume est causé par un virus.' }, { texto: 'Les antibiotiques n’agissent que contre les bactéries ; les utiliser sans besoin favorise en plus la résistance des bactéries.' }],
      },
      preguntas: [
        { p: 'Contre quoi agissent les antibiotiques ?', o: ['Contre les bactéries', 'Contre les virus', 'Contre les allergies', 'Contre la douleur'], c: 0 },
        { p: 'Que fabrique le système immunitaire pour neutraliser les envahisseurs ?', o: ['Des anticorps', 'Des hormones', 'Des enzymes digestives', 'Du glucose'], c: 0 },
        { p: 'Comment fonctionne un vaccin ?', o: ['Il apprend aux défenses à reconnaître un microbe', 'Il tue tous les microbes du corps', 'Il remplace les globules blancs', 'Il guérit toute maladie avancée'], c: 0 },
        { p: 'Qu’est-ce que l’immunité collective ?', o: ['La protection de tous quand la majorité est vaccinée', 'Une maladie contagieuse', 'Un type d’antibiotique', 'Vacciner seulement les adultes'], c: 0 },
        { p: 'Quelle maladie a été déclarée éradiquée en 1980 grâce aux vaccins ?', o: ['La variole', 'La grippe', 'Le rhume', 'La varicelle'], c: 0 },
        { p: 'Quelle est l’une des mesures les plus efficaces pour éviter la contagion ?', o: ['Se laver les mains', 'Prendre des antibiotiques au cas où', 'Dormir fenêtre fermée', 'Manger épicé'], c: 0 },
        { p: 'Qu’est-ce qui cause le rhume ?', o: ['Un virus', 'Une bactérie', 'Le froid à lui seul', 'Un champignon'], c: 0 },
        { p: 'Que favorise le mauvais usage des antibiotiques ?', o: ['La résistance des bactéries', 'La disparition des virus', 'La croissance des os', 'Rien'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Premiers secours',
      teoria: [
        'Face à une urgence, la séquence est Protéger, Alerter et Secourir : assure-toi d’abord qu’il n’y a pas de danger pour toi ni pour la victime, appelle le numéro d’urgence de ton pays, puis aide avec ce que tu sais faire.',
        'Si une personne ne répond pas et ne respire pas normalement, il faut commencer la réanimation cardio-pulmonaire (RCP) : des compressions au centre de la poitrine, fortes et rapides, à 100–120 par minute. Si tu es formé, alterne 30 compressions et 2 insufflations ; sinon, seulement des compressions. S’il y a un défibrillateur (DAE), utilise-le en suivant ses instructions.',
        'Autres situations courantes : en cas de saignement, appuie sur la plaie avec un linge propre ; pour une brûlure légère, de l’eau fraîche pendant 10 à 20 minutes environ, ni glace ni remèdes maison ; en cas d’étouffement avec toux, encourage à tousser, et si la personne ne peut plus respirer, des tapes dans le dos et des compressions abdominales.',
      ],
      formula: 'RCP : 30 compressions + 2 insufflations · 100–120 par minute',
      ejemplo: {
        enunciado: 'Tu trouves quelqu’un étendu dans la rue. Que fais-tu d’abord ?',
        pasos: [{ texto: 'Protéger : vérifie qu’il n’y a ni circulation ni autre danger.' }, { texto: 'Vérifie s’il répond et respire, alerte les secours et, s’il ne respire pas normalement, commence la RCP.' }],
      },
      preguntas: [
        { p: 'Quelle est la séquence de base face à une urgence ?', o: ['Protéger, alerter et secourir', 'Secourir, protéger et alerter', 'Alerter et partir', 'Attendre que quelqu’un arrive'], c: 0 },
        { p: 'À quel rythme fait-on les compressions de la RCP ?', o: ['100–120 par minute', '20–30 par minute', '200–250 par minute', 'Une toutes les 10 secondes'], c: 0 },
        { p: 'Quand commence-t-on la RCP ?', o: ['Si la personne ne répond pas et ne respire pas normalement', 'Si elle a mal à la tête', 'Si elle a de la fièvre', 'Si elle dort et respire bien'], c: 0 },
        { p: 'Quel rapport compressions/insufflations utilise-t-on dans la RCP de l’adulte ?', o: ['30 et 2', '5 et 1', '15 et 15', '2 et 30'], c: 0 },
        { p: 'Que faire pour une brûlure légère ?', o: ['De l’eau fraîche pendant quelques minutes', 'Mettre de la glace directement', 'Étaler du beurre', 'Percer les cloques'], c: 0 },
        { p: 'Que faire pour une plaie qui saigne ?', o: ['Appuyer dessus avec un linge propre', 'La nettoyer à l’alcool et la laisser à l’air', 'Mettre de la terre', 'L’ignorer'], c: 0 },
        { p: 'À quoi sert un DAE ?', o: ['À délivrer un choc qui peut rétablir le rythme du cœur', 'À prendre la température', 'À immobiliser une fracture', 'À donner de l’oxygène'], c: 0 },
        { p: 'Si quelqu’un s’étouffe mais tousse fort, que fais-tu ?', o: ['L’encourager à continuer de tousser', 'Lui donner de l’eau tout de suite', 'L’allonger sur le dos', 'Lui taper sur la poitrine'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Comment le corps est organisé et comment ses systèmes travaillent ensemble : du cœur qui pompe au cerveau qui coordonne.',
      errores: [
        'Penser aux organes séparément : presque tout ce que tu fais met plusieurs systèmes au travail à la fois.',
        'Confondre artères et veines : les artères partent du cœur, les veines y reviennent.',
        'Croire que le cerveau décide des réflexes : ils passent par la moelle épinière.',
      ],
      consejo: 'Prends ton pouls au repos puis après avoir monté des escaliers : tu verras la circulation s’adapter en direct.',
    },
    nutricion: {
      intro: 'De quoi est faite la nourriture et ce qu’elle fait dans le corps : énergie, construction et régulation, et son lien avec le poids.',
      errores: [
        'Oublier que les lipides apportent plus du double d’énergie par gramme que les glucides ou les protéines.',
        'Prendre l’IMC pour un diagnostic : c’est un repère qui ne distingue pas le muscle de la graisse.',
        'Croire que les vitamines donnent de l’énergie : elles régulent des processus mais n’apportent pas de calories.',
      ],
      consejo: 'Lis l’étiquette d’un aliment que tu manges souvent et calcule ses kcal avec la formule de cette unité.',
    },
    prevencion: {
      intro: 'Ce qui protège le plus la santé : les habitudes quotidiennes, les défenses et les vaccins, et que faire dans les premières minutes d’une urgence. Ce sont des informations générales : en cas de doute, consulte un professionnel.',
      errores: [
        'Prendre des antibiotiques contre des virus comme celui du rhume : ils ne servent à rien et favorisent les résistances.',
        'Mettre de la glace ou des remèdes maison sur une brûlure : il faut de l’eau fraîche.',
        'Commencer à secourir sans se protéger ni alerter les secours d’abord.',
      ],
      consejo: 'Cherche une formation en présentiel aux premiers secours et à la RCP : s’entraîner sur un mannequin ne se remplace pas par la théorie.',
    },
  },
}
