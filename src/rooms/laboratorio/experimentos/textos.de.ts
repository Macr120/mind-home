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
    },
    "sistemaSolar": {
      "nombre": "Sonnensystem",
      "resumen": "Die acht Planeten kreisen mit ihren echten Umlaufzeiten um die Sonne. Wähle einen, um zu sehen, wie weit er entfernt ist, wie lange sein Jahr dauert und wie viel du dort wiegen würdest.",
      "puntos": [
        "Die Schwerkraft der Sonne hält sie in der Umlaufbahn: Ohne sie würden sie geradeaus davonfliegen.",
        "Je weiter draußen, desto langsamer: Merkur braucht 88 Tage für eine Runde, Neptun 165 Jahre.",
        "Drittes Keplersches Gesetz: Jahr hoch zwei geteilt durch Abstand hoch drei ist für alle gleich (in Jahren und AE fast 1)."
      ],
      "prueba": [
        "Erhöhe die Tage pro Sekunde und zähle, wie viele Runden Merkur dreht, während die Erde eine schafft.",
        "Vergleiche die Schwerkraft des Jupiters mit der der Erde: Wie viel würdest du dort wiegen?"
      ],
      "vida": "Der Kalender (ein Jahr = eine Runde um die Sonne), die Planeten in der Abenddämmerung, die NASA-Missionen zum Mars."
    },
    "estaciones": {
      "nombre": "Die Jahreszeiten",
      "resumen": "Die Erde kreist mit geneigter Achse um die Sonne. Diese Neigung, nicht der Abstand zur Sonne, macht Sommer und Winter.",
      "puntos": [
        "Die Achse zeigt immer zur selben Stelle am Himmel: Mitte des Jahres ist der Norden der Sonne zugewandt, am Jahresende der Süden.",
        "Steht die Sonne höher, treffen ihre Strahlen steiler auf und der Tag dauert länger: Es ist Sommer.",
        "Deshalb ist im Süden Winter, wenn im Norden Sommer ist, und am Äquator ändert sich fast nichts."
      ],
      "prueba": [
        "Stell die Neigung auf 0°: Gibt es dann noch Jahreszeiten?",
        "Such deinen Breitengrad und vergleiche die Stunden Tageslicht am 21. Juni (Tag 172) und am 21. Dezember (Tag 355)."
      ],
      "vida": "Lange Sommertage, die Mitternachtssonne in Norwegen, Weihnachten im Hochsommer in Argentinien."
    },
    "fasesLuna": {
      "nombre": "Mondphasen",
      "resumen": "Eine Hälfte des Mondes wird immer von der Sonne beleuchtet; je nachdem, wo er auf seiner Bahn steht, sehen wir von der Erde mehr oder weniger davon.",
      "puntos": [
        "Der Mond leuchtet nicht selbst: Er wirft das Sonnenlicht zurück.",
        "Bei Neumond steht er zwischen Erde und Sonne (wir sehen seine dunkle Seite); bei Vollmond auf der anderen Seite.",
        "Ein ganzer Zyklus dauert etwa 29,5 Tage: Daher kommt die Idee des „Monats“."
      ],
      "prueba": [
        "Finde den Tag, an dem die rechte Hälfte beleuchtet ist (erstes Viertel).",
        "Finde heraus, wie viele Tage zwischen zwei Vollmonden liegen."
      ],
      "vida": "Die Gezeiten, Mondkalender (Ramadan, chinesisches Neujahr), Ostern, Finsternisse."
    },
    "placas": {
      "nombre": "Plattentektonik",
      "resumen": "Die Erdkruste ist in Platten zerbrochen, die auf dem Mantel schwimmen und sich ein paar Zentimeter pro Jahr bewegen. Wo sie sich treffen, entstehen Gebirge, Vulkane und Erdbeben.",
      "puntos": [
        "Divergent: Die Platten rücken auseinander und Magma steigt auf und bildet neuen Boden.",
        "Konvergent: Sie stoßen zusammen; die dichtere taucht unter die andere ab, und Gebirge und Vulkane steigen auf.",
        "Transform: Sie gleiten aneinander vorbei; Spannung staut sich und entlädt sich plötzlich in einem Erdbeben."
      ],
      "prueba": [
        "Wie viele Millionen Jahre dauert es, bis sich bei 5 cm pro Jahr ein 3.000 km breiter Ozean öffnet?",
        "Vergleiche die Geschwindigkeit der Platten mit der deiner Nägel."
      ],
      "vida": "Erdbeben in Mexiko und Japan, der Himalaya, die Vulkane des Pazifischen Feuerrings, das zweigeteilte Island."
    },
    "refraccion": {
      "nombre": "Lichtbrechung",
      "resumen": "Ein Lichtstrahl geht von Luft in ein durchsichtiges Material über und ändert die Richtung. Wähle Wasser, Glas oder Diamant und den Einfallswinkel.",
      "puntos": [
        "Licht ist in Wasser oder Glas langsamer; wenn es schräg abbremst, knickt der Strahl zur Senkrechten (dem Lot) hin.",
        "Snelliussches Gesetz: n₁·sin(Einfall) = n₂·sin(innen). Je größer n, desto stärker die Brechung.",
        "Beim Austritt ist es umgekehrt; jenseits des Grenzwinkels kommt das Licht nicht mehr heraus und wird ganz zurückgeworfen: Totalreflexion."
      ],
      "prueba": [
        "Lass den Strahl mit 0° eintreten: knickt er ab?",
        "Vergleiche den Grenzwinkel von Wasser und Diamant: Warum funkelt ein Diamant so stark?"
      ],
      "vida": "Der Löffel, der im Glas geknickt aussieht, Brillen, die Glasfaser des Internets, der Regenbogen."
    },
    "circuito": {
      "nombre": "Stromkreis",
      "resumen": "Eine Batterie und zwei gleiche Glühbirnen, hintereinander (in Reihe) oder jede auf eigenem Weg (parallel) geschaltet. Sieh dir den Strom an und wie hell sie leuchten.",
      "puntos": [
        "Die Batterie schiebt die Elektronen an; der Widerstand jeder Glühbirne bremst sie. Ohmsches Gesetz: Strom = Spannung ÷ Widerstand.",
        "In Reihe fließt der Strom durch beide Birnen: Die Widerstände addieren sich und die Birnen leuchten schwächer.",
        "Parallel bekommt jede Birne die volle Spannung: Sie leuchten heller, aber die Batterie liefert doppelt so viel Strom und ist schneller leer."
      ],
      "prueba": [
        "Schalte von Reihe auf parallel: Wie viel Mal mehr Leistung hat jede Birne?",
        "Verdopple die Spannung: Was passiert mit Strom und Leistung?"
      ],
      "vida": "Häuser sind parallel verkabelt (eine Lampe auszuschalten schaltet die anderen nicht aus); alte Lichterketten waren in Reihe geschaltet."
    },
    "ph": {
      "nombre": "Säuren und Basen (pH)",
      "resumen": "Der pH-Wert sagt, wie sauer oder basisch eine Flüssigkeit ist, von 0 bis 14. Der Universalindikator ändert die Farbe, und jede Stufe ist zehnmal so stark wie die nächste.",
      "puntos": [
        "Säuren geben H₃O⁺-Ionen ans Wasser ab; Basen OH⁻-Ionen, die sie ihnen wegnehmen.",
        "7 ist neutral (reines Wasser). Darunter sauer, darüber basisch.",
        "Die Skala ist logarithmisch: pH 3 hat zehnmal mehr H₃O⁺ als pH 4 und hundertmal mehr als pH 5."
      ],
      "prueba": [
        "Wie viel Mal saurer ist Zitrone (pH 2) als Kaffee (pH 5)?",
        "Finde heraus, welche Farbe der Indikator bei Seife annimmt."
      ],
      "vida": "Magensäure, Zitronensaft, Natron gegen Sodbrennen, Chlorreiniger, der pH-Wert im Schwimmbad."
    },
    "estados": {
      "nombre": "Zustände des Wassers",
      "resumen": "Erwärme oder kühle Wasser und sieh, was seine Moleküle tun: Im Eis schwingen sie auf der Stelle, in der Flüssigkeit gleiten sie aneinander vorbei und im Dampf fliegen sie davon.",
      "puntos": [
        "Mehr Temperatur heißt mehr Bewegung: Die Moleküle zappeln stärker und rücken auseinander.",
        "Auf Meereshöhe schmilzt Eis bei 0 °C und Wasser siedet bei 100 °C.",
        "Während des Zustandswechsels steigt die Temperatur nicht: Die Wärme wird gebraucht, um die Moleküle zu lösen."
      ],
      "prueba": [
        "Finde die genaue Temperatur, bei der Eis flüssig wird.",
        "Vergleiche die Geschwindigkeit der Moleküle bei −50 °C und bei 150 °C."
      ],
      "vida": "Eiswürfel im Getränk, der Schnellkochtopf, Dampf unter der Dusche; im Hochgebirge siedet Wasser unter 100 °C, weil der Druck geringer ist."
    },
    "mendel": {
      "nombre": "Vererbung (Mendel)",
      "resumen": "Kreuze zwei Erbsenpflanzen und sieh mit dem Punnett-Quadrat, welche Blütenfarbe ihre Nachkommen haben.",
      "puntos": [
        "Jede Pflanze hat zwei Kopien des Farbgens und gibt jedem Nachkommen zufällig eine davon weiter.",
        "Die violette Kopie (A) ist dominant: Eine genügt, damit die Blüte violett ist. Nur „aa“ ergibt weiße Blüten.",
        "Deshalb können zwei violette Aa-Pflanzen weiße Nachkommen haben: im Schnitt einen von vier."
      ],
      "prueba": [
        "Kreuze Aa × Aa: Welches Verhältnis von violetten und weißen Blüten kommt heraus?",
        "Finde eine Kreuzung, bei der kein Nachkomme weiß sein kann."
      ],
      "vida": "Augenfarbe, Blutgruppen, Erbkrankheiten, Pflanzen- und Tierzucht."
    },
    "seleccion": {
      "nombre": "Natürliche Selektion",
      "resumen": "Helle und dunkle Falter leben auf Baumstämmen einer Farbe. Vögel fangen vor allem die auffälligen; Generation für Generation ändert sich, welche Farbe überwiegt.",
      "puntos": [
        "Falter, die mit dem Stamm verschmelzen, überleben öfter und haben mehr Nachwuchs mit ihrer Farbe.",
        "Niemand entscheidet den Wandel: Ein kleiner Vorteil über viele Generationen reicht.",
        "Ändert sich die Umwelt (Ruß schwärzt die Stämme oder die Luft wird sauberer), ändert sich auch die Siegerfarbe."
      ],
      "prueba": [
        "Wie viele Generationen brauchen die dunklen Falter bei rußigen Stämmen, um über 90 % zu kommen?",
        "Senke die Jagd auf 5 %: Ändert sich das Endergebnis oder nur das Tempo?"
      ],
      "vida": "Der Birkenspanner in England während der industriellen Revolution, Bakterien mit Antibiotikaresistenz, Insekten, die gegen Pestizide resistent sind."
    },
    "probabilidad": {
      "nombre": "Wahrscheinlichkeit mit Würfeln",
      "resumen": "Würfle hunderte Male und vergleiche, wie oft jede Summe fällt, mit dem, was die Theorie sagt.",
      "puntos": [
        "Mit einem Würfel fällt jede Seite einmal von sechs Mal; mit zweien ist die 7 die häufigste Summe, weil sie sich auf mehr Arten ergibt.",
        "Bei wenigen Würfen schwanken die Ergebnisse; bei vielen nähern sie sich immer mehr der Theorie (Gesetz der großen Zahlen).",
        "Mit mehr Würfeln nehmen die Balken die Form einer Glocke an."
      ],
      "prueba": [
        "Auf wie viele Arten kann man mit zwei Würfeln eine 7 werfen? Und eine 12?",
        "Geh von 20 auf 2.000 Würfe: Was passiert mit dem Abstand zwischen Balken und Markierungen?"
      ],
      "vida": "Brettspiele, Umfragen, Versicherungen, die Wettervorhersage."
    },
    "fractal": {
      "nombre": "Fraktale",
      "resumen": "Ein Baum, der durch eine einzige wiederholte Regel entsteht: Jeder Ast teilt sich in zwei kleinere. Jedes Stück sieht aus wie der ganze Baum.",
      "puntos": [
        "Ein Fraktal wiederholt sich selbst in immer kleineren Maßstäben.",
        "Jede Stufe verdoppelt die Äste: Bei 9 Stufen sind es schon 511.",
        "Ist jeder neue Ast halb so lang oder länger, wächst die Gesamtlänge mit jeder Stufe immer weiter, obwohl der Baum kaum höher wird."
      ],
      "prueba": [
        "Ändere Winkel und Länge, bis er wie ein echter Baum aussieht.",
        "Bei 50 % Länge: Wie viel fügt jede neue Stufe der Gesamtlänge hinzu?"
      ],
      "vida": "Bäume, Lungen, Flüsse von oben, Romanesco, Blitze, Küstenlinien."
    },
    "eclipses": {
      "nombre": "Finsternisse",
      "resumen": "Sonne, Erde und Mond in einer Reihe. Bei einer Sonnenfinsternis verdeckt der Mond die Sonne; bei einer Mondfinsternis wirft die Erde ihren Schatten auf den Mond.",
      "puntos": [
        "Die Mondbahn ist um etwa 5° geneigt: Meist zieht der Mond über oder unter dem Schatten vorbei.",
        "Eine Finsternis gibt es nur, wenn Neumond (Sonne) oder Vollmond (Mond) nahe an einem Knoten liegt, wo die Bahn die Erdbahnebene kreuzt.",
        "Der Mondschatten ist klein und trifft nur einen Streifen der Erde; der Erdschatten bedeckt den ganzen Mond und ist von der halben Erde aus zu sehen."
      ],
      "prueba": [
        "Schieb den Mond vom Knoten weg, bis die Sonnenfinsternis nicht mehr total ist.",
        "Warum dauert eine Mondfinsternis viel länger als eine Sonnenfinsternis?"
      ],
      "vida": "Die totale Sonnenfinsternis vom 11. August 1999 über Süddeutschland, der rote Mond bei einer Mondfinsternis. Schau nie ohne Spezialfilter in die Sonne."
    },
    "cicloAgua": {
      "nombre": "Wasserkreislauf",
      "resumen": "Die Sonne verdunstet Wasser aus dem Meer, der Dampf steigt auf, kühlt ab und bildet Wolken; es regnet am Berg und der Fluss bringt das Wasser zurück ins Meer.",
      "puntos": [
        "Warme Luft hält mehr Dampf: etwa 7 % mehr pro Grad.",
        "Beim Aufsteigen kühlt die Luft ab; erreicht sie den Taupunkt, kondensiert der Dampf zu Tröpfchen: Eine Wolke entsteht.",
        "Bei mehr Feuchtigkeit rückt der Taupunkt näher an die Temperatur und die Wolken entstehen tiefer."
      ],
      "prueba": [
        "Stell die Luftfeuchtigkeit auf 100 %: In welcher Höhe entstehen die Wolken?",
        "Vergleiche bei gleicher Feuchtigkeit das Wasser in der Luft bei 10 °C und bei 35 °C."
      ],
      "vida": "Tau auf dem Gras, das kalte Glas, das beschlägt, Morgennebel, Sommergewitter."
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
    "plana": "Eben",
    "mercurio": "Merkur",
    "venus": "Venus",
    "saturno": "Saturn",
    "urano": "Uranus",
    "neptuno": "Neptun",
    "primavera": "Frühling",
    "verano": "Sommer",
    "otono": "Herbst",
    "invierno": "Winter",
    "nueva": "Neumond",
    "creciente": "Zunehmende Sichel",
    "cuartoCreciente": "Erstes Viertel",
    "gibosaCreciente": "Zunehmender Mond",
    "llena": "Vollmond",
    "gibosaMenguante": "Abnehmender Mond",
    "cuartoMenguante": "Letztes Viertel",
    "menguante": "Abnehmende Sichel",
    "divergente": "Divergent",
    "convergente": "Konvergent",
    "transformante": "Transform",
    "formaDivergente": "Mittelozeanischer Rücken und neuer Meeresboden",
    "formaConvergente": "Gebirge, Vulkane und Tiefseegräben",
    "formaTransformante": "Verwerfungen und Erdbeben",
    "ejDivergente": "Mittelatlantischer Rücken",
    "ejConvergente": "Die Anden · der Himalaya",
    "ejTransformante": "San-Andreas-Verwerfung",
    "agua": "Wasser",
    "vidrio": "Glas",
    "diamante": "Diamant",
    "serie": "In Reihe",
    "paralelo": "Parallel",
    "acido": "Sauer",
    "neutro": "Neutral",
    "basico": "Basisch",
    "phBateria": "Batteriesäure",
    "phLimon": "Zitronensaft",
    "phVinagre": "Essig",
    "phCafe": "Kaffee",
    "phLeche": "Milch",
    "phAgua": "Reines Wasser",
    "phBicarbonato": "Natron in Wasser",
    "phJabon": "Seifenwasser",
    "phAmoniaco": "Salmiakgeist",
    "phCloro": "Chlorbleiche",
    "solido": "Fest (Eis)",
    "liquido": "Flüssig",
    "gas": "Gasförmig (Dampf)",
    "troncoClaro": "Hell",
    "troncoHollin": "Rußig",
    "solar": "Sonne",
    "lunar": "Mond",
    "total": "Totale Finsternis",
    "parcial": "Partielle Finsternis",
    "ninguno": "Keine Finsternis",
    "franja": "Ein schmaler Streifen der Erde",
    "mitadNoche": "Die ganze Hälfte der Erde, auf der Nacht ist",
    "AA": "AA",
    "Aa": "Aa",
    "aa": "aa"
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
