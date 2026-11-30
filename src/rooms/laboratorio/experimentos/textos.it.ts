import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Pendolo",
      "resumen": "Un peso appeso a un filo che va avanti e indietro. Il suo ritmo dipende dalla lunghezza del filo e dalla gravità, quasi per niente dal peso o da quanto lo sposti.",
      "puntos": [
        "Quando lo lasci, la gravità lo tira giù e scambia altezza con velocità: in basso va più veloce.",
        "Il periodo (andata e ritorno) è 2π·√(lunghezza ÷ gravità): un filo quattro volte più lungo impiega il doppio.",
        "Con angoli piccoli il periodo quasi non cambia: per questo i pendoli servivano a misurare il tempo."
      ],
      "prueba": [
        "Portalo sulla Luna: quanto più lento oscilla?",
        "Trova la lunghezza che dà un periodo di 2 secondi sulla Terra."
      ],
      "vida": "Orologi a pendolo, altalene, il metronomo, una gru con il suo carico."
    },
    "tiro": {
      "nombre": "Moto parabolico",
      "resumen": "Una palla lanciata con un angolo disegna una parabola: avanza a velocità costante mentre la gravità la frena in salita e la accelera in discesa.",
      "puntos": [
        "La velocità si divide in due: quella orizzontale non cambia e su quella verticale agisce la gravità.",
        "Sale finché la sua velocità verticale arriva a zero e poi scende veloce quanto è salita.",
        "Senza aria, la gittata massima si ha a 45°; angoli che sommano 90° (30° e 60°) arrivano nello stesso punto."
      ],
      "prueba": [
        "Confronta 30° con 60°: stessa gittata, altezza diversa.",
        "Lanciala su Giove e sulla Luna con la stessa forza."
      ],
      "vida": "Un calcio di punizione, il getto di una canna, un salto in lungo, i fuochi d'artificio."
    },
    "resorte": {
      "nombre": "Molla e massa",
      "resumen": "Un peso appeso a una molla sale e scende. La legge di Hooke dice che la molla spinge di più quanto più la allunghi.",
      "puntos": [
        "Forza = k × allungamento: k misura quanto è dura la molla.",
        "Con il peso resta allungata di mg ÷ k; se la tiri di più e la lasci, oscilla intorno a quel punto.",
        "Il periodo è 2π·√(massa ÷ k): non dipende da quanto la tiri né dalla gravità."
      ],
      "prueba": [
        "Quadruplica la massa: il periodo raddoppia?",
        "Trova una molla che impieghi esattamente 1 secondo."
      ],
      "vida": "Le sospensioni di un'auto, un materasso, una bilancia a molla, il tappeto elastico."
    },
    "atomo": {
      "nombre": "L'atomo",
      "resumen": "Un nucleo di protoni e neutroni con elettroni intorno, disposti a gusci. Dall'idrogeno al calcio, il numero di protoni dice di quale elemento si tratta.",
      "puntos": [
        "Il numero atomico (Z) è il numero di protoni; un atomo neutro ha lo stesso numero di elettroni.",
        "Gli elettroni riempiono gusci: 2 nel primo e 8 nei successivi (per questi primi elementi).",
        "Quelli dell'ultimo guscio decidono come reagisce: con il guscio pieno (gas nobili) quasi non reagisce."
      ],
      "prueba": [
        "Passa dal neon al sodio: cosa succede all'ultimo guscio?",
        "Trova gli elementi con un solo elettrone nell'ultimo guscio."
      ],
      "vida": "Il carbonio della vita, l'ossigeno che respiri, il sodio e il cloro del sale, il calcio delle tue ossa."
    },
    "moleculas": {
      "nombre": "Molecole in 3D",
      "resumen": "Atomi uniti da legami formano molecole con una forma precisa. Quella forma spiega molte delle loro proprietà.",
      "puntos": [
        "Ogni legame è una coppia di elettroni condivisa; un legame doppio ne condivide due.",
        "Le coppie di elettroni si respingono e si allontanano il più possibile: da qui nascono gli angoli.",
        "L'acqua è piegata perché l'ossigeno ha due coppie libere che spingono gli idrogeni."
      ],
      "prueba": [
        "Confronta l'acqua con la CO₂: entrambe hanno tre atomi, perché una è dritta?",
        "Ruota il metano e trova la sua forma di piramide a quattro facce."
      ],
      "vida": "L'acqua, il gas delle bibite (CO₂), il gas naturale (metano), i detergenti all'ammoniaca, l'etilene che fa maturare la frutta."
    },
    "gases": {
      "nombre": "Gas in una scatola",
      "resumen": "Un gas è fatto di particelle che si urtano senza sosta. La pressione è la forza di quegli urti contro le pareti.",
      "puntos": [
        "Più calore = particelle più veloci = urti più forti e più pressione.",
        "Meno spazio = più urti al secondo contro ogni parete: la pressione sale.",
        "La legge dei gas ideali lo riassume: P·V = n·R·T."
      ],
      "prueba": [
        "Raddoppia la temperatura: anche la pressione raddoppia?",
        "Dimezza il volume e guarda cosa succede alla pressione."
      ],
      "vida": "Una gomma gonfiata, una pentola a pressione, un palloncino al sole, una bomboletta spray che si raffredda usandola."
    },
    "celula": {
      "nombre": "La cellula",
      "resumen": "L'unità della vita, vista da dentro. Tocca ogni parte per vedere cosa fa; passa dalla cellula animale a quella vegetale per confrontarle.",
      "puntos": [
        "Il nucleo custodisce il DNA: le istruzioni per costruire tutto ciò che serve alla cellula.",
        "Ribosomi, reticolo e apparato di Golgi sono una fabbrica: producono le proteine, le piegano, le impacchettano e le spediscono.",
        "I mitocondri ricavano energia dal cibo; le piante hanno anche i cloroplasti per catturare la luce del sole."
      ],
      "prueba": [
        "Trova le tre cose che ha solo la cellula vegetale.",
        "Segui il percorso di una proteina: dal nucleo alla membrana."
      ],
      "vida": "Il tuo corpo ha circa 30.000 miliardi di cellule; una foglia di spinacio, milioni di cloroplasti."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "La doppia elica che custodisce l'informazione genetica: due filamenti avvolti uniti da coppie di basi.",
      "puntos": [
        "Ci sono quattro basi: A, T, G e C. La A si unisce sempre alla T e la G alla C.",
        "A–T si unisce con 2 legami a idrogeno e G–C con 3: più G e C rendono il DNA più resistente al calore.",
        "Ogni filamento è lo stampo dell'altro: così il DNA si copia quando una cellula si divide."
      ],
      "prueba": [
        "Porta G e C al 100 % e conta i legami a idrogeno.",
        "Leggi il filamento e scrivi tu il complementare prima di guardarlo."
      ],
      "vida": "Test di paternità, vaccini a RNA, la scientifica, il pane e la birra (lieviti)."
    },
    "poblacion": {
      "nombre": "Preda e predatore",
      "resumen": "Conigli e volpi in un prato. Le loro popolazioni salgono e scendono a cicli: quando ci sono molti conigli le volpi prosperano, e poi il cibo scarseggia.",
      "puntos": [
        "I conigli si riproducono da soli; le volpi crescono solo se cacciano conigli.",
        "Molti conigli → più volpi → meno conigli → le volpi soffrono la fame e calano → i conigli si riprendono.",
        "Il ciclo delle volpi è un po' in ritardo rispetto a quello dei conigli (modello di Lotka-Volterra)."
      ],
      "prueba": [
        "Parti proprio dall'equilibrio: ci sono cicli?",
        "Aumenta la natalità: chi ci guadagna di più, conigli o volpi?"
      ],
      "vida": "Linci e lepri in Canada, parassiti e loro predatori nei campi, i pesci di un lago."
    },
    "superficies": {
      "nombre": "Funzioni in 3D",
      "resumen": "Una funzione di due variabili, z = f(x, y), è un paesaggio: a ogni punto del suolo corrisponde un'altezza.",
      "puntos": [
        "Il paraboloide è una ciotola con un minimo; la sella sale in un verso e scende nell'altro.",
        "Cambiare «a» allunga il paesaggio verso l'alto; cambiare «b» lo stringe o lo allarga di lato.",
        "I colori indicano l'altezza: così si leggono le carte del rilievo e della temperatura."
      ],
      "prueba": [
        "Trova la funzione con un punto che è minimo in un verso e massimo nell'altro.",
        "Aumenta «b» nell'onda e conta le cime."
      ],
      "vida": "Carte topografiche, antenne paraboliche, il tetto di alcuni stadi (paraboloide iperbolico), la curva a campana."
    },
    "solidos": {
      "nombre": "Solidi e volume",
      "resumen": "Cubo, cilindro, cono, sfera e piramide: quanto contengono (volume) e quanta pelle hanno (area).",
      "puntos": [
        "Il volume di un prisma o di un cilindro è base per altezza.",
        "Un cono o una piramide entrano esattamente tre volte nel cilindro o nel prisma con la stessa base e altezza.",
        "Raddoppiando le misure, l'area cresce ×4 e il volume ×8."
      ],
      "prueba": [
        "Con lo stesso raggio e altezza, confronta il cilindro con il cono.",
        "Raddoppia il lato del cubo e guarda quanto cresce il volume."
      ],
      "vida": "Una lattina, un cono gelato, un pallone, le piramidi, quanti litri contiene un serbatoio."
    },
    "trigonometria": {
      "nombre": "Circonferenza goniometrica",
      "resumen": "Un punto che gira su un cerchio di raggio 1: la sua altezza è il seno e la sua larghezza il coseno. Girando, disegna un'onda.",
      "puntos": [
        "L'angolo si misura da destra, in senso antiorario; 360° = 2π radianti.",
        "Seno = altezza del punto, coseno = distanza di lato; sempre sen² + cos² = 1.",
        "Se srotoli l'altezza mentre gira, ottieni l'onda sinusoidale: la forma del suono e della luce."
      ],
      "prueba": [
        "Trova gli angoli in cui il seno vale 0,5.",
        "In quali quadranti il coseno è negativo?"
      ],
      "vida": "Le onde sonore, la corrente alternata, le maree, la posizione di una cabina della ruota panoramica."
    },
    "sistemaSolar": {
      "nombre": "Sistema solare",
      "resumen": "Gli otto pianeti girano intorno al Sole con i loro tempi reali. Scegline uno per vedere quanto è lontano, quanto dura il suo anno e quanto peseresti lì.",
      "puntos": [
        "La gravità del Sole li tiene in orbita: senza, partirebbero in linea retta.",
        "Più è lontano, più è lento: Mercurio fa il giro in 88 giorni e Nettuno impiega 165 anni.",
        "Terza legge di Keplero: l'anno al quadrato diviso la distanza al cubo dà lo stesso valore per tutti (in anni e UA, quasi 1)."
      ],
      "prueba": [
        "Aumenta i giorni al secondo e conta quanti giri fa Mercurio mentre la Terra ne fa uno.",
        "Confronta la gravità di Giove con quella della Terra: quanto peseresti lì?"
      ],
      "vida": "Il calendario (un anno = un giro intorno al Sole), i pianeti che vedi al tramonto, le missioni della NASA su Marte."
    },
    "estaciones": {
      "nombre": "Le stagioni",
      "resumen": "La Terra gira intorno al Sole con l'asse inclinato. È questa inclinazione, e non la distanza dal Sole, a creare l'estate e l'inverno.",
      "puntos": [
        "L'asse punta sempre allo stesso punto del cielo: a metà anno il nord guarda il Sole, a fine anno il sud.",
        "Con il Sole più alto, i raggi arrivano più diretti e il giorno dura di più: è estate.",
        "Per questo quando al nord è estate al sud è inverno, e all'equatore quasi non cambia."
      ],
      "prueba": [
        "Metti l'inclinazione a 0°: esistono ancora le stagioni?",
        "Cerca la tua latitudine e confronta le ore di luce del 21 giugno (giorno 172) e del 21 dicembre (giorno 355)."
      ],
      "vida": "Le lunghe giornate d'estate, il sole di mezzanotte in Norvegia, il Natale d'estate in Argentina."
    },
    "fasesLuna": {
      "nombre": "Fasi della Luna",
      "resumen": "Metà della Luna è sempre illuminata dal Sole; a seconda di dove si trova nella sua orbita, dalla Terra vediamo più o meno di quella metà.",
      "puntos": [
        "La Luna non ha luce propria: riflette quella del Sole.",
        "Con la luna nuova è tra la Terra e il Sole (ne vediamo il lato buio); con la luna piena, dall'altra parte.",
        "Un ciclo completo dura circa 29,5 giorni: da qui nasce l'idea di «mese»."
      ],
      "prueba": [
        "Trova il giorno in cui è illuminata la metà destra (primo quarto).",
        "Trova quanti giorni passano tra una luna piena e la successiva."
      ],
      "vida": "Le maree, i calendari lunari (Ramadan, Capodanno cinese), la Pasqua, le eclissi."
    },
    "placas": {
      "nombre": "Tettonica delle placche",
      "resumen": "La crosta terrestre è divisa in placche che galleggiano sul mantello e si muovono di pochi centimetri all'anno. Dove si toccano nascono montagne, vulcani e terremoti.",
      "puntos": [
        "Divergenti: le placche si allontanano e il magma sale a formare nuovo suolo.",
        "Convergenti: si scontrano; la più densa sprofonda sotto l'altra e si alzano montagne e vulcani.",
        "Trasformi: scorrono una accanto all'altra; la tensione si accumula e si libera di colpo in un terremoto."
      ],
      "prueba": [
        "Quanti milioni di anni servono per aprire un oceano di 3.000 km a 5 cm all'anno?",
        "Confronta la velocità delle placche con quella delle tue unghie."
      ],
      "vida": "I terremoti in Messico e Giappone, l'Himalaya, i vulcani dell'Anello di fuoco, l'Islanda divisa in due."
    }
  },
  "opciones": {
    "tierra": "Terra",
    "luna": "Luna",
    "marte": "Marte",
    "jupiter": "Giove",
    "animal": "Animale",
    "vegetal": "Vegetale",
    "paraboloide": "Paraboloide",
    "silla": "Sella",
    "onda": "Onda",
    "campana": "Campana",
    "cubo": "Cubo",
    "cilindro": "Cilindro",
    "cono": "Cono",
    "esfera": "Sfera",
    "piramide": "Piramide",
    "lineal": "Lineare",
    "angular": "Piegata",
    "tetraedrica": "Tetraedrica",
    "piramidal": "Piramide trigonale",
    "plana": "Planare",
    "mercurio": "Mercurio",
    "venus": "Venere",
    "saturno": "Saturno",
    "urano": "Urano",
    "neptuno": "Nettuno",
    "primavera": "Primavera",
    "verano": "Estate",
    "otono": "Autunno",
    "invierno": "Inverno",
    "nueva": "Luna nuova",
    "creciente": "Falce crescente",
    "cuartoCreciente": "Primo quarto",
    "gibosaCreciente": "Gibbosa crescente",
    "llena": "Luna piena",
    "gibosaMenguante": "Gibbosa calante",
    "cuartoMenguante": "Ultimo quarto",
    "menguante": "Falce calante",
    "divergente": "Divergente",
    "convergente": "Convergente",
    "transformante": "Trasforme",
    "formaDivergente": "Dorsale oceanica e nuovo fondale",
    "formaConvergente": "Montagne, vulcani e fosse",
    "formaTransformante": "Faglie e terremoti",
    "ejDivergente": "Dorsale medio-atlantica",
    "ejConvergente": "Le Ande · l'Himalaya",
    "ejTransformante": "Faglia di Sant'Andrea"
  },
  "elementos": [
    "Idrogeno",
    "Elio",
    "Litio",
    "Berillio",
    "Boro",
    "Carbonio",
    "Azoto",
    "Ossigeno",
    "Fluoro",
    "Neon",
    "Sodio",
    "Magnesio",
    "Alluminio",
    "Silicio",
    "Fosforo",
    "Zolfo",
    "Cloro",
    "Argon",
    "Potassio",
    "Calcio"
  ],
  "moleculas": {
    "agua": "Acqua",
    "co2": "Anidride carbonica",
    "metano": "Metano",
    "amoniaco": "Ammoniaca",
    "oxigeno": "Ossigeno",
    "etileno": "Etilene"
  },
  "organelos": {
    "membrana": [
      "Membrana cellulare",
      "La pelle della cellula: decide cosa entra e cosa esce."
    ],
    "pared": [
      "Parete cellulare",
      "Una scatola rigida di cellulosa fuori dalla membrana: dà forma e sostegno alla pianta."
    ],
    "citoplasma": [
      "Citoplasma",
      "Il liquido gelatinoso in cui galleggiano gli organelli e avvengono molte reazioni."
    ],
    "nucleo": [
      "Nucleo",
      "Custodisce il DNA e dirige la cellula: da qui partono gli ordini per fabbricare le proteine."
    ],
    "mitocondria": [
      "Mitocondrio",
      "La centrale energetica: brucia lo zucchero con l'ossigeno e produce ATP, la «pila» della cellula."
    ],
    "ribosomas": [
      "Ribosomi",
      "Leggono le istruzioni del DNA (copiate nell'RNA) e montano le proteine."
    ],
    "reticulo": [
      "Reticolo endoplasmatico",
      "Una rete di corridoi dove le proteine si ripiegano e si fabbricano i grassi."
    ],
    "golgi": [
      "Apparato di Golgi",
      "L'ufficio postale: impacchetta le proteine in vescicole e le spedisce a destinazione."
    ],
    "lisosoma": [
      "Lisosoma",
      "Il riciclo: sacchetti di enzimi che digeriscono ciò che è vecchio o che arriva da fuori."
    ],
    "vacuola": [
      "Vacuolo",
      "Un grande serbatoio d'acqua: mantiene turgida la pianta. Se si svuota, la pianta appassisce."
    ],
    "cloroplasto": [
      "Cloroplasto",
      "Cattura la luce del sole con la clorofilla e produce zucchero da acqua e CO₂: la fotosintesi."
    ]
  }
}
