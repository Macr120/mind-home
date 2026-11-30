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
    },
    "sistemaSolar": {
      "nombre": "Zonnestelsel",
      "resumen": "De acht planeten draaien met hun echte omlooptijden rond de zon. Kies er een om te zien hoe ver weg hij is, hoe lang zijn jaar duurt en hoeveel je daar zou wegen.",
      "puntos": [
        "De zwaartekracht van de zon houdt ze in hun baan: zonder zouden ze rechtdoor wegschieten.",
        "Hoe verder weg, hoe trager: Mercurius doet er 88 dagen over en Neptunus 165 jaar.",
        "Derde wet van Kepler: het jaar in het kwadraat gedeeld door de afstand tot de derde macht is voor allemaal gelijk (in jaren en AE bijna 1)."
      ],
      "prueba": [
        "Zet de dagen per seconde hoger en tel hoeveel rondjes Mercurius maakt terwijl de aarde er één maakt.",
        "Vergelijk de zwaartekracht van Jupiter met die van de aarde: hoeveel zou je daar wegen?"
      ],
      "vida": "De kalender (een jaar = één rondje om de zon), de planeten die je bij schemering ziet, de NASA-missies naar Mars."
    },
    "estaciones": {
      "nombre": "De seizoenen",
      "resumen": "De aarde draait rond de zon met een scheve as. Die scheefstand, en niet de afstand tot de zon, zorgt voor zomer en winter.",
      "puntos": [
        "De as wijst altijd naar dezelfde plek aan de hemel: halverwege het jaar kijkt het noorden naar de zon, aan het eind van het jaar het zuiden.",
        "Staat de zon hoger, dan vallen de stralen steiler in en duurt de dag langer: het is zomer.",
        "Daarom is het winter in het zuiden als het zomer is in het noorden, en verandert er bij de evenaar bijna niets."
      ],
      "prueba": [
        "Zet de scheefstand op 0°: zijn er dan nog seizoenen?",
        "Zoek je breedtegraad en vergelijk de uren daglicht op 21 juni (dag 172) en 21 december (dag 355)."
      ],
      "vida": "Lange zomerdagen, de middernachtzon in Noorwegen, Kerstmis in de zomer in Argentinië."
    },
    "fasesLuna": {
      "nombre": "Schijngestalten van de maan",
      "resumen": "De helft van de maan wordt altijd door de zon verlicht; afhankelijk van waar hij in zijn baan staat, zien we vanaf de aarde meer of minder van die helft.",
      "puntos": [
        "De maan geeft zelf geen licht: hij weerkaatst het zonlicht.",
        "Bij nieuwe maan staat hij tussen de aarde en de zon (we zien zijn donkere kant); bij volle maan aan de andere kant.",
        "Een hele cyclus duurt ongeveer 29,5 dagen: daar komt het idee van een „maand” vandaan."
      ],
      "prueba": [
        "Zoek de dag waarop de rechterhelft verlicht is (eerste kwartier).",
        "Zoek uit hoeveel dagen er tussen twee volle manen zitten."
      ],
      "vida": "Eb en vloed, maankalenders (ramadan, Chinees nieuwjaar), Pasen, verduisteringen."
    },
    "placas": {
      "nombre": "Platentektoniek",
      "resumen": "De aardkorst is in platen gebroken die op de mantel drijven en een paar centimeter per jaar bewegen. Waar ze elkaar raken, ontstaan bergen, vulkanen en aardbevingen.",
      "puntos": [
        "Divergent: de platen gaan uit elkaar en magma stijgt op en vormt nieuwe bodem.",
        "Convergent: ze botsen; de zwaarste duikt onder de andere en er rijzen bergen en vulkanen op.",
        "Transform: ze schuiven langs elkaar; spanning bouwt zich op en komt in één klap vrij bij een aardbeving."
      ],
      "prueba": [
        "Hoeveel miljoen jaar duurt het om bij 5 cm per jaar een oceaan van 3.000 km te openen?",
        "Vergelijk de snelheid van de platen met die van je nagels."
      ],
      "vida": "Aardbevingen in Mexico en Japan, de Himalaya, de vulkanen van de Ring van Vuur, het in tweeën gedeelde IJsland."
    },
    "refraccion": {
      "nombre": "Licht dat breekt",
      "resumen": "Een lichtstraal gaat van lucht naar een doorzichtig materiaal en verandert van richting. Kies water, glas of diamant en de hoek waaronder hij binnenkomt.",
      "puntos": [
        "Licht gaat langzamer in water of glas; door schuin af te remmen buigt de straal naar de loodlijn (de normaal).",
        "Wet van Snellius: n₁·sin(inval) = n₂·sin(binnen). Hoe groter n, hoe meer hij buigt.",
        "Bij het uittreden gebeurt het omgekeerde; voorbij de grenshoek komt het licht er niet meer uit en kaatst het helemaal terug: totale reflectie."
      ],
      "prueba": [
        "Laat hem binnenkomen onder 0°: buigt de straal?",
        "Vergelijk de grenshoek van water en van diamant: waarom fonkelt een diamant zo?"
      ],
      "vida": "De lepel die geknakt lijkt in het glas, brillen, de glasvezel van het internet, de regenboog."
    },
    "circuito": {
      "nombre": "Stroomkring",
      "resumen": "Een batterij en twee gelijke lampjes, achter elkaar (in serie) of elk via een eigen weg (parallel) geschakeld. Bekijk de stroom en hoe fel ze branden.",
      "puntos": [
        "De batterij duwt de elektronen; de weerstand van elk lampje remt ze af. Wet van Ohm: stroom = spanning ÷ weerstand.",
        "In serie gaat de stroom door beide lampjes: de weerstanden tellen op en de lampjes branden zwakker.",
        "Parallel krijgt elk lampje de volle spanning: ze branden feller, maar de batterij levert twee keer zoveel stroom en is sneller leeg."
      ],
      "prueba": [
        "Schakel van serie naar parallel: hoeveel keer meer vermogen krijgt elk lampje?",
        "Verdubbel de spanning: wat gebeurt er met de stroom en het vermogen?"
      ],
      "vida": "Huizen zijn parallel bedraad (één lamp uitdoen doet de andere niet uit); oude kerstverlichting zat in serie."
    },
    "ph": {
      "nombre": "Zuren en basen (pH)",
      "resumen": "De pH zegt hoe zuur of basisch een vloeistof is, van 0 tot 14. Universeel indicatorpapier verandert van kleur en elke stap is tien keer zo sterk als de volgende.",
      "puntos": [
        "Zuren geven H₃O⁺-ionen af aan het water; basen OH⁻-ionen die ze wegnemen.",
        "7 is neutraal (zuiver water). Daaronder zuur, daarboven basisch.",
        "De schaal is logaritmisch: pH 3 heeft tien keer meer H₃O⁺ dan pH 4 en honderd keer meer dan pH 5."
      ],
      "prueba": [
        "Hoeveel keer zuurder is citroen (pH 2) dan koffie (pH 5)?",
        "Zoek uit welke kleur de indicator krijgt met zeep."
      ],
      "vida": "Maagzuur, citroensap, zuiveringszout tegen maagzuur, bleekwater, de pH van het zwembad."
    },
    "estados": {
      "nombre": "Toestanden van water",
      "resumen": "Verwarm of koel water en kijk wat de moleculen doen: in ijs trillen ze op hun plek, in vloeistof glijden ze langs elkaar en in stoom vliegen ze weg.",
      "puntos": [
        "Hogere temperatuur betekent meer beweging: de moleculen wiebelen harder en gaan uit elkaar.",
        "Op zeeniveau smelt ijs bij 0 °C en kookt water bij 100 °C.",
        "Tijdens de faseovergang stijgt de temperatuur niet: de warmte gaat op aan het losmaken van de moleculen."
      ],
      "prueba": [
        "Zoek de precieze temperatuur waarbij ijs vloeibaar wordt.",
        "Vergelijk de snelheid van de moleculen bij −50 °C en bij 150 °C."
      ],
      "vida": "IJsblokjes in je drankje, de snelkookpan, stoom onder de douche; hoog in de bergen kookt water onder 100 °C omdat de druk lager is."
    },
    "mendel": {
      "nombre": "Erfelijkheid (Mendel)",
      "resumen": "Kruis twee erwtenplanten en kijk met het kruisingsschema van Punnett welke kleur de bloemen van hun nakomelingen krijgen.",
      "puntos": [
        "Elke plant heeft twee kopieën van het kleurgen en geeft er willekeurig één door aan elke nakomeling.",
        "De paarse kopie (A) is dominant: één is genoeg voor een paarse bloem. Alleen „aa” geeft witte bloemen.",
        "Daarom kunnen twee paarse Aa-planten witte nakomelingen krijgen: gemiddeld één op de vier."
      ],
      "prueba": [
        "Kruis Aa × Aa: welke verhouding paarse en witte bloemen komt eruit?",
        "Zoek een kruising waarbij geen enkele nakomeling wit kan zijn."
      ],
      "vida": "Oogkleur, bloedgroepen, erfelijke ziekten, het fokken van planten en dieren."
    },
    "seleccion": {
      "nombre": "Natuurlijke selectie",
      "resumen": "Lichte en donkere motten leven op stammen van één kleur. Vogels vangen vooral de opvallende; generatie na generatie verandert welke kleur de overhand heeft.",
      "puntos": [
        "Motten die opgaan in de stam overleven vaker en krijgen meer jongen met hun kleur.",
        "Niemand beslist de verandering: een klein voordeel, vele generaties herhaald, is genoeg.",
        "Als de omgeving verandert (roet maakt de stammen zwart of de lucht wordt schoner), verandert ook de winnende kleur."
      ],
      "prueba": [
        "Hoeveel generaties hebben de donkere motten bij beroete stammen nodig om boven 90 % te komen?",
        "Zet de jacht op 5 %: verandert de uitkomst of alleen het tempo?"
      ],
      "vida": "De berkenspanner in Engeland tijdens de industriële revolutie, bacteriën die resistent zijn tegen antibiotica, insecten die bestand zijn tegen bestrijdingsmiddelen."
    },
    "probabilidad": {
      "nombre": "Kansrekening met dobbelstenen",
      "resumen": "Gooi honderden keren met dobbelstenen en vergelijk hoe vaak elke som valt met wat de theorie zegt.",
      "puntos": [
        "Met één dobbelsteen valt elke kant één op de zes keer; met twee is 7 de vaakste som omdat die op meer manieren te gooien is.",
        "Met weinig worpen schommelen de uitkomsten; met veel komen ze steeds dichter bij de theorie (wet van de grote aantallen).",
        "Met meer dobbelstenen krijgen de staven de vorm van een klok."
      ],
      "prueba": [
        "Op hoeveel manieren kun je met twee dobbelstenen 7 gooien? En 12?",
        "Ga van 20 naar 2.000 worpen: wat gebeurt er met het verschil tussen de staven en de streepjes?"
      ],
      "vida": "Bordspellen, peilingen, verzekeringen, het weerbericht."
    },
    "fractal": {
      "nombre": "Fractals",
      "resumen": "Een boom die ontstaat door één regel te herhalen: elke tak splitst in twee kleinere takken. Elk stukje lijkt op de hele boom.",
      "puntos": [
        "Een fractal herhaalt zichzelf op steeds kleinere schaal.",
        "Elk niveau verdubbelt de takken: bij 9 niveaus zijn het er al 511.",
        "Is elke nieuwe tak half zo lang of langer, dan groeit de totale lengte eindeloos door met elk niveau, ook al wordt de boom nauwelijks hoger."
      ],
      "prueba": [
        "Verander de hoek en de lengte tot het op een echte boom lijkt.",
        "Bij 50 % lengte: hoeveel voegt elk nieuw niveau toe aan de totale lengte?"
      ],
      "vida": "Bomen, longen, rivieren van bovenaf, romanesco, bliksem, kustlijnen."
    },
    "eclipses": {
      "nombre": "Verduisteringen",
      "resumen": "De Zon, de Aarde en de Maan op een rij. Bij een zonsverduistering bedekt de Maan de Zon; bij een maansverduistering werpt de Aarde haar schaduw op de Maan.",
      "puntos": [
        "De baan van de Maan helt ongeveer 5°: meestal gaat ze boven of onder de schaduw langs.",
        "Er is alleen een verduistering als nieuwe maan (zon) of volle maan (maan) dicht bij een knoop valt, waar de baan het vlak van de Aarde kruist.",
        "De schaduw van de Maan is klein en raakt maar een strook van de Aarde; die van de Aarde bedekt de hele Maan en is vanaf de halve planeet te zien."
      ],
      "prueba": [
        "Schuif de Maan van de knoop af tot de zonsverduistering niet meer totaal is.",
        "Waarom duurt een maansverduistering veel langer dan een zonsverduistering?"
      ],
      "vida": "De totale zonsverduistering van 8 april 2024 in Noord-Amerika, de rode Maan bij een maansverduistering. Kijk nooit zonder speciaal filter naar de Zon."
    },
    "cicloAgua": {
      "nombre": "Waterkringloop",
      "resumen": "De Zon laat zeewater verdampen, de damp stijgt op, koelt af en vormt wolken; het regent op de berg en de rivier brengt het water terug naar zee.",
      "puntos": [
        "Warme lucht kan meer damp bevatten: ongeveer 7 % meer per graad.",
        "Opstijgende lucht koelt af; bij het dauwpunt condenseert de damp tot druppeltjes: er ontstaat een wolk.",
        "Bij meer vocht ligt het dauwpunt dichter bij de temperatuur en ontstaan de wolken lager."
      ],
      "prueba": [
        "Zet de luchtvochtigheid op 100 %: op welke hoogte ontstaan de wolken?",
        "Vergelijk bij dezelfde vochtigheid het water in de lucht bij 10 °C en bij 35 °C."
      ],
      "vida": "Dauw op het gras, een koud glas dat beslaat, ochtendmist, zomerse onweersbuien."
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
    "plana": "Vlak",
    "mercurio": "Mercurius",
    "venus": "Venus",
    "saturno": "Saturnus",
    "urano": "Uranus",
    "neptuno": "Neptunus",
    "primavera": "Lente",
    "verano": "Zomer",
    "otono": "Herfst",
    "invierno": "Winter",
    "nueva": "Nieuwe maan",
    "creciente": "Wassende sikkel",
    "cuartoCreciente": "Eerste kwartier",
    "gibosaCreciente": "Wassende maan",
    "llena": "Volle maan",
    "gibosaMenguante": "Afnemende maan",
    "cuartoMenguante": "Laatste kwartier",
    "menguante": "Afnemende sikkel",
    "divergente": "Divergent",
    "convergente": "Convergent",
    "transformante": "Transform",
    "formaDivergente": "Oceaanrug en nieuwe zeebodem",
    "formaConvergente": "Bergen, vulkanen en troggen",
    "formaTransformante": "Breuken en aardbevingen",
    "ejDivergente": "Mid-Atlantische Rug",
    "ejConvergente": "De Andes · de Himalaya",
    "ejTransformante": "San Andreasbreuk",
    "agua": "Water",
    "vidrio": "Glas",
    "diamante": "Diamant",
    "serie": "In serie",
    "paralelo": "Parallel",
    "acido": "Zuur",
    "neutro": "Neutraal",
    "basico": "Basisch",
    "phBateria": "Accuzuur",
    "phLimon": "Citroensap",
    "phVinagre": "Azijn",
    "phCafe": "Koffie",
    "phLeche": "Melk",
    "phAgua": "Zuiver water",
    "phBicarbonato": "Zuiveringszout in water",
    "phJabon": "Zeepsop",
    "phAmoniaco": "Ammonia",
    "phCloro": "Bleekwater",
    "solido": "Vast (ijs)",
    "liquido": "Vloeibaar",
    "gas": "Gas (stoom)",
    "troncoClaro": "Licht",
    "troncoHollin": "Beroet",
    "solar": "Zon",
    "lunar": "Maan",
    "total": "Totale verduistering",
    "parcial": "Gedeeltelijke verduistering",
    "ninguno": "Geen verduistering",
    "franja": "Een smalle strook van de Aarde",
    "mitadNoche": "De hele helft van de Aarde waar het nacht is",
    "AA": "AA",
    "Aa": "Aa",
    "aa": "aa"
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
