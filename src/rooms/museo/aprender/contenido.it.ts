import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'Il mondo antico',
    moderna: 'Età moderna e contemporanea',
    patrimonio: 'Patrimonio e memoria',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'Le prime civiltà',
      teoria: [
        "Circa 11 000 anni fa, nella Mezzaluna fertile (tra il Tigri e l'Eufrate, il Nilo e il Levante), le persone iniziarono a coltivare e ad allevare animali: nacquero i villaggi e, con le eccedenze, le città.",
        "In Mesopotamia i Sumeri inventarono la scrittura cuneiforme verso il 3200 a.C., su tavolette d'argilla. Babilonia lasciò uno dei primi codici di leggi, quello di Hammurabi.",
        "In Egitto il Nilo e le sue piene sostennero un regno governato dai faraoni, con la scrittura geroglifica e le piramidi come tombe reali.",
      ],
      ejemplo: {
        enunciado: 'Perché le prime civiltà nascono accanto a grandi fiumi?',
        pasos: [{ texto: "I fiumi danno acqua per irrigare e terra fertile a ogni piena." }, { texto: "Più cibo permette più persone, città e mestieri diversi dall'agricoltura." }],
      },
      preguntas: [
        { p: 'Quale popolo inventò la scrittura cuneiforme?', o: ['I Sumeri', 'Gli Egizi', 'I Greci', 'I Fenici'], c: 0 },
        { p: 'Tra quali fiumi si trovava la Mesopotamia?', o: ['Tigri ed Eufrate', 'Nilo e Giordano', 'Indo e Gange', 'Danubio e Reno'], c: 0, x: 'Mesopotamia significa «tra i fiumi».' },
        { p: "Che cos'era il Codice di Hammurabi?", o: ['Una delle prime raccolte di leggi scritte', 'Un calendario egizio', 'Un poema epico greco', 'Una mappa di Babilonia'], c: 0 },
        { p: 'Per cosa furono costruite le piramidi di Giza?', o: ['Come tombe dei faraoni', 'Come templi greci', 'Come granai', 'Come osservatori romani'], c: 0 },
        { p: 'Quale cambiamento permise la nascita delle prime città?', o: ["L'agricoltura", 'La stampa', 'La ruota idraulica', 'La cartamoneta'], c: 0 },
      ],
      fechas: [
        { t: 'Primi villaggi agricoli nella Mezzaluna fertile', a: -9000 },
        { t: 'Scrittura cuneiforme a Sumer', a: -3200 },
        { t: 'Grande Piramide di Giza', a: -2560 },
        { t: 'Codice di Hammurabi', a: -1754 },
        { t: 'Regno di Tutankhamon', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: "L'antica Grecia",
      teoria: [
        'La Grecia non era un paese ma tante città-stato (poleis) indipendenti, come Atene e Sparta, che condividevano lingua, dèi e Giochi olimpici.',
        "Atene creò la democrazia: i cittadini maschi votavano le leggi in assemblea (donne, schiavi e stranieri ne erano esclusi). Lì pensarono Socrate, Platone e Aristotele, fondatori della filosofia occidentale.",
        "Alessandro Magno, re di Macedonia, conquistò dalla Grecia all'India e diffuse la cultura greca in Oriente: l'età ellenistica.",
      ],
      ejemplo: {
        enunciado: "In cosa la democrazia ateniese somiglia a quella attuale e in cosa no?",
        pasos: [{ texto: 'Somiglia: le leggi si votano.' }, { texto: 'Non somiglia: si votava direttamente, e solo una minoranza della popolazione.' }],
      },
      preguntas: [
        { p: "Che cos'era una polis?", o: ['Una città-stato indipendente', 'Un tempio', 'Un tipo di nave', 'Un esercito'], c: 0 },
        { p: 'Quale città greca è la culla della democrazia?', o: ['Atene', 'Sparta', 'Troia', 'Corinto'], c: 0 },
        { p: 'Chi fu il maestro di Alessandro Magno?', o: ['Aristotele', 'Socrate', 'Omero', 'Pitagora'], c: 0 },
        { p: "Chi NON poteva votare nell'Atene classica?", o: ['Donne, schiavi e stranieri', 'Solo gli schiavi', 'I soldati', 'Chi aveva più di 40 anni'], c: 0 },
        { p: "A chi si attribuiscono l'Iliade e l'Odissea?", o: ['Omero', 'Platone', 'Erodoto', 'Sofocle'], c: 0 },
      ],
      fechas: [
        { t: 'Primi Giochi olimpici', a: -776 },
        { t: 'Riforme democratiche di Clistene ad Atene', a: -508 },
        { t: 'Battaglia di Maratona', a: -490 },
        { t: 'Morte di Socrate', a: -399 },
        { t: 'Morte di Alessandro Magno', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Roma',
      teoria: [
        "Secondo la leggenda, Romolo fondò Roma nel 753 a.C. Fu regno, poi repubblica (governata da consoli e Senato) e, da Augusto in poi, impero.",
        "Roma dominò tutto il Mediterraneo e lasciò il latino (madre dell'italiano, dello spagnolo, del francese…), il diritto romano, strade, acquedotti e città in tutta Europa.",
        "Nel 395 l'impero si divise in due. Quello d'Occidente cadde nel 476; quello d'Oriente (Bisanzio) durò fino al 1453.",
      ],
      ejemplo: {
        enunciado: "Perché diciamo che l'italiano è una lingua romanza?",
        pasos: [{ texto: 'Deriva dal latino parlato dai Romani.' }, { texto: '«Romanzo» vuol dire «alla maniera di Roma».' }],
      },
      preguntas: [
        { p: 'Chi fu il primo imperatore romano?', o: ['Augusto', 'Giulio Cesare', 'Nerone', 'Costantino'], c: 0, x: 'Giulio Cesare fu dittatore, ma mai imperatore.' },
        { p: 'Che lingua parlavano i Romani?', o: ['Latino', 'Greco', 'Italiano', 'Etrusco'], c: 0 },
        { p: "Quale città seppellì il Vesuvio nell'anno 79?", o: ['Pompei', 'Roma', 'Cartagine', 'Atene'], c: 0 },
        { p: 'Quale organo aveva molto potere nella Repubblica romana?', o: ['Il Senato', 'Il faraone', "L'assemblea di Sparta", 'Il Parlamento inglese'], c: 0 },
        { p: "Quale parte dell'impero sopravvisse fino al 1453?", o: ["Quella d'Oriente (Bisanzio)", "Quella d'Occidente", "L'Hispania", 'Nessuna'], c: 0 },
      ],
      fechas: [
        { t: 'Fondazione leggendaria di Roma', a: -753 },
        { t: 'Nasce la Repubblica romana', a: -509 },
        { t: 'Assassinio di Giulio Cesare', a: -44 },
        { t: 'Il Vesuvio seppellisce Pompei', a: 79 },
        { t: "Caduta dell'Impero romano d'Occidente", a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'Le civiltà delle Americhe',
      teoria: [
        "In Mesoamerica gli Olmechi furono una delle prime culture complesse. Seguirono Teotihuacan, i Maya —con una propria scrittura, un calendario molto preciso e l'uso dello zero— e, nel XIV secolo, i Mexica, che fondarono Tenochtitlan su un isolotto del lago Texcoco.",
        "Sulle Ande gli Inca costruirono il più grande impero d'America, unito da migliaia di chilometri di strade, con Cusco come capitale e città come Machu Picchu.",
        "L'arrivo degli europei dal 1492 portò la conquista, epidemie che decimarono la popolazione e uno scambio di piante, animali e culture tra continenti.",
      ],
      ejemplo: {
        enunciado: "Quali prodotti delle Americhe cambiarono il cibo del mondo?",
        pasos: [{ texto: 'Il mais, la patata, il pomodoro, il cacao e il peperoncino.' }, { texto: "Viaggiarono verso Europa, Africa e Asia nel cosiddetto scambio colombiano." }],
      },
      preguntas: [
        { p: 'Quale cultura usava lo zero e un calendario molto preciso?', o: ['I Maya', 'Gli Inca', 'Gli Olmechi', 'I Guaraní'], c: 0 },
        { p: 'Dove fondarono i Mexica Tenochtitlan?', o: ['Su un isolotto del lago Texcoco', 'Nella penisola dello Yucatán', 'Sulle Ande', 'Sulla costa del Pacifico'], c: 0 },
        { p: "Qual era la capitale dell'Impero inca?", o: ['Cusco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Quale di questi alimenti viene dalle Americhe?', o: ['Il cacao', 'Il grano', 'Il riso', 'La canna da zucchero'], c: 0 },
        { p: "Cosa teneva unito l'Impero inca?", o: ['Una rete di strade', 'Un grande fiume navigabile', 'Un muro di pietra', 'Una ferrovia'], c: 0 },
      ],
      fechas: [
        { t: 'Fioriscono gli Olmechi', a: -1200 },
        { t: 'Inizia il periodo classico maya', a: 250 },
        { t: 'Fondazione di Tenochtitlan', a: 1325 },
        { t: 'Costruzione di Machu Picchu', a: 1450 },
        { t: 'Caduta di Tenochtitlan', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Rinascimento e grandi viaggi',
      teoria: [
        "Tra XV e XVI secolo, in Italia e poi in tutta Europa, si tornò a guardare a Grecia e Roma: l'umanesimo mise l'essere umano al centro. Leonardo da Vinci, Michelangelo e Raffaello ne sono i grandi artisti.",
        "La stampa di Gutenberg (verso il 1450) rese i libri più economici e accelerò la diffusione delle idee, anche quelle di Lutero, che nel 1517 avviò la Riforma protestante.",
        "Portogallo e Castiglia cercarono rotte marittime verso l'Asia: Colombo arrivò in America nel 1492 e la spedizione di Magellano ed Elcano compì il primo giro del mondo.",
      ],
      ejemplo: {
        enunciado: 'Perché la stampa aiutò la Riforma?',
        pasos: [{ texto: 'Le idee di Lutero furono stampate a migliaia in poche settimane.' }, { texto: 'Prima, copiare un libro a mano richiedeva mesi.' }],
      },
      preguntas: [
        { p: 'Chi dipinse la Gioconda?', o: ['Leonardo da Vinci', 'Michelangelo', 'Raffaello', 'Botticelli'], c: 0 },
        { p: 'Quale invenzione di Gutenberg cambiò la diffusione del sapere?', o: ['La stampa a caratteri mobili', 'Il telescopio', 'La bussola', "L'orologio meccanico"], c: 0 },
        { p: 'Chi avviò la Riforma protestante?', o: ['Martin Lutero', 'Giovanni Calvino', 'Erasmo', 'Enrico VIII'], c: 0 },
        { p: 'Quale spedizione compì il primo giro del mondo?', o: ['Quella di Magellano ed Elcano', 'Quella di Colombo', 'Quella di Vasco da Gama', 'Quella di Marco Polo'], c: 0 },
        { p: "Cosa metteva al centro l'umanesimo?", o: ["L'essere umano", 'La Chiesa', 'Il re', 'La natura selvaggia'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg stampa a caratteri mobili', a: 1450 },
        { t: 'Caduta di Costantinopoli', a: 1453 },
        { t: 'Colombo arriva in America', a: 1492 },
        { t: 'Lutero pubblica le sue 95 tesi', a: 1517 },
        { t: 'Termina il primo giro del mondo', a: 1522 },
        { t: 'Copernico pubblica che la Terra gira intorno al Sole', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: "L'età delle rivoluzioni",
      teoria: [
        "L'Illuminismo (XVIII secolo) difese la ragione, la libertà e la separazione dei poteri contro la monarchia assoluta. Le sue idee ispirarono l'indipendenza degli Stati Uniti (1776) e la Rivoluzione francese (1789), con il motto «libertà, uguaglianza, fraternità».",
        "Tra il 1810 e il 1825 quasi tutta l'America spagnola divenne indipendente dalla Spagna.",
        'Nello stesso periodo iniziò in Gran Bretagna la Rivoluzione industriale: la macchina a vapore, le fabbriche e la ferrovia cambiarono il lavoro e le città.',
      ],
      ejemplo: {
        enunciado: "Cosa hanno in comune l'indipendenza degli USA e la Rivoluzione francese?",
        pasos: [{ texto: "Entrambe si basano sulle idee dell'Illuminismo." }, { texto: 'Rifiutano il potere assoluto di un re e proclamano diritti dei cittadini.' }],
      },
      preguntas: [
        { p: "Quale evento segna l'inizio della Rivoluzione francese?", o: ['La presa della Bastiglia', "L'incoronazione di Napoleone", 'La battaglia di Waterloo', 'La morte di Luigi XIV'], c: 0 },
        { p: 'Dove iniziò la Rivoluzione industriale?', o: ['In Gran Bretagna', 'In Francia', 'Negli Stati Uniti', 'In Germania'], c: 0 },
        { p: 'Chi propose la separazione dei poteri?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoleone'], c: 0 },
        { p: 'Quale movimento del XVIII secolo difendeva la ragione contro la tradizione?', o: ["L'Illuminismo", 'Il Rinascimento', 'Il Romanticismo', 'La Controriforma'], c: 0 },
        { p: 'Quale invenzione mosse le prime fabbriche?', o: ['La macchina a vapore', 'Il motore elettrico', 'Il motore a benzina', "L'energia nucleare"], c: 0 },
      ],
      fechas: [
        { t: 'Watt brevetta la sua macchina a vapore', a: 1769 },
        { t: 'Indipendenza degli Stati Uniti', a: 1776 },
        { t: 'Presa della Bastiglia', a: 1789 },
        { t: "Grido di Dolores: inizia l'indipendenza del Messico", a: 1810 },
        { t: 'Il Brasile abolisce la schiavitù', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'Il Novecento',
      teoria: [
        "Due guerre mondiali (1914–1918 e 1939–1945) segnarono il secolo. La seconda, con l'Olocausto e le bombe atomiche, portò alla nascita dell'ONU nel 1945.",
        "Poi venne la Guerra fredda tra Stati Uniti e Unione Sovietica: corsa agli armamenti e corsa allo spazio, che portò l'uomo sulla Luna nel 1969. Finì con la caduta del Muro di Berlino (1989) e la fine dell'URSS (1991).",
        "Fu anche il secolo della decolonizzazione di Africa e Asia, del voto alle donne, dei diritti civili e della nascita di internet.",
      ],
      ejemplo: {
        enunciado: 'Perché la Guerra fredda fu detta «fredda»?',
        pasos: [{ texto: 'Le due superpotenze non si affrontarono mai direttamente.' }, { texto: 'Competerono con armi, spionaggio, propaganda e guerre in altri paesi.' }],
      },
      preguntas: [
        { p: "Quale organizzazione nacque nel 1945 per evitare un'altra guerra mondiale?", o: ["L'ONU", 'La NATO', "L'Unione europea", 'La Società delle Nazioni'], c: 0, x: 'La Società delle Nazioni era quella del 1919, e fallì.' },
        { p: "Chi fu il primo essere umano a camminare sulla Luna?", o: ['Neil Armstrong', 'Jurij Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin fu il primo ad andare nello spazio (1961).' },
        { p: 'Cosa simboleggiò la caduta del Muro di Berlino?', o: ['La fine della Guerra fredda', "L'inizio della Seconda guerra mondiale", "La nascita dell'ONU", "Lo sbarco sulla Luna"], c: 0 },
        { p: 'Quale evento scatenò la Prima guerra mondiale?', o: ["L'assassinio dell'arciduca Francesco Ferdinando", "L'invasione della Polonia", "L'attacco a Pearl Harbor", 'La Rivoluzione russa'], c: 0, x: "L'invasione della Polonia aprì la Seconda." },
        { p: 'Tra quali potenze fu la Guerra fredda?', o: ['Stati Uniti e Unione Sovietica', 'Germania e Francia', 'Cina e Giappone', 'Regno Unito e Spagna'], c: 0 },
      ],
      fechas: [
        { t: 'Inizia la Rivoluzione messicana', a: 1910 },
        { t: 'Inizia la Prima guerra mondiale', a: 1914 },
        { t: 'Rivoluzione russa', a: 1917 },
        { t: 'Inizia la Seconda guerra mondiale', a: 1939 },
        { t: 'Sbarco sulla Luna', a: 1969 },
        { t: 'Caduta del Muro di Berlino', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Come si fa la storia',
      teoria: [
        "La storia si ricostruisce con le fonti. Le primarie sono dell'epoca (una lettera, una moneta, una foto, un diario); le secondarie sono ciò che si è scritto dopo basandosi su di esse (un manuale, un documentario).",
        "Ogni fonte ha un autore con i suoi interessi: bisogna chiedersi chi l'ha fatta, quando, per chi e cosa tace. Confrontare più fonti è la base del mestiere.",
        "L'archeologia studia i resti materiali e li data con metodi come il carbonio 14; i musei li conservano e li spiegano al pubblico.",
      ],
      ejemplo: {
        enunciado: 'Un giornale del 1810 che racconta il Grido di Dolores: che fonte è?',
        pasos: [{ texto: "È della stessa epoca del fatto." }, { texto: 'È una fonte primaria, anche se va letta tenendo conto del suo punto di vista.' }],
      },
      preguntas: [
        { p: 'Quale è una fonte primaria sulla Rivoluzione francese?', o: ['Una lettera scritta a Parigi nel 1789', 'Un manuale attuale', 'Un film del 2010', 'Un articolo di Wikipedia'], c: 0 },
        { p: 'A cosa serve il carbonio 14?', o: ['A datare resti organici', 'A pulire dipinti', 'A tradurre iscrizioni', "A misurare l'altezza di un edificio"], c: 0 },
        { p: 'Confrontare le fonti significa…', o: ['Paragonarle per vedere dove coincidono e dove no', 'Tenere la più antica', 'Copiare la più lunga', 'Scartare quelle che non piacciono'], c: 0 },
        { p: 'Quale disciplina studia il passato attraverso i resti materiali?', o: ["L'archeologia", "L'astrologia", 'La geologia', 'La filologia'], c: 0 },
        { p: 'Un documentario sui Maya del 2020 è una fonte…', o: ['Secondaria', 'Primaria', 'Archeologica', 'Orale'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Miti e dèi',
      teoria: [
        "I miti sono racconti che spiegano l'origine del mondo, degli dèi e dei costumi di un popolo. Non pretendono di essere storia: trasmettono valori e un modo di vedere il mondo.",
        'Ogni cultura ebbe il suo pantheon: Zeus e gli dèi olimpici in Grecia (Giove a Roma), Ra e Osiride in Egitto, Odino e Thor tra i popoli nordici, Quetzalcóatl e Huitzilopochtli in Mesoamerica.',
        "Molti miti condividono schemi: il diluvio, l'eroe che scende negli inferi, la creazione dal caos.",
      ],
      ejemplo: {
        enunciado: 'Cosa spiega il mito di Prometeo?',
        pasos: [{ texto: 'Prometeo ruba il fuoco agli dèi per darlo agli uomini.' }, { texto: "Spiega l'origine della tecnica e il castigo per chi sfida gli dèi." }],
      },
      preguntas: [
        { p: 'Chi era il re degli dèi greci?', o: ['Zeus', 'Apollo', 'Poseidone', 'Ade'], c: 0 },
        { p: 'Con che nome i Romani conoscevano Zeus?', o: ['Giove', 'Marte', 'Nettuno', 'Saturno'], c: 0 },
        { p: 'Quale dio mesoamericano era il «serpente piumato»?', o: ['Quetzalcóatl', 'Tláloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'I Maya lo chiamavano Kukulkán.' },
        { p: 'Quale dio nordico porta un martello?', o: ['Thor', 'Odino', 'Loki', 'Freyr'], c: 0 },
        { p: 'A cosa servivano i miti?', o: ['A spiegare il mondo e trasmettere valori', 'A registrare date esatte', 'A riscuotere tasse', 'A scrivere leggi'], c: 0 },
      ],
    },
  },
}
