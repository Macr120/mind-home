import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Leva',
      resumen: 'Una barra rigida che ruota su un punto d’appoggio (il fulcro). Scambia forza con distanza: spingi meno, ma più a lungo.',
      puntos: [
        'Contano i bracci: la distanza dal fulcro alla tua mano e dal fulcro al carico.',
        'Forza × braccio dello sforzo = carico × braccio del carico. Se il tuo braccio è lungo il doppio, serve metà forza.',
        'Primo genere: fulcro in mezzo (altalena). Secondo: carico in mezzo (carriola). Terzo: sforzo in mezzo (pinzette): perde forza ma guadagna rapidità.',
        'Niente è gratis: ciò che risparmi in forza lo paghi in percorso.',
      ],
      ejemplos: 'Altalena a bilico, forbici, carriola, schiaccianoci, apribottiglie, pinzette, il tuo avambraccio.',
    },
    plano: {
      nombre: 'Piano inclinato',
      resumen: 'Una rampa: spingere qualcosa su una pendenza richiede meno forza che sollevarlo dritto, in cambio di un percorso più lungo.',
      puntos: [
        'Senza attrito, la forza è il peso per il seno dell’angolo: meno pendenza, meno forza.',
        'La rampa è più lunga dell’altezza: il vantaggio meccanico è lunghezza ÷ altezza.',
        'Il lavoro (forza × distanza) è lo stesso con o senza rampa: lo distribuisci solo su più metri.',
      ],
      ejemplos: 'Rampe per sedie a rotelle, strade a tornanti in montagna, la rampa di un camion per traslochi.',
    },
    poleas: {
      nombre: 'Carrucole',
      resumen: 'Ruote con una corda. Una carrucola fissa cambia solo la direzione della forza; quelle mobili la dividono tra più tratti di corda.',
      puntos: [
        'Conta i tratti di corda che reggono il carico: la forza si divide tra loro.',
        'Con 4 tratti sollevi 80 kg con la forza di 20 kg.',
        'Il prezzo: per alzare il carico di 1 m tiri tanti metri di corda quanti sono i tratti.',
      ],
      ejemplos: 'Gru da cantiere, ascensori, l’albero di una barca a vela, stendibiancheria e pozzi.',
    },
    ruedaEje: {
      nombre: 'Ruota e asse',
      resumen: 'Una ruota grande fissata a un asse sottile che girano insieme. Girare la ruota con poca forza dà molta forza sull’asse.',
      puntos: [
        'È una leva che gira: il raggio della ruota è il braccio dello sforzo e quello dell’asse il braccio del carico.',
        'Vantaggio meccanico = raggio della ruota ÷ raggio dell’asse.',
        'Al contrario (spingere l’asse per muovere la ruota) si guadagna velocità: così funzionano le ruote di un’auto.',
      ],
      ejemplos: 'Volante dell’auto, pomello della porta, cacciavite, argano del pozzo, mulino.',
    },
    tornillo: {
      nombre: 'Vite',
      resumen: 'Un piano inclinato avvolto attorno a un cilindro. Ogni giro la fa avanzare di poco: il passo della filettatura.',
      puntos: [
        'In un giro la tua mano percorre un cerchio intero (2π × braccio) e la vite avanza solo di un passo.',
        'Vantaggio meccanico = 2π × braccio ÷ passo: con un braccio di 20 cm e un passo di 2 mm la forza si moltiplica oltre 600 volte.',
        'L’attrito reale se ne mangia buona parte, ed è per questo che una vite non si allenta da sola.',
      ],
      ejemplos: 'Presse e morse, cric dell’auto, coperchi dei barattoli, cavatappi, viti da legno.',
    },
    cuna: {
      nombre: 'Cuneo',
      resumen: 'Due piani inclinati schiena contro schiena. Trasforma un colpo verso il basso in forze laterali che separano o tagliano.',
      puntos: [
        'Più è affilato (angolo minore), più forza laterale dà con lo stesso colpo.',
        'In cambio deve entrare di più per aprire lo stesso.',
        'Vantaggio meccanico ≈ lunghezza ÷ spessore del cuneo.',
      ],
      ejemplos: 'Ascia, coltello, scalpello, chiodo, fermaporta, la prua di una nave.',
    },
    engranajes: {
      nombre: 'Ingranaggi',
      resumen: 'Ruote dentate che si spingono dente a dente. Trasmettono la rotazione e ne cambiano velocità, forza e verso.',
      puntos: [
        'Due ingranaggi che ingranano girano in versi opposti.',
        'Rapporto = denti della condotta ÷ denti della motrice: da 12 a 36 denti gira 3 volte più piano con 3 volte più forza (coppia).',
        'In due stadi i rapporti si moltiplicano: 3 × 3 = 9 volte più piano.',
        'Ingranaggi sullo stesso asse girano insieme: così si concatenano gli stadi.',
      ],
      ejemplos: 'Orologi, sbattitori, cambi, trapani, mulini a vento.',
    },
    banda: {
      nombre: 'Trasmissione a cinghia',
      resumen: 'Due pulegge unite da una cinghia. Porta la rotazione a un asse lontano, nello stesso verso.',
      puntos: [
        'La cinghia scorre alla stessa velocità su entrambe le pulegge, quindi la piccola fa più giri.',
        'Rapporto = raggio della puleggia condotta ÷ raggio della motrice.',
        'Se il carico si blocca, la cinghia slitta invece di rompere qualcosa.',
      ],
      ejemplos: 'Lavatrici, motori d’auto (cinghia dell’alternatore), ventilatori industriali, torni.',
    },
    piston: {
      nombre: 'Biella e pistone',
      resumen: 'La biella unisce un albero a gomiti che gira a un pistone che sale e scende. Trasforma la rotazione in va e vieni, o viceversa.',
      puntos: [
        'A ogni giro il pistone percorre il doppio del raggio della manovella: è la corsa.',
        'In un motore lo scoppio spinge il pistone e la biella fa girare l’albero a gomiti.',
        'Un volano pesante conserva lo slancio per superare i punti morti (sopra e sotto).',
      ],
      ejemplos: 'Motori di auto e moto, compressori, macchine da cucire, la locomotiva a vapore.',
    },
    leva: {
      nombre: 'Camma',
      resumen: 'Un pezzo sagomato (qui un disco eccentrico) che girando spinge una punteria su e giù.',
      puntos: [
        'La forma della camma decide il movimento: quando sale, quanto e per quanto resta su.',
        'Con un disco eccentrico la punteria sale e scende del doppio dell’eccentricità.',
        'In un motore le camme aprono e chiudono le valvole al momento giusto.',
      ],
      ejemplos: 'Albero a camme di un motore, giocattoli meccanici (automi), carillon, macchine da cucire.',
    },
    bicicleta: {
      nombre: 'Bicicletta',
      resumen: 'Le gambe fanno girare i pedali; la corona grande passa la rotazione con la catena al pignone piccolo della ruota posteriore.',
      puntos: [
        'Corona da 44 e pignone da 16: ogni pedalata dà 44 ÷ 16 = 2,75 giri di ruota.',
        'A 60 pedalate al minuto e con ruote da 68 cm vai a circa 21 km/h.',
        'Il cambio mette pignoni più grandi per salire (più forza) o più piccoli per correre.',
        'Il telaio a triangoli è rigido e leggero.',
      ],
      ejemplos: 'Prova nel costruttore: cambia i denti del pignone e guarda come cambiano giri e velocità.',
    },
    moto: {
      nombre: 'Moto',
      resumen: 'Un motore a pistone fa girare l’albero a gomiti; una catena porta la rotazione alla ruota posteriore.',
      puntos: [
        'Il pistone sale e scende; la biella trasforma quel va e vieni in rotazione dell’albero.',
        'Il motore gira molto veloce (qui 1500 giri/min) con poca forza: la catena da 15 a 45 denti lo riduce 3 volte.',
        'Una moto vera ha anche cambio e frizione tra motore e catena.',
        'L’animazione è al rallentatore: a velocità reale non vedresti il pistone.',
      ],
      ejemplos: 'Moto, scooter, quad e tosaerba usano la stessa idea.',
    },
  },
  piezas: {
    motor: ['Motore', 'Dà la rotazione: scegli i giri al minuto e il verso.'],
    manivela: ['Manovella o pedale', 'Un braccio che si gira con la mano o il piede. Mette anche in moto il treno.'],
    engranaje: ['Ingranaggio', 'Ruota dentata. Ingrana con un’altra del suo strato se i bordi si toccano, e gira al contrario.'],
    catarina: ['Pignone', 'Ruota dentata per catena, come la corona e il pignone di una bici.'],
    polea: ['Puleggia', 'Ruota con gola per una cinghia.'],
    rueda: ['Ruota', 'Ruota con pneumatico. Può portare una cinghia o poggiare a terra insieme a un’altra ruota.'],
    piston: ['Biella e pistone', 'Trasforma la rotazione del suo asse in un su e giù.'],
    leva: ['Camma', 'Disco eccentrico che spinge una punteria su e giù.'],
    helice: ['Elica', 'Pale che spingono l’aria girando.'],
    barra: ['Barra', 'Pezzo fisso per fare il telaio o la struttura. Non gira.'],
  },
  enlaces: {
    cadena: ['Catena', 'Unisce due pignoni: girano nello stesso verso e il rapporto è quello dei denti.'],
    banda: ['Cinghia', 'Unisce due pulegge o ruote: girano nello stesso verso e il rapporto è quello dei raggi.'],
    suelo: ['Suolo', 'Due ruote appoggiate allo stesso suolo avanzano insieme, come quelle di una bici.'],
  },
}
