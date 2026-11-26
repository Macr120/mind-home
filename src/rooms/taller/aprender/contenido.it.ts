import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: "L'elettricità in casa",
    obra: 'Misurare, tagliare e dipingere',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Circuiti e sicurezza elettrica',
      teoria: [
        'Un circuito è un percorso chiuso in cui circola la corrente: una sorgente (la rete o una pila), conduttori (fili), un carico (una lampadina, un motore) e un interruttore che apre o chiude il passaggio.',
        "In serie gli apparecchi sono uno dietro l'altro e, se uno si guasta, si spengono tutti. In parallelo ognuno ha il proprio percorso: così sono collegate le prese di casa.",
        "Prima di toccare un impianto, togli la corrente dal quadro e verifica con un cercafase che non ci sia tensione. Il fusibile o il magnetotermico staccano da soli se passa troppa corrente; il differenziale (salvavita) stacca se la corrente si disperde verso terra, per esempio attraverso una persona.",
      ],
      ejemplo: {
        enunciado: "Si brucia una lampadina di una vecchia catena di luci di Natale e si spegne tutta. Perché?",
        pasos: [{ texto: 'Le lampadine sono in serie: condividono un unico percorso.' }, { texto: 'Quando una si rompe, il circuito resta aperto per tutte.' }],
      },
      preguntas: [
        { p: 'Cosa si fa per prima cosa prima di cambiare una presa?', o: ['Togliere la corrente dal quadro e verificare che non ci sia tensione', 'Mettere guanti di lana', 'Spegnere solo la luce della stanza', 'Bagnare il cacciavite'], c: 0 },
        { p: 'Come sono collegate le prese di una casa?', o: ['In parallelo', 'In serie', 'Senza fili', "Una dentro l'altra"], c: 0, x: 'Per questo puoi staccarne una senza che le altre si spengano.' },
        { p: 'Quale dispositivo protegge le persone dalla scossa?', o: ['Il differenziale (salvavita)', 'La lampadina', 'La spina', 'La prolunga'], c: 0, x: 'Rileva la corrente che si disperde a terra e stacca in pochi millisecondi.' },
        { p: 'A cosa serve il filo di terra?', o: ['A scaricare a terra la corrente di un guasto', "A far consumare meno l'apparecchio", 'Ad alzare la tensione', "A decorare l'impianto"], c: 0 },
        { p: 'Quale materiale è un buon conduttore?', o: ['Il rame', 'La plastica', 'Il legno secco', 'Il vetro'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Tensione, corrente e legge di Ohm',
      teoria: [
        'La tensione (V, in volt) è la spinta che muove gli elettroni; la corrente (I, in ampere) è quanti ne passano al secondo; la resistenza (R, in ohm, Ω) è quanto il materiale si oppone al passaggio.',
        'La legge di Ohm le lega: $V = I · R$. Conoscendone due ricavi la terza: $I = V / R$ e $R = V / I$.',
        "Un trucco è il triangolo: V in alto, I e R in basso. Copri ciò che cerchi e resta l'operazione.",
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Una resistenza da 10 Ω è collegata a una pila da 9 V. Quanta corrente passa?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'In che unità si misura la resistenza?', o: ['Ohm (Ω)', 'Volt (V)', 'Ampere (A)', 'Watt (W)'], c: 0 },
        { p: 'A parità di tensione, se la resistenza raddoppia, la corrente…', o: ['Si dimezza', 'Raddoppia', 'Non cambia', 'Quadruplica'], c: 0 },
        { p: 'Con quale strumento si misurano tensione, corrente e resistenza?', o: ['Il multimetro', 'Il calibro', 'La livella', 'La squadra'], c: 0 },
        { p: "Cosa misura l'ampere?", o: ['La corrente', 'La tensione', 'La potenza', "L'energia"], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Potenza e consumi',
      teoria: [
        'La potenza (P, in watt) è quanta energia usa un apparecchio ogni secondo: $P = V · I$. Una lampadina LED usa circa 9 W; un ferro da stiro, più di 1000 W.',
        "Ciò che il fornitore fa pagare è l'energia, in chilowattora: $kWh = W · ore / 1000$. Un apparecchio da 1000 W acceso un'ora consuma 1 kWh.",
        'Sapere quanti ampere assorbe un apparecchio ($I = P / V$) ti dice se un cavo o una prolunga lo reggono.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Un forno da 1500 W resta acceso 2 h. Quanta energia consuma?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Diviso 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: "Cosa consuma più energia?", o: ["Un ferro da 1200 W per un'ora", "Una LED da 9 W per un'ora", "Un caricatore da 5 W per un'ora", "Un router da 10 W per un'ora"], c: 0 },
        { p: 'Cosa misura il chilowattora (kWh)?', o: ['Energia consumata', 'Potenza istantanea', 'Tensione', 'Resistenza'], c: 0 },
        { p: 'Sostituire una lampadina da 60 W con una LED da 9 W fa risparmiare circa…', o: ["L'85 % di energia", 'Il 10 % di energia', 'Niente', 'Il doppio'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Se un apparecchio assorbe più ampere di quanti ne regge il cavo…', o: ['Il cavo si scalda e può prendere fuoco', "L'apparecchio funziona meglio", 'La bolletta scende', 'Non succede nulla'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Misurare bene: unità e pollici',
      teoria: [
        "In officina convivono il sistema metrico (millimetri, centimetri) e quello imperiale (pollici, piedi). Un pollice è esattamente 25.4 mm e un piede sono 12 pollici.",
        'Punte, tubi e chiavi spesso sono in frazioni di pollice: 1/4", 3/8", 1/2". Per passare ai millimetri, moltiplica per 25.4.',
        'Misura due volte e taglia una: segna con una matita fine, misura sempre dallo stesso capo e ricorda che la sega si mangia lo spessore della lama.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Quanti millimetri è una punta da 3/8"?',
        pasos: [{ texto: '$3/8 = 0.375$ pollici.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Quanti pollici ha un piede?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Quale strumento misura con precisione di decimi di millimetro?', o: ['Il calibro', 'Il metro a nastro', 'La livella a bolla', 'La squadra'], c: 0 },
        { p: 'Quale punta è la più grande?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Perché si dice «misura due volte, taglia una»?', o: ['Perché un taglio sbagliato non si recupera', 'Perché il metro si allunga', 'Perché è più veloce', 'Perché lo chiede la norma elettrica'], c: 0 },
        { p: 'A cosa serve la livella a bolla?', o: ['A verificare che qualcosa sia orizzontale o verticale', 'A misurare lunghezze', 'A misurare angoli di 45°', 'A misurare la tensione'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Gli attrezzi e il loro uso sicuro',
      teoria: [
        "Ogni attrezzo ha il suo lavoro: il cacciavite del tipo e della misura della vite (a taglio, a croce Phillips, Torx), la chiave della misura esatta del dado, il martello da carpentiere per piantare e togliere chiodi.",
        'Per forare: punta da legno (con punta di centraggio), da metallo (acciaio rapido, HSS) o da muro (punta in widia, con percussione). Fissa il pezzo con un morsetto, mai con la mano.',
        "Protezione: occhiali di sicurezza ogni volta che qualcosa può schizzare, cuffie con macchine rumorose, mascherina con la polvere e niente guanti vicino a parti che girano.",
      ],
      ejemplo: {
        enunciado: 'Devi appendere una mensola a un muro di cemento. Cosa ti serve?',
        pasos: [{ texto: 'Un trapano a percussione e una punta da muro.' }, { texto: 'Tasselli del diametro della punta e viti adatte; e occhiali di sicurezza.' }],
      },
      preguntas: [
        { p: 'Che punta usi per un muro di cemento?', o: ['In widia, con percussione', 'Da legno', 'HSS senza percussione', 'Una qualsiasi'], c: 0 },
        { p: 'Perché NON si usano guanti vicino a un trapano a colonna?', o: ['Perché il pezzo che gira può afferrarli', 'Perché sporcano la punta', 'Perché si perde precisione', 'Perché i guanti sono vietati in ogni officina'], c: 0 },
        { p: 'Quale protezione è obbligatoria con una smerigliatrice?', o: ['Occhiali di sicurezza', 'Un cappellino', 'Scarpe di tela', 'Nessuna'], c: 0 },
        { p: 'A cosa serve un tassello?', o: ['A far tenere la vite nel muro', 'A tagliare il legno', 'A misurare angoli', 'A spellare fili'], c: 0 },
        { p: 'Come si tiene un pezzo piccolo per forarlo?', o: ['Con un morsetto o una morsa', 'Con la mano', 'Con il piede', 'Senza tenerlo'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Calcolare il materiale: pittura e superfici',
      teoria: [
        "Per sapere quanta pittura comprare: calcola l'area delle pareti ($larghezza · altezza$), togli porte e finestre grandi, moltiplica per le mani che darai e dividi per la resa indicata sul barattolo (m² per litro).",
        'Prepara prima di dipingere: pulisci, stucca le crepe, carteggia e dai il fissativo sui muri nuovi. Una buona preparazione fa risparmiare pittura.',
        'Compra sempre un po’ di più (circa il 10 %) per i ritocchi e perché tutto il lotto abbia la stessa tinta.',
      ],
      formula: 'litri = area · mani / resa',
      ejemplo: {
        enunciado: 'Una parete di 4 × 2.5 m, due mani, pittura con resa di 10 m²/L.',
        pasos: [{ texto: 'Area: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ litri.' }],
      },
      preguntas: [
        { p: 'Cosa si fa prima di dipingere un muro nuovo in gesso?', o: ['Dare il fissativo', 'Bagnarlo con acqua', 'Dipingere subito senza preparare', 'Carteggiarlo con carta da metallo'], c: 0 },
        { p: 'Se dai due mani invece di una, la pittura necessaria…', o: ['Raddoppia', 'È la stessa', 'Si dimezza', 'Triplica'], c: 0 },
        { p: 'Cosa significa «resa 10 m² per litro»?', o: ['Un litro copre 10 m² con una mano', 'Servono 10 litri per m²', 'Asciuga in 10 minuti', 'Dura 10 anni'], c: 0 },
        { p: "Qual è l'area di una parete larga 3 m e alta 2.5 m?", o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Perché si compra un po’ di pittura in più?', o: ['Per i ritocchi e perché sia tutto dello stesso lotto', 'Perché la pittura evapora nel barattolo', 'Perché lo esige il negozio', "Per diluirla con l'acqua"], c: 0 },
      ],
    },
  },
}
