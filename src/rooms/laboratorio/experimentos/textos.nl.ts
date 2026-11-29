import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Slinger",
      "resumen": "Een gewicht aan een touw dat heen en weer zwaait. Het ritme hangt af van de touwlengte en de zwaartekracht, nauwelijks van het gewicht of hoe ver je het loslaat.",
      "puntos": [
        "Als je hem loslaat, trekt de zwaartekracht hem omlaag en ruilt hoogte voor snelheid: onderaan gaat hij het snelst.",
        "De periode (heen en terug) is 2π·√(lengte ÷ zwaartekracht): een vier keer zo lang touw duurt twee keer zo lang.",
        "Bij kleine hoeken verandert de periode bijna niet: daarom werden slingers gebruikt om de tijd te meten."
      ],
      "prueba": [
        "Neem hem mee naar de maan: hoeveel trager slingert hij?",
        "Zoek de lengte die op aarde een periode van 2 seconden geeft."
      ],
      "vida": "Slingeruurwerken, schommels, de metronoom, een kraan met zijn last."
    },
    "tiro": {
      "nombre": "Schuine worp",
      "resumen": "Een schuin gegooide bal tekent een parabool: hij gaat met constante snelheid vooruit terwijl de zwaartekracht hem omhoog afremt en omlaag versnelt.",
      "puntos": [
        "De snelheid splitst zich in twee: de horizontale verandert niet en op de verticale werkt de zwaartekracht.",
        "Hij stijgt tot zijn verticale snelheid nul is en valt dan even snel als hij steeg.",
        "Zonder lucht is de worp het verst bij 45°; hoeken die samen 90° zijn (30° en 60°) komen op dezelfde plek."
      ],
      "prueba": [
        "Vergelijk 30° met 60°: zelfde afstand, andere hoogte.",
        "Gooi hem op Jupiter en op de maan met dezelfde kracht."
      ],
      "vida": "Een vrije trap, de straal van een tuinslang, verspringen, vuurwerk."
    },
    "resorte": {
      "nombre": "Veer en massa",
      "resumen": "Een gewicht aan een veer wipt op en neer. De wet van Hooke zegt dat de veer harder terugduwt naarmate je hem verder uitrekt.",
      "puntos": [
        "Kracht = k × uitrekking: k geeft aan hoe stijf de veer is.",
        "Met het gewicht blijft hij mg ÷ k uitgerekt; trek je verder en laat je los, dan trilt hij rond dat punt.",
        "De periode is 2π·√(massa ÷ k): die hangt niet af van hoe ver je trekt of van de zwaartekracht."
      ],
      "prueba": [
        "Maak de massa vier keer zo groot: verdubbelt de periode?",
        "Zoek een veer die precies 1 seconde duurt."
      ],
      "vida": "De vering van een auto, een matras, een veerunster, de trampoline."
    },
    "atomo": {
      "nombre": "Het atoom",
      "resumen": "Een kern van protonen en neutronen met elektronen eromheen, verdeeld in schillen. Van waterstof tot calcium zegt het aantal protonen welk element het is.",
      "puntos": [
        "Het atoomnummer (Z) is het aantal protonen; een neutraal atoom heeft evenveel elektronen.",
        "Elektronen vullen schillen: 2 in de eerste en 8 in de volgende (bij deze eerste elementen).",
        "De elektronen in de buitenste schil bepalen hoe het reageert: met een volle schil (edelgassen) reageert het nauwelijks."
      ],
      "prueba": [
        "Ga van neon naar natrium: wat gebeurt er met de buitenste schil?",
        "Zoek de elementen met maar één elektron in de buitenste schil."
      ],
      "vida": "De koolstof van het leven, de zuurstof die je inademt, het natrium en chloor in zout, het calcium in je botten."
    },
    "moleculas": {
      "nombre": "Moleculen in 3D",
      "resumen": "Atomen die door bindingen vastzitten vormen moleculen met een precieze vorm. Die vorm verklaart veel van hun eigenschappen.",
      "puntos": [
        "Elke binding is een gedeeld elektronenpaar; een dubbele binding deelt er twee.",
        "Elektronenparen stoten elkaar af en gaan zo ver mogelijk uit elkaar: daar komen de hoeken vandaan.",
        "Water is gebogen omdat zuurstof twee vrije paren heeft die de waterstofatomen wegduwen."
      ],
      "prueba": [
        "Vergelijk water met CO₂: beide hebben drie atomen, waarom is er één recht?",
        "Draai methaan en zoek zijn vorm van een vierzijdige piramide."
      ],
      "vida": "Water, het gas in frisdrank (CO₂), aardgas (methaan), schoonmaakmiddel met ammoniak, het etheen dat fruit laat rijpen."
    },
    "gases": {
      "nombre": "Gas in een doos",
      "resumen": "Een gas bestaat uit deeltjes die non-stop tegen elkaar botsen. Druk is de kracht van die botsingen tegen de wanden.",
      "puntos": [
        "Meer warmte = snellere deeltjes = hardere botsingen en meer druk.",
        "Minder ruimte = meer botsingen per seconde tegen elke wand: de druk stijgt.",
        "De ideale gaswet vat het samen: P·V = n·R·T."
      ],
      "prueba": [
        "Verdubbel de temperatuur: verdubbelt de druk ook?",
        "Halveer het volume en kijk wat er met de druk gebeurt."
      ],
      "vida": "Een opgepompte band, een snelkookpan, een ballon in de zon, een spuitbus die koud wordt als je hem gebruikt."
    },
    "celula": {
      "nombre": "De cel",
      "resumen": "De eenheid van het leven, van binnen. Tik op elk deel om te zien wat het doet; wissel tussen dierlijke en plantaardige cel om te vergelijken.",
      "puntos": [
        "De kern bewaart het DNA: de instructies om alles te maken wat de cel nodig heeft.",
        "Ribosomen, reticulum en golgiapparaat vormen een fabriek: ze maken eiwitten, vouwen, verpakken en verzenden ze.",
        "Mitochondriën halen energie uit voedsel; planten hebben ook bladgroenkorrels om zonlicht te vangen."
      ],
      "prueba": [
        "Zoek de drie dingen die alleen de plantencel heeft.",
        "Volg de weg van een eiwit: van de kern naar het membraan."
      ],
      "vida": "Je lichaam heeft zo'n 30 biljoen cellen; een spinazieblad miljoenen bladgroenkorrels."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "De dubbele helix die de erfelijke informatie bewaart: twee gedraaide strengen verbonden door baseparen.",
      "puntos": [
        "Er zijn vier basen: A, T, G en C. A koppelt altijd aan T en G aan C.",
        "A–T houdt met 2 waterstofbruggen, G–C met 3: meer G en C maken DNA beter bestand tegen hitte.",
        "Elke streng is de mal voor de andere: zo wordt DNA gekopieerd als een cel zich deelt."
      ],
      "prueba": [
        "Zet G en C op 100 % en tel de waterstofbruggen.",
        "Lees de streng en schrijf zelf de complementaire voordat je kijkt."
      ],
      "vida": "Vaderschapstests, RNA-vaccins, forensisch onderzoek, brood en bier (gisten)."
    },
    "poblacion": {
      "nombre": "Roofdier en prooi",
      "resumen": "Konijnen en vossen in een weiland. Hun aantallen stijgen en dalen in cycli: als er veel konijnen zijn, gaat het de vossen goed, en daarna wordt hun voedsel schaars.",
      "puntos": [
        "Konijnen planten zich vanzelf voort; vossen groeien alleen als ze konijnen vangen.",
        "Veel konijnen → meer vossen → minder konijnen → de vossen krijgen honger en nemen af → de konijnen herstellen.",
        "De cyclus van de vossen loopt iets achter op die van de konijnen (model van Lotka-Volterra)."
      ],
      "prueba": [
        "Begin precies in het evenwicht: zijn er cycli?",
        "Verhoog het geboortecijfer: wie wint meer, konijnen of vossen?"
      ],
      "vida": "Lynxen en hazen in Canada, plagen en hun natuurlijke vijanden op het land, de vissen in een meer."
    },
    "superficies": {
      "nombre": "Functies in 3D",
      "resumen": "Een functie van twee variabelen, z = f(x, y), is een landschap: elk punt op de grond krijgt een hoogte.",
      "puntos": [
        "De paraboloïde is een kom met een minimum; het zadel gaat de ene kant op omhoog en de andere kant op omlaag.",
        "Verander je „a”, dan rekt het landschap omhoog; verander je „b”, dan wordt het zijwaarts smaller of breder.",
        "De kleuren tonen de hoogte: zo lees je reliëf- en temperatuurkaarten."
      ],
      "prueba": [
        "Zoek de functie met een punt dat in de ene richting een minimum en in de andere een maximum is.",
        "Verhoog „b” bij de golf en tel de toppen."
      ],
      "vida": "Topografische kaarten, schotelantennes, het dak van sommige stadions (hyperbolische paraboloïde), de klokkromme."
    },
    "solidos": {
      "nombre": "Lichamen en volume",
      "resumen": "Kubus, cilinder, kegel, bol en piramide: hoeveel erin past (volume) en hoeveel huid ze hebben (oppervlakte).",
      "puntos": [
        "Het volume van een prisma of cilinder is grondvlak keer hoogte.",
        "Een kegel of piramide past precies drie keer in de cilinder of het prisma met hetzelfde grondvlak en dezelfde hoogte.",
        "Als je de maten verdubbelt, wordt de oppervlakte ×4 en het volume ×8."
      ],
      "prueba": [
        "Vergelijk bij dezelfde straal en hoogte de cilinder met de kegel.",
        "Verdubbel de zijde van de kubus en kijk hoeveel het volume groeit."
      ],
      "vida": "Een blikje frisdrank, een ijshoorntje, een bal, de piramides, hoeveel liter er in een watertank past."
    },
    "trigonometria": {
      "nombre": "Eenheidscirkel",
      "resumen": "Een punt dat rondgaat op een cirkel met straal 1: zijn hoogte is de sinus en zijn breedte de cosinus. Al draaiend tekent hij een golf.",
      "puntos": [
        "De hoek wordt vanaf rechts gemeten, tegen de klok in; 360° = 2π radialen.",
        "Sinus = hoogte van het punt, cosinus = afstand opzij; altijd geldt sin² + cos² = 1.",
        "Rol je de hoogte af terwijl hij draait, dan krijg je de sinusgolf: de vorm van geluid en licht."
      ],
      "prueba": [
        "Zoek de hoeken waarbij de sinus 0,5 is.",
        "In welke kwadranten is de cosinus negatief?"
      ],
      "vida": "Geluidsgolven, wisselstroom, de getijden, de plek van een gondel in het reuzenrad."
    }
  },
  "opciones": {
    "tierra": "Aarde",
    "luna": "Maan",
    "marte": "Mars",
    "jupiter": "Jupiter",
    "animal": "Dierlijk",
    "vegetal": "Plantaardig",
    "paraboloide": "Paraboloïde",
    "silla": "Zadel",
    "onda": "Golf",
    "campana": "Klok",
    "cubo": "Kubus",
    "cilindro": "Cilinder",
    "cono": "Kegel",
    "esfera": "Bol",
    "piramide": "Piramide",
    "lineal": "Lineair",
    "angular": "Gebogen",
    "tetraedrica": "Tetraëdrisch",
    "piramidal": "Trigonale piramide",
    "plana": "Vlak"
  },
  "elementos": [
    "Waterstof",
    "Helium",
    "Lithium",
    "Beryllium",
    "Boor",
    "Koolstof",
    "Stikstof",
    "Zuurstof",
    "Fluor",
    "Neon",
    "Natrium",
    "Magnesium",
    "Aluminium",
    "Silicium",
    "Fosfor",
    "Zwavel",
    "Chloor",
    "Argon",
    "Kalium",
    "Calcium"
  ],
  "moleculas": {
    "agua": "Water",
    "co2": "Koolstofdioxide",
    "metano": "Methaan",
    "amoniaco": "Ammoniak",
    "oxigeno": "Zuurstof",
    "etileno": "Etheen"
  },
  "organelos": {
    "membrana": [
      "Celmembraan",
      "De huid van de cel: bepaalt wat erin en eruit gaat."
    ],
    "pared": [
      "Celwand",
      "Een stevige doos van cellulose buiten het membraan: geeft de plant vorm en steun."
    ],
    "citoplasma": [
      "Cytoplasma",
      "De geleiachtige vloeistof waarin de organellen drijven en veel reacties plaatsvinden."
    ],
    "nucleo": [
      "Celkern",
      "Bewaart het DNA en stuurt de cel: van hieruit komen de opdrachten om eiwitten te maken."
    ],
    "mitocondria": [
      "Mitochondrion",
      "De energiecentrale: verbrandt suiker met zuurstof en maakt ATP, de „batterij” van de cel."
    ],
    "ribosomas": [
      "Ribosomen",
      "Lezen de instructies van het DNA (gekopieerd in RNA) en bouwen eiwitten."
    ],
    "reticulo": [
      "Endoplasmatisch reticulum",
      "Een netwerk van gangen waar eiwitten worden gevouwen en vetten worden gemaakt."
    ],
    "golgi": [
      "Golgiapparaat",
      "Het postkantoor: verpakt eiwitten in blaasjes en stuurt ze naar hun bestemming."
    ],
    "lisosoma": [
      "Lysosoom",
      "De recycling: zakjes met enzymen die oude delen of wat van buiten komt verteren."
    ],
    "vacuola": [
      "Vacuole",
      "Een grote watertank: houdt de plant stevig. Loopt hij leeg, dan verwelkt de plant."
    ],
    "cloroplasto": [
      "Bladgroenkorrel",
      "Vangt zonlicht met bladgroen en maakt suiker van water en CO₂: de fotosynthese."
    ]
  }
}
