import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Hefboom',
      resumen: 'Een stijve stang die draait om een steunpunt (het draaipunt). Hij ruilt kracht voor afstand: je duwt minder, maar verder.',
      puntos: [
        'Het gaat om de armen: de afstand van het draaipunt tot je hand en van het draaipunt tot de last.',
        'Kracht × krachtarm = last × lastarm. Is jouw arm twee keer zo lang, dan heb je de helft van de kracht nodig.',
        'Klasse 1: draaipunt in het midden (wip). Klasse 2: last in het midden (kruiwagen). Klasse 3: kracht in het midden (pincet): minder kracht, maar meer snelheid.',
        'Niets is gratis: wat je aan kracht bespaart, betaal je met afstand.',
      ],
      ejemplos: 'Wip, schaar, kruiwagen, notenkraker, flesopener, pincet, je onderarm.',
    },
    plano: {
      nombre: 'Hellend vlak',
      resumen: 'Een helling: iets een schuinte op duwen kost minder kracht dan het recht optillen, in ruil voor een langere weg.',
      puntos: [
        'Zonder wrijving is de kracht het gewicht maal de sinus van de hoek: hoe vlakker, hoe minder kracht.',
        'De helling is langer dan de hoogte: het mechanisch voordeel is lengte ÷ hoogte.',
        'De arbeid (kracht × afstand) is gelijk met of zonder helling: je verdeelt hem alleen over meer meters.',
      ],
      ejemplos: 'Rolstoelhellingen, haarspeldbochten in de bergen, de laadklep van een verhuiswagen.',
    },
    poleas: {
      nombre: 'Katrollen',
      resumen: 'Wielen met een touw. Een vaste katrol verandert alleen de richting van de kracht; losse katrollen verdelen hem over meerdere touwdelen.',
      puntos: [
        'Tel de touwdelen die de last dragen: de kracht wordt over hen verdeeld.',
        'Met 4 touwdelen til je 80 kg met de kracht van 20 kg.',
        'De prijs: om de last 1 m te heffen, trek je zoveel meter touw als er touwdelen zijn.',
      ],
      ejemplos: 'Bouwkranen, liften, de mast van een zeilboot, waslijnen en waterputten.',
    },
    ruedaEje: {
      nombre: 'Wiel en as',
      resumen: 'Een groot wiel vast aan een dunne as die samen draaien. Met weinig kracht aan het wiel krijg je veel kracht op de as.',
      puntos: [
        'Het is een hefboom die ronddraait: de straal van het wiel is de krachtarm en die van de as de lastarm.',
        'Mechanisch voordeel = straal wiel ÷ straal as.',
        'Andersom (de as drijft het wiel aan) win je snelheid: zo werken de wielen van een auto.',
      ],
      ejemplos: 'Stuurwiel, deurknop, schroevendraaier, lier van een put, molen.',
    },
    tornillo: {
      nombre: 'Schroef',
      resumen: 'Een hellend vlak om een cilinder gewikkeld. Elke slag schuift hij een klein stukje op: de spoed van de schroefdraad.',
      puntos: [
        'In één slag legt je hand een hele cirkel af (2π × arm) en de schroef maar één spoed.',
        'Mechanisch voordeel = 2π × arm ÷ spoed: met een arm van 20 cm en een spoed van 2 mm wordt de kracht ruim 600 keer groter.',
        'Echte wrijving eet daar een flink deel van op, en daarom draait een schroef niet vanzelf los.',
      ],
      ejemplos: 'Persen en bankschroeven, autokrikken, deksels van potten, kurkentrekkers, houtschroeven.',
    },
    cuna: {
      nombre: 'Wig',
      resumen: 'Twee hellende vlakken rug aan rug. Hij maakt van een klap omlaag krachten opzij die splijten of snijden.',
      puntos: [
        'Hoe scherper (kleinere hoek), hoe meer zijwaartse kracht bij dezelfde klap.',
        'In ruil moet hij dieper erin om evenveel te openen.',
        'Mechanisch voordeel ≈ lengte ÷ dikte van de wig.',
      ],
      ejemplos: 'Bijl, mes, beitel, spijker, deurwig, de boeg van een schip.',
    },
    engranajes: {
      nombre: 'Tandwielen',
      resumen: 'Getande wielen die elkaar tand voor tand duwen. Ze geven de draaiing door en veranderen snelheid, kracht en richting.',
      puntos: [
        'Twee tandwielen die ingrijpen, draaien tegengesteld.',
        'Overbrenging = tanden van het aangedreven wiel ÷ tanden van het drijvende: van 12 naar 36 tanden draait het 3 keer langzamer met 3 keer meer kracht (koppel).',
        'In twee trappen vermenigvuldigen de overbrengingen zich: 3 × 3 = 9 keer langzamer.',
        'Tandwielen op dezelfde as draaien samen: zo worden trappen gekoppeld.',
      ],
      ejemplos: 'Klokken, mixers, versnellingsbakken, boormachines, windmolens.',
    },
    banda: {
      nombre: 'Riemaandrijving',
      resumen: 'Twee riemschijven verbonden door een riem. Hij brengt de draaiing naar een verre as, in dezelfde richting.',
      puntos: [
        'De riem loopt op beide schijven even snel, dus de kleine draait vaker rond.',
        'Overbrenging = straal aangedreven schijf ÷ straal drijvende schijf.',
        'Loopt de last vast, dan slipt de riem in plaats van iets te breken.',
      ],
      ejemplos: 'Wasmachines, automotoren (dynamoriem), industriële ventilatoren, draaibanken.',
    },
    piston: {
      nombre: 'Drijfstang en zuiger',
      resumen: 'De drijfstang verbindt een draaiende krukas met een zuiger die op en neer gaat. Hij maakt van draaien heen-en-weer, of omgekeerd.',
      puntos: [
        'Per omwenteling legt de zuiger twee keer de krukstraal af: dat is de slag.',
        'In een motor duwt de ontploffing de zuiger en draait de drijfstang de krukas.',
        'Een zwaar vliegwiel bewaart vaart om de dode punten (boven en onder) te passeren.',
      ],
      ejemplos: 'Auto- en motormotoren, compressoren, naaimachines, de stoomlocomotief.',
    },
    leva: {
      nombre: 'Nok',
      resumen: 'Een gevormd onderdeel (hier een excentrische schijf) dat bij het draaien een volger op en neer duwt.',
      puntos: [
        'De vorm van de nok bepaalt de beweging: wanneer hij stijgt, hoeveel en hoe lang hij boven blijft.',
        'Met een excentrische schijf gaat de volger twee keer de excentriciteit op en neer.',
        'In een motor openen en sluiten nokken de kleppen op precies het goede moment.',
      ],
      ejemplos: 'Nokkenas van een motor, mechanisch speelgoed (automaten), speeldoosjes, naaimachines.',
    },
    bicicleta: {
      nombre: 'Fiets',
      resumen: 'Je benen draaien de pedalen; het grote kettingblad geeft de draaiing via de ketting door aan het kleine tandwiel van het achterwiel.',
      puntos: [
        'Kettingblad van 44 en tandwiel van 16: elke trapomwenteling geeft 44 ÷ 16 = 2,75 wielomwentelingen.',
        'Met 60 trapomwentelingen per minuut en wielen van 68 cm rijd je ongeveer 21 km/h.',
        'Versnellingen leggen grotere tandwielen op om te klimmen (meer kracht) of kleinere voor snelheid.',
        'Het frame van driehoeken is stijf en licht.',
      ],
      ejemplos: 'Probeer het in de bouwer: verander de tanden van het achtertandwiel en zie toerental en snelheid veranderen.',
    },
    moto: {
      nombre: 'Motorfiets',
      resumen: 'Een zuigermotor draait de krukas; een ketting brengt die draaiing naar het achterwiel.',
      puntos: [
        'De zuiger gaat op en neer; de drijfstang maakt daar de draaiing van de krukas van.',
        'De motor draait heel snel (hier 1500 tpm) met weinig kracht: de ketting van 15 naar 45 tanden vertraagt 3 keer.',
        'Een echte motor heeft ook een versnellingsbak en een koppeling tussen motor en ketting.',
        'De animatie is in slow motion: op echte snelheid zou je de zuiger niet zien.',
      ],
      ejemplos: 'Motoren, scooters, quads en grasmaaiers gebruiken hetzelfde idee.',
    },
  },
  piezas: {
    motor: ['Motor', 'Levert de draaiing: jij kiest de omwentelingen per minuut en de richting.'],
    manivela: ['Slinger of pedaal', 'Een arm die je met hand of voet draait. Hij zet de aandrijving ook in gang.'],
    engranaje: ['Tandwiel', 'Getand wiel. Grijpt in een ander op zijn laag als de randen elkaar raken, en draait tegengesteld.'],
    catarina: ['Kettingwiel', 'Getand wiel voor een ketting, zoals het kettingblad en het achtertandwiel van een fiets.'],
    polea: ['Riemschijf', 'Wiel met groef voor een riem.'],
    rueda: ['Wiel', 'Wiel met band. Kan een riem dragen of samen met een ander wiel op de grond staan.'],
    piston: ['Drijfstang en zuiger', 'Maakt van de draaiing van zijn as een op-en-neer.'],
    leva: ['Nok', 'Excentrische schijf die een volger op en neer duwt.'],
    helice: ['Propeller', 'Bladen die bij het draaien lucht duwen.'],
    barra: ['Stang', 'Vast onderdeel voor het frame of de constructie. Draait niet.'],
  },
  enlaces: {
    cadena: ['Ketting', 'Verbindt twee kettingwielen: ze draaien dezelfde kant op en de overbrenging is die van hun tanden.'],
    banda: ['Riem', 'Verbindt twee riemschijven of wielen: ze draaien dezelfde kant op en de overbrenging is die van hun stralen.'],
    suelo: ['Grond', 'Twee wielen op dezelfde grond rijden samen op, zoals bij een fiets.'],
  },
}
