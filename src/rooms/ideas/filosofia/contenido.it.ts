import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'Le grandi domande',
    conocer: 'Conoscere e ragionare',
    etica: 'Etica e società',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'Che cos\'è la filosofia?',
      teoria: [
        'Filosofia significa «amore per la sapienza». Nacque quando, invece di spiegare il mondo con i miti, alcuni pensatori cominciarono a cercare ragioni: in Grecia, intorno al VI secolo a.C., Talete di Mileto propose che tutto derivasse dall\'acqua. Più o meno nello stesso periodo, Confucio in Cina e il Buddha in India riflettevano su come vivere.',
        'Socrate non scrisse nulla, ma cambiò il modo di pensare: faceva domande, e poi altre domande, finché mostrava che ciò che credevamo di sapere non era affatto chiaro (metodo socratico). «So di non sapere» riassume il suo punto di partenza. Il suo allievo Platone fondò l\'Accademia, e Aristotele, allievo di Platone, il Liceo.',
        'La filosofia si divide in rami: la metafisica si chiede che cosa esiste; l\'epistemologia, che cosa possiamo conoscere; la logica, come ragionare bene; l\'etica, come dobbiamo agire; l\'estetica, che cos\'è la bellezza; e la filosofia politica, come organizzare la società.',
      ],
      ejemplo: {
        enunciado: 'Qualcuno dice: «Essere coraggiosi significa non avere paura». Come risponderebbe Socrate?',
        pasos: [
          { texto: 'Con una domanda: «E chi non ha paura perché non vede il pericolo è coraggioso o imprudente?».' },
          { texto: 'La definizione si rivela incompleta e va affinata: forse coraggioso è chi agisce bene NONOSTANTE la paura.' },
        ],
      },
      preguntas: [
        { p: 'Che cosa significa «filosofia»?', o: ['Amore per la sapienza', 'Scienza dei numeri', 'Studio degli dèi', 'Arte del parlare'], c: 0 },
        { p: 'Che cosa caratterizza il metodo socratico?', o: ['Fare domande per esaminare ciò che crediamo di sapere', 'Scrivere lunghi trattati', 'Fare esperimenti di laboratorio', 'Ripetere ciò che dicono i saggi'], c: 0 },
        { p: 'Chi fondò l\'Accademia?', o: ['Platone', 'Socrate', 'Talete', 'Confucio'], c: 0 },
        { p: 'Chi fu allievo di Platone e fondò il Liceo?', o: ['Aristotele', 'Socrate', 'Cartesio', 'Kant'], c: 0 },
        { p: 'Quale ramo della filosofia studia come dobbiamo agire?', o: ['L\'etica', 'La logica', 'L\'estetica', 'La metafisica'], c: 0 },
        { p: 'Che cosa si chiede l\'epistemologia?', o: ['Che cosa possiamo conoscere e come', 'Che cos\'è il bello', 'Come si governa un paese', 'Quanto è grande l\'universo'], c: 0 },
        { p: 'Che cosa cambiò quando nacque la filosofia in Grecia?', o: ['Si cercarono ragioni invece dei miti', 'Si smise di pensare alla natura', 'Si proibirono le domande', 'Si inventò la scrittura'], c: 0 },
        { p: 'Quale pensatore cinese rifletté sulla virtù e sulla società nel VI secolo a.C.?', o: ['Confucio', 'Platone', 'Kant', 'Cartesio'], c: 0 },
      ],
      fechas: [
        { t: 'Talete di Mileto predice un\'eclissi', a: -585 },
        { t: 'Muore Socrate', a: -399 },
        { t: 'Platone fonda l\'Accademia', a: -387 },
        { t: 'Aristotele fonda il Liceo', a: -335 },
        { t: 'Agostino d\'Ippona scrive le Confessioni', a: 397 },
        { t: 'Cartesio pubblica il Discorso sul metodo', a: 1637 },
        { t: 'Kant pubblica la Critica della ragion pura', a: 1781 },
        { t: 'Simone de Beauvoir pubblica Il secondo sesso', a: 1949 },
        { t: 'Rawls pubblica Una teoria della giustizia', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'La mente e la coscienza',
      teoria: [
        'Il problema mente-corpo si chiede come pensieri e sentimenti siano legati al corpo e al cervello. Cartesio sostenne il dualismo: mente e corpo sarebbero due sostanze distinte, una che pensa e l\'altra che occupa spazio.',
        'Il materialismo (o fisicalismo) sostiene che la mente è ciò che fa il cervello: non esiste altro che materia. Il funzionalismo definisce gli stati mentali in base a ciò che fanno, non a ciò di cui sono fatti, e per questo lascia aperta la possibilità che una macchina pensi.',
        'Il «problema difficile» della coscienza si chiede perché esista l\'esperienza soggettiva, «che effetto fa» vedere il rosso. Alan Turing propose di giudicare se una macchina pensa dal fatto che la sua conversazione sia indistinguibile da quella di una persona: il test di Turing, oggi di nuovo al centro del dibattito con l\'intelligenza artificiale.',
      ],
      ejemplo: {
        enunciado: 'Un chatbot conversa come una persona. Secondo il test di Turing, pensa? Che cosa obietterebbe un critico?',
        pasos: [
          { texto: 'Per Turing, se non riusciamo a distinguerlo da una persona, abbiamo la stessa ragione per dire che pensa.' },
          { texto: 'Un critico risponderebbe che imitare una conversazione non prova che ci sia comprensione né esperienza soggettiva.' },
        ],
      },
      preguntas: [
        { p: 'Che cosa si chiede il problema mente-corpo?', o: ['Come sono legati la mente e il corpo', 'Quanto pesa il cervello', 'Perché sogniamo', 'Come si impara una lingua'], c: 0 },
        { p: 'Che cosa sostenne Cartesio?', o: ['Il dualismo: mente e corpo sono sostanze distinte', 'Che la mente non esiste', 'Che tutto è acqua', 'Che le macchine pensano'], c: 0 },
        { p: 'Che cosa sostiene il materialismo sulla mente?', o: ['Che è ciò che fa il cervello', 'Che è un\'anima immortale', 'Che sta fuori dal corpo', 'Che non si può studiare'], c: 0 },
        { p: 'Come definisce il funzionalismo uno stato mentale?', o: ['In base a ciò che fa, non a ciò di cui è fatto', 'In base al peso', 'In base al colore', 'In base all\'età della persona'], c: 0 },
        { p: 'Che cos\'è il «problema difficile» della coscienza?', o: ['Perché esiste l\'esperienza soggettiva', 'Come memorizzare più in fretta', 'Quanti neuroni ci sono', 'Perché dimentichiamo'], c: 0 },
        { p: 'Che cosa propone il test di Turing?', o: ['Giudicare se una macchina pensa dal fatto che la sua conversazione sembri umana', 'Misurare l\'intelligenza con i numeri', 'Verificare se una macchina prova dolore', 'Contare le parole di un testo'], c: 0 },
        { p: 'Quale teoria lascia aperta la possibilità che una macchina abbia una mente?', o: ['Il funzionalismo', 'Il dualismo delle sostanze', 'Il mito', 'Nessuna'], c: 0 },
        { p: 'Quale critica si muove al test di Turing?', o: ['Imitare una conversazione non prova la comprensione', 'È troppo difficile da fare', 'Vale solo per gli animali', 'Non usa domande'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Libertà e determinismo',
      teoria: [
        'Il determinismo sostiene che tutto ciò che accade, comprese le nostre decisioni, è causato da ciò che è successo prima e dalle leggi della natura. Se fosse così, avremmo potuto agire diversamente?',
        'I libertari credono che siamo davvero liberi e che il determinismo sia falso, almeno per le nostre decisioni. I compatibilisti, come David Hume, sostengono che libertà e determinismo non sono in conflitto: sei libero se agisci secondo i tuoi desideri e nessuno ti costringe, anche se quei desideri hanno delle cause.',
        'L\'esistenzialismo, con Jean-Paul Sartre, ha messo la libertà al centro: «siamo condannati a essere liberi», perché anche non scegliere è una scelta, e siamo responsabili di ciò che facciamo di noi stessi. La questione conta nella vita reale: da essa dipende come intendiamo la responsabilità e la pena.',
      ],
      ejemplo: {
        enunciado: 'Anna sceglie il tè invece del caffè perché ne ha voglia. La sua scelta ha delle cause (gusti, abitudini). È libera?',
        pasos: [
          { texto: 'Un compatibilista direbbe di sì: agisce secondo il proprio desiderio e nessuno la costringe.' },
          { texto: 'Un determinista rigido risponderebbe che, date le cause, non poteva scegliere altro; un libertario, che invece poteva.' },
        ],
      },
      preguntas: [
        { p: 'Che cosa sostiene il determinismo?', o: ['Che tutto, decisioni comprese, ha cause precedenti', 'Che tutto accade per caso', 'Che siamo del tutto liberi', 'Che il futuro non esiste'], c: 0 },
        { p: 'Che cosa affermano i compatibilisti?', o: ['Che libertà e determinismo possono convivere', 'Che nessuno è libero', 'Che tutto è caso', 'Che le leggi della natura non esistono'], c: 0 },
        { p: 'Quale filosofo è un compatibilista classico?', o: ['David Hume', 'Platone', 'Talete', 'Confucio'], c: 0 },
        { p: 'Che cosa credono i libertari sulla libertà?', o: ['Che siamo davvero liberi e il determinismo è falso', 'Che non esiste', 'Che solo i re sono liberi', 'Che dipende dal denaro'], c: 0 },
        { p: '«Siamo condannati a essere liberi» è un\'idea di…', o: ['Sartre', 'Aristotele', 'Hume', 'Cartesio'], c: 0 },
        { p: 'Per un compatibilista, quando sei libero?', o: ['Quando agisci secondo i tuoi desideri senza costrizioni', 'Mai', 'Solo se le tue azioni non hanno cause', 'Solo quando dormi'], c: 0 },
        { p: 'Perché il dibattito sulla libertà è importante?', o: ['Influisce su come intendiamo la responsabilità', 'Non ha alcuna conseguenza', 'Conta solo in matematica', 'Riguarda solo il clima'], c: 0 },
        { p: 'Secondo Sartre, non scegliere è…', o: ['Anche quella una scelta', 'Un modo per non essere responsabili', 'Impossibile', 'La cosa più libera'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Ragionare bene: la logica',
      teoria: [
        'Un argomento ha delle premesse (le ragioni) e una conclusione. In un argomento deduttivo, se le premesse sono vere la conclusione deve esserlo: «Tutti gli uomini sono mortali; Socrate è un uomo; dunque Socrate è mortale». Questo schema si chiama sillogismo e lo studiò Aristotele.',
        'Un argomento è valido se la sua forma garantisce la conclusione, anche quando le premesse sono false: «tutti i pesci volano; Nemo è un pesce; dunque Nemo vola» è valido ma falso. È solido (o corretto) quando, in più, le premesse sono vere.',
        'L\'induzione generalizza a partire da casi: «tutti i cigni che ho visto sono bianchi, dunque tutti lo sono». È utile ma non dà certezza: in Australia ci sono cigni neri. Così ragionano molte scienze, sempre pronte a correggersi.',
      ],
      ejemplo: {
        enunciado: '«Se piove, il terreno si bagna. Il terreno è bagnato. Dunque è piovuto.» È valido?',
        pasos: [
          { texto: 'No: il terreno può essere bagnato per un\'altra causa, per esempio un irrigatore.' },
          { texto: 'È la fallacia dell\'affermazione del conseguente. Valido sarebbe: «piove, dunque il terreno si bagna».' },
        ],
      },
      preguntas: [
        { p: 'Che cosa sono le premesse di un argomento?', o: ['Le ragioni che sostengono la conclusione', 'La conclusione', 'Il titolo', 'Le domande'], c: 0 },
        { p: 'In un argomento deduttivo valido con premesse vere, la conclusione è…', o: ['Necessariamente vera', 'Probabilmente falsa', 'Sempre dubbia', 'Irrilevante'], c: 0 },
        { p: 'Chi studiò il sillogismo?', o: ['Aristotele', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '«Tutti i pesci volano; Nemo è un pesce; dunque Nemo vola» è…', o: ['Valido ma non solido', 'Solido', 'Non valido', 'Induttivo'], c: 0, x: 'La forma è corretta (valido), ma una premessa è falsa, quindi non è solido.' },
        { p: 'Che cos\'è l\'induzione?', o: ['Generalizzare a partire da casi osservati', 'Dedurre con certezza assoluta', 'Inventare premesse', 'Negare la conclusione'], c: 0 },
        { p: 'Che cosa insegna l\'esempio dei cigni neri?', o: ['L\'induzione non dà certezza', 'Tutti i cigni sono bianchi', 'La deduzione sbaglia sempre', 'I cigni non esistono'], c: 0 },
        { p: '«Se piove, il terreno si bagna; è bagnato; dunque è piovuto» è…', o: ['Una fallacia: affermazione del conseguente', 'Un argomento valido', 'Un sillogismo corretto', 'Un\'induzione perfetta'], c: 0 },
        { p: 'Un argomento è solido quando…', o: ['È valido e le sue premesse sono vere', 'È lungo', 'Convince la maggioranza', 'Usa parole tecniche'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'Che cosa possiamo sapere?',
      teoria: [
        'Da Platone in poi, la conoscenza è stata definita come credenza vera e giustificata: non basta indovinare per caso, servono buone ragioni. L\'epistemologia studia che cosa conta come buona ragione.',
        'I razionalisti, come Cartesio, si fidavano della ragione: dubitando di tutto, arrivò a qualcosa di indubitabile, «penso, dunque sono». Gli empiristi, come John Locke e David Hume, sostenevano che ogni conoscenza viene dall\'esperienza: la mente parte come un foglio bianco.',
        'Immanuel Kant cercò di unire le due posizioni: la conoscenza comincia con l\'esperienza, ma la mente la ordina con forme proprie, come lo spazio, il tempo e la causalità. Lo scetticismo, dal canto suo, ci ricorda che possiamo sbagliare e che conviene rivedere le nostre certezze.',
      ],
      ejemplo: {
        enunciado: 'Guardi un orologio fermo che, per caso, segna l\'ora esatta. Sai che ore sono?',
        pasos: [
          { texto: 'La tua credenza è vera e sembra giustificata, perché hai guardato un orologio.' },
          { texto: 'Ma hai indovinato per fortuna: molti filosofi direbbero che non è conoscenza. Casi come questo mettono alla prova la definizione classica.' },
        ],
      },
      preguntas: [
        { p: 'Come è stata definita classicamente la conoscenza?', o: ['Credenza vera e giustificata', 'Qualsiasi opinione', 'Ciò che dice la maggioranza', 'Ciò che si sente'], c: 0 },
        { p: '«Penso, dunque sono» è di…', o: ['Cartesio', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: 'Che cosa sostengono gli empiristi?', o: ['Che ogni conoscenza viene dall\'esperienza', 'Che nasciamo sapendo tutto', 'Che la ragione non serve', 'Che nulla esiste'], c: 0 },
        { p: 'Di che cosa si fidavano i razionalisti?', o: ['Della ragione', 'Solo dei sensi', 'Della tradizione', 'Del caso'], c: 0 },
        { p: 'Quale filosofo cercò di unire razionalismo ed empirismo?', o: ['Kant', 'Socrate', 'Talete', 'Sartre'], c: 0 },
        { p: 'L\'immagine della mente come «foglio bianco» appartiene…', o: ['All\'empirismo', 'Al razionalismo', 'All\'esistenzialismo', 'All\'utilitarismo'], c: 0 },
        { p: 'Che cosa apporta lo scetticismo?', o: ['Ricordarci che possiamo sbagliare', 'Certezza assoluta', 'Rifiutare ogni domanda', 'Credere a tutto ciò che si sente'], c: 0 },
        { p: 'Indovinare l\'ora con un orologio fermo mostra che…', o: ['Una credenza vera può non essere conoscenza', 'Gli orologi non servono', 'Tutto è conoscenza', 'Il tempo non esiste'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Filosofia della scienza',
      teoria: [
        'La filosofia della scienza si chiede che cosa rende scientifica una teoria. Francesco Bacone sostenne che bisogna osservare e sperimentare invece di fidarsi dell\'autorità: è l\'origine del metodo sperimentale.',
        'Karl Popper propose il criterio di falsificabilità: una teoria è scientifica se potrebbe essere dimostrata falsa da qualche osservazione. «Tutti i metalli si dilatano col calore» è falsificabile; «qualcosa di misterioso guida il nostro destino» non lo è. Per Popper la scienza avanza mettendo alla prova le sue teorie e cercando di confutarle.',
        'Thomas Kuhn descrisse come la scienza lavori all\'interno di un paradigma, un quadro condiviso, finché le anomalie si accumulano e arriva una rivoluzione scientifica, come il passaggio dal modello di Tolomeo, con la Terra al centro, a quello di Copernico.',
      ],
      ejemplo: {
        enunciado: '«Questo braccialetto migliora la tua energia in modi che nessuno strumento può misurare.» È un\'affermazione scientifica?',
        pasos: [
          { texto: 'Non esiste alcuna osservazione possibile che possa dimostrare che è falsa.' },
          { texto: 'Secondo Popper non è falsificabile, e quindi non è scientifica, anche se si presenta con parole tecniche.' },
        ],
      },
      preguntas: [
        { p: 'Che cos\'è la falsificabilità secondo Popper?', o: ['Che una teoria possa essere dimostrata falsa da qualche osservazione', 'Che una teoria sia falsa', 'Che nessuno la capisca', 'Che sia molto antica'], c: 0 },
        { p: 'Quale di queste affermazioni è falsificabile?', o: ['Tutti i metalli si dilatano col calore', 'Una forza invisibile e non rilevabile ci guida', 'Il destino è già scritto', 'Tutto succede per un motivo'], c: 0 },
        { p: 'Che cos\'è un paradigma per Kuhn?', o: ['Un quadro condiviso all\'interno del quale lavora la scienza', 'Un esperimento fallito', 'Una legge fisica', 'Un libro di testo'], c: 0 },
        { p: 'Quale esempio di rivoluzione scientifica è classico?', o: ['Da Tolomeo a Copernico', 'Dalla ruota al carro', 'Dalla carta allo schermo', 'Dal latino all\'italiano'], c: 0 },
        { p: 'Che cosa sostenne Francesco Bacone?', o: ['Osservare e sperimentare invece di fidarsi dell\'autorità', 'Fidarsi solo degli antichi', 'Non fare esperimenti', 'Che la scienza è impossibile'], c: 0 },
        { p: 'Per Popper, la scienza avanza…', o: ['Cercando di confutare le sue teorie', 'Confermando sempre le stesse cose', 'Ignorando i dati', 'Per votazione'], c: 0 },
        { p: 'Che cosa provoca una rivoluzione scientifica secondo Kuhn?', o: ['L\'accumularsi di anomalie', 'Un cambio di governo', 'La moda', 'Il puro caso'], c: 0 },
        { p: 'Un\'affermazione che nessuna osservazione potrebbe confutare è, secondo Popper…', o: ['Non scientifica', 'La più scientifica', 'Sempre vera', 'Una legge'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Teorie etiche',
      teoria: [
        'L\'utilitarismo, di Jeremy Bentham e John Stuart Mill, giudica le azioni dalle loro conseguenze: è giusto ciò che produce il maggior benessere per il maggior numero di persone.',
        'L\'etica deontologica di Immanuel Kant giudica le azioni in base al dovere, non ai risultati. Il suo imperativo categorico chiede di agire solo secondo regole che potresti volere che tutti seguissero, e di trattare le persone sempre come fini, mai solo come mezzi.',
        'L\'etica della virtù, di Aristotele, si chiede che tipo di persona vuoi essere: virtù come il coraggio o la generosità sono un giusto mezzo tra due estremi e si acquisiscono con la pratica, in vista di una vita piena (eudaimonia).',
      ],
      ejemplo: {
        enunciado: 'È giusto mentire a un amico per non ferire i suoi sentimenti? Che cosa direbbe ciascuna teoria?',
        pasos: [
          { texto: 'Un utilitarista valuterebbe le conseguenze: se la bugia evita un danno maggiore, potrebbe essere giustificata.' },
          { texto: 'Kant direbbe di no: non potresti volere che tutti mentissero. Aristotele cercherebbe il giusto mezzo tra crudeltà e inganno: dire la verità con tatto.' },
        ],
      },
      preguntas: [
        { p: 'Come giudica le azioni l\'utilitarismo?', o: ['Dalle loro conseguenze', 'Solo dall\'intenzione', 'Dalla tradizione', 'Dalla legge'], c: 0 },
        { p: 'Chi sono autori utilitaristi?', o: ['Bentham e Mill', 'Platone e Socrate', 'Kant e Cartesio', 'Popper e Kuhn'], c: 0 },
        { p: 'Su che cosa si basa l\'etica di Kant?', o: ['Sul dovere', 'Sul piacere', 'Sul risultato', 'Sulla maggioranza'], c: 0 },
        { p: 'Trattare le persone come fini e mai solo come mezzi è un\'idea di…', o: ['Kant', 'Bentham', 'Aristotele', 'Hume'], c: 0 },
        { p: 'Per Aristotele, la virtù è…', o: ['Un giusto mezzo tra due estremi', 'Fare sempre ciò che dice la legge', 'Cercare il massimo piacere', 'Obbedire senza pensare'], c: 0 },
        { p: 'Come si acquisiscono le virtù secondo Aristotele?', o: ['Con la pratica', 'Alla nascita', 'Leggendo un libro', 'Per sorteggio'], c: 0 },
        { p: 'Il coraggio è il giusto mezzo tra…', o: ['Viltà e temerarietà', 'Gioia e tristezza', 'Ricchezza e povertà', 'Giorno e notte'], c: 0 },
        { p: '«Il maggior benessere per il maggior numero» riassume…', o: ['L\'utilitarismo', 'La deontologia', 'L\'etica della virtù', 'Lo scetticismo'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Giustizia e società',
      teoria: [
        'Le teorie del contratto sociale spiegano lo Stato come un accordo tra persone. Thomas Hobbes pensava che senza Stato la vita sarebbe «solitaria, povera, brutale e breve», e che accettiamo un potere forte in cambio di sicurezza. John Locke difese i diritti naturali alla vita, alla libertà e alla proprietà, che il governo deve proteggere.',
        'Jean-Jacques Rousseau parlò di «volontà generale»: le leggi legittime sono quelle che il popolo dà a sé stesso. Queste idee ispirarono le rivoluzioni e le democrazie moderne.',
        'Nel Novecento, John Rawls propose il velo d\'ignoranza: scegliere le regole di una società senza sapere quale posto vi occuperesti (ricco o povero, sano o malato). Così, diceva, sceglieremmo regole giuste per tutti. Robert Nozick, invece, sostenne che è giusto rispettare la proprietà acquisita legittimamente.',
      ],
      ejemplo: {
        enunciado: 'Devi progettare il sistema sanitario di un paese senza sapere se sarai ricco o povero. Che cosa faresti?',
        pasos: [
          { texto: 'È l\'esperimento mentale del velo d\'ignoranza di Rawls.' },
          { texto: 'Poiché potresti essere povero o malato, probabilmente garantiresti un\'assistenza minima per tutti.' },
        ],
      },
      preguntas: [
        { p: 'Che cosa spiega il contratto sociale?', o: ['Lo Stato come un accordo tra persone', 'L\'origine dell\'universo', 'Come si scrive un contratto di lavoro', 'L\'evoluzione delle specie'], c: 0 },
        { p: 'Secondo Hobbes, senza Stato la vita sarebbe…', o: ['Solitaria, povera, brutale e breve', 'Felice e pacifica', 'Uguale a oggi', 'Più giusta'], c: 0 },
        { p: 'Quali diritti naturali difese Locke?', o: ['Vita, libertà e proprietà', 'Cibo, vestiti e casa', 'Solo votare ed essere votati', 'Nessuno'], c: 0 },
        { p: 'A chi si associa la «volontà generale»?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'Che cos\'è il velo d\'ignoranza di Rawls?', o: ['Scegliere le regole senza sapere quale posto occuperai', 'Non saper leggere', 'Nascondere le leggi', 'Votare in segreto'], c: 0 },
        { p: 'Che cosa sostenne Nozick in risposta a Rawls?', o: ['Che è giusto rispettare la proprietà acquisita legittimamente', 'Che tutto va diviso in parti uguali', 'Che non servono né Stato né leggi', 'Che il velo è obbligatorio'], c: 0 },
        { p: 'Che cosa ispirarono le teorie del contratto sociale?', o: ['Le rivoluzioni e le democrazie moderne', 'Le monarchie assolute medievali', 'L\'agricoltura', 'La filosofia greca'], c: 0 },
        { p: 'Per Hobbes, accettiamo un potere forte in cambio di…', o: ['Sicurezza', 'Ricchezza', 'Divertimento', 'Viaggi'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioetica ed etica applicata',
      teoria: [
        'La bioetica applica l\'etica alla medicina, alla biologia e alla tecnologia. I suoi quattro principi classici sono: autonomia (rispettare le decisioni di ciascuno sul proprio corpo), beneficenza (fare il bene), non maleficenza (non causare danno) e giustizia (distribuire le risorse in modo equo).',
        'Dall\'autonomia nasce il consenso informato: prima di una cura o della partecipazione a una ricerca, la persona deve capirne i rischi e accettare liberamente. Molti dilemmi nascono quando i principi si scontrano, per esempio quando ciò che qualcuno vuole può fargli del male.',
        'L\'etica applicata studia anche le nuove tecnologie: l\'editing genetico, la privacy dei dati o l\'intelligenza artificiale sollevano domande come chi è responsabile delle decisioni di una macchina o come evitare che discrimini. Non ci sono risposte automatiche: si tratta di argomentare bene.',
      ],
      ejemplo: {
        enunciado: 'Un ospedale vuole usare un algoritmo per decidere chi curare per primo. Quali domande etiche solleva?',
        pasos: [
          { texto: 'Giustizia: tratta tutti allo stesso modo o discrimina alcuni gruppi per come è stato addestrato?' },
          { texto: 'Responsabilità e trasparenza: chi risponde se sbaglia, e i pazienti possono sapere perché si è deciso così?' },
        ],
      },
      preguntas: [
        { p: 'Che cosa studia la bioetica?', o: ['L\'etica applicata a medicina, biologia e tecnologia', 'La biologia delle piante', 'La storia della medicina', 'La chimica dei farmaci'], c: 0 },
        { p: 'Che cosa chiede il principio di autonomia?', o: ['Rispettare le decisioni di ciascuno su sé stesso', 'Che decida sempre il medico', 'Che nessuno decida niente', 'Fare ciò che dice la maggioranza'], c: 0 },
        { p: 'Che cosa significa «non maleficenza»?', o: ['Non causare danno', 'Fare il bene a ogni costo', 'Distribuire le risorse', 'Fare più ricerca'], c: 0 },
        { p: 'Che cos\'è il consenso informato?', o: ['Accettare liberamente una cura capendone i rischi', 'Firmare senza leggere', 'Lasciare che la famiglia decida per te', 'Un\'assicurazione sanitaria'], c: 0 },
        { p: 'Quale principio chiede di distribuire le risorse in modo equo?', o: ['Giustizia', 'Autonomia', 'Beneficenza', 'Non maleficenza'], c: 0 },
        { p: 'Quando nascono i dilemmi bioetici?', o: ['Quando i principi si scontrano tra loro', 'Mai', 'Solo nei film', 'Solo con gli animali'], c: 0 },
        { p: 'Quale domanda etica solleva l\'intelligenza artificiale?', o: ['Chi risponde delle decisioni di una macchina', 'Di che colore è', 'Quanto pesa', 'Che lingua parla'], c: 0 },
        { p: 'Quanti principi classici ha la bioetica?', o: ['Quattro', 'Due', 'Dieci', 'Uno'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Che cos\'è la filosofia e come è nata, e due delle sue grandi domande: che cos\'è la mente e se siamo liberi.',
      errores: [
        'Credere che la filosofia dia solo opinioni: cerca ragioni e le mette alla prova.',
        'Confondere il determinismo con il fatalismo: non dice che tutto è indifferente, ma che tutto ha delle cause.',
        'Pensare che il test di Turing dimostri che una macchina prova qualcosa: guarda solo a come conversa.',
      ],
      consejo: 'Prendi una tua convinzione e chiediti tre «perché?» di fila, come farebbe Socrate.',
    },
    conocer: {
      intro: 'Come ragionare bene, che cosa conta come sapere qualcosa e che cosa distingue la scienza da ciò che le somiglia soltanto.',
      errores: [
        'Confondere un argomento valido con uno vero: la validità riguarda la forma.',
        'Credere che l\'induzione dia certezza: generalizza, e può sbagliare.',
        'Pensare che una teoria sia tanto più scientifica quanto meno si può confutare: è il contrario.',
      ],
      consejo: 'Davanti a un\'affermazione, chiediti: quale osservazione potrebbe dimostrare che è falsa?',
    },
    etica: {
      intro: 'Le grandi teorie etiche, che cosa rende giusta una società e come tutto questo si applica alla medicina e alla tecnologia.',
      errores: [
        'Pensare che esista una teoria che risolve tutti i dilemmi: ognuna illumina qualcosa di diverso.',
        'Ridurre l\'utilitarismo a «il fine giustifica i mezzi»: conta il benessere di tutte le persone coinvolte.',
        'Vedere l\'etica come un elenco di divieti: è imparare ad argomentare che cosa è meglio fare.',
      ],
      consejo: 'Prendi un dilemma dalle notizie e analizzalo con le tre teorie: conseguenze, dovere e virtù.',
    },
  },
}
