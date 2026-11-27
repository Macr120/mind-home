import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: "L'elettricità in casa",
    obra: 'Misurare, tagliare e dipingere',
    mantenimiento: 'Acqua, legno e calcestruzzo',
    energia: 'Energia e reti in casa',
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
        { p: 'In un circuito in serie, se una lampadina si brucia…', o: ['Si spengono tutte', 'Le altre brillano di più', 'Non succede niente', 'Se ne accende un’altra'], c: 0 },
        { p: 'Che cosa fa l’interruttore in un circuito?', o: ['Apre o chiude il percorso della corrente', 'Aumenta la tensione', 'Accumula energia', 'Raffredda i cavi'], c: 0 },
        { p: 'Con che cosa verifichi che non c’è tensione prima di lavorare?', o: ['Con un cercafase o tester', 'Con la mano', 'Con un martello', 'Con una livella'], c: 0 },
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
        { p: 'Quale cacciavite va su una vite con testa a croce?', o: ['Phillips (a croce)', 'Piatto', 'Torx', 'A brugola'], c: 0 },
        { p: 'Quale punta si usa per il metallo?', o: ['In acciaio super rapido (HSS)', 'Con punta in widia', 'Una punta piatta da legno', 'Nessuna: il metallo non si fora'], c: 0 },
        { p: 'Perché si usa la chiave della misura esatta del dado?', o: ['Per non arrotondare gli spigoli del dado', 'Per stringere più in fretta', 'Perché costa meno', 'Per non sporcarlo'], c: 0 },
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
    'tal-plomeria': {
      titulo: 'Idraulica di base',
      teoria: [
        'In una casa arrivano due reti: l’acqua potabile, in pressione (tubi di rame, PVC-C o PEX), e lo scarico, che scende per gravità (tubi in PVC più grossi, posati in pendenza). Prima di toccare un tubo, chiudi il rubinetto d’arresto.',
        'Sotto ogni lavandino e ogni doccia c’è un sifone (a U o a P) che trattiene un po’ d’acqua e impedisce ai cattivi odori dello scarico di risalire. Molti intasamenti si tolgono smontandolo.',
        'Le perdite più comuni sono guarnizioni consumate nei rubinetti e la valvola di scarico del WC. Per sigillare le filettature si usa il nastro di teflon, avvolto nel senso della filettatura.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Un serbatoio da 1100 L si riempie con un rubinetto che dà 20 L/min. Quanto ci mette?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ minuti.' }],
      },
      preguntas: [
        { p: 'Che cosa bisogna fare prima di riparare un tubo?', o: ['Chiudere il rubinetto d’arresto', 'Aprire tutti i rubinetti', 'Scaldare il tubo', 'Staccare la corrente'], c: 0 },
        { p: 'A che cosa serve il sifone sotto il lavandino?', o: ['A impedire che risalgano gli odori dello scarico', 'Ad aumentare la pressione', 'A scaldare l’acqua', 'A filtrare l’acqua potabile'], c: 0 },
        { p: 'Come scende l’acqua nello scarico?', o: ['Per gravità, con una pendenza', 'Con una pompa', 'Per la pressione della rete', 'Per aspirazione'], c: 0 },
        { p: 'A che cosa serve il nastro di teflon?', o: ['A sigillare le filettature', 'A isolare i cavi', 'A incollare piastrelle', 'A levigare il legno'], c: 0 },
        { p: 'In che senso si avvolge il nastro di teflon?', o: ['Nel senso della filettatura', 'Al contrario della filettatura', 'È indifferente', 'Lungo il tubo'], c: 0 },
        { p: 'Un rubinetto che gocciola di solito ha…', o: ['La guarnizione consumata', 'Troppa elettricità', 'Il serbatoio vuoto', 'Lo scarico rotto'], c: 0 },
        { p: 'Quale materiale è tipico dello scarico di una casa?', o: ['Il PVC', 'Il rame sottile', 'Il vetro', 'L’alluminio'], c: 0 },
        { p: 'Quale parte del WC spesso fa scorrere l’acqua senza sosta?', o: ['La valvola di scarico', 'Il coperchio', 'La tavoletta', 'Le viti a pavimento'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Legno e giunzioni',
      teoria: [
        'Il legno massello ha una venatura: è più resistente lungo la fibra e si spacca facilmente in quella direzione. I pannelli (compensato, MDF, truciolare) sono più stabili ed economici, ma l’MDF soffre l’umidità.',
        'Per unire i pezzi ci sono le viti (con un preforo perché il legno non si spacchi), i chiodi, la colla vinilica (che ha bisogno di morsetti finché asciuga) e giunzioni come tenone e mortasa o le spine. La giunzione più forte di solito unisce colla e qualcosa di meccanico.',
        'La sega mangia materiale: ogni taglio (la «via» o spessore di taglio) misura da 2 a 3 mm. Contalo quando pianifichi i tagli, e misura due volte prima di tagliare una volta.',
      ],
      formula: 'pezzi = (lunghezza + taglio) / (pezzo + taglio), senza decimali',
      ejemplo: {
        enunciado: 'Quanti pezzi da 30 cm escono da un’asse di 244 cm se la sega toglie 3 mm per taglio?',
        pasos: [{ texto: 'Ogni pezzo usa $30 + 0.3 = 30.3$ cm; alla lunghezza si aggiunge un taglio perché l’ultimo pezzo non ha bisogno di taglio.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → escono 8 pezzi.' }],
      },
      preguntas: [
        { p: 'In quale direzione il legno massello è più resistente?', o: ['Lungo la fibra', 'Trasversalmente alla fibra', 'Uguale in tutte', 'In diagonale'], c: 0 },
        { p: 'Perché si fa un preforo prima di avvitare?', o: ['Perché il legno non si spacchi', 'Perché la vite brilli', 'Per risparmiare colla', 'Per misurare il pezzo'], c: 0 },
        { p: 'Quale pannello soffre di più l’umidità?', o: ['L’MDF', 'Il compensato marino', 'Il legno di cedro', 'Una lamiera d’acciaio'], c: 0 },
        { p: 'Di che cosa ha bisogno la colla vinilica per una buona giunzione?', o: ['Di morsetti finché asciuga', 'Del calore di un cannello', 'Di acqua sopra', 'Di carta vetrata appena stesa'], c: 0 },
        { p: 'Che cos’è lo spessore di taglio di una sega?', o: ['La larghezza di materiale che il taglio porta via', 'La lunghezza della lama', 'La velocità del motore', 'Il manico'], c: 0 },
        { p: '«Misura due volte, taglia una» serve a…', o: ['Evitare errori irrimediabili', 'Tagliare più in fretta', 'Affilare la sega', 'Risparmiare carta vetrata'], c: 0 },
        { p: 'Che cos’è una giunzione a tenone e mortasa?', o: ['Un pezzo che si incastra in un foro dell’altro', 'Due pezzi inchiodati ad angolo', 'Una cerniera metallica', 'Un tipo di carta vetrata'], c: 0 },
        { p: 'Perché conviene unire colla e viti?', o: ['Insieme danno una giunzione più forte', 'La colla allenta le viti', 'Perché il mobile pesi meno', 'Per smontarlo facilmente'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Calcestruzzo e impasti',
      teoria: [
        'Il calcestruzzo è cemento, sabbia, ghiaia e acqua. Il cemento reagisce con l’acqua (fa presa) e lega tutto; la sabbia riempie i vuoti e la ghiaia dà corpo. La malta non ha ghiaia e serve per murare blocchi o mattoni e per intonacare.',
        'Gli impasti si dosano a volume, con lo stesso secchio: una proporzione tipica per un massetto è 1:2:3 (cemento : sabbia : ghiaia). Più acqua lo rende più lavorabile ma molto più debole.',
        'Il calcestruzzo non si asciuga: fa presa e indurisce. Va stagionato, cioè tenuto umido per vari giorni perché non si crepi, e raggiunge quasi tutta la sua resistenza a 28 giorni. Solai e pilastri hanno ferri d’armatura.',
      ],
      formula: 'cemento : sabbia : ghiaia = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'Quanti secchi di sabbia e di ghiaia vanno con 4 secchi di cemento in proporzione 1:2:3?',
        pasos: [{ texto: 'Sabbia: $4 · 2 = 8$ secchi.' }, { texto: 'Ghiaia: $4 · 3 = 12$ secchi.' }],
      },
      preguntas: [
        { p: 'Quale componente del calcestruzzo reagisce con l’acqua e lega tutto?', o: ['Il cemento', 'La ghiaia', 'La sabbia', 'L’acciaio'], c: 0 },
        { p: 'Che cosa distingue la malta dal calcestruzzo?', o: ['La malta non ha ghiaia', 'La malta non ha cemento', 'La malta contiene acciaio', 'Non c’è differenza'], c: 0 },
        { p: 'Nella proporzione 1:2:3, che cosa rappresenta il 3?', o: ['La ghiaia', 'Il cemento', 'La sabbia', 'L’acqua'], c: 0 },
        { p: 'Che cosa succede se metti troppa acqua nell’impasto?', o: ['Diventa molto più debole', 'Indurisce più in fretta', 'Diventa impermeabile', 'Non cambia nulla'], c: 0 },
        { p: 'Che cosa vuol dire stagionare il calcestruzzo?', o: ['Tenerlo umido per vari giorni perché non si crepi', 'Dipingerlo', 'Levigarlo', 'Scaldarlo con un cannello'], c: 0 },
        { p: 'Dopo quanti giorni raggiunge quasi tutta la resistenza?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Perché un solaio ha ferri d’armatura?', o: ['Per resistere alla trazione e non spezzarsi', 'Per pesare meno', 'Per asciugare prima', 'Per essere impermeabile'], c: 0 },
        { p: 'A che cosa serve la malta?', o: ['A murare blocchi e intonacare', 'A gettare pilastri senza armatura', 'A dipingere', 'A sigillare i tubi'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Energia solare',
      teoria: [
        'Un pannello fotovoltaico trasforma la luce del sole in elettricità a corrente continua; un inverter la converte in alternata per usarla in casa. La potenza del pannello (per esempio 450 W) è quella che dà in pieno sole.',
        'Quanto produce in un giorno dipende dalle ore di sole piene del luogo: $energia = potenza · ore$. Un pannello da 450 W con 5 ore di sole dà $450 · 5 = 2250$ Wh, cioè 2,25 kWh al giorno.',
        'Installali senza ombre, rivolti verso l’equatore (a sud nell’emisfero nord) e inclinati più o meno come la tua latitudine. Le batterie conservano energia per la notte; senza di esse, un impianto collegato alla rete cede l’eccedenza alla rete.',
      ],
      formula: 'energia (kWh) = potenza (W) · ore / 1000',
      ejemplo: {
        enunciado: 'La tua casa consuma 9 kWh al giorno e ogni pannello da 450 W riceve 5 ore di sole. Quanti pannelli ti servono?',
        pasos: [{ texto: 'Ogni pannello: $450 · 5 / 1000 = 2.25$ kWh al giorno.' }, { texto: '$9 / 2.25 = 4$ pannelli.' }],
      },
      preguntas: [
        { p: 'Che cosa fa un pannello fotovoltaico?', o: ['Trasforma la luce del sole in elettricità', 'Scalda l’acqua con il sole', 'Conserva energia per la notte', 'Trasforma il vento in elettricità'], c: 0 },
        { p: 'A che cosa serve l’inverter?', o: ['A trasformare la corrente continua in alternata', 'A conservare energia', 'A pulire i pannelli', 'A misurare il sole'], c: 0 },
        { p: 'Quanti kWh al giorno dà un pannello da 400 W con 5 ore di sole?', o: ['2', '20', '0,4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, cioè 2 kWh.' },
        { p: 'Verso dove vanno orientati i pannelli nell’emisfero nord?', o: ['Verso sud', 'Verso nord', 'Verso il suolo', 'È indifferente'], c: 0 },
        { p: 'Che cosa riduce di più la resa di un pannello?', o: ['L’ombra', 'Il freddo', 'Il vento', 'La pioggerella'], c: 0 },
        { p: 'A che cosa servono le batterie in un impianto solare?', o: ['A conservare energia per la notte', 'Ad aumentare la potenza del pannello', 'A raffreddare l’inverter', 'A orientare i pannelli'], c: 0 },
        { p: 'Che cosa sono le «ore di sole piene»?', o: ['Le ore equivalenti di sole a piena potenza', 'Tutte le ore di luce', 'Solo il mezzogiorno', 'Le ore più calde'], c: 0 },
        { p: 'Che tipo di corrente produce un pannello solare?', o: ['Continua', 'Alternata', 'Trifase', 'Nessuna'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Risparmiare energia in casa',
      teoria: [
        'L’energia più economica è quella che non si consuma. Una lampadina LED dà la stessa luce di una a incandescenza con circa un ottavo della potenza e dura molte volte di più.',
        'I grandi consumi di una casa di solito sono l’acqua calda, il frigorifero, il riscaldamento e il condizionatore, e il ferro da stiro o l’asciugatrice. E spegnere con il telecomando non basta: molti apparecchi in stand-by consumano tutto il giorno («consumo fantasma»).',
        'Isolare bene finestre, porte e tetti evita che il caldo o il freddo escano. Per confrontare, fai il conto: $risparmio = (potenza prima − potenza dopo) · ore$.',
      ],
      formula: 'risparmio (kWh) = (W prima − W dopo) · ore / 1000',
      ejemplo: {
        enunciado: 'Sostituisci una lampadina da 60 W con un LED da 9 W e la usi 5 ore al giorno. Quanto risparmi in 30 giorni?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh al giorno.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh al mese.' }],
      },
      preguntas: [
        { p: 'Quanto consuma circa un LED rispetto a una lampadina a incandescenza con la stessa luce?', o: ['Circa un ottavo', 'Il doppio', 'Lo stesso', 'Esattamente la metà'], c: 0 },
        { p: 'Che cos’è il «consumo fantasma»?', o: ['Quello che consumano gli apparecchi in stand-by', 'Un errore del contatore', 'L’energia dei pannelli di notte', 'Un tipo di lampadina'], c: 0 },
        { p: 'Che cosa di solito consuma più energia in una casa?', o: ['L’acqua calda e il riscaldamento/condizionatore', 'Un caricabatterie del telefono', 'Una lampadina LED', 'Un orologio da parete'], c: 0 },
        { p: 'A che cosa serve isolare finestre e tetti?', o: ['A non far uscire il caldo o il freddo', 'A far entrare più luce', 'A ridurre la pressione dell’acqua', 'A migliorare il Wi-Fi'], c: 0 },
        { p: 'Sostituisci una lampadina da 100 W con un LED da 14 W. Quanto risparmi mentre è accesa?', o: ['86 W', '14 W', '114 W', 'Niente'], c: 0 },
        { p: 'Che cosa conviene fare con gli apparecchi che non usi?', o: ['Staccarli o spegnerli del tutto', 'Lasciarli in stand-by', 'Coprirli', 'Metterli al sole'], c: 0 },
        { p: 'In che unità si paga l’elettricità in bolletta?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Un apparecchio da 1000 W acceso per 2 ore consuma…', o: ['2 kWh', '2000 kWh', '0,5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'La rete di casa',
      teoria: [
        'Il modem collega la casa a internet; il router distribuisce quella connessione tra i tuoi dispositivi, via cavo (Ethernet) o Wi-Fi. Ogni dispositivo riceve un indirizzo IP dentro la rete di casa.',
        'Il Wi-Fi a 2,4 GHz arriva più lontano e attraversa meglio i muri; quello a 5 GHz è più veloce ma ha meno portata. Metti il router in alto e al centro, lontano dal microonde e dai muri spessi.',
        'Proteggi la rete: cambia la password predefinita del router, usa la cifratura WPA2 o WPA3 e aggiorna il suo firmware. Per ciò che non si muove (TV, console, computer fisso), il cavo resta il più stabile.',
      ],
      ejemplo: {
        enunciado: 'Il Wi-Fi è debole in una camera in fondo. Che cosa fai?',
        pasos: [{ texto: 'Sposta il router in alto e al centro, e prova la banda a 2,4 GHz, che attraversa meglio i muri.' }, { texto: 'Se non basta, aggiungi un ripetitore o un sistema mesh a metà strada.' }],
      },
      preguntas: [
        { p: 'Che cosa distribuisce la connessione tra i dispositivi di casa?', o: ['Il router', 'Il contatore della luce', 'Il cavo dell’antenna', 'Il modem del vicino'], c: 0 },
        { p: 'Quale banda Wi-Fi arriva più lontano e attraversa meglio i muri?', o: ['2,4 GHz', '5 GHz', '60 GHz', 'Sono tutte uguali'], c: 0 },
        { p: 'Quale banda è di solito più veloce ma con meno portata?', o: ['5 GHz', '2,4 GHz', '900 MHz', 'Nessuna'], c: 0 },
        { p: 'Dov’è meglio mettere il router?', o: ['In alto e al centro', 'Dentro un mobile di metallo', 'Accanto al microonde', 'Sul pavimento della cantina'], c: 0 },
        { p: 'Qual è il primo passo per proteggere il router?', o: ['Cambiare la password predefinita', 'Dipingerlo', 'Spegnerlo di notte', 'Mettergli una custodia'], c: 0 },
        { p: 'Quale cifratura Wi-Fi si consiglia oggi?', o: ['WPA2 o WPA3', 'Nessuna', 'WEP', 'Una rete aperta'], c: 0 },
        { p: 'Che cos’è un indirizzo IP?', o: ['Il numero che identifica un dispositivo nella rete', 'La password del Wi-Fi', 'La velocità di internet', 'Il nome del router'], c: 0 },
        { p: 'Quale connessione è la più stabile per una TV o una console fissa?', o: ['Un cavo Ethernet', 'Il Wi-Fi più lontano', 'Il Bluetooth', 'I dati del telefono'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Capire l’elettricità di casa ti permette di cambiare una presa, scegliere un cavo o sapere quanto consuma un elettrodomestico, senza rischi.',
      errores: [
        'Lavorare con la corrente inserita: stacca dal quadro e verifica con un tester.',
        'Confondere watt (potenza) e kWh (energia consumata nel tempo).',
        'Usare un cavo più sottile di quello che richiede la corrente: si scalda.',
      ],
      consejo: 'Tieni a portata di mano $V = I · R$ e $P = V · I$: quasi ogni calcolo elettrico di casa viene da lì.',
    },
    obra: {
      intro: 'Misurare bene, scegliere l’attrezzo giusto e calcolare il materiale è ciò che separa un lavoro professionale da uno improvvisato.',
      errores: [
        'Tagliare senza misurare due volte.',
        'Mescolare pollici e millimetri nello stesso disegno.',
        'Comprare la vernice giusta giusta: prendine un po’ di più per la seconda mano e i ritocchi.',
      ],
      consejo: 'Tieni un quaderno di cantiere con misure, calcoli e lista della spesa prima di andare in ferramenta.',
    },
    mantenimiento: {
      intro: 'Acqua, legno e calcestruzzo: quello che serve per riparare una perdita, montare un mobile o gettare un piccolo massetto.',
      errores: [
        'Riparare un tubo senza chiudere il rubinetto d’arresto.',
        'Aggiungere acqua in più all’impasto per lavorarlo meglio: perde resistenza.',
        'Dimenticare lo spessore di taglio della sega quando si pianificano i tagli.',
      ],
      consejo: 'Prima di ogni lavoro fai la lista: materiale, attrezzi, protezioni e dove si chiude l’acqua o la corrente.',
    },
    energia: {
      intro: 'Produrre la propria energia, consumarne meno e avere una rete di casa veloce e sicura: è ciò che oggi chiediamo a una casa moderna.',
      errores: [
        'Calcolare i pannelli senza considerare le ore di sole del proprio luogo.',
        'Credere che spegnere con il telecomando basti: gli apparecchi in stand-by continuano a consumare.',
        'Lasciare il router con la password predefinita.',
      ],
      consejo: 'Prendi la bolletta della luce: con i kWh del mese e queste formule saprai quanti pannelli o quanto risparmio puoi aspettarti.',
    },
  },
}
