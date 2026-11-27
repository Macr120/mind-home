import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'La materia',
    movimiento: 'Moto ed energia',
    vida: 'La vita',
    quimica: 'Reazioni chimiche',
    ondas: 'Calore, onde e luce',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Stati della materia e densità',
      teoria: [
        'Tutto ciò che occupa spazio e ha massa è materia. I suoi stati più comuni sono solido (forma e volume propri), liquido (volume proprio, prende la forma del recipiente) e gassoso (né forma né volume propri). Il plasma è un quarto stato, quello delle stelle.',
        'I passaggi di stato dipendono da temperatura e pressione: fusione (da solido a liquido), evaporazione (da liquido a gas), condensazione (da gas a liquido), solidificazione e sublimazione (da solido a gas senza passare dal liquido).',
        "La densità dice quanta massa sta in un volume: $ρ = m / V$. L'acqua ha 1 g/cm³; ciò che è meno denso galleggia.",
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Un blocco di 54 g occupa 20 cm³. Qual è la sua densità?',
        pasos: [{ texto: 'Dividi la massa per il volume: $54 / 20$.' }, { texto: "$ρ = 2.7$ g/cm³: è alluminio, e affonda nell'acqua." }],
      },
      preguntas: [
        { p: 'Come si chiama il passaggio da solido a gas senza passare dal liquido?', o: ['Sublimazione', 'Fusione', 'Condensazione', 'Evaporazione'], c: 0, x: 'Il ghiaccio secco (CO₂ solida) sublima a temperatura ambiente.' },
        { p: 'Quale stato ha volume proprio ma prende la forma del recipiente?', o: ['Liquido', 'Solido', 'Gassoso', 'Plasma'], c: 0 },
        { p: "Un oggetto con densità 0.8 g/cm³ messo nell'acqua…", o: ['Galleggia', 'Affonda', 'Resta a metà', 'Si scioglie'], c: 0, x: "Galleggia perché è meno denso dell'acqua (1 g/cm³)." },
        { p: 'Come si chiama il passaggio da gas a liquido?', o: ['Condensazione', 'Sublimazione', 'Fusione', 'Solidificazione'], c: 0, x: 'È ciò che forma le gocce su un bicchiere freddo.' },
        { p: "A che temperatura bolle l'acqua al livello del mare?", o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 sono gradi Fahrenheit, non Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: "L'atomo",
      teoria: [
        "L'atomo ha un nucleo minuscolo con protoni (carica positiva) e neutroni (senza carica), circondato da una nuvola di elettroni (carica negativa), molto più leggeri.",
        "Il numero di protoni è il numero atomico (Z) e decide l'elemento: ogni atomo con 6 protoni è carbonio. Se cambia il numero di neutroni è un isotopo dello stesso elemento; se acquista o perde elettroni è uno ione.",
        'Il numero di massa (A) è protoni più neutroni: $neutroni = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Il carbonio-14 ha Z = 6. Quanti neutroni ha?',
        pasos: [{ texto: 'Il numero di massa è 14.' }, { texto: '$N = 14 − 6 = 8$ neutroni.' }],
      },
      preguntas: [
        { p: "Quale particella decide di che elemento è un atomo?", o: ['Il protone', 'Il neutrone', "L'elettrone", 'Il fotone'], c: 0, x: 'Il loro numero è il numero atomico Z.' },
        { p: "Che carica ha l'elettrone?", o: ['Negativa', 'Positiva', 'Nessuna', "Dipende dall'elemento"], c: 0 },
        { p: 'Due atomi con gli stessi protoni ma neutroni diversi sono…', o: ['Isotopi', 'Ioni', 'Molecole', 'Elementi diversi'], c: 0 },
        { p: 'Un atomo con A = 23 e Z = 11 ha… neutroni', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. È sodio.' },
        { p: 'Un atomo che ha perso un elettrone diventa…', o: ['Carico positivamente (catione)', 'Carico negativamente (anione)', 'Neutro', 'Un altro elemento'], c: 0 },
        { p: 'Dove si trova quasi tutta la massa dell’atomo?', o: ['Nel nucleo', 'Negli elettroni', 'Nello spazio vuoto', 'Distribuita in modo uniforme'], c: 0 },
        { p: 'Che carica ha il neutrone?', o: ['Nessuna', 'Positiva', 'Negativa', 'Doppia positiva'], c: 0 },
        { p: 'Il carbonio ha Z = 6. Se l’atomo è neutro, quanti elettroni ha?', o: ['6', '12', '3', '0'], c: 0, x: 'Un atomo neutro ha tanti elettroni quanti protoni.' },
      ],
    },
    'lab-tabla': {
      titulo: 'La tavola periodica e i legami',
      teoria: [
        'La tavola periodica ordina gli elementi per numero atomico. Le righe sono periodi e le colonne gruppi: gli elementi dello stesso gruppo si comportano in modo simile perché hanno gli stessi elettroni nel guscio esterno.',
        'A sinistra ci sono i metalli (lucenti, conduttori), a destra i non metalli e nell’ultima colonna i gas nobili, che quasi non reagiscono.',
        "Gli atomi si legano per completare il guscio esterno: nel legame ionico uno cede elettroni all'altro (sale: NaCl); nel covalente li condividono (acqua: H₂O); nel metallico formano un mare di elettroni.",
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: "Che legame c'è nella molecola d'acqua, H₂O?",
        pasos: [{ texto: 'Idrogeno e ossigeno sono non metalli: nessuno cede, condividono.' }, { texto: 'È un legame covalente.' }],
      },
      preguntas: [
        { p: 'Cosa hanno in comune gli elementi dello stesso gruppo?', o: ['Gli elettroni del guscio esterno', 'La stessa massa', 'Lo stesso numero di neutroni', "Lo stesso anno di scoperta"], c: 0 },
        { p: 'Quale è un gas nobile?', o: ['Neon', 'Ossigeno', 'Azoto', 'Cloro'], c: 0 },
        { p: 'Qual è il simbolo del ferro?', o: ['Fe', 'F', 'Ir', 'Fr'], c: 0, x: 'Viene dal latino ferrum.' },
        { p: 'Nel sale da cucina (NaCl) il legame è…', o: ['Ionico', 'Covalente', 'Metallico', 'A idrogeno'], c: 0, x: 'Il sodio cede un elettrone al cloro.' },
        { p: 'Dove sono i metalli nella tavola periodica?', o: ['Soprattutto a sinistra e al centro', "Solo nell'ultima colonna", 'Solo in alto a destra', 'Sparsi senza ordine'], c: 0 },
        { p: 'Quale elemento è O nella tavola periodica?', o: ['Ossigeno', 'Oro', 'Osmio', 'Ozono'], c: 0 },
        { p: 'Come sono legati gli atomi nell’acqua ($H₂O$)?', o: ['Condividono elettroni (legame covalente)', 'Si cedono elettroni completamente', 'Non sono legati', 'Con un legame metallico'], c: 0 },
        { p: 'Chi ordinò la prima tavola periodica moderna?', o: ['Mendeleev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Velocità e accelerazione',
      teoria: [
        'La velocità media è la distanza percorsa divisa per il tempo impiegato: $v = d / t$. Nel Sistema Internazionale si misura in metri al secondo (m/s); 1 m/s sono 3.6 km/h.',
        "L'accelerazione è di quanto cambia la velocità ogni secondo: $a = Δv / t$, in m/s². Anche frenare è accelerare, solo con segno negativo.",
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Un corridore fa 100 m in 12.5 s. Qual è la sua velocità media?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, cioè $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: 'Quanti km/h sono 10 m/s?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'Si moltiplica per 3.6.' },
        { p: "Un'auto passa da 0 a 20 m/s in 4 s. La sua accelerazione?", o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: "In che unità si misura l'accelerazione?", o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: "Se la velocità non cambia, l'accelerazione è…", o: ['Zero', 'Uguale alla velocità', 'Negativa', 'Infinita'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Forze e leggi di Newton',
      teoria: [
        'Prima legge (inerzia): un corpo resta fermo o si muove in linea retta a velocità costante se niente lo spinge.',
        "Seconda legge: la forza risultante è massa per accelerazione, $F = m · a$, e si misura in newton (N). Con la stessa forza, ciò che è più pesante accelera meno.",
        "Terza legge: a ogni azione corrisponde una reazione uguale e contraria. Il peso è la forza con cui la Terra ti attrae: $P = m · g$, con $g ≈ 9.8$ m/s².",
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'Che forza serve per accelerare 50 kg a 2 m/s²?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Saltando da una barca sul molo, la barca si allontana. Quale legge è?', o: ['La terza (azione e reazione)', 'La prima (inerzia)', 'La seconda (F = m · a)', 'Quella della gravitazione'], c: 0 },
        { p: "Quando l'autobus frena e vai in avanti, è per…", o: ["L'inerzia", 'La reazione del sedile', 'La gravità', "L'attrito dell'aria"], c: 0 },
        { p: 'Quanto pesa, in newton, una massa di 10 kg sulla Terra?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'P = 10 · 9.8 = 98 N.' },
        { p: "Con la stessa forza, se raddoppi la massa, l'accelerazione…", o: ['Si dimezza', 'Raddoppia', 'Non cambia', 'Quadruplica'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: "L'energia e la sua conservazione",
      teoria: [
        "L'energia è la capacità di compiere un lavoro e si misura in joule (J). La cinetica è quella del movimento, $Ec = ½ · m · v²$; la potenziale gravitazionale è quella dell'altezza, $Ep = m · g · h$.",
        "L'energia non si crea né si distrugge: si trasforma. Una palla che cade scambia energia potenziale con cinetica; fermandosi, una parte diventa calore per attrito.",
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: 'Quanta energia cinetica ha una palla di 2 kg a 3 m/s?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: "Se la velocità raddoppia, l'energia cinetica…", o: ['Quadruplica', 'Raddoppia', 'Non cambia', 'Si dimezza'], c: 0, x: 'Dipende dal quadrato della velocità: 2² = 4.' },
        { p: 'Nel punto più alto del rimbalzo, una palla ha soprattutto energia…', o: ['Potenziale', 'Cinetica', 'Chimica', 'Nucleare'], c: 0 },
        { p: "In che unità si misura l'energia?", o: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: 'Il watt è energia al secondo: potenza.' },
        { p: 'Un pannello solare trasforma energia…', o: ['Luminosa in elettrica', 'Elettrica in luminosa', 'Chimica in termica', 'Cinetica in potenziale'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'La cellula',
      teoria: [
        'La cellula è la più piccola unità della vita. I procarioti (batteri) non hanno nucleo; gli eucarioti (animali, piante, funghi) custodiscono il DNA in un nucleo.',
        "Parti chiave: la membrana controlla cosa entra ed esce; i mitocondri producono energia con la respirazione cellulare; i ribosomi fabbricano proteine. Le cellule vegetali hanno anche la parete cellulare e i cloroplasti, dove avviene la fotosintesi.",
      ],
      formula: '6CO₂ + 6H₂O + luce → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Quale organello distingue una cellula di foglia da una di muscolo?',
        pasos: [{ texto: 'La foglia fa la fotosintesi e il muscolo no.' }, { texto: 'I cloroplasti (e anche la parete cellulare).' }],
      },
      preguntas: [
        { p: "Quale organello produce la maggior parte dell'energia della cellula?", o: ['Il mitocondrio', 'Il ribosoma', 'Il nucleo', 'Il vacuolo'], c: 0 },
        { p: 'Quali cellule NON hanno nucleo?', o: ['I procarioti (batteri)', 'Quelle delle piante', 'Quelle dei funghi', 'I neuroni'], c: 0 },
        { p: 'Dove avviene la fotosintesi?', o: ['Nei cloroplasti', 'Nei mitocondri', 'Nel nucleo', 'Nella membrana'], c: 0 },
        { p: 'Cosa fabbricano i ribosomi?', o: ['Proteine', 'Zuccheri', 'DNA', 'Grassi'], c: 0 },
        { p: 'Quale gas liberano le piante nella fotosintesi?', o: ['Ossigeno', 'Anidride carbonica', 'Azoto', 'Metano'], c: 0 },
        { p: 'Quale struttura controlla ciò che entra ed esce dalla cellula?', o: ['La membrana', 'Il nucleo', 'Il ribosoma', 'Il mitocondrio'], c: 0 },
        { p: 'Che cosa hanno le cellule vegetali che quelle animali non hanno?', o: ['Parete cellulare e cloroplasti', 'Il nucleo', 'La membrana', 'I mitocondri'], c: 0 },
        { p: 'Dove conserva il DNA una cellula eucariote?', o: ['Nel nucleo', 'Nella parete cellulare', 'Nei ribosomi', 'Fuori dalla cellula'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, geni ed ereditarietà',
      teoria: [
        'Il DNA è una doppia elica le cui «lettere» sono quattro basi: adenina (A), timina (T), citosina (C) e guanina (G). A si appaia sempre con T, e C con G.',
        "Un gene è un tratto di DNA con la ricetta di una proteina. Ognuno eredita due copie (alleli) di ogni gene, una da ciascun genitore; un allele dominante si manifesta anche con una sola copia, uno recessivo solo con due.",
        'Le mutazioni cambiano il DNA; la selezione naturale favorisce quelle che aiutano a sopravvivere e riprodursi, ed è così che le specie evolvono.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Quale filamento è complementare ad ATGC?',
        pasos: [{ texto: 'A con T, T con A, G con C, C con G.' }, { texto: 'Il complementare è TACG.' }],
      },
      preguntas: [
        { p: "Con quale base si appaia l'adenina (A)?", o: ['Timina (T)', 'Guanina (G)', 'Citosina (C)', 'Adenina (A)'], c: 0 },
        { p: "Che cos'è un gene?", o: ['Un tratto di DNA con la ricetta di una proteina', 'Un tipo di cellula', 'Un organello', 'Una malattia ereditaria'], c: 0 },
        { p: 'Se entrambi i genitori sono Aa, che probabilità c’è di un figlio aa?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Delle quattro combinazioni (AA, Aa, aA, aa) solo una è aa.' },
        { p: "Chi propose l'evoluzione per selezione naturale?", o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: "Mendel scoprì le leggi dell'ereditarietà." },
        { p: 'Che forma ha la molecola di DNA?', o: ['Doppia elica', 'Sfera', 'Catena semplice dritta', 'Anello'], c: 0 },
        { p: 'Quante basi diverse formano l’«alfabeto» del DNA?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'Che cos’è una mutazione?', o: ['Un cambiamento nel DNA', 'Un tipo di cellula', 'Una proteina', 'Un organo'], c: 0 },
        { p: 'Un allele dominante…', o: ['Si manifesta con una sola copia', 'Ha bisogno di due copie per manifestarsi', 'Non si manifesta mai', 'Compare solo nei nonni'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reazioni ed equazioni chimiche',
      teoria: [
        'In una reazione chimica alcune sostanze (reagenti) si trasformano in altre (prodotti) con proprietà diverse: alcuni legami si rompono e se ne formano di nuovi. I segnali sono un cambio di colore, bollicine di gas, calore, luce o un solido che compare (un precipitato).',
        'La legge di conservazione della massa (Lavoisier) dice che gli atomi non si creano né si distruggono: si riorganizzano. Per questo un’equazione chimica si bilancia: lo stesso numero di atomi di ogni elemento da entrambe le parti, come in $2H₂ + O₂ → 2H₂O$.',
        'Tipi comuni: sintesi ($A + B → AB$), decomposizione ($AB → A + B$), combustione (con l’ossigeno, libera energia) e sostituzione. Le reazioni esotermiche liberano calore; quelle endotermiche lo assorbono.',
      ],
      formula: 'massa dei reagenti = massa dei prodotti',
      ejemplo: {
        enunciado: 'Bilancia la combustione del metano: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Carbonio: 1 per parte, a posto.' }, { texto: 'Idrogeno: 4 a sinistra; metti un 2 davanti all’acqua: $2H₂O$.' }, { texto: 'Ossigeno: ora ce ne sono 4 a destra; metti un 2 davanti a $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'Che cosa dice la legge di conservazione della massa?', o: ['La massa dei reagenti è uguale a quella dei prodotti', 'La massa aumenta scaldando', 'Gli atomi si distruggono reagendo', 'I gas non hanno massa'], c: 0 },
        { p: 'Quale di questi è un cambiamento chimico?', o: ['Bruciare la carta', 'Sciogliere il ghiaccio', 'Rompere un bicchiere', 'Sciogliere lo zucchero in acqua'], c: 0, x: 'Bruciando si formano sostanze nuove: anidride carbonica, acqua e cenere.' },
        { p: 'In $2H₂ + O₂ → 2H₂O$, quanti atomi di idrogeno ci sono per parte?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Una reazione che libera calore è…', o: ['Esotermica', 'Endotermica', 'Neutra', 'Reversibile'], c: 0 },
        { p: '$AB → A + B$ è una reazione di…', o: ['Decomposizione', 'Sintesi', 'Combustione', 'Neutralizzazione'], c: 0 },
        { p: 'Di che cosa ha bisogno ogni combustione?', o: ['Di ossigeno', 'Di acqua', 'Di luce', 'Di ferro'], c: 0 },
        { p: 'Quale segnale indica che è avvenuta una reazione chimica?', o: ['Si forma un gas che prima non c’era', 'L’acqua gela', 'Un oggetto si sposta', 'Lo zucchero si scioglie'], c: 0 },
        { p: 'Chi formulò la legge di conservazione della massa?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendeleev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'La mole e la massa molare',
      teoria: [
        'Gli atomi sono così piccoli che si contano a pacchetti: una mole sono $6.022 × 10²³$ particelle (il numero di Avogadro), come una dozzina sono 12.',
        'La massa molare (M) è quanto pesa una mole, in g/mol, e si ottiene sommando le masse atomiche della tavola: H = 1, C = 12, O = 16; quindi $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Per passare dai grammi alle moli si divide per la massa molare: $n = m / M$. Così si calcola quanto reagente serve in una «ricetta» chimica.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'Quante moli ci sono in 88 g di $CO₂$?',
        pasos: [{ texto: 'Massa molare: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Quante particelle ci sono in una mole?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Qual è la massa molare dell’acqua ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (idrogeno) + 16 (ossigeno) = 18.' },
        { p: 'Qual è la massa molare della $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Con quale formula si passa dai grammi alle moli?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Qual è la massa atomica approssimativa del carbonio?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Una mole di qualsiasi sostanza contiene…', o: ['Lo stesso numero di particelle', 'La stessa massa', 'Sempre lo stesso volume', 'Un grammo'], c: 0 },
        { p: 'Quanto pesa una mole di ossigeno gassoso ($O₂$)?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'Come si chiama il numero 6.022 × 10²³?', o: ['Numero di Avogadro', 'Costante di Planck', 'Numero aureo', 'Numero atomico'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Acidi, basi e pH',
      teoria: [
        'Gli acidi (limone, aceto, succo gastrico) liberano ioni $H⁺$ in acqua e hanno sapore aspro; le basi (sapone, bicarbonato, candeggina) li catturano, sono scivolose al tatto e amare.',
        'Il pH misura l’acidità da 0 a 14: sotto 7 è acido, 7 è neutro (acqua pura) e sopra 7 è basico. La scala è logaritmica: ogni unità in meno è 10 volte più acido.',
        'Un acido e una base si neutralizzano e danno sale e acqua: $HCl + NaOH → NaCl + H₂O$. Gli indicatori, come la cartina al tornasole o l’acqua di cavolo rosso, cambiano colore secondo il pH.',
      ],
      formula: 'volte più acida = 10^(differenza di pH)',
      ejemplo: {
        enunciado: 'Quante volte è più acida una soluzione a pH 3 rispetto a una a pH 6?',
        pasos: [{ texto: 'Differenza: $6 − 3 = 3$ unità.' }, { texto: '$10³ = 1000$ volte più acida.' }],
      },
      preguntas: [
        { p: 'Che pH ha una sostanza neutra?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Una sostanza a pH 2 è…', o: ['Molto acida', 'Neutra', 'Molto basica', 'Leggermente basica'], c: 0 },
        { p: 'Quale di queste è una base?', o: ['Il bicarbonato di sodio', 'Il succo di limone', 'L’aceto', 'La cola'], c: 0 },
        { p: 'Un pH 4 è quante volte più acido di un pH 5?', o: ['10', '1', '2', '100'], c: 0, x: 'Ogni unità di pH è un fattore 10.' },
        { p: 'Acido più base produce…', o: ['Sale e acqua', 'Solo gas', 'Un metallo', 'Zucchero'], c: 0 },
        { p: 'Quali ioni liberano gli acidi in acqua?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'A che cosa serve la cartina al tornasole?', o: ['A capire se qualcosa è acido o basico', 'A misurare la temperatura', 'A filtrare l’acqua', 'A pesare le sostanze'], c: 0 },
        { p: 'Che pH ha all’incirca il succo gastrico?', o: ['Da 1 a 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Temperatura e calore',
      teoria: [
        'La temperatura misura quanto si agitano le particelle di un corpo; il calore è l’energia che passa dal corpo caldo a quello freddo finché sono uguali (equilibrio termico). Si misura in joule (J) o in calorie.',
        'Il calore viaggia in tre modi: conduzione (per contatto, come un cucchiaio nella zuppa), convezione (correnti in liquidi e gas, come l’acqua che bolle) e irraggiamento (senza contatto, come il calore del Sole).',
        'Per scaldare qualcosa servono $Q = m · c · ΔT$, dove c è il calore specifico. Quello dell’acqua è altissimo (4,18 J/g·°C): si scalda e si raffredda lentamente, e per questo addolcisce il clima delle coste.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'Quanta energia serve per scaldare 200 g di acqua da 20 °C a 70 °C?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'Che cosa misura la temperatura?', o: ['Quanto si agitano le particelle', 'L’energia totale di un corpo', 'Il peso di un corpo', 'Il volume di un gas'], c: 0 },
        { p: 'In che direzione passa il calore?', o: ['Dal corpo caldo a quello freddo', 'Dal freddo al caldo', 'Sempre verso l’alto', 'Non passa'], c: 0 },
        { p: 'Come arriva sulla Terra il calore del Sole?', o: ['Per irraggiamento', 'Per conduzione', 'Per convezione', 'Attraverso l’aria'], c: 0, x: 'Tra il Sole e la Terra c’è il vuoto: solo l’irraggiamento può attraversarlo.' },
        { p: 'Un cucchiaio di metallo si scalda nella zuppa per…', o: ['Conduzione', 'Irraggiamento', 'Convezione', 'Evaporazione'], c: 0 },
        { p: 'Le correnti nell’acqua che bolle sono un esempio di…', o: ['Convezione', 'Conduzione', 'Irraggiamento', 'Fusione'], c: 0 },
        { p: 'In quale unità del SI si misura l’energia?', o: ['Joule', 'Grado Celsius', 'Watt', 'Newton'], c: 0 },
        { p: 'Perché l’acqua si scalda lentamente?', o: ['Perché ha un calore specifico molto alto', 'Perché è trasparente', 'Perché pesa poco', 'Perché non conduce il calore'], c: 0 },
        { p: 'Due corpi a contatto arrivano alla stessa temperatura. Come si chiama?', o: ['Equilibrio termico', 'Punto di ebollizione', 'Calore latente', 'Irraggiamento'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Onde e suono',
      teoria: [
        'Un’onda trasporta energia da un luogo all’altro senza trasportare materia. La sua lunghezza d’onda (λ) è la distanza tra due creste; la frequenza (f), quante ne passano al secondo, in hertz (Hz); e la velocità segue $v = f · λ$.',
        'Il suono è un’onda meccanica: ha bisogno di un mezzo (aria, acqua, un solido) e non si propaga nel vuoto. Nell’aria viaggia a circa 340 m/s, e più veloce nell’acqua e nei solidi.',
        'La frequenza dà l’altezza: grave se è bassa, acuto se è alta. L’orecchio umano sente da circa 20 a 20.000 Hz; sotto ci sono gli infrasuoni e sopra gli ultrasuoni, usati dai pipistrelli e nelle ecografie.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Qual è la lunghezza d’onda di un suono di 680 Hz nell’aria?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'Che cosa trasporta un’onda?', o: ['Energia, senza trasportare materia', 'Materia da un luogo all’altro', 'Solo luce', 'Solo suono'], c: 0 },
        { p: 'In che unità si misura la frequenza?', o: ['Hertz (Hz)', 'Metri', 'Decibel', 'Joule'], c: 0 },
        { p: 'Perché nello spazio non si sente il suono?', o: ['Perché nel vuoto non c’è un mezzo che vibri', 'Perché fa molto freddo', 'Perché la luce lo blocca', 'Perché va troppo veloce'], c: 0 },
        { p: 'A che velocità circa viaggia il suono nell’aria?', o: ['340 m/s', '3 m/s', '300.000 km/s', '34.000 m/s'], c: 0 },
        { p: 'Un suono acuto ha…', o: ['Una frequenza alta', 'Una frequenza bassa', 'Ampiezza zero', 'Una lunghezza d’onda infinita'], c: 0 },
        { p: 'Che cosa usano i pipistrelli per orientarsi?', o: ['Gli ultrasuoni', 'Gli infrasuoni', 'La luce infrarossa', 'Le onde radio'], c: 0 },
        { p: 'Qual è all’incirca il campo dell’udito umano?', o: ['Da 20 a 20.000 Hz', 'Da 1 a 10 Hz', 'Da 20.000 a 100.000 Hz', 'Solo 440 Hz'], c: 0 },
        { p: 'Se la frequenza aumenta e la velocità resta uguale, la lunghezza d’onda…', o: ['Diminuisce', 'Aumenta', 'Resta uguale', 'Diventa zero'], c: 0, x: 'In $v = f · λ$, con v fisso, f e λ vanno in senso opposto.' },
      ],
    },
    'lab-luz': {
      titulo: 'La luce',
      teoria: [
        'La luce è un’onda elettromagnetica: non ha bisogno di un mezzo e nel vuoto viaggia a circa 300.000 km/s, la cosa più veloce che esista. La luce del Sole impiega circa 8 minuti ad arrivare sulla Terra.',
        'Quando colpisce una superficie si riflette (in uno specchio l’angolo di uscita è uguale a quello di entrata); quando passa da un mezzo all’altro si rifrange e cambia direzione, per questo una matita sembra spezzata nell’acqua. Le lenti funzionano per rifrazione.',
        'La luce bianca mescola tutti i colori: un prisma o le gocce di pioggia la separano nell’arcobaleno. Vediamo un oggetto rosso perché riflette il rosso e assorbe gli altri colori. Oltre il visibile ci sono l’infrarosso e l’ultravioletto.',
      ],
      ejemplo: {
        enunciado: 'Perché una maglietta nera si scalda al sole più di una bianca?',
        pasos: [{ texto: 'Quella nera assorbe quasi tutti i colori della luce, e quell’energia diventa calore.' }, { texto: 'Quella bianca riflette quasi tutta la luce, quindi assorbe meno energia.' }],
      },
      preguntas: [
        { p: 'A che velocità circa viaggia la luce nel vuoto?', o: ['300.000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: 'Quanto impiega la luce del Sole ad arrivare sulla Terra?', o: ['Circa 8 minuti', 'Un istante', 'Un giorno', 'Un anno'], c: 0 },
        { p: 'Perché una matita sembra spezzata in un bicchiere d’acqua?', o: ['Per la rifrazione', 'Per la riflessione', 'Per l’eco', 'Perché l’acqua la piega'], c: 0 },
        { p: 'In uno specchio piano, l’angolo di riflessione è…', o: ['Uguale all’angolo di incidenza', 'Il doppio dell’angolo di incidenza', 'Sempre 90°', 'Zero'], c: 0 },
        { p: 'Che cosa separa la luce bianca nei colori?', o: ['Un prisma', 'Uno specchio piano', 'Un foglio di carta', 'Una calamita'], c: 0 },
        { p: 'Un oggetto sembra rosso perché…', o: ['Riflette il rosso e assorbe gli altri colori', 'Assorbe il rosso', 'Emette sempre luce rossa', 'È caldo'], c: 0 },
        { p: 'Quale radiazione invisibile provoca le scottature?', o: ['L’ultravioletto', 'L’infrarosso', 'La luce verde', 'Il suono'], c: 0 },
        { p: 'La luce ha bisogno di un mezzo per propagarsi?', o: ['No, viaggia anche nel vuoto', 'Sì, ha bisogno dell’aria', 'Sì, ha bisogno dell’acqua', 'Viaggia solo nei solidi'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Tutto ciò che tocchi è materia. Qui vedi di che cosa è fatta (atomi), come sono ordinati gli elementi e come cambia stato: è la base di tutta la chimica.',
      errores: [
        'Confondere massa e volume: la densità li collega, $ρ = m / V$.',
        'Credere che siano i neutroni a decidere l’elemento: lo decide il numero di protoni (Z).',
        'Pensare che i gas nobili reagiscano facilmente: il loro guscio esterno è completo.',
      ],
      consejo: 'Tieni una tavola periodica sotto gli occhi mentre studi e trova ogni elemento che compare.',
    },
    movimiento: {
      intro: 'Velocità, forza ed energia spiegano tutto, dall’auto che frena alla palla che cade. Le formule sono poche, ma bisogna sapere quale usare.',
      errores: [
        'Mescolare le unità (km/h con m/s, grammi con chilogrammi): porta tutto nel Sistema Internazionale prima di calcolare.',
        'Dimenticare che in $Ec = ½ · m · v²$ la velocità è al quadrato: il doppio della velocità è quattro volte l’energia.',
        'Confondere massa (kg) e peso (N): il peso è $m · g$.',
      ],
      consejo: 'Prima di calcolare, scrivi i dati con le unità e ciò che cerchi; poi scegli la formula che li collega.',
    },
    vida: {
      intro: 'Dalla cellula al DNA: come funziona un essere vivente dentro e come i caratteri passano dai genitori ai figli.',
      errores: [
        'Credere che le piante non respirino: hanno anche loro i mitocondri.',
        'Pensare che un carattere dominante sia il più comune nella popolazione.',
        'Confondere gene, allele e cromosoma: un cromosoma contiene molti geni, e ogni gene può avere più alleli.',
      ],
      consejo: 'Disegna un quadrato di Punnett su carta per ogni incrocio: vederlo evita quasi tutti gli errori.',
    },
    quimica: {
      intro: 'In una reazione gli atomi si riorganizzano per formare sostanze nuove. Qui impari a bilanciare equazioni, a contare gli atomi in moli e a misurare l’acidità con il pH.',
      errores: [
        'Bilanciare cambiando i pedici ($H₂O$ in $H₂O₂$): cambiano solo i numeri davanti.',
        'Dimenticare che il pH è logaritmico: da pH 3 a pH 5 non è il doppio, è 100 volte.',
        'Usare la massa atomica di un elemento invece della massa molare dell’intero composto.',
      ],
      consejo: 'Per bilanciare, parti dall’elemento presente nel minor numero di sostanze e lascia ossigeno e idrogeno per ultimi.',
    },
    ondas: {
      intro: 'Calore, suono e luce sono energia in movimento. Qui vedi come passa il calore da un corpo all’altro, come viaggiano le onde e perché vediamo i colori.',
      errores: [
        'Confondere calore e temperatura: il calore è energia che passa; la temperatura dice quanto sono agitate le particelle.',
        'Credere che il suono viaggi nel vuoto: ha bisogno di un mezzo; la luce no.',
        'Dimenticare che in $v = f · λ$, a velocità costante, più frequenza vuol dire lunghezza d’onda più corta.',
      ],
      consejo: 'Cerca ogni idea in casa: il cucchiaio nella zuppa, l’eco in un corridoio, l’arcobaleno in un bicchiere d’acqua al sole.',
    },
  },
}
