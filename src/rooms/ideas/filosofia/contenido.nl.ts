import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'De grote vragen',
    conocer: 'Kennen en redeneren',
    etica: 'Ethiek en samenleving',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'Wat is filosofie?',
      teoria: [
        'Filosofie betekent “liefde voor wijsheid”. Ze ontstond toen sommige denkers de wereld niet langer met mythen verklaarden, maar naar redenen gingen zoeken: in Griekenland, rond de zesde eeuw v.Chr., stelde Thales van Milete dat alles uit water voortkwam. In dezelfde periode dachten Confucius in China en de Boeddha in India na over hoe je moet leven.',
        'Socrates schreef niets op, maar veranderde de manier van denken: hij stelde vragen en bleef doorvragen tot bleek dat wat we dachten te weten helemaal niet zo duidelijk was (de socratische methode). “Ik weet dat ik niets weet” vat zijn vertrekpunt samen. Zijn leerling Plato stichtte de Academie, en Aristoteles, een leerling van Plato, het Lyceum.',
        'De filosofie kent verschillende takken: de metafysica vraagt wat er bestaat; de kennisleer (epistemologie) wat we kunnen weten; de logica hoe je goed redeneert; de ethiek hoe we moeten handelen; de esthetica wat schoonheid is; en de politieke filosofie hoe we de samenleving inrichten.',
      ],
      ejemplo: {
        enunciado: 'Iemand zegt: “Moedig zijn betekent geen angst hebben.” Hoe zou Socrates reageren?',
        pasos: [
          { texto: 'Met een vraag: “En wie geen angst voelt omdat hij het gevaar niet ziet, is die moedig of roekeloos?”' },
          { texto: 'De definitie blijkt onvolledig en moet worden aangescherpt: misschien is moedig wie goed handelt ONDANKS de angst.' },
        ],
      },
      preguntas: [
        { p: 'Wat betekent “filosofie”?', o: ['Liefde voor wijsheid', 'Wetenschap van de getallen', 'Studie van de goden', 'Kunst van het spreken'], c: 0 },
        { p: 'Wat kenmerkt de socratische methode?', o: ['Vragen stellen om te onderzoeken wat we denken te weten', 'Lange verhandelingen schrijven', 'Laboratoriumproeven doen', 'Herhalen wat wijzen zeggen'], c: 0 },
        { p: 'Wie stichtte de Academie?', o: ['Plato', 'Socrates', 'Thales', 'Confucius'], c: 0 },
        { p: 'Wie was een leerling van Plato en stichtte het Lyceum?', o: ['Aristoteles', 'Socrates', 'Descartes', 'Kant'], c: 0 },
        { p: 'Welke tak van de filosofie bestudeert hoe we moeten handelen?', o: ['De ethiek', 'De logica', 'De esthetica', 'De metafysica'], c: 0 },
        { p: 'Wat vraagt de kennisleer?', o: ['Wat we kunnen weten en hoe', 'Wat mooi is', 'Hoe je een land bestuurt', 'Hoe groot het heelal is'], c: 0 },
        { p: 'Wat veranderde er toen de filosofie in Griekenland ontstond?', o: ['Men zocht naar redenen in plaats van mythen', 'Men dacht niet meer na over de natuur', 'Vragen stellen werd verboden', 'Het schrift werd uitgevonden'], c: 0 },
        { p: 'Welke Chinese denker dacht in de zesde eeuw v.Chr. na over deugd en samenleving?', o: ['Confucius', 'Plato', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Thales van Milete voorspelt een zonsverduistering', a: -585 },
        { t: 'Socrates sterft', a: -399 },
        { t: 'Plato sticht de Academie', a: -387 },
        { t: 'Aristoteles sticht het Lyceum', a: -335 },
        { t: 'Augustinus van Hippo schrijft zijn Belijdenissen', a: 397 },
        { t: 'Descartes publiceert het Vertoog over de methode', a: 1637 },
        { t: 'Kant publiceert de Kritiek van de zuivere rede', a: 1781 },
        { t: 'Simone de Beauvoir publiceert De tweede sekse', a: 1949 },
        { t: 'Rawls publiceert Een theorie van rechtvaardigheid', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'Geest en bewustzijn',
      teoria: [
        'Het lichaam-geestprobleem vraagt hoe gedachten en gevoelens samenhangen met het lichaam en de hersenen. René Descartes verdedigde het dualisme: geest en lichaam zouden twee verschillende substanties zijn, de ene denkend en de andere ruimte-innemend.',
        'Het materialisme (of fysicalisme) stelt dat de geest is wat de hersenen doen: er bestaat niets anders dan materie. Het functionalisme definieert mentale toestanden aan de hand van wat ze doen, niet waarvan ze gemaakt zijn, en laat daarom de mogelijkheid open dat een machine denkt.',
        'Het “harde probleem” van het bewustzijn vraagt waarom er subjectieve ervaring bestaat: hoe het voelt om de kleur rood te zien. Alan Turing stelde voor om te beoordelen of een machine denkt door te kijken of haar gesprekken niet te onderscheiden zijn van die van een mens: de turingtest, die met de opkomst van kunstmatige intelligentie opnieuw ter discussie staat.',
      ],
      ejemplo: {
        enunciado: 'Een chatbot praat als een mens. Denkt hij volgens de turingtest? Wat zou een criticus inbrengen?',
        pasos: [
          { texto: 'Volgens Turing hebben we, als we hem niet van een mens kunnen onderscheiden, evenveel reden om te zeggen dat hij denkt.' },
          { texto: 'Een criticus zou antwoorden dat het nabootsen van een gesprek niet bewijst dat er begrip of subjectieve ervaring is.' },
        ],
      },
      preguntas: [
        { p: 'Wat vraagt het lichaam-geestprobleem?', o: ['Hoe geest en lichaam met elkaar samenhangen', 'Hoeveel de hersenen wegen', 'Waarom we dromen', 'Hoe je een taal leert'], c: 0 },
        { p: 'Wat verdedigde Descartes?', o: ['Het dualisme: geest en lichaam zijn verschillende substanties', 'Dat de geest niet bestaat', 'Dat alles water is', 'Dat machines denken'], c: 0 },
        { p: 'Wat zegt het materialisme over de geest?', o: ['Dat hij is wat de hersenen doen', 'Dat hij een onsterfelijke ziel is', 'Dat hij buiten het lichaam bestaat', 'Dat hij niet te onderzoeken is'], c: 0 },
        { p: 'Hoe definieert het functionalisme een mentale toestand?', o: ['Naar wat hij doet, niet waarvan hij gemaakt is', 'Naar zijn gewicht', 'Naar zijn kleur', 'Naar de leeftijd van de persoon'], c: 0 },
        { p: 'Wat is het “harde probleem” van het bewustzijn?', o: ['Waarom er subjectieve ervaring bestaat', 'Hoe je sneller iets onthoudt', 'Hoeveel neuronen er zijn', 'Waarom we vergeten'], c: 0 },
        { p: 'Wat stelt de turingtest voor?', o: ['Beoordelen of een machine denkt door te kijken of haar gesprekken menselijk lijken', 'Intelligentie in getallen meten', 'Nagaan of een machine pijn voelt', 'De woorden in een tekst tellen'], c: 0 },
        { p: 'Welke theorie laat de mogelijkheid open dat een machine een geest heeft?', o: ['Het functionalisme', 'Het substantiedualisme', 'De mythe', 'Geen enkele'], c: 0 },
        { p: 'Welke kritiek wordt op de turingtest gegeven?', o: ['Een gesprek nabootsen bewijst geen begrip', 'Hij is te moeilijk om uit te voeren', 'Hij geldt alleen voor dieren', 'Hij gebruikt geen vragen'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Vrijheid en determinisme',
      teoria: [
        'Het determinisme stelt dat alles wat gebeurt, ook onze beslissingen, veroorzaakt wordt door wat eraan voorafging en door de natuurwetten. Als dat zo is, hadden we dan ooit anders kunnen handelen?',
        'Libertariërs geloven dat we echt vrij zijn en dat het determinisme niet klopt, in elk geval niet voor onze beslissingen. Compatibilisten, zoals David Hume, stellen dat vrijheid en determinisme niet botsen: je bent vrij als je handelt naar je eigen verlangens en niemand je dwingt, ook al hebben die verlangens oorzaken.',
        'Het existentialisme, met Jean-Paul Sartre, zette de vrijheid centraal: “we zijn tot vrijheid veroordeeld”, want ook niet kiezen is een keuze, en we zijn verantwoordelijk voor wat we van onszelf maken. De vraag doet ertoe in het echte leven: ervan hangt af hoe we over verantwoordelijkheid en straf denken.',
      ],
      ejemplo: {
        enunciado: 'Anna kiest thee in plaats van koffie, omdat ze daar zin in heeft. Haar keuze heeft oorzaken (smaak, gewoontes). Is ze vrij?',
        pasos: [
          { texto: 'Een compatibilist zou ja zeggen: ze handelt naar haar eigen verlangen en niemand dwingt haar.' },
          { texto: 'Een strikte determinist zou zeggen dat ze, gegeven de oorzaken, niets anders kon kiezen; een libertariër dat ze dat wel kon.' },
        ],
      },
      preguntas: [
        { p: 'Wat stelt het determinisme?', o: ['Dat alles, ook beslissingen, eerdere oorzaken heeft', 'Dat alles toeval is', 'Dat we volledig vrij zijn', 'Dat de toekomst niet bestaat'], c: 0 },
        { p: 'Wat beweren compatibilisten?', o: ['Dat vrijheid en determinisme samen kunnen gaan', 'Dat niemand vrij is', 'Dat alles toeval is', 'Dat natuurwetten niet bestaan'], c: 0 },
        { p: 'Welke filosoof is een klassieke compatibilist?', o: ['David Hume', 'Plato', 'Thales', 'Confucius'], c: 0 },
        { p: 'Wat geloven libertariërs over vrijheid?', o: ['Dat we echt vrij zijn en het determinisme niet klopt', 'Dat ze niet bestaat', 'Dat alleen koningen vrij zijn', 'Dat ze van geld afhangt'], c: 0 },
        { p: '“We zijn tot vrijheid veroordeeld” is een idee van…', o: ['Sartre', 'Aristoteles', 'Hume', 'Descartes'], c: 0 },
        { p: 'Wanneer ben je vrij volgens een compatibilist?', o: ['Als je naar je eigen verlangens handelt zonder dwang', 'Nooit', 'Alleen als je daden geen oorzaak hebben', 'Alleen als je slaapt'], c: 0 },
        { p: 'Waarom doet het debat over vrijheid ertoe?', o: ['Het bepaalt hoe we over verantwoordelijkheid denken', 'Het heeft geen enkel gevolg', 'Het is alleen van belang in de wiskunde', 'Het gaat alleen over het klimaat'], c: 0 },
        { p: 'Volgens Sartre is niet kiezen…', o: ['Ook een keuze', 'Een manier om niet verantwoordelijk te zijn', 'Onmogelijk', 'Het toppunt van vrijheid'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Goed redeneren: logica',
      teoria: [
        'Een argument heeft premissen (de redenen) en een conclusie. Bij een deductief argument moet de conclusie waar zijn als de premissen waar zijn: “Alle mensen zijn sterfelijk; Socrates is een mens; dus Socrates is sterfelijk.” Dit schema heet een syllogisme en werd door Aristoteles bestudeerd.',
        'Een argument is geldig als de vorm de conclusie garandeert, ook als de premissen onwaar zijn: “alle vissen kunnen vliegen; Nemo is een vis; dus Nemo kan vliegen” is geldig, maar onwaar. Het is deugdelijk als de premissen bovendien waar zijn.',
        'Inductie generaliseert vanuit gevallen: “alle zwanen die ik heb gezien zijn wit, dus alle zwanen zijn wit.” Dat is nuttig, maar geeft geen zekerheid: in Australië leven zwarte zwanen. Zo redeneren veel wetenschappen, altijd bereid zichzelf te corrigeren.',
      ],
      ejemplo: {
        enunciado: '“Als het regent, wordt de grond nat. De grond is nat. Dus het heeft geregend.” Is dat geldig?',
        pasos: [
          { texto: 'Nee: de grond kan om een andere reden nat zijn, bijvoorbeeld door een sproeier.' },
          { texto: 'Dit is de drogreden van het bevestigen van de consequent. Geldig zou zijn: “het regent, dus de grond wordt nat”.' },
        ],
      },
      preguntas: [
        { p: 'Wat zijn de premissen van een argument?', o: ['De redenen die de conclusie ondersteunen', 'De conclusie', 'De titel', 'De vragen'], c: 0 },
        { p: 'Bij een geldig deductief argument met ware premissen is de conclusie…', o: ['Noodzakelijk waar', 'Waarschijnlijk onwaar', 'Altijd twijfelachtig', 'Niet relevant'], c: 0 },
        { p: 'Wie bestudeerde het syllogisme?', o: ['Aristoteles', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '“Alle vissen kunnen vliegen; Nemo is een vis; dus Nemo kan vliegen” is…', o: ['Geldig, maar niet deugdelijk', 'Deugdelijk', 'Ongeldig', 'Inductief'], c: 0, x: 'De vorm klopt (geldig), maar een premisse is onwaar, dus het is niet deugdelijk.' },
        { p: 'Wat is inductie?', o: ['Generaliseren op basis van waargenomen gevallen', 'Met absolute zekerheid afleiden', 'Premissen verzinnen', 'De conclusie ontkennen'], c: 0 },
        { p: 'Wat leert het voorbeeld van de zwarte zwanen?', o: ['Inductie geeft geen zekerheid', 'Alle zwanen zijn wit', 'Deductie faalt altijd', 'Zwanen bestaan niet'], c: 0 },
        { p: '“Als het regent, wordt de grond nat; hij is nat; dus het heeft geregend” is…', o: ['Een drogreden: het bevestigen van de consequent', 'Een geldig argument', 'Een correct syllogisme', 'Een perfecte inductie'], c: 0 },
        { p: 'Een argument is deugdelijk als het…', o: ['Geldig is en ware premissen heeft', 'Lang is', 'De meerderheid overtuigt', 'Vaktermen gebruikt'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'Wat kunnen we weten?',
      teoria: [
        'Sinds Plato wordt kennis gedefinieerd als ware, gerechtvaardigde overtuiging: toevallig goed gokken is niet genoeg, je hebt goede redenen nodig. De kennisleer onderzoekt wat als goede reden telt.',
        'Rationalisten, zoals Descartes, vertrouwden op de rede: door aan alles te twijfelen kwam hij bij iets onbetwijfelbaars uit, “ik denk, dus ik ben”. Empiristen, zoals John Locke en David Hume, stelden dat alle kennis uit ervaring komt: de geest begint als een onbeschreven blad.',
        'Immanuel Kant probeerde beide standpunten te verenigen: kennis begint bij de ervaring, maar de geest ordent die met eigen vormen, zoals ruimte, tijd en causaliteit. Het scepticisme herinnert ons er op zijn beurt aan dat we ons kunnen vergissen en dat het verstandig is onze zekerheden te herzien.',
      ],
      ejemplo: {
        enunciado: 'Je kijkt op een stilstaande klok die toevallig precies de juiste tijd aangeeft. Weet je hoe laat het is?',
        pasos: [
          { texto: 'Je overtuiging is waar en lijkt gerechtvaardigd, want je hebt op een klok gekeken.' },
          { texto: 'Maar je zat er bij toeval goed: veel filosofen zouden zeggen dat dat geen kennis is. Zulke gevallen stellen de klassieke definitie op de proef.' },
        ],
      },
      preguntas: [
        { p: 'Hoe wordt kennis klassiek gedefinieerd?', o: ['Ware, gerechtvaardigde overtuiging', 'Elke mening', 'Wat de meerderheid zegt', 'Wat je voelt'], c: 0 },
        { p: '“Ik denk, dus ik ben” is van…', o: ['Descartes', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: 'Wat stellen empiristen?', o: ['Dat alle kennis uit ervaring komt', 'Dat we alles al weten bij de geboorte', 'Dat de rede nutteloos is', 'Dat niets bestaat'], c: 0 },
        { p: 'Waarop vertrouwden rationalisten?', o: ['Op de rede', 'Alleen op de zintuigen', 'Op de traditie', 'Op het toeval'], c: 0 },
        { p: 'Welke filosoof probeerde rationalisme en empirisme te verenigen?', o: ['Kant', 'Socrates', 'Thales', 'Sartre'], c: 0 },
        { p: 'Het beeld van de geest als “onbeschreven blad” hoort bij het…', o: ['Empirisme', 'Rationalisme', 'Existentialisme', 'Utilitarisme'], c: 0 },
        { p: 'Wat levert het scepticisme op?', o: ['Het besef dat we ons kunnen vergissen', 'Absolute zekerheid', 'Het afwijzen van elke vraag', 'Alles geloven wat je hoort'], c: 0 },
        { p: 'De juiste tijd aflezen van een stilstaande klok laat zien dat…', o: ['Een ware overtuiging niet altijd kennis is', 'Klokken nutteloos zijn', 'Alles kennis is', 'Tijd niet bestaat'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Wetenschapsfilosofie',
      teoria: [
        'De wetenschapsfilosofie vraagt wat een theorie wetenschappelijk maakt. Francis Bacon pleitte ervoor te observeren en te experimenteren in plaats van blind te vertrouwen op autoriteit: dat is de oorsprong van de experimentele methode.',
        'Karl Popper stelde het criterium van falsifieerbaarheid voor: een theorie is wetenschappelijk als een waarneming zou kunnen aantonen dat ze onjuist is. “Alle metalen zetten uit bij verhitting” is falsifieerbaar; “iets mysterieus stuurt ons lot” niet. Volgens Popper gaat de wetenschap vooruit door haar theorieën te toetsen en te proberen ze te weerleggen.',
        'Thomas Kuhn beschreef hoe de wetenschap werkt binnen een paradigma, een gedeeld kader, tot de anomalieën zich opstapelen en er een wetenschappelijke revolutie volgt, zoals de overgang van het model van Ptolemaeus, met de aarde in het midden, naar dat van Copernicus.',
      ],
      ejemplo: {
        enunciado: '“Deze armband verbetert je energie op manieren die geen enkel apparaat kan meten.” Is dat een wetenschappelijke bewering?',
        pasos: [
          { texto: 'Er is geen enkele mogelijke waarneming die zou kunnen aantonen dat het onjuist is.' },
          { texto: 'Volgens Popper is de bewering niet falsifieerbaar en dus niet wetenschappelijk, ook al wordt ze in vaktermen verpakt.' },
        ],
      },
      preguntas: [
        { p: 'Wat is falsifieerbaarheid volgens Popper?', o: ['Dat een waarneming zou kunnen aantonen dat een theorie onjuist is', 'Dat een theorie onjuist is', 'Dat niemand haar begrijpt', 'Dat ze heel oud is'], c: 0 },
        { p: 'Welke van deze beweringen is falsifieerbaar?', o: ['Alle metalen zetten uit bij verhitting', 'Een onzichtbare, onmeetbare kracht leidt ons', 'Het lot staat vast', 'Alles gebeurt met een reden'], c: 0 },
        { p: 'Wat is een paradigma volgens Kuhn?', o: ['Een gedeeld kader waarbinnen de wetenschap werkt', 'Een mislukt experiment', 'Een natuurwet', 'Een schoolboek'], c: 0 },
        { p: 'Welk voorbeeld van een wetenschappelijke revolutie is klassiek?', o: ['Van Ptolemaeus naar Copernicus', 'Van het wiel naar de kar', 'Van papier naar scherm', 'Van Latijn naar Nederlands'], c: 0 },
        { p: 'Waar pleitte Francis Bacon voor?', o: ['Observeren en experimenteren in plaats van op autoriteit te vertrouwen', 'Alleen op de klassieken vertrouwen', 'Geen experimenten doen', 'Dat wetenschap onmogelijk is'], c: 0 },
        { p: 'Volgens Popper gaat de wetenschap vooruit door…', o: ['Te proberen haar theorieën te weerleggen', 'Steeds hetzelfde te bevestigen', 'De gegevens te negeren', 'Te stemmen'], c: 0 },
        { p: 'Wat leidt volgens Kuhn tot een wetenschappelijke revolutie?', o: ['Het opstapelen van anomalieën', 'Een regeringswissel', 'De mode', 'Puur toeval'], c: 0 },
        { p: 'Een bewering die door geen enkele waarneming te weerleggen is, is volgens Popper…', o: ['Niet wetenschappelijk', 'Het meest wetenschappelijk', 'Altijd waar', 'Een wet'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Ethische theorieën',
      teoria: [
        'Het utilitarisme van Jeremy Bentham en John Stuart Mill beoordeelt handelingen naar hun gevolgen: juist is wat het grootste welzijn oplevert voor het grootste aantal mensen.',
        'De plichtethiek (deontologie) van Immanuel Kant beoordeelt handelingen naar de plicht, niet naar de uitkomst. Zijn categorisch imperatief vraagt je alleen te handelen volgens regels waarvan je zou kunnen willen dat iedereen ze volgt, en mensen altijd als doel te behandelen, nooit alleen als middel.',
        'De deugdethiek van Aristoteles vraagt wat voor mens je wilt zijn: deugden als moed en vrijgevigheid zijn een midden tussen twee uitersten en je verwerft ze door oefening, op weg naar een geslaagd leven (eudaimonia).',
      ],
      ejemplo: {
        enunciado: 'Mag je tegen een vriend liegen om zijn gevoelens te sparen? Wat zou elke theorie zeggen?',
        pasos: [
          { texto: 'Een utilitarist zou de gevolgen afwegen: als de leugen groter leed voorkomt, kan ze gerechtvaardigd zijn.' },
          { texto: 'Kant zou nee zeggen: je kunt niet willen dat iedereen liegt. Aristoteles zou het midden zoeken tussen wreedheid en bedrog: de waarheid zeggen, met tact.' },
        ],
      },
      preguntas: [
        { p: 'Hoe beoordeelt het utilitarisme handelingen?', o: ['Naar hun gevolgen', 'Alleen naar de bedoeling', 'Naar de traditie', 'Naar de wet'], c: 0 },
        { p: 'Wie zijn utilitaristische denkers?', o: ['Bentham en Mill', 'Plato en Socrates', 'Kant en Descartes', 'Popper en Kuhn'], c: 0 },
        { p: 'Waarop is de ethiek van Kant gebaseerd?', o: ['Op de plicht', 'Op genot', 'Op het resultaat', 'Op de meerderheid'], c: 0 },
        { p: 'Mensen altijd als doel en nooit alleen als middel behandelen is een idee van…', o: ['Kant', 'Bentham', 'Aristoteles', 'Hume'], c: 0 },
        { p: 'Voor Aristoteles is deugd…', o: ['Een midden tussen twee uitersten', 'Altijd doen wat de wet zegt', 'Zoveel mogelijk genot zoeken', 'Gehoorzamen zonder nadenken'], c: 0 },
        { p: 'Hoe verwerf je volgens Aristoteles deugden?', o: ['Door oefening', 'Bij de geboorte', 'Door een boek te lezen', 'Door loting'], c: 0 },
        { p: 'Moed is het midden tussen…', o: ['Lafheid en roekeloosheid', 'Vreugde en verdriet', 'Rijkdom en armoede', 'Dag en nacht'], c: 0 },
        { p: '“Het grootste geluk voor het grootste aantal” vat samen…', o: ['Het utilitarisme', 'De plichtethiek', 'De deugdethiek', 'Het scepticisme'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Rechtvaardigheid en samenleving',
      teoria: [
        'Theorieën van het sociaal contract verklaren de staat als een afspraak tussen mensen. Thomas Hobbes dacht dat het leven zonder staat “eenzaam, armoedig, beestachtig en kort” zou zijn, en dat we een sterke macht aanvaarden in ruil voor veiligheid. John Locke verdedigde natuurlijke rechten op leven, vrijheid en eigendom, die de overheid moet beschermen.',
        'Jean-Jacques Rousseau sprak over de “algemene wil”: legitieme wetten zijn wetten die het volk zichzelf oplegt. Deze ideeën inspireerden de revoluties en de moderne democratieën.',
        'In de twintigste eeuw bedacht John Rawls de sluier van onwetendheid: de regels van een samenleving kiezen zonder te weten welke plek je er zelf in zou krijgen (rijk of arm, gezond of ziek). Zo, zei hij, zouden we regels kiezen die voor iedereen rechtvaardig zijn. Robert Nozick verdedigde daarentegen dat rechtvaardigheid betekent dat je rechtmatig verworven eigendom respecteert.',
      ],
      ejemplo: {
        enunciado: 'Je moet het zorgstelsel van een land ontwerpen zonder te weten of je rijk of arm wordt. Wat zou je doen?',
        pasos: [
          { texto: 'Dit is het gedachte-experiment van de sluier van onwetendheid van Rawls.' },
          { texto: 'Omdat je arm of ziek zou kunnen zijn, zou je waarschijnlijk voor iedereen een minimum aan zorg garanderen.' },
        ],
      },
      preguntas: [
        { p: 'Wat verklaart het sociaal contract?', o: ['De staat als een afspraak tussen mensen', 'Het ontstaan van het heelal', 'Hoe je een arbeidscontract opstelt', 'De evolutie van soorten'], c: 0 },
        { p: 'Volgens Hobbes zou het leven zonder staat zijn…', o: ['Eenzaam, armoedig, beestachtig en kort', 'Gelukkig en vreedzaam', 'Net als nu', 'Rechtvaardiger'], c: 0 },
        { p: 'Welke natuurlijke rechten verdedigde Locke?', o: ['Leven, vrijheid en eigendom', 'Eten, kleding en een huis', 'Alleen stemmen en gekozen worden', 'Geen enkel'], c: 0 },
        { p: 'Met wie wordt de “algemene wil” verbonden?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'Wat is de sluier van onwetendheid van Rawls?', o: ['Regels kiezen zonder te weten welke plek je krijgt', 'Niet kunnen lezen', 'Wetten geheimhouden', 'Geheim stemmen'], c: 0 },
        { p: 'Wat verdedigde Nozick tegenover Rawls?', o: ['Dat rechtvaardig is wie rechtmatig verworven eigendom respecteert', 'Dat alles gelijk verdeeld moet worden', 'Dat staat en wetten overbodig zijn', 'Dat de sluier verplicht is'], c: 0 },
        { p: 'Wat inspireerden de theorieën van het sociaal contract?', o: ['De revoluties en moderne democratieën', 'De absolute monarchieën van de middeleeuwen', 'De landbouw', 'De Griekse filosofie'], c: 0 },
        { p: 'Volgens Hobbes aanvaarden we een sterke macht in ruil voor…', o: ['Veiligheid', 'Rijkdom', 'Vermaak', 'Reizen'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bio-ethiek en toegepaste ethiek',
      teoria: [
        'Bio-ethiek past de ethiek toe op geneeskunde, biologie en technologie. De vier klassieke beginselen zijn: autonomie (de beslissingen van ieder over het eigen lichaam respecteren), weldoen (goed doen), niet-schaden (geen schade berokkenen) en rechtvaardigheid (middelen eerlijk verdelen).',
        'Uit autonomie volgt geïnformeerde toestemming: vóór een behandeling of deelname aan onderzoek moet iemand de risico\'s begrijpen en vrijwillig instemmen. Veel dilemma\'s ontstaan als beginselen botsen, bijvoorbeeld wanneer wat iemand wil hem schade kan doen.',
        'Toegepaste ethiek bestudeert ook nieuwe technologieën: genetische modificatie, privacy van gegevens en kunstmatige intelligentie roepen vragen op zoals wie verantwoordelijk is voor de beslissingen van een machine en hoe je voorkomt dat die discrimineert. Er zijn geen automatische antwoorden: het gaat erom goed te argumenteren.',
      ],
      ejemplo: {
        enunciado: 'Een ziekenhuis wil een algoritme gebruiken om te bepalen wie het eerst geholpen wordt. Welke ethische vragen roept dat op?',
        pasos: [
          { texto: 'Rechtvaardigheid: behandelt het iedereen gelijk, of benadeelt het sommige groepen door de manier waarop het getraind is?' },
          { texto: 'Verantwoordelijkheid en transparantie: wie is aansprakelijk als het zich vergist, en kunnen patiënten weten waarom zo besloten is?' },
        ],
      },
      preguntas: [
        { p: 'Wat bestudeert de bio-ethiek?', o: ['Ethiek toegepast op geneeskunde, biologie en technologie', 'De biologie van planten', 'De geschiedenis van de geneeskunde', 'De scheikunde van medicijnen'], c: 0 },
        { p: 'Wat vraagt het beginsel van autonomie?', o: ['De beslissingen van ieder over zichzelf respecteren', 'Dat de arts altijd beslist', 'Dat niemand iets beslist', 'Doen wat de meerderheid zegt'], c: 0 },
        { p: 'Wat betekent “niet-schaden”?', o: ['Geen schade berokkenen', 'Koste wat kost goed doen', 'Middelen verdelen', 'Meer onderzoek doen'], c: 0 },
        { p: 'Wat is geïnformeerde toestemming?', o: ['Vrijwillig instemmen met een behandeling en de risico\'s begrijpen', 'Tekenen zonder te lezen', 'De familie voor je laten beslissen', 'Een zorgverzekering'], c: 0 },
        { p: 'Welk beginsel vraagt om middelen eerlijk te verdelen?', o: ['Rechtvaardigheid', 'Autonomie', 'Weldoen', 'Niet-schaden'], c: 0 },
        { p: 'Wanneer ontstaan bio-ethische dilemma\'s?', o: ['Als beginselen met elkaar botsen', 'Nooit', 'Alleen in films', 'Alleen bij dieren'], c: 0 },
        { p: 'Welke ethische vraag roept kunstmatige intelligentie op?', o: ['Wie verantwoordelijk is voor de beslissingen van een machine', 'Welke kleur ze heeft', 'Hoeveel ze weegt', 'Welke taal ze spreekt'], c: 0 },
        { p: 'Hoeveel klassieke beginselen heeft de bio-ethiek?', o: ['Vier', 'Twee', 'Tien', 'Eén'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Wat filosofie is en hoe ze ontstond, en twee van haar grote vragen: wat de geest is en of we vrij zijn.',
      errores: [
        'Denken dat filosofie alleen meningen geeft: ze zoekt redenen en toetst die.',
        'Determinisme verwarren met fatalisme: het zegt niet dat niets ertoe doet, maar dat alles oorzaken heeft.',
        'Denken dat de turingtest bewijst dat een machine iets voelt: hij kijkt alleen naar hoe ze praat.',
      ],
      consejo: 'Neem een van je overtuigingen en vraag drie keer achter elkaar “waarom?”, zoals Socrates zou doen.',
    },
    conocer: {
      intro: 'Hoe je goed redeneert, wat telt als iets weten en wat wetenschap onderscheidt van wat er alleen op lijkt.',
      errores: [
        'Een geldig argument verwarren met een waar argument: geldigheid gaat over de vorm.',
        'Denken dat inductie zekerheid geeft: ze generaliseert en kan ernaast zitten.',
        'Denken dat een theorie wetenschappelijker is naarmate ze minder te weerleggen valt: het is precies andersom.',
      ],
      consejo: 'Vraag je bij een bewering af: welke waarneming zou kunnen aantonen dat ze onjuist is?',
    },
    etica: {
      intro: 'De grote ethische theorieën, wat een samenleving rechtvaardig maakt en hoe dat alles wordt toegepast op geneeskunde en technologie.',
      errores: [
        'Denken dat er één theorie is die alle dilemma\'s oplost: elke theorie belicht iets anders.',
        'Het utilitarisme terugbrengen tot “het doel heiligt de middelen”: het welzijn van alle betrokkenen telt.',
        'Ethiek zien als een lijst met verboden: het gaat erom te leren beargumenteren wat het beste is om te doen.',
      ],
      consejo: 'Neem een dilemma uit het nieuws en bekijk het met de drie theorieën: gevolgen, plicht en deugd.',
    },
  },
}
