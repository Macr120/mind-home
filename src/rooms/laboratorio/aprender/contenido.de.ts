import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Die Materie',
    movimiento: 'Bewegung und Energie',
    vida: 'Das Leben',
    quimica: 'Chemische Reaktionen',
    ondas: 'Wärme, Wellen und Licht',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Aggregatzustände und Dichte',
      teoria: [
        'Alles, was Raum einnimmt und Masse hat, ist Materie. Ihre häufigsten Zustände sind fest (feste Form und festes Volumen), flüssig (festes Volumen, nimmt die Form des Gefäßes an) und gasförmig (weder feste Form noch festes Volumen). Plasma ist ein vierter Zustand, der der Sterne.',
        'Zustandsänderungen hängen von Temperatur und Druck ab: Schmelzen (fest zu flüssig), Verdampfen (flüssig zu gasförmig), Kondensieren (gasförmig zu flüssig), Erstarren und Sublimieren (fest direkt zu gasförmig).',
        'Die Dichte sagt, wie viel Masse in ein Volumen passt: $ρ = m / V$. Wasser hat 1 g/cm³; was weniger dicht ist als Wasser, schwimmt.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Ein Block von 54 g nimmt 20 cm³ ein. Wie groß ist seine Dichte?',
        pasos: [{ texto: 'Teile die Masse durch das Volumen: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: Das ist Aluminium, und es sinkt im Wasser.' }],
      },
      preguntas: [
        { p: 'Wie heißt der Übergang von fest zu gasförmig, ohne flüssig zu werden?', o: ['Sublimation', 'Schmelzen', 'Kondensation', 'Verdampfen'], c: 0, x: 'Trockeneis (festes CO₂) sublimiert bei Raumtemperatur.' },
        { p: 'Welcher Zustand hat ein festes Volumen, nimmt aber die Form des Gefäßes an?', o: ['Flüssig', 'Fest', 'Gasförmig', 'Plasma'], c: 0 },
        { p: 'Ein Gegenstand mit der Dichte 0.8 g/cm³ im Wasser…', o: ['schwimmt', 'sinkt', 'bleibt auf halber Höhe', 'löst sich auf'], c: 0, x: 'Er schwimmt, weil er weniger dicht ist als Wasser (1 g/cm³).' },
        { p: 'Wie heißt der Übergang von gasförmig zu flüssig?', o: ['Kondensation', 'Sublimation', 'Schmelzen', 'Erstarren'], c: 0, x: 'So entstehen Tropfen an einem kalten Glas.' },
        { p: 'Bei welcher Temperatur kocht Wasser auf Meereshöhe?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 sind Grad Fahrenheit, nicht Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: 'Das Atom',
      teoria: [
        'Das Atom hat einen winzigen Kern mit Protonen (positive Ladung) und Neutronen (ohne Ladung), umgeben von einer Wolke aus viel leichteren Elektronen (negative Ladung).',
        'Die Zahl der Protonen ist die Ordnungszahl (Z) und bestimmt das Element: Jedes Atom mit 6 Protonen ist Kohlenstoff. Ändert sich die Zahl der Neutronen, ist es ein Isotop desselben Elements; nimmt es Elektronen auf oder gibt welche ab, ist es ein Ion.',
        'Die Massenzahl (A) ist Protonen plus Neutronen: $Neutronen = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Kohlenstoff-14 hat Z = 6. Wie viele Neutronen hat es?',
        pasos: [{ texto: 'Die Massenzahl ist 14.' }, { texto: '$N = 14 − 6 = 8$ Neutronen.' }],
      },
      preguntas: [
        { p: 'Welches Teilchen bestimmt, welches Element ein Atom ist?', o: ['Das Proton', 'Das Neutron', 'Das Elektron', 'Das Photon'], c: 0, x: 'Ihre Anzahl ist die Ordnungszahl Z.' },
        { p: 'Welche Ladung hat das Elektron?', o: ['Negativ', 'Positiv', 'Keine', 'Hängt vom Element ab'], c: 0 },
        { p: 'Zwei Atome mit gleich vielen Protonen, aber verschieden vielen Neutronen sind…', o: ['Isotope', 'Ionen', 'Moleküle', 'Verschiedene Elemente'], c: 0 },
        { p: 'Ein Atom mit A = 23 und Z = 11 hat… Neutronen', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. Es ist Natrium.' },
        { p: 'Ein Atom, das ein Elektron verloren hat, ist danach…', o: ['Positiv geladen (Kation)', 'Negativ geladen (Anion)', 'Neutral', 'Ein anderes Element'], c: 0 },
        { p: 'Wo steckt fast die ganze Masse des Atoms?', o: ['Im Kern', 'In den Elektronen', 'Im leeren Raum', 'Gleichmäßig verteilt'], c: 0 },
        { p: 'Welche Ladung hat das Neutron?', o: ['Keine', 'Positiv', 'Negativ', 'Doppelt positiv'], c: 0 },
        { p: 'Kohlenstoff hat Z = 6. Wie viele Elektronen hat das neutrale Atom?', o: ['6', '12', '3', '0'], c: 0, x: 'Ein neutrales Atom hat so viele Elektronen wie Protonen.' },
      ],
    },
    'lab-tabla': {
      titulo: 'Das Periodensystem und chemische Bindungen',
      teoria: [
        'Das Periodensystem ordnet die Elemente nach der Ordnungszahl. Die Zeilen sind Perioden, die Spalten Gruppen: Elemente einer Gruppe verhalten sich ähnlich, weil sie gleich viele Elektronen in der äußeren Schale haben.',
        'Links stehen die Metalle (glänzend, leitfähig), rechts die Nichtmetalle und in der letzten Spalte die Edelgase, die kaum reagieren.',
        'Atome verbinden sich, um ihre äußere Schale zu füllen: Bei der Ionenbindung gibt eines dem anderen Elektronen ab (Salz: NaCl); bei der Atombindung teilen sie sie (Wasser: H₂O); bei der Metallbindung bilden sie ein Elektronengas.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: 'Welche Bindung gibt es im Wassermolekül H₂O?',
        pasos: [{ texto: 'Wasserstoff und Sauerstoff sind Nichtmetalle: Keines gibt ab, sie teilen.' }, { texto: 'Es ist eine Atombindung (kovalent).' }],
      },
      preguntas: [
        { p: 'Was haben Elemente derselben Gruppe gemeinsam?', o: ['Die Elektronen der äußeren Schale', 'Dieselbe Masse', 'Dieselbe Zahl an Neutronen', 'Dasselbe Entdeckungsjahr'], c: 0 },
        { p: 'Welches ist ein Edelgas?', o: ['Neon', 'Sauerstoff', 'Stickstoff', 'Chlor'], c: 0 },
        { p: 'Welches Symbol hat Eisen?', o: ['Fe', 'Ei', 'Ir', 'E'], c: 0, x: 'Es kommt vom lateinischen ferrum.' },
        { p: 'Im Kochsalz (NaCl) ist die Bindung…', o: ['Ionisch', 'Kovalent', 'Metallisch', 'Eine Wasserstoffbrücke'], c: 0, x: 'Natrium gibt ein Elektron an Chlor ab.' },
        { p: 'Wo stehen die Metalle im Periodensystem?', o: ['Vor allem links und in der Mitte', 'Nur in der letzten Spalte', 'Nur oben rechts', 'Ungeordnet verstreut'], c: 0 },
        { p: 'Welches Element ist O im Periodensystem?', o: ['Sauerstoff', 'Gold', 'Osmium', 'Ozon'], c: 0 },
        { p: 'Wie sind die Atome im Wasser ($H₂O$) verbunden?', o: ['Sie teilen sich Elektronen (kovalente Bindung)', 'Sie geben Elektronen ganz ab', 'Gar nicht', 'Durch eine Metallbindung'], c: 0 },
        { p: 'Wer stellte das erste moderne Periodensystem auf?', o: ['Mendelejew', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Geschwindigkeit und Beschleunigung',
      teoria: [
        'Die Durchschnittsgeschwindigkeit ist die zurückgelegte Strecke geteilt durch die benötigte Zeit: $v = d / t$. Im SI-System misst man sie in Metern pro Sekunde (m/s); 1 m/s sind 3.6 km/h.',
        'Die Beschleunigung gibt an, wie stark sich die Geschwindigkeit pro Sekunde ändert: $a = Δv / t$, in m/s². Bremsen ist auch Beschleunigen, nur mit negativem Vorzeichen.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Ein Läufer schafft 100 m in 12.5 s. Wie hoch ist seine Durchschnittsgeschwindigkeit?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, also $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: 'Wie viele km/h sind 10 m/s?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'Man multipliziert mit 3.6.' },
        { p: 'Ein Auto beschleunigt in 4 s von 0 auf 20 m/s. Seine Beschleunigung?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: 'In welcher Einheit misst man die Beschleunigung?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'Wenn sich die Geschwindigkeit nicht ändert, ist die Beschleunigung…', o: ['Null', 'Gleich der Geschwindigkeit', 'Negativ', 'Unendlich'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Kräfte und die newtonschen Gesetze',
      teoria: [
        'Erstes Gesetz (Trägheit): Ein Körper bleibt in Ruhe oder bewegt sich geradlinig mit konstanter Geschwindigkeit, solange ihn nichts antreibt.',
        'Zweites Gesetz: Die resultierende Kraft ist Masse mal Beschleunigung, $F = m · a$, gemessen in Newton (N). Bei gleicher Kraft beschleunigt Schwereres weniger.',
        'Drittes Gesetz: Zu jeder Kraft gibt es eine gleich große Gegenkraft. Das Gewicht ist die Kraft, mit der die Erde dich anzieht: $G = m · g$, mit $g ≈ 9.8$ m/s².',
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'Welche Kraft braucht man, um 50 kg mit 2 m/s² zu beschleunigen?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Springst du vom Boot auf den Steg, entfernt sich das Boot. Welches Gesetz ist das?', o: ['Das dritte (actio = reactio)', 'Das erste (Trägheit)', 'Das zweite (F = m · a)', 'Das Gravitationsgesetz'], c: 0 },
        { p: 'Wenn der Bus bremst und du nach vorn kippst, liegt das an…', o: ['der Trägheit', 'der Gegenkraft des Sitzes', 'der Schwerkraft', 'dem Luftwiderstand'], c: 0 },
        { p: 'Wie viel wiegt eine Masse von 10 kg auf der Erde in Newton?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'G = 10 · 9.8 = 98 N.' },
        { p: 'Bei gleicher Kraft und doppelter Masse wird die Beschleunigung…', o: ['halbiert', 'verdoppelt', 'nicht verändert', 'vervierfacht'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Energie und Energieerhaltung',
      teoria: [
        'Energie ist die Fähigkeit, Arbeit zu verrichten, und wird in Joule (J) gemessen. Die kinetische ist die Energie der Bewegung, $Ec = ½ · m · v²$; die potenzielle Lageenergie ist die der Höhe, $Ep = m · g · h$.',
        'Energie wird weder erzeugt noch vernichtet: Sie wird umgewandelt. Ein fallender Ball tauscht Lageenergie gegen Bewegungsenergie; beim Abbremsen wird ein Teil durch Reibung zu Wärme.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: 'Wie viel kinetische Energie hat ein Ball von 2 kg bei 3 m/s?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'Verdoppelt sich die Geschwindigkeit, wird die kinetische Energie…', o: ['vervierfacht', 'verdoppelt', 'nicht verändert', 'halbiert'], c: 0, x: 'Sie hängt vom Quadrat der Geschwindigkeit ab: 2² = 4.' },
        { p: 'Am höchsten Punkt seines Sprungs hat ein Ball vor allem … Energie', o: ['potenzielle', 'kinetische', 'chemische', 'nukleare'], c: 0 },
        { p: 'In welcher Einheit misst man Energie?', o: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: 'Watt ist Energie pro Sekunde: Leistung.' },
        { p: 'Ein Solarmodul wandelt…', o: ['Lichtenergie in elektrische Energie um', 'elektrische Energie in Licht um', 'chemische Energie in Wärme um', 'Bewegungsenergie in Lageenergie um'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'Die Zelle',
      teoria: [
        'Die Zelle ist die kleinste Einheit des Lebens. Prokaryoten (Bakterien) haben keinen Zellkern; Eukaryoten (Tiere, Pflanzen, Pilze) bewahren ihre DNA in einem Kern auf.',
        'Wichtige Teile: Die Membran steuert, was hinein- und hinausgeht; die Mitochondrien erzeugen Energie durch Zellatmung; die Ribosomen bauen Proteine. Pflanzenzellen haben außerdem eine Zellwand und Chloroplasten, in denen die Fotosynthese stattfindet.',
      ],
      formula: '6CO₂ + 6H₂O + Licht → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Welches Organell unterscheidet eine Blattzelle von einer Muskelzelle?',
        pasos: [{ texto: 'Das Blatt betreibt Fotosynthese, der Muskel nicht.' }, { texto: 'Die Chloroplasten (und auch die Zellwand).' }],
      },
      preguntas: [
        { p: 'Welches Organell erzeugt den Großteil der Energie der Zelle?', o: ['Das Mitochondrium', 'Das Ribosom', 'Der Zellkern', 'Die Vakuole'], c: 0 },
        { p: 'Welche Zellen haben KEINEN Zellkern?', o: ['Prokaryoten (Bakterien)', 'Pflanzenzellen', 'Pilzzellen', 'Nervenzellen'], c: 0 },
        { p: 'Wo findet die Fotosynthese statt?', o: ['In den Chloroplasten', 'In den Mitochondrien', 'Im Zellkern', 'In der Membran'], c: 0 },
        { p: 'Was stellen Ribosomen her?', o: ['Proteine', 'Zucker', 'DNA', 'Fette'], c: 0 },
        { p: 'Welches Gas geben Pflanzen bei der Fotosynthese ab?', o: ['Sauerstoff', 'Kohlendioxid', 'Stickstoff', 'Methan'], c: 0 },
        { p: 'Welche Struktur kontrolliert, was in die Zelle hinein- und herausgeht?', o: ['Die Membran', 'Der Zellkern', 'Das Ribosom', 'Das Mitochondrium'], c: 0 },
        { p: 'Was haben Pflanzenzellen, was Tierzellen fehlt?', o: ['Zellwand und Chloroplasten', 'Einen Zellkern', 'Eine Membran', 'Mitochondrien'], c: 0 },
        { p: 'Wo bewahrt eine eukaryotische Zelle ihre DNA auf?', o: ['Im Zellkern', 'In der Zellwand', 'In den Ribosomen', 'Außerhalb der Zelle'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, Gene und Vererbung',
      teoria: [
        'Die DNA ist eine Doppelhelix, deren „Buchstaben“ vier Basen sind: Adenin (A), Thymin (T), Cytosin (C) und Guanin (G). A paart sich immer mit T und C mit G.',
        'Ein Gen ist ein DNA-Abschnitt mit dem Bauplan eines Proteins. Jeder erbt zwei Kopien (Allele) jedes Gens, eine von jedem Elternteil; ein dominantes Allel zeigt sich schon mit einer Kopie, ein rezessives nur mit zwei.',
        'Mutationen verändern die DNA; die natürliche Selektion begünstigt jene, die beim Überleben und bei der Fortpflanzung helfen – so entwickeln sich Arten weiter.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Welcher Strang ist komplementär zu ATGC?',
        pasos: [{ texto: 'A mit T, T mit A, G mit C, C mit G.' }, { texto: 'Der Gegenstrang ist TACG.' }],
      },
      preguntas: [
        { p: 'Mit welcher Base paart sich Adenin (A)?', o: ['Thymin (T)', 'Guanin (G)', 'Cytosin (C)', 'Adenin (A)'], c: 0 },
        { p: 'Was ist ein Gen?', o: ['Ein DNA-Abschnitt mit dem Bauplan eines Proteins', 'Ein Zelltyp', 'Ein Organell', 'Eine Erbkrankheit'], c: 0 },
        { p: 'Wenn beide Eltern Aa sind, wie wahrscheinlich ist ein Kind aa?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Von den vier Kombinationen (AA, Aa, aA, aa) ist nur eine aa.' },
        { p: 'Wer schlug die Evolution durch natürliche Selektion vor?', o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: 'Mendel entdeckte die Vererbungsregeln.' },
        { p: 'Welche Form hat das DNA-Molekül?', o: ['Doppelhelix', 'Kugel', 'Einfache gerade Kette', 'Ring'], c: 0 },
        { p: 'Aus wie vielen verschiedenen Basen besteht das «Alphabet» der DNA?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'Was ist eine Mutation?', o: ['Eine Veränderung der DNA', 'Ein Zelltyp', 'Ein Protein', 'Ein Organ'], c: 0 },
        { p: 'Ein dominantes Allel…', o: ['Zeigt sich schon mit einer Kopie', 'Braucht zwei Kopien, um sich zu zeigen', 'Zeigt sich nie', 'Taucht nur bei den Großeltern auf'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reaktionen und chemische Gleichungen',
      teoria: [
        'Bei einer chemischen Reaktion verwandeln sich Stoffe (Edukte) in andere (Produkte) mit anderen Eigenschaften: Bindungen brechen auf und neue entstehen. Anzeichen sind ein Farbwechsel, Gasblasen, Wärme, Licht oder ein Feststoff, der ausfällt (Niederschlag).',
        'Das Gesetz von der Erhaltung der Masse (Lavoisier) sagt, dass Atome weder entstehen noch verschwinden, sondern nur neu angeordnet werden. Deshalb gleicht man eine chemische Gleichung aus: auf beiden Seiten gleich viele Atome jedes Elements, wie in $2H₂ + O₂ → 2H₂O$.',
        'Häufige Typen: Synthese ($A + B → AB$), Zersetzung ($AB → A + B$), Verbrennung (mit Sauerstoff, setzt Energie frei) und Austausch. Exotherme Reaktionen geben Wärme ab, endotherme nehmen sie auf.',
      ],
      formula: 'Masse der Edukte = Masse der Produkte',
      ejemplo: {
        enunciado: 'Gleiche die Verbrennung von Methan aus: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Kohlenstoff: auf jeder Seite 1, passt.' }, { texto: 'Wasserstoff: links 4; setze eine 2 vor das Wasser: $2H₂O$.' }, { texto: 'Sauerstoff: rechts sind es jetzt 4; setze eine 2 vor $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'Was besagt das Gesetz von der Erhaltung der Masse?', o: ['Die Masse der Edukte ist gleich der Masse der Produkte', 'Die Masse nimmt beim Erhitzen zu', 'Atome werden beim Reagieren zerstört', 'Gase haben keine Masse'], c: 0 },
        { p: 'Welches ist eine chemische Veränderung?', o: ['Papier verbrennen', 'Eis schmelzen', 'Ein Glas zerbrechen', 'Zucker in Wasser auflösen'], c: 0, x: 'Beim Verbrennen entstehen neue Stoffe: Kohlendioxid, Wasser und Asche.' },
        { p: 'Wie viele Wasserstoffatome stehen in $2H₂ + O₂ → 2H₂O$ auf jeder Seite?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Eine Reaktion, die Wärme abgibt, ist…', o: ['Exotherm', 'Endotherm', 'Neutral', 'Umkehrbar'], c: 0 },
        { p: '$AB → A + B$ ist eine…', o: ['Zersetzung', 'Synthese', 'Verbrennung', 'Neutralisation'], c: 0 },
        { p: 'Was braucht jede Verbrennung?', o: ['Sauerstoff', 'Wasser', 'Licht', 'Eisen'], c: 0 },
        { p: 'Welches Anzeichen zeigt, dass eine chemische Reaktion stattfand?', o: ['Es entsteht ein Gas, das vorher nicht da war', 'Wasser gefriert', 'Ein Gegenstand bewegt sich', 'Zucker löst sich auf'], c: 0 },
        { p: 'Wer formulierte das Gesetz von der Erhaltung der Masse?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendelejew'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'Das Mol und die molare Masse',
      teoria: [
        'Atome sind so klein, dass man sie in Paketen zählt: Ein Mol sind $6.022 × 10²³$ Teilchen (die Avogadro-Zahl), so wie ein Dutzend 12 sind.',
        'Die molare Masse (M) ist das, was ein Mol wiegt, in g/mol; man erhält sie, indem man die Atommassen aus dem Periodensystem addiert: H = 1, C = 12, O = 16, also $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Von Gramm zu Mol teilt man durch die molare Masse: $n = m / M$. So berechnet man, wie viel Edukt ein chemisches «Rezept» braucht.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'Wie viel Mol sind 88 g $CO₂$?',
        pasos: [{ texto: 'Molare Masse: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Wie viele Teilchen sind in einem Mol?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Welche molare Masse hat Wasser ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (Wasserstoff) + 16 (Sauerstoff) = 18.' },
        { p: 'Welche molare Masse hat $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Mit welcher Formel rechnet man Gramm in Mol um?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Welche ungefähre Atommasse hat Kohlenstoff?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Ein Mol eines beliebigen Stoffes enthält…', o: ['Immer gleich viele Teilchen', 'Immer die gleiche Masse', 'Immer das gleiche Volumen', 'Ein Gramm'], c: 0 },
        { p: 'Wie viel wiegt ein Mol Sauerstoffgas ($O₂$)?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'Wie heißt die Zahl 6.022 × 10²³?', o: ['Avogadro-Zahl', 'Plancksche Konstante', 'Goldener Schnitt', 'Ordnungszahl'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Säuren, Basen und pH',
      teoria: [
        'Säuren (Zitrone, Essig, Magensaft) geben in Wasser $H⁺$-Ionen ab und schmecken sauer; Basen (Seife, Natron, Bleichlauge) nehmen sie auf, fühlen sich glitschig an und schmecken bitter.',
        'Der pH-Wert misst die Säure von 0 bis 14: unter 7 ist sauer, 7 ist neutral (reines Wasser), über 7 ist basisch. Die Skala ist logarithmisch: Jede Einheit weniger ist zehnmal so sauer.',
        'Eine Säure und eine Base neutralisieren sich zu Salz und Wasser: $HCl + NaOH → NaCl + H₂O$. Indikatoren wie Lackmuspapier oder Rotkohlsaft ändern je nach pH ihre Farbe.',
      ],
      formula: 'so viel mal saurer = 10^(pH-Unterschied)',
      ejemplo: {
        enunciado: 'Wie viel saurer ist eine Lösung mit pH 3 als eine mit pH 6?',
        pasos: [{ texto: 'Unterschied: $6 − 3 = 3$ Einheiten.' }, { texto: '$10³ = 1000$-mal so sauer.' }],
      },
      preguntas: [
        { p: 'Welchen pH-Wert hat ein neutraler Stoff?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Ein Stoff mit pH 2 ist…', o: ['Stark sauer', 'Neutral', 'Stark basisch', 'Leicht basisch'], c: 0 },
        { p: 'Welches ist eine Base?', o: ['Natron', 'Zitronensaft', 'Essig', 'Cola'], c: 0 },
        { p: 'Wie viel saurer ist pH 4 als pH 5?', o: ['10-mal', '1-mal', '2-mal', '100-mal'], c: 0, x: 'Jede pH-Einheit ist ein Faktor 10.' },
        { p: 'Säure plus Base ergibt…', o: ['Salz und Wasser', 'Nur Gas', 'Ein Metall', 'Zucker'], c: 0 },
        { p: 'Welche Ionen geben Säuren in Wasser ab?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'Wofür ist Lackmuspapier da?', o: ['Um zu erkennen, ob etwas sauer oder basisch ist', 'Um die Temperatur zu messen', 'Um Wasser zu filtern', 'Um Stoffe zu wiegen'], c: 0 },
        { p: 'Welchen pH-Wert hat Magensaft ungefähr?', o: ['1 bis 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Temperatur und Wärme',
      teoria: [
        'Die Temperatur misst, wie stark sich die Teilchen eines Körpers bewegen; Wärme ist die Energie, die vom warmen zum kalten Körper fließt, bis beide gleich warm sind (thermisches Gleichgewicht). Man misst sie in Joule (J) oder Kalorien.',
        'Wärme breitet sich auf drei Arten aus: Wärmeleitung (durch Berührung, wie ein Löffel in der Suppe), Konvektion (Strömungen in Flüssigkeiten und Gasen, wie kochendes Wasser) und Strahlung (ohne Berührung, wie die Wärme der Sonne).',
        'Um etwas zu erwärmen, braucht man $Q = m · c · ΔT$, wobei c die spezifische Wärmekapazität ist. Die von Wasser ist sehr hoch (4,18 J/g·°C): Es erwärmt und kühlt sich langsam ab, deshalb mildert es das Klima an den Küsten.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'Wie viel Energie braucht man, um 200 g Wasser von 20 °C auf 70 °C zu erwärmen?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'Was misst die Temperatur?', o: ['Wie stark sich die Teilchen bewegen', 'Die gesamte Energie eines Körpers', 'Das Gewicht eines Körpers', 'Das Volumen eines Gases'], c: 0 },
        { p: 'In welche Richtung fließt Wärme?', o: ['Vom warmen zum kalten Körper', 'Vom kalten zum warmen', 'Immer nach oben', 'Sie fließt nicht'], c: 0 },
        { p: 'Wie gelangt die Wärme der Sonne zur Erde?', o: ['Durch Strahlung', 'Durch Wärmeleitung', 'Durch Konvektion', 'Durch die Luft'], c: 0, x: 'Zwischen Sonne und Erde ist Vakuum: Nur Strahlung kann es durchqueren.' },
        { p: 'Ein Metalllöffel wird in der Suppe warm durch…', o: ['Wärmeleitung', 'Strahlung', 'Konvektion', 'Verdunstung'], c: 0 },
        { p: 'Die Strömungen in kochendem Wasser sind ein Beispiel für…', o: ['Konvektion', 'Wärmeleitung', 'Strahlung', 'Schmelzen'], c: 0 },
        { p: 'In welcher SI-Einheit misst man Energie?', o: ['Joule', 'Grad Celsius', 'Watt', 'Newton'], c: 0 },
        { p: 'Warum erwärmt sich Wasser nur langsam?', o: ['Weil es eine sehr hohe spezifische Wärmekapazität hat', 'Weil es durchsichtig ist', 'Weil es wenig wiegt', 'Weil es keine Wärme leitet'], c: 0 },
        { p: 'Zwei Körper in Kontakt erreichen dieselbe Temperatur. Wie heißt das?', o: ['Thermisches Gleichgewicht', 'Siedepunkt', 'Latente Wärme', 'Strahlung'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Wellen und Schall',
      teoria: [
        'Eine Welle transportiert Energie von einem Ort zum anderen, ohne Materie mitzunehmen. Ihre Wellenlänge (λ) ist der Abstand zwischen zwei Wellenbergen; ihre Frequenz (f), wie viele pro Sekunde vorbeikommen, in Hertz (Hz); und ihre Geschwindigkeit gehorcht $v = f · λ$.',
        'Schall ist eine mechanische Welle: Er braucht ein Medium (Luft, Wasser, einen Festkörper) und breitet sich im Vakuum nicht aus. In Luft legt er etwa 340 m/s zurück, in Wasser und in Festkörpern ist er schneller.',
        'Die Frequenz bestimmt die Tonhöhe: tief bei niedriger, hoch bei hoher Frequenz. Das menschliche Ohr hört etwa von 20 bis 20.000 Hz; darunter liegt Infraschall, darüber Ultraschall, den Fledermäuse und Ultraschalluntersuchungen nutzen.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Welche Wellenlänge hat ein Ton von 680 Hz in Luft?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'Was transportiert eine Welle?', o: ['Energie, ohne Materie mitzunehmen', 'Materie von einem Ort zum anderen', 'Nur Licht', 'Nur Schall'], c: 0 },
        { p: 'In welcher Einheit misst man die Frequenz?', o: ['Hertz (Hz)', 'Meter', 'Dezibel', 'Joule'], c: 0 },
        { p: 'Warum hört man im Weltraum keinen Schall?', o: ['Weil im Vakuum kein Medium schwingen kann', 'Weil es sehr kalt ist', 'Weil das Licht ihn blockiert', 'Weil er zu schnell ist'], c: 0 },
        { p: 'Mit ungefähr welcher Geschwindigkeit breitet sich Schall in Luft aus?', o: ['340 m/s', '3 m/s', '300.000 km/s', '34.000 m/s'], c: 0 },
        { p: 'Ein hoher Ton hat…', o: ['Eine hohe Frequenz', 'Eine niedrige Frequenz', 'Keine Amplitude', 'Eine unendliche Wellenlänge'], c: 0 },
        { p: 'Womit orientieren sich Fledermäuse?', o: ['Mit Ultraschall', 'Mit Infraschall', 'Mit Infrarotlicht', 'Mit Radiowellen'], c: 0 },
        { p: 'Wie groß ist ungefähr der Hörbereich des Menschen?', o: ['Von 20 bis 20.000 Hz', 'Von 1 bis 10 Hz', 'Von 20.000 bis 100.000 Hz', 'Nur 440 Hz'], c: 0 },
        { p: 'Steigt die Frequenz bei gleicher Geschwindigkeit, dann wird die Wellenlänge…', o: ['Kleiner', 'Größer', 'Bleibt gleich', 'Null'], c: 0, x: 'In $v = f · λ$ gilt bei festem v: f und λ ändern sich gegenläufig.' },
      ],
    },
    'lab-luz': {
      titulo: 'Das Licht',
      teoria: [
        'Licht ist eine elektromagnetische Welle: Es braucht kein Medium und legt im Vakuum etwa 300.000 km/s zurück, schneller geht nichts. Sonnenlicht braucht etwa 8 Minuten bis zur Erde.',
        'Trifft es auf eine Fläche, wird es reflektiert (im Spiegel ist der Ausfallswinkel gleich dem Einfallswinkel); geht es von einem Medium in ein anderes über, wird es gebrochen und ändert die Richtung, deshalb sieht ein Bleistift im Wasser geknickt aus. Linsen funktionieren durch Brechung.',
        'Weißes Licht enthält alle Farben: Ein Prisma oder Regentropfen zerlegen es in den Regenbogen. Ein Gegenstand sieht rot aus, weil er Rot reflektiert und die übrigen Farben absorbiert. Jenseits des Sichtbaren liegen Infrarot und Ultraviolett.',
      ],
      ejemplo: {
        enunciado: 'Warum wird ein schwarzes T-Shirt in der Sonne heißer als ein weißes?',
        pasos: [{ texto: 'Das schwarze absorbiert fast alle Farben des Lichts, und diese Energie wird zu Wärme.' }, { texto: 'Das weiße reflektiert fast das ganze Licht und nimmt daher weniger Energie auf.' }],
      },
      preguntas: [
        { p: 'Mit ungefähr welcher Geschwindigkeit breitet sich Licht im Vakuum aus?', o: ['300.000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: 'Wie lange braucht Sonnenlicht bis zur Erde?', o: ['Etwa 8 Minuten', 'Einen Augenblick', 'Einen Tag', 'Ein Jahr'], c: 0 },
        { p: 'Warum sieht ein Bleistift im Wasserglas geknickt aus?', o: ['Wegen der Brechung', 'Wegen der Reflexion', 'Wegen des Echos', 'Weil das Wasser ihn biegt'], c: 0 },
        { p: 'Bei einem ebenen Spiegel ist der Ausfallswinkel…', o: ['Gleich dem Einfallswinkel', 'Doppelt so groß wie der Einfallswinkel', 'Immer 90°', 'Null'], c: 0 },
        { p: 'Was zerlegt weißes Licht in Farben?', o: ['Ein Prisma', 'Ein ebener Spiegel', 'Ein Blatt Papier', 'Ein Magnet'], c: 0 },
        { p: 'Ein Gegenstand sieht rot aus, weil…', o: ['Er Rot reflektiert und die übrigen Farben absorbiert', 'Er Rot absorbiert', 'Er immer rotes Licht aussendet', 'Er heiß ist'], c: 0 },
        { p: 'Welche unsichtbare Strahlung verursacht Sonnenbrand?', o: ['Ultraviolett', 'Infrarot', 'Grünes Licht', 'Schall'], c: 0 },
        { p: 'Braucht Licht ein Medium, um sich auszubreiten?', o: ['Nein, es breitet sich auch im Vakuum aus', 'Ja, es braucht Luft', 'Ja, es braucht Wasser', 'Es breitet sich nur in Festkörpern aus'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Alles, was du anfasst, ist Materie. Hier siehst du, woraus sie besteht (Atome), wie die Elemente geordnet sind und wie sie ihren Zustand ändert: die Grundlage der ganzen Chemie.',
      errores: [
        'Masse und Volumen verwechseln: Die Dichte verbindet sie, $ρ = m / V$.',
        'Glauben, die Neutronen bestimmen das Element: Das tut die Zahl der Protonen (Z).',
        'Meinen, Edelgase reagieren leicht: Ihre äußere Schale ist voll.',
      ],
      consejo: 'Leg dir beim Lernen ein Periodensystem hin und such jedes Element, das vorkommt.',
    },
    movimiento: {
      intro: 'Geschwindigkeit, Kraft und Energie erklären alles vom bremsenden Auto bis zum fallenden Ball. Es sind wenige Formeln, aber man muss wissen, welche man nimmt.',
      errores: [
        'Einheiten mischen (km/h mit m/s, Gramm mit Kilogramm): Rechne vorher alles in SI-Einheiten um.',
        'Vergessen, dass in $Ec = ½ · m · v²$ die Geschwindigkeit im Quadrat steht: doppelt so schnell ist viermal so viel Energie.',
        'Masse (kg) und Gewichtskraft (N) verwechseln: Die Gewichtskraft ist $m · g$.',
      ],
      consejo: 'Schreib vor dem Rechnen die Angaben mit Einheiten und das Gesuchte auf; dann wähl die Formel, die sie verbindet.',
    },
    vida: {
      intro: 'Von der Zelle zur DNA: wie ein Lebewesen innen funktioniert und wie Merkmale von Eltern auf Kinder übergehen.',
      errores: [
        'Glauben, Pflanzen atmen nicht: Sie haben auch Mitochondrien.',
        'Meinen, ein dominantes Merkmal sei das häufigste in der Bevölkerung.',
        'Gen, Allel und Chromosom verwechseln: Ein Chromosom trägt viele Gene, und jedes Gen kann mehrere Allele haben.',
      ],
      consejo: 'Zeichne für jede Kreuzung ein Punnett-Quadrat auf Papier: Wer es sieht, vermeidet fast alle Fehler.',
    },
    quimica: {
      intro: 'Bei einer Reaktion ordnen sich Atome zu neuen Stoffen um. Hier lernst du, Gleichungen auszugleichen, Atome in Mol zu zählen und die Säure mit dem pH-Wert zu messen.',
      errores: [
        'Durch Ändern der tiefgestellten Zahlen ausgleichen ($H₂O$ zu $H₂O₂$): Nur die Zahlen davor ändern sich.',
        'Vergessen, dass der pH logarithmisch ist: Von pH 3 zu pH 5 ist nicht das Doppelte, sondern das Hundertfache.',
        'Die Atommasse eines Elements statt der molaren Masse der ganzen Verbindung nehmen.',
      ],
      consejo: 'Beginne beim Ausgleichen mit dem Element, das in den wenigsten Stoffen vorkommt, und heb Sauerstoff und Wasserstoff für den Schluss auf.',
    },
    ondas: {
      intro: 'Wärme, Schall und Licht sind Energie in Bewegung. Hier siehst du, wie Wärme von einem Körper zum anderen gelangt, wie sich Wellen ausbreiten und warum wir Farben sehen.',
      errores: [
        'Wärme mit Temperatur verwechseln: Wärme ist Energie, die fließt; die Temperatur sagt, wie bewegt die Teilchen sind.',
        'Glauben, Schall breite sich im Vakuum aus: Er braucht ein Medium, Licht nicht.',
        'Vergessen, dass in $v = f · λ$ bei gleicher Geschwindigkeit mehr Frequenz eine kürzere Wellenlänge bedeutet.',
      ],
      consejo: 'Such jede Idee zu Hause: den Löffel in der Suppe, das Echo im Flur, den Regenbogen in einem Glas Wasser in der Sonne.',
    },
  },
}
