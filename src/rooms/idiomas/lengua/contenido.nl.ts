import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Woorden en zinnen',
    literatura: 'Literatuur',
    comunicacion: 'Communicatie en argumentatie',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'De woordsoorten',
      teoria: [
        'Woorden worden ingedeeld in woordsoorten, naar wat ze in de zin doen. Een zelfstandig naamwoord noemt wezens, dingen of ideeën (hond, stad, vreugde); een werkwoord drukt een handeling, toestand of proces uit (rennen, zijn, groeien); een bijvoeglijk naamwoord zegt hoe iets is (lang, rood, vriendelijk).',
        'Een bijwoord zegt iets over een werkwoord, een bijvoeglijk naamwoord of een ander bijwoord en geeft meestal wijze, tijd, plaats of hoeveelheid aan (snel, gisteren, hier, heel). In het Nederlands hebben veel bijwoorden dezelfde vorm als het bijvoeglijk naamwoord: wat telt is waar het woord bij hoort. Een voornaamwoord vervangt een zelfstandig naamwoord, zodat je het niet hoeft te herhalen (zij, wij, dit).',
        'Voorzetsels (in, met, van) en voegwoorden (en, maar, omdat) verbinden woorden en zinnen. Hetzelfde woord kan van woordsoort wisselen: in “het zingen” werkt een werkwoord als zelfstandig naamwoord.',
      ],
      ejemplo: {
        enunciado: 'Welke woordsoort is elk woord in “Het nieuwsgierige meisje las snel een boek”?',
        pasos: [
          { texto: '“meisje” en “boek” zijn zelfstandige naamwoorden; “nieuwsgierige” is een bijvoeglijk naamwoord dat zegt hoe het meisje is.' },
          { texto: '“las” is het werkwoord en “snel” een bijwoord van wijze, want het zegt iets over “las”; “het” en “een” zijn lidwoorden.' },
        ],
      },
      preguntas: [
        { p: 'Welke woordsoort noemt wezens, dingen of ideeën?', o: ['Het zelfstandig naamwoord', 'Het werkwoord', 'Het bijwoord', 'Het voorzetsel'], c: 0 },
        { p: 'Wat drukt een werkwoord uit?', o: ['Handelingen, toestanden of processen', 'Hoe een voorwerp eruitziet', 'Een precieze plaats', 'Het verband tussen twee zinnen'], c: 0 },
        { p: 'Wat is “enorm” in “een enorm huis”?', o: ['Een bijvoeglijk naamwoord', 'Een werkwoord', 'Een voornaamwoord', 'Een voegwoord'], c: 0 },
        { p: 'Wat doet een voornaamwoord?', o: ['Het vervangt een zelfstandig naamwoord', 'Het beschrijft een handeling', 'Het verbindt twee zinnen', 'Het geeft een precieze hoeveelheid aan'], c: 0 },
        { p: 'Wat is “heel” in “hij rent heel snel”?', o: ['Een bijwoord', 'Een zelfstandig naamwoord', 'Een bijvoeglijk naamwoord', 'Een werkwoord'], c: 0, x: '“heel” zegt iets over een ander bijwoord (“snel”): dat doet alleen een bijwoord.' },
        { p: 'Waarvoor dienen voegwoorden als “en”, “maar” of “omdat”?', o: ['Om woorden of zinnen te verbinden', 'Om voorwerpen te benoemen', 'Om handelingen uit te drukken', 'Om een plaats aan te geven'], c: 0 },
        { p: 'Welk van deze woorden is een abstract zelfstandig naamwoord?', o: ['Vreugde', 'Tafel', 'Rennen', 'Blauw'], c: 0, x: 'Het noemt een idee of gevoel, iets wat je niet kunt aanraken.' },
        { p: 'Kan een woord van woordsoort wisselen, afhankelijk van het gebruik?', o: ['Ja, bijvoorbeeld een werkwoord dat als zelfstandig naamwoord werkt', 'Nee, nooit', 'Alleen in poëzie', 'Alleen getallen'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'De zin: onderwerp en gezegde',
      teoria: [
        'Een zin is de kleinste eenheid met een volledige betekenis. Meestal bestaat hij uit het onderwerp, waarover iets gezegd wordt, en wat er over dat onderwerp gezegd wordt. De kern daarvan is het werkwoord: in de Nederlandse schoolgrammatica heten de werkwoorden samen het gezegde. Het onderwerp komt in getal en persoon overeen met de persoonsvorm.',
        'Daarnaast heeft een zin andere zinsdelen: het lijdend voorwerp ondergaat de handeling (“ik kocht brood”), het meewerkend voorwerp geeft aan aan wie of voor wie iets is (“ik gaf Anna een boek”) en bijwoordelijke bepalingen zeggen wanneer, waar, hoe of waarom (“gisteren”, “thuis”).',
        'Een enkelvoudige zin heeft één persoonsvorm; een samengestelde zin heeft er twee of meer, verbonden door voegwoorden of leestekens. Talen als het Spaans en het Italiaans laten het onderwerp vaak weg omdat de werkwoordsvorm het al verraadt. Het Nederlands doet dat normaal niet (“we lopen” en “zij lopen” hebben dezelfde vorm), dus het onderwerp staat er bijna altijd. Het valt vooral weg in de gebiedende wijs: “Kom binnen!”.',
      ],
      ejemplo: {
        enunciado: 'Ontleed: “Mijn broer stuurde zijn oma maandag een brief”.',
        pasos: [
          { texto: 'Onderwerp: “Mijn broer”. Gezegde: “stuurde”, de persoonsvorm en de kern van wat er over mijn broer gezegd wordt.' },
          { texto: 'Lijdend voorwerp: “een brief”; meewerkend voorwerp: “zijn oma”; bijwoordelijke bepaling van tijd: “maandag”.' },
        ],
      },
      preguntas: [
        { p: 'Wat is het onderwerp van een zin?', o: ['Wie of wat waarover iets gezegd wordt', 'Wat er over het onderwerp gezegd wordt', 'De plaats van de handeling', 'De werkwoordstijd'], c: 0 },
        { p: 'Wat is de kern van wat er over het onderwerp gezegd wordt?', o: ['Het werkwoord', 'Het zelfstandig naamwoord', 'Het bijvoeglijk naamwoord', 'Het lidwoord'], c: 0 },
        { p: 'Welk zinsdeel is “brood” in “Ik kocht brood”?', o: ['Lijdend voorwerp', 'Onderwerp', 'Meewerkend voorwerp', 'Bijwoordelijke bepaling van plaats'], c: 0 },
        { p: 'Wat geven bijwoordelijke bepalingen aan?', o: ['Wanneer, waar, hoe of waarom', 'Wie de handeling uitvoert', 'Wat de handeling ondergaat', 'Het geslacht van het woord'], c: 0 },
        { p: 'Wat is “aan Luuk” in “Ik gaf een cadeau aan Luuk”?', o: ['Meewerkend voorwerp', 'Lijdend voorwerp', 'Onderwerp', 'Naamwoordelijk deel van het gezegde'], c: 0 },
        { p: 'Hoeveel persoonsvormen heeft een enkelvoudige zin?', o: ['Eén', 'Geen', 'Twee', 'Drie of meer'], c: 0 },
        { p: 'Waar is het onderwerp in “Kom binnen!”?', o: ['Het is weggelaten: de aangesprokene, “jij”', 'Het is “binnen”', 'Het is geen zin', 'Het is “kom”'], c: 0 },
        { p: 'Het onderwerp en de persoonsvorm komen overeen in…', o: ['Getal en persoon', 'Kleur en grootte', 'Tijd en plaats', 'Lengte'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'De betekenis van woorden',
      teoria: [
        'Semantiek bestudeert betekenis. Synoniemen betekenen (bijna) hetzelfde (beginnen, starten); antoniemen het tegenovergestelde (koud, warm). Een polysemisch woord heeft meerdere betekenissen die met elkaar te maken hebben (“bank” om op te zitten en om geld te bewaren), en twee homoniemen klinken hetzelfde zonder dat ze iets met elkaar te maken hebben.',
        'Denotatie is de objectieve betekenis van een woord; connotatie is wat het oproept of suggereert. “Woning” en “thuis” verwijzen naar bijna hetzelfde, maar “thuis” roept warmte en familie op.',
        'Pragmatiek bestudeert betekenis in context. “Weet jij hoe laat het is?” vraagt niet of je het weet: het is een vraag naar de tijd. Ironie zegt het tegenovergestelde van wat je bedoelt en is alleen te begrijpen dankzij de context en de toon.',
      ],
      ejemplo: {
        enunciado: 'Iemand komt doorweekt binnen en zegt: “Wat een heerlijke dag!”. Wat bedoelt hij?',
        pasos: [
          { texto: 'Letterlijk prijst hij de dag, maar de context (hij is doorweekt) spreekt dat tegen.' },
          { texto: 'Het is ironie: hij bedoelt dat het een rotdag is. Dat verklaart de pragmatiek, niet het woordenboek.' },
        ],
      },
      preguntas: [
        { p: 'Wat zijn synoniemen?', o: ['Woorden met dezelfde of bijna dezelfde betekenis', 'Woorden met een tegengestelde betekenis', 'Woorden die hetzelfde klinken', 'Woorden uit een andere taal'], c: 0 },
        { p: 'Wat is een antoniem van “openen”?', o: ['Sluiten', 'Openmaken', 'Beginnen', 'Breken'], c: 0 },
        { p: 'Een woord met meerdere betekenissen die met elkaar te maken hebben is…', o: ['Polysemisch', 'Synoniem', 'Antoniem', 'Buitenlands'], c: 0 },
        { p: 'Wat is connotatie?', o: ['Wat een woord oproept of suggereert', 'De betekenis uit het woordenboek', 'Het aantal letters', 'De herkomst van het woord'], c: 0 },
        { p: 'Wat bestudeert de pragmatiek?', o: ['Betekenis in context', 'De klanken van een taal', 'De woordvolgorde', 'De spelling'], c: 0 },
        { p: 'Wat verwacht iemand die vraagt “Kun je het zout even aangeven?”', o: ['Dat je het zout aangeeft, niet dat je “ja, dat kan ik” zegt', 'Dat je uitlegt wat zout is', 'Dat je zegt of je van zout houdt', 'Niets'], c: 0, x: 'Het is een verzoek in de vorm van een vraag: de context bepaalt de betekenis.' },
        { p: 'Het tegenovergestelde zeggen van wat je bedoelt, zodat de ander het snapt, is…', o: ['Ironie', 'Synonymie', 'Een definitie', 'Een vertaling'], c: 0 },
        { p: '“Woning” en “thuis” verschillen vooral in…', o: ['Connotatie', 'Denotatie', 'Woordsoort', 'Getal'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'De literaire genres',
      teoria: [
        'Traditioneel wordt literatuur in drie grote genres verdeeld. Verhalend proza (epiek) vertelt een verhaal via een verteller (roman, kort verhaal, epos); lyriek drukt gevoelens en emoties uit, bijna altijd in verzen (gedicht, ode, sonnet); drama of toneel brengt het verhaal via de dialoog van personages en is bedoeld om opgevoerd te worden.',
        'Tegenwoordig wordt vaak het essay toegevoegd: een prozatekst waarin de schrijver op een persoonlijke manier over een onderwerp nadenkt. Poëzie is ingedeeld in versregels met ritme en soms rijm; proza loopt door tot het einde van de regel.',
        'Elk verhaal heeft een verteller, en dat is niet de schrijver. Hij kan in de ik-vorm vertellen, als hoofdpersoon of getuige, of in de hij-vorm; een alwetende verteller weet alles, zelfs wat de personages denken. De volgorde van de gebeurtenissen kan worden doorbroken met sprongen terug (flashback) of vooruit.',
      ],
      ejemplo: {
        enunciado: 'Een tekst begint zo: “Die ochtend wist ik nog niet dat mijn leven zou veranderen”. Welk genre en welke verteller?',
        pasos: [
          { texto: 'Er wordt een verhaal verteld: het is verhalend proza.' },
          { texto: 'De tekst gebruikt “ik” en de verteller beleeft het zelf: een ik-verteller, die ook de hoofdpersoon is.' },
        ],
      },
      preguntas: [
        { p: 'Welk genre drukt vooral gevoelens uit, vaak in verzen?', o: ['Lyriek', 'Verhalend proza', 'Drama', 'Journalistiek'], c: 0 },
        { p: 'Welk genre is bedoeld om opgevoerd te worden?', o: ['Drama of toneel', 'Lyriek', 'Het essay', 'De roman'], c: 0 },
        { p: 'De roman en het korte verhaal horen bij…', o: ['Verhalend proza', 'Lyriek', 'Drama', 'Retoriek'], c: 0 },
        { p: 'Wat is een essay?', o: ['Een prozatekst die over een onderwerp nadenkt', 'Een gedicht van veertien regels', 'Een kort toneelstuk', 'Een nieuwsbericht'], c: 0 },
        { p: 'Is de verteller hetzelfde als de schrijver?', o: ['Nee, het is een stem die de schrijver bedenkt', 'Ja, altijd', 'Alleen in romans', 'Alleen in de ik-vorm'], c: 0 },
        { p: 'Wat weet een alwetende verteller?', o: ['Alles, zelfs wat de personages denken', 'Alleen wat hij ziet', 'Niets over het einde', 'Alleen zijn eigen leven'], c: 0 },
        { p: 'Wat is een flashback?', o: ['Een sprong terug in de tijd van het verhaal', 'Een rijm', 'Een soort toneel', 'Het einde van een verhaal'], c: 0 },
        { p: 'Wat onderscheidt poëzie van proza?', o: ['Ze is ingedeeld in versregels met ritme', 'Ze is altijd langer', 'Ze heeft geen woorden', 'Ze wordt alleen in het nieuws gebruikt'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Stijlfiguren',
      teoria: [
        'Stijlfiguren gebruiken taal op een bijzondere manier, om haar mooier of expressiever te maken. Een vergelijking brengt twee dingen met elkaar in verband via een verbindingswoord (“je ogen zijn als de zee”); een metafoor stelt ze gelijk zonder dat woord (“je ogen zijn de zee”).',
        'Personificatie geeft menselijke eigenschappen aan dingen of dieren (“de wind fluisterde”); een hyperbool overdrijft (“ik heb het je al duizend keer gezegd”); een anafoor herhaalt woorden aan het begin van verschillende versregels of zinnen voor ritme en nadruk.',
        'Alliteratie herhaalt klanken (“met man en macht”); een antithese zet tegengestelde ideeën tegenover elkaar (“zo kort is de liefde, en zo lang het vergeten”). Je vindt ze niet alleen in poëzie: ook in reclame, toespraken en gewone gesprekken.',
      ],
      ejemplo: {
        enunciado: 'Welke stijlfiguur zit er in “De stad sliep onder de regen”?',
        pasos: [
          { texto: 'Slapen is iets wat levende wezens doen, geen steden.' },
          { texto: 'Er wordt een menselijke handeling aan een ding toegeschreven: het is personificatie.' },
        ],
      },
      preguntas: [
        { p: '“Je tanden zijn parels” is…', o: ['Een metafoor', 'Een vergelijking', 'Een hyperbool', 'Een anafoor'], c: 0 },
        { p: '“Zo snel als de bliksem” is…', o: ['Een vergelijking', 'Een metafoor', 'Een personificatie', 'Een antithese'], c: 0, x: 'Er staat een verbindingswoord (“als”): het vergelijkt zonder gelijk te stellen.' },
        { p: '“De zon lachte ons toe” is…', o: ['Een personificatie', 'Een hyperbool', 'Een alliteratie', 'Een vergelijking'], c: 0 },
        { p: '“Ik sterf van de honger” is…', o: ['Een hyperbool', 'Een metafoor', 'Een anafoor', 'Een antithese'], c: 0 },
        { p: 'Woorden herhalen aan het begin van verschillende versregels heet…', o: ['Anafoor', 'Hyperbool', 'Vergelijking', 'Ironie'], c: 0 },
        { p: 'Wat is een antithese?', o: ['Tegengestelde ideeën tegenover elkaar zetten', 'Overdrijven', 'Klanken herhalen', 'Vergelijken met “als”'], c: 0 },
        { p: 'Het herhalen van klanken voor effect heet…', o: ['Alliteratie', 'Metafoor', 'Personificatie', 'Flashback'], c: 0 },
        { p: 'Waar kom je stijlfiguren tegen?', o: ['In poëzie, reclame en alledaagse taal', 'Alleen in oude gedichten', 'Alleen in woordenboeken', 'Alleen in het theater'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Grote werken uit de literatuur',
      teoria: [
        'De oudste geschreven literatuur die bewaard is gebleven, is het Gilgamesj-epos uit Mesopotamië. In het oude Griekenland legden de Ilias en de Odyssee, toegeschreven aan Homerus, de modellen van het epos vast. In Japan schreef Murasaki Shikibu rond het jaar 1000 Het verhaal van Genji, dat vaak de eerste roman wordt genoemd.',
        'In de middeleeuwen schreef Dante de Goddelijke Komedie, een reis door de hel, het vagevuur en het paradijs. Begin zeventiende eeuw publiceerde Cervantes Don Quichot, de basis van de moderne roman, en schreef Shakespeare tragedies als Hamlet.',
        'De negentiende eeuw bracht de grote realistische roman (Jane Austen, Tolstoj, Dostojevski) en de twintigste eeuw vernieuwde die met nieuwe technieken: de innerlijke monoloog of het magisch realisme van Honderd jaar eenzaamheid van Gabriel García Márquez. Vertalingen lezen opent de literatuur van de hele wereld.',
      ],
      ejemplo: {
        enunciado: 'Waarom wordt gezegd dat Don Quichot de moderne roman inluidt?',
        pasos: [
          { texto: 'Het boek combineert een parodie op ridderromans met complexe personages die in de loop van het verhaal veranderen.' },
          { texto: 'Het speelt met het vertellen zelf en met verschillende gezichtspunten, iets wat latere romans zouden overnemen.' },
        ],
      },
      preguntas: [
        { p: 'Wat is het oudste literaire werk dat bewaard is gebleven?', o: ['Het Gilgamesj-epos', 'De Ilias', 'Don Quichot', 'Hamlet'], c: 0 },
        { p: 'Aan wie worden de Ilias en de Odyssee toegeschreven?', o: ['Aan Homerus', 'Aan Dante', 'Aan Cervantes', 'Aan Tolstoj'], c: 0 },
        { p: 'Wie schreef Het verhaal van Genji?', o: ['Murasaki Shikibu', 'Confucius', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'Waar gaat de Goddelijke Komedie over?', o: ['Een reis door hel, vagevuur en paradijs', 'De avonturen van een gekke ridder', 'De Trojaanse Oorlog', 'Een prins die zijn vader wreekt'], c: 0 },
        { p: 'Wie schreef Don Quichot?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet is een tragedie van…', o: ['William Shakespeare', 'Homerus', 'Murasaki Shikibu', 'Fjodor Dostojevski'], c: 0 },
        { p: 'Met welke stroming wordt Honderd jaar eenzaamheid verbonden?', o: ['Het magisch realisme', 'De romantiek', 'Het Griekse epos', 'Het absurde toneel'], c: 0 },
        { p: 'Welk soort roman overheerste in de negentiende eeuw?', o: ['De realistische roman', 'De ridderroman', 'Het epos', 'De graphic novel'], c: 0 },
      ],
      fechas: [
        { t: 'Babylonische versie van het Gilgamesj-epos', a: -1800 },
        { t: 'De Ilias', a: -750 },
        { t: 'Het verhaal van Genji', a: 1008 },
        { t: 'Goddelijke Komedie', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Don Quichot (eerste deel)', a: 1605 },
        { t: 'Trots en vooroordeel', a: 1813 },
        { t: 'Oorlog en vrede', a: 1869 },
        { t: 'Honderd jaar eenzaamheid', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Tekstsoorten en register',
      teoria: [
        'Naar hun doel kunnen teksten verhalend zijn (ze vertellen gebeurtenissen), beschrijvend (ze zeggen hoe iets is), informatief (ze lichten in of leggen uit, zoals een schoolboek), betogend (ze verdedigen een mening) of instruerend (ze geven stappen, zoals een recept).',
        'Een goede tekst is samenhangend: alle delen draaien op een zinvolle manier om één onderwerp, en de zinnen zijn goed verbonden met signaalwoorden (“bovendien”, “echter”, “dus”) en met verwijswoorden die herhaling voorkomen.',
        'Register is de mate van formaliteit: je schrijft een vriend niet zoals je een sollicitatiebrief schrijft. Je aanpassen aan de lezer, het doel en de situatie is net zo belangrijk als spelling.',
      ],
      ejemplo: {
        enunciado: 'Een tekst zegt: “Verwarm eerst de oven voor; meng daarna de bloem met de eieren”. Welke tekstsoort is dit?',
        pasos: [
          { texto: 'De tekst geeft stappen in een vaste volgorde om iets te doen.' },
          { texto: 'Het is een instruerende tekst; “eerst” en “daarna” zijn signaalwoorden van volgorde die voor samenhang zorgen.' },
        ],
      },
      preguntas: [
        { p: 'Een handleiding is een … tekst.', o: ['Instruerende', 'Verhalende', 'Lyrische', 'Betogende'], c: 0 },
        { p: 'Wat doet een betogende tekst?', o: ['Hij verdedigt een mening met argumenten', 'Hij vertelt een sprookje', 'Hij beschrijft een landschap', 'Hij geeft de stappen van een recept'], c: 0 },
        { p: 'Een encyclopedieartikel dat fotosynthese uitlegt, is…', o: ['Informatief', 'Verhalend', 'Instruerend', 'Dramatisch'], c: 0 },
        { p: 'Wat betekent het dat de zinnen van een tekst samenhangen?', o: ['Dat ze goed met elkaar verbonden zijn', 'Dat de tekst heel lang is', 'Dat hij een titel heeft', 'Dat hij moeilijke woorden gebruikt'], c: 0 },
        { p: 'Wanneer is een tekst inhoudelijk samenhangend?', o: ['Als alles op een zinvolle manier om één onderwerp draait', 'Als hij rijmt', 'Als hij geen signaalwoorden heeft', 'Als hij alleen korte zinnen gebruikt'], c: 0 },
        { p: 'Welk van deze woorden is een signaalwoord van tegenstelling?', o: ['Echter', 'Bovendien', 'Eerst', 'Bijvoorbeeld'], c: 0 },
        { p: 'Wat is register?', o: ['De mate van formaliteit van taal', 'Een woordenlijst', 'De lettergrootte', 'De taal van de tekst'], c: 0 },
        { p: 'Welk register past bij een sollicitatiebrief?', o: ['Formeel', 'Informeel met grapjes', 'Met chatafkortingen', 'Maakt niet uit'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Argumenteren en drogredenen herkennen',
      teoria: [
        'Argumenteren is een idee, het standpunt, verdedigen met redenen of argumenten: feiten, voorbeelden, de mening van deskundigen of oorzaak-gevolgrelaties. Een goed betoog presenteert het standpunt, onderbouwt het, weerlegt tegenargumenten en sluit af met een conclusie.',
        'Een drogreden is een redenering die geldig lijkt, maar het niet is. De persoonlijke aanval (ad hominem) bekritiseert de persoon in plaats van zijn argument; de stropop verdraait het standpunt van de ander om het makkelijk te kunnen weerleggen; het vals dilemma biedt maar twee keuzes terwijl er meer zijn.',
        'Andere veelvoorkomende drogredenen: een beroep doen op de meerderheid (“iedereen doet het”) of op een autoriteit die geen deskundige is op dat gebied, of het hellend vlak, dat zonder bewijs aanneemt dat er een keten van rampzalige gevolgen komt. Wie ze herkent, discussieert beter en laat zich minder snel manipuleren.',
      ],
      ejemplo: {
        enunciado: '“Luister maar niet naar zijn plan voor het openbaar vervoer: hij kan zich niet eens fatsoenlijk kleden.” Welke drogreden is dit?',
        pasos: [
          { texto: 'Het plan zelf wordt niet besproken, wel een eigenschap van degene die het voorstelt.' },
          { texto: 'Het is een persoonlijke aanval (ad hominem): hoe iemand zich kleedt, zegt niets over de kwaliteit van het plan.' },
        ],
      },
      preguntas: [
        { p: 'Wat is het standpunt in een betoog?', o: ['Het idee dat verdedigd wordt', 'De titel', 'Altijd de eerste zin', 'Een getal'], c: 0 },
        { p: 'Wat is een drogreden?', o: ['Een redenering die geldig lijkt maar het niet is', 'Een onjuist feit', 'Een stijlfiguur', 'Een retorische vraag'], c: 0 },
        { p: 'De persoon bekritiseren in plaats van zijn argument is…', o: ['Ad hominem', 'Stropop', 'Vals dilemma', 'Hellend vlak'], c: 0 },
        { p: '“Je bent voor me of tegen me” is…', o: ['Een vals dilemma', 'Een ad hominem', 'Een beroep op autoriteit', 'Een geldig argument'], c: 0 },
        { p: 'Het standpunt van de ander verdraaien om het makkelijk te weerleggen is…', o: ['De stropop', 'Het hellend vlak', 'Ironie', 'Een anafoor'], c: 0 },
        { p: '“Als we dit toestaan, wordt het straks één grote chaos”, zonder bewijs, is…', o: ['Hellend vlak', 'Ad hominem', 'Stropop', 'Vergelijking'], c: 0 },
        { p: '“Het moet wel waar zijn, want veel mensen geloven het” doet een beroep op…', o: ['De meerderheid', 'De logica', 'De feiten', 'De eigen ervaring'], c: 0 },
        { p: 'Wat doet een goede debater met tegenargumenten?', o: ['Hij weerlegt ze', 'Hij negeert ze', 'Hij valt degene aan die ze geeft', 'Hij begint over iets anders'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'Het nieuwsbericht en de journalistiek',
      teoria: [
        'Een nieuwsbericht informeert over een actuele en relevante gebeurtenis. Het beantwoordt zes basisvragen: wat, wie, wanneer, waar, hoe en waarom. Het heeft een kop, een lead (de eerste alinea, met de kern) en een romp met de details.',
        'Het volgt de omgekeerde piramide: het belangrijkste komt eerst en de details daarna, zodat de lezer de kern kent, ook als hij halverwege stopt. Maak onderscheid tussen informatie (controleerbare feiten) en opinie (commentaren, columns).',
        'Goede journalistiek vergelijkt bronnen en controleert de feiten. Twijfel je aan een bericht, kijk dan wie het publiceert, wat de datum is, of andere media het bevestigen en of de kop klopt met de inhoud: sensationele koppen draaien meer om klikken dan om informeren.',
      ],
      ejemplo: {
        enunciado: 'Je krijgt een alarmerend bericht zonder bron met de oproep “deel dit nu!”. Wat doe je?',
        pasos: [
          { texto: 'Wantrouw de haast en het ontbreken van een bron: dat zijn typische kenmerken van desinformatie.' },
          { texto: 'Zoek het op bij betrouwbare media of factcheckers voordat je het deelt.' },
        ],
      },
      preguntas: [
        { p: 'Welke vragen beantwoordt een nieuwsbericht?', o: ['Wat, wie, wanneer, waar, hoe en waarom', 'Alleen wat en wanneer', 'Alleen de mening van de schrijver', 'Geen bepaalde'], c: 0 },
        { p: 'Wat is de omgekeerde piramide?', o: ['Het belangrijkste vooraan zetten', 'De conclusie vooraan en de kop achteraan zetten', 'In versvorm schrijven', 'Op alfabetische volgorde zetten'], c: 0 },
        { p: 'Wat is de lead?', o: ['De eerste alinea, met de kern', 'De foto op de voorpagina', 'De naam van de krant', 'De laatste regel'], c: 0 },
        { p: 'Een column met de visie van de schrijver is…', o: ['Een opiniestuk', 'Een nieuwsbericht', 'Een advertentie', 'Een interview'], c: 0 },
        { p: 'Wat doet een goede journalist met feiten?', o: ['Hij controleert ze en vergelijkt bronnen', 'Hij verzint ze als ze ontbreken', 'Hij neemt de eerste over die hij ziet', 'Hij overdrijft ze'], c: 0 },
        { p: 'Wat is een teken van mogelijke desinformatie?', o: ['Haast om te delen en geen enkele bron', 'Meerdere bronnen die overeenkomen', 'Duidelijke datum en auteur', 'Een rustige toon'], c: 0 },
        { p: 'Waar gaat het sensationele koppen vooral om?', o: ['Om klikken, meer dan om informeren', 'Om nauwkeurig informeren', 'Om de tekst goed samenvatten', 'Om bronnen noemen'], c: 0 },
        { p: 'Waarom helpt de omgekeerde piramide de lezer?', o: ['Hij kent de kern, ook als hij stopt met lezen', 'Hij moet wel tot het einde lezen', 'Het onderwerp blijft verborgen', 'Hij hoort het einde pas als laatste'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'De bouwstenen van elke boodschap: woordsoorten, hoe een zin in elkaar zit en hoe betekenis verandert met de context.',
      errores: [
        'Het bijvoeglijk naamwoord (zegt hoe iets is) verwarren met het bijwoord (zegt iets over een werkwoord of bijvoeglijk naamwoord), ook al hebben ze in het Nederlands vaak dezelfde vorm.',
        'Het onderwerp altijd vooraan zoeken: na een ander zinsdeel vooraan staat het achter de persoonsvorm (“Morgen komt Anna”).',
        'Alleen de letterlijke betekenis lezen: context en toon kunnen veranderen wat iemand bedoelt.',
      ],
      consejo: 'Zoek het onderwerp door de zin in het meervoud of enkelvoud te zetten: het zinsdeel dat met de persoonsvorm mee verandert, is het onderwerp.',
    },
    literatura: {
      intro: 'De genres, de stijlfiguren waarmee literatuur geschreven wordt en een aantal werken die het kennen waard zijn, van Gilgamesj tot de twintigste eeuw.',
      errores: [
        'Denken dat de verteller de schrijver is: het is een stem die de schrijver bedenkt.',
        'Metafoor en vergelijking door elkaar halen: een vergelijking heeft een verbindingswoord als “als”.',
        'Denken dat stijlfiguren alleen in gedichten staan: ze zitten ook in reclame en toespraken.',
      ],
      consejo: 'Onderstreep tijdens het lezen één stijlfiguur per bladzijde en bedenk welk effect de schrijver ermee zoekt.',
    },
    comunicacion: {
      intro: 'Hoe je schrijft met een duidelijk doel, een idee verdedigt zonder trucs en het nieuws kritisch leest.',
      errores: [
        'In elke situatie hetzelfde schrijven: het register moet bij de lezer passen.',
        'De persoon aanvallen in plaats van op zijn argument in te gaan.',
        'Een bericht delen op basis van de kop, zonder het te lezen of de bron te controleren.',
      ],
      consejo: 'Vraag je af voordat je iets deelt: wie zegt het, wanneer, en bevestigt een andere bron het?',
    },
  },
}
