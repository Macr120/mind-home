import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'Der Planet von innen',
    atmosfera: 'Wetter und Klima',
    mapas: 'Ozeane, Relief und Karten',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Der Schalenbau der Erde und die Gesteine',
      teoria: [
        'Die Erde ist wie eine Zwiebel aus Schichten aufgebaut. Die Kruste ist die dünnste (von etwa 5 km unter den Ozeanen bis etwa 70 km unter Gebirgen); darunter liegt der Mantel aus heißem Gestein, das sehr langsam fließt; und im Zentrum der Kern aus Eisen und Nickel: ein flüssiger äußerer und ein fester innerer Kern, mit über 5000 °C.',
        'Gesteine werden nach ihrer Entstehung eingeteilt. Magmatische Gesteine entstehen, wenn Magma abkühlt (Granit, Basalt); Sedimentgesteine aus Schichten von Ablagerungen, die verdichtet werden (Sandstein, Kalkstein), und sie sind es, die Fossilien bewahren; metamorphe Gesteine aus anderen Gesteinen, die durch Hitze und Druck umgewandelt wurden (Marmor, Schiefer).',
        'Der Kreislauf der Gesteine verbindet alle drei: Die Erosion macht aus jedem Gestein Sediment, Hitze schmilzt es zu Magma, und Druck wandelt es um. Gesteine bestehen aus Mineralen, natürlichen Feststoffen mit einer bestimmten Zusammensetzung und Kristallstruktur, wie Quarz oder Feldspat.',
      ],
      ejemplo: {
        enunciado: 'Du findest ein geschichtetes Gestein mit einer versteinerten Muschel darin. Um welche Art handelt es sich?',
        pasos: [
          { texto: 'Die Schichten zeigen, dass es durch Ablagerung von Sedimenten entstanden ist.' },
          { texto: 'Es ist ein Sedimentgestein: die einzige Art, die normalerweise Fossilien erhält, weil die Hitze sie bei den anderen zerstört.' },
        ],
      },
      preguntas: [
        { p: 'Welche Schicht der Erde ist die dünnste?', o: ['Die Kruste', 'Der Mantel', 'Der äußere Kern', 'Der innere Kern'], c: 0 },
        { p: 'Woraus besteht der Kern hauptsächlich?', o: ['Aus Eisen und Nickel', 'Aus Granit', 'Aus Wasser', 'Aus Sand und Ton'], c: 0 },
        { p: 'Wie ist der äußere Kern beschaffen?', o: ['Flüssig', 'Fest', 'Gasförmig', 'Hohl'], c: 0 },
        { p: 'Gesteine, die beim Abkühlen von Magma entstehen, sind…', o: ['Magmatisch', 'Sedimentär', 'Metamorph', 'Fossil'], c: 0 },
        { p: 'Welche Gesteinsart enthält häufig Fossilien?', o: ['Sedimentgestein', 'Magmatisches Gestein', 'Metamorphes Gestein', 'Vulkangestein'], c: 0 },
        { p: 'Marmor ist ein…', o: ['Metamorphes Gestein', 'Magmatisches Gestein', 'Sedimentgestein', 'Mondgestein'], c: 0, x: 'Er entsteht, wenn Kalkstein durch Hitze und Druck umgewandelt wird.' },
        { p: 'Was ist ein Mineral?', o: ['Ein natürlicher Feststoff mit bestimmter Zusammensetzung und Kristallstruktur', 'Jeder hübsche Stein', 'Ein Fossil', 'Eine Bodenart'], c: 0 },
        { p: 'Was bewirkt die Erosion im Kreislauf der Gesteine?', o: ['Sie verwandelt Gesteine in Sediment', 'Sie schmilzt Gesteine', 'Sie bildet neue Minerale im Kern', 'Sie stoppt den Kreislauf'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Platten, Erdbeben und Vulkane',
      teoria: [
        'Die Kruste ist in große tektonische Platten zerbrochen, die sich um einige Zentimeter pro Jahr bewegen, etwa so schnell, wie deine Fingernägel wachsen, angetrieben von der Hitze des Mantels. Alfred Wegener schlug 1912 vor, dass die Kontinente wandern; vor etwa 250 Millionen Jahren waren sie im Superkontinent Pangäa vereint.',
        'Wo Platten auseinanderdriften, entsteht neue Kruste (mittelozeanische Rücken); wo sie zusammenstoßen, taucht eine unter die andere ab (Subduktion) oder es falten sich Gebirge wie der Himalaya auf; wo sie seitlich aneinander vorbeigleiten, entstehen Verwerfungen wie die San-Andreas-Verwerfung. Fast alle Erdbeben und Vulkane liegen an diesen Grenzen, etwa am Pazifischen Feuerring.',
        'Ein Erdbeben setzt Energie in Wellen frei: Die schnelleren P-Wellen kommen zuerst an, die S-Wellen danach. Je länger die S-Wellen nach den P-Wellen brauchen, desto weiter ist das Beben entfernt (etwa 8 km pro Sekunde Unterschied). Auf der Magnitudenskala setzt jede Stufe etwa 32-mal mehr Energie frei. Während eines Erdbebens: auf den Boden, in Deckung gehen und festhalten, weg von Fenstern.',
      ],
      formula: 'Entfernung ≈ 8 km · (Sekunden zwischen P und S)',
      ejemplo: {
        enunciado: 'Die S-Wellen kommen 12 s nach den P-Wellen an. Wie weit ist das Erdbeben entfernt?',
        pasos: [{ texto: 'Jede Sekunde Unterschied entspricht etwa 8 km: $12 · 8 = 96$ km.' }, { texto: 'Das Erdbeben ist etwa 96 km entfernt.' }],
      },
      preguntas: [
        { p: 'Was bewegt die tektonischen Platten?', o: ['Die Hitze des Mantels', 'Der Wind', 'Die Gezeiten', 'Der Mond'], c: 0 },
        { p: 'Wer stellte die Theorie der Kontinentaldrift auf?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], c: 0 },
        { p: 'Wie hieß der Superkontinent vor etwa 250 Millionen Jahren?', o: ['Pangäa', 'Atlantis', 'Südgondwana', 'Eurasien'], c: 0 },
        { p: 'Was passiert in einer Subduktionszone?', o: ['Eine Platte taucht unter eine andere ab', 'Die Platten driften auseinander', 'Eine Wüste entsteht', 'Es gibt keine Erdbeben'], c: 0 },
        { p: 'Wie ist der Himalaya entstanden?', o: ['Durch den Zusammenstoß zweier Platten', 'Durch die Erosion eines Flusses', 'Durch einen Meteoriten', 'Durch einen Vulkan'], c: 0 },
        { p: 'Welche Erdbebenwellen kommen zuerst an?', o: ['Die P-Wellen', 'Die S-Wellen', 'Die Oberflächenwellen', 'Alle gleichzeitig'], c: 0 },
        { p: 'Wo treten Erdbeben und Vulkane gehäuft auf?', o: ['An den Plattengrenzen', 'In der Mitte der Kontinente', 'An den Polen', 'Zufällig verteilt'], c: 0 },
        { p: 'Was solltest du bei einem Erdbeben im Haus tun?', o: ['Auf den Boden, in Deckung gehen und festhalten, weg von Fenstern', 'Den Aufzug nehmen', 'Zu den Fenstern laufen', 'Die Treppe hinunterrennen'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fossilien und die Tiefenzeit',
      teoria: [
        'Die Erde ist etwa 4,54 Milliarden Jahre alt. Um so viel Zeit überblicken zu können, teilt man sie in Äonen, Ären und Perioden ein. Leben entstand vor mehr als 3,5 Milliarden Jahren, aber große und vielfältige Tiere tauchten erst vor etwa 540 Millionen Jahren auf (die „kambrische Explosion“).',
        'Ein Fossil ist ein Überrest oder eine Spur eines Lebewesens, die im Gestein erhalten ist, fast immer in Sedimentgestein. Nach dem Lagerungsgesetz sind in ungestörten Schichten die unteren älter. Die Dinosaurier herrschten bis vor 66 Millionen Jahren, als ein Asteroid ein Massenaussterben auslöste.',
        'Zur Altersbestimmung nutzt man radioaktive Elemente, die mit fester Rate zerfallen: Die Halbwertszeit ist die Zeit, in der die Hälfte zerfällt. Kohlenstoff-14 mit einer Halbwertszeit von 5730 Jahren eignet sich für Überreste bis etwa 50 000 Jahre; für alte Gesteine nutzt man andere, zum Beispiel Uran.',
      ],
      formula: 'Alter = Halbwertszeiten · 5730 Jahre (Kohlenstoff-14)',
      ejemplo: {
        enunciado: 'Ein Stück Holz hat noch 25 % seines Kohlenstoff-14. Wie alt ist es?',
        pasos: [{ texto: '$100 → 50 → 25$: 2 Halbwertszeiten sind vergangen.' }, { texto: '$2 · 5730 = 11 460$ Jahre.' }],
      },
      preguntas: [
        { p: 'Wie alt ist die Erde ungefähr?', o: ['Etwa 4,54 Milliarden Jahre', 'Etwa 6000 Jahre', 'Etwa 10 Millionen Jahre', 'Etwa 100 Milliarden Jahre'], c: 0 },
        { p: 'Was ist ein Fossil?', o: ['Ein im Gestein erhaltener Überrest oder eine Spur eines Lebewesens', 'Ein glänzendes Mineral', 'Eine Art Vulkan', 'Ein magmatisches Gestein'], c: 0 },
        { p: 'Nach dem Lagerungsgesetz gilt in ungestörten Schichten…', o: ['Die unteren sind älter', 'Die oberen sind älter', 'Alle sind gleich alt', 'Man kann nichts sagen'], c: 0 },
        { p: 'Wann starben die Nicht-Vogel-Dinosaurier aus?', o: ['Vor etwa 66 Millionen Jahren', 'Vor 10 000 Jahren', 'Vor 1 Milliarde Jahren', 'Vor 2000 Jahren'], c: 0 },
        { p: 'Was ist die Halbwertszeit eines radioaktiven Elements?', o: ['Die Zeit, in der die Hälfte zerfällt', 'Die Zeit, bis alles zerfallen ist', 'Das Alter des Elements', 'Sein Gewicht'], c: 0 },
        { p: 'Für welche Überreste eignet sich Kohlenstoff-14?', o: ['Für Überreste bis etwa 50 000 Jahre', 'Für Millionen Jahre alte Gesteine', 'Für Meteoriten', 'Für jedes Vulkangestein'], c: 0 },
        { p: 'Was war die kambrische Explosion?', o: ['Das rasche Auftreten vielfältiger Tiere vor etwa 540 Millionen Jahren', 'Ein riesiger Vulkanausbruch', 'Ein Asteroideneinschlag', 'Die Entstehung des Mondes'], c: 0 },
        { p: 'Welcher Anteil bleibt nach 3 Halbwertszeiten übrig?', o: ['Ein Achtel', 'Ein Drittel', 'Die Hälfte', 'Ein Sechstel'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'Die Atmosphäre',
      teoria: [
        'Die Atmosphäre ist die Gashülle, die die Erde umgibt: 78 % Stickstoff, 21 % Sauerstoff und ein wenig Argon, Kohlendioxid und Wasserdampf. Sie gibt uns Luft zum Atmen, hält die Wärme und schützt uns vor der Strahlung der Sonne.',
        'Sie ist in Schichten gegliedert. In der Troposphäre, der untersten (etwa 12 km), spielt sich das Wetter ab, und die Temperatur sinkt um etwa 6,5 °C pro km Höhe: Deshalb ist es in den Bergen kalt. Darüber liegt die Stratosphäre mit der Ozonschicht, die die ultravioletten Strahlen filtert; dann folgen Mesosphäre und Thermosphäre.',
        'Luft hat Gewicht: Der Luftdruck auf Meereshöhe beträgt etwa 1013 Hektopascal und nimmt mit der Höhe ab. Wind ist Luft, die von Gebieten mit hohem Druck zu Gebieten mit niedrigem Druck strömt, angetrieben von Temperaturunterschieden.',
      ],
      formula: 'T(Höhe) ≈ T(Boden) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Auf Meereshöhe sind es 20 °C. Welche Temperatur herrscht auf einem Gipfel in 3 km Höhe?',
        pasos: [{ texto: 'Sie sinkt um $6,5 · 3 = 19,5$ °C.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Welches Gas kommt in der Luft am häufigsten vor?', o: ['Stickstoff', 'Sauerstoff', 'Kohlendioxid', 'Wasserstoff'], c: 0 },
        { p: 'Wie viel Prozent der Luft sind Sauerstoff?', o: ['Etwa 21 %', 'Etwa 78 %', 'Etwa 50 %', 'Weniger als 1 %'], c: 0 },
        { p: 'In welcher Schicht spielt sich das Wetter ab?', o: ['Troposphäre', 'Stratosphäre', 'Mesosphäre', 'Thermosphäre'], c: 0 },
        { p: 'Wo befindet sich die Ozonschicht?', o: ['In der Stratosphäre', 'In der Troposphäre', 'Im Erdkern', 'In den Ozeanen'], c: 0 },
        { p: 'Was filtert die Ozonschicht?', o: ['Ultraviolette Strahlen', 'Den Regen', 'Den Wind', 'Den Schall'], c: 0 },
        { p: 'Um wie viel sinkt die Temperatur pro km in der Troposphäre?', o: ['Um etwa 6,5 °C', 'Um etwa 50 °C', 'Gar nicht', 'Sie steigt um 10 °C'], c: 0 },
        { p: 'In welche Richtung weht der Wind?', o: ['Vom Hochdruck zum Tiefdruck', 'Vom Tiefdruck zum Hochdruck', 'Immer nach Norden', 'Nur nach oben'], c: 0 },
        { p: 'Was passiert mit dem Luftdruck, wenn man einen Berg hinaufsteigt?', o: ['Er nimmt ab', 'Er nimmt zu', 'Er bleibt gleich', 'Er verdoppelt sich'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'Das Wetter: Wolken und Regen',
      teoria: [
        'Das Wetter ist der Zustand der Atmosphäre zu einem bestimmten Zeitpunkt an einem bestimmten Ort: Temperatur, Luftfeuchtigkeit, Wind, Wolken und Niederschlag. Das Klima dagegen ist der Durchschnitt dieses Wetters über mindestens 30 Jahre.',
        'Der Wasserkreislauf bewegt alles: Die Sonne lässt Wasser aus Meeren und Flüssen verdunsten; beim Aufsteigen kühlt der Dampf ab und kondensiert zu Tröpfchen, die Wolken bilden; wenn die Tropfen wachsen, fallen sie als Regen, Schnee oder Hagel (Niederschlag), und das Wasser kehrt in Flüsse, Böden und Meere zurück.',
        'Wolken werden nach ihrer Form benannt: Kumuluswolken sind wattige Schönwetterwolken; Stratuswolken graue Schichten, die den Himmel bedecken; Zirruswolken dünn, hoch und aus Eis; und Kumulonimbuswolken riesige Türme, die Gewitter bringen. Eine Front ist das Aufeinandertreffen zweier unterschiedlicher Luftmassen und bringt meist einen Wetterumschwung.',
      ],
      ejemplo: {
        enunciado: 'Am Nachmittag siehst du eine riesige, turmförmige Wolke wachsen, die unten dunkel ist. Was erwartest du?',
        pasos: [{ texto: 'Es ist eine Kumulonimbuswolke, die Gewitterwolke.' }, { texto: 'Bald kann es starken Regen, Blitze und sogar Hagel geben: Am besten suchst du Schutz.' }],
      },
      preguntas: [
        { p: 'Was ist der Unterschied zwischen Wetter und Klima?', o: ['Das Klima ist der Durchschnitt des Wetters über viele Jahre', 'Es ist dasselbe', 'Das Wetter dauert 30 Jahre', 'Das Klima misst nur den Regen'], c: 0 },
        { p: 'Wie entstehen Wolken?', o: ['Wasserdampf kühlt ab und kondensiert', 'Der Wind wirbelt Staub auf', 'Rauch steigt in den Himmel', 'Das Meer springt hoch'], c: 0 },
        { p: 'Was treibt den Wasserkreislauf an?', o: ['Die Sonne', 'Der Mond', 'Die Vulkane', 'Der Erdkern'], c: 0 },
        { p: 'Welche Wolke bringt Gewitter?', o: ['Die Kumulonimbuswolke', 'Die Zirruswolke', 'Die Schönwetter-Kumuluswolke', 'Keine'], c: 0 },
        { p: 'Dünne, hohe Wolken aus Eis sind…', o: ['Zirruswolken', 'Stratuswolken', 'Kumulonimbuswolken', 'Nebel'], c: 0 },
        { p: 'Was ist eine Front?', o: ['Das Aufeinandertreffen zweier unterschiedlicher Luftmassen', 'Ein Berg', 'Eine Wolkenart', 'Die Vorderseite eines Sandsturms'], c: 0 },
        { p: 'Was ist Niederschlag?', o: ['Wasser, das fällt: Regen, Schnee oder Hagel', 'Aufsteigender Dampf', 'Nebel', 'Starker Wind'], c: 0 },
        { p: 'Wie viele Jahre braucht man mindestens, um das Klima zu bestimmen?', o: ['Etwa 30', 'Eines', 'Fünf', 'Tausend'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Klima und Klimawandel',
      teoria: [
        'Das Klima hängt vor allem von der geografischen Breite ab: In Äquatornähe trifft das Sonnenlicht steiler auf und es ist das ganze Jahr warm; zu den Polen hin fällt es schräg ein und es ist kalt. Auch die Höhe, die Nähe zum Meer und die Meeresströmungen spielen eine Rolle. So entstehen tropische, Wüsten-, gemäßigte und polare Klimate.',
        'Der Treibhauseffekt ist natürlich und notwendig: Gase wie Kohlendioxid und Methan halten einen Teil der Wärme zurück, die die Erde abstrahlt. Ohne ihn läge die Durchschnittstemperatur bei etwa −18 °C statt bei etwa 15 °C.',
        'Durch das Verbrennen von Kohle, Öl und Gas und durch das Abholzen von Wäldern haben wir den Kohlendioxidgehalt der Luft stark erhöht, und der Planet hat sich seit der vorindustriellen Zeit um mehr als 1 °C erwärmt. Die Folgen: schmelzende Gletscher, steigender Meeresspiegel und häufigere Extremereignisse. Dagegen helfen weniger Emissionen, saubere Energie und Effizienz.',
      ],
      ejemplo: {
        enunciado: 'Zwei Städte liegen auf derselben Breite, eine an der Küste und eine im Landesinneren. Welche hat mildere Winter?',
        pasos: [{ texto: 'Das Meer erwärmt sich und kühlt langsam ab und mildert so die Temperaturen an der Küste.' }, { texto: 'Die Küstenstadt hat mildere Winter und kühlere Sommer.' }],
      },
      preguntas: [
        { p: 'Welcher Faktor beeinflusst das Klima eines Ortes am stärksten?', o: ['Die geografische Breite', 'Die Einwohnerzahl', 'Die Tageszeit', 'Die Sprache'], c: 0 },
        { p: 'Warum ist es an den Polen kälter?', o: ['Das Sonnenlicht fällt sehr schräg ein', 'Sie sind weiter von der Sonne entfernt', 'Es gibt dort keine Luft', 'Es gibt dort mehr Vulkane'], c: 0 },
        { p: 'Ist der Treibhauseffekt an sich schlecht?', o: ['Nein: Ohne ihn wäre die Erde viel kälter', 'Ja, immer', 'Es gibt ihn nicht', 'Es gibt ihn nur in Gewächshäusern'], c: 0 },
        { p: 'Welches Gas nimmt beim Verbrennen fossiler Brennstoffe vor allem zu?', o: ['Kohlendioxid', 'Sauerstoff', 'Stickstoff', 'Helium'], c: 0 },
        { p: 'Wie stark hat sich der Planet seit der vorindustriellen Zeit erwärmt?', o: ['Um mehr als 1 °C', 'Gar nicht', 'Um etwa 20 °C', 'Er hat sich abgekühlt'], c: 0 },
        { p: 'Was ist eine Folge der Erderwärmung?', o: ['Der Anstieg des Meeresspiegels', 'Mehr Eis an den Polen', 'Längere Tage', 'Überall gleichmäßig weniger Regen'], c: 0 },
        { p: 'Wie beeinflusst das Meer das Klima an der Küste?', o: ['Es mildert die Temperaturen', 'Es macht sie extremer', 'Gar nicht', 'Es bringt nur Nebel'], c: 0 },
        { p: 'Was hilft, den Klimawandel zu bremsen?', o: ['Emissionen senken und saubere Energie nutzen', 'Mehr Wälder abholzen', 'Mehr Kohle verbrennen', 'Man kann nichts tun'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Die Ozeane',
      teoria: [
        'Die Ozeane bedecken etwa 71 % der Erdoberfläche und enthalten 97 % des Wassers auf dem Planeten, und dieses ist salzig. Der größte und tiefste ist der Pazifik: Im Marianengraben ist er über 10 900 m tief.',
        'Meeresströmungen sind Flüsse im Meer, die die Wärme über den Planeten verteilen. Der Golfstrom bringt warmes Wasser aus der Karibik nach Europa und macht dessen Klima milder. Tiefenströmungen, angetrieben von Unterschieden in Temperatur und Salzgehalt, bilden ein weltweites „Förderband“.',
        'Die Gezeiten sind das Steigen und Fallen des Meeresspiegels, verursacht vor allem durch die Anziehungskraft des Mondes und in geringerem Maß der Sonne: Meist gibt es zweimal am Tag Flut und zweimal Ebbe. Die Ozeane nehmen viel Kohlendioxid und Wärme auf, deshalb sind sie für das Klima entscheidend.',
      ],
      ejemplo: {
        enunciado: 'Warum hat London mildere Winter als kanadische Städte auf derselben Breite?',
        pasos: [{ texto: 'Der Golfstrom bringt warmes Wasser aus der Karibik bis an die Küsten Europas.' }, { texto: 'Diese Wärme des Meeres erwärmt die Luft und mildert die europäischen Winter.' }],
      },
      preguntas: [
        { p: 'Welchen Anteil der Erdoberfläche bedecken die Ozeane?', o: ['Etwa 71 %', 'Etwa 30 %', 'Genau die Hälfte', '95 %'], c: 0 },
        { p: 'Welcher ist der größte Ozean?', o: ['Der Pazifik', 'Der Atlantik', 'Der Indische Ozean', 'Das Nordpolarmeer'], c: 0 },
        { p: 'Wo liegt die tiefste Stelle des Ozeans?', o: ['Im Marianengraben', 'Im Mittelmeer', 'Am Südpol', 'Im Toten Meer'], c: 0 },
        { p: 'Was bewirken Meeresströmungen?', o: ['Sie verteilen die Wärme über den Planeten', 'Sie verursachen Erdbeben', 'Sie bilden Wolken', 'Sie stoppen die Gezeiten'], c: 0 },
        { p: 'Was verursacht hauptsächlich die Gezeiten?', o: ['Die Anziehungskraft des Mondes', 'Der Wind', 'Erdbeben', 'Schiffe'], c: 0 },
        { p: 'Wie oft gibt es normalerweise pro Tag Flut?', o: ['Zweimal', 'Einmal pro Woche', 'Nie', 'Zehnmal'], c: 0 },
        { p: 'Welche Strömung macht das Klima Westeuropas milder?', o: ['Der Golfstrom', 'Der Humboldtstrom', 'Der Kalifornienstrom', 'Keine'], c: 0 },
        { p: 'Wie viel Prozent des Wassers auf dem Planeten sind salzig?', o: ['Etwa 97 %', 'Etwa 50 %', 'Etwa 10 %', '100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Karten, Koordinaten und Zeitzonen',
      teoria: [
        'Eine Karte stellt die Erde maßstabsgetreu dar. Bei einem Maßstab von 1:100 000 entspricht 1 cm auf der Karte 100 000 cm in der Wirklichkeit, also 1 km. Je größer die Zahl nach dem Doppelpunkt, desto mehr Gelände passt darauf und desto weniger Details sieht man.',
        'Jeder Ort lässt sich mit zwei Koordinaten bestimmen. Die geografische Breite misst die Grad nördlich oder südlich des Äquators (von 0° bis 90°); die geografische Länge die Grad östlich oder westlich des Nullmeridians von Greenwich (von 0° bis 180°). Flache Karten verzerren immer etwas: In der Mercator-Projektion wirkt Grönland so groß wie Afrika, obwohl es etwa 14-mal kleiner ist.',
        'Die Erde dreht sich in 24 Stunden um 360°, also um 15° pro Stunde. Deshalb ist die Welt in Zeitzonen eingeteilt: Nach Osten ist es später, nach Westen früher. Heute berechnen digitale Karten und GPS unsere Position mithilfe von Satelliten.',
      ],
      formula: 'real = Karte · M (Maßstab 1:M) · Stunden = Grad / 15',
      ejemplo: {
        enunciado: 'Auf einer Karte im Maßstab 1:50 000 liegen zwei Dörfer 6 cm auseinander. Wie viele km sind sie voneinander entfernt?',
        pasos: [{ texto: '$6 · 50 000 = 300 000$ cm in der Wirklichkeit.' }, { texto: '$300 000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'Wie viel entspricht 1 cm auf der Karte bei einem Maßstab von 1:100 000?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'Was misst die geografische Breite?', o: ['Die Grad nördlich oder südlich des Äquators', 'Die Grad östlich oder westlich von Greenwich', 'Die Höhe über dem Meer', 'Die Entfernung zur Sonne'], c: 0 },
        { p: 'Von welchem Meridian aus wird die geografische Länge gemessen?', o: ['Greenwich', 'Dem Äquator', 'Dem nördlichen Wendekreis', 'Dem Nordpol'], c: 0 },
        { p: 'Um wie viel Grad dreht sich die Erde pro Stunde?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Wenn du nach Osten reist, ist die Ortszeit…', o: ['Später', 'Früher', 'Gleich', 'Immer Mitternacht'], c: 0 },
        { p: 'Was verzerrt die Mercator-Projektion?', o: ['Sie vergrößert Gebiete in Polnähe', 'Sie halbiert den Äquator', 'Sie ändert die Namen', 'Sie verzerrt nichts'], c: 0 },
        { p: 'Welche Karte zeigt eine Stadt am detailliertesten?', o: ['Eine im Maßstab 1:10 000', 'Eine im Maßstab 1:1 000 000', 'Eine im Maßstab 1:50 000 000', 'Alle gleich'], c: 0, x: 'Je kleiner die Zahl nach dem Doppelpunkt, desto größer wird das Gelände dargestellt.' },
        { p: 'Auf welcher Breite liegt der Äquator?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Relief und Erosion',
      teoria: [
        'Das Relief sind die Formen der Oberfläche: Gebirge, Ebenen, Hochebenen, Täler. Innere Kräfte wie der Zusammenstoß von Platten und Vulkane heben es an; äußere Kräfte wie Wasser, Wind und Eis tragen es ab. Die Geomorphologie untersucht dieses Kräftemessen.',
        'Die Erosion löst Material ab; der Transport trägt es fort, und die Sedimentation lagert es ab. Flüsse graben V-förmige Täler und bilden an ihrer Mündung Deltas; Gletscher formen U-förmige Täler; der Wind formt Dünen in Wüsten, und die Brandung Klippen und Strände.',
        'Diese Vorgänge sind langsam, aber unaufhaltsam: Der Colorado River brauchte Millionen Jahre, um den Grand Canyon zu graben. Auch Menschen verändern das Relief: Abholzung beschleunigt die Erosion des Bodens, dessen Bildung Jahrhunderte dauert, und Staudämme halten die Sedimente zurück, die früher die Strände versorgten.',
      ],
      ejemplo: {
        enunciado: 'Ein Gebirgstal hat einen breiten, flachen Boden und sehr steile Hänge, in U-Form. Was hat es geformt?',
        pasos: [{ texto: 'Flüsse hinterlassen V-förmige Täler, die unten eng sind.' }, { texto: 'Die U-Form ist die Spur eines Gletschers, der das ganze Tal ausgefüllt hat.' }],
      },
      preguntas: [
        { p: 'Welche Kräfte heben das Relief an?', o: ['Innere Kräfte wie der Zusammenstoß von Platten', 'Nur der Regen', 'Der Wind', 'Der Mond'], c: 0 },
        { p: 'Welche Form haben von Flüssen gegrabene Täler?', o: ['V-förmig', 'U-förmig', 'Kreisförmig', 'Quadratisch'], c: 0 },
        { p: 'Welche Form haben Gletschertäler?', o: ['U-förmig', 'V-förmig', 'Zickzackförmig', 'Sternförmig'], c: 0 },
        { p: 'Was ist Sedimentation?', o: ['Die Ablagerung des transportierten Materials', 'Das Ablösen von Gestein', 'Ein Vulkanausbruch', 'Die Bildung von Wolken'], c: 0 },
        { p: 'Was bildet ein Fluss an seiner Mündung, wenn er Sedimente ablagert?', o: ['Ein Delta', 'Einen Gletscher', 'Einen Vulkan', 'Eine Düne'], c: 0 },
        { p: 'Was formt Dünen?', o: ['Der Wind', 'Die Gletscher', 'Die Erdbeben', 'Die Gezeiten'], c: 0 },
        { p: 'Was hat den Grand Canyon gegraben?', o: ['Der Colorado River, über Millionen Jahre', 'Ein Erdbeben an einem einzigen Tag', 'Ein Meteorit', 'Die Menschen'], c: 0 },
        { p: 'Welche Wirkung hat Abholzung auf den Boden?', o: ['Sie beschleunigt seine Erosion', 'Sie schützt ihn', 'Sie hat keine Wirkung', 'Sie macht ihn vulkanisch'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'Woraus die Erde besteht, warum sich die Kontinente bewegen und wie wir ihre lange Geschichte in Gesteinen und Fossilien lesen.',
      errores: [
        'Zu denken, der Mantel sei flüssige Lava: Er ist festes Gestein, das sehr langsam fließt.',
        'Zu glauben, die Kontinente stünden still: Sie bewegen sich einige Zentimeter pro Jahr.',
        'Die Halbwertszeit mit der gesamten Lebensdauer zu verwechseln: Es ist die Zeit, in der die HÄLFTE zerfällt.',
      ],
      consejo: 'Für die Entfernung zu einem Erdbeben merke dir: Sekunden zwischen P und S mal 8 km.',
    },
    atmosfera: {
      intro: 'Die Luft um uns herum, wie Wolken und Regen entstehen, was das Klima jedes Ortes bestimmt und warum es sich verändert.',
      errores: [
        'Wetter (das von heute) mit Klima (dem Durchschnitt über Jahrzehnte) zu verwechseln.',
        'Zu glauben, der Treibhauseffekt sei an sich schlecht: Das Problem ist, ihn zu verstärken.',
        'Zu denken, auf einem Berggipfel sei es wärmer, weil er näher an der Sonne liegt: Dort ist es kalt.',
      ],
      consejo: 'Schau heute in den Himmel und benenne die Wolken, die du siehst: Kumulus, Stratus, Zirrus oder Kumulonimbus.',
    },
    mapas: {
      intro: 'Die Ozeane und ihre Strömungen, wie man eine Karte und ihren Maßstab liest und wie Wasser, Wind und Eis die Landschaft formen.',
      errores: [
        'Geografische Breite (Nord-Süd) mit geografischer Länge (Ost-West) zu verwechseln.',
        'Zu glauben, ein Maßstab mit größerer Zahl zeige mehr Details: Es ist umgekehrt.',
        'Die Größe Grönlands auf einer Mercator-Karte für echt zu halten.',
      ],
      consejo: 'Such die Koordinaten deines Zuhauses auf einer digitalen Karte und prüfe, auf welchen Erdhalbkugeln du dich befindest.',
    },
  },
}
