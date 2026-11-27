import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'Il corpo umano',
    nutricion: 'Nutrizione',
    prevencion: 'Prevenzione e primo soccorso',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Gli apparati del corpo',
      teoria: [
        'Il corpo è organizzato in livelli: cellule, tessuti, organi e apparati. Ogni apparato riunisce organi che lavorano insieme: il digerente trasforma il cibo, il respiratorio scambia i gas, il circolatorio distribuisce il sangue, il nervoso coordina e l’immunitario difende.',
        'Gli apparati non lavorano da soli: per correre, il sistema nervoso dà l’ordine, muscoli e ossa (l’apparato locomotore) si muovono, il respiratorio prende più ossigeno e il circolatorio lo porta più in fretta ai muscoli.',
        'L’omeostasi è l’equilibrio interno che il corpo mantiene: una temperatura vicina a 37 °C, l’acqua, lo zucchero nel sangue, la pressione. Quando qualcosa si sposta, il corpo reagisce: sudare quando fa caldo o tremare quando fa freddo ne sono esempi.',
      ],
      ejemplo: {
        enunciado: 'Quali apparati intervengono quando mangi una mela?',
        pasos: [{ texto: 'Il digerente la sminuzza, la digerisce e ne assorbe i nutrienti nell’intestino.' }, { texto: 'Il circolatorio distribuisce quei nutrienti, e il nervoso coordina masticazione e deglutizione.' }],
      },
      preguntas: [
        { p: 'Qual è l’ordine corretto di organizzazione del corpo?', o: ['Cellule, tessuti, organi, apparati', 'Organi, cellule, apparati, tessuti', 'Tessuti, cellule, apparati, organi', 'Apparati, organi, cellule, tessuti'], c: 0 },
        { p: 'Quale apparato scambia ossigeno e anidride carbonica?', o: ['Il respiratorio', 'Il digerente', 'Il nervoso', 'L’escretore'], c: 0 },
        { p: 'Quale sistema difende il corpo dai microbi?', o: ['L’immunitario', 'Lo scheletrico', 'Il digerente', 'L’endocrino'], c: 0 },
        { p: 'Che cos’è l’omeostasi?', o: ['L’equilibrio interno che il corpo mantiene', 'Una malattia del sangue', 'La crescita delle ossa', 'La digestione dei grassi'], c: 0 },
        { p: 'Perché sudiamo quando fa caldo?', o: ['Per abbassare la temperatura del corpo', 'Per guadagnare acqua', 'Per digerire meglio', 'Per produrre energia'], c: 0, x: 'Evaporando, il sudore porta via calore dalla pelle.' },
        { p: 'Quale organo filtra il sangue e produce l’urina?', o: ['Il rene', 'Il fegato', 'Il polmone', 'Lo stomaco'], c: 0 },
        { p: 'Qual è la temperatura normale approssimativa del corpo?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Quale sistema produce ormoni, come l’insulina?', o: ['L’endocrino', 'Il respiratorio', 'Il muscolare', 'Il linfatico'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'Il cuore e la circolazione',
      teoria: [
        'Il cuore è un muscolo con quattro cavità (due atri e due ventricoli) che pompa senza sosta. Le arterie portano il sangue via dal cuore; le vene lo riportano; i capillari, sottilissimi, fanno lo scambio con ogni cellula.',
        'Ci sono due circuiti: il polmonare, che porta il sangue ai polmoni a caricarsi di ossigeno, e il sistemico, che lo distribuisce in tutto il corpo. A riposo un adulto ha di solito tra 60 e 100 battiti al minuto.',
        'Il polso si prende al polso o al collo: si contano i battiti in 15 secondi e si moltiplica per 4. Una stima semplice della frequenza massima è $220 − età$, utile per regolare l’intensità dell’esercizio.',
      ],
      formula: 'FCmax ≈ 220 − età',
      ejemplo: {
        enunciado: 'Conti 18 battiti in 15 secondi. Qual è il tuo polso?',
        pasos: [{ texto: '15 secondi sono un quarto di minuto: moltiplica per 4.' }, { texto: '$18 · 4 = 72$ battiti al minuto: normale a riposo.' }],
      },
      preguntas: [
        { p: 'Quante cavità ha il cuore umano?', o: ['Quattro', 'Due', 'Tre', 'Sei'], c: 0 },
        { p: 'Quali vasi portano il sangue dal cuore al corpo?', o: ['Le arterie', 'Le vene', 'I nervi', 'I vasi linfatici'], c: 0 },
        { p: 'Dove avviene lo scambio di sostanze con le cellule?', o: ['Nei capillari', 'Nell’aorta', 'Negli atri', 'Nelle valvole'], c: 0 },
        { p: 'A che cosa serve la circolazione polmonare?', o: ['A far caricare il sangue di ossigeno', 'A digerire il cibo', 'A filtrare l’urina', 'A produrre ormoni'], c: 0 },
        { p: 'Qual è il polso normale di un adulto a riposo?', o: ['Tra 60 e 100 battiti al minuto', 'Tra 20 e 40', 'Tra 150 e 200', 'Più di 220'], c: 0 },
        { p: 'Dove si prende facilmente il polso?', o: ['Al polso o al collo', 'Al ginocchio', 'All’orecchio', 'Al gomito'], c: 0 },
        { p: 'Con la formula 220 − età, qual è la frequenza massima stimata a 40 anni?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ battiti al minuto.' },
        { p: 'Che cosa aiuta a mantenere sano il cuore?', o: ['Esercizio regolare e non fumare', 'Dormire meno', 'Mangiare più sale', 'Stare seduti tutto il giorno'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'Il cervello e i nervi',
      teoria: [
        'Il sistema nervoso ha una parte centrale (encefalo e midollo spinale) e una periferica (i nervi che raggiungono tutto il corpo). Le sue cellule, i neuroni, comunicano con segnali elettrici e chimici attraverso le sinapsi.',
        'Ogni zona del cervello si specializza: la corteccia frontale pianifica e decide, il lobo occipitale elabora la vista, il cervelletto coordina movimento ed equilibrio, e il tronco encefalico controlla respiro e battito.',
        'I riflessi, come ritrarre la mano da qualcosa di caldo, passano dal midollo spinale senza aspettare il cervello: per questo sono così rapidi. Dormire bene è fondamentale: durante il sonno il cervello consolida la memoria e si ripulisce dalle scorie.',
      ],
      ejemplo: {
        enunciado: 'Tocchi una pentola bollente e ritrai la mano prima di sentire dolore. Perché?',
        pasos: [{ texto: 'È un riflesso: il segnale va dal nervo al midollo spinale e torna al muscolo.' }, { texto: 'L’avviso al cervello, che produce la sensazione di dolore, arriva un istante dopo.' }],
      },
      preguntas: [
        { p: 'Che cosa forma il sistema nervoso centrale?', o: ['L’encefalo e il midollo spinale', 'I nervi di braccia e gambe', 'Il cuore e i vasi', 'Gli occhi e le orecchie'], c: 0 },
        { p: 'Come si chiamano le cellule che trasmettono gli impulsi nervosi?', o: ['Neuroni', 'Globuli rossi', 'Cellule ossee', 'Piastrine'], c: 0 },
        { p: 'Come si chiama la connessione tra due neuroni?', o: ['Sinapsi', 'Arteria', 'Alveolo', 'Tendine'], c: 0 },
        { p: 'Quale parte dell’encefalo coordina l’equilibrio?', o: ['Il cervelletto', 'Il lobo frontale', 'L’ipofisi', 'Il talamo'], c: 0 },
        { p: 'Che cosa controlla il tronco encefalico?', o: ['Il respiro e il battito', 'Il linguaggio scritto', 'La visione dei colori', 'L’olfatto'], c: 0 },
        { p: 'Perché i riflessi sono così rapidi?', o: ['Perché il segnale passa dal midollo senza aspettare il cervello', 'Perché sono volontari', 'Perché li controlla lo stomaco', 'Perché viaggiano nel sangue'], c: 0 },
        { p: 'Quale lobo elabora soprattutto la vista?', o: ['L’occipitale', 'Il frontale', 'Il temporale', 'Il parietale'], c: 0 },
        { p: 'Che cosa fa il cervello durante il sonno, tra l’altro?', o: ['Consolida la memoria', 'Smette del tutto di funzionare', 'Fabbrica globuli rossi', 'Digerisce la cena'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'I macronutrienti',
      teoria: [
        'I macronutrienti sono ciò che mangiamo in quantità maggiore e ci danno energia: carboidrati (pane, riso, frutta), proteine (carne, uova, legumi) e grassi (olio, frutta secca). L’energia si misura in chilocalorie (kcal).',
        'Un grammo di carboidrati o di proteine fornisce circa 4 kcal; un grammo di grassi, circa 9. Per questo i cibi grassi concentrano molta energia in poco volume. La fibra, un tipo di carboidrato, non dà quasi energia ma aiuta la digestione.',
        'Le proteine costruiscono e riparano i tessuti; i carboidrati sono il carburante preferito di cervello e muscoli; i grassi formano le membrane e trasportano vitamine. Una dieta equilibrata combina i tre, con più verdure, legumi e cereali integrali che cibi ultraprocessati.',
      ],
      formula: 'kcal = 4 · carboidrati + 4 · proteine + 9 · grassi',
      ejemplo: {
        enunciado: 'Uno yogurt ha 12 g di carboidrati, 6 g di proteine e 3 g di grassi. Quante kcal fornisce?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Quante kcal fornisce circa un grammo di grassi?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Quante kcal fornisce circa un grammo di proteine?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Qual è la funzione principale delle proteine?', o: ['Costruire e riparare i tessuti', 'Colorare la pelle', 'Immagazzinare acqua', 'Produrre fibra'], c: 0 },
        { p: 'Quale di questi alimenti è ricco di carboidrati?', o: ['Il riso', 'L’olio', 'L’uovo', 'Il burro'], c: 0 },
        { p: 'Che cosa fa la fibra?', o: ['Aiuta la digestione e non dà quasi energia', 'Dà molta energia rapida', 'Fornisce proteine di qualità', 'Fornisce vitamina D'], c: 0 },
        { p: 'Quale di questi alimenti è una buona fonte di proteine vegetali?', o: ['Le lenticchie', 'Lo zucchero', 'La lattuga', 'L’acqua'], c: 0 },
        { p: 'Perché la frutta secca ha tante calorie?', o: ['Perché è ricca di grassi', 'Perché contiene molta acqua', 'Perché ha fibra', 'Perché è salata'], c: 0 },
        { p: 'Qual è il carburante preferito del cervello?', o: ['Il glucosio (carboidrati)', 'I grassi saturi', 'Le proteine', 'Il sale'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Peso, IMC e bilancio energetico',
      teoria: [
        'L’indice di massa corporea mette in relazione peso e statura: $IMC = peso / altezza²$ (kg e metri). Negli adulti, da 18,5 a 24,9 si considera normopeso; da 25 a 29,9, sovrappeso; da 30 in su, obesità.',
        'L’IMC è una guida rapida, non una diagnosi: non distingue muscolo da grasso, perciò uno sportivo muscoloso può risultare alto. La circonferenza della vita aggiunge informazioni sul grasso addominale, il più legato al rischio cardiovascolare.',
        'Il peso cambia secondo il bilancio energetico: se assumi più energia di quella che consumi, il corpo la immagazzina; se ne consumi di più, usa le riserve. Muoversi ogni giorno, dormire bene e mangiare cibi poco lavorati aiuta più delle diete estreme.',
      ],
      formula: 'IMC = peso (kg) / altezza² (m)',
      ejemplo: {
        enunciado: 'Una persona pesa 72 kg ed è alta 1,75 m. Qual è il suo IMC?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: normopeso.' }],
      },
      preguntas: [
        { p: 'Che cosa mette in relazione l’IMC?', o: ['Il peso con la statura', 'L’età con il polso', 'Il grasso con l’acqua', 'L’altezza con l’età'], c: 0 },
        { p: 'Negli adulti, quale IMC indica normopeso?', o: ['Da 18,5 a 24,9', 'Da 10 a 15', 'Da 30 a 35', 'Oltre 40'], c: 0 },
        { p: 'Un IMC di 27 in un adulto indica…', o: ['Sovrappeso', 'Sottopeso', 'Normopeso', 'Obesità grave'], c: 0 },
        { p: 'Qual è un limite dell’IMC?', o: ['Non distingue muscolo da grasso', 'Vale solo per i bambini', 'Serve un esame del sangue', 'Cambia ogni ora'], c: 0 },
        { p: 'Quale misura informa sul grasso addominale?', o: ['La circonferenza della vita', 'Il numero di scarpe', 'Il polso', 'La temperatura'], c: 0 },
        { p: 'Se per settimane assumi più energia di quella che consumi, di solito…', o: ['Aumenti di peso', 'Perdi peso', 'Resti sempre uguale', 'Diventi più alto'], c: 0 },
        { p: 'Che cosa aiuta di più a mantenere un peso sano nel tempo?', o: ['Muoversi ogni giorno e mangiare poco lavorato', 'Saltare i pasti', 'Diete di un solo alimento', 'Dormire pochissimo'], c: 0 },
        { p: 'Una persona di 60 kg è alta 1,60 m. Qual è il suo IMC approssimativo?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitamine, minerali e acqua',
      teoria: [
        'I micronutrienti servono in piccole quantità ma sono indispensabili. Le vitamine regolano processi: la C aiuta le difese e l’assorbimento del ferro, la D a fissare il calcio, la A la vista, la B12 a formare i globuli rossi.',
        'I minerali formano strutture e regolano funzioni: il calcio, le ossa; il ferro, l’emoglobina che trasporta ossigeno; sodio e potassio, l’equilibrio dei liquidi. L’eccesso di sale è legato alla pressione alta.',
        'L’acqua è più della metà del peso del corpo. Si perde respirando, sudando e urinando, e va reintegrata; la sete e l’urina scura avvertono che manca. Frutta e verdura varie forniscono quasi tutti i micronutrienti.',
      ],
      ejemplo: {
        enunciado: 'Perché conviene mangiare frutta ricca di vitamina C con le lenticchie?',
        pasos: [{ texto: 'Le lenticchie forniscono ferro di origine vegetale, che si assorbe con difficoltà.' }, { texto: 'La vitamina C migliora questo assorbimento.' }],
      },
      preguntas: [
        { p: 'Quale vitamina aiuta a fissare il calcio nelle ossa?', o: ['La D', 'La C', 'La K', 'La B1'], c: 0 },
        { p: 'Quale minerale fa parte dell’emoglobina?', o: ['Il ferro', 'Il sodio', 'Lo iodio', 'Il fluoro'], c: 0 },
        { p: 'A che cosa è legato l’eccesso di sale?', o: ['Alla pressione alta', 'Alla miopia', 'Alla caduta dei capelli', 'Alla mancanza di sonno'], c: 0 },
        { p: 'Quale vitamina si produce nella pelle con la luce del sole?', o: ['La D', 'La A', 'La C', 'La B12'], c: 0 },
        { p: 'Quale segnale indica che manca acqua?', o: ['Sete e urina scura', 'Urina molto chiara', 'Più energia', 'Voglia di dolci'], c: 0 },
        { p: 'Quale minerale è fondamentale per ossa e denti?', o: ['Il calcio', 'Il sodio', 'Il rame', 'Il ferro'], c: 0 },
        { p: 'Quale vitamina si trova soprattutto negli alimenti di origine animale e forma i globuli rossi?', o: ['La B12', 'La C', 'La E', 'La K'], c: 0 },
        { p: 'Quale parte del peso corporeo è acqua, più o meno?', o: ['Più della metà', 'Circa il 10 %', 'Circa il 90 %', 'Quasi niente'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Abitudini sane',
      teoria: [
        'Gran parte della salute si gioca nella vita di tutti i giorni. Per gli adulti la raccomandazione generale è almeno 150 minuti di attività moderata a settimana (come camminare a passo svelto), più esercizi di forza due volte a settimana, e muoversi spesso invece di stare seduti per ore.',
        'Dormire tra 7 e 9 ore permette al corpo di ripararsi e alla mente di consolidare ciò che ha imparato. Orari regolari, pochi schermi prima di dormire e una stanza buia e fresca aiutano a dormire meglio.',
        'Non fumare, limitare l’alcol, curare la salute mentale e fare controlli periodici (pressione, analisi, screening secondo l’età) prevengono molte malattie. I cambiamenti piccoli e costanti funzionano meglio di quelli drastici.',
      ],
      ejemplo: {
        enunciado: 'Cammini a passo svelto 30 minuti, 5 giorni a settimana. Rispetti la raccomandazione di attività?',
        pasos: [{ texto: '$30 · 5 = 150$ minuti di attività moderata a settimana.' }, { texto: 'Sì: raggiungi il minimo. Aggiungi la forza due giorni per completarla.' }],
      },
      preguntas: [
        { p: 'Quanta attività moderata a settimana si consiglia a un adulto?', o: ['Almeno 150 minuti', '10 minuti', '30 minuti', 'Solo nel fine settimana'], c: 0 },
        { p: 'Quante ore di sonno si consigliano a un adulto?', o: ['Tra 7 e 9', 'Tra 3 e 4', 'Tra 11 e 12', 'È indifferente'], c: 0 },
        { p: 'Che cosa aiuta a dormire meglio?', o: ['Orari regolari e pochi schermi prima di dormire', 'Caffè la sera', 'Una stanza molto illuminata', 'Una cena abbondante e molto tardi'], c: 0 },
        { p: 'Quante volte a settimana si consigliano esercizi di forza?', o: ['Almeno due', 'Mai', 'Una al mese', 'Sette al giorno'], c: 0 },
        { p: 'Quale di queste abitudini previene più malattie?', o: ['Non fumare', 'Saltare la colazione', 'Bere bibite zuccherate', 'Dormire con la TV accesa'], c: 0 },
        { p: 'A che cosa servono i controlli periodici?', o: ['A scoprire i problemi in tempo', 'A non dover dormire', 'A sostituire l’esercizio', 'A niente'], c: 0 },
        { p: 'Quale tipo di cambiamento di abitudini dura di più?', o: ['Piccolo e costante', 'Drastico e da un giorno all’altro', 'Solo in vacanza', 'Quello che non si misura'], c: 0 },
        { p: 'Che cosa conviene fare se stai seduto per molte ore?', o: ['Alzarti e muoverti spesso', 'Stare più dritto senza muoverti', 'Mangiare di più', 'Niente'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Microbi, difese e vaccini',
      teoria: [
        'Molte malattie sono causate da microbi: batteri, virus, funghi e parassiti. Si trasmettono per via aerea, per contatto, con acqua o cibo contaminati, o con punture. Lavarsi le mani è una delle misure più efficaci per fermare il contagio.',
        'Il sistema immunitario riconosce gli invasori e produce anticorpi; inoltre conserva una memoria, ed è per questo che certe malattie non si ripetono. Gli antibiotici funzionano contro i batteri, non contro i virus come quello del raffreddore.',
        'Un vaccino insegna al sistema immunitario a riconoscere un microbo senza passare per la malattia. Quando si vaccina la maggioranza, il microbo circola meno e protegge anche chi non può vaccinarsi (immunità di gregge). Grazie alla vaccinazione il vaiolo è stato eradicato nel 1980.',
      ],
      ejemplo: {
        enunciado: 'Perché non serve prendere antibiotici per un raffreddore?',
        pasos: [{ texto: 'Il raffreddore è causato da un virus.' }, { texto: 'Gli antibiotici agiscono solo contro i batteri; usarli senza bisogno favorisce inoltre la resistenza dei batteri.' }],
      },
      preguntas: [
        { p: 'Contro che cosa agiscono gli antibiotici?', o: ['Contro i batteri', 'Contro i virus', 'Contro le allergie', 'Contro il dolore'], c: 0 },
        { p: 'Che cosa produce il sistema immunitario per neutralizzare gli invasori?', o: ['Anticorpi', 'Ormoni', 'Enzimi digestivi', 'Glucosio'], c: 0 },
        { p: 'Come funziona un vaccino?', o: ['Insegna alle difese a riconoscere un microbo', 'Uccide tutti i microbi del corpo', 'Sostituisce i globuli bianchi', 'Cura qualsiasi malattia avanzata'], c: 0 },
        { p: 'Che cos’è l’immunità di gregge?', o: ['La protezione di tutti quando si vaccina la maggioranza', 'Una malattia contagiosa', 'Un tipo di antibiotico', 'Vaccinare solo gli adulti'], c: 0 },
        { p: 'Quale malattia è stata dichiarata eradicata nel 1980 grazie ai vaccini?', o: ['Il vaiolo', 'L’influenza', 'Il raffreddore', 'La varicella'], c: 0 },
        { p: 'Qual è una delle misure più efficaci per evitare il contagio?', o: ['Lavarsi le mani', 'Prendere antibiotici per sicurezza', 'Dormire con la finestra chiusa', 'Mangiare piccante'], c: 0 },
        { p: 'Che cosa causa il raffreddore comune?', o: ['Un virus', 'Un batterio', 'Il freddo da solo', 'Un fungo'], c: 0 },
        { p: 'Che cosa favorisce l’uso scorretto degli antibiotici?', o: ['Che i batteri diventino resistenti', 'Che i virus scompaiano', 'Che crescano le ossa', 'Niente'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Primo soccorso',
      teoria: [
        'In un’emergenza la sequenza è Proteggere, Avvisare e Soccorrere: assicurati prima che non ci sia pericolo per te né per la vittima, chiama il numero di emergenza del tuo paese e poi aiuta con quello che sai fare.',
        'Se una persona non risponde e non respira normalmente, bisogna iniziare la rianimazione cardiopolmonare (RCP): compressioni al centro del torace, forti e rapide, a 100–120 al minuto. Se sei formato, alterna 30 compressioni e 2 ventilazioni; altrimenti, solo compressioni. Se c’è un defibrillatore (DAE), usalo seguendo le sue istruzioni.',
        'Altre situazioni comuni: in caso di emorragia, premi sulla ferita con un panno pulito; per un’ustione lieve, acqua fresca per circa 10–20 minuti, niente ghiaccio né rimedi casalinghi; in caso di soffocamento con tosse, incoraggia a tossire, e se la persona non riesce a respirare, colpi sulla schiena e compressioni addominali.',
      ],
      formula: 'RCP: 30 compressioni + 2 ventilazioni · 100–120 al minuto',
      ejemplo: {
        enunciado: 'Trovi qualcuno a terra per strada. Che cosa fai per prima cosa?',
        pasos: [{ texto: 'Proteggere: controlla che non ci siano traffico o altri pericoli.' }, { texto: 'Verifica se risponde e respira, avvisa i soccorsi e, se non respira normalmente, inizia la RCP.' }],
      },
      preguntas: [
        { p: 'Qual è la sequenza di base in un’emergenza?', o: ['Proteggere, avvisare e soccorrere', 'Soccorrere, proteggere e avvisare', 'Avvisare e andarsene', 'Aspettare che arrivi qualcuno'], c: 0 },
        { p: 'A che ritmo si fanno le compressioni della RCP?', o: ['100–120 al minuto', '20–30 al minuto', '200–250 al minuto', 'Una ogni 10 secondi'], c: 0 },
        { p: 'Quando si inizia la RCP?', o: ['Se la persona non risponde e non respira normalmente', 'Se ha mal di testa', 'Se ha la febbre', 'Se dorme e respira bene'], c: 0 },
        { p: 'Quale rapporto tra compressioni e ventilazioni si usa nella RCP dell’adulto?', o: ['30 e 2', '5 e 1', '15 e 15', '2 e 30'], c: 0 },
        { p: 'Che cosa fare per un’ustione lieve?', o: ['Acqua fresca per qualche minuto', 'Mettere ghiaccio direttamente', 'Spalmare burro', 'Bucare le vesciche'], c: 0 },
        { p: 'Che cosa fare per una ferita che sanguina?', o: ['Premerla con un panno pulito', 'Pulirla con alcol e lasciarla all’aria', 'Metterci terra', 'Ignorarla'], c: 0 },
        { p: 'A che cosa serve un DAE?', o: ['A dare una scarica che può ristabilire il ritmo del cuore', 'A misurare la febbre', 'A immobilizzare fratture', 'A dare ossigeno'], c: 0 },
        { p: 'Se qualcuno si strozza ma tossisce con forza, che cosa fai?', o: ['Lo incoraggi a continuare a tossire', 'Gli dai subito dell’acqua', 'Lo sdrai a pancia in su', 'Gli dai colpi sul petto'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Come è organizzato il corpo e come lavorano insieme i suoi apparati: dal cuore che pompa al cervello che coordina.',
      errores: [
        'Pensare agli organi separatamente: quasi tutto ciò che fai mette al lavoro più apparati insieme.',
        'Confondere arterie e vene: le arterie escono dal cuore, le vene vi ritornano.',
        'Credere che i riflessi li decida il cervello: passano dal midollo spinale.',
      ],
      consejo: 'Misurati il polso a riposo e dopo aver fatto qualche rampa di scale: vedrai la circolazione adattarsi in tempo reale.',
    },
    nutricion: {
      intro: 'Di che cosa è fatto il cibo e che cosa fa nel corpo: energia, costruzione e regolazione, e il suo legame con il peso.',
      errores: [
        'Dimenticare che i grassi forniscono più del doppio di energia per grammo rispetto a carboidrati o proteine.',
        'Prendere l’IMC per una diagnosi: è una guida che non distingue muscolo da grasso.',
        'Credere che le vitamine diano energia: regolano processi ma non forniscono calorie.',
      ],
      consejo: 'Leggi l’etichetta di un alimento che mangi spesso e calcola le sue kcal con la formula di questa unità.',
    },
    prevencion: {
      intro: 'Ciò che protegge di più la salute: abitudini quotidiane, difese e vaccini, e che cosa fare nei primi minuti di un’emergenza. Sono informazioni generali: in caso di dubbio, chiedi a un professionista.',
      errores: [
        'Usare antibiotici contro i virus come quello del raffreddore: non servono e favoriscono le resistenze.',
        'Mettere ghiaccio o rimedi casalinghi su un’ustione: la cosa giusta è l’acqua fresca.',
        'Iniziare a soccorrere senza proteggerti né avvisare prima i soccorsi.',
      ],
      consejo: 'Cerca un corso in presenza di primo soccorso e RCP: esercitarsi su un manichino non si sostituisce con la teoria.',
    },
  },
}
