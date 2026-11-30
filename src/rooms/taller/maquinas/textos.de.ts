import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Hebel',
      resumen: 'Eine starre Stange, die sich um einen Stützpunkt (den Drehpunkt) dreht. Sie tauscht Kraft gegen Weg: Du drückst weniger, aber weiter.',
      puntos: [
        'Entscheidend sind die Arme: der Abstand vom Drehpunkt zu deiner Hand und vom Drehpunkt zur Last.',
        'Kraft × Kraftarm = Last × Lastarm. Ist dein Arm doppelt so lang, brauchst du die halbe Kraft.',
        'Klasse 1: Drehpunkt in der Mitte (Wippe). Klasse 2: Last in der Mitte (Schubkarre). Klasse 3: Kraft in der Mitte (Pinzette): weniger Kraft, aber mehr Tempo.',
        'Nichts ist umsonst: Was du an Kraft sparst, zahlst du mit Weg.',
      ],
      ejemplos: 'Wippe, Schere, Schubkarre, Nussknacker, Flaschenöffner, Pinzette, dein Unterarm.',
    },
    plano: {
      nombre: 'Schiefe Ebene',
      resumen: 'Eine Rampe: Etwas eine Steigung hinaufzuschieben braucht weniger Kraft, als es senkrecht zu heben, dafür ist der Weg länger.',
      puntos: [
        'Ohne Reibung ist die Kraft das Gewicht mal dem Sinus des Winkels: je flacher, desto weniger Kraft.',
        'Die Rampe ist länger als die Höhe: Der mechanische Vorteil ist Länge ÷ Höhe.',
        'Die Arbeit (Kraft × Weg) ist mit und ohne Rampe gleich: Du verteilst sie nur auf mehr Meter.',
      ],
      ejemplos: 'Rollstuhlrampen, Serpentinen in den Bergen, die Rampe eines Umzugswagens.',
    },
    poleas: {
      nombre: 'Flaschenzug',
      resumen: 'Räder mit einem Seil. Eine feste Rolle ändert nur die Richtung der Kraft; lose Rollen verteilen sie auf mehrere Seilstränge.',
      puntos: [
        'Zähle die Seilstränge, die die Last tragen: Die Kraft teilt sich auf sie auf.',
        'Mit 4 Strängen hebst du 80 kg mit der Kraft von 20 kg.',
        'Der Preis: Um die Last 1 m zu heben, ziehst du so viele Meter Seil, wie es Stränge gibt.',
      ],
      ejemplos: 'Baukräne, Aufzüge, der Mast eines Segelboots, Wäscheleinen und Brunnen.',
    },
    ruedaEje: {
      nombre: 'Rad und Achse',
      resumen: 'Ein großes Rad, fest mit einer dünnen Achse verbunden, die sich gemeinsam drehen. Wenig Kraft am Rad ergibt viel Kraft an der Achse.',
      puntos: [
        'Es ist ein Hebel, der sich dreht: Der Radradius ist der Kraftarm, der Achsradius der Lastarm.',
        'Mechanischer Vorteil = Radradius ÷ Achsradius.',
        'Umgekehrt (die Achse treibt das Rad) gewinnt man Tempo: So funktionieren Autoräder.',
      ],
      ejemplos: 'Lenkrad, Türknauf, Schraubendreher, Brunnenwinde, Mühle.',
    },
    tornillo: {
      nombre: 'Schraube',
      resumen: 'Eine schiefe Ebene, um einen Zylinder gewickelt. Jede Umdrehung schiebt sie ein kleines Stück vor: die Gewindesteigung.',
      puntos: [
        'Bei einer Umdrehung legt deine Hand einen ganzen Kreis zurück (2π × Hebelarm), die Schraube nur eine Steigung.',
        'Mechanischer Vorteil = 2π × Hebelarm ÷ Steigung: Mit 20 cm Hebelarm und 2 mm Steigung wird die Kraft über 600-fach.',
        'Die echte Reibung frisst einen guten Teil davon, und deshalb löst sich eine Schraube nicht von selbst.',
      ],
      ejemplos: 'Pressen und Schraubstöcke, Wagenheber, Schraubdeckel, Korkenzieher, Holzschrauben.',
    },
    cuna: {
      nombre: 'Keil',
      resumen: 'Zwei schiefe Ebenen Rücken an Rücken. Er macht aus einem Schlag nach unten Kräfte zur Seite, die spalten oder schneiden.',
      puntos: [
        'Je spitzer (kleinerer Winkel), desto mehr Seitenkraft beim selben Schlag.',
        'Dafür muss er tiefer eindringen, um gleich weit zu öffnen.',
        'Mechanischer Vorteil ≈ Länge ÷ Dicke des Keils.',
      ],
      ejemplos: 'Axt, Messer, Meißel, Nagel, Türkeil, der Bug eines Schiffs.',
    },
    engranajes: {
      nombre: 'Zahnräder',
      resumen: 'Gezahnte Räder, die sich Zahn um Zahn schieben. Sie übertragen die Drehung und ändern Tempo, Kraft und Drehrichtung.',
      puntos: [
        'Zwei Zahnräder im Eingriff drehen gegensinnig.',
        'Übersetzung = Zähne des getriebenen ÷ Zähne des treibenden Rads: Von 12 auf 36 Zähne dreht es 3-mal langsamer mit 3-mal mehr Kraft (Drehmoment).',
        'In zwei Stufen multiplizieren sich die Übersetzungen: 3 × 3 = 9-mal langsamer.',
        'Zahnräder auf derselben Achse drehen zusammen: So werden Stufen verkettet.',
      ],
      ejemplos: 'Uhren, Rührgeräte, Getriebe, Bohrmaschinen, Windmühlen.',
    },
    banda: {
      nombre: 'Riemenantrieb',
      resumen: 'Zwei Rollen, verbunden durch einen Riemen. Er überträgt die Drehung auf eine entfernte Achse, in dieselbe Richtung.',
      puntos: [
        'Der Riemen läuft auf beiden Rollen gleich schnell, also dreht sich die kleine öfter.',
        'Übersetzung = Radius der getriebenen ÷ Radius der treibenden Rolle.',
        'Blockiert die Last, rutscht der Riemen durch, statt etwas zu zerbrechen.',
      ],
      ejemplos: 'Waschmaschinen, Automotoren (Lichtmaschinenriemen), Industrieventilatoren, Drehbänke.',
    },
    piston: {
      nombre: 'Pleuel und Kolben',
      resumen: 'Das Pleuel verbindet eine sich drehende Kurbelwelle mit einem Kolben, der auf und ab geht. Es macht aus Drehung ein Hin und Her, oder umgekehrt.',
      puntos: [
        'Pro Umdrehung legt der Kolben den doppelten Kurbelradius zurück: den Hub.',
        'Im Motor drückt die Verbrennung den Kolben, und das Pleuel dreht die Kurbelwelle.',
        'Ein schweres Schwungrad speichert Schwung, um über die Totpunkte (oben und unten) zu kommen.',
      ],
      ejemplos: 'Auto- und Motorradmotoren, Kompressoren, Nähmaschinen, die Dampflokomotive.',
    },
    leva: {
      nombre: 'Nocken',
      resumen: 'Ein geformtes Teil (hier eine exzentrische Scheibe), das beim Drehen einen Stößel auf und ab drückt.',
      puntos: [
        'Die Form des Nockens bestimmt die Bewegung: wann er hebt, wie weit und wie lange er oben bleibt.',
        'Bei einer exzentrischen Scheibe hebt und senkt sich der Stößel um die doppelte Exzentrizität.',
        'Im Motor öffnen und schließen Nocken die Ventile genau im richtigen Moment.',
      ],
      ejemplos: 'Nockenwelle eines Motors, mechanisches Spielzeug (Automaten), Spieluhren, Nähmaschinen.',
    },
    bicicleta: {
      nombre: 'Fahrrad',
      resumen: 'Deine Beine drehen die Pedale; das große Kettenblatt gibt die Drehung über die Kette an das kleine Ritzel am Hinterrad weiter.',
      puntos: [
        'Kettenblatt mit 44 und Ritzel mit 16 Zähnen: Jede Kurbelumdrehung ergibt 44 ÷ 16 = 2,75 Radumdrehungen.',
        'Mit 60 Kurbelumdrehungen pro Minute und 68-cm-Rädern fährst du etwa 21 km/h.',
        'Die Schaltung legt größere Ritzel zum Bergauffahren (mehr Kraft) oder kleinere für Tempo auf.',
        'Der Rahmen aus Dreiecken ist steif und leicht.',
      ],
      ejemplos: 'Probiere es im Baukasten: Ändere die Zähne des Ritzels und sieh, wie sich Drehzahl und Tempo ändern.',
    },
    moto: {
      nombre: 'Motorrad',
      resumen: 'Ein Kolbenmotor dreht die Kurbelwelle; eine Kette bringt diese Drehung zum Hinterrad.',
      puntos: [
        'Der Kolben geht auf und ab; das Pleuel macht daraus die Drehung der Kurbelwelle.',
        'Der Motor dreht sehr schnell (hier 1500 U/min) mit wenig Kraft: Die Kette von 15 auf 45 Zähne untersetzt 3-fach.',
        'Ein echtes Motorrad hat zwischen Motor und Kette außerdem Getriebe und Kupplung.',
        'Die Animation läuft in Zeitlupe: In Echtzeit sähe man den Kolben nicht.',
      ],
      ejemplos: 'Motorräder, Roller, Quads und Rasenmäher nutzen dieselbe Idee.',
    },
  },
  retos: {
    girar: {
      titulo: "Erste Drehung",
      objetivo: "Bring das große Zahnrad zum Drehen.",
      pista: "Wähle „Motor“ und tippe auf das Zahnrad: Er sitzt dann auf derselben Achse und dreht es.",
      aprendiste: "Alles auf derselben Achse dreht sich zusammen, gleich schnell. Deshalb muss der Motor das Zahnrad nicht von außen berühren.",
    },
    loco: {
      titulo: "Das Zwischenrad",
      objetivo: "Lass das rechte Zahnrad in DERSELBEN Richtung wie der Motor drehen, nur mit Zahnrädern.",
      pista: "Zwei Zahnräder, die ineinandergreifen, drehen gegenläufig. Und wenn du noch eins dazwischensetzt? Eins mit 24 Zähnen passt genau.",
      aprendiste: "Jedes Zahnrad kehrt die Drehrichtung um: Mit einem dazwischen (dem „Zwischenrad“) dreht das letzte wie das erste, und seine Größe ändert die Endgeschwindigkeit nicht.",
    },
    lento: {
      titulo: "Langsamer",
      objetivo: "Der Motor macht 60 Umdrehungen pro Minute. Bring ein Teil auf 20, ohne den Motor zu ändern.",
      pista: "Die Geschwindigkeit teilt sich durch das Zähneverhältnis: von 12 auf 36 Zähne ist 3-mal langsamer.",
      aprendiste: "Übersetzung = Zähne des getriebenen ÷ Zähne des treibenden Rads. Ein großes Zahnrad, das von einem kleinen angetrieben wird, dreht langsamer.",
    },
    fuerza: {
      titulo: "Kraft ×5",
      objetivo: "Schaff ein Teil mit mindestens 5-facher Kraft des Motors.",
      pista: "Was du an Geschwindigkeit verlierst, gewinnst du an Kraft: Such ein Verhältnis von 5 (10 Zähne gegen 50).",
      aprendiste: "Geschwindigkeit und Kraft tauschen sich: 5-mal langsamer ist 5-mal stärker. So hebt ein kleiner Motor viel Gewicht.",
    },
    rapido: {
      titulo: "Volle Fahrt",
      objetivo: "Nur mit der Kurbel bei 30 Umdrehungen pro Minute: Lass etwas mit 240 oder mehr drehen.",
      pista: "Jetzt umgekehrt: Das große Zahnrad treibt ein kleines. 48 durch 6 ist 8-mal schneller.",
      aprendiste: "Ein großes Zahnrad, das ein kleines treibt, vervielfacht die Geschwindigkeit und teilt die Kraft: So funktionieren ein Handrührgerät und das Kettenblatt eines Fahrrads.",
    },
    banda: {
      titulo: "Antrieb auf Abstand",
      objetivo: "Bring die Drehung des Motors zur großen Rolle, 60 cm entfernt, und lass sie mit 30 pro Minute drehen.",
      pista: "Tippe auf die kleine Rolle, „Verbinden mit: Riemen“, dann auf die große.",
      aprendiste: "Ein Riemen bringt die Drehung weit weg, ohne sie umzukehren. Die Radien bestimmen das Verhältnis: von 5 auf 15 cm ist 3-mal langsamer.",
    },
    reloj: {
      titulo: "Wie eine Uhr",
      objetivo: "Mit dem Motor bei 60 Umdrehungen pro Minute: Bring ein Teil auf 5, also zwölfmal langsamer.",
      pista: "Ein einzelnes Paar schafft das nicht (höchstens 60 ÷ 6 = 10). Setz ein kleines Zahnrad auf die Achse eines großen und bau eine zweite Stufe: 3 × 4 = 12.",
      aprendiste: "Stufen multiplizieren sich. Die Zeiger einer Uhr drehen dank Zahnradzügen auf gemeinsamen Achsen 12-mal langsamer als der andere.",
    },
    montana: {
      titulo: "Mountainbike",
      objetivo: "Mach das Rad bergtauglich: Das Rad soll EINE Umdrehung (oder weniger) pro Pedaltritt machen.",
      pista: "Tippe auf das Kettenrad am Hinterrad und gib ihm Zähne, bis es dem Kettenblatt gleicht, oder nimm dem Kettenblatt Zähne weg.",
      aprendiste: "Mit einem großen Ritzel hinten tritt man leicht, kommt aber wenig voran: Deshalb nutzen Berggänge die größten Ritzel.",
    },
    carreras: {
      titulo: "Rennrad",
      objetivo: "Erreiche 35 km/h, ohne schneller als 60 Umdrehungen pro Minute zu treten.",
      pista: "Mehr Zähne vorn oder weniger hinten. Auch die Radgröße zählt.",
      aprendiste: "Geschwindigkeit = Pedalumdrehungen × Übersetzung × Radgröße. Rennräder haben große Kettenblätter und kleine Ritzel.",
    },
    helice: {
      titulo: "Propeller per Hand",
      objetivo: "Mit der Kurbel bei 30 Umdrehungen pro Minute: Lass den Propeller mit 600 oder mehr drehen.",
      pista: "Du brauchst ×20, mehr als ein Paar schafft. Zwei Stufen ×5 (40 auf 8 Zähne) ergeben ×25; dann setz den Propeller auf die letzte Achse.",
      aprendiste: "Stufenweise Übersetzung macht aus einer langsamen, kräftigen Drehung eine schnelle, schwache, wie bei den Messern eines Mixers oder einem Kurbelgenerator.",
    },
  },
  piezas: {
    motor: ['Motor', 'Liefert die Drehung: Du wählst Umdrehungen pro Minute und Richtung.'],
    manivela: ['Kurbel oder Pedal', 'Ein Arm, den man mit Hand oder Fuß dreht. Er setzt den Antrieb ebenfalls in Gang.'],
    engranaje: ['Zahnrad', 'Gezahntes Rad. Es greift in ein anderes seiner Ebene, wenn sich die Ränder berühren, und dreht gegensinnig.'],
    catarina: ['Kettenrad', 'Gezahntes Rad für eine Kette, wie Kettenblatt und Ritzel am Fahrrad.'],
    polea: ['Riemenscheibe', 'Rad mit Rille für einen Riemen.'],
    rueda: ['Rad', 'Rad mit Reifen. Es kann einen Riemen tragen oder mit einem anderen Rad auf dem Boden stehen.'],
    piston: ['Pleuel und Kolben', 'Macht aus der Drehung seiner Achse ein Auf und Ab.'],
    leva: ['Nocken', 'Exzentrische Scheibe, die einen Stößel auf und ab drückt.'],
    helice: ['Propeller', 'Flügel, die beim Drehen Luft schieben.'],
    barra: ['Stange', 'Festes Teil für Rahmen oder Gerüst. Es dreht sich nicht.'],
  },
  enlaces: {
    cadena: ['Kette', 'Verbindet zwei Kettenräder: Sie drehen gleichsinnig, die Übersetzung ist die ihrer Zähne.'],
    banda: ['Riemen', 'Verbindet zwei Rollen oder Räder: Sie drehen gleichsinnig, die Übersetzung ist die ihrer Radien.'],
    suelo: ['Boden', 'Zwei Räder auf demselben Boden fahren gemeinsam, wie beim Fahrrad.'],
  },
}
