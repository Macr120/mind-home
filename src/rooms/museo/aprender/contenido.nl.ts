import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'De oudheid',
    moderna: 'Nieuwe en nieuwste tijd',
    patrimonio: 'Erfgoed en herinnering',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'De eerste beschavingen',
      teoria: [
        'Zo’n 11.000 jaar geleden begonnen mensen in de Vruchtbare Sikkel (tussen Eufraat en Tigris, de Nijl en de Levant) met akkerbouw en veeteelt: er ontstonden dorpen en, dankzij overschotten, steden.',
        'In Mesopotamië vonden de Sumeriërs rond 3200 v.Chr. het spijkerschrift uit, op kleitabletten. Babylon liet een van de eerste wetboeken na: dat van Hammurabi.',
        'In Egypte hielden de Nijl en zijn overstromingen een rijk in stand dat door farao’s werd geregeerd, met hiërogliefen en piramides als koningsgraven.',
      ],
      ejemplo: {
        enunciado: 'Waarom ontstaan de eerste beschavingen bij grote rivieren?',
        pasos: [{ texto: 'Rivieren geven water om te irrigeren en bij elke overstroming vruchtbare grond.' }, { texto: 'Meer voedsel maakt meer mensen, steden en beroepen naast landbouw mogelijk.' }],
      },
      preguntas: [
        { p: 'Welk volk vond het spijkerschrift uit?', o: ['De Sumeriërs', 'De Egyptenaren', 'De Grieken', 'De Feniciërs'], c: 0 },
        { p: 'Tussen welke rivieren lag Mesopotamië?', o: ['Eufraat en Tigris', 'Nijl en Jordaan', 'Indus en Ganges', 'Donau en Rijn'], c: 0, x: 'Mesopotamië betekent „tussen de rivieren”.' },
        { p: 'Wat was de Codex Hammurabi?', o: ['Een van de eerste verzamelingen geschreven wetten', 'Een Egyptische kalender', 'Een Grieks heldendicht', 'Een kaart van Babylon'], c: 0 },
        { p: 'Waarvoor werden de piramides van Gizeh gebouwd?', o: ['Als graven van farao’s', 'Als Griekse tempels', 'Als graanschuren', 'Als Romeinse sterrenwachten'], c: 0 },
        { p: 'Welke verandering maakte de eerste steden mogelijk?', o: ['De landbouw', 'De boekdrukkunst', 'Het waterrad', 'Papiergeld'], c: 0 },
      ],
      fechas: [
        { t: 'Eerste landbouwdorpen in de Vruchtbare Sikkel', a: -9000 },
        { t: 'Spijkerschrift in Sumer', a: -3200 },
        { t: 'Grote Piramide van Gizeh', a: -2560 },
        { t: 'Codex Hammurabi', a: -1754 },
        { t: 'Regering van Toetanchamon', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'Het oude Griekenland',
      teoria: [
        'Griekenland was geen land maar een verzameling onafhankelijke stadstaten (poleis), zoals Athene en Sparta, die taal, goden en de Olympische Spelen deelden.',
        'Athene bedacht de democratie: mannelijke burgers stemden in de volksvergadering over wetten (vrouwen, slaven en vreemdelingen waren uitgesloten). Daar dachten Socrates, Plato en Aristoteles, de grondleggers van de westerse filosofie.',
        'Alexander de Grote, koning van Macedonië, veroverde het gebied van Griekenland tot India en verspreidde de Griekse cultuur in het Oosten: het hellenisme.',
      ],
      ejemplo: {
        enunciado: 'Waarin lijkt de Atheense democratie op de huidige, en waarin niet?',
        pasos: [{ texto: 'Gelijk: over wetten wordt gestemd.' }, { texto: 'Anders: men stemde rechtstreeks, en slechts een minderheid van de bevolking mocht dat.' }],
      },
      preguntas: [
        { p: 'Wat was een polis?', o: ['Een onafhankelijke stadstaat', 'Een tempel', 'Een soort schip', 'Een leger'], c: 0 },
        { p: 'Welke Griekse stad is de bakermat van de democratie?', o: ['Athene', 'Sparta', 'Troje', 'Korinthe'], c: 0 },
        { p: 'Wie was de leraar van Alexander de Grote?', o: ['Aristoteles', 'Socrates', 'Homerus', 'Pythagoras'], c: 0 },
        { p: 'Wie mocht in het klassieke Athene NIET stemmen?', o: ['Vrouwen, slaven en vreemdelingen', 'Alleen slaven', 'Soldaten', 'Mensen boven de 40'], c: 0 },
        { p: 'Aan wie worden de Ilias en de Odyssee toegeschreven?', o: ['Homerus', 'Plato', 'Herodotus', 'Sophocles'], c: 0 },
      ],
      fechas: [
        { t: 'Eerste Olympische Spelen', a: -776 },
        { t: 'Democratische hervormingen van Kleisthenes in Athene', a: -508 },
        { t: 'Slag bij Marathon', a: -490 },
        { t: 'Dood van Socrates', a: -399 },
        { t: 'Dood van Alexander de Grote', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Rome',
      teoria: [
        'Volgens de legende stichtte Romulus Rome in 753 v.Chr. Het was een koninkrijk, daarna een republiek (bestuurd door consuls en de Senaat) en vanaf Augustus een keizerrijk.',
        'Rome beheerste de hele Middellandse Zee en liet het Latijn na (moeder van het Spaans, Frans, Italiaans…), het Romeins recht, wegen, aquaducten en steden in heel Europa.',
        'In 395 viel het rijk in tweeën uiteen. Het West-Romeinse viel in 476; het Oost-Romeinse (Byzantium) bleef bestaan tot 1453.',
      ],
      ejemplo: {
        enunciado: 'Waarom noemen we het Frans een Romaanse taal?',
        pasos: [{ texto: 'Het komt van het Latijn dat de Romeinen in Gallië spraken.' }, { texto: '„Romaans” betekent „op de manier van Rome”.' }],
      },
      preguntas: [
        { p: 'Wie was de eerste Romeinse keizer?', o: ['Augustus', 'Julius Caesar', 'Nero', 'Constantijn'], c: 0, x: 'Julius Caesar was dictator, maar nooit keizer.' },
        { p: 'Welke taal spraken de Romeinen?', o: ['Latijn', 'Grieks', 'Italiaans', 'Etruskisch'], c: 0 },
        { p: 'Welke stad bedolf de Vesuvius in het jaar 79?', o: ['Pompeii', 'Rome', 'Carthago', 'Athene'], c: 0 },
        { p: 'Welk orgaan had veel macht in de Romeinse Republiek?', o: ['De Senaat', 'De farao', 'De volksvergadering van Sparta', 'Het Engelse parlement'], c: 0 },
        { p: 'Welk deel van het rijk bleef bestaan tot 1453?', o: ['Het oostelijke (Byzantium)', 'Het westelijke', 'Hispania', 'Geen van beide'], c: 0 },
      ],
      fechas: [
        { t: 'Legendarische stichting van Rome', a: -753 },
        { t: 'De Romeinse Republiek ontstaat', a: -509 },
        { t: 'Moord op Julius Caesar', a: -44 },
        { t: 'De Vesuvius bedelft Pompeii', a: 79 },
        { t: 'Val van het West-Romeinse Rijk', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'De beschavingen van Amerika',
      teoria: [
        'In Meso-Amerika waren de Olmeken een van de eerste complexe culturen. Daarna kwamen Teotihuacan, de Maya’s —met een eigen schrift, een zeer nauwkeurige kalender en het gebruik van de nul— en in de 14e eeuw de Mexica, die Tenochtitlan stichtten op een eilandje in het Texcocomeer.',
        'In de Andes bouwden de Inca’s het grootste rijk van Amerika, verbonden door duizenden kilometers wegen, met Cusco als hoofdstad en steden als Machu Picchu.',
        'De komst van de Europeanen vanaf 1492 bracht verovering, epidemieën die de bevolking decimeerden en een uitwisseling van planten, dieren en culturen tussen continenten.',
      ],
      ejemplo: {
        enunciado: 'Welke producten uit Amerika veranderden het eten van de wereld?',
        pasos: [{ texto: 'Maïs, aardappel, tomaat, cacao en chilipeper.' }, { texto: 'Ze reisden naar Europa, Afrika en Azië in de zogeheten Columbiaanse uitwisseling.' }],
      },
      preguntas: [
        { p: 'Welke cultuur gebruikte de nul en een zeer nauwkeurige kalender?', o: ['De Maya’s', 'De Inca’s', 'De Olmeken', 'De Guaraní'], c: 0 },
        { p: 'Waar stichtten de Mexica Tenochtitlan?', o: ['Op een eilandje in het Texcocomeer', 'Op het schiereiland Yucatán', 'In de Andes', 'Aan de Grote Oceaan'], c: 0 },
        { p: 'Wat was de hoofdstad van het Incarijk?', o: ['Cusco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Welk van deze voedingsmiddelen komt uit Amerika?', o: ['Cacao', 'Tarwe', 'Rijst', 'Suikerriet'], c: 0 },
        { p: 'Wat hield het Incarijk bij elkaar?', o: ['Een netwerk van wegen', 'Een grote bevaarbare rivier', 'Een stenen muur', 'Een spoorlijn'], c: 0 },
      ],
      fechas: [
        { t: 'Bloei van de Olmeken', a: -1200 },
        { t: 'Begin van de klassieke Mayaperiode', a: 250 },
        { t: 'Stichting van Tenochtitlan', a: 1325 },
        { t: 'Bouw van Machu Picchu', a: 1450 },
        { t: 'Val van Tenochtitlan', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renaissance en ontdekkingsreizen',
      teoria: [
        'In de 15e en 16e eeuw, eerst in Italië en daarna in heel Europa, keek men opnieuw naar Griekenland en Rome: het humanisme zette de mens centraal. Leonardo da Vinci, Michelangelo en Rafaël zijn de grote kunstenaars.',
        'De boekdrukkunst van Gutenberg (rond 1450) maakte boeken goedkoper en versnelde de verspreiding van ideeën, ook die van Luther, die in 1517 de Reformatie begon.',
        'Portugal en Castilië zochten zeeroutes naar Azië: Columbus bereikte Amerika in 1492 en de expeditie van Magalhães en Elcano voer als eerste rond de wereld.',
      ],
      ejemplo: {
        enunciado: 'Waarom hielp de boekdrukkunst de Reformatie?',
        pasos: [{ texto: 'Luthers ideeën werden in een paar weken duizenden keren gedrukt.' }, { texto: 'Vroeger kostte het overschrijven van een boek maanden.' }],
      },
      preguntas: [
        { p: 'Wie schilderde de Mona Lisa?', o: ['Leonardo da Vinci', 'Michelangelo', 'Rafaël', 'Botticelli'], c: 0 },
        { p: 'Welke uitvinding van Gutenberg veranderde de verspreiding van kennis?', o: ['Drukken met losse letters', 'De telescoop', 'Het kompas', 'De mechanische klok'], c: 0 },
        { p: 'Wie begon de Reformatie?', o: ['Maarten Luther', 'Johannes Calvijn', 'Erasmus', 'Hendrik VIII'], c: 0 },
        { p: 'Welke expeditie voer als eerste rond de wereld?', o: ['Die van Magalhães en Elcano', 'Die van Columbus', 'Die van Vasco da Gama', 'Die van Marco Polo'], c: 0 },
        { p: 'Wat zette het humanisme centraal?', o: ['De mens', 'De Kerk', 'De koning', 'De wilde natuur'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg drukt met losse letters', a: 1450 },
        { t: 'Val van Constantinopel', a: 1453 },
        { t: 'Columbus bereikt Amerika', a: 1492 },
        { t: 'Luther publiceert zijn 95 stellingen', a: 1517 },
        { t: 'Einde van de eerste reis rond de wereld', a: 1522 },
        { t: 'Copernicus publiceert dat de aarde om de zon draait', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'Het tijdperk van de revoluties',
      teoria: [
        'De Verlichting (18e eeuw) verdedigde rede, vrijheid en scheiding der machten tegen de absolute monarchie. Haar ideeën inspireerden de onafhankelijkheid van de Verenigde Staten (1776) en de Franse Revolutie (1789), met het motto „vrijheid, gelijkheid, broederschap”.',
        'Tussen 1810 en 1825 werd bijna heel Spaans-Amerika onafhankelijk van Spanje.',
        'Tegelijk begon in Groot-Brittannië de Industriële Revolutie: de stoommachine, fabrieken en de spoorweg veranderden werk en steden.',
      ],
      ejemplo: {
        enunciado: 'Wat hebben de onafhankelijkheid van de VS en de Franse Revolutie gemeen?',
        pasos: [{ texto: 'Beide steunen op de ideeën van de Verlichting.' }, { texto: 'Ze verwerpen de absolute macht van een koning en roepen burgerrechten uit.' }],
      },
      preguntas: [
        { p: 'Welke gebeurtenis geldt als begin van de Franse Revolutie?', o: ['De bestorming van de Bastille', 'De kroning van Napoleon', 'De slag bij Waterloo', 'De dood van Lodewijk XIV'], c: 0 },
        { p: 'Waar begon de Industriële Revolutie?', o: ['In Groot-Brittannië', 'In Frankrijk', 'In de Verenigde Staten', 'In Duitsland'], c: 0 },
        { p: 'Wie stelde de scheiding der machten voor?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoleon'], c: 0 },
        { p: 'Welke 18e-eeuwse beweging verdedigde de rede tegenover traditie?', o: ['De Verlichting', 'De Renaissance', 'De Romantiek', 'De Contrareformatie'], c: 0 },
        { p: 'Welke uitvinding dreef de eerste fabrieken aan?', o: ['De stoommachine', 'De elektromotor', 'De benzinemotor', 'Kernenergie'], c: 0 },
      ],
      fechas: [
        { t: 'Watt krijgt octrooi op zijn stoommachine', a: 1769 },
        { t: 'Onafhankelijkheid van de Verenigde Staten', a: 1776 },
        { t: 'Bestorming van de Bastille', a: 1789 },
        { t: 'Grito de Dolores: begin van de Mexicaanse onafhankelijkheid', a: 1810 },
        { t: 'Brazilië schaft de slavernij af', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'De 20e eeuw',
      teoria: [
        'Twee wereldoorlogen (1914–1918 en 1939–1945) tekenden de eeuw. De tweede, met de Holocaust en de atoombommen, leidde in 1945 tot de oprichting van de VN.',
        'Daarna kwam de Koude Oorlog tussen de Verenigde Staten en de Sovjet-Unie: wapenwedloop en ruimtewedloop, die in 1969 mensen op de maan bracht. Hij eindigde met de val van de Berlijnse Muur (1989) en het einde van de USSR (1991).',
        'Het was ook de eeuw van de dekolonisatie van Afrika en Azië, het vrouwenkiesrecht, de burgerrechten en de geboorte van internet.',
      ],
      ejemplo: {
        enunciado: 'Waarom heette de Koude Oorlog „koud”?',
        pasos: [{ texto: 'De twee supermachten vochten nooit rechtstreeks tegen elkaar.' }, { texto: 'Ze wedijverden met wapens, spionage, propaganda en oorlogen in andere landen.' }],
      },
      preguntas: [
        { p: 'Welke organisatie werd in 1945 opgericht om een nieuwe wereldoorlog te voorkomen?', o: ['De VN', 'De NAVO', 'De Europese Unie', 'De Volkenbond'], c: 0, x: 'De Volkenbond was die van 1919, en die faalde.' },
        { p: 'Wie liep als eerste mens op de maan?', o: ['Neil Armstrong', 'Joeri Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin was de eerste in de ruimte (1961).' },
        { p: 'Waar stond de val van de Berlijnse Muur voor?', o: ['Het einde van de Koude Oorlog', 'Het begin van de Tweede Wereldoorlog', 'De oprichting van de VN', 'De maanlanding'], c: 0 },
        { p: 'Welke gebeurtenis ontketende de Eerste Wereldoorlog?', o: ['De moord op aartshertog Frans Ferdinand', 'De inval in Polen', 'De aanval op Pearl Harbor', 'De Russische Revolutie'], c: 0, x: 'De inval in Polen opende de Tweede.' },
        { p: 'Tussen welke machten speelde de Koude Oorlog?', o: ['De Verenigde Staten en de Sovjet-Unie', 'Duitsland en Frankrijk', 'China en Japan', 'Het Verenigd Koninkrijk en Spanje'], c: 0 },
      ],
      fechas: [
        { t: 'Begin van de Mexicaanse Revolutie', a: 1910 },
        { t: 'Begin van de Eerste Wereldoorlog', a: 1914 },
        { t: 'Russische Revolutie', a: 1917 },
        { t: 'Begin van de Tweede Wereldoorlog', a: 1939 },
        { t: 'Maanlanding', a: 1969 },
        { t: 'Val van de Berlijnse Muur', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Hoe geschiedenis gemaakt wordt',
      teoria: [
        'Geschiedenis wordt gereconstrueerd met bronnen. Primaire bronnen komen uit de tijd zelf (een brief, een munt, een foto, een dagboek); secundaire bronnen zijn wat later op basis daarvan is geschreven (een schoolboek, een documentaire).',
        'Elke bron heeft een maker met belangen: vraag je af wie haar maakte, wanneer, voor wie en wat ze verzwijgt. Meerdere bronnen vergelijken is de basis van het vak.',
        'De archeologie bestudeert materiële resten en dateert ze met methoden als de koolstof-14-methode; musea bewaren ze en leggen ze uit aan het publiek.',
      ],
      ejemplo: {
        enunciado: 'Een krant uit 1810 die verslag doet van de Grito de Dolores: wat voor bron is dat?',
        pasos: [{ texto: 'Ze komt uit dezelfde tijd als de gebeurtenis.' }, { texto: 'Het is een primaire bron, al moet je haar met haar standpunt in gedachten lezen.' }],
      },
      preguntas: [
        { p: 'Welke is een primaire bron over de Franse Revolutie?', o: ['Een brief, geschreven in Parijs in 1789', 'Een huidig schoolboek', 'Een film uit 2010', 'Een Wikipedia-artikel'], c: 0 },
        { p: 'Waarvoor dient de koolstof-14-methode?', o: ['Om organische resten te dateren', 'Om schilderijen te reinigen', 'Om inscripties te vertalen', 'Om de hoogte van een gebouw te meten'], c: 0 },
        { p: 'Bronnen vergelijken betekent…', o: ['Nagaan waarin ze overeenkomen en waarin niet', 'De oudste houden', 'De langste overschrijven', 'Die je niet bevallen weggooien'], c: 0 },
        { p: 'Welke wetenschap bestudeert het verleden via materiële resten?', o: ['Archeologie', 'Astrologie', 'Geologie', 'Filologie'], c: 0 },
        { p: 'Een documentaire over de Maya’s uit 2020 is een … bron', o: ['Secundaire', 'Primaire', 'Archeologische', 'Mondelinge'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mythen en goden',
      teoria: [
        'Mythen zijn verhalen die de oorsprong van de wereld, de goden en de gewoonten van een volk verklaren. Ze willen geen geschiedschrijving zijn: ze geven waarden en een kijk op de wereld door.',
        'Elke cultuur had haar pantheon: Zeus en de Olympiërs in Griekenland (Jupiter in Rome), Ra en Osiris in Egypte, Odin en Thor in het Noorden, Quetzalcoatl en Huitzilopochtli in Meso-Amerika.',
        'Veel mythen delen patronen: de zondvloed, de held die afdaalt naar de onderwereld, de schepping uit chaos.',
      ],
      ejemplo: {
        enunciado: 'Wat verklaart de mythe van Prometheus?',
        pasos: [{ texto: 'Prometheus steelt het vuur van de goden om het aan de mensen te geven.' }, { texto: 'Hij verklaart de oorsprong van de techniek en de straf voor wie de goden trotseert.' }],
      },
      preguntas: [
        { p: 'Wie was de koning van de Griekse goden?', o: ['Zeus', 'Apollo', 'Poseidon', 'Hades'], c: 0 },
        { p: 'Onder welke naam kenden de Romeinen Zeus?', o: ['Jupiter', 'Mars', 'Neptunus', 'Saturnus'], c: 0 },
        { p: 'Welke Meso-Amerikaanse god was de „gevederde slang”?', o: ['Quetzalcoatl', 'Tlaloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'De Maya’s noemden hem Kukulkan.' },
        { p: 'Welke Noordse god draagt een hamer?', o: ['Thor', 'Odin', 'Loki', 'Freyr'], c: 0 },
        { p: 'Waarvoor dienden mythen?', o: ['Om de wereld te verklaren en waarden door te geven', 'Om exacte datums vast te leggen', 'Om belasting te innen', 'Om wetten te schrijven'], c: 0 },
      ],
    },
  },
}
