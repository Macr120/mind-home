import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Le parole e la frase',
    literatura: 'Letteratura',
    comunicacion: 'Comunicazione e argomentazione',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Le parti del discorso',
      teoria: [
        'Le parole si raggruppano in classi secondo ciò che fanno nella frase. Il nome indica esseri, cose o idee (cane, città, gioia); il verbo esprime azioni, stati o processi (correre, essere, crescere); l\'aggettivo dice com\'è un nome (alto, rosso, gentile).',
        'L\'avverbio modifica un verbo, un aggettivo o un altro avverbio e di solito indica modo, tempo, luogo o quantità (velocemente, ieri, qui, molto). Il pronome sostituisce un nome per non ripeterlo (lei, noi, questo).',
        'Le preposizioni (in, con, di) e le congiunzioni (e, ma, perché) collegano parole e frasi. La stessa parola può cambiare classe a seconda dell\'uso: in «il cantare» un verbo funziona da nome.',
      ],
      ejemplo: {
        enunciado: 'In «La bambina curiosa lesse rapidamente un libro», che parte del discorso è ciascuna parola?',
        pasos: [
          { texto: '«bambina» e «libro» sono nomi; «curiosa» è un aggettivo che dice com\'è la bambina.' },
          { texto: '«lesse» è il verbo e «rapidamente» un avverbio di modo; «la» e «un» sono articoli.' },
        ],
      },
      preguntas: [
        { p: 'Quale parte del discorso indica esseri, cose o idee?', o: ['Il nome', 'Il verbo', 'L\'avverbio', 'La preposizione'], c: 0 },
        { p: 'Che cosa esprime il verbo?', o: ['Azioni, stati o processi', 'Com\'è un oggetto', 'Un luogo preciso', 'Il legame tra due frasi'], c: 0 },
        { p: 'In «una casa enorme», che cos\'è «enorme»?', o: ['Un aggettivo', 'Un verbo', 'Un pronome', 'Una congiunzione'], c: 0 },
        { p: 'Che cosa fa un pronome?', o: ['Sostituisce un nome', 'Descrive un\'azione', 'Collega due frasi', 'Indica una quantità esatta'], c: 0 },
        { p: 'In «corre molto velocemente», che cos\'è «molto»?', o: ['Un avverbio', 'Un nome', 'Un aggettivo', 'Un verbo'], c: 0, x: '«molto» modifica un altro avverbio («velocemente»): questo lo fa solo un avverbio.' },
        { p: 'A che cosa servono congiunzioni come «e», «ma» o «perché»?', o: ['A collegare parole o frasi', 'A nominare oggetti', 'A esprimere azioni', 'A indicare un luogo'], c: 0 },
        { p: 'Quale di queste parole è un nome astratto?', o: ['Gioia', 'Tavolo', 'Correre', 'Blu'], c: 0, x: 'Indica un\'idea o un sentimento, qualcosa che non si tocca.' },
        { p: 'Una parola può cambiare classe a seconda dell\'uso?', o: ['Sì, per esempio un verbo che funziona da nome', 'No, mai', 'Solo in poesia', 'Solo i numeri'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'La frase: soggetto e predicato',
      teoria: [
        'La frase è l\'unità minima di senso compiuto. Di solito ha due parti: il soggetto, ciò di cui si dice qualcosa, e il predicato, ciò che si dice del soggetto. Il cuore del predicato è il verbo, e il soggetto si accorda con esso nel numero e nella persona.',
        'Il predicato si completa con i complementi: il complemento oggetto riceve l\'azione («ho comprato il pane»), il complemento di termine indica a chi è rivolta («ho dato un libro ad Anna») e i complementi circostanziali dicono quando, dove, come o perché («ieri», «a casa»).',
        'La frase semplice ha un solo verbo di modo finito; il periodo ne ha due o più, uniti da congiunzioni o da segni di punteggiatura. L\'italiano permette di omettere il soggetto quando si capisce dalla desinenza del verbo: «Arriviamo tardi».',
      ],
      ejemplo: {
        enunciado: 'Analizza: «Mio fratello ha spedito una lettera a sua nonna lunedì».',
        pasos: [
          { texto: 'Soggetto: «Mio fratello». Predicato: «ha spedito», il verbo attorno a cui ruota il resto della frase.' },
          { texto: 'Complemento oggetto: «una lettera»; complemento di termine: «a sua nonna»; complemento di tempo: «lunedì».' },
        ],
      },
      preguntas: [
        { p: 'Che cos\'è il soggetto di una frase?', o: ['Chi o che cosa di cui si dice qualcosa', 'Ciò che si dice del soggetto', 'Il luogo dell\'azione', 'Il tempo verbale'], c: 0 },
        { p: 'Qual è il cuore del predicato?', o: ['Il verbo', 'Il nome', 'L\'aggettivo', 'L\'articolo'], c: 0 },
        { p: 'In «Ho comprato il pane», che funzione ha «il pane»?', o: ['Complemento oggetto', 'Soggetto', 'Complemento di termine', 'Complemento di luogo'], c: 0 },
        { p: 'Che cosa indicano i complementi circostanziali?', o: ['Quando, dove, come o perché', 'Chi compie l\'azione', 'Quale oggetto riceve l\'azione', 'Il genere della parola'], c: 0 },
        { p: 'In «Ho dato un regalo a Luigi», che cos\'è «a Luigi»?', o: ['Complemento di termine', 'Complemento oggetto', 'Soggetto', 'Predicato nominale'], c: 0 },
        { p: 'Quanti verbi di modo finito ha una frase semplice?', o: ['Uno', 'Nessuno', 'Due', 'Tre o più'], c: 0 },
        { p: 'In «Arriviamo tardi», dov\'è il soggetto?', o: ['È sottinteso, si capisce dal verbo: «noi»', 'È «tardi»', 'Non è una frase', 'È «arriviamo»'], c: 0 },
        { p: 'Il soggetto e il verbo si accordano nel…', o: ['Numero e nella persona', 'Colore e nella grandezza', 'Tempo e nel luogo', 'Numero di lettere'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'Il significato delle parole',
      teoria: [
        'La semantica studia il significato. I sinonimi significano la stessa cosa o quasi (iniziare, cominciare); i contrari, l\'opposto (freddo, caldo). Una parola polisemica ha più significati legati tra loro («ala» di un uccello e di un edificio), mentre due omonimi si scrivono e suonano uguali senza avere alcun legame («riso» da mangiare e «riso» la risata).',
        'La denotazione è il significato oggettivo di una parola; la connotazione, ciò che suggerisce o evoca. «Abitazione» e «casa» denotano quasi la stessa cosa, ma «casa» connota calore e famiglia.',
        'La pragmatica studia il significato nel contesto. «Sai che ore sono?» non chiede se lo sai: chiede l\'ora. L\'ironia dice il contrario di ciò che si pensa, e si capisce solo grazie al contesto e al tono.',
      ],
      ejemplo: {
        enunciado: 'Qualcuno arriva fradicio e dice: «Che bella giornata!». Che cosa intende?',
        pasos: [
          { texto: 'Alla lettera loda la giornata, ma il contesto (è fradicio) lo smentisce.' },
          { texto: 'È ironia: vuol dire che la giornata è brutta. Lo spiega la pragmatica, non il dizionario.' },
        ],
      },
      preguntas: [
        { p: 'Che cosa sono i sinonimi?', o: ['Parole di significato uguale o simile', 'Parole di significato opposto', 'Parole che suonano uguali', 'Parole di un\'altra lingua'], c: 0 },
        { p: 'Qual è il contrario di «aprire»?', o: ['Chiudere', 'Scoperchiare', 'Iniziare', 'Rompere'], c: 0 },
        { p: 'Una parola con più significati legati tra loro è…', o: ['Polisemica', 'Sinonima', 'Contraria', 'Straniera'], c: 0 },
        { p: 'Che cos\'è la connotazione?', o: ['Ciò che una parola suggerisce o evoca', 'Il suo significato da dizionario', 'Il suo numero di lettere', 'La sua origine storica'], c: 0 },
        { p: 'Che cosa studia la pragmatica?', o: ['Il significato nel contesto', 'I suoni della lingua', 'L\'ordine delle parole', 'L\'ortografia'], c: 0 },
        { p: 'Davanti a «Mi passi il sale?», che cosa ci si aspetta?', o: ['Che tu passi il sale, non che risponda «sì, posso»', 'Che spieghi che cos\'è il sale', 'Che dica se il sale ti piace', 'Niente'], c: 0, x: 'È una richiesta in forma di domanda: il senso lo dà il contesto.' },
        { p: 'Dire il contrario di ciò che si pensa, in modo che si capisca, è…', o: ['Ironia', 'Sinonimia', 'Definizione', 'Traduzione'], c: 0 },
        { p: '«Abitazione» e «casa» si differenziano soprattutto per…', o: ['La connotazione', 'La denotazione', 'La parte del discorso', 'Il numero'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'I generi letterari',
      teoria: [
        'Tradizionalmente la letteratura si divide in tre grandi generi. La narrativa racconta una storia attraverso un narratore (romanzo, racconto, epopea); la lirica esprime sentimenti ed emozioni, quasi sempre in versi (poesia, ode, sonetto); il dramma o teatro presenta la storia attraverso il dialogo dei personaggi, per essere messo in scena.',
        'Oggi si aggiunge spesso il saggio: un testo in prosa in cui l\'autore riflette su un tema con uno stile personale. Il verso si organizza in righe con un ritmo e a volte con la rima; la prosa occupa l\'intera riga.',
        'Ogni racconto ha un narratore, che non è l\'autore. Può raccontare in prima persona, come protagonista o testimone, oppure in terza persona; il narratore onnisciente sa tutto, anche ciò che pensano i personaggi. L\'ordine dei fatti può essere alterato con salti indietro (analessi) o in avanti.',
      ],
      ejemplo: {
        enunciado: 'Un testo inizia così: «Quella mattina non sapevo che la mia vita stava per cambiare». Quale genere e quale narratore?',
        pasos: [
          { texto: 'Racconta una storia: è narrativa.' },
          { texto: 'Parla in prima persona e chi racconta vive i fatti: narratore in prima persona, protagonista.' },
        ],
      },
      preguntas: [
        { p: 'Quale genere esprime soprattutto sentimenti, spesso in versi?', o: ['La lirica', 'La narrativa', 'Il dramma', 'Il giornalismo'], c: 0 },
        { p: 'Quale genere è pensato per essere messo in scena?', o: ['Il dramma o teatro', 'La lirica', 'Il saggio', 'Il romanzo'], c: 0 },
        { p: 'Il romanzo e il racconto appartengono…', o: ['Alla narrativa', 'Alla lirica', 'Al dramma', 'All\'oratoria'], c: 0 },
        { p: 'Che cos\'è un saggio?', o: ['Un testo in prosa che riflette su un tema', 'Una poesia di quattordici versi', 'Una breve opera teatrale', 'Una notizia'], c: 0 },
        { p: 'Il narratore è la stessa persona dell\'autore?', o: ['No, è una voce creata dall\'autore', 'Sì, sempre', 'Solo nei romanzi', 'Solo in prima persona'], c: 0 },
        { p: 'Che cosa sa il narratore onnisciente?', o: ['Tutto, anche ciò che pensano i personaggi', 'Solo ciò che vede', 'Niente del finale', 'Solo la propria vita'], c: 0 },
        { p: 'Che cos\'è un\'analessi?', o: ['Un salto indietro nel tempo della storia', 'Una rima', 'Un tipo di teatro', 'Il finale di un racconto'], c: 0 },
        { p: 'Che cosa distingue il verso dalla prosa?', o: ['Si organizza in righe con un ritmo', 'È sempre più lungo', 'Non ha parole', 'Si usa solo nelle notizie'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Le figure retoriche',
      teoria: [
        'Le figure retoriche usano la lingua in modo speciale per renderla più bella o più espressiva. La similitudine mette in relazione due cose con un nesso («i tuoi occhi sono come il mare»); la metafora le identifica senza nesso («i tuoi occhi sono il mare»).',
        'La personificazione attribuisce qualità umane a cose o animali («il vento sussurrava»); l\'iperbole esagera («te l\'ho detto mille volte»); l\'anafora ripete parole all\'inizio di più versi o frasi per dare ritmo ed enfasi.',
        'L\'allitterazione ripete suoni; l\'antitesi contrappone idee opposte («è così breve l\'amore, e così lungo l\'oblio»). Non appartengono solo alla poesia: compaiono nella pubblicità, nei discorsi e nelle conversazioni di tutti i giorni.',
      ],
      ejemplo: {
        enunciado: 'Quale figura c\'è in «La città dormiva sotto la pioggia»?',
        pasos: [
          { texto: 'Dormire è qualcosa che fanno gli esseri viventi, non le città.' },
          { texto: 'Si attribuisce un\'azione umana a una cosa: è una personificazione.' },
        ],
      },
      preguntas: [
        { p: '«I tuoi denti sono perle» è…', o: ['Una metafora', 'Una similitudine', 'Un\'iperbole', 'Un\'anafora'], c: 0 },
        { p: '«Veloce come un fulmine» è…', o: ['Una similitudine', 'Una metafora', 'Una personificazione', 'Un\'antitesi'], c: 0, x: 'Ha il nesso «come»: paragona senza identificare.' },
        { p: '«Il sole ci sorrideva» è…', o: ['Una personificazione', 'Un\'iperbole', 'Un\'allitterazione', 'Una similitudine'], c: 0 },
        { p: '«Muoio di fame» è…', o: ['Un\'iperbole', 'Una metafora', 'Un\'anafora', 'Un\'antitesi'], c: 0 },
        { p: 'Ripetere parole all\'inizio di più versi è…', o: ['Anafora', 'Iperbole', 'Similitudine', 'Ironia'], c: 0 },
        { p: 'Che cos\'è l\'antitesi?', o: ['Contrapporre idee opposte', 'Esagerare', 'Ripetere suoni', 'Paragonare con «come»'], c: 0 },
        { p: 'La ripetizione di suoni per creare un effetto si chiama…', o: ['Allitterazione', 'Metafora', 'Personificazione', 'Analessi'], c: 0 },
        { p: 'Dove compaiono le figure retoriche?', o: ['Nella poesia, nella pubblicità e nel parlare di tutti i giorni', 'Solo nella poesia antica', 'Solo nei dizionari', 'Solo a teatro'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Grandi opere della letteratura',
      teoria: [
        'La letteratura scritta più antica che conserviamo è l\'Epopea di Gilgameš, della Mesopotamia. Nell\'antica Grecia, l\'Iliade e l\'Odissea, attribuite a Omero, fissarono i modelli dell\'epica. In Giappone, Murasaki Shikibu scrisse intorno all\'anno 1000 la Storia di Genji, spesso considerata il primo romanzo.',
        'Nel Medioevo, Dante compose la Divina Commedia, un viaggio attraverso l\'Inferno, il Purgatorio e il Paradiso. All\'inizio del Seicento, Cervantes pubblicò il Don Chisciotte, base del romanzo moderno, e Shakespeare scrisse tragedie come Amleto.',
        'L\'Ottocento portò il grande romanzo realista (Jane Austen, Tolstoj, Dostoevskij) e il Novecento lo rinnovò con nuove tecniche: il monologo interiore o il realismo magico di Cent\'anni di solitudine, di Gabriel García Márquez. Leggere traduzioni apre le letterature di tutto il mondo.',
      ],
      ejemplo: {
        enunciado: 'Perché si dice che il Don Chisciotte inaugura il romanzo moderno?',
        pasos: [
          { texto: 'Unisce la parodia dei romanzi cavallereschi a personaggi complessi che cambiano nel corso dell\'opera.' },
          { texto: 'Gioca con l\'atto stesso di raccontare e con diversi punti di vista, cosa che riprenderanno i romanzi successivi.' },
        ],
      },
      preguntas: [
        { p: 'Qual è l\'opera letteraria più antica che conserviamo?', o: ['L\'Epopea di Gilgameš', 'L\'Iliade', 'Il Don Chisciotte', 'Amleto'], c: 0 },
        { p: 'A chi sono attribuite l\'Iliade e l\'Odissea?', o: ['A Omero', 'A Dante', 'A Cervantes', 'A Tolstoj'], c: 0 },
        { p: 'Chi scrisse la Storia di Genji?', o: ['Murasaki Shikibu', 'Confucio', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'Di che cosa parla la Divina Commedia?', o: ['Di un viaggio attraverso Inferno, Purgatorio e Paradiso', 'Delle avventure di un cavaliere folle', 'Della guerra di Troia', 'Di un principe che vendica il padre'], c: 0 },
        { p: 'Chi scrisse il Don Chisciotte?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Amleto è una tragedia di…', o: ['William Shakespeare', 'Omero', 'Murasaki Shikibu', 'Fëdor Dostoevskij'], c: 0 },
        { p: 'Quale corrente si associa a Cent\'anni di solitudine?', o: ['Il realismo magico', 'Il romanticismo', 'L\'epica greca', 'Il teatro dell\'assurdo'], c: 0 },
        { p: 'Quale tipo di romanzo dominò l\'Ottocento?', o: ['Il romanzo realista', 'Il romanzo cavalleresco', 'L\'epopea', 'Il romanzo a fumetti'], c: 0 },
      ],
      fechas: [
        { t: 'Versione babilonese dell\'Epopea di Gilgameš', a: -1800 },
        { t: 'L\'Iliade', a: -750 },
        { t: 'Storia di Genji', a: 1008 },
        { t: 'Divina Commedia', a: 1320 },
        { t: 'Amleto', a: 1601 },
        { t: 'Don Chisciotte (prima parte)', a: 1605 },
        { t: 'Orgoglio e pregiudizio', a: 1813 },
        { t: 'Guerra e pace', a: 1869 },
        { t: 'Cent\'anni di solitudine', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Tipi di testo e registro',
      teoria: [
        'Secondo lo scopo, i testi possono essere narrativi (raccontano fatti), descrittivi (dicono com\'è qualcosa), espositivi (informano o spiegano, come un libro di scuola), argomentativi (sostengono un\'opinione) e regolativi (indicano dei passaggi, come una ricetta).',
        'Un buon testo ha coerenza, perché tutte le sue parti ruotano attorno a un tema con senso, e coesione, perché le frasi sono ben collegate con connettivi («inoltre», «tuttavia», «quindi») e con pronomi che evitano le ripetizioni.',
        'Il registro è il grado di formalità: non scriviamo a un amico come scriviamo una domanda di lavoro. Adattarsi al destinatario, allo scopo e alla situazione è importante quanto l\'ortografia.',
      ],
      ejemplo: {
        enunciado: 'Un testo dice: «Per prima cosa, preriscalda il forno; poi mescola la farina con le uova». Di che tipo è?',
        pasos: [
          { texto: 'Dà dei passaggi in ordine per fare qualcosa.' },
          { texto: 'È un testo regolativo; «per prima cosa» e «poi» sono connettivi di ordine che gli danno coesione.' },
        ],
      },
      preguntas: [
        { p: 'Un manuale di istruzioni è un testo…', o: ['Regolativo', 'Narrativo', 'Lirico', 'Argomentativo'], c: 0 },
        { p: 'Che cosa fa un testo argomentativo?', o: ['Sostiene un\'opinione con delle ragioni', 'Racconta una favola', 'Descrive un paesaggio', 'Dà i passaggi di una ricetta'], c: 0 },
        { p: 'Una voce di enciclopedia che spiega la fotosintesi è…', o: ['Espositiva', 'Narrativa', 'Regolativa', 'Drammatica'], c: 0 },
        { p: 'Che cos\'è la coesione di un testo?', o: ['Che le frasi siano ben collegate', 'Che sia molto lungo', 'Che abbia un titolo', 'Che usi parole difficili'], c: 0 },
        { p: 'Che cos\'è la coerenza?', o: ['Che tutto ruoti attorno a un tema con senso', 'Che faccia rima', 'Che non abbia connettivi', 'Che usi solo frasi brevi'], c: 0 },
        { p: 'Quale di questi è un connettivo avversativo?', o: ['Tuttavia', 'Inoltre', 'Per prima cosa', 'Per esempio'], c: 0 },
        { p: 'Che cos\'è il registro?', o: ['Il grado di formalità della lingua', 'Un elenco di parole', 'La grandezza dei caratteri', 'La lingua del testo'], c: 0 },
        { p: 'Quale registro conviene in una domanda di lavoro?', o: ['Formale', 'Colloquiale e scherzoso', 'Con abbreviazioni da chat', 'Uno vale l\'altro'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Argomentare e riconoscere le fallacie',
      teoria: [
        'Argomentare significa sostenere un\'idea, la tesi, con ragioni o argomenti: dati, esempi, il parere di esperti o rapporti di causa ed effetto. Un buon testo argomentativo presenta la tesi, la sostiene, risponde alle obiezioni e si chiude con una conclusione.',
        'Una fallacia è un ragionamento che sembra valido ma non lo è. L\'attacco personale (ad hominem) critica la persona invece del suo argomento; l\'uomo di paglia deforma la posizione altrui per confutarla facilmente; il falso dilemma presenta solo due opzioni quando ce ne sono di più.',
        'Altre fallacie frequenti: appellarsi alla maggioranza («lo fanno tutti»), a un\'autorità che non è esperta del tema, o la china scivolosa, che dà per scontata una catena di conseguenze catastrofiche senza prove. Riconoscerle aiuta a discutere e a non farsi manipolare.',
      ],
      ejemplo: {
        enunciado: '«Non dare retta alla sua proposta sui trasporti: non sa neanche vestirsi.» Che fallacia è?',
        pasos: [
          { texto: 'Non discute la proposta, ma una caratteristica di chi la fa.' },
          { texto: 'È un attacco personale (ad hominem): il modo di vestire non dice nulla sulla bontà della proposta.' },
        ],
      },
      preguntas: [
        { p: 'Che cos\'è la tesi di un testo argomentativo?', o: ['L\'idea che si sostiene', 'Il titolo', 'Sempre la prima frase', 'Un dato numerico'], c: 0 },
        { p: 'Che cos\'è una fallacia?', o: ['Un ragionamento che sembra valido ma non lo è', 'Un dato falso', 'Una figura retorica', 'Una domanda retorica'], c: 0 },
        { p: 'Criticare la persona invece del suo argomento è…', o: ['Ad hominem', 'Uomo di paglia', 'Falso dilemma', 'China scivolosa'], c: 0 },
        { p: '«O sei con me o sei contro di me» è…', o: ['Un falso dilemma', 'Un ad hominem', 'Un appello all\'autorità', 'Un argomento valido'], c: 0 },
        { p: 'Deformare la posizione altrui per confutarla facilmente è…', o: ['L\'uomo di paglia', 'La china scivolosa', 'L\'ironia', 'L\'anafora'], c: 0 },
        { p: '«Se permettiamo questo, presto sarà il caos» senza prove è…', o: ['China scivolosa', 'Ad hominem', 'Uomo di paglia', 'Similitudine'], c: 0 },
        { p: '«Dev\'essere vero perché lo crede tanta gente» si appella…', o: ['Alla maggioranza', 'Alla logica', 'Ai dati', 'All\'esperienza personale'], c: 0 },
        { p: 'Che cosa fa chi argomenta bene con le obiezioni?', o: ['Le affronta e risponde', 'Le ignora', 'Attacca chi le fa', 'Cambia argomento'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'La notizia e il giornalismo',
      teoria: [
        'Una notizia informa su un fatto attuale e rilevante. Risponde a sei domande di base: che cosa, chi, quando, dove, come e perché. Ha un titolo, un attacco (il primo paragrafo, con l\'essenziale) e un corpo con i dettagli.',
        'Segue la struttura a piramide rovesciata: il più importante viene prima e i dettagli dopo, così il lettore conosce l\'essenziale anche se smette di leggere. Bisogna distinguere l\'informazione (fatti verificabili) dall\'opinione (editoriali, rubriche).',
        'Il buon giornalismo confronta le fonti e verifica i dati. Davanti a una notizia dubbia, conviene guardare chi la pubblica, la data, se altre testate la confermano e se il titolo corrisponde al contenuto: i titoli sensazionalistici cercano clic più che informare.',
      ],
      ejemplo: {
        enunciado: 'Ricevi un messaggio allarmante senza fonte che chiede «condividilo subito!». Che cosa fai?',
        pasos: [
          { texto: 'Diffida dell\'urgenza e della mancanza di fonte: sono segnali tipici di disinformazione.' },
          { texto: 'Cercalo su testate affidabili o su siti di fact-checking prima di condividerlo.' },
        ],
      },
      preguntas: [
        { p: 'A quali domande risponde una notizia?', o: ['Che cosa, chi, quando, dove, come e perché', 'Solo che cosa e quando', 'Solo all\'opinione dell\'autore', 'A nessuna in particolare'], c: 0 },
        { p: 'Che cos\'è la piramide rovesciata?', o: ['Mettere il più importante all\'inizio', 'Mettere la conclusione all\'inizio e il titolo alla fine', 'Scrivere in versi', 'Ordinare in ordine alfabetico'], c: 0 },
        { p: 'Che cos\'è l\'attacco?', o: ['Il primo paragrafo, con l\'essenziale', 'La foto di copertina', 'Il nome del giornale', 'L\'ultima riga'], c: 0 },
        { p: 'Una rubrica firmata con il punto di vista dell\'autore è…', o: ['Un testo d\'opinione', 'Una notizia', 'Una pubblicità', 'Un\'intervista'], c: 0 },
        { p: 'Che cosa fa un buon giornalista con i dati?', o: ['Li verifica e confronta le fonti', 'Li inventa se mancano', 'Copia il primo che trova', 'Li esagera'], c: 0 },
        { p: 'Qual è un segnale di possibile disinformazione?', o: ['Fretta di condividere e nessuna fonte', 'Più fonti che concordano', 'Data e autore chiari', 'Un tono pacato'], c: 0 },
        { p: 'Che cosa cercano i titoli sensazionalistici?', o: ['Clic più che informare', 'Informare con precisione', 'Riassumere bene il testo', 'Citare le fonti'], c: 0 },
        { p: 'Perché la piramide rovesciata aiuta il lettore?', o: ['Conosce l\'essenziale anche se smette di leggere', 'Lo costringe a leggere fino in fondo', 'Gli nasconde il tema', 'Gli racconta il finale per ultimo'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'I mattoni con cui si costruisce qualsiasi messaggio: le parti del discorso, come si costruisce una frase e come cambia il significato a seconda del contesto.',
      errores: [
        'Confondere l\'aggettivo (dice com\'è qualcosa) con l\'avverbio (modifica un verbo o un aggettivo).',
        'Cercare il soggetto sempre all\'inizio: può venire dopo il verbo o essere sottinteso.',
        'Leggere solo il senso letterale: il contesto e il tono possono cambiare ciò che si vuole dire.',
      ],
      consejo: 'Per trovare il soggetto, cambia il numero del verbo: la parola che cambia insieme a lui è il soggetto.',
    },
    literatura: {
      intro: 'I generi, le figure con cui si scrive la letteratura e alcune opere da conoscere, da Gilgameš al Novecento.',
      errores: [
        'Pensare che il narratore sia l\'autore: è una voce che l\'autore inventa.',
        'Confondere la metafora con la similitudine: la similitudine ha un nesso come «come».',
        'Credere che le figure retoriche stiano solo nelle poesie: ci sono anche in pubblicità e nei discorsi.',
      ],
      consejo: 'Quando leggi, sottolinea una figura retorica per pagina e chiediti quale effetto cerca.',
    },
    comunicacion: {
      intro: 'Come scrivere con uno scopo chiaro, sostenere un\'idea senza trucchi e leggere le notizie con occhio critico.',
      errores: [
        'Scrivere allo stesso modo in ogni situazione: il registro va adattato al destinatario.',
        'Attaccare la persona invece di rispondere al suo argomento.',
        'Condividere una notizia per il titolo senza leggerla né verificare la fonte.',
      ],
      consejo: 'Prima di condividere qualcosa, chiediti: chi lo dice, quando, e c\'è un\'altra fonte che lo conferma?',
    },
  },
}
