import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Materie',
    movimiento: 'Beweging en energie',
    vida: 'Het leven',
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
      ],
    },
  },
}
