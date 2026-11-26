import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'La materia',
    movimiento: 'Moto ed energia',
    vida: 'La vita',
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
      ],
    },
  },
}
