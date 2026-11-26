import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Die Materie',
    movimiento: 'Bewegung und Energie',
    vida: 'Das Leben',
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
      ],
    },
  },
}
