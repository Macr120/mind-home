import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'De aarde vanbinnen',
    atmosfera: 'Weer en klimaat',
    mapas: 'Oceanen, reliëf en kaarten',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'De lagen van de aarde en gesteenten',
      teoria: [
        'De aarde is opgebouwd uit lagen, net als een ui. De korst is de dunste (van zo’n 5 km onder de oceanen tot zo’n 70 km onder gebergten); daaronder ligt de mantel, van heet gesteente dat heel langzaam stroomt; en in het midden zit de kern van ijzer en nikkel: de buitenkern is vloeibaar en de binnenkern vast, bij meer dan 5000 °C.',
        'Gesteenten worden ingedeeld naar hoe ze ontstaan. Stollingsgesteenten ontstaan uit magma dat afkoelt (graniet, basalt); afzettingsgesteenten uit lagen sediment die samengeperst worden (zandsteen, kalksteen), en daarin vind je fossielen; metamorfe gesteenten uit ander gesteente dat door hitte en druk is omgevormd (marmer, leisteen).',
        'De gesteentekringloop verbindt de drie: erosie maakt van elk gesteente sediment, hitte smelt het tot magma en druk vormt het om. Gesteenten bestaan uit mineralen: natuurlijke vaste stoffen met een vaste samenstelling en kristalstructuur, zoals kwarts of veldspaat.',
      ],
      ejemplo: {
        enunciado: 'Je vindt een gelaagde steen met een fossiele schelp erin. Wat voor gesteente is het?',
        pasos: [
          { texto: 'De lagen laten zien dat hij is ontstaan doordat sediment zich ophoopte.' },
          { texto: 'Het is een afzettingsgesteente: het enige type waarin meestal fossielen bewaard blijven, omdat de hitte bij de andere ze vernietigt.' },
        ],
      },
      preguntas: [
        { p: 'Wat is de dunste laag van de aarde?', o: ['De korst', 'De mantel', 'De buitenkern', 'De binnenkern'], c: 0 },
        { p: 'Waar bestaat de kern vooral uit?', o: ['IJzer en nikkel', 'Graniet', 'Water', 'Zand en klei'], c: 0 },
        { p: 'Hoe is de buitenkern?', o: ['Vloeibaar', 'Vast', 'Gasvormig', 'Hol'], c: 0 },
        { p: 'Gesteenten die ontstaan als magma afkoelt, zijn…', o: ['Stollingsgesteenten', 'Afzettingsgesteenten', 'Metamorfe gesteenten', 'Fossielen'], c: 0 },
        { p: 'In welk type gesteente zitten meestal fossielen?', o: ['Afzettingsgesteente', 'Stollingsgesteente', 'Metamorf gesteente', 'Vulkanisch gesteente'], c: 0 },
        { p: 'Marmer is een…', o: ['Metamorf gesteente', 'Stollingsgesteente', 'Afzettingsgesteente', 'Maangesteente'], c: 0, x: 'Het ontstaat als kalksteen door hitte en druk wordt omgevormd.' },
        { p: 'Wat is een mineraal?', o: ['Een natuurlijke vaste stof met een vaste samenstelling en kristalstructuur', 'Elke mooie steen', 'Een fossiel', 'Een soort bodem'], c: 0 },
        { p: 'Wat doet erosie in de gesteentekringloop?', o: ['Ze maakt van gesteente sediment', 'Ze smelt gesteente', 'Ze maakt nieuwe mineralen in de kern', 'Ze stopt de kringloop'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Platen, aardbevingen en vulkanen',
      teoria: [
        'De korst is gebroken in grote tektonische platen die een paar centimeter per jaar bewegen, ongeveer zo snel als je nagels groeien, meegesleept door de warmte van de mantel. Alfred Wegener stelde in 1912 voor dat continenten verschuiven; zo’n 250 miljoen jaar geleden vormden ze samen Pangea.',
        'Waar platen uit elkaar gaan, ontstaat nieuwe korst (mid-oceanische ruggen); waar ze botsen, duikt de ene onder de andere (subductie) of worden gebergten als de Himalaya opgestuwd; waar ze langs elkaar schuiven, ontstaan breuken zoals de San Andreasbreuk. Bijna alle aardbevingen en vulkanen liggen langs die randen, zoals de Ring van Vuur rond de Grote Oceaan.',
        'Een aardbeving geeft energie af in golven: de P-golven zijn sneller en komen eerst, de S-golven daarna. Hoe langer de S-golven na de P-golven komen, hoe verder weg de beving is (ongeveer 8 km per seconde verschil). Op de magnitudeschaal komt bij elke stap zo’n 32 keer meer energie vrij. Tijdens een aardbeving: buk, dek je af en houd je vast, uit de buurt van ramen.',
      ],
      formula: 'afstand ≈ 8 km · (seconden tussen P en S)',
      ejemplo: {
        enunciado: 'De S-golven komen 12 s na de P-golven aan. Hoe ver weg is de aardbeving?',
        pasos: [{ texto: 'Elke seconde verschil is ongeveer 8 km: $12 · 8 = 96$ km.' }, { texto: 'De aardbeving is ongeveer 96 km ver weg.' }],
      },
      preguntas: [
        { p: 'Wat laat de tektonische platen bewegen?', o: ['De warmte van de mantel', 'De wind', 'De getijden', 'De maan'], c: 0 },
        { p: 'Wie bedacht de continentverschuiving?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], c: 0 },
        { p: 'Hoe heette het supercontinent van zo’n 250 miljoen jaar geleden?', o: ['Pangea', 'Atlantis', 'Zuid-Gondwana', 'Eurazië'], c: 0 },
        { p: 'Wat gebeurt er in een subductiezone?', o: ['De ene plaat duikt onder de andere', 'De platen gaan uit elkaar', 'Er ontstaat een woestijn', 'Er zijn geen aardbevingen'], c: 0 },
        { p: 'Hoe is de Himalaya ontstaan?', o: ['Door de botsing van twee platen', 'Door erosie van een rivier', 'Door een meteoriet', 'Door een vulkaan'], c: 0 },
        { p: 'Welke seismische golven komen het eerst aan?', o: ['De P-golven', 'De S-golven', 'De oppervlaktegolven', 'Allemaal tegelijk'], c: 0 },
        { p: 'Waar zijn aardbevingen en vulkanen geconcentreerd?', o: ['Langs de plaatranden', 'Midden in de continenten', 'Bij de polen', 'Willekeurig verspreid'], c: 0 },
        { p: 'Wat doe je binnen tijdens een aardbeving?', o: ['Bukken, afdekken en vasthouden, uit de buurt van ramen', 'De lift nemen', 'Naar de ramen rennen', 'De trap af rennen'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fossielen en diepe tijd',
      teoria: [
        'De aarde is ongeveer 4,54 miljard jaar oud. Om zo’n lange tijd te overzien, wordt die verdeeld in eonen, era’s en perioden. Het leven ontstond meer dan 3,5 miljard jaar geleden, maar grote en gevarieerde dieren verschenen pas zo’n 540 miljoen jaar geleden (de ‘cambrische explosie’).',
        'Een fossiel is een overblijfsel of afdruk van een levend wezen dat in gesteente bewaard is gebleven, bijna altijd afzettingsgesteente. Volgens de wet van superpositie zijn in ongestoorde lagen de onderste het oudst. Dinosauriërs heersten tot 66 miljoen jaar geleden, toen een planetoïde een massa-extinctie veroorzaakte.',
        'Om te dateren gebruik je radioactieve elementen, die in een vast tempo vervallen: de halveringstijd is de tijd waarin de helft vervalt. Koolstof-14, met een halveringstijd van 5730 jaar, werkt voor resten tot zo’n 50.000 jaar oud; voor oude gesteenten gebruik je andere, zoals uranium.',
      ],
      formula: 'leeftijd = halveringstijden · 5730 jaar (koolstof-14)',
      ejemplo: {
        enunciado: 'Een stuk hout heeft nog 25 % van zijn koolstof-14. Hoe oud is het?',
        pasos: [{ texto: '$100 → 50 → 25$: er zijn 2 halveringstijden verstreken.' }, { texto: '$2 · 5730 = 11.460$ jaar.' }],
      },
      preguntas: [
        { p: 'Hoe oud is de aarde ongeveer?', o: ['Zo’n 4,54 miljard jaar', 'Zo’n 6000 jaar', 'Zo’n 10 miljoen jaar', 'Zo’n 100 miljard jaar'], c: 0 },
        { p: 'Wat is een fossiel?', o: ['Een overblijfsel of afdruk van een levend wezen, bewaard in gesteente', 'Een glanzend mineraal', 'Een soort vulkaan', 'Een stollingsgesteente'], c: 0 },
        { p: 'Volgens de wet van superpositie zijn in ongestoorde lagen…', o: ['De onderste lagen het oudst', 'De bovenste lagen het oudst', 'Alle lagen even oud', 'Er valt niets over te zeggen'], c: 0 },
        { p: 'Wanneer stierven de niet-vogeldinosauriërs uit?', o: ['Zo’n 66 miljoen jaar geleden', '10.000 jaar geleden', '1 miljard jaar geleden', '2000 jaar geleden'], c: 0 },
        { p: 'Wat is de halveringstijd van een radioactief element?', o: ['De tijd waarin de helft vervalt', 'De tijd waarin alles vervalt', 'De leeftijd van het element', 'Het gewicht ervan'], c: 0 },
        { p: 'Voor welke resten is koolstof-14 bruikbaar?', o: ['Resten tot zo’n 50.000 jaar oud', 'Gesteenten van miljoenen jaren oud', 'Meteorieten', 'Elk vulkanisch gesteente'], c: 0 },
        { p: 'Wat was de cambrische explosie?', o: ['De snelle opkomst van gevarieerde dieren zo’n 540 miljoen jaar geleden', 'Een gigantische uitbarsting', 'De inslag van een planetoïde', 'Het ontstaan van de maan'], c: 0 },
        { p: 'Welk deel is er na 3 halveringstijden nog over?', o: ['Een achtste', 'Een derde', 'De helft', 'Een zesde'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'De atmosfeer',
      teoria: [
        'De atmosfeer is de laag gassen rond de aarde: 78 % stikstof, 21 % zuurstof en een beetje argon, koolstofdioxide en waterdamp. Ze geeft ons lucht om te ademen, houdt warmte vast en beschermt ons tegen de straling van de zon.',
        'Ze bestaat uit lagen. In de troposfeer, de onderste (zo’n 12 km), speelt het weer zich af, en daalt de temperatuur met ongeveer 6,5 °C per km hoogte: daarom is het koud in de bergen. Daarboven ligt de stratosfeer, met de ozonlaag die uv-straling tegenhoudt; dan volgen de mesosfeer en de thermosfeer.',
        'Lucht weegt iets: de luchtdruk op zeeniveau is ongeveer 1013 hectopascal en neemt af met de hoogte. Wind is lucht die van gebieden met hoge druk naar gebieden met lage druk stroomt, aangedreven door temperatuurverschillen.',
      ],
      formula: 'T(hoogte) ≈ T(grond) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Op zeeniveau is het 20 °C. Hoe warm is het op een top van 3 km hoog?',
        pasos: [{ texto: 'Het wordt $6,5 · 3 = 19,5$ °C kouder.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Welk gas komt het meest voor in de lucht?', o: ['Stikstof', 'Zuurstof', 'Koolstofdioxide', 'Waterstof'], c: 0 },
        { p: 'Welk percentage van de lucht is zuurstof?', o: ['Ongeveer 21 %', 'Ongeveer 78 %', 'Ongeveer 50 %', 'Minder dan 1 %'], c: 0 },
        { p: 'In welke laag speelt het weer zich af?', o: ['Troposfeer', 'Stratosfeer', 'Mesosfeer', 'Thermosfeer'], c: 0 },
        { p: 'Waar zit de ozonlaag?', o: ['In de stratosfeer', 'In de troposfeer', 'In de kern', 'In de oceanen'], c: 0 },
        { p: 'Wat houdt de ozonlaag tegen?', o: ['Uv-straling', 'Regen', 'Wind', 'Geluid'], c: 0 },
        { p: 'Hoeveel daalt de temperatuur per km in de troposfeer?', o: ['Ongeveer 6,5 °C', 'Ongeveer 50 °C', 'Helemaal niet', 'Ze stijgt 10 °C'], c: 0 },
        { p: 'Welke kant waait de wind op?', o: ['Van hoge naar lage druk', 'Van lage naar hoge druk', 'Altijd naar het noorden', 'Alleen omhoog'], c: 0 },
        { p: 'Wat gebeurt er met de luchtdruk als je een berg op gaat?', o: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk', 'Die verdubbelt'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'Het weer: wolken en regen',
      teoria: [
        'Het weer is de toestand van de atmosfeer op een bepaald moment en een bepaalde plek: temperatuur, luchtvochtigheid, wind, bewolking en neerslag. Het klimaat is daarentegen het gemiddelde van dat weer over minstens 30 jaar.',
        'De waterkringloop houdt alles in beweging: de zon laat water uit zeeën en rivieren verdampen; als de waterdamp opstijgt, koelt hij af en condenseert hij tot druppeltjes die wolken vormen; als de druppels groter worden, vallen ze als regen, sneeuw of hagel (neerslag), en het water keert terug naar rivieren, bodem en zee.',
        'Wolken zijn genoemd naar hun vorm: stapelwolken (cumulus) zijn watten en mooi weer; gelaagde wolken (stratus) zijn grijze lagen die de lucht bedekken; vederwolken (cirrus) zijn dun, hoog en van ijs; en onweerswolken (cumulonimbus) zijn enorme torens die onweer brengen. Een front is de botsing van twee verschillende luchtmassa’s en brengt meestal ander weer.',
      ],
      ejemplo: {
        enunciado: '’s Middags zie je een enorme torenvormige wolk groeien, met een donkere onderkant. Wat verwacht je?',
        pasos: [{ texto: 'Het is een cumulonimbus, de onweerswolk.' }, { texto: 'Er kan snel harde regen, bliksem en zelfs hagel komen: zoek beter een schuilplek op.' }],
      },
      preguntas: [
        { p: 'Wat is het verschil tussen weer en klimaat?', o: ['Klimaat is het gemiddelde weer over vele jaren', 'Ze zijn hetzelfde', 'Weer duurt 30 jaar', 'Klimaat meet alleen regen'], c: 0 },
        { p: 'Hoe ontstaan wolken?', o: ['Waterdamp koelt af en condenseert', 'De wind blaast stof op', 'Rook stijgt op naar de hemel', 'De oceaan springt omhoog'], c: 0 },
        { p: 'Wat drijft de waterkringloop aan?', o: ['De zon', 'De maan', 'Vulkanen', 'De aardkern'], c: 0 },
        { p: 'Welke wolk brengt onweer?', o: ['De cumulonimbus', 'De cirrus', 'De mooiweer-cumulus', 'Geen enkele'], c: 0 },
        { p: 'Dunne, hoge wolken van ijs zijn…', o: ['Cirruswolken', 'Stratuswolken', 'Cumulonimbuswolken', 'Mistbanken'], c: 0 },
        { p: 'Wat is een front?', o: ['De botsing van twee verschillende luchtmassa’s', 'Een berg', 'Een soort wolk', 'De voorkant van een zandstorm'], c: 0 },
        { p: 'Wat is neerslag?', o: ['Water dat valt: regen, sneeuw of hagel', 'Damp die opstijgt', 'Mist', 'Harde wind'], c: 0 },
        { p: 'Over hoeveel jaar minimaal bepaal je het klimaat?', o: ['Zo’n 30', 'Eén', 'Vijf', 'Duizend'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Klimaat en klimaatverandering',
      teoria: [
        'Het klimaat hangt vooral af van de breedtegraad: bij de evenaar valt het zonlicht recht in en is het het hele jaar warm; richting de polen valt het schuin in en is het koud. Ook hoogte, de nabijheid van de zee en zeestromingen spelen mee. Zo ontstaan tropische, woestijn-, gematigde en poolklimaten.',
        'Het broeikaseffect is natuurlijk en noodzakelijk: gassen als koolstofdioxide en methaan houden een deel van de warmte vast die de aarde uitstraalt. Zonder dat effect zou de gemiddelde temperatuur zo’n −18 °C zijn in plaats van ongeveer 15 °C.',
        'Door steenkool, olie en gas te verbranden en bossen te kappen, hebben we veel meer koolstofdioxide in de lucht gebracht, en de aarde is sinds het pre-industriële tijdperk meer dan 1 °C warmer geworden. Gevolgen: smeltende gletsjers, een stijgende zeespiegel en vaker extreem weer. Je gaat het tegen door minder uit te stoten, met schone energie en efficiëntie.',
      ],
      ejemplo: {
        enunciado: 'Twee steden liggen op dezelfde breedtegraad, de ene aan de kust en de andere in het binnenland. Welke heeft zachtere winters?',
        pasos: [{ texto: 'De zee warmt langzaam op en koelt langzaam af, en maakt de temperaturen aan de kust milder.' }, { texto: 'De kuststad heeft zachtere winters en koelere zomers.' }],
      },
      preguntas: [
        { p: 'Welke factor bepaalt het klimaat van een plek het meest?', o: ['De breedtegraad', 'Het aantal inwoners', 'Het tijdstip van de dag', 'De taal'], c: 0 },
        { p: 'Waarom is het kouder bij de polen?', o: ['Het zonlicht valt er heel schuin in', 'Ze liggen verder van de zon', 'Er is geen lucht', 'Er zijn meer vulkanen'], c: 0 },
        { p: 'Is het broeikaseffect op zich slecht?', o: ['Nee: zonder zou de aarde veel kouder zijn', 'Ja, altijd', 'Het bestaat niet', 'Het bestaat alleen in kassen'], c: 0 },
        { p: 'Welk gas neemt vooral toe door fossiele brandstoffen te verbranden?', o: ['Koolstofdioxide', 'Zuurstof', 'Stikstof', 'Helium'], c: 0 },
        { p: 'Hoeveel is de aarde opgewarmd sinds het pre-industriële tijdperk?', o: ['Meer dan 1 °C', 'Helemaal niet', 'Zo’n 20 °C', 'Ze is afgekoeld'], c: 0 },
        { p: 'Wat is een gevolg van de opwarming van de aarde?', o: ['Een stijgende zeespiegel', 'Meer ijs op de polen', 'Langere dagen', 'Overal evenveel minder regen'], c: 0 },
        { p: 'Hoe beïnvloedt de zee het klimaat aan de kust?', o: ['Ze maakt de temperaturen milder', 'Ze maakt ze extremer', 'Helemaal niet', 'Ze brengt alleen mist'], c: 0 },
        { p: 'Wat helpt klimaatverandering af te remmen?', o: ['Minder uitstoten en schone energie gebruiken', 'Meer bossen kappen', 'Meer steenkool verbranden', 'Er is niets aan te doen'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'De oceanen',
      teoria: [
        'De oceanen bedekken ongeveer 71 % van het aardoppervlak en bevatten 97 % van al het water op aarde, en dat is zout. De grootste en diepste is de Grote Oceaan: in de Marianentrog is hij meer dan 10.900 m diep.',
        'Zeestromingen zijn rivieren in de zee die warmte over de aarde verdelen. De Golfstroom voert warm water van het Caribisch gebied naar Europa en maakt het klimaat daar milder. Diepe stromingen, aangedreven door verschillen in temperatuur en zoutgehalte, vormen een wereldwijde ‘transportband’.',
        'Getijden zijn het stijgen en dalen van de zeespiegel, vooral veroorzaakt door de aantrekkingskracht van de maan en in mindere mate van de zon: meestal is het twee keer per dag hoogwater en twee keer laagwater. De oceanen nemen veel koolstofdioxide en warmte op, en zijn daarom cruciaal voor het klimaat.',
      ],
      ejemplo: {
        enunciado: 'Waarom heeft Londen zachtere winters dan Canadese steden op dezelfde breedtegraad?',
        pasos: [{ texto: 'De Golfstroom voert warm water van het Caribisch gebied naar de Europese kusten.' }, { texto: 'Die warmte uit zee verwarmt de lucht en maakt de Europese winters milder.' }],
      },
      preguntas: [
        { p: 'Welk deel van het aardoppervlak bedekken de oceanen?', o: ['Ongeveer 71 %', 'Ongeveer 30 %', 'Precies de helft', '95 %'], c: 0 },
        { p: 'Wat is de grootste oceaan?', o: ['De Grote Oceaan', 'De Atlantische Oceaan', 'De Indische Oceaan', 'De Noordelijke IJszee'], c: 0 },
        { p: 'Waar ligt het diepste punt van de oceaan?', o: ['In de Marianentrog', 'In de Middellandse Zee', 'Bij de zuidpool', 'In de Dode Zee'], c: 0 },
        { p: 'Wat doen zeestromingen?', o: ['Ze verdelen warmte over de aarde', 'Ze veroorzaken aardbevingen', 'Ze vormen wolken', 'Ze stoppen de getijden'], c: 0 },
        { p: 'Wat veroorzaakt vooral de getijden?', o: ['De aantrekkingskracht van de maan', 'De wind', 'Aardbevingen', 'Schepen'], c: 0 },
        { p: 'Hoe vaak is het meestal hoogwater per dag?', o: ['Twee keer', 'Eén keer per week', 'Nooit', 'Tien keer'], c: 0 },
        { p: 'Welke stroming maakt het klimaat van West-Europa milder?', o: ['De Golfstroom', 'De Humboldtstroom', 'De Californische stroom', 'Geen enkele'], c: 0 },
        { p: 'Welk percentage van het water op aarde is zout?', o: ['Ongeveer 97 %', 'Ongeveer 50 %', 'Ongeveer 10 %', '100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Kaarten, coördinaten en tijdzones',
      teoria: [
        'Een kaart geeft de aarde op schaal weer. Bij een schaal van 1:100.000 staat 1 cm op de kaart voor 100.000 cm in het echt, dus 1 km. Hoe groter het getal na de dubbele punt, hoe meer gebied erop past en hoe minder details je ziet.',
        'Elke plek vind je met twee coördinaten. De breedtegraad meet de graden ten noorden of ten zuiden van de evenaar (van 0° tot 90°); de lengtegraad de graden ten oosten of ten westen van de meridiaan van Greenwich (van 0° tot 180°). Platte kaarten vervormen altijd iets: in de mercatorprojectie lijkt Groenland net zo groot als Afrika, terwijl het zo’n 14 keer kleiner is.',
        'De aarde draait 360° in 24 uur, dus 15° per uur. Daarom is de wereld verdeeld in tijdzones: naar het oosten is het later en naar het westen vroeger. Tegenwoordig berekenen digitale kaarten en gps onze positie met satellieten.',
      ],
      formula: 'werkelijk = kaart · E (schaal 1:E) · uren = graden / 15',
      ejemplo: {
        enunciado: 'Op een kaart met schaal 1:50.000 liggen twee dorpen 6 cm uit elkaar. Hoeveel km is dat?',
        pasos: [{ texto: '$6 · 50.000 = 300.000$ cm in het echt.' }, { texto: '$300.000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'Hoeveel is 1 cm op de kaart bij een schaal van 1:100.000?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'Wat meet de breedtegraad?', o: ['De graden ten noorden of zuiden van de evenaar', 'De graden ten oosten of westen van Greenwich', 'De hoogte boven zeeniveau', 'De afstand tot de zon'], c: 0 },
        { p: 'Vanaf welke meridiaan meet je de lengtegraad?', o: ['Greenwich', 'De evenaar', 'De Kreeftskeerkring', 'De noordpool'], c: 0 },
        { p: 'Hoeveel graden draait de aarde per uur?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Als je naar het oosten reist, is de plaatselijke tijd…', o: ['Later', 'Vroeger', 'Hetzelfde', 'Altijd middernacht'], c: 0 },
        { p: 'Wat vervormt de mercatorprojectie?', o: ['Ze vergroot gebieden dicht bij de polen', 'Ze maakt de evenaar half zo groot', 'Ze verandert de namen', 'Ze vervormt niets'], c: 0 },
        { p: 'Welke kaart laat de meeste details van een stad zien?', o: ['Een met schaal 1:10.000', 'Een met schaal 1:1.000.000', 'Een met schaal 1:50.000.000', 'Allemaal evenveel'], c: 0, x: 'Hoe kleiner het getal na de dubbele punt, hoe groter het gebied wordt getekend.' },
        { p: 'Wat is de breedtegraad van de evenaar?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Reliëf en erosie',
      teoria: [
        'Reliëf zijn de vormen van het aardoppervlak: bergen, vlaktes, hoogvlaktes, dalen. Inwendige krachten, zoals botsende platen en vulkanen, duwen het omhoog; uitwendige krachten, zoals water, wind en ijs, slijten het af. De geomorfologie bestudeert die strijd.',
        'Erosie maakt materiaal los; transport voert het af en sedimentatie zet het af. Rivieren slijten V-dalen uit en vormen delta’s bij hun monding; gletsjers schuren U-dalen uit; de wind vormt duinen in woestijnen, en de golven kliffen en stranden.',
        'Het zijn trage maar onstuitbare processen: de Colorado deed er miljoenen jaren over om de Grand Canyon uit te slijten. Ook mensen veranderen het reliëf: ontbossing versnelt de erosie van de bodem, die eeuwen nodig heeft om te ontstaan, en stuwdammen houden het sediment tegen dat stranden aanvulde.',
      ],
      ejemplo: {
        enunciado: 'Een bergdal heeft een brede, vlakke bodem en heel steile hellingen, in de vorm van een U. Wat heeft het uitgeslepen?',
        pasos: [{ texto: 'Rivieren laten V-dalen achter, smal aan de bodem.' }, { texto: 'De U-vorm is het spoor van een gletsjer die het hele dal vulde.' }],
      },
      preguntas: [
        { p: 'Welke krachten duwen het reliëf omhoog?', o: ['Inwendige, zoals botsende platen', 'Alleen regen', 'De wind', 'De maan'], c: 0 },
        { p: 'Welke vorm hebben dalen die door rivieren zijn uitgesleten?', o: ['Een V-vorm', 'Een U-vorm', 'Een cirkelvorm', 'Een vierkante vorm'], c: 0 },
        { p: 'Welke vorm hebben gletsjerdalen?', o: ['Een U-vorm', 'Een V-vorm', 'Een zigzagvorm', 'Een stervorm'], c: 0 },
        { p: 'Wat is sedimentatie?', o: ['Het afzetten van meegevoerd materiaal', 'Het losmaken van gesteente', 'Een uitbarsting', 'Het ontstaan van wolken'], c: 0 },
        { p: 'Wat vormt een rivier bij haar monding als ze sediment afzet?', o: ['Een delta', 'Een gletsjer', 'Een vulkaan', 'Een duin'], c: 0 },
        { p: 'Wat vormt duinen?', o: ['De wind', 'Gletsjers', 'Aardbevingen', 'De getijden'], c: 0 },
        { p: 'Wat heeft de Grand Canyon uitgesleten?', o: ['De Colorado, in miljoenen jaren', 'Een aardbeving in één dag', 'Een meteoriet', 'Mensen'], c: 0 },
        { p: 'Welk effect heeft ontbossing op de bodem?', o: ['Het versnelt de erosie', 'Het beschermt de bodem', 'Geen effect', 'Het maakt de bodem vulkanisch'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'Waar de aarde van gemaakt is, waarom continenten bewegen en hoe we haar lange geschiedenis lezen in gesteenten en fossielen.',
      errores: [
        'Denken dat de mantel vloeibare lava is: het is vast gesteente dat heel langzaam stroomt.',
        'Geloven dat continenten stilliggen: ze bewegen een paar centimeter per jaar.',
        'De halveringstijd verwarren met de totale levensduur: het is de tijd waarin de HELFT vervalt.',
      ],
      consejo: 'Voor de afstand tot een aardbeving: seconden tussen P en S keer 8 km.',
    },
    atmosfera: {
      intro: 'De lucht om ons heen, hoe wolken en regen ontstaan, en wat het klimaat van een plek bepaalt en waarom het verandert.',
      errores: [
        'Weer (vandaag) verwarren met klimaat (het gemiddelde over decennia).',
        'Geloven dat het broeikaseffect op zich slecht is: het probleem is dat we het versterken.',
        'Denken dat het op een bergtop warmer is omdat je dichter bij de zon bent: het is er koud.',
      ],
      consejo: 'Kijk vandaag naar de lucht en benoem de wolken die je ziet: stapelwolken, gelaagde wolken, vederwolken of onweerswolken.',
    },
    mapas: {
      intro: 'De oceanen en hun stromingen, hoe je een kaart en de schaal leest, en hoe water, wind en ijs het landschap vormen.',
      errores: [
        'Breedtegraad (noord-zuid) verwarren met lengtegraad (oost-west).',
        'Geloven dat een schaal met een groter getal meer details laat zien: het is andersom.',
        'De grootte van Groenland op een mercatorkaart voor waar aannemen.',
      ],
      consejo: 'Zoek de coördinaten van je huis op in een digitale kaart en kijk op welke halfronden je woont.',
    },
  },
}
