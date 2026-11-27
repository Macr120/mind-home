import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'Het menselijk lichaam',
    nutricion: 'Voeding',
    prevencion: 'Preventie en eerste hulp',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'De orgaanstelsels',
      teoria: [
        'Het lichaam is in niveaus opgebouwd: cellen, weefsels, organen en orgaanstelsels. Elk stelsel brengt organen samen die samenwerken: het spijsverteringsstelsel verwerkt voedsel, het ademhalingsstelsel wisselt gassen uit, de bloedsomloop verdeelt het bloed, het zenuwstelsel stuurt aan en het afweersysteem verdedigt.',
        'De stelsels werken niet los van elkaar: om te rennen geeft het zenuwstelsel de opdracht, spieren en botten (het bewegingsapparaat) bewegen, het ademhalingsstelsel neemt meer zuurstof op en de bloedsomloop brengt die sneller naar de spieren.',
        'Homeostase is het innerlijke evenwicht dat het lichaam bewaart: een temperatuur rond 37 °C, water, bloedsuiker, bloeddruk. Wijkt er iets af, dan reageert het lichaam: zweten bij warmte of rillen bij kou zijn voorbeelden.',
      ],
      ejemplo: {
        enunciado: 'Welke stelsels doen mee als je een appel eet?',
        pasos: [{ texto: 'Het spijsverteringsstelsel vermaalt hem, verteert hem en neemt de voedingsstoffen op in de darm.' }, { texto: 'De bloedsomloop verdeelt die voedingsstoffen, en het zenuwstelsel stuurt kauwen en slikken aan.' }],
      },
      preguntas: [
        { p: 'Wat is de juiste volgorde van de opbouw van het lichaam?', o: ['Cellen, weefsels, organen, stelsels', 'Organen, cellen, stelsels, weefsels', 'Weefsels, cellen, stelsels, organen', 'Stelsels, organen, cellen, weefsels'], c: 0 },
        { p: 'Welk stelsel wisselt zuurstof en koolstofdioxide uit?', o: ['Het ademhalingsstelsel', 'Het spijsverteringsstelsel', 'Het zenuwstelsel', 'Het uitscheidingsstelsel'], c: 0 },
        { p: 'Welk systeem verdedigt het lichaam tegen ziektekiemen?', o: ['Het afweersysteem', 'Het skelet', 'Het spijsverteringsstelsel', 'Het hormoonstelsel'], c: 0 },
        { p: 'Wat is homeostase?', o: ['Het innerlijke evenwicht dat het lichaam bewaart', 'Een bloedziekte', 'De groei van botten', 'De vertering van vetten'], c: 0 },
        { p: 'Waarom zweten we als het warm is?', o: ['Om de lichaamstemperatuur te verlagen', 'Om water te winnen', 'Om beter te verteren', 'Om energie te maken'], c: 0, x: 'Als zweet verdampt, voert het warmte af van de huid.' },
        { p: 'Welk orgaan filtert het bloed en maakt urine?', o: ['De nier', 'De lever', 'De long', 'De maag'], c: 0 },
        { p: 'Wat is ongeveer de normale lichaamstemperatuur?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Welk stelsel maakt hormonen, zoals insuline?', o: ['Het hormoonstelsel', 'Het ademhalingsstelsel', 'Het spierstelsel', 'Het lymfestelsel'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'Het hart en de bloedsomloop',
      teoria: [
        'Het hart is een spier met vier holtes (twee boezems en twee kamers) die zonder rust pompt. Slagaders voeren het bloed van het hart weg; aders brengen het terug; de flinterdunne haarvaten zorgen voor de uitwisseling met elke cel.',
        'Er zijn twee kringen: de kleine bloedsomloop, die het bloed naar de longen brengt om zuurstof op te nemen, en de grote, die het door het hele lichaam verdeelt. In rust heeft een volwassene meestal 60 tot 100 slagen per minuut.',
        'De polsslag meet je aan de pols of de hals: tel de slagen in 15 seconden en vermenigvuldig met 4. Een eenvoudige schatting van de maximale hartslag is $220 − leeftijd$, handig om de intensiteit van inspanning in te schatten.',
      ],
      formula: 'HFmax ≈ 220 − leeftijd',
      ejemplo: {
        enunciado: 'Je telt 18 slagen in 15 seconden. Wat is je hartslag?',
        pasos: [{ texto: '15 seconden is een kwart minuut: vermenigvuldig met 4.' }, { texto: '$18 · 4 = 72$ slagen per minuut: normaal in rust.' }],
      },
      preguntas: [
        { p: 'Hoeveel holtes heeft het menselijk hart?', o: ['Vier', 'Twee', 'Drie', 'Zes'], c: 0 },
        { p: 'Welke bloedvaten voeren het bloed van het hart naar het lichaam?', o: ['De slagaders', 'De aders', 'De zenuwen', 'De lymfevaten'], c: 0 },
        { p: 'Waar vindt de uitwisseling van stoffen met de cellen plaats?', o: ['In de haarvaten', 'In de aorta', 'In de boezems', 'In de kleppen'], c: 0 },
        { p: 'Waarvoor dient de kleine bloedsomloop?', o: ['Zodat het bloed zuurstof opneemt', 'Om voedsel te verteren', 'Om urine te filteren', 'Om hormonen te maken'], c: 0 },
        { p: 'Wat is de normale rusthartslag van een volwassene?', o: ['Tussen 60 en 100 slagen per minuut', 'Tussen 20 en 40', 'Tussen 150 en 200', 'Boven 220'], c: 0 },
        { p: 'Waar meet je de hartslag gemakkelijk?', o: ['Aan de pols of de hals', 'Aan de knie', 'Aan het oor', 'Aan de elleboog'], c: 0 },
        { p: 'Wat is volgens 220 − leeftijd de geschatte maximale hartslag op je 40e?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ slagen per minuut.' },
        { p: 'Wat helpt het hart gezond te houden?', o: ['Regelmatig bewegen en niet roken', 'Minder slapen', 'Meer zout eten', 'De hele dag zitten'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'De hersenen en de zenuwen',
      teoria: [
        'Het zenuwstelsel heeft een centraal deel (hersenen en ruggenmerg) en een perifeer deel (de zenuwen die het hele lichaam bereiken). De cellen, neuronen, communiceren met elektrische en chemische signalen via synapsen.',
        'Elk deel van de hersenen is gespecialiseerd: de frontale schors plant en beslist, de achterhoofdskwab verwerkt het zien, de kleine hersenen coördineren beweging en evenwicht, en de hersenstam regelt ademhaling en hartslag.',
        'Reflexen, zoals je hand terugtrekken van iets heets, lopen via het ruggenmerg zonder op de hersenen te wachten: daarom zijn ze zo snel. Goed slapen is belangrijk: tijdens de slaap zet het brein herinneringen vast en ruimt het afvalstoffen op.',
      ],
      ejemplo: {
        enunciado: 'Je raakt een hete pan aan en trekt je hand terug voordat je pijn voelt. Waarom?',
        pasos: [{ texto: 'Het is een reflex: het signaal gaat van de zenuw naar het ruggenmerg en terug naar de spier.' }, { texto: 'Het bericht aan de hersenen, dat het pijngevoel geeft, komt een ogenblik later aan.' }],
      },
      preguntas: [
        { p: 'Wat vormt het centrale zenuwstelsel?', o: ['De hersenen en het ruggenmerg', 'De zenuwen van armen en benen', 'Het hart en de bloedvaten', 'De ogen en de oren'], c: 0 },
        { p: 'Hoe heten de cellen die zenuwimpulsen doorgeven?', o: ['Neuronen', 'Rode bloedcellen', 'Botcellen', 'Bloedplaatjes'], c: 0 },
        { p: 'Hoe heet de verbinding tussen twee neuronen?', o: ['Synaps', 'Slagader', 'Longblaasje', 'Pees'], c: 0 },
        { p: 'Welk deel van de hersenen coördineert het evenwicht?', o: ['De kleine hersenen', 'De frontale kwab', 'De hypofyse', 'De thalamus'], c: 0 },
        { p: 'Wat regelt de hersenstam?', o: ['Ademhaling en hartslag', 'Geschreven taal', 'Kleuren zien', 'De reukzin'], c: 0 },
        { p: 'Waarom zijn reflexen zo snel?', o: ['Omdat het signaal via het ruggenmerg gaat zonder op de hersenen te wachten', 'Omdat ze bewust zijn', 'Omdat de maag ze regelt', 'Omdat ze via het bloed gaan'], c: 0 },
        { p: 'Welke kwab verwerkt vooral het zien?', o: ['De achterhoofdskwab', 'De frontale kwab', 'De slaapkwab', 'De wandbeenkwab'], c: 0 },
        { p: 'Wat doen de hersenen onder meer tijdens de slaap?', o: ['Herinneringen vastzetten', 'Helemaal stoppen met werken', 'Rode bloedcellen maken', 'Het avondeten verteren'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'De macronutriënten',
      teoria: [
        'Macronutriënten eten we in de grootste hoeveelheid en ze geven ons energie: koolhydraten (brood, rijst, fruit), eiwitten (vlees, ei, peulvruchten) en vetten (olie, noten). Energie meet je in kilocalorieën (kcal).',
        'Een gram koolhydraten of eiwit levert ongeveer 4 kcal; een gram vet ongeveer 9. Daarom bevatten vette producten veel energie in weinig volume. Vezels, een soort koolhydraat, leveren bijna geen energie maar helpen de spijsvertering.',
        'Eiwitten bouwen en herstellen weefsel; koolhydraten zijn de favoriete brandstof van hersenen en spieren; vetten vormen celwanden en vervoeren vitamines. Een evenwichtig eetpatroon combineert alle drie, met meer groente, peulvruchten en volkoren dan ultrabewerkt voedsel.',
      ],
      formula: 'kcal = 4 · koolhydraten + 4 · eiwit + 9 · vet',
      ejemplo: {
        enunciado: 'Een yoghurt heeft 12 g koolhydraten, 6 g eiwit en 3 g vet. Hoeveel kcal levert hij?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Hoeveel kcal levert een gram vet ongeveer?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Hoeveel kcal levert een gram eiwit ongeveer?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Wat is de belangrijkste taak van eiwitten?', o: ['Weefsel opbouwen en herstellen', 'De huid kleuren', 'Water opslaan', 'Vezels maken'], c: 0 },
        { p: 'Welk van deze voedingsmiddelen is rijk aan koolhydraten?', o: ['Rijst', 'Olie', 'Ei', 'Boter'], c: 0 },
        { p: 'Wat doen vezels?', o: ['Ze helpen de spijsvertering en leveren bijna geen energie', 'Veel snelle energie', 'Eiwit van goede kwaliteit', 'Vitamine D'], c: 0 },
        { p: 'Welk van deze voedingsmiddelen is een goede bron van plantaardig eiwit?', o: ['Linzen', 'Suiker', 'Sla', 'Water'], c: 0 },
        { p: 'Waarom bevatten noten zoveel calorieën?', o: ['Omdat ze rijk zijn aan vet', 'Omdat ze veel water bevatten', 'Omdat ze vezels hebben', 'Omdat ze zout zijn'], c: 0 },
        { p: 'Wat is de favoriete brandstof van de hersenen?', o: ['Glucose (koolhydraten)', 'Verzadigd vet', 'Eiwit', 'Zout'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Gewicht, BMI en energiebalans',
      teoria: [
        'De body-mass-index zet gewicht af tegen lengte: $BMI = gewicht / lengte²$ (kg en meter). Bij volwassenen geldt 18,5 tot 24,9 als gezond gewicht; 25 tot 29,9 als overgewicht; 30 of meer als obesitas.',
        'De BMI is een snelle richtlijn, geen diagnose: hij maakt geen onderscheid tussen spieren en vet, dus een gespierde sporter kan hoog uitkomen. De buikomvang zegt iets over buikvet, dat het sterkst samenhangt met hart- en vaatrisico.',
        'Het gewicht verandert met de energiebalans: krijg je meer energie binnen dan je verbruikt, dan slaat het lichaam die op; verbruik je meer, dan gebruikt het reserves. Elke dag bewegen, goed slapen en weinig bewerkt eten helpen meer dan extreme diëten.',
      ],
      formula: 'BMI = gewicht (kg) / lengte² (m)',
      ejemplo: {
        enunciado: 'Iemand weegt 72 kg en is 1,75 m lang. Wat is de BMI?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: gezond gewicht.' }],
      },
      preguntas: [
        { p: 'Wat zet de BMI tegen elkaar af?', o: ['Gewicht en lengte', 'Leeftijd en hartslag', 'Vet en water', 'Lengte en leeftijd'], c: 0 },
        { p: 'Welke BMI geldt bij volwassenen als gezond gewicht?', o: ['18,5 tot 24,9', '10 tot 15', '30 tot 35', 'Boven 40'], c: 0 },
        { p: 'Een BMI van 27 bij een volwassene wijst op…', o: ['Overgewicht', 'Ondergewicht', 'Gezond gewicht', 'Ernstige obesitas'], c: 0 },
        { p: 'Wat is een beperking van de BMI?', o: ['Hij maakt geen onderscheid tussen spieren en vet', 'Hij geldt alleen voor kinderen', 'Er is een bloedtest voor nodig', 'Hij verandert elk uur'], c: 0 },
        { p: 'Welke meting zegt iets over buikvet?', o: ['De buikomvang', 'De schoenmaat', 'De hartslag', 'De temperatuur'], c: 0 },
        { p: 'Als je wekenlang meer energie binnenkrijgt dan je verbruikt, ga je meestal…', o: ['Aankomen', 'Afvallen', 'Altijd gelijk blijven', 'Groeien in lengte'], c: 0 },
        { p: 'Wat helpt op lange termijn het meest voor een gezond gewicht?', o: ['Elke dag bewegen en weinig bewerkt eten', 'Maaltijden overslaan', 'Diëten met één voedingsmiddel', 'Heel weinig slapen'], c: 0 },
        { p: 'Iemand van 60 kg is 1,60 m lang. Wat is ongeveer de BMI?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitamines, mineralen en water',
      teoria: [
        'Micronutriënten zijn in kleine hoeveelheden nodig, maar onmisbaar. Vitamines regelen processen: C helpt de afweer en de opname van ijzer, D het vastleggen van calcium, A het zien, B12 de aanmaak van rode bloedcellen.',
        'Mineralen vormen structuren en regelen functies: calcium de botten; ijzer het hemoglobine dat zuurstof vervoert; natrium en kalium de vochtbalans. Te veel zout hangt samen met hoge bloeddruk.',
        'Water is meer dan de helft van het lichaamsgewicht. Je verliest het door ademen, zweten en plassen, en moet het aanvullen; dorst en donkere urine waarschuwen dat je tekortkomt. Gevarieerd fruit en groente leveren bijna alle micronutriënten.',
      ],
      ejemplo: {
        enunciado: 'Waarom is het slim om fruit met veel vitamine C bij linzen te eten?',
        pasos: [{ texto: 'Linzen leveren plantaardig ijzer, dat moeilijk wordt opgenomen.' }, { texto: 'Vitamine C verbetert die opname.' }],
      },
      preguntas: [
        { p: 'Welke vitamine helpt calcium in de botten vast te leggen?', o: ['D', 'C', 'K', 'B1'], c: 0 },
        { p: 'Welk mineraal is een onderdeel van hemoglobine?', o: ['IJzer', 'Natrium', 'Jodium', 'Fluor'], c: 0 },
        { p: 'Waarmee hangt te veel zout samen?', o: ['Met hoge bloeddruk', 'Met bijziendheid', 'Met haaruitval', 'Met slaapgebrek'], c: 0 },
        { p: 'Welke vitamine maakt de huid aan met zonlicht?', o: ['D', 'A', 'C', 'B12'], c: 0 },
        { p: 'Welk teken wijst op een tekort aan water?', o: ['Dorst en donkere urine', 'Heel lichte urine', 'Meer energie', 'Zin in zoetigheid'], c: 0 },
        { p: 'Welk mineraal is belangrijk voor botten en tanden?', o: ['Calcium', 'Natrium', 'Koper', 'IJzer'], c: 0 },
        { p: 'Welke vitamine zit vooral in dierlijk voedsel en vormt rode bloedcellen?', o: ['B12', 'C', 'E', 'K'], c: 0 },
        { p: 'Welk deel van het lichaamsgewicht is ongeveer water?', o: ['Meer dan de helft', 'Ongeveer 10 %', 'Ongeveer 90 %', 'Bijna niets'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Gezonde gewoonten',
      teoria: [
        'Het grootste deel van je gezondheid speelt zich af in het dagelijks leven. Voor volwassenen is het algemene advies minstens 150 minuten matige inspanning per week (zoals stevig wandelen), plus twee keer per week krachtoefeningen, en vaak bewegen in plaats van urenlang zitten.',
        '7 tot 9 uur slapen laat het lichaam herstellen en de geest vastleggen wat ze heeft geleerd. Vaste tijden, weinig schermen voor het slapengaan en een donkere, koele kamer helpen om beter te slapen.',
        'Niet roken, alcohol beperken, zorgen voor je mentale gezondheid en regelmatige controles (bloeddruk, bloedonderzoek, screenings naargelang de leeftijd) voorkomen veel ziekten. Kleine, volgehouden veranderingen werken beter dan drastische.',
      ],
      ejemplo: {
        enunciado: 'Je wandelt 5 dagen per week 30 minuten stevig door. Haal je het beweegadvies?',
        pasos: [{ texto: '$30 · 5 = 150$ minuten matige inspanning per week.' }, { texto: 'Ja: je haalt het minimum. Voeg op twee dagen krachtoefeningen toe om het compleet te maken.' }],
      },
      preguntas: [
        { p: 'Hoeveel matige inspanning per week wordt een volwassene aangeraden?', o: ['Minstens 150 minuten', '10 minuten', '30 minuten', 'Alleen in het weekend'], c: 0 },
        { p: 'Hoeveel uur slaap wordt een volwassene aangeraden?', o: ['7 tot 9', '3 tot 4', '11 tot 12', 'Dat maakt niet uit'], c: 0 },
        { p: 'Wat helpt om beter te slapen?', o: ['Vaste tijden en weinig schermen voor het slapen', 'Koffie ’s avonds', 'Een heel lichte kamer', 'Heel laat en veel eten'], c: 0 },
        { p: 'Hoe vaak per week worden krachtoefeningen aangeraden?', o: ['Minstens twee keer', 'Nooit', 'Eens per maand', 'Zeven keer per dag'], c: 0 },
        { p: 'Welke van deze gewoonten voorkomt de meeste ziekten?', o: ['Niet roken', 'Het ontbijt overslaan', 'Frisdrank drinken', 'Slapen met de tv aan'], c: 0 },
        { p: 'Waarvoor dienen regelmatige controles?', o: ['Om problemen op tijd te ontdekken', 'Zodat je niet hoeft te slapen', 'Als vervanging van bewegen', 'Nergens voor'], c: 0 },
        { p: 'Welk soort verandering houdt meestal het langst stand?', o: ['Klein en volgehouden', 'Drastisch en van de ene dag op de andere', 'Alleen op vakantie', 'Een die je nooit bijhoudt'], c: 0 },
        { p: 'Wat doe je best als je vele uren zit?', o: ['Vaak opstaan en bewegen', 'Rechter zitten en stilzitten', 'Meer eten', 'Niets'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Ziektekiemen, afweer en vaccins',
      teoria: [
        'Veel ziekten worden veroorzaakt door ziektekiemen: bacteriën, virussen, schimmels en parasieten. Ze verspreiden zich via de lucht, aanraking, besmet water of voedsel, of beten. Handen wassen is een van de doeltreffendste manieren om besmetting te stoppen.',
        'Het afweersysteem herkent indringers en maakt antistoffen; het heeft ook een geheugen, daarom krijg je sommige ziekten niet twee keer. Antibiotica werken tegen bacteriën, niet tegen virussen zoals dat van een verkoudheid.',
        'Een vaccin leert het afweersysteem een ziektekiem te herkennen zonder de ziekte door te maken. Als de meeste mensen gevaccineerd zijn, verspreidt de kiem zich minder en zijn ook wie zich niet kan laten vaccineren beschermd (groepsimmuniteit). Dankzij vaccinatie werden de pokken in 1980 uitgeroeid.',
      ],
      ejemplo: {
        enunciado: 'Waarom heeft het geen zin om antibiotica te nemen tegen een verkoudheid?',
        pasos: [{ texto: 'Een verkoudheid wordt veroorzaakt door een virus.' }, { texto: 'Antibiotica werken alleen tegen bacteriën; ze onnodig gebruiken bevordert bovendien resistentie.' }],
      },
      preguntas: [
        { p: 'Waartegen werken antibiotica?', o: ['Tegen bacteriën', 'Tegen virussen', 'Tegen allergieën', 'Tegen pijn'], c: 0 },
        { p: 'Wat maakt het afweersysteem om indringers onschadelijk te maken?', o: ['Antistoffen', 'Hormonen', 'Spijsverteringsenzymen', 'Glucose'], c: 0 },
        { p: 'Hoe werkt een vaccin?', o: ['Het leert de afweer een ziektekiem te herkennen', 'Het doodt alle kiemen in het lichaam', 'Het vervangt de witte bloedcellen', 'Het geneest elke gevorderde ziekte'], c: 0 },
        { p: 'Wat is groepsimmuniteit?', o: ['Iedereen is beschermd als de meesten gevaccineerd zijn', 'Een besmettelijke ziekte', 'Een soort antibioticum', 'Alleen volwassenen vaccineren'], c: 0 },
        { p: 'Welke ziekte werd in 1980 dankzij vaccins uitgeroeid verklaard?', o: ['De pokken', 'De griep', 'De verkoudheid', 'De waterpokken'], c: 0 },
        { p: 'Wat is een van de doeltreffendste manieren om besmetting te voorkomen?', o: ['Handen wassen', 'Voor de zekerheid antibiotica nemen', 'Met het raam dicht slapen', 'Pittig eten'], c: 0 },
        { p: 'Wat veroorzaakt een gewone verkoudheid?', o: ['Een virus', 'Een bacterie', 'Kou op zich', 'Een schimmel'], c: 0 },
        { p: 'Wat bevordert verkeerd gebruik van antibiotica?', o: ['Dat bacteriën resistent worden', 'Dat virussen verdwijnen', 'Dat botten groeien', 'Niets'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Eerste hulp',
      teoria: [
        'Bij een noodgeval is de volgorde: Beschermen, Alarmeren en Helpen. Zorg eerst dat er geen gevaar is voor jou of het slachtoffer, bel het noodnummer van je land en help daarna zo goed je kunt.',
        'Reageert iemand niet en ademt hij niet normaal, begin dan met reanimatie: borstcompressies midden op de borst, stevig en snel, 100 tot 120 per minuut. Heb je het geleerd, wissel dan 30 compressies af met 2 beademingen; zo niet, alleen compressies. Is er een AED, gebruik die volgens de instructies.',
        'Andere veelvoorkomende situaties: bij een bloeding druk je de wond af met een schone doek; bij een lichte brandwond 10 tot 20 minuten koelen met lauw-koel water, geen ijs of huismiddeltjes; bij verslikking met hoesten moedig je aan te hoesten, en kan de persoon niet ademen, dan rugslagen en buikstoten.',
      ],
      formula: 'Reanimatie: 30 compressies + 2 beademingen · 100–120 per minuut',
      ejemplo: {
        enunciado: 'Je vindt iemand die op straat ligt. Wat doe je eerst?',
        pasos: [{ texto: 'Beschermen: kijk of er geen verkeer of ander gevaar is.' }, { texto: 'Kijk of de persoon reageert en ademt, bel het noodnummer en begin te reanimeren als hij niet normaal ademt.' }],
      },
      preguntas: [
        { p: 'Wat is de basisvolgorde bij een noodgeval?', o: ['Beschermen, alarmeren en helpen', 'Helpen, beschermen en alarmeren', 'Alarmeren en weggaan', 'Wachten tot er iemand komt'], c: 0 },
        { p: 'In welk tempo doe je de borstcompressies?', o: ['100–120 per minuut', '20–30 per minuut', '200–250 per minuut', 'Eén per 10 seconden'], c: 0 },
        { p: 'Wanneer begin je met reanimeren?', o: ['Als de persoon niet reageert en niet normaal ademt', 'Als hij hoofdpijn heeft', 'Als hij koorts heeft', 'Als hij slaapt en goed ademt'], c: 0 },
        { p: 'Welke verhouding van compressies en beademingen gebruik je bij volwassenen?', o: ['30 en 2', '5 en 1', '15 en 15', '2 en 30'], c: 0 },
        { p: 'Wat doe je bij een lichte brandwond?', o: ['Enkele minuten koelen met water', 'Er direct ijs op leggen', 'Er boter op smeren', 'De blaren doorprikken'], c: 0 },
        { p: 'Wat doe je bij een bloedende wond?', o: ['Afdrukken met een schone doek', 'Met alcohol schoonmaken en open laten', 'Er aarde op doen', 'Negeren'], c: 0 },
        { p: 'Waarvoor dient een AED?', o: ['Om een schok te geven die het hartritme kan herstellen', 'Om koorts te meten', 'Om breuken te spalken', 'Om zuurstof te geven'], c: 0 },
        { p: 'Iemand verslikt zich maar hoest krachtig. Wat doe je?', o: ['Hem aanmoedigen te blijven hoesten', 'Hem meteen water geven', 'Hem op zijn rug leggen', 'Hem op de borst slaan'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Hoe het lichaam is opgebouwd en hoe de stelsels samenwerken: van het hart dat pompt tot de hersenen die aansturen.',
      errores: [
        'Organen los van elkaar zien: bijna alles wat je doet zet meerdere stelsels tegelijk aan het werk.',
        'Slagaders en aders verwarren: slagaders gaan van het hart weg, aders gaan ernaartoe.',
        'Denken dat de hersenen reflexen bepalen: ze lopen via het ruggenmerg.',
      ],
      consejo: 'Meet je hartslag in rust en na een paar trappen: je ziet de bloedsomloop zich meteen aanpassen.',
    },
    nutricion: {
      intro: 'Waaruit voeding bestaat en wat ze in het lichaam doet: energie, opbouw en regeling, en hoe dat samenhangt met gewicht.',
      errores: [
        'Vergeten dat vet per gram meer dan twee keer zoveel energie levert als koolhydraten of eiwit.',
        'De BMI als diagnose zien: het is een richtlijn die spieren niet van vet onderscheidt.',
        'Denken dat vitamines energie geven: ze regelen processen maar leveren geen calorieën.',
      ],
      consejo: 'Lees het etiket van iets wat je vaak eet en reken de kcal uit met de formule van deze eenheid.',
    },
    prevencion: {
      intro: 'Wat de gezondheid het meest beschermt: dagelijkse gewoonten, afweer en vaccins, en wat te doen in de eerste minuten van een noodgeval. Dit is algemene informatie: vraag bij twijfel een zorgverlener.',
      errores: [
        'Antibiotica gebruiken tegen virussen zoals bij een verkoudheid: ze werken niet en bevorderen resistentie.',
        'IJs of huismiddeltjes op een brandwond doen: koelen met water is het juiste.',
        'Beginnen met helpen zonder jezelf te beschermen of eerst het noodnummer te bellen.',
      ],
      consejo: 'Zoek een cursus eerste hulp en reanimatie bij jou in de buurt: oefenen op een pop vervang je niet met theorie.',
    },
  },
}
