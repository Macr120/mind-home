import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Pendel",
      "resumen": "Ein Gewicht an einem Faden, das hin und her schwingt. Sein Takt hängt von der Fadenlänge und der Schwerkraft ab, kaum vom Gewicht oder davon, wie weit du es auslenkst.",
      "puntos": [
        "Beim Loslassen zieht die Schwerkraft es nach unten und tauscht Höhe gegen Geschwindigkeit: unten ist es am schnellsten.",
        "Die Periode (hin und zurück) ist 2π·√(Länge ÷ Schwerkraft): Ein viermal so langer Faden braucht doppelt so lange.",
        "Bei kleinen Winkeln ändert sich die Periode kaum: Darum maß man mit Pendeln die Zeit."
      ],
      "prueba": [
        "Bring es auf den Mond: Wie viel langsamer schwingt es?",
        "Finde die Länge, die auf der Erde eine Periode von 2 Sekunden ergibt."
      ],
      "vida": "Pendeluhren, Schaukeln, das Metronom, ein Kran mit seiner Last."
    },
    "tiro": {
      "nombre": "Schräger Wurf",
      "resumen": "Ein schräg geworfener Ball zeichnet eine Parabel: Er bewegt sich gleichmäßig vorwärts, während die Schwerkraft ihn beim Steigen bremst und beim Fallen beschleunigt.",
      "puntos": [
        "Die Geschwindigkeit teilt sich in zwei: Die waagrechte bleibt gleich, auf die senkrechte wirkt die Schwerkraft.",
        "Er steigt, bis seine senkrechte Geschwindigkeit null ist, und fällt dann so schnell, wie er gestiegen ist.",
        "Ohne Luft ist die Weite bei 45° am größten; Winkel, die zusammen 90° ergeben (30° und 60°), landen am selben Ort."
      ],
      "prueba": [
        "Vergleiche 30° mit 60°: gleiche Weite, andere Höhe.",
        "Wirf ihn auf dem Jupiter und auf dem Mond mit gleicher Kraft."
      ],
      "vida": "Ein Freistoß, der Strahl aus einem Gartenschlauch, ein Weitsprung, Feuerwerk."
    },
    "resorte": {
      "nombre": "Feder und Masse",
      "resumen": "Ein Gewicht an einer Feder wippt auf und ab. Das Hookesche Gesetz sagt: Je mehr du die Feder dehnst, desto stärker zieht sie zurück.",
      "puntos": [
        "Kraft = k × Dehnung: k misst, wie hart die Feder ist.",
        "Mit dem Gewicht bleibt sie um mg ÷ k gedehnt; ziehst du weiter und lässt los, schwingt sie um diesen Punkt.",
        "Die Periode ist 2π·√(Masse ÷ k): Sie hängt weder davon ab, wie weit du ziehst, noch von der Schwerkraft."
      ],
      "prueba": [
        "Vervierfache die Masse: Verdoppelt sich die Periode?",
        "Finde eine Feder, die genau 1 Sekunde braucht."
      ],
      "vida": "Die Federung eines Autos, eine Matratze, eine Federwaage, das Trampolin."
    },
    "atomo": {
      "nombre": "Das Atom",
      "resumen": "Ein Kern aus Protonen und Neutronen, umgeben von Elektronen in Schalen. Von Wasserstoff bis Calcium sagt die Zahl der Protonen, welches Element es ist.",
      "puntos": [
        "Die Ordnungszahl (Z) ist die Zahl der Protonen; ein neutrales Atom hat gleich viele Elektronen.",
        "Die Elektronen füllen Schalen: 2 in der ersten und 8 in den nächsten (bei diesen ersten Elementen).",
        "Die Elektronen der äußersten Schale bestimmen, wie es reagiert: Mit voller Schale (Edelgase) reagiert es kaum."
      ],
      "prueba": [
        "Geh von Neon zu Natrium: Was passiert mit der äußersten Schale?",
        "Finde die Elemente mit nur einem Elektron in der äußersten Schale."
      ],
      "vida": "Der Kohlenstoff des Lebens, der Sauerstoff, den du atmest, Natrium und Chlor im Salz, das Calcium in deinen Knochen."
    },
    "moleculas": {
      "nombre": "Moleküle in 3D",
      "resumen": "Durch Bindungen verbundene Atome bilden Moleküle mit einer genauen Form. Diese Form erklärt viele ihrer Eigenschaften.",
      "puntos": [
        "Jede Bindung ist ein geteiltes Elektronenpaar; eine Doppelbindung teilt zwei Paare.",
        "Elektronenpaare stoßen sich ab und rücken so weit wie möglich auseinander: Daher kommen die Winkel.",
        "Wasser ist gewinkelt, weil der Sauerstoff zwei freie Paare hat, die die Wasserstoffe wegdrücken."
      ],
      "prueba": [
        "Vergleiche Wasser mit CO₂: Beide haben drei Atome – warum ist eines gerade?",
        "Dreh das Methan und finde seine Form einer vierseitigen Pyramide."
      ],
      "vida": "Wasser, das Gas in Limonade (CO₂), Erdgas (Methan), Reiniger mit Ammoniak, das Ethylen, das Obst reifen lässt."
    },
    "gases": {
      "nombre": "Gas in einer Kiste",
      "resumen": "Ein Gas sind Teilchen, die ständig zusammenstoßen. Der Druck ist die Kraft dieser Stöße gegen die Wände.",
      "puntos": [
        "Mehr Wärme = schnellere Teilchen = stärkere Stöße und mehr Druck.",
        "Weniger Platz = mehr Stöße pro Sekunde gegen jede Wand: Der Druck steigt.",
        "Das ideale Gasgesetz fasst es zusammen: P·V = n·R·T."
      ],
      "prueba": [
        "Verdopple die Temperatur: Verdoppelt sich auch der Druck?",
        "Halbiere das Volumen und sieh, was mit dem Druck passiert."
      ],
      "vida": "Ein aufgepumpter Reifen, ein Schnellkochtopf, ein Ballon in der Sonne, eine Spraydose, die beim Sprühen kalt wird."
    },
    "celula": {
      "nombre": "Die Zelle",
      "resumen": "Die Einheit des Lebens, von innen. Tippe auf jeden Teil, um zu sehen, was er tut; wechsle zwischen Tier- und Pflanzenzelle, um zu vergleichen.",
      "puntos": [
        "Der Zellkern bewahrt die DNA: die Anleitung, um alles herzustellen, was die Zelle braucht.",
        "Ribosomen, Retikulum und Golgi-Apparat sind eine Fabrik: Sie bauen Proteine, falten, verpacken und verschicken sie.",
        "Mitochondrien gewinnen Energie aus der Nahrung; Pflanzen haben außerdem Chloroplasten, um Sonnenlicht einzufangen."
      ],
      "prueba": [
        "Finde die drei Dinge, die nur die Pflanzenzelle hat.",
        "Folge dem Weg eines Proteins: vom Kern bis zur Membran."
      ],
      "vida": "Dein Körper hat etwa 30 Billionen Zellen; ein Spinatblatt Millionen Chloroplasten."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "Die Doppelhelix, die die Erbinformation speichert: zwei verdrehte Stränge, verbunden durch Basenpaare.",
      "puntos": [
        "Es gibt vier Basen: A, T, G und C. A paart sich immer mit T und G mit C.",
        "A–T hält mit 2 Wasserstoffbrücken, G–C mit 3: Mehr G und C machen die DNA hitzebeständiger.",
        "Jeder Strang ist die Vorlage für den anderen: So wird die DNA kopiert, wenn sich eine Zelle teilt."
      ],
      "prueba": [
        "Stell G und C auf 100 % und zähle die Wasserstoffbrücken.",
        "Lies den Strang und schreib den Gegenstrang selbst, bevor du nachsiehst."
      ],
      "vida": "Vaterschaftstests, mRNA-Impfstoffe, Forensik, Brot und Bier (Hefen)."
    },
    "poblacion": {
      "nombre": "Räuber und Beute",
      "resumen": "Kaninchen und Füchse auf einer Wiese. Ihre Zahlen steigen und fallen in Zyklen: Gibt es viele Kaninchen, gedeihen die Füchse, und dann wird ihr Futter knapp.",
      "puntos": [
        "Kaninchen vermehren sich von selbst; Füchse wachsen nur, wenn sie Kaninchen jagen.",
        "Viele Kaninchen → mehr Füchse → weniger Kaninchen → die Füchse hungern und werden weniger → die Kaninchen erholen sich.",
        "Der Zyklus der Füchse läuft dem der Kaninchen etwas hinterher (Lotka-Volterra-Modell)."
      ],
      "prueba": [
        "Starte genau im Gleichgewicht: Gibt es Zyklen?",
        "Erhöhe die Geburtenrate: Wer profitiert mehr, Kaninchen oder Füchse?"
      ],
      "vida": "Luchse und Hasen in Kanada, Schädlinge und ihre Feinde auf dem Feld, die Fische eines Sees."
    },
    "superficies": {
      "nombre": "Funktionen in 3D",
      "resumen": "Eine Funktion mit zwei Variablen, z = f(x, y), ist eine Landschaft: Jeder Punkt am Boden bekommt eine Höhe.",
      "puntos": [
        "Das Paraboloid ist eine Schüssel mit einem Minimum; der Sattel steigt in eine Richtung und fällt in die andere.",
        "„a“ zu ändern streckt die Landschaft nach oben; „b“ zu ändern staucht oder lockert sie seitlich.",
        "Die Farben zeigen die Höhe: So liest man Relief- und Temperaturkarten."
      ],
      "prueba": [
        "Finde die Funktion mit einem Punkt, der in einer Richtung Minimum und in der anderen Maximum ist.",
        "Erhöhe „b“ bei der Welle und zähle die Gipfel."
      ],
      "vida": "Topografische Karten, Satellitenschüsseln, das Dach mancher Stadien (hyperbolisches Paraboloid), die Glockenkurve."
    },
    "solidos": {
      "nombre": "Körper und Volumen",
      "resumen": "Würfel, Zylinder, Kegel, Kugel und Pyramide: wie viel hineinpasst (Volumen) und wie viel Haut sie haben (Oberfläche).",
      "puntos": [
        "Das Volumen eines Prismas oder Zylinders ist Grundfläche mal Höhe.",
        "Ein Kegel oder eine Pyramide passt genau dreimal in den Zylinder oder das Prisma mit gleicher Grundfläche und Höhe.",
        "Verdoppelt man die Maße, wird die Oberfläche ×4 und das Volumen ×8."
      ],
      "prueba": [
        "Vergleiche bei gleichem Radius und gleicher Höhe Zylinder und Kegel.",
        "Verdopple die Seite des Würfels und sieh, wie stark das Volumen wächst."
      ],
      "vida": "Eine Getränkedose, eine Eistüte, ein Ball, die Pyramiden, wie viele Liter ein Wassertank fasst."
    },
    "trigonometria": {
      "nombre": "Einheitskreis",
      "resumen": "Ein Punkt, der auf einem Kreis mit Radius 1 umläuft: Seine Höhe ist der Sinus, seine Breite der Kosinus. Beim Drehen zeichnet er eine Welle.",
      "puntos": [
        "Der Winkel wird von rechts gegen den Uhrzeigersinn gemessen; 360° = 2π im Bogenmaß.",
        "Sinus = Höhe des Punktes, Kosinus = Abstand zur Seite; immer gilt sin² + cos² = 1.",
        "Wickelst du die Höhe beim Drehen ab, entsteht die Sinuswelle: die Form von Schall und Licht."
      ],
      "prueba": [
        "Finde die Winkel, bei denen der Sinus 0,5 ist.",
        "In welchen Quadranten ist der Kosinus negativ?"
      ],
      "vida": "Schallwellen, Wechselstrom, die Gezeiten, die Position einer Riesenradgondel."
    }
  },
  "opciones": {
    "tierra": "Erde",
    "luna": "Mond",
    "marte": "Mars",
    "jupiter": "Jupiter",
    "animal": "Tierisch",
    "vegetal": "Pflanzlich",
    "paraboloide": "Paraboloid",
    "silla": "Sattel",
    "onda": "Welle",
    "campana": "Glocke",
    "cubo": "Würfel",
    "cilindro": "Zylinder",
    "cono": "Kegel",
    "esfera": "Kugel",
    "piramide": "Pyramide",
    "lineal": "Linear",
    "angular": "Gewinkelt",
    "tetraedrica": "Tetraedrisch",
    "piramidal": "Trigonale Pyramide",
    "plana": "Eben"
  },
  "elementos": [
    "Wasserstoff",
    "Helium",
    "Lithium",
    "Beryllium",
    "Bor",
    "Kohlenstoff",
    "Stickstoff",
    "Sauerstoff",
    "Fluor",
    "Neon",
    "Natrium",
    "Magnesium",
    "Aluminium",
    "Silicium",
    "Phosphor",
    "Schwefel",
    "Chlor",
    "Argon",
    "Kalium",
    "Calcium"
  ],
  "moleculas": {
    "agua": "Wasser",
    "co2": "Kohlendioxid",
    "metano": "Methan",
    "amoniaco": "Ammoniak",
    "oxigeno": "Sauerstoff",
    "etileno": "Ethylen"
  },
  "organelos": {
    "membrana": [
      "Zellmembran",
      "Die Haut der Zelle: Sie entscheidet, was hinein- und was hinausgeht."
    ],
    "pared": [
      "Zellwand",
      "Eine feste Hülle aus Cellulose außerhalb der Membran: Sie gibt der Pflanze Form und Halt."
    ],
    "citoplasma": [
      "Zytoplasma",
      "Die gallertartige Flüssigkeit, in der die Organellen schwimmen und viele Reaktionen ablaufen."
    ],
    "nucleo": [
      "Zellkern",
      "Bewahrt die DNA und steuert die Zelle: Von hier kommen die Befehle zum Bau der Proteine."
    ],
    "mitocondria": [
      "Mitochondrium",
      "Das Kraftwerk: Es verbrennt Zucker mit Sauerstoff und erzeugt ATP, die „Batterie“ der Zelle."
    ],
    "ribosomas": [
      "Ribosomen",
      "Sie lesen die Anleitung der DNA (in RNA kopiert) und bauen die Proteine."
    ],
    "reticulo": [
      "Endoplasmatisches Retikulum",
      "Ein Netz aus Gängen, in dem Proteine gefaltet und Fette hergestellt werden."
    ],
    "golgi": [
      "Golgi-Apparat",
      "Die Post: Er verpackt Proteine in Bläschen und schickt sie an ihr Ziel."
    ],
    "lisosoma": [
      "Lysosom",
      "Das Recycling: Säckchen mit Enzymen, die Altes oder von außen Kommendes verdauen."
    ],
    "vacuola": [
      "Vakuole",
      "Ein großer Wassertank: Er hält die Pflanze straff. Leert er sich, welkt die Pflanze."
    ],
    "cloroplasto": [
      "Chloroplast",
      "Fängt mit Chlorophyll Sonnenlicht ein und macht aus Wasser und CO₂ Zucker: die Fotosynthese."
    ]
  }
}
