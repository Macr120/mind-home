import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Società e cultura',
    economia: 'Economia',
    politica: 'Politica e cittadinanza',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Vivere in società',
      teoria: [
        'La sociologia studia come le persone si organizzano in gruppi e società. Fin dalla nascita impariamo le norme, i valori e le abitudini del nostro ambiente: è la socializzazione, e i suoi primi agenti sono la famiglia, la scuola, gli amici e i media.',
        'Ogni persona occupa posizioni o status (figlia, studentessa, lavoratrice) e in ognuna ci si aspetta da lei un ruolo, cioè un comportamento. Le istituzioni (la famiglia, la scuola, lo Stato, il mercato o le religioni) sono modi stabili di organizzare la vita comune.',
        'Le società sono stratificate: risorse, potere e prestigio non sono distribuiti in modo uguale, e questo forma classi o strati sociali. La mobilità sociale è la possibilità di cambiare posizione; i sociologi studiano che cosa la favorisce o la frena, come l’istruzione o l’origine familiare.',
      ],
      ejemplo: {
        enunciado: 'Un bambino impara a salutare dando la mano perché lo vede fare a casa e a scuola. Di quale processo si tratta?',
        pasos: [{ texto: 'Sta imparando una norma del suo ambiente attraverso la famiglia e la scuola.' }, { texto: 'È socializzazione: così le abitudini si trasmettono di generazione in generazione.' }],
      },
      preguntas: [
        { p: 'Che cosa studia la sociologia?', o: ['Come le persone si organizzano in gruppi e società', 'Gli astri', 'Le rocce', 'Il corpo umano'], c: 0 },
        { p: 'Che cos’è la socializzazione?', o: ['Imparare le norme e i valori del proprio ambiente', 'Usare i social network', 'Andare alle feste', 'Cambiare Paese'], c: 0 },
        { p: 'Qual è di solito il primo agente di socializzazione?', o: ['La famiglia', 'Il governo', 'L’azienda', 'L’esercito'], c: 0 },
        { p: 'Che cos’è un ruolo sociale?', o: ['Il comportamento che ci si aspetta da una posizione', 'Solo una parte in uno spettacolo teatrale', 'Un tipo di imposta', 'Un social network'], c: 0 },
        { p: 'Quale di queste è un’istituzione sociale?', o: ['La scuola', 'Una nuvola', 'Un fiume', 'Un vulcano'], c: 0 },
        { p: 'Che cos’è la stratificazione sociale?', o: ['La distribuzione disuguale di risorse, potere e prestigio in strati', 'La divisione del suolo in strati', 'L’organizzazione di un edificio', 'Un tipo di elezione'], c: 0 },
        { p: 'Che cos’è la mobilità sociale?', o: ['La possibilità di cambiare posizione sociale', 'Traslocare', 'Il traffico di una città', 'Viaggiare all’estero'], c: 0 },
        { p: 'Quale fattore favorisce di solito la mobilità sociale?', o: ['L’istruzione', 'Il clima', 'L’altezza', 'Il segno zodiacale'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Cultura e diversità',
      teoria: [
        'Nelle scienze sociali, la cultura è tutto ciò che un gruppo impara e condivide: lingua, credenze, usanze, cibo, arte, tecniche e valori. Non si eredita con i geni, si trasmette, e cambia nel tempo e con il contatto tra i popoli.',
        'L’antropologia studia la diversità delle culture umane. Il suo metodo classico è il lavoro sul campo: vivere per mesi con una comunità e osservarla partecipando. Bronisław Malinowski lo rese celebre all’inizio del Novecento nelle isole Trobriand.',
        'L’etnocentrismo consiste nel giudicare le altre culture con i criteri della propria, come se questa fosse quella «normale». Il relativismo culturale propone di capire ogni pratica nel suo contesto. Le identità si esprimono con simboli e rituali: bandiere, feste, riti di passaggio come un matrimonio o una laurea.',
      ],
      ejemplo: {
        enunciado: 'Un viaggiatore dice che il cibo di un altro Paese è «strano» perché non somiglia al suo. Che atteggiamento mostra?',
        pasos: [{ texto: 'Giudica un’altra cultura prendendo la propria come misura di ciò che è normale.' }, { texto: 'È etnocentrismo; il relativismo culturale lo inviterebbe a capire quel cibo nel suo contesto.' }],
      },
      preguntas: [
        { p: 'Che cos’è la cultura nelle scienze sociali?', o: ['Tutto ciò che un gruppo impara e condivide', 'Solo l’arte dei musei', 'Ciò che si eredita con i geni', 'Solo la musica classica'], c: 0 },
        { p: 'Come si trasmette la cultura?', o: ['Si impara e si trasmette', 'Si eredita con i geni', 'Si compra', 'Non si trasmette'], c: 0 },
        { p: 'Che cosa studia l’antropologia?', o: ['La diversità delle culture umane', 'I minerali', 'Il clima', 'I pianeti'], c: 0 },
        { p: 'In che cosa consiste il lavoro sul campo?', o: ['Vivere con una comunità e osservarla partecipando', 'Coltivare un campo', 'Fare solo sondaggi telefonici', 'Leggere libri in biblioteca'], c: 0 },
        { p: 'Che cos’è l’etnocentrismo?', o: ['Giudicare le altre culture con i criteri della propria', 'Studiare a fondo altre culture', 'Parlare più lingue', 'Vivere nel centro di una città'], c: 0 },
        { p: 'Che cosa propone il relativismo culturale?', o: ['Capire ogni pratica nel suo contesto', 'Che una cultura sia superiore', 'Che tutte le culture siano uguali in tutto', 'Vietare le usanze'], c: 0 },
        { p: 'Un matrimonio o una laurea sono esempi di…', o: ['Riti di passaggio', 'Istituzioni economiche', 'Leggi', 'Censimenti'], c: 0 },
        { p: 'Chi rese celebre il lavoro sul campo nelle isole Trobriand?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Platone'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Popolazione, migrazioni e città',
      teoria: [
        'La demografia studia la popolazione con i numeri. Il tasso di natalità conta le nascite ogni 1000 abitanti in un anno (‰), quello di mortalità i decessi. La loro differenza è il saldo naturale; aggiungendo le migrazioni si ottiene la crescita effettiva.',
        'L’umanità ha superato gli 8 miliardi di persone nel 2022. Molti Paesi hanno attraversato la «transizione demografica»: prima cala la mortalità grazie alla medicina e all’igiene, la popolazione cresce in fretta, e poi cala anche la natalità. Oggi diversi Paesi invecchiano e hanno poche nascite.',
        'Le migrazioni spostano le persone per lavoro, studio, famiglia o per fuggire da conflitti e disastri. Dal 2007 più di metà dell’umanità vive in città. La densità di popolazione (abitanti per km²) aiuta a confrontare territori molto diversi.',
      ],
      formula: 'natalità (‰) = nascite / popolazione · 1000 · densità = abitanti / km²',
      ejemplo: {
        enunciado: 'Una città di 200 000 abitanti registra 3000 nascite e 1600 decessi in un anno. Qual è il suo saldo naturale?',
        pasos: [{ texto: 'Natalità: $3000 / 200 000 · 1000 = 15$ ‰. Mortalità: $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Saldo naturale: $15 − 8 = 7$ ‰, cioè lo $0,7$ %.' }],
      },
      preguntas: [
        { p: 'Che cosa studia la demografia?', o: ['La popolazione', 'I vulcani', 'Le leggi', 'I prezzi'], c: 0 },
        { p: 'Come si esprime il tasso di natalità?', o: ['Nascite ogni 1000 abitanti', 'Nascite per Paese', 'Abitanti per km²', 'Percentuale di anziani'], c: 0 },
        { p: 'Che cos’è il saldo naturale?', o: ['Natalità meno mortalità', 'Natalità più migrazioni', 'Il numero totale di abitanti', 'La superficie di un Paese'], c: 0 },
        { p: 'Quando l’umanità ha superato gli 8 miliardi di persone?', o: ['Nel 2022', 'Nel 1900', 'Nel 1950', 'Non li ha ancora superati'], c: 0 },
        { p: 'Che cosa cala per prima nella transizione demografica?', o: ['La mortalità', 'La natalità', 'L’emigrazione', 'La superficie'], c: 0 },
        { p: 'Come si calcola la densità di popolazione?', o: ['Abitanti divisi per km²', 'Km² divisi per abitanti', 'Nascite divise per decessi', 'Abitanti per famiglia'], c: 0 },
        { p: 'Da quando più di metà dell’umanità vive in città?', o: ['Dal 2007 circa', 'Dal Medioevo', 'Dal 1800', 'Non è mai successo'], c: 0 },
        { p: 'Qual è un motivo frequente di migrazione?', o: ['Cercare lavoro', 'Cambiare segno zodiacale', 'Imparare a nuotare', 'Vedere un’eclissi'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Domanda, offerta e scelte',
      teoria: [
        'L’economia studia come usiamo risorse scarse per soddisfare i bisogni. Poiché non si può avere tutto, scegliere significa rinunciare: il costo opportunità è il valore della migliore alternativa a cui rinunci. Un’ora di studio costa l’ora di gioco che non hai avuto.',
        'In un mercato, la domanda è quanto i consumatori vogliono comprare a ogni prezzo: più è caro, meno si compra. L’offerta è quanto i produttori vogliono vendere: più è caro, più si offre. Dove le due si incontrano c’è il prezzo di equilibrio.',
        'Se il prezzo è sopra l’equilibrio, il prodotto avanza (eccesso di offerta); se è sotto, manca (scarsità). Un prezzo massimo fissato per legge sotto l’equilibrio provoca scarsità. Quando la domanda di qualcosa aumenta, per esempio per una moda, il suo prezzo tende a salire.',
      ],
      formula: 'equilibrio: Qd = Qs',
      ejemplo: {
        enunciado: 'La domanda è Qd = 100 − 2·P e l’offerta Qs = 20 + 2·P. Qual è il prezzo di equilibrio?',
        pasos: [{ texto: 'Uguaglia: $100 − 2·P = 20 + 2·P$, quindi $80 = 4·P$.' }, { texto: '$P = 20$, e si scambiano $Q = 20 + 2 · 20 = 60$ unità.' }],
      },
      preguntas: [
        { p: 'Che cos’è il costo opportunità?', o: ['Il valore della migliore alternativa a cui rinunci', 'Il prezzo di un prodotto in offerta', 'Un’imposta', 'Il salario minimo'], c: 0 },
        { p: 'Se il prezzo di un prodotto sale, di solito la quantità domandata…', o: ['Diminuisce', 'Aumenta', 'Non cambia', 'Sparisce del tutto'], c: 0 },
        { p: 'Se il prezzo sale, di solito la quantità offerta…', o: ['Aumenta', 'Diminuisce', 'Non cambia', 'Diventa zero'], c: 0 },
        { p: 'Che cos’è il prezzo di equilibrio?', o: ['Quello in cui la quantità domandata è uguale a quella offerta', 'Il prezzo più alto possibile', 'Il prezzo che fissa sempre il governo', 'Il prezzo di costo'], c: 0 },
        { p: 'Se il prezzo è sotto l’equilibrio, c’è…', o: ['Scarsità', 'Eccesso di offerta', 'Equilibrio', 'Inflazione di sicuro'], c: 0 },
        { p: 'Che cosa provoca un prezzo massimo fissato sotto l’equilibrio?', o: ['Scarsità', 'Prodotto in avanzo', 'Più offerta', 'Niente'], c: 0 },
        { p: 'Se un prodotto va di moda e la sua domanda aumenta, il suo prezzo tende a…', o: ['Salire', 'Scendere', 'Restare sempre uguale', 'Diventare zero'], c: 0 },
        { p: 'Che cosa studia l’economia?', o: ['Come usare risorse scarse per soddisfare i bisogni', 'Solo il denaro delle banche', 'Solo la Borsa', 'Le rocce e i minerali'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'PIL, inflazione e occupazione',
      teoria: [
        'La macroeconomia guarda l’economia di un intero Paese. Il prodotto interno lordo (PIL) è il valore di tutti i beni e servizi finali prodotti in un anno; diviso per la popolazione dà il PIL pro capite, utile per confrontare i Paesi, anche se non misura come si distribuisce la ricchezza né il benessere.',
        'L’inflazione è l’aumento generale dei prezzi: con lo stesso denaro si comprano meno cose. Si misura con l’indice dei prezzi di un paniere di prodotti. Un’inflazione bassa e stabile è considerata sana; una molto alta impoverisce, soprattutto chi vive di uno stipendio fisso.',
        'La disoccupazione conta le persone che cercano lavoro e non lo trovano. I governi usano la politica fiscale (tasse e spesa pubblica) e le banche centrali la politica monetaria (tassi d’interesse): alzare i tassi rende il credito più caro e di solito frena l’inflazione.',
      ],
      formula: 'inflazione (%) = (prezzo nuovo − prezzo vecchio) / prezzo vecchio · 100',
      ejemplo: {
        enunciado: 'Un paniere costava 500 e un anno dopo costa 530. Qual è stata l’inflazione?',
        pasos: [{ texto: 'È aumentato di $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'Che cosa misura il PIL?', o: ['Il valore dei beni e servizi finali prodotti in un anno', 'Il numero di abitanti', 'Il debito delle famiglie', 'Il prezzo del petrolio'], c: 0 },
        { p: 'Che cos’è il PIL pro capite?', o: ['Il PIL diviso per la popolazione', 'Il PIL di una città', 'Il salario minimo', 'Le tasse per persona'], c: 0 },
        { p: 'Che cosa non misura bene il PIL pro capite?', o: ['Come si distribuisce la ricchezza', 'La produzione totale', 'Le dimensioni dell’economia', 'Il valore di ciò che si produce'], c: 0 },
        { p: 'Che cos’è l’inflazione?', o: ['L’aumento generale dei prezzi', 'Il calo degli stipendi', 'L’aumento della popolazione', 'Un tipo di imposta'], c: 0 },
        { p: 'Chi danneggia di più un’inflazione alta?', o: ['Chi vive di uno stipendio fisso', 'Nessuno', 'Solo le banche', 'Solo i turisti'], c: 0 },
        { p: 'Che cos’è la politica fiscale?', o: ['Le tasse e la spesa pubblica', 'Le decisioni della polizia', 'Il codice della strada', 'Il controllo delle frontiere'], c: 0 },
        { p: 'Che cosa fa di solito una banca centrale per frenare l’inflazione?', o: ['Alza i tassi d’interesse', 'Stampa più moneta', 'Abbassa tutte le tasse', 'Chiude i negozi'], c: 0 },
        { p: 'Chi conta come disoccupato?', o: ['Chi cerca lavoro e non lo trova', 'Chiunque non abbia uno stipendio', 'Gli studenti', 'I pensionati'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Commercio e globalizzazione',
      teoria: [
        'I Paesi commerciano perché nessuno produce bene tutto. Adam Smith difese la specializzazione e David Ricardo spiegò il vantaggio comparato: conviene produrre ciò in cui il tuo costo opportunità è minore e scambiare il resto, anche se un altro è più bravo in tutto.',
        'Le esportazioni sono ciò che un Paese vende all’estero e le importazioni ciò che compra. I dazi sono imposte sulle importazioni: rendono più caro ciò che viene da fuori e proteggono i produttori locali, ma alzano i prezzi per i consumatori. La bilancia commerciale confronta esportazioni e importazioni.',
        'La globalizzazione è la crescente connessione tra le economie del mondo. Un telefono viene progettato in un Paese, i suoi componenti si fabbricano in altri e viene assemblato in un altro ancora: è una catena globale del valore. Porta prodotti più economici e crescita, ma anche dipendenza tra Paesi e sfide per alcuni settori.',
      ],
      ejemplo: {
        enunciado: 'Un Paese impone un dazio del 20 % sulle auto importate. Quali effetti ti aspetti?',
        pasos: [{ texto: 'Le auto straniere diventano più care, il che favorisce i produttori locali.' }, { texto: 'I consumatori pagano di più e hanno meno opzioni economiche tra cui scegliere.' }],
      },
      preguntas: [
        { p: 'Perché i Paesi commerciano?', o: ['Perché nessuno produce bene tutto', 'Per obbligo dell’ONU', 'Solo per il turismo', 'Non commerciano'], c: 0 },
        { p: 'Chi spiegò il vantaggio comparato?', o: ['David Ricardo', 'Karl Marx', 'Aristotele', 'Newton'], c: 0 },
        { p: 'Che cosa sono le esportazioni?', o: ['Ciò che un Paese vende all’estero', 'Ciò che un Paese compra fuori', 'Le imposte interne', 'I turisti che arrivano'], c: 0 },
        { p: 'Che cos’è un dazio?', o: ['Un’imposta sulle importazioni', 'Un sussidio alle esportazioni', 'Un tipo di moneta', 'Un trattato di pace'], c: 0 },
        { p: 'Chi danneggia di solito un dazio?', o: ['I consumatori, che pagano di più', 'I produttori locali', 'Nessuno', 'Solo il governo'], c: 0 },
        { p: 'Che cos’è la bilancia commerciale?', o: ['Il confronto tra esportazioni e importazioni', 'Una bilancia da mercato', 'Il bilancio familiare', 'Il numero di imprese'], c: 0 },
        { p: 'Che cos’è una catena globale del valore?', o: ['La produzione di un bene suddivisa tra più Paesi', 'Una catena di negozi', 'Un gioiello', 'Una banca internazionale'], c: 0 },
        { p: 'Che cosa difese Adam Smith?', o: ['La specializzazione e lo scambio', 'Che ogni Paese produca tutto da solo', 'Vietare il commercio', 'Abolire il denaro'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'Lo Stato e il governo',
      teoria: [
        'Uno Stato ha un territorio, una popolazione e un governo con potere sovrano: può fare leggi, riscuotere tasse e amministrare la giustizia. Max Weber lo definì attraverso il monopolio dell’uso legittimo della forza sul proprio territorio.',
        'Esistono diverse forme di governo. In una democrazia il potere viene dai cittadini, che eleggono i loro rappresentanti in elezioni libere e periodiche; in un’autocrazia il potere si concentra in una persona o in un gruppo senza controlli reali. Una monarchia può essere assoluta o parlamentare, e una repubblica ha un capo di Stato eletto.',
        'Montesquieu propose di separare i poteri perché si controllino a vicenda: il legislativo fa le leggi, l’esecutivo le applica e governa, e il giudiziario giudica se vengono rispettate. La costituzione è la legge suprema che organizza lo Stato e riconosce i diritti.',
      ],
      ejemplo: {
        enunciado: 'Un tribunale annulla una legge perché contraddice la costituzione. Quale principio è all’opera?',
        pasos: [{ texto: 'Il potere giudiziario controlla ciò che ha fatto il legislativo.' }, { texto: 'È la separazione dei poteri, con la costituzione come legge suprema.' }],
      },
      preguntas: [
        { p: 'Quali elementi ha uno Stato?', o: ['Territorio, popolazione e un governo sovrano', 'Solo una bandiera', 'Solo un esercito', 'Solo una capitale'], c: 0 },
        { p: 'Come definì Weber lo Stato?', o: ['Con il monopolio dell’uso legittimo della forza', 'Con la sua ricchezza', 'Con la sua lingua', 'Con la sua religione'], c: 0 },
        { p: 'In una democrazia, da dove viene il potere?', o: ['Dai cittadini', 'Da una sola famiglia', 'Dall’esercito', 'Dalle banche'], c: 0 },
        { p: 'Chi propose la separazione dei poteri?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'Che cosa fa il potere legislativo?', o: ['Fa le leggi', 'Giudica i reati', 'Comanda l’esercito in esclusiva', 'Riscuote le multe stradali'], c: 0 },
        { p: 'Che cosa fa il potere giudiziario?', o: ['Giudica se le leggi vengono rispettate', 'Fa le leggi', 'Governa giorno per giorno', 'Organizza sempre le elezioni'], c: 0 },
        { p: 'Che cos’è la costituzione?', o: ['La legge suprema che organizza lo Stato', 'Un regolamento scolastico', 'Un contratto di lavoro', 'L’inno nazionale'], c: 0 },
        { p: 'Che cosa distingue una repubblica?', o: ['Il suo capo di Stato è eletto', 'Ha sempre un re', 'Non ha leggi', 'Non ha governo'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Diritti umani e cittadinanza',
      teoria: [
        'I diritti umani sono quelli che ogni persona ha per il solo fatto di essere tale, senza distinzione di origine, sesso, religione od opinione. Sono universali, inalienabili (non si possono togliere né vendere) e indivisibili. La Dichiarazione universale dei diritti umani fu approvata dall’ONU nel 1948.',
        'Di solito si raggruppano in civili e politici (vita, libertà di espressione, voto, giusto processo) ed economici, sociali e culturali (istruzione, salute, lavoro, casa). Più di recente si parla anche di diritti collettivi, come quello a un ambiente sano.',
        'La cittadinanza è l’appartenenza a una comunità politica con diritti e doveri: votare, pagare le tasse, rispettare le leggi, partecipare. I diritti sono tutelati da tribunali, difensori civici e organismi internazionali, e si ampliano grazie alla partecipazione della società.',
      ],
      ejemplo: {
        enunciado: 'Una persona viene arrestata e condannata senza processo né avvocato. Quale diritto viene violato?',
        pasos: [{ texto: 'Ogni persona accusata ha il diritto di difendersi davanti a un tribunale indipendente.' }, { texto: 'Viene violato il diritto a un giusto processo, un diritto civile riconosciuto dalla Dichiarazione universale.' }],
      },
      preguntas: [
        { p: 'Chi ha i diritti umani?', o: ['Ogni persona, per il solo fatto di essere tale', 'Solo i cittadini di un Paese', 'Solo gli adulti', 'Solo chi paga le tasse'], c: 0 },
        { p: 'Quando fu approvata la Dichiarazione universale dei diritti umani?', o: ['Nel 1948', 'Nel 1789', 'Nel 1918', 'Nel 2000'], c: 0 },
        { p: 'Che cosa significa che i diritti sono inalienabili?', o: ['Che non si possono togliere né vendere', 'Che sono solo per gli stranieri', 'Che cambiano ogni anno', 'Che si comprano'], c: 0 },
        { p: 'Quale di questi è un diritto civile e politico?', o: ['La libertà di espressione', 'La casa', 'La salute', 'Le ferie retribuite'], c: 0 },
        { p: 'Quale di questi è un diritto economico, sociale o culturale?', o: ['L’istruzione', 'Il voto', 'Il giusto processo', 'La libertà di riunione'], c: 0 },
        { p: 'Che cos’è la cittadinanza?', o: ['Appartenere a una comunità politica con diritti e doveri', 'Vivere in una città', 'Avere il passaporto per viaggiare', 'Pagare i mezzi pubblici'], c: 0 },
        { p: 'Qual è un dovere dei cittadini?', o: ['Rispettare le leggi', 'Avere un’auto', 'Viaggiare all’estero', 'Usare i social network'], c: 0 },
        { p: 'Chi tutela i diritti quando vengono violati?', o: ['Tribunali, difensori civici e organismi internazionali', 'Nessuno', 'Solo i media', 'Le aziende'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Relazioni internazionali',
      teoria: [
        'Le relazioni internazionali studiano come interagiscono gli Stati e gli altri attori: organizzazioni internazionali, imprese e organizzazioni della società civile. La Pace di Vestfalia del 1648 è considerata di solito l’origine del sistema di Stati sovrani che si riconoscono come uguali.',
        'La diplomazia risolve le divergenze negoziando, attraverso ambasciate e trattati. Dopo la Seconda guerra mondiale, nel 1945, fu fondata l’Organizzazione delle Nazioni Unite (ONU) per mantenere la pace e promuovere la cooperazione; il suo Consiglio di sicurezza ha cinque membri permanenti con diritto di veto.',
        'Esistono anche organismi regionali e tematici: l’Unione europea, l’Unione africana, l’Organizzazione mondiale del commercio o l’Organizzazione mondiale della sanità. Le grandi sfide (il clima, le pandemie, le migrazioni) non si fermano a un confine e richiedono cooperazione, come l’Accordo di Parigi sul clima.',
      ],
      ejemplo: {
        enunciado: 'Due Paesi sono in disputa per un confine e accettano che decida un tribunale internazionale. Quale via scelgono?',
        pasos: [{ texto: 'Rinunciano alla forza e cercano una soluzione secondo il diritto internazionale.' }, { texto: 'È una via pacifica, come quella offerta dalla Corte internazionale di giustizia dell’ONU.' }],
      },
      preguntas: [
        { p: 'Quale trattato è considerato l’origine del sistema di Stati sovrani?', o: ['La Pace di Vestfalia', 'L’Accordo di Parigi', 'La Magna Carta', 'Il Trattato di Maastricht'], c: 0 },
        { p: 'Quando fu fondata l’ONU?', o: ['Nel 1945', 'Nel 1918', 'Nel 1648', 'Nel 1989'], c: 0 },
        { p: 'Perché fu fondata l’ONU?', o: ['Per mantenere la pace e promuovere la cooperazione', 'Per governare tutti i Paesi', 'Per organizzare i Giochi olimpici', 'Per emettere una moneta mondiale'], c: 0 },
        { p: 'Quanti membri permanenti ha il Consiglio di sicurezza?', o: ['Cinque', 'Dieci', 'Uno', 'Tutti i Paesi'], c: 0 },
        { p: 'Che cos’è la diplomazia?', o: ['Risolvere le divergenze negoziando', 'Dichiarare guerra', 'Chiudere le frontiere', 'Alzare i dazi'], c: 0 },
        { p: 'Quale organismo si occupa del commercio mondiale?', o: ['L’Organizzazione mondiale del commercio', 'L’Organizzazione mondiale della sanità', 'L’UNESCO', 'La FIFA'], c: 0 },
        { p: 'Perché le sfide globali richiedono cooperazione?', o: ['Perché non si fermano a un solo confine', 'Perché lo chiede la moda', 'Perché sono piccole', 'Non la richiedono'], c: 0 },
        { p: 'Di che cosa tratta l’Accordo di Parigi?', o: ['Del cambiamento climatico', 'Del commercio del vino', 'Della Rivoluzione francese', 'Del calcio'], c: 0 },
      ],
      fechas: [
        { t: 'Pace di Vestfalia', a: 1648 },
        { t: 'Costituzione degli Stati Uniti', a: 1787 },
        { t: 'Dichiarazione dei diritti dell’uomo e del cittadino', a: 1789 },
        { t: 'Fondazione dell’ONU', a: 1945 },
        { t: 'Dichiarazione universale dei diritti umani', a: 1948 },
        { t: 'Trattato di Maastricht (Unione europea)', a: 1992 },
        { t: 'Nascita dell’Organizzazione mondiale del commercio', a: 1995 },
        { t: 'Accordo di Parigi sul clima', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Come ci organizziamo in società, che cos’è la cultura e come cambiano la popolazione, le migrazioni e le città.',
      errores: [
        'Credere che la cultura si erediti con i geni: si impara.',
        'Giudicare «strane» le usanze altrui senza capirne il contesto.',
        'Confondere il saldo naturale (nascite meno decessi) con la crescita totale, che somma le migrazioni.',
      ],
      consejo: 'Pensa a tre ruoli che hai oggi e a che cosa ci si aspetta da te in ciascuno.',
    },
    economia: {
      intro: 'Come decidiamo con risorse scarse, come si formano i prezzi e che cosa misurano il PIL, l’inflazione e il commercio tra Paesi.',
      errores: [
        'Dimenticare il costo opportunità: scegliere qualcosa significa sempre rinunciare a qualcos’altro.',
        'Confondere l’aumento di UN prezzo con l’inflazione, che è l’aumento generale.',
        'Prendere il PIL pro capite come misura del benessere di tutti: non dice come si distribuisce.',
      ],
      consejo: 'Per trovare l’equilibrio, uguaglia domanda e offerta e ricava P.',
    },
    politica: {
      intro: 'Che cos’è lo Stato, come si divide il potere, quali diritti abbiamo e come si relazionano i Paesi.',
      errores: [
        'Confondere lo Stato con il governo: il governo cambia, lo Stato resta.',
        'Pensare che i diritti umani siano solo per i cittadini di un Paese: sono di ogni persona.',
        'Credere che l’ONU sia un governo mondiale: coordina Stati sovrani.',
      ],
      consejo: 'Cerca la costituzione del tuo Paese e individua come divide i tre poteri.',
    },
  },
}
