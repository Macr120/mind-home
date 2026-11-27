import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'Il pianeta dentro',
    atmosfera: 'Tempo e clima',
    mapas: 'Oceani, rilievi e carte',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Gli strati della Terra e le rocce',
      teoria: [
        'La Terra è fatta a strati, come una cipolla. La crosta è il più sottile (da circa 5 km sotto gli oceani a circa 70 km sotto le montagne); sotto c’è il mantello, di roccia calda che scorre lentissimamente; e al centro il nucleo di ferro e nichel: quello esterno è liquido, quello interno solido, a oltre 5000 °C.',
        'Le rocce si classificano in base a come si formano. Le magmatiche nascono dal magma che si raffredda (granito, basalto); le sedimentarie da strati di sedimenti che si compattano (arenaria, calcare), e sono quelle che conservano i fossili; le metamorfiche da altre rocce trasformate da calore e pressione (marmo, ardesia).',
        'Il ciclo delle rocce collega i tre tipi: l’erosione trasforma qualsiasi roccia in sedimento, il calore la fonde in magma e la pressione la trasforma. Le rocce sono fatte di minerali, solidi naturali con una composizione e una struttura cristallina definite, come il quarzo o il feldspato.',
      ],
      ejemplo: {
        enunciado: 'Trovi una roccia fatta a strati con dentro una conchiglia fossile. Di che tipo è?',
        pasos: [
          { texto: 'Gli strati indicano che si è formata per accumulo di sedimenti.' },
          { texto: 'È sedimentaria: l’unico tipo che di solito conserva i fossili, perché il calore degli altri li distrugge.' },
        ],
      },
      preguntas: [
        { p: 'Qual è lo strato più sottile della Terra?', o: ['La crosta', 'Il mantello', 'Il nucleo esterno', 'Il nucleo interno'], c: 0 },
        { p: 'Di che cosa è fatto soprattutto il nucleo?', o: ['Ferro e nichel', 'Granito', 'Acqua', 'Sabbia e argilla'], c: 0 },
        { p: 'Com’è il nucleo esterno?', o: ['Liquido', 'Solido', 'Gassoso', 'Cavo'], c: 0 },
        { p: 'Le rocce che si formano quando il magma si raffredda sono…', o: ['Magmatiche', 'Sedimentarie', 'Metamorfiche', 'Fossili'], c: 0 },
        { p: 'Quale tipo di roccia contiene di solito fossili?', o: ['Sedimentaria', 'Magmatica', 'Metamorfica', 'Vulcanica'], c: 0 },
        { p: 'Il marmo è una roccia…', o: ['Metamorfica', 'Magmatica', 'Sedimentaria', 'Lunare'], c: 0, x: 'Si forma quando il calcare viene trasformato da calore e pressione.' },
        { p: 'Che cos’è un minerale?', o: ['Un solido naturale con composizione e struttura cristallina definite', 'Qualsiasi pietra carina', 'Un fossile', 'Un tipo di suolo'], c: 0 },
        { p: 'Che cosa fa l’erosione nel ciclo delle rocce?', o: ['Trasforma le rocce in sedimenti', 'Fonde le rocce', 'Crea nuovi minerali nel nucleo', 'Ferma il ciclo'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Placche, terremoti e vulcani',
      teoria: [
        'La crosta è spezzata in grandi placche tettoniche che si muovono di qualche centimetro all’anno, più o meno quanto crescono le unghie, trascinate dal calore del mantello. Nel 1912 Alfred Wegener propose che i continenti si spostano; circa 250 milioni di anni fa erano uniti nella Pangea.',
        'Dove le placche si allontanano nasce nuova crosta (dorsali oceaniche); dove si scontrano, una scivola sotto l’altra (subduzione) oppure si sollevano catene come l’Himalaya; dove scorrono di lato si formano faglie come quella di Sant’Andrea. Quasi tutti i terremoti e i vulcani si trovano lungo questi margini, come la Cintura di fuoco del Pacifico.',
        'Un terremoto libera energia sotto forma di onde: le P, più veloci, arrivano per prime, poi le S. Più è lungo il ritardo delle S rispetto alle P, più il terremoto è lontano (circa 8 km per ogni secondo di differenza). Nella scala di magnitudo ogni grado libera circa 32 volte più energia. Durante un terremoto: abbassati, riparati e tieniti forte, lontano dalle finestre.',
      ],
      formula: 'distanza ≈ 8 km · (secondi tra P e S)',
      ejemplo: {
        enunciado: 'Le onde S arrivano 12 s dopo le P. A che distanza è il terremoto?',
        pasos: [{ texto: 'Ogni secondo di differenza vale circa 8 km: $12 · 8 = 96$ km.' }, { texto: 'Il terremoto è a circa 96 km.' }],
      },
      preguntas: [
        { p: 'Che cosa muove le placche tettoniche?', o: ['Il calore del mantello', 'Il vento', 'Le maree', 'La Luna'], c: 0 },
        { p: 'Chi propose la deriva dei continenti?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], c: 0 },
        { p: 'Come si chiamava il supercontinente di circa 250 milioni di anni fa?', o: ['Pangea', 'Atlantide', 'Gondwana Sud', 'Eurasia'], c: 0 },
        { p: 'Che cosa succede in una zona di subduzione?', o: ['Una placca scivola sotto un’altra', 'Le placche si allontanano', 'Si forma un deserto', 'Non ci sono terremoti'], c: 0 },
        { p: 'Come si è formato l’Himalaya?', o: ['Dallo scontro di due placche', 'Dall’erosione di un fiume', 'Da un meteorite', 'Da un vulcano'], c: 0 },
        { p: 'Quali onde sismiche arrivano per prime?', o: ['Le P', 'Le S', 'Quelle superficiali', 'Tutte insieme'], c: 0 },
        { p: 'Dove si concentrano terremoti e vulcani?', o: ['Lungo i margini delle placche', 'Al centro dei continenti', 'Ai poli', 'A caso'], c: 0 },
        { p: 'Che cosa fare in casa durante un terremoto?', o: ['Abbassarsi, ripararsi e tenersi forte, lontano dalle finestre', 'Prendere l’ascensore', 'Correre verso le finestre', 'Scendere le scale di corsa'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fossili e tempo profondo',
      teoria: [
        'La Terra ha circa 4540 milioni di anni. Per gestire un tempo così lungo lo si divide in eoni, ere e periodi. La vita è comparsa più di 3500 milioni di anni fa, ma gli animali grandi e vari sono apparsi solo circa 540 milioni di anni fa (l’«esplosione cambriana»).',
        'Un fossile è un resto o un’impronta di un essere vivente conservato nella roccia, quasi sempre sedimentaria. Per la legge di sovrapposizione, negli strati non disturbati quelli in basso sono i più antichi. I dinosauri dominarono fino a 66 milioni di anni fa, quando un asteroide provocò un’estinzione di massa.',
        'Per datare si usano elementi radioattivi, che decadono a ritmo costante: il tempo di dimezzamento è il tempo in cui decade la metà. Il carbonio 14, con un tempo di dimezzamento di 5730 anni, serve per resti fino a circa 50.000 anni; per le rocce antiche se ne usano altri, come l’uranio.',
      ],
      formula: 'età = dimezzamenti · 5730 anni (carbonio 14)',
      ejemplo: {
        enunciado: 'A un pezzo di legno resta il 25 % del suo carbonio 14. Quanti anni ha?',
        pasos: [{ texto: '$100 → 50 → 25$: sono passati 2 tempi di dimezzamento.' }, { texto: '$2 · 5730 = 11.460$ anni.' }],
      },
      preguntas: [
        { p: 'Quanti anni ha all’incirca la Terra?', o: ['Circa 4540 milioni di anni', 'Circa 6000 anni', 'Circa 10 milioni di anni', 'Circa 100.000 milioni di anni'], c: 0 },
        { p: 'Che cos’è un fossile?', o: ['Un resto o un’impronta di un essere vivente conservato nella roccia', 'Un minerale brillante', 'Un tipo di vulcano', 'Una roccia magmatica'], c: 0 },
        { p: 'Secondo la legge di sovrapposizione, negli strati non disturbati…', o: ['Quelli in basso sono più antichi', 'Quelli in alto sono più antichi', 'Hanno tutti la stessa età', 'Non si può sapere nulla'], c: 0 },
        { p: 'Quando si estinsero i dinosauri non aviani?', o: ['Circa 66 milioni di anni fa', '10.000 anni fa', '1000 milioni di anni fa', '2000 anni fa'], c: 0 },
        { p: 'Che cos’è il tempo di dimezzamento di un elemento radioattivo?', o: ['Il tempo in cui ne decade la metà', 'Il tempo in cui decade tutto', 'L’età dell’elemento', 'Il suo peso'], c: 0 },
        { p: 'Per quali resti serve il carbonio 14?', o: ['Resti fino a circa 50.000 anni', 'Rocce di milioni di anni', 'Meteoriti', 'Qualsiasi roccia vulcanica'], c: 0 },
        { p: 'Che cos’è stata l’esplosione cambriana?', o: ['La rapida comparsa di animali vari circa 540 milioni di anni fa', 'Un’eruzione gigantesca', 'L’impatto di un asteroide', 'L’origine della Luna'], c: 0 },
        { p: 'Dopo 3 tempi di dimezzamento, quale frazione resta?', o: ['Un ottavo', 'Un terzo', 'La metà', 'Un sesto'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'L’atmosfera',
      teoria: [
        'L’atmosfera è lo strato di gas che avvolge la Terra: 78 % azoto, 21 % ossigeno e un po’ di argon, anidride carbonica e vapore acqueo. Ci dà l’aria da respirare, trattiene il calore e ci protegge dalle radiazioni del Sole.',
        'Si divide in strati. Nella troposfera, la più bassa (circa 12 km), avvengono i fenomeni meteorologici, e la temperatura cala di circa 6,5 °C per ogni km di quota: ecco perché in montagna fa freddo. Sopra c’è la stratosfera, con lo strato di ozono che filtra i raggi ultravioletti; poi la mesosfera e la termosfera.',
        'L’aria ha un peso: la pressione atmosferica al livello del mare è di circa 1013 ettopascal e diminuisce con la quota. Il vento è aria che si sposta dalle zone di alta pressione a quelle di bassa pressione, spinta dalle differenze di temperatura.',
      ],
      formula: 'T(quota) ≈ T(suolo) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Al livello del mare ci sono 20 °C. Che temperatura ci sarà su una vetta a 3 km?',
        pasos: [{ texto: 'Cala di $6,5 · 3 = 19,5$ °C.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Qual è il gas più abbondante nell’aria?', o: ['Azoto', 'Ossigeno', 'Anidride carbonica', 'Idrogeno'], c: 0 },
        { p: 'Che percentuale dell’aria è ossigeno?', o: ['Circa il 21 %', 'Circa il 78 %', 'Circa il 50 %', 'Meno dell’1 %'], c: 0 },
        { p: 'In quale strato avvengono i fenomeni meteorologici?', o: ['Troposfera', 'Stratosfera', 'Mesosfera', 'Termosfera'], c: 0 },
        { p: 'Dove si trova lo strato di ozono?', o: ['Nella stratosfera', 'Nella troposfera', 'Nel nucleo', 'Negli oceani'], c: 0 },
        { p: 'Che cosa filtra lo strato di ozono?', o: ['I raggi ultravioletti', 'La pioggia', 'Il vento', 'Il suono'], c: 0 },
        { p: 'Di quanto cala la temperatura per km nella troposfera?', o: ['Circa 6,5 °C', 'Circa 50 °C', 'Per niente', 'Sale di 10 °C'], c: 0 },
        { p: 'In che direzione si muove il vento?', o: ['Dall’alta alla bassa pressione', 'Dalla bassa all’alta pressione', 'Sempre verso nord', 'Solo verso l’alto'], c: 0 },
        { p: 'Che cosa succede alla pressione dell’aria salendo su una montagna?', o: ['Diminuisce', 'Aumenta', 'Non cambia', 'Raddoppia'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'Il tempo: nuvole e pioggia',
      teoria: [
        'Il tempo meteorologico è lo stato dell’atmosfera in un certo momento e luogo: temperatura, umidità, vento, nuvole e precipitazioni. Il clima, invece, è la media di quel tempo su almeno 30 anni.',
        'Il ciclo dell’acqua muove tutto: il Sole fa evaporare l’acqua di mari e fiumi; salendo, il vapore si raffredda e condensa in goccioline che formano le nuvole; quando le gocce crescono, cadono come pioggia, neve o grandine (precipitazioni), e l’acqua torna a fiumi, suoli e mari.',
        'Le nuvole prendono il nome dalla forma: i cumuli sono batuffoli di cotone da bel tempo; gli strati, coltri grigie che coprono il cielo; i cirri, sottili e alti, fatti di ghiaccio; e i cumulonembi, enormi torri che portano temporali. Un fronte è lo scontro tra due masse d’aria diverse, e di solito porta un cambiamento del tempo.',
      ],
      ejemplo: {
        enunciado: 'Nel pomeriggio vedi crescere una nuvola enorme a forma di torre, scura alla base. Che cosa ti aspetti?',
        pasos: [{ texto: 'È un cumulonembo, la nuvola dei temporali.' }, { texto: 'Presto potrebbero arrivare pioggia forte, fulmini e perfino grandine: meglio mettersi al riparo.' }],
      },
      preguntas: [
        { p: 'Che differenza c’è tra tempo e clima?', o: ['Il clima è la media del tempo su molti anni', 'Sono la stessa cosa', 'Il tempo dura 30 anni', 'Il clima misura solo la pioggia'], c: 0 },
        { p: 'Come si formano le nuvole?', o: ['Il vapore acqueo si raffredda e condensa', 'Il vento solleva la polvere', 'Il fumo sale in cielo', 'L’oceano salta'], c: 0 },
        { p: 'Che cosa alimenta il ciclo dell’acqua?', o: ['Il Sole', 'La Luna', 'I vulcani', 'Il nucleo terrestre'], c: 0 },
        { p: 'Quale nuvola porta i temporali?', o: ['Il cumulonembo', 'Il cirro', 'Il cumulo di bel tempo', 'Nessuna'], c: 0 },
        { p: 'Le nuvole sottili e alte, fatte di ghiaccio, sono…', o: ['Cirri', 'Strati', 'Cumulonembi', 'Nebbie'], c: 0 },
        { p: 'Che cos’è un fronte?', o: ['Lo scontro tra due masse d’aria diverse', 'Una montagna', 'Un tipo di nuvola', 'La parte anteriore di una tempesta di sabbia'], c: 0 },
        { p: 'Che cosa sono le precipitazioni?', o: ['L’acqua che cade: pioggia, neve o grandine', 'Il vapore che sale', 'La nebbia', 'Il vento forte'], c: 0 },
        { p: 'Quanti anni si usano come minimo per definire il clima?', o: ['Circa 30', 'Uno', 'Cinque', 'Mille'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Clima e cambiamento climatico',
      teoria: [
        'Il clima dipende soprattutto dalla latitudine: vicino all’equatore il Sole arriva più diretto e fa caldo tutto l’anno; verso i poli arriva inclinato e fa freddo. Contano anche l’altitudine, la vicinanza al mare e le correnti oceaniche. Così nascono i climi tropicali, desertici, temperati e polari.',
        'L’effetto serra è naturale e necessario: gas come l’anidride carbonica e il metano trattengono parte del calore emesso dalla Terra. Senza di esso la temperatura media sarebbe di circa −18 °C invece che di circa 15 °C.',
        'Bruciando carbone, petrolio e gas, e abbattendo foreste, abbiamo aumentato molto l’anidride carbonica nell’aria, e il pianeta si è scaldato di oltre 1 °C rispetto all’epoca preindustriale. Le conseguenze: fusione dei ghiacciai, innalzamento del livello del mare ed eventi estremi più frequenti. Si contrasta riducendo le emissioni, con energie pulite ed efficienza.',
      ],
      ejemplo: {
        enunciado: 'Due città sono alla stessa latitudine, una sulla costa e l’altra nell’entroterra. Quale avrà inverni più miti?',
        pasos: [{ texto: 'Il mare si scalda e si raffredda lentamente, e mitiga le temperature della costa.' }, { texto: 'La città costiera avrà inverni più miti ed estati più fresche.' }],
      },
      preguntas: [
        { p: 'Quale fattore influisce di più sul clima di un luogo?', o: ['La latitudine', 'Il numero di abitanti', 'L’ora del giorno', 'La lingua'], c: 0 },
        { p: 'Perché ai poli fa più freddo?', o: ['Il Sole arriva molto inclinato', 'Sono più lontani dal Sole', 'Non c’è aria', 'Ci sono più vulcani'], c: 0 },
        { p: 'L’effetto serra è dannoso di per sé?', o: ['No: senza di esso la Terra sarebbe molto più fredda', 'Sì, sempre', 'Non esiste', 'Esiste solo nelle serre'], c: 0 },
        { p: 'Quale gas aumenta soprattutto bruciando combustibili fossili?', o: ['Anidride carbonica', 'Ossigeno', 'Azoto', 'Elio'], c: 0 },
        { p: 'Di quanto si è scaldato il pianeta dall’epoca preindustriale?', o: ['Di oltre 1 °C', 'Per niente', 'Di circa 20 °C', 'Si è raffreddato'], c: 0 },
        { p: 'Qual è una conseguenza del riscaldamento globale?', o: ['L’innalzamento del livello del mare', 'Più ghiaccio ai poli', 'Giornate più lunghe', 'Meno piogge ovunque in modo uguale'], c: 0 },
        { p: 'Come influisce il mare sul clima della costa?', o: ['Mitiga le temperature', 'Le rende più estreme', 'Non influisce', 'Porta solo nebbia'], c: 0 },
        { p: 'Che cosa aiuta a frenare il cambiamento climatico?', o: ['Ridurre le emissioni e usare energie pulite', 'Abbattere più foreste', 'Bruciare più carbone', 'Non si può fare nulla'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Gli oceani',
      teoria: [
        'Gli oceani coprono circa il 71 % della superficie terrestre e contengono il 97 % dell’acqua del pianeta, che è salata. Il più grande e profondo è il Pacifico: nella fossa delle Marianne supera i 10.900 m di profondità.',
        'Le correnti oceaniche sono fiumi dentro il mare che distribuiscono il calore sul pianeta. La Corrente del Golfo porta acqua calda dai Caraibi verso l’Europa e ne mitiga il clima. Le correnti profonde, mosse da differenze di temperatura e salinità, formano un «nastro trasportatore» globale.',
        'Le maree sono innalzamenti e abbassamenti del livello del mare dovuti soprattutto all’attrazione della Luna e, in misura minore, del Sole: di solito ci sono due alte maree e due basse maree al giorno. Gli oceani assorbono molta anidride carbonica e molto calore, per questo sono fondamentali per il clima.',
      ],
      ejemplo: {
        enunciado: 'Perché Londra ha inverni più miti di città canadesi alla stessa latitudine?',
        pasos: [{ texto: 'La Corrente del Golfo porta acqua calda dai Caraibi fino alle coste europee.' }, { texto: 'Quel calore del mare intiepidisce l’aria e rende più miti gli inverni europei.' }],
      },
      preguntas: [
        { p: 'Quanta parte della superficie terrestre coprono gli oceani?', o: ['Circa il 71 %', 'Circa il 30 %', 'Esattamente la metà', 'Il 95 %'], c: 0 },
        { p: 'Qual è l’oceano più grande?', o: ['Il Pacifico', 'L’Atlantico', 'L’Indiano', 'L’Artico'], c: 0 },
        { p: 'Dove si trova il punto più profondo dell’oceano?', o: ['Nella fossa delle Marianne', 'Nel mar Mediterraneo', 'Al polo sud', 'Nel mar Morto'], c: 0 },
        { p: 'Che cosa fanno le correnti oceaniche?', o: ['Distribuiscono il calore sul pianeta', 'Causano i terremoti', 'Formano le nuvole', 'Fermano le maree'], c: 0 },
        { p: 'Che cosa causa soprattutto le maree?', o: ['L’attrazione della Luna', 'Il vento', 'I terremoti', 'Le navi'], c: 0 },
        { p: 'Quante alte maree ci sono di solito al giorno?', o: ['Due', 'Una a settimana', 'Nessuna', 'Dieci'], c: 0 },
        { p: 'Quale corrente mitiga il clima dell’Europa occidentale?', o: ['La Corrente del Golfo', 'La Corrente di Humboldt', 'La Corrente della California', 'Nessuna'], c: 0 },
        { p: 'Che percentuale dell’acqua del pianeta è salata?', o: ['Circa il 97 %', 'Circa il 50 %', 'Circa il 10 %', 'Il 100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Carte, coordinate e fusi orari',
      teoria: [
        'Una carta rappresenta la Terra in scala. In una scala 1:100.000, 1 cm sulla carta corrisponde a 100.000 cm reali, cioè 1 km. Più grande è il numero dopo i due punti, più territorio ci sta e meno dettagli si vedono.',
        'Qualsiasi luogo si individua con due coordinate. La latitudine misura i gradi a nord o a sud dell’equatore (da 0° a 90°); la longitudine, i gradi a est o a ovest del meridiano di Greenwich (da 0° a 180°). Le carte piane deformano sempre qualcosa: nella proiezione di Mercatore la Groenlandia sembra grande come l’Africa, anche se è circa 14 volte più piccola.',
        'La Terra ruota di 360° in 24 ore, cioè 15° all’ora. Per questo il mondo è diviso in fusi orari: verso est è più tardi e verso ovest più presto. Oggi le mappe digitali e il GPS calcolano la nostra posizione con i satelliti.',
      ],
      formula: 'reale = carta · E (scala 1:E) · ore = gradi / 15',
      ejemplo: {
        enunciado: 'Su una carta in scala 1:50.000 due paesi distano 6 cm. Quanti km li separano?',
        pasos: [{ texto: '$6 · 50.000 = 300.000$ cm reali.' }, { texto: '$300.000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'In una scala 1:100.000, quanto vale 1 cm sulla carta?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'Che cosa misura la latitudine?', o: ['I gradi a nord o a sud dell’equatore', 'I gradi a est o a ovest di Greenwich', 'L’altezza sul livello del mare', 'La distanza dal Sole'], c: 0 },
        { p: 'Da quale meridiano si misura la longitudine?', o: ['Greenwich', 'L’equatore', 'Il tropico del Cancro', 'Il polo nord'], c: 0 },
        { p: 'Di quanti gradi ruota la Terra in un’ora?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Se viaggi verso est, l’ora locale è…', o: ['Più tarda', 'Più presto', 'La stessa', 'Sempre mezzanotte'], c: 0 },
        { p: 'Che cosa deforma la proiezione di Mercatore?', o: ['Ingrandisce le zone vicine ai poli', 'Rimpicciolisce l’equatore della metà', 'Cambia i nomi', 'Non deforma nulla'], c: 0 },
        { p: 'Quale carta mostra più dettagli di una città?', o: ['Una in scala 1:10.000', 'Una in scala 1:1.000.000', 'Una in scala 1:50.000.000', 'Tutte allo stesso modo'], c: 0, x: 'Più piccolo è il numero dopo i due punti, più grande viene disegnato il territorio.' },
        { p: 'Qual è la latitudine dell’equatore?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Il rilievo e l’erosione',
      teoria: [
        'Il rilievo è l’insieme delle forme della superficie: montagne, pianure, altopiani, valli. Le forze interne, come lo scontro tra placche e i vulcani, lo sollevano; quelle esterne, come l’acqua, il vento e il ghiaccio, lo consumano. La geomorfologia studia questa lotta.',
        'L’erosione stacca i materiali; il trasporto li porta via e la sedimentazione li deposita. I fiumi scavano valli a V e formano delta alla foce; i ghiacciai modellano valli a U; il vento plasma le dune nei deserti, e il moto ondoso scogliere e spiagge.',
        'Sono processi lenti ma inarrestabili: il fiume Colorado ha impiegato milioni di anni a scavare il Grand Canyon. Anche le persone cambiano il rilievo: il disboscamento accelera l’erosione del suolo, che impiega secoli a formarsi, e le dighe trattengono i sedimenti che alimentavano le spiagge.',
      ],
      ejemplo: {
        enunciado: 'Una valle di montagna ha il fondo largo e piatto e i versanti molto ripidi, a forma di U. Che cosa l’ha scavata?',
        pasos: [{ texto: 'I fiumi lasciano valli a V, strette sul fondo.' }, { texto: 'La forma a U è l’impronta di un ghiacciaio che riempiva tutta la valle.' }],
      },
      preguntas: [
        { p: 'Quali forze sollevano il rilievo?', o: ['Quelle interne, come lo scontro tra placche', 'Solo la pioggia', 'Il vento', 'La Luna'], c: 0 },
        { p: 'Che forma hanno le valli scavate dai fiumi?', o: ['A V', 'A U', 'Circolare', 'Quadrata'], c: 0 },
        { p: 'Che forma hanno le valli glaciali?', o: ['A U', 'A V', 'A zigzag', 'A stella'], c: 0 },
        { p: 'Che cos’è la sedimentazione?', o: ['Il deposito dei materiali trasportati', 'Il distacco delle rocce', 'Un’eruzione', 'La formazione delle nuvole'], c: 0 },
        { p: 'Che cosa forma un fiume alla foce, depositando sedimenti?', o: ['Un delta', 'Un ghiacciaio', 'Un vulcano', 'Una duna'], c: 0 },
        { p: 'Che cosa modella le dune?', o: ['Il vento', 'I ghiacciai', 'I terremoti', 'Le maree'], c: 0 },
        { p: 'Che cosa ha scavato il Grand Canyon?', o: ['Il fiume Colorado, in milioni di anni', 'Un terremoto in un giorno', 'Un meteorite', 'Le persone'], c: 0 },
        { p: 'Che effetto ha il disboscamento sul suolo?', o: ['Ne accelera l’erosione', 'Lo protegge', 'Nessun effetto', 'Lo rende vulcanico'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'Di che cosa è fatta la Terra, perché i continenti si muovono e come leggiamo la sua lunga storia nelle rocce e nei fossili.',
      errores: [
        'Pensare che il mantello sia lava liquida: è roccia solida che scorre lentissimamente.',
        'Credere che i continenti siano fermi: si muovono di qualche centimetro all’anno.',
        'Confondere il tempo di dimezzamento con la vita totale: è il tempo in cui decade la METÀ.',
      ],
      consejo: 'Per la distanza di un terremoto ricorda: secondi tra P e S per 8 km.',
    },
    atmosfera: {
      intro: 'L’aria che ci circonda, come si formano nuvole e pioggia, e che cosa decide il clima di ogni luogo e perché sta cambiando.',
      errores: [
        'Confondere il tempo (quello di oggi) con il clima (la media di decenni).',
        'Credere che l’effetto serra sia dannoso di per sé: il problema è rafforzarlo.',
        'Pensare che in cima a una montagna faccia più caldo perché è più vicina al Sole: fa freddo.',
      ],
      consejo: 'Guarda il cielo oggi e dai un nome alle nuvole che vedi: cumuli, strati, cirri o cumulonembi.',
    },
    mapas: {
      intro: 'Gli oceani e le loro correnti, come si legge una carta e la sua scala, e come acqua, vento e ghiaccio scolpiscono il paesaggio.',
      errores: [
        'Confondere latitudine (nord-sud) e longitudine (est-ovest).',
        'Credere che una scala con un numero più grande mostri più dettagli: è il contrario.',
        'Prendere per reale la dimensione della Groenlandia su una carta di Mercatore.',
      ],
      consejo: 'Cerca le coordinate di casa tua su una mappa digitale e verifica in quali emisferi ti trovi.',
    },
  },
}
