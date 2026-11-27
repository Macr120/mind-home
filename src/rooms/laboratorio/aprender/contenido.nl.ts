import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Materie',
    movimiento: 'Beweging en energie',
    vida: 'Het leven',
    quimica: 'Chemische reacties',
    ondas: 'Warmte, golven en licht',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Fasen van materie en dichtheid',
      teoria: [
        'Alles wat ruimte inneemt en massa heeft, is materie. De bekendste fasen zijn vast (vaste vorm en vast volume), vloeibaar (vast volume, neemt de vorm van het vat aan) en gas (geen vaste vorm of volume). Plasma is een vierde fase, die van de sterren.',
        'Faseovergangen hangen af van temperatuur en druk: smelten (vast naar vloeibaar), verdampen (vloeibaar naar gas), condenseren (gas naar vloeibaar), stollen en sublimeren (vast meteen naar gas).',
        'Dichtheid zegt hoeveel massa er in een volume past: $ρ = m / V$. Water heeft 1 g/cm³; wat minder dicht is dan water, drijft.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Een blok van 54 g neemt 20 cm³ in. Wat is de dichtheid?',
        pasos: [{ texto: 'Deel de massa door het volume: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: het is aluminium, en het zinkt in water.' }],
      },
      preguntas: [
        { p: 'Hoe heet de overgang van vast naar gas zonder vloeibaar te worden?', o: ['Sublimeren', 'Smelten', 'Condenseren', 'Verdampen'], c: 0, x: 'Droogijs (vast CO₂) sublimeert bij kamertemperatuur.' },
        { p: 'Welke fase heeft een vast volume maar neemt de vorm van het vat aan?', o: ['Vloeibaar', 'Vast', 'Gas', 'Plasma'], c: 0 },
        { p: 'Een voorwerp met dichtheid 0.8 g/cm³ in water…', o: ['Drijft', 'Zinkt', 'Blijft halverwege hangen', 'Lost op'], c: 0, x: 'Het drijft omdat het minder dicht is dan water (1 g/cm³).' },
        { p: 'Hoe heet de overgang van gas naar vloeibaar?', o: ['Condenseren', 'Sublimeren', 'Smelten', 'Stollen'], c: 0, x: 'Zo ontstaan druppels op een koud glas.' },
        { p: 'Bij welke temperatuur kookt water op zeeniveau?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 is in graden Fahrenheit, niet Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: 'Het atoom',
      teoria: [
        'Een atoom heeft een piepkleine kern met protonen (positieve lading) en neutronen (geen lading), omringd door een wolk van veel lichtere elektronen (negatieve lading).',
        'Het aantal protonen is het atoomnummer (Z) en bepaalt welk element het is: elk atoom met 6 protonen is koolstof. Verandert het aantal neutronen, dan is het een isotoop van hetzelfde element; neemt het elektronen op of staat het ze af, dan is het een ion.',
        'Het massagetal (A) is protonen plus neutronen: $neutronen = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Koolstof-14 heeft Z = 6. Hoeveel neutronen heeft het?',
        pasos: [{ texto: 'Het massagetal is 14.' }, { texto: '$N = 14 − 6 = 8$ neutronen.' }],
      },
      preguntas: [
        { p: 'Welk deeltje bepaalt welk element een atoom is?', o: ['Het proton', 'Het neutron', 'Het elektron', 'Het foton'], c: 0, x: 'Hun aantal is het atoomnummer Z.' },
        { p: 'Welke lading heeft een elektron?', o: ['Negatief', 'Positief', 'Geen', 'Hangt af van het element'], c: 0 },
        { p: 'Twee atomen met evenveel protonen maar verschillend aantal neutronen zijn…', o: ['Isotopen', 'Ionen', 'Moleculen', 'Verschillende elementen'], c: 0 },
        { p: 'Een atoom met A = 23 en Z = 11 heeft… neutronen', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. Het is natrium.' },
        { p: 'Een atoom dat een elektron verloren heeft, is daarna…', o: ['Positief geladen (kation)', 'Negatief geladen (anion)', 'Neutraal', 'Een ander element'], c: 0 },
        { p: 'Waar zit bijna alle massa van een atoom?', o: ['In de kern', 'In de elektronen', 'In de lege ruimte', 'Gelijk verdeeld'], c: 0 },
        { p: 'Welke lading heeft een neutron?', o: ['Geen', 'Positief', 'Negatief', 'Dubbel positief'], c: 0 },
        { p: 'Koolstof heeft Z = 6. Hoeveel elektronen heeft het neutrale atoom?', o: ['6', '12', '3', '0'], c: 0, x: 'Een neutraal atoom heeft evenveel elektronen als protonen.' },
      ],
    },
    'lab-tabla': {
      titulo: 'Het periodiek systeem en bindingen',
      teoria: [
        'Het periodiek systeem ordent de elementen op atoomnummer. De rijen zijn perioden en de kolommen groepen: elementen in dezelfde groep gedragen zich vergelijkbaar omdat ze evenveel elektronen in de buitenste schil hebben.',
        'Links staan de metalen (glanzend, geleidend), rechts de niet-metalen en in de laatste kolom de edelgassen, die bijna niet reageren.',
        'Atomen binden om hun buitenste schil te vullen: bij een ionbinding geeft het ene elektronen aan het andere (zout: NaCl); bij een atoombinding delen ze die (water: H₂O); bij een metaalbinding vormen ze een zee van elektronen.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: 'Welke binding zit er in een watermolecuul, H₂O?',
        pasos: [{ texto: 'Waterstof en zuurstof zijn niet-metalen: geen van beide staat af, ze delen.' }, { texto: 'Het is een atoombinding (covalent).' }],
      },
      preguntas: [
        { p: 'Wat hebben elementen in dezelfde groep gemeen?', o: ['De elektronen in de buitenste schil', 'Dezelfde massa', 'Hetzelfde aantal neutronen', 'Hetzelfde jaar van ontdekking'], c: 0 },
        { p: 'Welke is een edelgas?', o: ['Neon', 'Zuurstof', 'Stikstof', 'Chloor'], c: 0 },
        { p: 'Wat is het symbool van ijzer?', o: ['Fe', 'IJ', 'Ir', 'I'], c: 0, x: 'Het komt van het Latijnse ferrum.' },
        { p: 'In keukenzout (NaCl) is de binding…', o: ['Ionisch', 'Covalent', 'Metallisch', 'Een waterstofbrug'], c: 0, x: 'Natrium geeft een elektron af aan chloor.' },
        { p: 'Waar staan de metalen in het periodiek systeem?', o: ['Vooral links en in het midden', 'Alleen in de laatste kolom', 'Alleen rechtsboven', 'Willekeurig verspreid'], c: 0 },
        { p: 'Welk element is O in het periodiek systeem?', o: ['Zuurstof', 'Goud', 'Osmium', 'Ozon'], c: 0 },
        { p: 'Hoe zijn de atomen in water ($H₂O$) gebonden?', o: ['Ze delen elektronen (covalente binding)', 'Ze geven elektronen helemaal af', 'Ze zijn niet gebonden', 'Met een metaalbinding'], c: 0 },
        { p: 'Wie stelde het eerste moderne periodiek systeem op?', o: ['Mendelejev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Snelheid en versnelling',
      teoria: [
        'De gemiddelde snelheid is de afgelegde afstand gedeeld door de tijd: $v = d / t$. In het SI-stelsel meet je die in meter per seconde (m/s); 1 m/s is 3.6 km/h.',
        'Versnelling is hoeveel de snelheid elke seconde verandert: $a = Δv / t$, in m/s². Remmen is ook versnellen, alleen met een minteken.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Een loper doet 100 m in 12.5 s. Wat is de gemiddelde snelheid?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, dat is $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: 'Hoeveel km/h is 10 m/s?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'Vermenigvuldig met 3.6.' },
        { p: 'Een auto gaat in 4 s van 0 naar 20 m/s. De versnelling?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: 'In welke eenheid meet je versnelling?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'Als de snelheid niet verandert, is de versnelling…', o: ['Nul', 'Gelijk aan de snelheid', 'Negatief', 'Oneindig'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Krachten en de wetten van Newton',
      teoria: [
        'Eerste wet (traagheid): een voorwerp blijft stilstaan of beweegt rechtdoor met constante snelheid zolang niets het duwt.',
        'Tweede wet: de netto kracht is massa maal versnelling, $F = m · a$, gemeten in newton (N). Met dezelfde kracht versnelt iets zwaarders minder.',
        'Derde wet: op elke actie volgt een even grote, tegengestelde reactie. Gewicht is de kracht waarmee de aarde je aantrekt: $Fz = m · g$, met $g ≈ 9.8$ m/s².',
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'Welke kracht is nodig om 50 kg te versnellen met 2 m/s²?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Als je van een boot op de steiger springt, schuift de boot weg. Welke wet is dat?', o: ['De derde (actie en reactie)', 'De eerste (traagheid)', 'De tweede (F = m · a)', 'De gravitatiewet'], c: 0 },
        { p: 'Als de bus remt en je naar voren schiet, komt dat door…', o: ['Traagheid', 'De reactie van de stoel', 'De zwaartekracht', 'Luchtweerstand'], c: 0 },
        { p: 'Hoeveel weegt een massa van 10 kg op aarde, in newton?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'Fz = 10 · 9.8 = 98 N.' },
        { p: 'Met dezelfde kracht en een dubbele massa wordt de versnelling…', o: ['Gehalveerd', 'Verdubbeld', 'Niet veranderd', 'Verviervoudigd'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Energie en behoud van energie',
      teoria: [
        'Energie is het vermogen om arbeid te verrichten en wordt gemeten in joule (J). Kinetische energie is die van beweging, $Ec = ½ · m · v²$; zwaarte-energie is die van hoogte, $Ep = m · g · h$.',
        'Energie wordt niet gemaakt of vernietigd: ze wordt omgezet. Een vallende bal ruilt zwaarte-energie in voor bewegingsenergie; bij het stoppen gaat een deel door wrijving op aan warmte.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: 'Hoeveel kinetische energie heeft een bal van 2 kg bij 3 m/s?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'Als de snelheid verdubbelt, wordt de kinetische energie…', o: ['Verviervoudigd', 'Verdubbeld', 'Niet veranderd', 'Gehalveerd'], c: 0, x: 'Ze hangt af van het kwadraat van de snelheid: 2² = 4.' },
        { p: 'Op het hoogste punt van zijn sprong heeft een bal vooral … energie', o: ['Zwaarte-', 'Kinetische', 'Chemische', 'Kern-'], c: 0 },
        { p: 'In welke eenheid meet je energie?', o: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: 'Watt is energie per seconde: vermogen.' },
        { p: 'Een zonnepaneel zet energie om van…', o: ['Licht naar elektriciteit', 'Elektriciteit naar licht', 'Chemisch naar warmte', 'Beweging naar hoogte'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'De cel',
      teoria: [
        'De cel is de kleinste eenheid van leven. Prokaryoten (bacteriën) hebben geen kern; eukaryoten (dieren, planten, schimmels) bewaren hun DNA in een kern.',
        'Belangrijke delen: het membraan regelt wat er in en uit gaat; mitochondriën maken energie via celademhaling; ribosomen bouwen eiwitten. Plantencellen hebben daarnaast een celwand en bladgroenkorrels (chloroplasten), waar de fotosynthese plaatsvindt.',
      ],
      formula: '6CO₂ + 6H₂O + licht → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Welk organel onderscheidt een bladcel van een spiercel?',
        pasos: [{ texto: 'Het blad doet aan fotosynthese, de spier niet.' }, { texto: 'De chloroplasten (en ook de celwand).' }],
      },
      preguntas: [
        { p: 'Welk organel maakt het grootste deel van de energie van de cel?', o: ['Het mitochondrion', 'Het ribosoom', 'De kern', 'De vacuole'], c: 0 },
        { p: 'Welke cellen hebben GEEN kern?', o: ['Prokaryoten (bacteriën)', 'Plantencellen', 'Schimmelcellen', 'Zenuwcellen'], c: 0 },
        { p: 'Waar vindt fotosynthese plaats?', o: ['In de chloroplasten', 'In de mitochondriën', 'In de kern', 'In het membraan'], c: 0 },
        { p: 'Wat maken ribosomen?', o: ['Eiwitten', 'Suikers', 'DNA', 'Vetten'], c: 0 },
        { p: 'Welk gas geven planten af bij fotosynthese?', o: ['Zuurstof', 'Koolstofdioxide', 'Stikstof', 'Methaan'], c: 0 },
        { p: 'Welke structuur bepaalt wat de cel in- en uitgaat?', o: ['Het membraan', 'De kern', 'Het ribosoom', 'Het mitochondrion'], c: 0 },
        { p: 'Wat hebben plantencellen dat dierlijke cellen niet hebben?', o: ['Een celwand en bladgroenkorrels', 'Een kern', 'Een membraan', 'Mitochondriën'], c: 0 },
        { p: 'Waar bewaart een eukaryote cel haar DNA?', o: ['In de kern', 'In de celwand', 'In de ribosomen', 'Buiten de cel'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, genen en erfelijkheid',
      teoria: [
        'DNA is een dubbele helix waarvan de „letters” vier basen zijn: adenine (A), thymine (T), cytosine (C) en guanine (G). A koppelt altijd met T, en C met G.',
        'Een gen is een stuk DNA met het recept voor een eiwit. Iedereen erft twee kopieën (allelen) van elk gen, één van elke ouder; een dominant allel is al zichtbaar met één kopie, een recessief pas met twee.',
        'Mutaties veranderen het DNA; natuurlijke selectie bevoordeelt de mutaties die helpen overleven en voortplanten, en zo evolueren soorten.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Welke streng is complementair aan ATGC?',
        pasos: [{ texto: 'A met T, T met A, G met C, C met G.' }, { texto: 'De complementaire streng is TACG.' }],
      },
      preguntas: [
        { p: 'Met welke base koppelt adenine (A)?', o: ['Thymine (T)', 'Guanine (G)', 'Cytosine (C)', 'Adenine (A)'], c: 0 },
        { p: 'Wat is een gen?', o: ['Een stuk DNA met het recept voor een eiwit', 'Een celtype', 'Een organel', 'Een erfelijke ziekte'], c: 0 },
        { p: 'Als beide ouders Aa zijn, wat is de kans op een kind aa?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Van de vier combinaties (AA, Aa, aA, aa) is er maar één aa.' },
        { p: 'Wie stelde evolutie door natuurlijke selectie voor?', o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: 'Mendel ontdekte de erfelijkheidswetten.' },
        { p: 'Welke vorm heeft het DNA-molecuul?', o: ['Een dubbele helix', 'Een bol', 'Een enkele rechte keten', 'Een ring'], c: 0 },
        { p: 'Uit hoeveel verschillende basen bestaat het «alfabet» van DNA?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'Wat is een mutatie?', o: ['Een verandering in het DNA', 'Een soort cel', 'Een eiwit', 'Een orgaan'], c: 0 },
        { p: 'Een dominant allel…', o: ['Komt al tot uiting met één kopie', 'Heeft twee kopieën nodig om zich te tonen', 'Komt nooit tot uiting', 'Verschijnt alleen bij grootouders'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reacties en reactievergelijkingen',
      teoria: [
        'Bij een chemische reactie veranderen stoffen (beginstoffen) in andere stoffen (reactieproducten) met andere eigenschappen: bindingen breken en er ontstaan nieuwe. Je merkt het aan een kleurverandering, gasbelletjes, warmte, licht of een vaste stof die verschijnt (een neerslag).',
        'De wet van behoud van massa (Lavoisier) zegt dat atomen niet ontstaan of verdwijnen, maar alleen anders gerangschikt worden. Daarom maak je een reactievergelijking kloppend: links en rechts evenveel atomen van elk element, zoals in $2H₂ + O₂ → 2H₂O$.',
        'Veelvoorkomende soorten: synthese ($A + B → AB$), ontleding ($AB → A + B$), verbranding (met zuurstof, er komt energie vrij) en vervanging. Exotherme reacties geven warmte af; endotherme nemen warmte op.',
      ],
      formula: 'massa beginstoffen = massa reactieproducten',
      ejemplo: {
        enunciado: 'Maak de verbranding van methaan kloppend: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Koolstof: aan elke kant 1, klopt al.' }, { texto: 'Waterstof: links 4; zet een 2 voor het water: $2H₂O$.' }, { texto: 'Zuurstof: rechts zijn het er nu 4; zet een 2 voor $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'Wat zegt de wet van behoud van massa?', o: ['De massa van de beginstoffen is gelijk aan die van de producten', 'De massa neemt toe bij verwarmen', 'Atomen worden vernietigd bij een reactie', 'Gassen hebben geen massa'], c: 0 },
        { p: 'Welke hiervan is een chemische verandering?', o: ['Papier verbranden', 'IJs smelten', 'Een glas breken', 'Suiker oplossen in water'], c: 0, x: 'Bij verbranden ontstaan nieuwe stoffen: koolstofdioxide, water en as.' },
        { p: 'Hoeveel waterstofatomen staan er in $2H₂ + O₂ → 2H₂O$ aan elke kant?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Een reactie die warmte afgeeft is…', o: ['Exotherm', 'Endotherm', 'Neutraal', 'Omkeerbaar'], c: 0 },
        { p: '$AB → A + B$ is een…', o: ['Ontledingsreactie', 'Synthesereactie', 'Verbranding', 'Neutralisatie'], c: 0 },
        { p: 'Wat heeft elke verbranding nodig?', o: ['Zuurstof', 'Water', 'Licht', 'IJzer'], c: 0 },
        { p: 'Welk teken laat zien dat er een chemische reactie was?', o: ['Er ontstaat een gas dat er eerst niet was', 'Water bevriest', 'Een voorwerp verplaatst zich', 'Suiker lost op'], c: 0 },
        { p: 'Wie formuleerde de wet van behoud van massa?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendelejev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'De mol en de molaire massa',
      teoria: [
        'Atomen zijn zo klein dat je ze per pakket telt: een mol is $6.022 × 10²³$ deeltjes (het getal van Avogadro), zoals een dozijn 12 is.',
        'De molaire massa (M) is wat één mol weegt, in g/mol; je vindt hem door de atoommassa’s uit het periodiek systeem op te tellen: H = 1, C = 12, O = 16, dus $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Van gram naar mol deel je door de molaire massa: $n = m / M$. Zo reken je uit hoeveel beginstof een chemisch «recept» nodig heeft.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'Hoeveel mol zit er in 88 g $CO₂$?',
        pasos: [{ texto: 'Molaire massa: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Hoeveel deeltjes zitten er in één mol?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Wat is de molaire massa van water ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (waterstof) + 16 (zuurstof) = 18.' },
        { p: 'Wat is de molaire massa van $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Met welke formule reken je gram om naar mol?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Wat is ongeveer de atoommassa van koolstof?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Eén mol van elke stof bevat…', o: ['Evenveel deeltjes', 'Dezelfde massa', 'Altijd hetzelfde volume', 'Eén gram'], c: 0 },
        { p: 'Hoeveel weegt één mol zuurstofgas ($O₂$)?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'Hoe heet het getal 6.022 × 10²³?', o: ['Getal van Avogadro', 'Constante van Planck', 'Gulden snede', 'Atoomnummer'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Zuren, basen en pH',
      teoria: [
        'Zuren (citroen, azijn, maagsap) geven in water $H⁺$-ionen af en smaken zuur; basen (zeep, zuiveringszout, bleekmiddel) nemen ze op, voelen glibberig aan en smaken bitter.',
        'De pH meet de zuurgraad van 0 tot 14: onder 7 is zuur, 7 is neutraal (zuiver water) en boven 7 is basisch. De schaal is logaritmisch: elke eenheid lager is 10 keer zo zuur.',
        'Een zuur en een base neutraliseren elkaar tot zout en water: $HCl + NaOH → NaCl + H₂O$. Indicatoren, zoals lakmoespapier of rodekoolsap, veranderen van kleur met de pH.',
      ],
      formula: 'keer zo zuur = 10^(pH-verschil)',
      ejemplo: {
        enunciado: 'Hoeveel keer zo zuur is een oplossing met pH 3 als een met pH 6?',
        pasos: [{ texto: 'Verschil: $6 − 3 = 3$ eenheden.' }, { texto: '$10³ = 1000$ keer zo zuur.' }],
      },
      preguntas: [
        { p: 'Welke pH heeft een neutrale stof?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Een stof met pH 2 is…', o: ['Erg zuur', 'Neutraal', 'Erg basisch', 'Licht basisch'], c: 0 },
        { p: 'Welke hiervan is een base?', o: ['Zuiveringszout', 'Citroensap', 'Azijn', 'Cola'], c: 0 },
        { p: 'Hoeveel keer zo zuur is pH 4 als pH 5?', o: ['10', '1', '2', '100'], c: 0, x: 'Elke pH-eenheid is een factor 10.' },
        { p: 'Zuur plus base geeft…', o: ['Zout en water', 'Alleen gas', 'Een metaal', 'Suiker'], c: 0 },
        { p: 'Welke ionen geven zuren af in water?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'Waarvoor dient lakmoespapier?', o: ['Om te zien of iets zuur of basisch is', 'Om de temperatuur te meten', 'Om water te filteren', 'Om stoffen te wegen'], c: 0 },
        { p: 'Welke pH heeft maagsap ongeveer?', o: ['1 tot 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Temperatuur en warmte',
      teoria: [
        'Temperatuur meet hoe hard de deeltjes van een voorwerp bewegen; warmte is de energie die van het warme naar het koude voorwerp stroomt tot ze even warm zijn (thermisch evenwicht). Je meet haar in joule (J) of calorieën.',
        'Warmte verplaatst zich op drie manieren: geleiding (door contact, zoals een lepel in de soep), stroming of convectie (stromen in vloeistoffen en gassen, zoals kokend water) en straling (zonder contact, zoals de warmte van de zon).',
        'Om iets op te warmen is $Q = m · c · ΔT$ nodig, waarbij c de soortelijke warmte is. Die van water is heel hoog (4,18 J/g·°C): het warmt langzaam op en koelt langzaam af, daarom maakt het het klimaat aan de kust milder.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'Hoeveel energie is nodig om 200 g water van 20 °C tot 70 °C op te warmen?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'Wat meet de temperatuur?', o: ['Hoe hard de deeltjes bewegen', 'De totale energie van een voorwerp', 'Het gewicht van een voorwerp', 'Het volume van een gas'], c: 0 },
        { p: 'In welke richting stroomt warmte?', o: ['Van het warme naar het koude voorwerp', 'Van koud naar warm', 'Altijd naar boven', 'Ze stroomt niet'], c: 0 },
        { p: 'Hoe bereikt de warmte van de zon de aarde?', o: ['Door straling', 'Door geleiding', 'Door stroming', 'Via de lucht'], c: 0, x: 'Tussen de zon en de aarde is vacuüm: alleen straling kan dat oversteken.' },
        { p: 'Een metalen lepel wordt warm in de soep door…', o: ['Geleiding', 'Straling', 'Stroming', 'Verdamping'], c: 0 },
        { p: 'De stromen in kokend water zijn een voorbeeld van…', o: ['Stroming (convectie)', 'Geleiding', 'Straling', 'Smelten'], c: 0 },
        { p: 'In welke SI-eenheid meet je energie?', o: ['Joule', 'Graad Celsius', 'Watt', 'Newton'], c: 0 },
        { p: 'Waarom warmt water langzaam op?', o: ['Omdat het een heel hoge soortelijke warmte heeft', 'Omdat het doorzichtig is', 'Omdat het weinig weegt', 'Omdat het geen warmte geleidt'], c: 0 },
        { p: 'Twee voorwerpen die elkaar raken, krijgen dezelfde temperatuur. Hoe heet dat?', o: ['Thermisch evenwicht', 'Kookpunt', 'Latente warmte', 'Straling'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Golven en geluid',
      teoria: [
        'Een golf brengt energie van de ene plek naar de andere zonder materie mee te nemen. De golflengte (λ) is de afstand tussen twee toppen; de frequentie (f) is hoeveel er per seconde voorbijkomen, in hertz (Hz); en de snelheid volgt $v = f · λ$.',
        'Geluid is een mechanische golf: het heeft een medium nodig (lucht, water, een vaste stof) en plant zich niet voort in vacuüm. In lucht gaat het ongeveer 340 m/s, en sneller in water en in vaste stoffen.',
        'De frequentie bepaalt de toonhoogte: laag bij een lage frequentie, hoog bij een hoge. Het menselijk oor hoort ongeveer van 20 tot 20.000 Hz; daaronder zit infrageluid en daarboven ultrageluid, dat vleermuizen en echografie gebruiken.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Wat is de golflengte van een geluid van 680 Hz in lucht?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'Wat brengt een golf over?', o: ['Energie, zonder materie mee te nemen', 'Materie van de ene plek naar de andere', 'Alleen licht', 'Alleen geluid'], c: 0 },
        { p: 'In welke eenheid meet je frequentie?', o: ['Hertz (Hz)', 'Meter', 'Decibel', 'Joule'], c: 0 },
        { p: 'Waarom hoor je in de ruimte geen geluid?', o: ['Omdat er in vacuüm geen medium is dat trilt', 'Omdat het er heel koud is', 'Omdat het licht het tegenhoudt', 'Omdat het te snel gaat'], c: 0 },
        { p: 'Met ongeveer welke snelheid gaat geluid door lucht?', o: ['340 m/s', '3 m/s', '300.000 km/s', '34.000 m/s'], c: 0 },
        { p: 'Een hoge toon heeft…', o: ['Een hoge frequentie', 'Een lage frequentie', 'Geen amplitude', 'Een oneindige golflengte'], c: 0 },
        { p: 'Waarmee oriënteren vleermuizen zich?', o: ['Met ultrageluid', 'Met infrageluid', 'Met infrarood licht', 'Met radiogolven'], c: 0 },
        { p: 'Wat is ongeveer het gehoorbereik van de mens?', o: ['Van 20 tot 20.000 Hz', 'Van 1 tot 10 Hz', 'Van 20.000 tot 100.000 Hz', 'Alleen 440 Hz'], c: 0 },
        { p: 'Als de frequentie stijgt en de snelheid gelijk blijft, dan wordt de golflengte…', o: ['Kleiner', 'Groter', 'Blijft gelijk', 'Nul'], c: 0, x: 'In $v = f · λ$ gaan f en λ bij vaste v in tegengestelde richting.' },
      ],
    },
    'lab-luz': {
      titulo: 'Licht',
      teoria: [
        'Licht is een elektromagnetische golf: het heeft geen medium nodig en gaat in vacuüm ongeveer 300.000 km/s, sneller kan niets. Zonlicht doet er ongeveer 8 minuten over om de aarde te bereiken.',
        'Valt het op een oppervlak, dan wordt het teruggekaatst (in een spiegel is de hoek van terugkaatsing gelijk aan de hoek van inval); gaat het van het ene medium naar het andere, dan breekt het en verandert het van richting, daarom lijkt een potlood in water geknakt. Lenzen werken door breking.',
        'Wit licht bevat alle kleuren: een prisma of regendruppels splitsen het in de regenboog. Een voorwerp ziet er rood uit omdat het rood terugkaatst en de andere kleuren opneemt. Voorbij het zichtbare liggen infrarood en ultraviolet.',
      ],
      ejemplo: {
        enunciado: 'Waarom wordt een zwart T-shirt in de zon warmer dan een wit?',
        pasos: [{ texto: 'Het zwarte neemt bijna alle kleuren van het licht op, en die energie wordt warmte.' }, { texto: 'Het witte kaatst bijna al het licht terug en neemt dus minder energie op.' }],
      },
      preguntas: [
        { p: 'Met ongeveer welke snelheid gaat licht door vacuüm?', o: ['300.000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: 'Hoe lang doet zonlicht erover om de aarde te bereiken?', o: ['Ongeveer 8 minuten', 'Een ogenblik', 'Een dag', 'Een jaar'], c: 0 },
        { p: 'Waarom lijkt een potlood in een glas water geknakt?', o: ['Door breking', 'Door terugkaatsing', 'Door de echo', 'Omdat het water het buigt'], c: 0 },
        { p: 'Bij een vlakke spiegel is de hoek van terugkaatsing…', o: ['Gelijk aan de hoek van inval', 'Twee keer de hoek van inval', 'Altijd 90°', 'Nul'], c: 0 },
        { p: 'Wat splitst wit licht in kleuren?', o: ['Een prisma', 'Een vlakke spiegel', 'Een vel papier', 'Een magneet'], c: 0 },
        { p: 'Een voorwerp ziet er rood uit omdat…', o: ['Het rood terugkaatst en de andere kleuren opneemt', 'Het rood opneemt', 'Het altijd rood licht uitzendt', 'Het heet is'], c: 0 },
        { p: 'Welke onzichtbare straling veroorzaakt zonnebrand?', o: ['Ultraviolet', 'Infrarood', 'Groen licht', 'Geluid'], c: 0 },
        { p: 'Heeft licht een medium nodig om zich voort te planten?', o: ['Nee, het gaat ook door vacuüm', 'Ja, het heeft lucht nodig', 'Ja, het heeft water nodig', 'Het gaat alleen door vaste stoffen'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Alles wat je aanraakt is materie. Hier zie je waaruit ze bestaat (atomen), hoe de elementen geordend zijn en hoe ze van fase verandert: de basis van alle scheikunde.',
      errores: [
        'Massa en volume verwarren: de dichtheid verbindt ze, $ρ = m / V$.',
        'Denken dat neutronen het element bepalen: dat doet het aantal protonen (Z).',
        'Denken dat edelgassen makkelijk reageren: hun buitenste schil is vol.',
      ],
      consejo: 'Leg een periodiek systeem naast je tijdens het leren en zoek elk element op dat voorkomt.',
    },
    movimiento: {
      intro: 'Snelheid, kracht en energie verklaren alles, van een remmende auto tot een vallende bal. Het zijn weinig formules, maar je moet weten welke je gebruikt.',
      errores: [
        'Eenheden mengen (km/h met m/s, gram met kilogram): reken eerst alles om naar SI-eenheden.',
        'Vergeten dat in $Ec = ½ · m · v²$ de snelheid in het kwadraat staat: twee keer zo snel is vier keer zoveel energie.',
        'Massa (kg) en gewicht (N) verwarren: het gewicht is $m · g$.',
      ],
      consejo: 'Schrijf vóór het rekenen de gegevens met eenheden en het gevraagde op; kies dan de formule die ze verbindt.',
    },
    vida: {
      intro: 'Van de cel tot het DNA: hoe een levend wezen vanbinnen werkt en hoe eigenschappen van ouders op kinderen overgaan.',
      errores: [
        'Denken dat planten niet ademen: ze hebben ook mitochondriën.',
        'Denken dat een dominante eigenschap de meest voorkomende is.',
        'Gen, allel en chromosoom verwarren: een chromosoom draagt veel genen, en elk gen kan meerdere allelen hebben.',
      ],
      consejo: 'Teken bij elke kruising een kruisingsschema op papier: als je het ziet, maak je bijna geen fouten.',
    },
    quimica: {
      intro: 'Bij een reactie herschikken atomen zich tot nieuwe stoffen. Hier leer je reactievergelijkingen kloppend maken, atomen tellen in mol en de zuurgraad meten met de pH.',
      errores: [
        'Kloppend maken door de kleine cijfers te veranderen ($H₂O$ wordt $H₂O₂$): alleen de getallen ervoor veranderen.',
        'Vergeten dat de pH logaritmisch is: van pH 3 naar pH 5 is niet het dubbele, maar 100 keer.',
        'De atoommassa van één element gebruiken in plaats van de molaire massa van de hele verbinding.',
      ],
      consejo: 'Begin bij het kloppend maken met het element dat in de minste stoffen voorkomt, en bewaar zuurstof en waterstof voor het laatst.',
    },
    ondas: {
      intro: 'Warmte, geluid en licht zijn energie in beweging. Hier zie je hoe warmte van het ene voorwerp naar het andere gaat, hoe golven zich voortplanten en waarom we kleuren zien.',
      errores: [
        'Warmte en temperatuur verwarren: warmte is energie die stroomt; temperatuur zegt hoe hard de deeltjes bewegen.',
        'Denken dat geluid door vacuüm gaat: het heeft een medium nodig; licht niet.',
        'Vergeten dat in $v = f · λ$, bij gelijke snelheid, meer frequentie een kortere golflengte betekent.',
      ],
      consejo: 'Zoek elk idee thuis: de lepel in de soep, de echo in een gang, de regenboog in een glas water in de zon.',
    },
  },
}
