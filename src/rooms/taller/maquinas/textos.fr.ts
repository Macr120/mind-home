import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Levier',
      resumen: 'Une barre rigide qui pivote sur un point d’appui (le pivot). Elle échange de la force contre de la distance : on pousse moins, mais plus loin.',
      puntos: [
        'Ce qui compte, ce sont les bras : la distance du pivot à votre main et du pivot à la charge.',
        'Force × bras de l’effort = charge × bras de la charge. Si votre bras est deux fois plus long, il faut moitié moins de force.',
        'Classe 1 : pivot au milieu (balançoire). Classe 2 : charge au milieu (brouette). Classe 3 : effort au milieu (pince) : on perd de la force mais on gagne en vitesse.',
        'Rien n’est gratuit : ce qu’on gagne en force, on le paie en distance.',
      ],
      ejemplos: 'Balançoire à bascule, ciseaux, brouette, casse-noix, décapsuleur, pince, votre avant-bras.',
    },
    plano: {
      nombre: 'Plan incliné',
      resumen: 'Une rampe : monter un objet sur une pente demande moins de force que de le soulever tout droit, en échange d’un chemin plus long.',
      puntos: [
        'Sans frottement, la force à fournir est le poids multiplié par le sinus de l’angle : moins c’est incliné, moins il faut de force.',
        'La rampe est plus longue que la hauteur : l’avantage mécanique vaut longueur ÷ hauteur.',
        'Le travail (force × distance) est le même avec ou sans rampe : on le répartit seulement sur plus de mètres.',
      ],
      ejemplos: 'Rampes pour fauteuils roulants, routes de montagne en lacets, la rampe d’un camion de déménagement.',
    },
    poleas: {
      nombre: 'Poulies',
      resumen: 'Des roues avec une corde. Une poulie fixe change seulement la direction de la force ; les poulies mobiles la répartissent entre plusieurs brins.',
      puntos: [
        'Comptez les brins de corde qui tiennent la charge : la force se divise entre eux.',
        'Avec 4 brins, on soulève 80 kg avec la force de 20 kg.',
        'Le prix : pour monter la charge de 1 m, on tire autant de mètres de corde qu’il y a de brins.',
      ],
      ejemplos: 'Grues de chantier, ascenseurs, mât de voilier, étendoirs et puits.',
    },
    ruedaEje: {
      nombre: 'Roue et axe',
      resumen: 'Une grande roue fixée à un axe fin qui tournent ensemble. Tourner la roue avec peu de force donne beaucoup de force sur l’axe.',
      puntos: [
        'C’est un levier qui tourne : le rayon de la roue est le bras de l’effort et celui de l’axe, le bras de la charge.',
        'Avantage mécanique = rayon de la roue ÷ rayon de l’axe.',
        'À l’inverse (entraîner l’axe pour faire tourner la roue), on gagne en vitesse : c’est ainsi que marchent les roues d’une voiture.',
      ],
      ejemplos: 'Volant de voiture, poignée de porte, tournevis, treuil de puits, moulin.',
    },
    tornillo: {
      nombre: 'Vis',
      resumen: 'Un plan incliné enroulé autour d’un cylindre. Chaque tour la fait avancer d’une petite distance : le pas du filetage.',
      puntos: [
        'En un tour, votre main parcourt un cercle entier (2π × bras) et la vis n’avance que d’un pas.',
        'Avantage mécanique = 2π × bras ÷ pas : avec un bras de 20 cm et un pas de 2 mm, la force est multipliée plus de 600 fois.',
        'Le frottement réel en mange une bonne partie, et c’est pourquoi une vis ne se desserre pas toute seule.',
      ],
      ejemplos: 'Presses et étaux, crics de voiture, couvercles de bocaux, tire-bouchons, vis à bois.',
    },
    cuna: {
      nombre: 'Coin',
      resumen: 'Deux plans inclinés dos à dos. Il transforme un coup vers le bas en forces sur les côtés qui écartent ou coupent.',
      puntos: [
        'Plus il est affûté (angle petit), plus il pousse sur les côtés pour un même coup.',
        'En échange, il doit entrer davantage pour ouvrir autant.',
        'Avantage mécanique ≈ longueur ÷ épaisseur du coin.',
      ],
      ejemplos: 'Hache, couteau, ciseau à bois, clou, cale de porte, la proue d’un bateau.',
    },
    engranajes: {
      nombre: 'Engrenages',
      resumen: 'Des roues dentées qui se poussent dent contre dent. Elles transmettent la rotation et changent sa vitesse, sa force et son sens.',
      puntos: [
        'Deux engrenages qui s’engrènent tournent en sens contraires.',
        'Rapport = dents de la roue menée ÷ dents de la menante : de 12 à 36 dents, elle tourne 3 fois moins vite avec 3 fois plus de force (couple).',
        'Sur deux étages, les rapports se multiplient : 3 × 3 = 9 fois moins vite.',
        'Les engrenages sur le même axe tournent ensemble : c’est ainsi qu’on enchaîne les étages.',
      ],
      ejemplos: 'Horloges, batteurs, boîtes de vitesses, perceuses, éoliennes.',
    },
    banda: {
      nombre: 'Transmission par courroie',
      resumen: 'Deux poulies reliées par une courroie. Elle transmet la rotation à un axe éloigné, dans le même sens.',
      puntos: [
        'La courroie avance à la même vitesse sur les deux poulies, donc la petite fait plus de tours.',
        'Rapport = rayon de la poulie menée ÷ rayon de la menante.',
        'Si la charge se bloque, la courroie patine au lieu de casser quelque chose.',
      ],
      ejemplos: 'Lave-linge, moteurs de voiture (courroie d’alternateur), ventilateurs industriels, tours.',
    },
    piston: {
      nombre: 'Bielle et piston',
      resumen: 'La bielle relie un vilebrequin qui tourne à un piston qui monte et descend. Elle transforme la rotation en va-et-vient, ou l’inverse.',
      puntos: [
        'À chaque tour, le piston parcourt le double du rayon du vilebrequin : c’est la course.',
        'Dans un moteur, l’explosion pousse le piston et la bielle fait tourner le vilebrequin.',
        'Un volant lourd garde l’élan pour passer les points morts (en haut et en bas).',
      ],
      ejemplos: 'Moteurs de voiture et de moto, compresseurs, machines à coudre, la locomotive à vapeur.',
    },
    leva: {
      nombre: 'Came',
      resumen: 'Une pièce profilée (ici un disque excentré) qui, en tournant, pousse un suiveur vers le haut et vers le bas.',
      puntos: [
        'La forme de la came décide du mouvement : quand il monte, de combien et combien de temps il reste en haut.',
        'Avec un disque excentré, le suiveur monte et descend du double de l’excentricité.',
        'Dans un moteur, les cames ouvrent et ferment les soupapes au bon moment.',
      ],
      ejemplos: 'Arbre à cames d’un moteur, jouets mécaniques (automates), boîtes à musique, machines à coudre.',
    },
    bicicleta: {
      nombre: 'Vélo',
      resumen: 'Vos jambes font tourner les pédales ; le grand plateau transmet la rotation par la chaîne au petit pignon de la roue arrière.',
      puntos: [
        'Plateau de 44 et pignon de 16 : chaque tour de pédale donne 44 ÷ 16 = 2,75 tours de roue.',
        'À 60 tours de pédale par minute et avec des roues de 68 cm, vous roulez à environ 21 km/h.',
        'Les vitesses mettent de plus grands pignons pour monter (plus de force) ou de plus petits pour aller vite.',
        'Le cadre en triangles est rigide et léger.',
      ],
      ejemplos: 'Essayez dans le constructeur : changez les dents du pignon et regardez les tr/min et la vitesse changer.',
    },
    moto: {
      nombre: 'Moto',
      resumen: 'Un moteur à piston fait tourner le vilebrequin ; une chaîne porte cette rotation jusqu’à la roue arrière.',
      puntos: [
        'Le piston monte et descend ; la bielle transforme ce va-et-vient en rotation du vilebrequin.',
        'Le moteur tourne très vite (ici 1500 tr/min) avec peu de force : la chaîne de 15 à 45 dents le réduit 3 fois.',
        'Une vraie moto a aussi une boîte de vitesses et un embrayage entre le moteur et la chaîne.',
        'L’animation est au ralenti : à vitesse réelle, on ne verrait pas le piston.',
      ],
      ejemplos: 'Motos, scooters, quads et tondeuses utilisent la même idée.',
    },
  },
  piezas: {
    motor: ['Moteur', 'Donne la rotation : vous choisissez les tours par minute et le sens.'],
    manivela: ['Manivelle ou pédale', 'Un bras qu’on tourne à la main ou au pied. Il met aussi le train en marche.'],
    engranaje: ['Engrenage', 'Roue dentée. Elle s’engrène avec une autre de sa couche si leurs bords se touchent, et tourne en sens inverse.'],
    catarina: ['Pignon', 'Roue dentée pour chaîne, comme le plateau et le pignon d’un vélo.'],
    polea: ['Poulie', 'Roue à gorge pour une courroie.'],
    rueda: ['Roue', 'Roue avec pneu. Elle peut porter une courroie ou s’appuyer au sol avec une autre roue.'],
    piston: ['Bielle et piston', 'Transforme la rotation de son axe en montée et descente.'],
    leva: ['Came', 'Disque excentré qui pousse un suiveur vers le haut et vers le bas.'],
    helice: ['Hélice', 'Des pales qui poussent l’air en tournant.'],
    barra: ['Barre', 'Pièce fixe pour faire le cadre ou la structure. Elle ne tourne pas.'],
  },
  enlaces: {
    cadena: ['Chaîne', 'Relie deux pignons : ils tournent dans le même sens et le rapport est celui de leurs dents.'],
    banda: ['Courroie', 'Relie deux poulies ou roues : elles tournent dans le même sens et le rapport est celui de leurs rayons.'],
    suelo: ['Sol', 'Deux roues posées sur le même sol avancent ensemble, comme celles d’un vélo.'],
  },
}
