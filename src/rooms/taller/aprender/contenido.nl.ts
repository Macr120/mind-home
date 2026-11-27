import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Elektriciteit in huis',
    obra: 'Meten, zagen en schilderen',
    mantenimiento: 'Water, hout en beton',
    energia: 'Energie en netwerken in huis',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Stroomkringen en elektrische veiligheid',
      teoria: [
        'Een stroomkring is een gesloten weg waarlangs stroom loopt: een bron (het net of een batterij), geleiders (draden), een verbruiker (een lamp, een motor) en een schakelaar die de weg opent of sluit.',
        'In serie zitten apparaten achter elkaar, en valt er één uit, dan gaan ze allemaal uit. Parallel heeft elk zijn eigen weg: zo zijn de stopcontacten in huis aangesloten.',
        'Voordat je aan een installatie werkt, zet je de groep in de meterkast uit en controleer je met een spanningzoeker dat er geen spanning op staat. Een zekering of installatieautomaat schakelt zelf af bij te veel stroom; de aardlekschakelaar schakelt af als stroom naar aarde weglekt, bijvoorbeeld door een mens.',
      ],
      ejemplo: {
        enunciado: 'In een oude kerstverlichting brandt één lampje door en de hele snoer gaat uit. Waarom?',
        pasos: [{ texto: 'De lampjes staan in serie: ze delen één weg.' }, { texto: 'Als er één breekt, is de kring voor allemaal open.' }],
      },
      preguntas: [
        { p: 'Wat doe je eerst voordat je een stopcontact vervangt?', o: ['De groep uitzetten en controleren dat er geen spanning is', 'Wollen handschoenen aantrekken', 'Alleen het licht in de kamer uitdoen', 'De schroevendraaier nat maken'], c: 0 },
        { p: 'Hoe zijn de stopcontacten in een huis aangesloten?', o: ['Parallel', 'In serie', 'Zonder draden', 'In elkaar'], c: 0, x: 'Daarom kun je er één uittrekken zonder dat de rest uitgaat.' },
        { p: 'Welk apparaat beschermt mensen tegen een elektrische schok?', o: ['De aardlekschakelaar', 'De lamp', 'De stekker', 'Het verlengsnoer'], c: 0, x: 'Hij merkt stroom die naar aarde weglekt en schakelt binnen milliseconden af.' },
        { p: 'Waarvoor dient de aardedraad?', o: ['Om foutstroom naar de aarde af te voeren', 'Zodat het apparaat minder verbruikt', 'Om de spanning te verhogen', 'Ter versiering van de installatie'], c: 0 },
        { p: 'Welk materiaal is een goede geleider?', o: ['Koper', 'Plastic', 'Droog hout', 'Glas'], c: 0 },
        { p: 'Als in een serieschakeling één lamp doorbrandt…', o: ['Gaan ze allemaal uit', 'Branden de andere feller', 'Gebeurt er niets', 'Gaat er een andere aan'], c: 0 },
        { p: 'Wat doet de schakelaar in een stroomkring?', o: ['Hij opent of sluit de weg van de stroom', 'Hij verhoogt de spanning', 'Hij slaat energie op', 'Hij koelt de draden'], c: 0 },
        { p: 'Waarmee controleer je vóór het werk dat er geen spanning is?', o: ['Met een spanningszoeker', 'Met je hand', 'Met een hamer', 'Met een waterpas'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Spanning, stroom en de wet van Ohm',
      teoria: [
        'Spanning (V, in volt) is de duw die de elektronen beweegt; stroom (I, in ampère) is hoeveel er per seconde langskomen; weerstand (R, in ohm, Ω) is hoeveel het materiaal zich ertegen verzet.',
        'De wet van Ohm verbindt ze: $V = I · R$. Met twee ervan weet je de derde: $I = V / R$ en $R = V / I$.',
        'Een trucje is de driehoek: V boven, I en R onder. Bedek wat je zoekt en de rekensom blijft over.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Een weerstand van 10 Ω zit op een batterij van 9 V. Hoeveel stroom loopt er?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'In welke eenheid meet je weerstand?', o: ['Ohm (Ω)', 'Volt (V)', 'Ampère (A)', 'Watt (W)'], c: 0 },
        { p: 'Bij gelijke spanning en dubbele weerstand wordt de stroom…', o: ['Gehalveerd', 'Verdubbeld', 'Niet veranderd', 'Verviervoudigd'], c: 0 },
        { p: 'Met welk instrument meet je spanning, stroom en weerstand?', o: ['De multimeter', 'De schuifmaat', 'De waterpas', 'De winkelhaak'], c: 0 },
        { p: 'Wat meet de ampère?', o: ['De stroom', 'De spanning', 'Het vermogen', 'De energie'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Vermogen en verbruik',
      teoria: [
        'Vermogen (P, in watt) is hoeveel energie een apparaat per seconde gebruikt: $P = V · I$. Een ledlamp gebruikt zo’n 9 W; een strijkijzer meer dan 1000 W.',
        'Wat de energieleverancier rekent is energie, in kilowattuur: $kWh = W · uren / 1000$. Een apparaat van 1000 W dat een uur aanstaat, verbruikt 1 kWh.',
        'Weten hoeveel ampère een apparaat trekt ($I = P / V$) vertelt je of een kabel of verlengsnoer het aankan.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Een oven van 1500 W staat 2 h aan. Hoeveel energie verbruikt hij?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Gedeeld door 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'Wat verbruikt meer energie?', o: ['Een strijkijzer van 1200 W, een uur lang', 'Een ledlamp van 9 W, een uur lang', 'Een lader van 5 W, een uur lang', 'Een router van 10 W, een uur lang'], c: 0 },
        { p: 'Wat meet de kilowattuur (kWh)?', o: ['Verbruikte energie', 'Momentaan vermogen', 'Spanning', 'Weerstand'], c: 0 },
        { p: 'Een gloeilamp van 60 W vervangen door een led van 9 W bespaart ongeveer…', o: ['85 % energie', '10 % energie', 'Niets', 'Het dubbele'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Als een apparaat meer ampère trekt dan de kabel aankan…', o: ['Wordt de kabel heet en kan er brand ontstaan', 'Werkt het apparaat beter', 'Daalt de rekening', 'Gebeurt er niets'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Goed meten: eenheden en inches',
      teoria: [
        'In de werkplaats bestaan het metrische stelsel (millimeters, centimeters) en het Engelse (inches, feet) naast elkaar. Eén inch is precies 25.4 mm en een foot is 12 inch.',
        'Boren, buizen en sleutels komen vaak in inchbreuken: 1/4", 3/8", 1/2". Om naar millimeters om te rekenen, vermenigvuldig je met 25.4.',
        'Twee keer meten, één keer zagen: teken af met een scherp potlood, meet steeds vanaf hetzelfde uiteinde en onthoud dat de zaag de dikte van zijn blad wegvreet.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Hoeveel millimeter is een boor van 3/8"?',
        pasos: [{ texto: '$3/8 = 0.375$ inch.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Hoeveel inch zit er in een foot?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Welk instrument meet tot op een tiende millimeter?', o: ['De schuifmaat', 'Het rolmaat', 'De waterpas', 'De winkelhaak'], c: 0 },
        { p: 'Welke boor is het grootst?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Waarom zegt men „twee keer meten, één keer zagen”?', o: ['Omdat een verkeerde zaagsnede niet terug te draaien is', 'Omdat het rolmaat uitrekt', 'Omdat het sneller is', 'Omdat de elektrische norm het eist'], c: 0 },
        { p: 'Waarvoor dient een waterpas?', o: ['Om te controleren of iets horizontaal of verticaal staat', 'Om lengtes te meten', 'Om hoeken van 45° te meten', 'Om spanning te meten'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Gereedschap en veilig gebruik',
      teoria: [
        'Elk gereedschap heeft zijn taak: de schroevendraaier van het type en formaat van de schroef (plat, kruis/Phillips, Torx), de sleutel van precies de maat van de moer, de klauwhamer om spijkers in te slaan en eruit te trekken.',
        'Om te boren: houtboor (met centreerpunt), metaalboor (snelstaal, HSS) of steenboor (hardmetalen punt, met klop). Zet het werkstuk vast met een lijmklem, nooit met de hand.',
        'Bescherming: een veiligheidsbril zodra er iets kan wegspringen, gehoorbescherming bij lawaaiige machines, een stofmasker en geen handschoenen bij draaiende delen.',
      ],
      ejemplo: {
        enunciado: 'Je wilt een plank aan een betonnen muur hangen. Wat heb je nodig?',
        pasos: [{ texto: 'Een klopboormachine en een steenboor.' }, { texto: 'Pluggen in de diameter van de boor en passende schroeven; en een veiligheidsbril.' }],
      },
      preguntas: [
        { p: 'Welke boor gebruik je voor een betonnen muur?', o: ['Met hardmetalen punt, met klop', 'Een houtboor', 'Een HSS-boor zonder klop', 'Maakt niet uit'], c: 0 },
        { p: 'Waarom draag je GEEN handschoenen bij een kolomboormachine?', o: ['Omdat het draaiende deel ze kan grijpen', 'Omdat ze de boor vuil maken', 'Omdat je meetnauwkeurigheid verliest', 'Omdat handschoenen in elke werkplaats verboden zijn'], c: 0 },
        { p: 'Welke bescherming is verplicht bij een haakse slijper?', o: ['Een veiligheidsbril', 'Een pet', 'Stoffen schoenen', 'Geen'], c: 0 },
        { p: 'Waarvoor dient een plug?', o: ['Zodat de schroef houvast heeft in de muur', 'Om hout te zagen', 'Om hoeken te meten', 'Om draden te strippen'], c: 0 },
        { p: 'Hoe houd je een klein werkstuk vast om het te boren?', o: ['Met een klem of bankschroef', 'Met de hand', 'Met je voet', 'Niet vasthouden'], c: 0 },
        { p: 'Welke schroevendraaier past op een kruiskopschroef?', o: ['Phillips (kruis)', 'Plat', 'Torx', 'Inbus'], c: 0 },
        { p: 'Welke boor gebruik je voor metaal?', o: ['Van snelstaal (HSS)', 'Met hardmetalen punt', 'Een speedboor voor hout', 'Geen: metaal kun je niet boren'], c: 0 },
        { p: 'Waarom gebruik je een sleutel die precies op de moer past?', o: ['Zodat de hoeken van de moer niet rond worden', 'Om sneller aan te draaien', 'Omdat hij goedkoper is', 'Om hem schoon te houden'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Materiaal berekenen: verf en oppervlakken',
      teoria: [
        'Hoeveel verf kopen? Bereken het muuroppervlak ($breedte · hoogte$), trek grote deuren en ramen af, vermenigvuldig met het aantal lagen en deel door het rendement op het blik (m² per liter).',
        'Bereid voor het schilderen voor: schoonmaken, scheuren vullen, schuren en nieuwe muren voorstrijken. Goede voorbereiding spaart verf.',
        'Koop altijd iets meer (zo’n 10 %) voor bijwerken en zodat alles uit dezelfde partij dezelfde tint heeft.',
      ],
      formula: 'liter = oppervlak · lagen / rendement',
      ejemplo: {
        enunciado: 'Een muur van 4 × 2.5 m, twee lagen, verf met een rendement van 10 m²/L.',
        pasos: [{ texto: 'Oppervlak: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ liter.' }],
      },
      preguntas: [
        { p: 'Wat doe je voordat je een nieuwe gipsmuur schildert?', o: ['Voorstrijken', 'Natmaken met water', 'Direct schilderen zonder voorbereiding', 'Schuren met metaalschuurpapier'], c: 0 },
        { p: 'Als je twee lagen zet in plaats van één, wordt de benodigde verf…', o: ['Verdubbeld', 'Gelijk', 'Gehalveerd', 'Verdrievoudigd'], c: 0 },
        { p: 'Wat betekent „rendement 10 m² per liter”?', o: ['Eén liter dekt 10 m² met één laag', 'Je hebt 10 liter per m² nodig', 'Ze droogt in 10 minuten', 'Ze houdt 10 jaar'], c: 0 },
        { p: 'Wat is het oppervlak van een muur van 3 m breed en 2.5 m hoog?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Waarom koop je wat meer verf dan nodig?', o: ['Voor bijwerken en zodat alles uit één partij is', 'Omdat verf verdampt in het blik', 'Omdat de winkel het eist', 'Om het met water te verdunnen'], c: 0 },
      ],
    },
    'tal-plomeria': {
      titulo: 'Basis loodgieterswerk',
      teoria: [
        'Een huis krijgt twee netten: het drinkwater, onder druk (leidingen van koper, CPVC of PEX), en de afvoer, die door de zwaartekracht naar beneden loopt (dikkere pvc-buizen, onder afschot). Draai de hoofdkraan dicht voor je een leiding aanraakt.',
        'Onder elke wastafel en douche zit een sifon (een U- of P-bocht) die wat water vasthoudt, zodat de rioollucht niet omhoogkomt. Veel verstoppingen los je op door hem los te schroeven.',
        'De meest voorkomende lekken zijn versleten kraanleertjes en de klep (het spoelventiel) van de wc. Schroefdraad dicht je af met teflontape, gewikkeld in de richting van de draad.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Een watertank van 1100 L wordt gevuld door een kraan die 20 L/min geeft. Hoe lang duurt het?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ minuten.' }],
      },
      preguntas: [
        { p: 'Wat moet je doen voordat je een leiding repareert?', o: ['De hoofdkraan dichtdraaien', 'Alle kranen openzetten', 'De leiding verwarmen', 'De stroom uitschakelen'], c: 0 },
        { p: 'Waarvoor dient de sifon onder de wastafel?', o: ['Om te voorkomen dat rioollucht omhoogkomt', 'Om de druk te verhogen', 'Om het water te verwarmen', 'Om drinkwater te filteren'], c: 0 },
        { p: 'Hoe stroomt het water door de afvoer?', o: ['Door de zwaartekracht, onder afschot', 'Met een pomp', 'Door de leidingdruk', 'Door zuigkracht'], c: 0 },
        { p: 'Waarvoor gebruik je teflontape?', o: ['Om schroefdraad af te dichten', 'Om draden te isoleren', 'Om tegels te lijmen', 'Om hout te schuren'], c: 0 },
        { p: 'In welke richting wikkel je teflontape?', o: ['In de richting van de draad', 'Tegen de draad in', 'Maakt niet uit', 'In de lengte van de buis'], c: 0 },
        { p: 'Een druppende kraan heeft meestal…', o: ['Een versleten leertje', 'Te veel elektriciteit', 'Een lege tank', 'Een kapotte afvoer'], c: 0 },
        { p: 'Welk materiaal is typisch voor de afvoer van een huis?', o: ['Pvc', 'Dun koper', 'Glas', 'Aluminium'], c: 0 },
        { p: 'Welk wc-onderdeel laat het water vaak eindeloos doorlopen?', o: ['De klep (het spoelventiel)', 'Het deksel', 'De bril', 'De vloerbouten'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Hout en verbindingen',
      teoria: [
        'Massief hout heeft een nerf: in de lengte daarvan is het sterker en in die richting splijt het makkelijk. Plaatmateriaal (multiplex, mdf, spaanplaat) is stabieler en goedkoper, maar mdf kan slecht tegen vocht.',
        'Om delen te verbinden zijn er schroeven (met een voorboorgat zodat het hout niet splijt), spijkers, houtlijm (die lijmklemmen nodig heeft tot hij droog is) en verbindingen zoals pen-en-gat of deuvels. De sterkste verbinding combineert meestal lijm met iets mechanisch.',
        'De zaag eet materiaal: elke zaagsnede (de «zaagsnede-breedte») is 2 tot 3 mm. Reken die mee als je de zaagsnedes plant, en meet twee keer voor je één keer zaagt.',
      ],
      formula: 'stukken = (lengte + snede) / (stuk + snede), zonder decimalen',
      ejemplo: {
        enunciado: 'Hoeveel stukken van 30 cm haal je uit een plank van 244 cm als de zaag 3 mm per snede wegneemt?',
        pasos: [{ texto: 'Elk stuk gebruikt $30 + 0.3 = 30.3$ cm; bij de lengte tel je één snede op, omdat het laatste stuk geen snede nodig heeft.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → je krijgt 8 stukken.' }],
      },
      preguntas: [
        { p: 'In welke richting is massief hout het sterkst?', o: ['In de lengte van de nerf', 'Dwars op de nerf', 'In alle richtingen gelijk', 'Diagonaal'], c: 0 },
        { p: 'Waarom boor je voor voordat je schroeft?', o: ['Zodat het hout niet splijt', 'Zodat de schroef glanst', 'Om lijm te sparen', 'Om het stuk te meten'], c: 0 },
        { p: 'Welke plaat kan het slechtst tegen vocht?', o: ['Mdf', 'Watervast multiplex', 'Cederhout', 'Een staalplaat'], c: 0 },
        { p: 'Wat heeft houtlijm nodig voor een goede verbinding?', o: ['Lijmklemmen tot hij droog is', 'De hitte van een brander', 'Water erop', 'Meteen schuren na het insmeren'], c: 0 },
        { p: 'Wat is de zaagsnede-breedte van een zaag?', o: ['De breedte van het materiaal dat de snede wegneemt', 'De lengte van het blad', 'Het toerental van de motor', 'Het handvat'], c: 0 },
        { p: '«Twee keer meten, één keer zagen» helpt om…', o: ['Fouten te voorkomen die niet te herstellen zijn', 'Sneller te zagen', 'De zaag te slijpen', 'Schuurpapier te sparen'], c: 0 },
        { p: 'Wat is een pen-en-gatverbinding?', o: ['Een stuk dat in een gat van het andere past', 'Twee stukken schuin aan elkaar gespijkerd', 'Een metalen scharnier', 'Een soort schuurpapier'], c: 0 },
        { p: 'Waarom combineer je lijm en schroeven?', o: ['Samen geven ze een sterkere verbinding', 'Lijm maakt schroeven los', 'Zodat het meubel minder weegt', 'Zodat je het makkelijk uit elkaar haalt'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Beton en mengsels',
      teoria: [
        'Beton is cement, zand, grind en water. Het cement reageert met het water (het bindt af) en plakt alles aan elkaar; het zand vult de holtes en het grind geeft massa. Mortel heeft geen grind en dient om blokken of stenen te metselen en muren te pleisteren.',
        'Mengsels meet je af in volume, met dezelfde emmer: een gebruikelijke verhouding voor een vloer is 1:2:3 (cement : zand : grind). Meer water maakt het makkelijker te verwerken, maar veel zwakker.',
        'Beton droogt niet: het bindt af en hardt uit. Je moet het nabehandelen, dus een aantal dagen vochtig houden zodat het niet scheurt; na 28 dagen heeft het bijna zijn volle sterkte. Vloeren en kolommen krijgen wapeningsstaal.',
      ],
      formula: 'cement : zand : grind = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'Hoeveel emmers zand en grind horen bij 4 emmers cement in de verhouding 1:2:3?',
        pasos: [{ texto: 'Zand: $4 · 2 = 8$ emmers.' }, { texto: 'Grind: $4 · 3 = 12$ emmers.' }],
      },
      preguntas: [
        { p: 'Welk bestanddeel van beton reageert met water en plakt alles aan elkaar?', o: ['Het cement', 'Het grind', 'Het zand', 'Het staal'], c: 0 },
        { p: 'Wat onderscheidt mortel van beton?', o: ['Mortel heeft geen grind', 'Mortel heeft geen cement', 'Mortel bevat staal', 'Er is geen verschil'], c: 0 },
        { p: 'Waar staat de 3 voor in de verhouding 1:2:3?', o: ['Het grind', 'Het cement', 'Het zand', 'Het water'], c: 0 },
        { p: 'Wat gebeurt er als je te veel water in het mengsel doet?', o: ['Het wordt veel zwakker', 'Het hardt sneller uit', 'Het wordt waterdicht', 'Er verandert niets'], c: 0 },
        { p: 'Wat betekent beton nabehandelen?', o: ['Het dagenlang vochtig houden zodat het niet scheurt', 'Het verven', 'Het schuren', 'Het verhitten met een brander'], c: 0 },
        { p: 'Na hoeveel dagen heeft het bijna zijn volle sterkte?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Waarom krijgt een vloer wapeningsstaal?', o: ['Om trekkrachten op te vangen en niet te breken', 'Om minder te wegen', 'Om sneller te drogen', 'Om waterdicht te zijn'], c: 0 },
        { p: 'Waarvoor gebruik je mortel?', o: ['Om te metselen en muren te pleisteren', 'Om kolommen zonder wapening te storten', 'Om te verven', 'Om leidingen af te dichten'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Zonne-energie',
      teoria: [
        'Een zonnepaneel zet zonlicht om in gelijkstroom; een omvormer maakt er wisselstroom van voor gebruik in huis. Het vermogen van het paneel (bijvoorbeeld 450 W) is wat het in volle zon levert.',
        'Wat het per dag opwekt, hangt af van de piekzonuren op jouw plek: $energie = vermogen · uren$. Een paneel van 450 W met 5 zonuren levert $450 · 5 = 2250$ Wh, dus 2,25 kWh per dag.',
        'Plaats ze zonder schaduw, gericht naar de evenaar (naar het zuiden op het noordelijk halfrond) en ongeveer zo schuin als je breedtegraad. Accu’s slaan energie op voor de nacht; zonder accu stuurt een systeem dat op het net is aangesloten het overschot naar het net.',
      ],
      formula: 'energie (kWh) = vermogen (W) · uren / 1000',
      ejemplo: {
        enunciado: 'Je huis verbruikt 9 kWh per dag en elk paneel van 450 W krijgt 5 zonuren. Hoeveel panelen heb je nodig?',
        pasos: [{ texto: 'Elk paneel: $450 · 5 / 1000 = 2.25$ kWh per dag.' }, { texto: '$9 / 2.25 = 4$ panelen.' }],
      },
      preguntas: [
        { p: 'Wat doet een zonnepaneel?', o: ['Het zet zonlicht om in elektriciteit', 'Het verwarmt water met de zon', 'Het slaat energie op voor de nacht', 'Het zet wind om in elektriciteit'], c: 0 },
        { p: 'Waarvoor dient de omvormer?', o: ['Om gelijkstroom om te zetten in wisselstroom', 'Om energie op te slaan', 'Om de panelen schoon te maken', 'Om de zon te meten'], c: 0 },
        { p: 'Hoeveel kWh per dag levert een paneel van 400 W met 5 zonuren?', o: ['2', '20', '0,4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, dus 2 kWh.' },
        { p: 'Naar welke kant moeten panelen op het noordelijk halfrond gericht zijn?', o: ['Naar het zuiden', 'Naar het noorden', 'Naar de grond', 'Dat maakt niet uit'], c: 0 },
        { p: 'Wat verlaagt de opbrengst van een paneel het meest?', o: ['Schaduw', 'Kou', 'Wind', 'Motregen'], c: 0 },
        { p: 'Waarvoor dienen accu’s in een zonnesysteem?', o: ['Om energie op te slaan voor de nacht', 'Om het vermogen van het paneel te verhogen', 'Om de omvormer te koelen', 'Om de panelen te richten'], c: 0 },
        { p: 'Wat zijn ‘piekzonuren’?', o: ['Het gelijkwaardige aantal uren zon op vol vermogen', 'Alle uren met daglicht', 'Alleen het middaguur', 'De warmste uren'], c: 0 },
        { p: 'Welk soort stroom levert een zonnepaneel?', o: ['Gelijkstroom', 'Wisselstroom', 'Driefasenstroom', 'Geen'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Energie besparen in huis',
      teoria: [
        'De goedkoopste energie is de energie die je niet verbruikt. Een ledlamp geeft hetzelfde licht als een gloeilamp met ongeveer een achtste van het vermogen en gaat vele malen langer mee.',
        'De grote verbruikers in huis zijn meestal warm water, de koelkast, verwarming en airco, en het strijkijzer of de droger. En uitzetten met de afstandsbediening is niet genoeg: veel apparaten op stand-by verbruiken de hele dag stroom (‘sluipverbruik’).',
        'Ramen, deuren en daken goed isoleren voorkomt dat warmte of kou ontsnapt. Om te vergelijken reken je: $besparing = (vermogen vooraf − vermogen erna) · uren$.',
      ],
      formula: 'besparing (kWh) = (W vooraf − W erna) · uren / 1000',
      ejemplo: {
        enunciado: 'Je vervangt een gloeilamp van 60 W door een led van 9 W en gebruikt die 5 uur per dag. Hoeveel bespaar je in 30 dagen?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh per dag.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh per maand.' }],
      },
      preguntas: [
        { p: 'Hoeveel verbruikt een led ongeveer vergeleken met een gloeilamp die even veel licht geeft?', o: ['Ongeveer een achtste', 'Het dubbele', 'Evenveel', 'Precies de helft'], c: 0 },
        { p: 'Wat is ‘sluipverbruik’?', o: ['Wat apparaten op stand-by verbruiken', 'Een fout van de meter', 'Zonne-energie ’s nachts', 'Een soort lamp'], c: 0 },
        { p: 'Wat verbruikt in een huis meestal de meeste energie?', o: ['Warm water en verwarming/airco', 'Een telefoonlader', 'Een ledlamp', 'Een wandklok'], c: 0 },
        { p: 'Waarvoor isoleer je ramen en daken?', o: ['Zodat warmte of kou niet ontsnapt', 'Om meer licht binnen te laten', 'Om de waterdruk te verlagen', 'Om de wifi te verbeteren'], c: 0 },
        { p: 'Je vervangt een gloeilamp van 100 W door een led van 14 W. Hoeveel bespaar je zolang hij brandt?', o: ['86 W', '14 W', '114 W', 'Niets'], c: 0 },
        { p: 'Wat doe je het best met apparaten die je niet gebruikt?', o: ['De stekker eruit halen of ze helemaal uitzetten', 'Ze op stand-by laten', 'Ze afdekken', 'Ze in de zon zetten'], c: 0 },
        { p: 'In welke eenheid betaal je stroom op de rekening?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Een apparaat van 1000 W dat 2 uur aanstaat, verbruikt…', o: ['2 kWh', '2000 kWh', '0,5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'Het netwerk in huis',
      teoria: [
        'Het modem verbindt je huis met internet; de router verdeelt die verbinding over je apparaten, via een kabel (ethernet) of wifi. Elk apparaat krijgt een IP-adres binnen het thuisnetwerk.',
        'Wifi op 2,4 GHz reikt verder en gaat beter door muren; 5 GHz is sneller maar heeft minder bereik. Zet de router hoog en centraal, weg van de magnetron en dikke muren.',
        'Bescherm het netwerk: verander het standaardwachtwoord van de router, gebruik WPA2- of WPA3-versleuteling en houd de firmware bij. Voor wat niet beweegt (tv, console, vaste computer) is een kabel nog altijd het stabielst.',
      ],
      ejemplo: {
        enunciado: 'De wifi is zwak in een achterkamer. Wat doe je?',
        pasos: [{ texto: 'Zet de router hoog en centraal, en probeer de 2,4-GHz-band, die beter door muren gaat.' }, { texto: 'Is dat niet genoeg, plaats dan halverwege een repeater of een mesh-systeem.' }],
      },
      preguntas: [
        { p: 'Wat verdeelt de verbinding over de apparaten in huis?', o: ['De router', 'De elektriciteitsmeter', 'De antennekabel', 'Het modem van de buren'], c: 0 },
        { p: 'Welke wifiband reikt verder en gaat beter door muren?', o: ['2,4 GHz', '5 GHz', '60 GHz', 'Ze zijn allemaal gelijk'], c: 0 },
        { p: 'Welke band is meestal sneller maar heeft minder bereik?', o: ['5 GHz', '2,4 GHz', '900 MHz', 'Geen van beide'], c: 0 },
        { p: 'Waar zet je de router het best?', o: ['Hoog en centraal', 'In een metalen kast', 'Naast de magnetron', 'Op de kelderbodem'], c: 0 },
        { p: 'Wat is de eerste stap om de router te beveiligen?', o: ['Het standaardwachtwoord veranderen', 'Hem verven', 'Hem ’s nachts uitzetten', 'Er een hoes over doen'], c: 0 },
        { p: 'Welke wifiversleuteling wordt vandaag aangeraden?', o: ['WPA2 of WPA3', 'Geen', 'WEP', 'Een open netwerk'], c: 0 },
        { p: 'Wat is een IP-adres?', o: ['Het nummer dat een apparaat in het netwerk aanduidt', 'Het wifiwachtwoord', 'De internetsnelheid', 'De naam van de router'], c: 0 },
        { p: 'Welke verbinding is het stabielst voor een vaste tv of console?', o: ['Een ethernetkabel', 'De verste wifi', 'Bluetooth', 'Mobiele data'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Als je de elektriciteit in huis begrijpt, kun je veilig een stopcontact vervangen, een kabel kiezen of weten hoeveel een apparaat verbruikt.',
      errores: [
        'Werken onder spanning: schakel uit in de meterkast en controleer met een spanningszoeker.',
        'Watt (vermogen) verwarren met kWh (verbruikte energie over tijd).',
        'Een dunnere kabel gebruiken dan de stroom vraagt: die wordt heet.',
      ],
      consejo: 'Houd $V = I · R$ en $P = V · I$ bij de hand: bijna elke elektriciteitsberekening in huis komt daaruit.',
    },
    obra: {
      intro: 'Goed meten, het juiste gereedschap kiezen en het materiaal berekenen: dat onderscheidt vakwerk van geïmproviseerd werk.',
      errores: [
        'Zagen zonder twee keer te meten.',
        'Inches en millimeters op dezelfde tekening mengen.',
        'Precies genoeg verf kopen: neem iets meer voor de tweede laag en het bijwerken.',
      ],
      consejo: 'Houd een klusschrift bij met maten, berekeningen en de boodschappenlijst voordat je naar de bouwmarkt gaat.',
    },
    mantenimiento: {
      intro: 'Water, hout en beton: wat je nodig hebt om een lek te repareren, een meubel te bouwen of een kleine vloer te storten.',
      errores: [
        'Een leiding repareren zonder de hoofdkraan dicht te draaien.',
        'Extra water in het mengsel doen zodat het makkelijk werkt: het verliest sterkte.',
        'De zaagsnede vergeten bij het plannen van de zaagsnedes.',
      ],
      consejo: 'Maak vóór elke klus de lijst: materiaal, gereedschap, bescherming en waar je water of stroom afsluit.',
    },
    energia: {
      intro: 'Je eigen energie opwekken, minder verbruiken en een snel en veilig thuisnetwerk hebben: dat vragen we vandaag van een modern huis.',
      errores: [
        'Panelen uitrekenen zonder rekening te houden met de zonuren op je eigen plek.',
        'Denken dat uitzetten met de afstandsbediening genoeg is: apparaten op stand-by blijven verbruiken.',
        'De router met het standaardwachtwoord laten staan.',
      ],
      consejo: 'Pak je energierekening: met de kWh van de maand en deze formules weet je hoeveel panelen of hoeveel besparing je kunt verwachten.',
    },
  },
}
