import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'La mente: attenzione e memoria',
    desarrollo: 'Sviluppo e personalità',
    bienestar: 'Emozioni e salute mentale',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Percezione e attenzione',
      teoria: [
        'Percepire non è registrare la realtà come una videocamera: il cervello interpreta ciò che arriva ai sensi usando ciò che già sa. Per questo esistono le illusioni ottiche e per questo due persone possono vedere la stessa cosa in modo diverso.',
        'L’attenzione è limitata: scegliamo che cosa elaborare e lasciamo fuori quasi tutto il resto. Nel famoso esperimento del gorilla invisibile, metà di chi contava i passaggi di palla non vide una persona travestita da gorilla attraversare la scena (cecità da disattenzione).',
        'Fare più cose insieme («multitasking») in realtà vuol dire saltare dall’una all’altra, e ogni salto costa tempo ed errori. Per concentrarti, riduci le distrazioni e lavora a blocchi di un solo compito.',
      ],
      ejemplo: {
        enunciado: 'Perché scrivere messaggi mentre guidi è pericoloso, anche se sono «solo pochi secondi»?',
        pasos: [{ texto: 'L’attenzione è limitata: mentre leggi o scrivi, smetti di elaborare buona parte di ciò che succede sulla strada.' }, { texto: 'Tornare alla guida richiede un tempo di reazione in più, proprio quando potrebbe servire frenare.' }],
      },
      preguntas: [
        { p: 'Che cosa mostra un’illusione ottica?', o: ['Che il cervello interpreta ciò che vediamo', 'Che gli occhi sono difettosi', 'Che la luce è colorata', 'Che la memoria è perfetta'], c: 0 },
        { p: 'Che cosa ha mostrato l’esperimento del «gorilla invisibile»?', o: ['Possiamo non vedere qualcosa di evidente se l’attenzione è altrove', 'I gorilla sono difficili da vedere', 'La vista migliora con l’esercizio', 'Tutti vediamo la stessa cosa'], c: 0 },
        { p: 'Che cosa succede davvero facendo «multitasking»?', o: ['Saltiamo da un compito all’altro, pagando in tempo ed errori', 'Facciamo due cose insieme senza costi', 'La concentrazione aumenta', 'La memoria raddoppia'], c: 0 },
        { p: 'L’attenzione è…', o: ['Una risorsa limitata', 'Infinita', 'Uguale in ogni momento', 'La stessa cosa della memoria'], c: 0 },
        { p: 'Che cosa aiuta a concentrarsi?', o: ['Ridurre le distrazioni e fare un compito alla volta', 'Avere tante schede aperte', 'Guardare il telefono ogni minuto', 'Dormire meno'], c: 0 },
        { p: 'Percepire è…', o: ['Interpretare le informazioni dei sensi', 'Registrare la realtà così com’è', 'Ricordare il passato', 'Immaginare il futuro'], c: 0 },
        { p: 'Come si chiama il non notare qualcosa di visibile perché l’attenzione è altrove?', o: ['Cecità da disattenzione', 'Daltonismo', 'Miopia', 'Amnesia'], c: 0 },
        { p: 'Perché due persone possono percepire diversamente la stessa scena?', o: ['Perché ogni cervello la interpreta con la propria esperienza', 'Perché una delle due mente', 'Perché la luce cambia colore', 'Perché solo una ci vede bene'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Come funziona la memoria',
      teoria: [
        'La memoria ha tre passaggi: codificare (far entrare l’informazione), immagazzinare (conservarla) e recuperare (tirarla fuori quando serve). Fallire in uno qualsiasi dei tre si vive come «dimenticare».',
        'La memoria di lavoro tiene pochissime cose alla volta, circa da 4 a 7, per pochi secondi: per questo un numero di telefono lungo è difficile da ricordare e aiuta raggrupparlo a blocchi. La memoria a lungo termine, invece, è enorme e dura anni.',
        'Hermann Ebbinghaus descrisse la curva dell’oblio: ciò che si è appena imparato si perde molto in fretta all’inizio se non lo si ripassa. Ricordare non è riprodurre una registrazione: ricostruiamo, e per questo i ricordi possono cambiare o perfino essere falsi.',
      ],
      ejemplo: {
        enunciado: 'Perché è più facile ricordare 55 123 4567 che 551234567?',
        pasos: [{ texto: 'La memoria di lavoro tiene pochi elementi alla volta.' }, { texto: 'Raggruppare trasforma nove cifre in tre «pacchetti», che ci stanno meglio.' }],
      },
      preguntas: [
        { p: 'Quali sono i tre passaggi della memoria?', o: ['Codificare, immagazzinare e recuperare', 'Vedere, sentire e toccare', 'Leggere, scrivere e contare', 'Dormire, sognare e svegliarsi'], c: 0 },
        { p: 'Quanti elementi tiene più o meno la memoria di lavoro?', o: ['Da 4 a 7 circa', 'Circa 100', 'Uno solo', 'Infiniti'], c: 0 },
        { p: 'Che cosa descrive la curva dell’oblio di Ebbinghaus?', o: ['Dimentichiamo molto in fretta ciò che è nuovo se non lo ripassiamo', 'Non dimentichiamo mai nulla', 'Con gli anni ricordiamo meglio', 'L’oblio è lineare'], c: 0 },
        { p: 'Perché aiuta raggruppare un numero a blocchi?', o: ['Riduce gli elementi da tenere a mente', 'Lo rende più lungo', 'Cambia le cifre', 'Attiva la vista'], c: 0 },
        { p: 'Ricordare qualcosa è…', o: ['Ricostruirlo, e può cambiare', 'Riprodurre una registrazione esatta', 'Impossibile dopo un anno', 'La stessa cosa che percepire'], c: 0 },
        { p: 'Come si chiama la memoria che dura anni e ha una capacità enorme?', o: ['Memoria a lungo termine', 'Memoria di lavoro', 'Memoria sensoriale', 'Memoria RAM'], c: 0 },
        { p: 'Possono esistere falsi ricordi?', o: ['Sì, perché la memoria ricostruisce', 'No, la memoria è esatta', 'Solo nei sogni', 'Solo nei bambini'], c: 0 },
        { p: 'Se non ti viene in mente un nome che conosci, quale passaggio non funziona?', o: ['Il recupero', 'La codifica', 'La percezione', 'L’attenzione'], c: 0, x: 'Il dato è immagazzinato, ma non riesci a tirarlo fuori: il classico «ce l’ho sulla punta della lingua».' },
      ],
    },
    'psi-aprender': {
      titulo: 'Come imparare meglio',
      teoria: [
        'Rileggere e sottolineare danno una sensazione di padronanza ma aiutano poco. Ciò che funziona meglio è la pratica del recupero: chiudere il libro e provare a ricordare, o rispondere a domande, come in questi giri.',
        'Il ripasso dilazionato sfrutta la curva dell’oblio: ripassare proprio quando si comincia a dimenticare, con intervalli sempre più lunghi (1 giorno, 2, 4, 8…), fissa ciò che si è imparato con meno fatica totale. È quello che fa il «Ripasso di oggi» di questa app.',
        'Aiuta anche alternare gli argomenti invece di studiarne uno solo di fila, spiegare ciò che si è imparato con parole proprie e dormire bene: durante il sonno la memoria si consolida. Sbagliare mentre ci si esercita non è un fallimento: fa parte dell’imparare.',
      ],
      formula: 'ripasso n = 1 + 2 + 4 + … (n intervalli)',
      ejemplo: {
        enunciado: 'Studi oggi e ripassi con intervalli che raddoppiano: 1, 2, 4 giorni. In che giorno cade il terzo ripasso?',
        pasos: [{ texto: 'Somma gli intervalli: $1 + 2 + 4$.' }, { texto: 'Il terzo ripasso cade $7$ giorni dopo aver studiato.' }],
      },
      preguntas: [
        { p: 'Quale tecnica di studio si è dimostrata più efficace?', o: ['La pratica del recupero', 'Rileggere molte volte', 'Sottolineare tutto', 'Ricopiare il testo'], c: 0 },
        { p: 'Che cos’è il ripasso dilazionato?', o: ['Ripassare a intervalli sempre più lunghi', 'Studiare tutto la sera prima', 'Ripassare ogni ora', 'Non ripassare mai'], c: 0 },
        { p: 'Perché rileggere dà una falsa sensazione di padronanza?', o: ['Perché riconoscere non è ricordare', 'Perché stanca la vista', 'Perché il testo cambia', 'Perché è molto lento'], c: 0 },
        { p: 'Che cosa dà un buon sonno all’apprendimento?', o: ['Consolida la memoria', 'Cancella ciò che si è imparato', 'Niente', 'Solo riposo fisico'], c: 0 },
        { p: 'Che cosa vuol dire alternare nello studio?', o: ['Mescolare argomenti o tipi di problemi', 'Studiare un solo argomento a settimana', 'Studiare con la musica', 'Prendere appunti a mano'], c: 0 },
        { p: 'Che ruolo hanno gli errori nell’esercitarsi?', o: ['Fanno parte dell’imparare', 'Dimostrano che non sei capace', 'Vanno sempre evitati', 'Non contano nulla'], c: 0 },
        { p: 'Con intervalli di 1, 2 e 4 giorni, quando cade il terzo ripasso?', o: ['Dopo 7 giorni', 'Dopo 4 giorni', 'Dopo 3 giorni', 'Dopo 8 giorni'], c: 0 },
        { p: 'Che cosa aiuta a capire e ricordare un argomento?', o: ['Spiegarlo con parole proprie', 'Impararlo a memoria senza capirlo', 'Leggerlo una volta a bassa voce', 'Dargli un’occhiata'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'Lo sviluppo nell’infanzia',
      teoria: [
        'Jean Piaget propose che i bambini costruiscano il pensiero per stadi: senso-motorio (0–2 anni, imparano con i sensi e il movimento), preoperatorio (2–7, linguaggio e gioco simbolico), operatorio concreto (7–11, logica con oggetti reali) e operatorio formale (dai 12, pensiero astratto).',
        'Una tappa del primo stadio è la permanenza dell’oggetto: capire che qualcosa continua a esistere anche se non si vede. Lev Vygotskij sottolineò il ruolo degli altri: con l’aiuto giusto, un bambino riesce in ciò che da solo non saprebbe ancora fare (zona di sviluppo prossimale).',
        'L’attaccamento, il legame con chi se ne prende cura, dà al bambino una base sicura da cui esplorare. Il gioco non è tempo perso: è il modo in cui i bambini provano abilità fisiche, sociali e linguistiche.',
      ],
      ejemplo: {
        enunciado: 'Un bimbo di 5 mesi smette di cercare un giocattolo quando lo copri con una coperta. Che cosa indica?',
        pasos: [{ texto: 'Non ha ancora sviluppato la permanenza dell’oggetto.' }, { texto: 'Verso la fine del primo anno comincerà a sollevare la coperta per cercarlo.' }],
      },
      preguntas: [
        { p: 'Chi propose gli stadi dello sviluppo cognitivo?', o: ['Jean Piaget', 'Sigmund Freud', 'Ivan Pavlov', 'Carl Rogers'], c: 0 },
        { p: 'Che cos’è la permanenza dell’oggetto?', o: ['Capire che qualcosa esiste anche se non si vede', 'Ricordare tutti i giocattoli', 'Non lasciare mai gli oggetti', 'Saper contare gli oggetti'], c: 0 },
        { p: 'In quale stadio compare il pensiero astratto, secondo Piaget?', o: ['Operatorio formale', 'Senso-motorio', 'Preoperatorio', 'Operatorio concreto'], c: 0 },
        { p: 'Che cos’è la zona di sviluppo prossimale di Vygotskij?', o: ['Ciò che un bambino fa con aiuto ma non ancora da solo', 'La parte del cervello che cresce', 'L’età per entrare a scuola', 'Il posto dove gioca'], c: 0 },
        { p: 'Che cosa offre un attaccamento sicuro?', o: ['Una base sicura da cui esplorare', 'Dipendenza per sempre', 'Paura degli estranei', 'Niente di importante'], c: 0 },
        { p: 'A che cosa serve il gioco nell’infanzia?', o: ['A provare abilità fisiche, sociali e linguistiche', 'Solo a divertirsi', 'A perdere tempo', 'A sostituire il sonno'], c: 0 },
        { p: 'Che cosa caratterizza lo stadio senso-motorio (0–2 anni)?', o: ['Imparare con i sensi e il movimento', 'Ragionare per ipotesi', 'Leggere e scrivere', 'Fare calcoli'], c: 0 },
        { p: 'Che cosa sottolineò Vygotskij nello sviluppo?', o: ['Il ruolo degli altri e della cultura', 'Solo la genetica', 'Solo l’alimentazione', 'L’ordine di nascita'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'La personalità',
      teoria: [
        'La personalità è il modo relativamente stabile di pensare, sentire e agire di una persona. Il modello più usato nella ricerca è quello dei «Big Five»: apertura all’esperienza, coscienziosità, estroversione, gradevolezza e nevroticismo (instabilità emotiva).',
        'Ogni tratto è un continuum, non una casella: quasi tutti stiamo in un punto intermedio. La personalità nasce da un mix di genetica ed esperienza e, pur essendo abbastanza stabile, cambia poco a poco nel corso della vita.',
        'I test popolari che ti classificano in «tipi» chiusi hanno poca base scientifica. E il contesto conta: chi è riservato a una festa può essere molto loquace con gli amici.',
      ],
      ejemplo: {
        enunciado: 'Una persona ama provare cibi nuovi, viaggiare e l’arte. In quale tratto ha un punteggio alto?',
        pasos: [{ texto: 'È attratta da ciò che è nuovo e diverso.' }, { texto: 'È l’apertura all’esperienza, uno dei Big Five.' }],
      },
      preguntas: [
        { p: 'Qual è il modello di personalità più usato nella ricerca?', o: ['I Big Five', 'I segni zodiacali', 'I quattro umori', 'I gruppi sanguigni'], c: 0 },
        { p: 'Quale di questi NON è uno dei Big Five?', o: ['L’intelligenza', 'L’estroversione', 'La gradevolezza', 'La coscienziosità'], c: 0 },
        { p: 'Che cosa misura il nevroticismo?', o: ['La tendenza all’instabilità emotiva', 'L’intelligenza', 'La forza fisica', 'La creatività'], c: 0 },
        { p: 'I tratti di personalità sono…', o: ['Continui: quasi tutti stiamo nel mezzo', 'Caselle chiuse', 'Uguali in tutti', 'Impossibili da misurare'], c: 0 },
        { p: 'Da dove nasce la personalità?', o: ['Da un mix di genetica ed esperienza', 'Solo dalla genetica', 'Solo dall’educazione', 'Dal mese di nascita'], c: 0 },
        { p: 'La personalità cambia con gli anni?', o: ['Sì, poco a poco', 'Mai', 'Ogni settimana', 'Solo nell’infanzia'], c: 0 },
        { p: 'Chi è organizzato, puntuale e costante ha un punteggio alto in…', o: ['Coscienziosità', 'Nevroticismo', 'Estroversione', 'Apertura'], c: 0 },
        { p: 'Che base scientifica hanno i test che classificano in «tipi» chiusi?', o: ['Poca', 'Totale', 'Quanto un esame del sangue', 'Nessuna differenza rispetto ai Big Five'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'La mente nel gruppo',
      teoria: [
        'La psicologia sociale studia come gli altri influenzano ciò che pensiamo e facciamo. Negli esperimenti di Solomon Asch, molte persone davano una risposta chiaramente sbagliata sulla lunghezza di alcune linee solo perché la dava il gruppo (conformismo).',
        'Negli anni Sessanta Stanley Milgram mostrò che molta gente obbediva agli ordini di un’autorità anche credendo di fare del male a qualcuno. L’effetto spettatore spiega che più persone assistono a un’emergenza, meno è probabile che qualcuno aiuti: ognuno aspetta che agisca un altro.',
        'Il nostro pensiero ha scorciatoie con distorsioni: il bias di conferma ci fa cercare ciò che conferma quello che già crediamo, e l’errore di attribuzione ci porta a incolpare il carattere degli altri e le circostanze nel nostro caso. Conoscerli aiuta a correggerli.',
      ],
      ejemplo: {
        enunciado: 'Qualcuno sviene in una strada affollata e nessuno si avvicina. Che cosa lo spiega e che cosa fare?',
        pasos: [{ texto: 'È l’effetto spettatore: la responsabilità si diluisce tra molti.' }, { texto: 'Per spezzarlo, agisci e chiedi aiuto a una persona precisa: «Tu, con la camicia blu, chiama i soccorsi».' }],
      },
      preguntas: [
        { p: 'Che cosa dimostrarono gli esperimenti di Asch?', o: ['La pressione del gruppo può farci dare una risposta sbagliata', 'In gruppo la vista peggiora', 'Le linee ingannano', 'La gente dice sempre la verità'], c: 0 },
        { p: 'Che cosa studiò Milgram?', o: ['L’obbedienza all’autorità', 'La memoria dei bambini', 'I sogni', 'La percezione dei colori'], c: 0 },
        { p: 'Che cos’è l’effetto spettatore?', o: ['Più testimoni ci sono, meno è probabile che qualcuno aiuti', 'Vedere meglio in gruppo', 'Applaudire a teatro', 'Imitare gli attori'], c: 0 },
        { p: 'Che cos’è il bias di conferma?', o: ['Cercare ciò che conferma quello che già crediamo', 'Confermare una visita medica', 'Dubitare di tutto', 'Ricordare tutto con esattezza'], c: 0 },
        { p: 'Che cos’è il conformismo?', o: ['Adattare ciò che facciamo o diciamo al gruppo', 'Essere di buon umore', 'Contraddire sempre', 'Firmare un contratto'], c: 0 },
        { p: 'Come spezzare l’effetto spettatore in un’emergenza?', o: ['Dare istruzioni a una persona precisa', 'Aspettare che agisca un altro', 'Filmare con il telefono', 'Andarsene in fretta'], c: 0 },
        { p: 'L’errore di attribuzione ci porta a…', o: ['Incolpare il carattere degli altri e le circostanze nel nostro caso', 'Incolpare sempre noi stessi', 'Non giudicare mai', 'Ricordare male le date'], c: 0 },
        { p: 'A che cosa serve conoscere i bias?', o: ['A riconoscerli e correggerli', 'A eliminarli del tutto', 'A niente', 'A manipolare tutti'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Le emozioni',
      teoria: [
        'Le emozioni sono reazioni rapide che preparano il corpo ad agire: la paura per fuggire o proteggersi, la rabbia per difendere i propri limiti, la tristezza per chiedere sostegno e accettare una perdita, la gioia per avvicinarci a ciò che ci fa bene. Tutte hanno una funzione.',
        'Paul Ekman trovò emozioni di base (gioia, tristezza, paura, rabbia, disgusto e sorpresa) le cui espressioni del volto si riconoscono in culture molto diverse. Un’emozione comprende cambiamenti nel corpo (polso, respiro), un modo di pensare e una spinta a fare qualcosa.',
        'Regolare un’emozione non è reprimerla: è darle un nome, capire che cosa la provoca e scegliere che cosa farne. Respirare lentamente, cambiare il modo di vedere la situazione (rivalutazione) e parlarne con qualcuno sono strategie che funzionano.',
      ],
      ejemplo: {
        enunciado: 'Ti arrabbi molto perché un amico è arrivato in ritardo. Come potresti regolare questa rabbia?',
        pasos: [{ texto: 'Dalle un nome e respira lentamente: abbassare l’attivazione aiuta a pensare.' }, { texto: 'Rivaluta (avrà avuto un imprevisto?) e poi digli con calma come ti sei sentito.' }],
      },
      preguntas: [
        { p: 'A che cosa servono le emozioni?', o: ['Preparano corpo e mente ad agire', 'A niente', 'Solo a dare fastidio', 'A dormire meglio'], c: 0 },
        { p: 'Quale di queste è un’emozione di base secondo Ekman?', o: ['Il disgusto', 'La nostalgia', 'L’orgoglio nazionale', 'La noia'], c: 0 },
        { p: 'Che cosa trovò Ekman sulle espressioni del volto?', o: ['Alcune si riconoscono in culture molto diverse', 'Ogni paese ha volti diversi', 'Nessuno riconosce le emozioni altrui', 'Solo gli adulti le riconoscono'], c: 0 },
        { p: 'Regolare un’emozione è…', o: ['Darle un nome, capirla e scegliere che cosa fare', 'Reprimerla sempre', 'Lasciare che decida per te', 'Far finta che non esista'], c: 0 },
        { p: 'Che funzione ha la tristezza?', o: ['Chiedere sostegno e accettare una perdita', 'Nessuna', 'Attaccare gli altri', 'Fuggire dal pericolo'], c: 0 },
        { p: 'Che cosa vuol dire rivalutare una situazione?', o: ['Vederla da un’altra prospettiva per cambiare come ti senti', 'Dimenticarla', 'Raccontarla a tutti', 'Esagerarla'], c: 0 },
        { p: 'Che cosa aiuta a calmare un’emozione molto intensa?', o: ['Respirare lentamente', 'Urlare più forte', 'Prendere decisioni in fretta', 'Trattenere il respiro'], c: 0 },
        { p: 'Che cosa comprende un’emozione?', o: ['Cambiamenti nel corpo, nel pensiero e una spinta ad agire', 'Solo un pensiero', 'Solo un gesto', 'Solo un ricordo'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stress e ansia',
      teoria: [
        'Lo stress è la risposta del corpo a una richiesta: salgono adrenalina e cortisolo, il cuore accelera e la mente si mette in allerta. A piccole dosi aiuta a rendere; quando è intenso e si prolunga, logora il sonno, l’umore, la digestione e le difese.',
        'L’ansia è una preoccupazione o una paura anticipata davanti a qualcosa che potrebbe succedere. Sentirla ogni tanto è normale; diventa un problema quando è sproporzionata, dura settimane e interferisce con la vita di tutti i giorni.',
        'Ciò che aiuta di più: dormire bene, fare esercizio, respirare lentamente, dividere i problemi in piccoli passi, parlare con qualcuno di fiducia e limitare caffè e schermi. Evitare sempre ciò che fa paura dà sollievo per un momento, ma a lungo andare fa crescere l’ansia.',
      ],
      ejemplo: {
        enunciado: 'Hai un esame tra una settimana e non riesci a dormire pensandoci. Che cosa potresti fare?',
        pasos: [{ texto: 'Trasforma la preoccupazione in un piano: dividi il programma in parti e assegnane una a ogni giorno.' }, { texto: 'Cura il sonno e l’esercizio, e prima di dormire pratica la respirazione lenta.' }],
      },
      preguntas: [
        { p: 'Quali ormoni salgono con lo stress?', o: ['Adrenalina e cortisolo', 'Insulina e melatonina', 'Vitamina D', 'Nessuno'], c: 0 },
        { p: 'Lo stress è sempre negativo?', o: ['No: a piccole dosi aiuta a rendere', 'Sì, sempre', 'Solo al mattino', 'Solo nei bambini'], c: 0 },
        { p: 'Che cos’è l’ansia?', o: ['Preoccupazione o paura anticipata davanti a qualcosa che potrebbe succedere', 'Un tipo di allergia', 'Mancanza di vitamine', 'Un’emozione di gioia'], c: 0 },
        { p: 'Quando l’ansia diventa un problema?', o: ['Quando è sproporzionata, dura e interferisce con la vita', 'Quando compare una volta', 'Mai', 'Quando fa freddo'], c: 0 },
        { p: 'Che effetto ha evitare sempre ciò che fa paura?', o: ['Sollievo per un momento, ma più ansia a lungo andare', 'Cura l’ansia', 'Nessun effetto', 'Migliora il sonno'], c: 0 },
        { p: 'Che cosa aiuta a gestire lo stress?', o: ['Dormire bene, fare esercizio e dividere i problemi', 'Bere più caffè', 'Isolarsi da tutti', 'Lavorare senza pause'], c: 0 },
        { p: 'Che cosa può logorare lo stress cronico?', o: ['Il sonno, l’umore e le difese', 'Solo i capelli', 'Niente', 'Solo la vista'], c: 0 },
        { p: 'Come trasformare una preoccupazione in qualcosa di utile?', o: ['Farne un piano a piccoli passi', 'Rimuginarci tutta la notte', 'Ignorare il problema', 'Aspettare che si risolva da solo'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Salute mentale e chiedere aiuto',
      teoria: [
        'La salute mentale fa parte della salute: non è solo non avere un disturbo, ma poter affrontare lo stress, lavorare, avere relazioni e godersi la vita. Nel corso della vita una persona su quattro ha qualche problema di salute mentale; la depressione e i disturbi d’ansia sono i più comuni.',
        'La depressione non è «essere tristi un giorno»: è un umore basso o la perdita di interesse che durano settimane, con cambiamenti nel sonno, nell’appetito e nell’energia. Si cura: con la psicoterapia (come la terapia cognitivo-comportamentale) e, in alcuni casi, con farmaci prescritti da un professionista.',
        'Chiedere aiuto è un atto di forza, non di debolezza. Se qualcuno parla di farsi del male o di non voler più vivere, prendilo sul serio: ascolta senza giudicare, non lasciarlo solo e cerca un aiuto professionale o il numero di emergenza del tuo paese. Se sei tu a sentirti così, parlane oggi con qualcuno di cui ti fidi.',
      ],
      ejemplo: {
        enunciado: 'Un’amica da settimane non ha voglia di nulla, dorme male e ha lasciato i suoi hobby. Che cosa puoi fare?',
        pasos: [{ texto: 'Dille con affetto che cosa hai notato, e ascoltala senza giudicare né fare prediche.' }, { texto: 'Incoraggiala a parlare con un professionista e offriti di accompagnarla a cercare aiuto.' }],
      },
      preguntas: [
        { p: 'Che cos’è la salute mentale?', o: ['Poter affrontare lo stress, avere relazioni e godersi la vita, non solo non avere un disturbo', 'Non piangere mai', 'Essere sempre felici', 'Avere tanta memoria'], c: 0 },
        { p: 'Quali sono i problemi di salute mentale più comuni?', o: ['La depressione e i disturbi d’ansia', 'L’amnesia totale', 'Le fobie dei colori', 'Nessuno è comune'], c: 0 },
        { p: 'Che cosa distingue la depressione da un giorno triste?', o: ['Dura settimane e tocca sonno, appetito ed energia', 'Niente, è la stessa cosa', 'Dura solo un’ora', 'Si nota sempre in faccia'], c: 0 },
        { p: 'La depressione si cura?', o: ['Sì: con psicoterapia e a volte farmaci', 'No, mai', 'Solo con la forza di volontà', 'Solo con una vacanza'], c: 0 },
        { p: 'Che cosa fare se qualcuno dice di volersi fare del male?', o: ['Prenderlo sul serio, non lasciarlo solo e cercare aiuto professionale', 'Cambiare discorso', 'Pensare che esageri', 'Tenere il segreto'], c: 0 },
        { p: 'Chiedere un aiuto psicologico è…', o: ['Un atto di forza e di cura di sé', 'Un segno di debolezza', 'Solo per i casi estremi', 'Inutile'], c: 0 },
        { p: 'Come stare accanto a qualcuno che sta male?', o: ['Ascoltare senza giudicare e incoraggiarlo a cercare aiuto', 'Dirgli che non è niente', 'Dargli tanti consigli senza ascoltare', 'Evitarlo'], c: 0 },
        { p: 'Quante persone, più o meno, hanno un problema di salute mentale nel corso della vita?', o: ['Una su quattro', 'Una su mille', 'Nessuna', 'Tutte, sempre'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Come percepiamo, prestiamo attenzione e ricordiamo, e come usarlo per imparare meglio: la psicologia più utile per studiare.',
      errores: [
        'Credere di vedere la realtà così com’è: il cervello interpreta ciò che percepisce.',
        'Affidarsi a rileggere e sottolineare: esercitarsi a ricordare funziona molto meglio.',
        'Pensare che la memoria registri come una videocamera: ricostruisce, e può sbagliare.',
      ],
      consejo: 'Finita una lezione, chiudi la teoria e prova a spiegarla ad alta voce: è pratica del recupero.',
    },
    desarrollo: {
      intro: 'Come si costruisce il pensiero nell’infanzia, che cos’è la personalità e come ci influenzano gli altri.',
      errores: [
        'Vedere i tratti di personalità come caselle: sono continui e cambiano poco a poco.',
        'Credere di non farsi influenzare dal gruppo: gli esperimenti mostrano il contrario.',
        'Pensare che il gioco dei bambini sia tempo perso: è così che imparano.',
      ],
      consejo: 'La prossima volta che giudichi qualcuno, chiediti quali circostanze potrebbero spiegare ciò che ha fatto.',
    },
    bienestar: {
      intro: 'Che cosa sono le emozioni, lo stress e l’ansia, come gestirli e quando chiedere aiuto. Sono informazioni generali: non sostituiscono il supporto di un professionista.',
      errores: [
        'Confondere regolare un’emozione con reprimerla.',
        'Evitare sempre ciò che fa paura: dà sollievo per un po’, ma l’ansia cresce.',
        'Pensare che chiedere aiuto sia da deboli: è un modo di prendersi cura di sé.',
      ],
      consejo: 'Se tu o qualcuno vicino a te sta attraversando un momento difficile, parlarne oggi con una persona di fiducia o con un professionista è il primo passo.',
    },
  },
}
