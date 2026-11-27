import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'De geest: aandacht en geheugen',
    desarrollo: 'Ontwikkeling en persoonlijkheid',
    bienestar: 'Emoties en mentale gezondheid',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Waarneming en aandacht',
      teoria: [
        'Waarnemen is niet de werkelijkheid opnemen zoals een camera: de hersenen interpreteren wat bij de zintuigen binnenkomt met wat ze al weten. Daarom bestaan optische illusies en daarom kunnen twee mensen hetzelfde anders zien.',
        'Aandacht is beperkt: we kiezen wat we verwerken en laten bijna al het andere weg. In het beroemde experiment met de onzichtbare gorilla zag de helft van de mensen die balpasses telden iemand in een gorillapak niet door het beeld lopen (onoplettendheidsblindheid).',
        'Meerdere dingen tegelijk doen (‘multitasken’) is eigenlijk heen en weer springen, en elke sprong kost tijd en fouten. Om je te concentreren beperk je afleiding en werk je in blokken met één taak.',
      ],
      ejemplo: {
        enunciado: 'Waarom is appen tijdens het rijden gevaarlijk, ook al is het ‘maar een paar seconden’?',
        pasos: [{ texto: 'Aandacht is beperkt: terwijl je leest of typt, verwerk je veel van wat er op de weg gebeurt niet meer.' }, { texto: 'Terugschakelen naar het rijden kost extra reactietijd, net wanneer je misschien moet remmen.' }],
      },
      preguntas: [
        { p: 'Wat laat een optische illusie zien?', o: ['Dat de hersenen interpreteren wat we zien', 'Dat onze ogen kapot zijn', 'Dat licht gekleurd is', 'Dat het geheugen perfect is'], c: 0 },
        { p: 'Wat liet het experiment met de ‘onzichtbare gorilla’ zien?', o: ['We kunnen iets duidelijks missen als onze aandacht ergens anders is', 'Gorilla’s zijn moeilijk te zien', 'Zien wordt beter door oefening', 'Iedereen ziet hetzelfde'], c: 0 },
        { p: 'Wat gebeurt er echt bij ‘multitasken’?', o: ['We springen tussen taken, met verlies van tijd en meer fouten', 'We doen twee dingen tegelijk zonder kosten', 'De concentratie stijgt', 'Het geheugen verdubbelt'], c: 0 },
        { p: 'Aandacht is…', o: ['Een beperkte hulpbron', 'Oneindig', 'Op elk moment gelijk', 'Hetzelfde als geheugen'], c: 0 },
        { p: 'Wat helpt om je te concentreren?', o: ['Afleiding beperken en één taak tegelijk doen', 'Veel tabbladen open hebben', 'Elke minuut op je telefoon kijken', 'Minder slapen'], c: 0 },
        { p: 'Waarnemen is…', o: ['De informatie van de zintuigen interpreteren', 'De werkelijkheid precies opnemen', 'Je het verleden herinneren', 'Je de toekomst voorstellen'], c: 0 },
        { p: 'Hoe heet het als je iets zichtbaars niet opmerkt omdat je aandacht elders is?', o: ['Onoplettendheidsblindheid', 'Kleurenblindheid', 'Bijziendheid', 'Geheugenverlies'], c: 0 },
        { p: 'Waarom kunnen twee mensen dezelfde scène anders waarnemen?', o: ['Omdat elk brein haar met eigen ervaringen interpreteert', 'Omdat een van beiden liegt', 'Omdat het licht van kleur verandert', 'Omdat maar één van beiden goed ziet'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Hoe het geheugen werkt',
      teoria: [
        'Het geheugen heeft drie stappen: inprenten (de informatie binnenkrijgen), opslaan (bewaren) en ophalen (tevoorschijn halen als het nodig is). Mislukt een van de drie, dan ervaren we dat als ‘vergeten’.',
        'Het werkgeheugen houdt maar heel weinig tegelijk vast, zo’n 4 tot 7 dingen, een paar seconden lang: daarom is een lang telefoonnummer lastig te onthouden en helpt het om het in blokjes te verdelen. Het langetermijngeheugen is daarentegen enorm en gaat jaren mee.',
        'Hermann Ebbinghaus beschreef de vergeetcurve: wat je net geleerd hebt, verdwijnt in het begin heel snel als je het niet herhaalt. Herinneren is geen opname afspelen: we reconstrueren, en daarom kunnen herinneringen veranderen of zelfs vals zijn.',
      ],
      ejemplo: {
        enunciado: 'Waarom is 55 123 4567 makkelijker te onthouden dan 551234567?',
        pasos: [{ texto: 'Het werkgeheugen houdt weinig elementen tegelijk vast.' }, { texto: 'Groeperen maakt van negen cijfers drie ‘pakketjes’, die beter passen.' }],
      },
      preguntas: [
        { p: 'Wat zijn de drie stappen van het geheugen?', o: ['Inprenten, opslaan en ophalen', 'Zien, horen en voelen', 'Lezen, schrijven en tellen', 'Slapen, dromen en wakker worden'], c: 0 },
        { p: 'Hoeveel elementen houdt het werkgeheugen ongeveer vast?', o: ['Zo’n 4 tot 7', 'Zo’n 100', 'Maar één', 'Oneindig veel'], c: 0 },
        { p: 'Wat beschrijft de vergeetcurve van Ebbinghaus?', o: ['Nieuwe dingen vergeten we heel snel als we ze niet herhalen', 'We vergeten nooit iets', 'Met de jaren onthouden we beter', 'Vergeten gaat lineair'], c: 0 },
        { p: 'Waarom helpt het om een nummer in blokjes te verdelen?', o: ['Het vermindert het aantal dingen dat je moet vasthouden', 'Het maakt het langer', 'Het verandert de cijfers', 'Het activeert het zien'], c: 0 },
        { p: 'Je iets herinneren is…', o: ['Het reconstrueren, en het kan veranderen', 'Een exacte opname afspelen', 'Onmogelijk na een jaar', 'Hetzelfde als waarnemen'], c: 0 },
        { p: 'Hoe heet het geheugen dat jaren meegaat en enorm groot is?', o: ['Langetermijngeheugen', 'Werkgeheugen', 'Zintuiglijk geheugen', 'RAM-geheugen'], c: 0 },
        { p: 'Kunnen valse herinneringen bestaan?', o: ['Ja, omdat het geheugen reconstrueert', 'Nee, het geheugen is exact', 'Alleen in dromen', 'Alleen bij kinderen'], c: 0 },
        { p: 'Je kunt niet op een naam komen die je kent. Welke stap gaat mis?', o: ['Het ophalen', 'Het inprenten', 'De waarneming', 'De aandacht'], c: 0, x: 'De informatie is opgeslagen, maar je krijgt haar niet tevoorschijn: het bekende ‘het ligt op het puntje van mijn tong’.' },
      ],
    },
    'psi-aprender': {
      titulo: 'Beter leren',
      teoria: [
        'Herlezen en markeren geven het gevoel dat je het kent, maar helpen weinig. Wat het best werkt, is ophaaloefening: het boek dichtdoen en proberen het je te herinneren, of vragen beantwoorden, zoals in deze rondes.',
        'Gespreid herhalen benut de vergeetcurve: herhalen net wanneer je begint te vergeten, met steeds langere tussenpozen (1 dag, 2, 4, 8…), zet het geleerde vast met minder totale moeite. Dat doet de ‘Herhaling van vandaag’ in deze app.',
        'Het helpt ook om onderwerpen af te wisselen in plaats van er één achter elkaar te leren, het geleerde in je eigen woorden uit te leggen en goed te slapen: tijdens de slaap wordt het geheugen vastgezet. Fouten maken tijdens het oefenen is geen falen: het hoort bij leren.',
      ],
      formula: 'herhaling n = 1 + 2 + 4 + … (n tussenpozen)',
      ejemplo: {
        enunciado: 'Je leert vandaag en herhaalt met tussenpozen die verdubbelen: 1, 2, 4 dagen. Op welke dag valt de derde herhaling?',
        pasos: [{ texto: 'Tel de tussenpozen op: $1 + 2 + 4$.' }, { texto: 'De derde herhaling valt $7$ dagen na het leren.' }],
      },
      preguntas: [
        { p: 'Welke leertechniek werkt aantoonbaar het best?', o: ['Ophaaloefening', 'Vaak herlezen', 'Alles markeren', 'De tekst overschrijven'], c: 0 },
        { p: 'Wat is gespreid herhalen?', o: ['Herhalen met steeds langere tussenpozen', 'Alles de avond ervoor leren', 'Elk uur herhalen', 'Nooit herhalen'], c: 0 },
        { p: 'Waarom geeft herlezen een vals gevoel dat je het kent?', o: ['Omdat herkennen niet hetzelfde is als herinneren', 'Omdat het je ogen vermoeit', 'Omdat de tekst verandert', 'Omdat het heel traag is'], c: 0 },
        { p: 'Wat levert goed slapen op voor het leren?', o: ['Het zet het geheugen vast', 'Het wist wat je geleerd hebt', 'Niets', 'Alleen lichamelijke rust'], c: 0 },
        { p: 'Wat is afwisselen bij het leren?', o: ['Onderwerpen of soorten opgaven mengen', 'Eén onderwerp per week leren', 'Met muziek leren', 'Met de hand aantekeningen maken'], c: 0 },
        { p: 'Welke rol spelen fouten bij het oefenen?', o: ['Ze horen bij het leren', 'Ze bewijzen dat je het niet kunt', 'Je moet ze altijd vermijden', 'Ze maken niets uit'], c: 0 },
        { p: 'Met tussenpozen van 1, 2 en 4 dagen: wanneer valt de derde herhaling?', o: ['Na 7 dagen', 'Na 4 dagen', 'Na 3 dagen', 'Na 8 dagen'], c: 0 },
        { p: 'Wat helpt om een onderwerp te begrijpen en te onthouden?', o: ['Het in je eigen woorden uitleggen', 'Het uit het hoofd leren zonder het te snappen', 'Het één keer zachtjes lezen', 'Er even naar kijken'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'De ontwikkeling in de kindertijd',
      teoria: [
        'Jean Piaget stelde dat kinderen hun denken in stadia opbouwen: sensomotorisch (0–2 jaar, leren via de zintuigen en beweging), preoperationeel (2–7, taal en fantasiespel), concreet-operationeel (7–11, logica met echte voorwerpen) en formeel-operationeel (vanaf 12, abstract denken).',
        'Een mijlpaal van het eerste stadium is objectpermanentie: begrijpen dat iets blijft bestaan ook als je het niet ziet. Lev Vygotski benadrukte de rol van anderen: met de juiste hulp lukt een kind wat het alleen nog niet kan (de zone van de naaste ontwikkeling).',
        'Gehechtheid, de band met wie voor het kind zorgt, geeft het een veilige basis om vanuit te ontdekken. Spelen is geen tijdverspilling: zo oefenen kinderen lichamelijke, sociale en taalvaardigheden.',
      ],
      ejemplo: {
        enunciado: 'Een baby van 5 maanden zoekt niet meer naar een speeltje als je het onder een deken verstopt. Wat zegt dat?',
        pasos: [{ texto: 'De baby heeft nog geen objectpermanentie.' }, { texto: 'Tegen het einde van het eerste jaar gaat hij de deken optillen om het te zoeken.' }],
      },
      preguntas: [
        { p: 'Wie stelde de stadia van de cognitieve ontwikkeling voor?', o: ['Jean Piaget', 'Sigmund Freud', 'Ivan Pavlov', 'Carl Rogers'], c: 0 },
        { p: 'Wat is objectpermanentie?', o: ['Begrijpen dat iets bestaat ook als je het niet ziet', 'Alle speeltjes onthouden', 'Voorwerpen nooit loslaten', 'Voorwerpen kunnen tellen'], c: 0 },
        { p: 'In welk stadium verschijnt volgens Piaget abstract denken?', o: ['Formeel-operationeel', 'Sensomotorisch', 'Preoperationeel', 'Concreet-operationeel'], c: 0 },
        { p: 'Wat is Vygotski’s zone van de naaste ontwikkeling?', o: ['Wat een kind met hulp kan, maar nog niet alleen', 'Het deel van de hersenen dat groeit', 'De leeftijd om naar school te gaan', 'De plek waar het speelt'], c: 0 },
        { p: 'Wat biedt veilige gehechtheid?', o: ['Een veilige basis om vanuit te ontdekken', 'Afhankelijkheid voor altijd', 'Angst voor vreemden', 'Niets belangrijks'], c: 0 },
        { p: 'Waarvoor dient spelen in de kindertijd?', o: ['Om lichamelijke, sociale en taalvaardigheden te oefenen', 'Alleen om te vermaken', 'Om tijd te verspillen', 'Als vervanging van slaap'], c: 0 },
        { p: 'Wat kenmerkt het sensomotorische stadium (0–2 jaar)?', o: ['Leren via de zintuigen en beweging', 'Redeneren met hypotheses', 'Lezen en schrijven', 'Rekenen'], c: 0 },
        { p: 'Wat benadrukte Vygotski bij de ontwikkeling?', o: ['De rol van anderen en de cultuur', 'Alleen de genen', 'Alleen voeding', 'De geboortevolgorde'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'Persoonlijkheid',
      teoria: [
        'Persoonlijkheid is het vrij stabiele patroon van denken, voelen en handelen van een persoon. Het meest gebruikte model in onderzoek is de ‘Big Five’: openheid voor ervaringen, consciëntieusheid, extraversie, vriendelijkheid en neuroticisme (emotionele instabiliteit).',
        'Elke eigenschap is een continuüm, geen hokje: bijna iedereen zit ergens in het midden. Persoonlijkheid ontstaat uit een mix van genen en ervaring, en hoewel ze vrij stabiel is, verandert ze geleidelijk in de loop van het leven.',
        'Populaire tests die je in vaste ‘types’ indelen, hebben weinig wetenschappelijke basis. En de context telt: wie op een feest gereserveerd is, kan met vrienden heel spraakzaam zijn.',
      ],
      ejemplo: {
        enunciado: 'Iemand probeert graag nieuw eten, reist graag en houdt van kunst. Op welke eigenschap scoort deze persoon hoog?',
        pasos: [{ texto: 'Ze wordt aangetrokken door wat nieuw en anders is.' }, { texto: 'Dat is openheid voor ervaringen, een van de Big Five.' }],
      },
      preguntas: [
        { p: 'Welk persoonlijkheidsmodel wordt in onderzoek het meest gebruikt?', o: ['De Big Five', 'De sterrenbeelden', 'De vier temperamenten', 'De bloedgroepen'], c: 0 },
        { p: 'Welke hoort NIET bij de Big Five?', o: ['Intelligentie', 'Extraversie', 'Vriendelijkheid', 'Consciëntieusheid'], c: 0 },
        { p: 'Wat meet neuroticisme?', o: ['De neiging tot emotionele instabiliteit', 'Intelligentie', 'Lichaamskracht', 'Creativiteit'], c: 0 },
        { p: 'Persoonlijkheidseigenschappen zijn…', o: ['Continu: bijna iedereen zit in het midden', 'Vaste hokjes', 'Bij iedereen gelijk', 'Niet te meten'], c: 0 },
        { p: 'Waar komt persoonlijkheid vandaan?', o: ['Uit een mix van genen en ervaring', 'Alleen uit de genen', 'Alleen uit de opvoeding', 'Uit de geboortemaand'], c: 0 },
        { p: 'Verandert persoonlijkheid met de jaren?', o: ['Ja, geleidelijk', 'Nooit', 'Elke week', 'Alleen in de kindertijd'], c: 0 },
        { p: 'Iemand die georganiseerd, punctueel en standvastig is, scoort hoog op…', o: ['Consciëntieusheid', 'Neuroticisme', 'Extraversie', 'Openheid'], c: 0 },
        { p: 'Hoeveel wetenschappelijke basis hebben tests die in vaste ‘types’ indelen?', o: ['Weinig', 'Volledig', 'Evenveel als een bloedtest', 'Geen verschil met de Big Five'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'De geest in een groep',
      teoria: [
        'Sociale psychologie bestudeert hoe anderen beïnvloeden wat we denken en doen. In de experimenten van Solomon Asch gaven veel mensen een duidelijk fout antwoord over de lengte van lijnen, alleen omdat de groep dat deed (conformisme).',
        'In de jaren zestig liet Stanley Milgram zien dat veel mensen de bevelen van een autoriteit opvolgden, ook als ze dachten iemand pijn te doen. Het omstandereffect verklaart dat hoe meer mensen een noodgeval zien, hoe kleiner de kans dat iemand helpt: iedereen wacht tot een ander iets doet.',
        'Ons denken heeft kortere wegen met denkfouten: de bevestigingsbias laat ons zoeken naar wat bevestigt wat we al geloven, en de attributiefout laat ons bij anderen het karakter en bij onszelf de omstandigheden de schuld geven. Ze kennen helpt om ze te corrigeren.',
      ],
      ejemplo: {
        enunciado: 'Iemand valt flauw op een drukke straat en niemand gaat ernaartoe. Wat verklaart dat en wat doe je?',
        pasos: [{ texto: 'Dat is het omstandereffect: de verantwoordelijkheid verspreidt zich over velen.' }, { texto: 'Doorbreek het door in actie te komen en een specifieke persoon om hulp te vragen: ‘Jij, met het blauwe overhemd, bel het noodnummer’.' }],
      },
      preguntas: [
        { p: 'Wat lieten de experimenten van Asch zien?', o: ['Groepsdruk kan ons een fout antwoord laten geven', 'In een groep zie je slechter', 'Lijnen misleiden', 'Mensen spreken altijd de waarheid'], c: 0 },
        { p: 'Wat bestudeerde Milgram?', o: ['Gehoorzaamheid aan autoriteit', 'Het geheugen van kinderen', 'Dromen', 'Kleurwaarneming'], c: 0 },
        { p: 'Wat is het omstandereffect?', o: ['Hoe meer getuigen, hoe kleiner de kans dat iemand helpt', 'Beter zien in een groep', 'Applaudisseren in het theater', 'Acteurs nadoen'], c: 0 },
        { p: 'Wat is de bevestigingsbias?', o: ['Zoeken naar wat bevestigt wat we al geloven', 'Een doktersafspraak bevestigen', 'Aan alles twijfelen', 'Alles precies onthouden'], c: 0 },
        { p: 'Wat is conformisme?', o: ['Wat we doen of zeggen aanpassen aan de groep', 'Goed gehumeurd zijn', 'Altijd tegenspreken', 'Een contract tekenen'], c: 0 },
        { p: 'Hoe doorbreek je het omstandereffect bij een noodgeval?', o: ['Instructies geven aan een specifieke persoon', 'Wachten tot een ander iets doet', 'Filmen met je telefoon', 'Snel weggaan'], c: 0 },
        { p: 'De attributiefout laat ons…', o: ['Bij anderen het karakter en bij onszelf de omstandigheden de schuld geven', 'Altijd onszelf de schuld geven', 'Nooit oordelen', 'Data verkeerd onthouden'], c: 0 },
        { p: 'Waarvoor is het nuttig om denkfouten te kennen?', o: ['Om ze te herkennen en te corrigeren', 'Om ze helemaal kwijt te raken', 'Nergens voor', 'Om iedereen te manipuleren'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Emoties',
      teoria: [
        'Emoties zijn snelle reacties die het lichaam klaarmaken om te handelen: angst om te vluchten of je te beschermen, woede om grenzen te verdedigen, verdriet om steun te zoeken en een verlies te aanvaarden, vreugde om dichter te komen bij wat goed voor ons is. Ze hebben allemaal een functie.',
        'Paul Ekman vond basisemoties (vreugde, verdriet, angst, woede, walging en verrassing) waarvan de gezichtsuitdrukkingen in heel verschillende culturen herkend worden. Een emotie omvat veranderingen in het lichaam (hartslag, ademhaling), een manier van denken en een drang om iets te doen.',
        'Een emotie reguleren is haar niet onderdrukken: het is haar benoemen, begrijpen wat haar oproept en kiezen wat je ermee doet. Langzaam ademen, de situatie anders bekijken (herwaarderen) en met iemand praten zijn strategieën die werken.',
      ],
      ejemplo: {
        enunciado: 'Je wordt heel boos omdat een vriend te laat kwam. Hoe kun je die woede reguleren?',
        pasos: [{ texto: 'Benoem haar en adem langzaam: de spanning verlagen helpt om na te denken.' }, { texto: 'Herwaardeer (had hij misschien iets onverwachts?) en vertel hem daarna rustig hoe je je voelde.' }],
      },
      preguntas: [
        { p: 'Waarvoor dienen emoties?', o: ['Ze maken lichaam en geest klaar om te handelen', 'Nergens voor', 'Alleen om ons te storen', 'Om beter te slapen'], c: 0 },
        { p: 'Welke is volgens Ekman een basisemotie?', o: ['Walging', 'Nostalgie', 'Nationale trots', 'Verveling'], c: 0 },
        { p: 'Wat ontdekte Ekman over gezichtsuitdrukkingen?', o: ['Sommige worden in heel verschillende culturen herkend', 'Elk land heeft andere gezichten', 'Niemand herkent andermans emoties', 'Alleen volwassenen herkennen ze'], c: 0 },
        { p: 'Een emotie reguleren is…', o: ['Haar benoemen, begrijpen en kiezen wat je doet', 'Haar altijd onderdrukken', 'Haar voor jou laten beslissen', 'Doen alsof ze niet bestaat'], c: 0 },
        { p: 'Welke functie heeft verdriet?', o: ['Steun zoeken en een verlies aanvaarden', 'Geen', 'Anderen aanvallen', 'Vluchten voor gevaar'], c: 0 },
        { p: 'Wat is een situatie herwaarderen?', o: ['Haar vanuit een andere hoek bekijken om je anders te voelen', 'Haar vergeten', 'Haar aan iedereen vertellen', 'Haar overdrijven'], c: 0 },
        { p: 'Wat helpt om een heel sterke emotie te kalmeren?', o: ['Langzaam ademen', 'Harder schreeuwen', 'Snel beslissingen nemen', 'Je adem inhouden'], c: 0 },
        { p: 'Wat omvat een emotie?', o: ['Veranderingen in het lichaam, in het denken en een drang om te handelen', 'Alleen een gedachte', 'Alleen een gebaar', 'Alleen een herinnering'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stress en angst',
      teoria: [
        'Stress is de reactie van het lichaam op een eis: adrenaline en cortisol stijgen, het hart gaat sneller en de geest wordt alert. In korte doses helpt het om te presteren; is het hevig en duurt het lang, dan slijt het aan slaap, stemming, spijsvertering en afweer.',
        'Angst is bezorgdheid of vooruitgelopen vrees voor iets wat zou kunnen gebeuren. Het soms voelen is normaal; het wordt een probleem als het buiten verhouding is, weken duurt en het dagelijks leven in de weg zit.',
        'Wat het meest helpt: goed slapen, bewegen, langzaam ademen, problemen in kleine stappen verdelen, praten met iemand die je vertrouwt en koffie en schermen beperken. Altijd vermijden wat je bang maakt, geeft even opluchting maar laat de angst op den duur groeien.',
      ],
      ejemplo: {
        enunciado: 'Je hebt over een week een examen en kunt niet slapen omdat je eraan denkt. Wat kun je doen?',
        pasos: [{ texto: 'Maak van de zorg een plan: verdeel de leerstof in delen en geef elke dag er één.' }, { texto: 'Zorg voor slaap en beweging, en oefen langzaam ademen voor het slapengaan.' }],
      },
      preguntas: [
        { p: 'Welke hormonen stijgen bij stress?', o: ['Adrenaline en cortisol', 'Insuline en melatonine', 'Vitamine D', 'Geen'], c: 0 },
        { p: 'Is stress altijd slecht?', o: ['Nee: in korte doses helpt het om te presteren', 'Ja, altijd', 'Alleen ’s ochtends', 'Alleen bij kinderen'], c: 0 },
        { p: 'Wat is angst?', o: ['Bezorgdheid of vooruitgelopen vrees voor iets wat zou kunnen gebeuren', 'Een soort allergie', 'Een vitaminetekort', 'Een vrolijke emotie'], c: 0 },
        { p: 'Wanneer wordt angst een probleem?', o: ['Als ze buiten verhouding is, aanhoudt en het leven hindert', 'Als ze één keer opduikt', 'Nooit', 'Als het koud is'], c: 0 },
        { p: 'Wat is het effect van altijd vermijden wat je bang maakt?', o: ['Even opluchting, maar op den duur meer angst', 'Het geneest angst', 'Geen effect', 'Beter slapen'], c: 0 },
        { p: 'Wat helpt om met stress om te gaan?', o: ['Goed slapen, bewegen en problemen opdelen', 'Meer koffie drinken', 'Je van iedereen afsluiten', 'Zonder pauze werken'], c: 0 },
        { p: 'Waaraan kan chronische stress slijten?', o: ['Aan slaap, stemming en afweer', 'Alleen aan je haar', 'Nergens aan', 'Alleen aan het zicht'], c: 0 },
        { p: 'Hoe maak je van een zorg iets nuttigs?', o: ['Er een plan in kleine stappen van maken', 'Er de hele nacht over piekeren', 'Het probleem negeren', 'Wachten tot het vanzelf overgaat'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Mentale gezondheid en hulp vragen',
      teoria: [
        'Mentale gezondheid hoort bij gezondheid: het is niet alleen geen stoornis hebben, maar ook met stress kunnen omgaan, werken, relaties hebben en van het leven genieten. In de loop van het leven heeft één op de vier mensen een psychisch probleem; depressie en angststoornissen komen het meest voor.',
        'Depressie is niet ‘een dag verdrietig zijn’: het is een sombere stemming of verlies van interesse die weken aanhouden, met veranderingen in slaap, eetlust en energie. Ze is te behandelen: met psychotherapie (zoals cognitieve gedragstherapie) en soms met medicijnen die een zorgverlener voorschrijft.',
        'Hulp vragen is een teken van kracht, niet van zwakte. Als iemand praat over zichzelf iets aandoen of niet meer willen leven, neem het serieus: luister zonder te oordelen, laat de persoon niet alleen en zoek professionele hulp of bel het noodnummer van je land. Voel jij je zo, vertel het dan vandaag aan iemand die je vertrouwt.',
      ],
      ejemplo: {
        enunciado: 'Een vriendin heeft al weken nergens zin in, slaapt slecht en is met haar hobby’s gestopt. Wat kun je doen?',
        pasos: [{ texto: 'Vertel haar liefdevol wat je hebt gemerkt en luister zonder te oordelen of te preken.' }, { texto: 'Moedig haar aan om met een professional te praten en bied aan om mee te gaan om hulp te zoeken.' }],
      },
      preguntas: [
        { p: 'Wat is mentale gezondheid?', o: ['Met stress kunnen omgaan, relaties hebben en genieten, niet alleen geen stoornis hebben', 'Nooit huilen', 'Altijd gelukkig zijn', 'Een goed geheugen hebben'], c: 0 },
        { p: 'Welke psychische problemen komen het meest voor?', o: ['Depressie en angststoornissen', 'Volledig geheugenverlies', 'Angst voor kleuren', 'Geen enkel komt vaak voor'], c: 0 },
        { p: 'Wat onderscheidt depressie van een verdrietige dag?', o: ['Ze duurt weken en raakt slaap, eetlust en energie', 'Niets, het is hetzelfde', 'Ze duurt maar een uur', 'Je ziet ze altijd aan het gezicht'], c: 0 },
        { p: 'Is depressie te behandelen?', o: ['Ja: met psychotherapie en soms medicijnen', 'Nee, nooit', 'Alleen met wilskracht', 'Alleen met vakantie'], c: 0 },
        { p: 'Wat doe je als iemand zegt zichzelf iets te willen aandoen?', o: ['Het serieus nemen, de persoon niet alleen laten en professionele hulp zoeken', 'Van onderwerp veranderen', 'Denken dat hij overdrijft', 'Het geheimhouden'], c: 0 },
        { p: 'Psychologische hulp vragen is…', o: ['Een teken van kracht en zelfzorg', 'Een teken van zwakte', 'Alleen voor extreme gevallen', 'Nutteloos'], c: 0 },
        { p: 'Hoe steun je iemand die het moeilijk heeft?', o: ['Luisteren zonder te oordelen en aanmoedigen om hulp te zoeken', 'Zeggen dat het wel meevalt', 'Veel adviezen geven zonder te luisteren', 'De persoon ontwijken'], c: 0 },
        { p: 'Hoeveel mensen krijgen ongeveer ooit in hun leven een psychisch probleem?', o: ['Eén op de vier', 'Eén op de duizend', 'Niemand', 'Iedereen, altijd'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Hoe we waarnemen, opletten en onthouden, en hoe je dat gebruikt om beter te leren: de nuttigste psychologie om te studeren.',
      errores: [
        'Geloven dat we de werkelijkheid zien zoals ze is: de hersenen interpreteren wat ze waarnemen.',
        'Vertrouwen op herlezen en markeren: herinneren oefenen werkt veel beter.',
        'Denken dat het geheugen opneemt als een camera: het reconstrueert, en kan zich vergissen.',
      ],
      consejo: 'Doe na een les de theorie dicht en probeer haar hardop uit te leggen: dat is ophaaloefening.',
    },
    desarrollo: {
      intro: 'Hoe het denken in de kindertijd wordt opgebouwd, wat persoonlijkheid is en hoe anderen ons beïnvloeden.',
      errores: [
        'Persoonlijkheidseigenschappen als hokjes zien: ze zijn continu en veranderen geleidelijk.',
        'Geloven dat jij je niet door de groep laat beïnvloeden: experimenten tonen het tegendeel.',
        'Denken dat kinderspel tijdverspilling is: zo leren kinderen.',
      ],
      consejo: 'Als je de volgende keer iemand beoordeelt, vraag je af welke omstandigheden kunnen verklaren wat die persoon deed.',
    },
    bienestar: {
      intro: 'Wat emoties, stress en angst zijn, hoe je ermee omgaat en wanneer je hulp vraagt. Dit is algemene informatie: het vervangt geen professionele begeleiding.',
      errores: [
        'Een emotie reguleren verwarren met haar onderdrukken.',
        'Altijd vermijden wat je bang maakt: het geeft even opluchting, maar de angst groeit.',
        'Denken dat hulp vragen iets voor zwakkelingen is: het is een manier om voor jezelf te zorgen.',
      ],
      consejo: 'Als jij of iemand dichtbij het moeilijk heeft, is er vandaag over praten met iemand die je vertrouwt of met een professional de eerste stap.',
    },
  },
}
