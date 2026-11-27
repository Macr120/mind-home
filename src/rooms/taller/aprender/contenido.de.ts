import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Strom im Haus',
    obra: 'Messen, sägen und streichen',
    mantenimiento: 'Wasser, Holz und Beton',
    energia: 'Energie und Netze im Haus',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Stromkreise und elektrische Sicherheit',
      teoria: [
        'Ein Stromkreis ist ein geschlossener Weg, auf dem Strom fließt: eine Quelle (das Netz oder eine Batterie), Leiter (Kabel), ein Verbraucher (eine Lampe, ein Motor) und ein Schalter, der den Weg öffnet oder schließt.',
        'In Reihe liegen die Geräte hintereinander, und fällt eines aus, gehen alle aus. Parallel hat jedes seinen eigenen Weg: So sind die Steckdosen im Haus verschaltet.',
        'Bevor du an einer Installation arbeitest, schalte die Sicherung im Verteiler ab und prüfe mit einem Spannungsprüfer, dass keine Spannung anliegt. Sicherung oder Leitungsschutzschalter schalten selbst ab, wenn zu viel Strom fließt; der FI-Schutzschalter schaltet ab, wenn Strom zur Erde abfließt – etwa durch einen Menschen.',
      ],
      ejemplo: {
        enunciado: 'In einer alten Weihnachtslichterkette brennt eine Lampe durch, und die ganze Kette geht aus. Warum?',
        pasos: [{ texto: 'Die Lampen sind in Reihe geschaltet: Sie teilen sich einen einzigen Weg.' }, { texto: 'Bricht eine, ist der Stromkreis für alle offen.' }],
      },
      preguntas: [
        { p: 'Was tust du zuerst, bevor du eine Steckdose tauschst?', o: ['Im Verteiler abschalten und Spannungsfreiheit prüfen', 'Wollhandschuhe anziehen', 'Nur das Licht im Raum ausschalten', 'Den Schraubendreher anfeuchten'], c: 0 },
        { p: 'Wie sind die Steckdosen eines Hauses verschaltet?', o: ['Parallel', 'In Reihe', 'Ohne Kabel', 'Ineinander'], c: 0, x: 'Deshalb kannst du eine ausstecken, ohne dass die anderen ausgehen.' },
        { p: 'Welches Gerät schützt Menschen vor einem Stromschlag?', o: ['Der FI-Schutzschalter', 'Die Lampe', 'Der Stecker', 'Das Verlängerungskabel'], c: 0, x: 'Er erkennt Strom, der zur Erde abfließt, und schaltet in Millisekunden ab.' },
        { p: 'Wozu dient der Schutzleiter?', o: ['Um Fehlerstrom zur Erde abzuleiten', 'Damit das Gerät weniger verbraucht', 'Um die Spannung zu erhöhen', 'Zur Zierde der Installation'], c: 0 },
        { p: 'Welches Material ist ein guter Leiter?', o: ['Kupfer', 'Kunststoff', 'Trockenes Holz', 'Glas'], c: 0 },
        { p: 'Wenn in einer Reihenschaltung eine Lampe durchbrennt…', o: ['Gehen alle aus', 'Leuchten die anderen heller', 'Passiert nichts', 'Geht eine andere an'], c: 0 },
        { p: 'Was macht der Schalter in einem Stromkreis?', o: ['Er öffnet oder schließt den Weg des Stroms', 'Er erhöht die Spannung', 'Er speichert Energie', 'Er kühlt die Kabel'], c: 0 },
        { p: 'Womit prüfst du vor der Arbeit, dass keine Spannung anliegt?', o: ['Mit einem Spannungsprüfer', 'Mit der Hand', 'Mit einem Hammer', 'Mit einer Wasserwaage'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Spannung, Strom und das ohmsche Gesetz',
      teoria: [
        'Die Spannung (V, in Volt) ist der Druck, der die Elektronen antreibt; der Strom (I, in Ampere) ist, wie viele pro Sekunde fließen; der Widerstand (R, in Ohm, Ω) ist, wie stark sich das Material dagegen sperrt.',
        'Das ohmsche Gesetz verbindet sie: $V = I · R$. Mit zweien kennst du die dritte: $I = V / R$ und $R = V / I$.',
        'Ein Trick ist das Dreieck: V oben, I und R unten. Halte zu, was du suchst – übrig bleibt die Rechnung.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Ein Widerstand von 10 Ω hängt an einer 9-V-Batterie. Wie viel Strom fließt?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'In welcher Einheit misst man den Widerstand?', o: ['Ohm (Ω)', 'Volt (V)', 'Ampere (A)', 'Watt (W)'], c: 0 },
        { p: 'Bei gleicher Spannung und doppeltem Widerstand wird der Strom…', o: ['halbiert', 'verdoppelt', 'nicht verändert', 'vervierfacht'], c: 0 },
        { p: 'Mit welchem Gerät misst man Spannung, Strom und Widerstand?', o: ['Dem Multimeter', 'Dem Messschieber', 'Der Wasserwaage', 'Dem Winkel'], c: 0 },
        { p: 'Was misst das Ampere?', o: ['Den Strom', 'Die Spannung', 'Die Leistung', 'Die Energie'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Leistung und Verbrauch',
      teoria: [
        'Die Leistung (P, in Watt) ist, wie viel Energie ein Gerät pro Sekunde braucht: $P = V · I$. Eine LED-Lampe braucht etwa 9 W, ein Bügeleisen über 1000 W.',
        'Was der Versorger abrechnet, ist Energie, in Kilowattstunden: $kWh = W · Stunden / 1000$. Ein 1000-W-Gerät, eine Stunde eingeschaltet, verbraucht 1 kWh.',
        'Wenn du weißt, wie viele Ampere ein Gerät zieht ($I = P / V$), weißt du, ob ein Kabel oder eine Verlängerung das aushält.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Ein Ofen mit 1500 W läuft 2 h. Wie viel Energie verbraucht er?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Geteilt durch 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'Was verbraucht mehr Energie?', o: ['Ein Bügeleisen mit 1200 W eine Stunde lang', 'Eine LED-Lampe mit 9 W eine Stunde lang', 'Ein Ladegerät mit 5 W eine Stunde lang', 'Ein Router mit 10 W eine Stunde lang'], c: 0 },
        { p: 'Was misst die Kilowattstunde (kWh)?', o: ['Verbrauchte Energie', 'Momentane Leistung', 'Spannung', 'Widerstand'], c: 0 },
        { p: 'Eine 60-W-Glühbirne durch eine 9-W-LED zu ersetzen spart etwa…', o: ['85 % Energie', '10 % Energie', 'Nichts', 'Das Doppelte'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Wenn ein Gerät mehr Ampere zieht, als das Kabel verträgt…', o: ['wird das Kabel heiß und es kann brennen', 'funktioniert das Gerät besser', 'sinkt die Rechnung', 'passiert nichts'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Richtig messen: Einheiten und Zoll',
      teoria: [
        'In der Werkstatt leben das metrische System (Millimeter, Zentimeter) und das angloamerikanische (Zoll, Fuß) nebeneinander. Ein Zoll sind genau 25.4 mm, ein Fuß sind 12 Zoll.',
        'Bohrer, Rohre und Schlüssel gibt es oft in Zollbrüchen: 1/4", 3/8", 1/2". Um in Millimeter umzurechnen, multipliziere mit 25.4.',
        'Zweimal messen, einmal sägen: Mit spitzem Bleistift anzeichnen, immer vom selben Ende messen und daran denken, dass die Säge die Breite ihres Blattes wegfrisst.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Wie viele Millimeter hat ein 3/8"-Bohrer?',
        pasos: [{ texto: '$3/8 = 0.375$ Zoll.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Wie viele Zoll hat ein Fuß?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Welches Messgerät misst auf Zehntelmillimeter genau?', o: ['Der Messschieber', 'Das Maßband', 'Die Wasserwaage', 'Der Winkel'], c: 0 },
        { p: 'Welcher Bohrer ist am größten?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Warum sagt man „zweimal messen, einmal sägen“?', o: ['Weil ein falscher Schnitt nicht rückgängig zu machen ist', 'Weil sich das Maßband dehnt', 'Weil es schneller geht', 'Weil die Elektronorm es verlangt'], c: 0 },
        { p: 'Wozu dient die Wasserwaage?', o: ['Um zu prüfen, ob etwas waagerecht oder senkrecht ist', 'Um Längen zu messen', 'Um 45°-Winkel zu messen', 'Um Spannung zu messen'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Werkzeuge und ihr sicherer Gebrauch',
      teoria: [
        'Jedes Werkzeug hat seine Aufgabe: der Schraubendreher in Art und Größe der Schraube (Schlitz, Kreuz/Phillips, Torx), der Schlüssel in der genauen Größe der Mutter, der Klauenhammer zum Einschlagen und Ziehen von Nägeln.',
        'Zum Bohren: Holzbohrer (mit Zentrierspitze), Metallbohrer (Schnellarbeitsstahl, HSS) oder Steinbohrer (Hartmetallspitze, mit Schlag). Spanne das Werkstück mit einer Zwinge, nie mit der Hand.',
        'Schutz: Schutzbrille, sobald etwas wegfliegen kann, Gehörschutz bei lauten Maschinen, Maske bei Staub und keine Handschuhe an drehenden Teilen.',
      ],
      ejemplo: {
        enunciado: 'Du willst ein Regal an eine Betonwand hängen. Was brauchst du?',
        pasos: [{ texto: 'Eine Schlagbohrmaschine und einen Steinbohrer.' }, { texto: 'Dübel im Durchmesser des Bohrers und passende Schrauben – und eine Schutzbrille.' }],
      },
      preguntas: [
        { p: 'Welchen Bohrer nimmst du für eine Betonwand?', o: ['Mit Hartmetallspitze, mit Schlag', 'Einen Holzbohrer', 'Einen HSS-Bohrer ohne Schlag', 'Egal welchen'], c: 0 },
        { p: 'Warum trägt man an einer Ständerbohrmaschine KEINE Handschuhe?', o: ['Weil das drehende Teil sie erfassen kann', 'Weil sie den Bohrer verschmutzen', 'Weil man an Messgenauigkeit verliert', 'Weil Handschuhe in jeder Werkstatt verboten sind'], c: 0 },
        { p: 'Welcher Schutz ist beim Winkelschleifer Pflicht?', o: ['Eine Schutzbrille', 'Eine Mütze', 'Stoffschuhe', 'Keiner'], c: 0 },
        { p: 'Wozu dient ein Dübel?', o: ['Damit die Schraube in der Wand hält', 'Zum Holzsägen', 'Zum Winkelmessen', 'Zum Abisolieren von Kabeln'], c: 0 },
        { p: 'Wie hält man ein kleines Werkstück zum Bohren?', o: ['Mit einer Zwinge oder einem Schraubstock', 'Mit der Hand', 'Mit dem Fuß', 'Gar nicht'], c: 0 },
        { p: 'Welcher Schraubendreher passt auf eine Kreuzschlitzschraube?', o: ['Phillips (Kreuz)', 'Schlitz', 'Torx', 'Inbus'], c: 0 },
        { p: 'Welchen Bohrer nimmt man für Metall?', o: ['Aus Schnellarbeitsstahl (HSS)', 'Mit Hartmetallspitze', 'Einen Holz-Flachfräsbohrer', 'Keinen: Metall kann man nicht bohren'], c: 0 },
        { p: 'Warum nimmt man einen Schlüssel, der genau auf die Mutter passt?', o: ['Damit die Ecken der Mutter nicht rund werden', 'Um schneller anzuziehen', 'Weil er billiger ist', 'Damit sie nicht schmutzig wird'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Material berechnen: Farbe und Flächen',
      teoria: [
        'Wie viel Farbe kaufen? Berechne die Wandfläche ($Breite · Höhe$), zieh große Türen und Fenster ab, multipliziere mit der Zahl der Anstriche und teile durch die Ergiebigkeit auf dem Eimer (m² pro Liter).',
        'Vor dem Streichen vorbereiten: reinigen, Risse spachteln, schleifen und bei neuen Wänden grundieren. Gute Vorbereitung spart Farbe.',
        'Kauf immer etwas mehr (etwa 10 %) für Ausbesserungen und damit alles aus derselben Charge den gleichen Farbton hat.',
      ],
      formula: 'Liter = Fläche · Anstriche / Ergiebigkeit',
      ejemplo: {
        enunciado: 'Eine Wand von 4 × 2.5 m, zwei Anstriche, Farbe mit 10 m²/L.',
        pasos: [{ texto: 'Fläche: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ Liter.' }],
      },
      preguntas: [
        { p: 'Was macht man, bevor man eine neue Gipswand streicht?', o: ['Grundieren', 'Mit Wasser nass machen', 'Ohne Vorbereitung streichen', 'Mit Metallschleifpapier schleifen'], c: 0 },
        { p: 'Bei zwei Anstrichen statt einem wird die nötige Farbe…', o: ['verdoppelt', 'gleich', 'halbiert', 'verdreifacht'], c: 0 },
        { p: 'Was bedeutet „Ergiebigkeit 10 m² pro Liter“?', o: ['Ein Liter deckt 10 m² mit einem Anstrich', 'Man braucht 10 Liter pro m²', 'Sie trocknet in 10 Minuten', 'Sie hält 10 Jahre'], c: 0 },
        { p: 'Welche Fläche hat eine Wand von 3 m Breite und 2.5 m Höhe?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Warum kauft man etwas mehr Farbe als nötig?', o: ['Für Ausbesserungen und damit alles aus einer Charge ist', 'Weil die Farbe im Eimer verdunstet', 'Weil der Laden es verlangt', 'Um sie mit Wasser zu verdünnen'], c: 0 },
      ],
    },
    'tal-plomeria': {
      titulo: 'Grundlagen der Sanitärtechnik',
      teoria: [
        'Zwei Netze kommen ins Haus: das Trinkwasser unter Druck (Rohre aus Kupfer, PVC-C oder PEX) und das Abwasser, das durch Schwerkraft abläuft (dickere PVC-Rohre mit Gefälle). Bevor du ein Rohr anfasst, schließ das Absperrventil.',
        'Unter jedem Waschbecken und jeder Dusche sitzt ein Siphon (U- oder P-förmig), der etwas Wasser hält und verhindert, dass Kanalgeruch hochsteigt. Viele Verstopfungen lösen sich, wenn man ihn zerlegt.',
        'Die häufigsten Lecks sind verschlissene Dichtungen in Wasserhähnen und die Spülklappe der Toilette. Gewinde dichtet man mit Teflonband ab, das in Gewinderichtung gewickelt wird.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Ein 1100-L-Wassertank wird von einem Hahn mit 20 L/min gefüllt. Wie lange dauert es?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ Minuten.' }],
      },
      preguntas: [
        { p: 'Was muss man tun, bevor man ein Rohr repariert?', o: ['Das Absperrventil schließen', 'Alle Hähne öffnen', 'Das Rohr erhitzen', 'Den Strom abschalten'], c: 0 },
        { p: 'Wozu dient der Siphon unter dem Waschbecken?', o: ['Er verhindert, dass Kanalgeruch hochsteigt', 'Er erhöht den Druck', 'Er erwärmt das Wasser', 'Er filtert das Trinkwasser'], c: 0 },
        { p: 'Wie läuft das Wasser im Abfluss ab?', o: ['Durch Schwerkraft, mit Gefälle', 'Mit einer Pumpe', 'Durch den Leitungsdruck', 'Durch Ansaugen'], c: 0 },
        { p: 'Wofür verwendet man Teflonband?', o: ['Um Gewinde abzudichten', 'Um Kabel zu isolieren', 'Um Fliesen zu kleben', 'Um Holz zu schleifen'], c: 0 },
        { p: 'In welche Richtung wickelt man Teflonband?', o: ['In Gewinderichtung', 'Gegen die Gewinderichtung', 'Egal', 'Längs am Rohr'], c: 0 },
        { p: 'Ein tropfender Wasserhahn hat meistens…', o: ['Eine verschlissene Dichtung', 'Zu viel Strom', 'Einen leeren Tank', 'Einen kaputten Abfluss'], c: 0 },
        { p: 'Welches Material ist typisch für den Abfluss eines Hauses?', o: ['PVC', 'Dünnes Kupfer', 'Glas', 'Aluminium'], c: 0 },
        { p: 'Welches Toilettenteil lässt das Wasser oft ununterbrochen laufen?', o: ['Die Spülklappe (das Spülventil)', 'Der Deckel', 'Die Brille', 'Die Bodenschrauben'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Holz und Verbindungen',
      teoria: [
        'Massivholz hat eine Faser: Entlang der Faser ist es stärker und spaltet in dieser Richtung leicht. Platten (Sperrholz, MDF, Spanplatte) sind stabiler und billiger, aber MDF verträgt keine Feuchtigkeit.',
        'Zum Verbinden gibt es Schrauben (mit Vorbohrung, damit das Holz nicht reißt), Nägel, Weißleim (der Zwingen braucht, bis er trocken ist) und Verbindungen wie Schlitz und Zapfen oder Dübel. Die stärkste Verbindung kombiniert meist Leim mit etwas Mechanischem.',
        'Die Säge frisst Material: Jeder Schnitt (die «Schnittfuge») ist 2 bis 3 mm breit. Rechne sie bei der Schnittplanung ein, und miss zweimal, bevor du einmal sägst.',
      ],
      formula: 'Stücke = (Länge + Fuge) / (Stück + Fuge), ohne Nachkommastellen',
      ejemplo: {
        enunciado: 'Wie viele 30-cm-Stücke bekommt man aus einem 244-cm-Brett, wenn die Säge pro Schnitt 3 mm wegnimmt?',
        pasos: [{ texto: 'Jedes Stück braucht $30 + 0.3 = 30.3$ cm; zur Länge kommt eine Fuge hinzu, weil das letzte Stück keinen Schnitt braucht.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → es gibt 8 Stücke.' }],
      },
      preguntas: [
        { p: 'In welcher Richtung ist Massivholz am stärksten?', o: ['Entlang der Faser', 'Quer zur Faser', 'In allen gleich', 'Diagonal'], c: 0 },
        { p: 'Warum bohrt man vor dem Schrauben vor?', o: ['Damit das Holz nicht reißt', 'Damit die Schraube glänzt', 'Um Leim zu sparen', 'Um das Stück zu messen'], c: 0 },
        { p: 'Welche Platte leidet am meisten unter Feuchtigkeit?', o: ['MDF', 'Bootsbausperrholz', 'Zedernholz', 'Ein Stahlblech'], c: 0 },
        { p: 'Was braucht Weißleim für eine gute Verbindung?', o: ['Zwingen, bis er trocken ist', 'Die Hitze eines Brenners', 'Wasser darüber', 'Gleich danach Schleifpapier'], c: 0 },
        { p: 'Was ist die «Schnittfuge» einer Säge?', o: ['Die Breite des Materials, das der Schnitt wegnimmt', 'Die Länge des Sägeblatts', 'Die Motordrehzahl', 'Der Griff'], c: 0 },
        { p: '«Zweimal messen, einmal sägen» hilft…', o: ['Fehler zu vermeiden, die sich nicht beheben lassen', 'Schneller zu sägen', 'Die Säge zu schärfen', 'Schleifpapier zu sparen'], c: 0 },
        { p: 'Was ist eine Schlitz-und-Zapfen-Verbindung?', o: ['Ein Teil greift in eine Öffnung des anderen', 'Zwei im Winkel genagelte Teile', 'Ein Metallscharnier', 'Eine Art Schleifpapier'], c: 0 },
        { p: 'Warum kombiniert man Leim und Schrauben?', o: ['Zusammen ergeben sie eine stärkere Verbindung', 'Der Leim lockert die Schrauben', 'Damit das Möbel weniger wiegt', 'Damit man es leicht zerlegen kann'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Beton und Mischungen',
      teoria: [
        'Beton ist Zement, Sand, Kies und Wasser. Der Zement reagiert mit dem Wasser (er bindet ab) und hält alles zusammen; der Sand füllt Hohlräume und der Kies gibt Körper. Mörtel hat keinen Kies und dient zum Mauern von Steinen und zum Verputzen.',
        'Mischungen werden nach Volumen abgemessen, mit demselben Eimer: Ein typisches Verhältnis für eine Bodenplatte ist 1:2:3 (Zement : Sand : Kies). Mehr Wasser macht ihn leichter zu verarbeiten, aber viel schwächer.',
        'Beton trocknet nicht: Er bindet ab und härtet aus. Man muss ihn nachbehandeln, also mehrere Tage feucht halten, damit er nicht reißt; nach 28 Tagen hat er fast seine ganze Festigkeit. Decken und Stützen bekommen Bewehrungsstahl.',
      ],
      formula: 'Zement : Sand : Kies = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'Wie viele Eimer Sand und Kies gehören bei 1:2:3 zu 4 Eimern Zement?',
        pasos: [{ texto: 'Sand: $4 · 2 = 8$ Eimer.' }, { texto: 'Kies: $4 · 3 = 12$ Eimer.' }],
      },
      preguntas: [
        { p: 'Welcher Bestandteil des Betons reagiert mit Wasser und hält alles zusammen?', o: ['Der Zement', 'Der Kies', 'Der Sand', 'Der Stahl'], c: 0 },
        { p: 'Was unterscheidet Mörtel von Beton?', o: ['Mörtel hat keinen Kies', 'Mörtel hat keinen Zement', 'Mörtel enthält Stahl', 'Es gibt keinen Unterschied'], c: 0 },
        { p: 'Wofür steht im Verhältnis 1:2:3 die 3?', o: ['Für den Kies', 'Für den Zement', 'Für den Sand', 'Für das Wasser'], c: 0 },
        { p: 'Was passiert, wenn du zu viel Wasser in die Mischung gibst?', o: ['Sie wird viel schwächer', 'Sie härtet schneller', 'Sie wird wasserdicht', 'Nichts ändert sich'], c: 0 },
        { p: 'Was heißt Beton nachbehandeln?', o: ['Ihn mehrere Tage feucht halten, damit er nicht reißt', 'Ihn streichen', 'Ihn schleifen', 'Ihn mit dem Brenner erhitzen'], c: 0 },
        { p: 'Nach wie vielen Tagen hat er fast seine ganze Festigkeit?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Warum bekommt eine Decke Bewehrungsstahl?', o: ['Um Zug aufzunehmen und nicht zu brechen', 'Um weniger zu wiegen', 'Um schneller zu trocknen', 'Um wasserdicht zu sein'], c: 0 },
        { p: 'Wofür nimmt man Mörtel?', o: ['Zum Mauern und Verputzen', 'Für Stützen ohne Bewehrung', 'Zum Streichen', 'Zum Abdichten von Rohren'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Solarenergie',
      teoria: [
        'Ein Photovoltaikmodul wandelt Sonnenlicht in Gleichstrom um; ein Wechselrichter macht daraus Wechselstrom für das Haus. Die Nennleistung des Moduls (zum Beispiel 450 W) ist das, was es bei voller Sonne liefert.',
        'Was es pro Tag erzeugt, hängt von den Spitzensonnenstunden an deinem Ort ab: $Energie = Leistung · Stunden$. Ein 450-W-Modul mit 5 Sonnenstunden liefert $450 · 5 = 2250$ Wh, also 2,25 kWh am Tag.',
        'Montiere die Module schattenfrei, zum Äquator ausgerichtet (auf der Nordhalbkugel nach Süden) und etwa im Winkel deines Breitengrads geneigt. Batterien speichern Energie für die Nacht; ohne sie schickt eine netzgekoppelte Anlage den Überschuss ins Netz.',
      ],
      formula: 'Energie (kWh) = Leistung (W) · Stunden / 1000',
      ejemplo: {
        enunciado: 'Dein Haus verbraucht 9 kWh am Tag, und jedes 450-W-Modul bekommt 5 Sonnenstunden. Wie viele Module brauchst du?',
        pasos: [{ texto: 'Jedes Modul: $450 · 5 / 1000 = 2.25$ kWh am Tag.' }, { texto: '$9 / 2.25 = 4$ Module.' }],
      },
      preguntas: [
        { p: 'Was macht ein Photovoltaikmodul?', o: ['Es wandelt Sonnenlicht in Strom um', 'Es erwärmt Wasser mit der Sonne', 'Es speichert Energie für die Nacht', 'Es wandelt Wind in Strom um'], c: 0 },
        { p: 'Wofür ist der Wechselrichter da?', o: ['Um Gleichstrom in Wechselstrom umzuwandeln', 'Um Energie zu speichern', 'Um die Module zu reinigen', 'Um die Sonne zu messen'], c: 0 },
        { p: 'Wie viele kWh am Tag liefert ein 400-W-Modul mit 5 Sonnenstunden?', o: ['2', '20', '0,4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, also 2 kWh.' },
        { p: 'Wohin sollten Module auf der Nordhalbkugel ausgerichtet sein?', o: ['Nach Süden', 'Nach Norden', 'Zum Boden', 'Das ist egal'], c: 0 },
        { p: 'Was senkt die Leistung eines Moduls am stärksten?', o: ['Schatten', 'Kälte', 'Wind', 'Leichter Regen'], c: 0 },
        { p: 'Wofür sind Batterien in einer Solaranlage da?', o: ['Um Energie für die Nacht zu speichern', 'Um die Leistung des Moduls zu erhöhen', 'Um den Wechselrichter zu kühlen', 'Um die Module auszurichten'], c: 0 },
        { p: 'Was sind „Spitzensonnenstunden“?', o: ['Die gleichwertigen Stunden Sonne bei voller Leistung', 'Alle Stunden mit Tageslicht', 'Nur der Mittag', 'Die heißesten Stunden'], c: 0 },
        { p: 'Welche Art von Strom erzeugt ein Solarmodul?', o: ['Gleichstrom', 'Wechselstrom', 'Drehstrom', 'Keinen'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Energie sparen im Haus',
      teoria: [
        'Die billigste Energie ist die, die man nicht verbraucht. Eine LED-Lampe gibt dasselbe Licht wie eine Glühbirne mit etwa einem Achtel der Leistung und hält viel länger.',
        'Die großen Verbraucher im Haus sind meist Warmwasser, Kühlschrank, Heizung und Klimaanlage sowie Bügeleisen oder Trockner. Und mit der Fernbedienung ausschalten reicht nicht: Viele Geräte im Standby verbrauchen den ganzen Tag Strom („Standby-Verbrauch“).',
        'Gut gedämmte Fenster, Türen und Dächer verhindern, dass Wärme oder Kälte entweichen. Zum Vergleichen rechnest du: $Ersparnis = (Leistung vorher − Leistung nachher) · Stunden$.',
      ],
      formula: 'Ersparnis (kWh) = (W vorher − W nachher) · Stunden / 1000',
      ejemplo: {
        enunciado: 'Du ersetzt eine 60-W-Glühbirne durch eine 9-W-LED und nutzt sie 5 Stunden am Tag. Wie viel sparst du in 30 Tagen?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh am Tag.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh im Monat.' }],
      },
      preguntas: [
        { p: 'Wie viel verbraucht eine LED ungefähr im Vergleich zu einer Glühbirne mit gleichem Licht?', o: ['Etwa ein Achtel', 'Doppelt so viel', 'Gleich viel', 'Genau die Hälfte'], c: 0 },
        { p: 'Was ist der „Standby-Verbrauch“?', o: ['Was Geräte im Bereitschaftsmodus verbrauchen', 'Ein Fehler des Stromzählers', 'Solarstrom in der Nacht', 'Eine Lampenart'], c: 0 },
        { p: 'Was verbraucht in einem Haus meist am meisten Energie?', o: ['Warmwasser und Heizung/Klimaanlage', 'Ein Handyladegerät', 'Eine LED-Lampe', 'Eine Wanduhr'], c: 0 },
        { p: 'Wozu dämmt man Fenster und Dächer?', o: ['Damit Wärme oder Kälte nicht entweichen', 'Damit mehr Licht hereinkommt', 'Um den Wasserdruck zu senken', 'Um das WLAN zu verbessern'], c: 0 },
        { p: 'Du ersetzt eine 100-W-Glühbirne durch eine 14-W-LED. Wie viel sparst du, solange sie brennt?', o: ['86 W', '14 W', '114 W', 'Nichts'], c: 0 },
        { p: 'Was solltest du mit Geräten tun, die du nicht benutzt?', o: ['Ausstecken oder ganz ausschalten', 'Im Standby lassen', 'Zudecken', 'In die Sonne stellen'], c: 0 },
        { p: 'In welcher Einheit wird Strom auf der Rechnung abgerechnet?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Ein 1000-W-Gerät, das 2 Stunden läuft, verbraucht…', o: ['2 kWh', '2000 kWh', '0,5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'Das Netzwerk zu Hause',
      teoria: [
        'Das Modem verbindet dein Zuhause mit dem Internet; der Router verteilt diese Verbindung an deine Geräte, per Kabel (Ethernet) oder WLAN. Jedes Gerät bekommt im Heimnetz eine IP-Adresse.',
        'WLAN mit 2,4 GHz reicht weiter und kommt besser durch Wände; 5 GHz ist schneller, hat aber weniger Reichweite. Stell den Router hoch und zentral auf, weg von der Mikrowelle und dicken Wänden.',
        'Schütze das Netz: Ändere das Standardpasswort des Routers, nutze WPA2- oder WPA3-Verschlüsselung und halte seine Firmware aktuell. Für Geräte, die sich nicht bewegen (Fernseher, Konsole, Desktop-PC), ist ein Kabel immer noch am stabilsten.',
      ],
      ejemplo: {
        enunciado: 'Das WLAN ist in einem hinteren Zimmer schwach. Was tust du?',
        pasos: [{ texto: 'Stell den Router hoch und zentral auf und probier das 2,4-GHz-Band, das besser durch Wände kommt.' }, { texto: 'Reicht das nicht, setz auf halber Strecke einen Repeater oder ein Mesh-System ein.' }],
      },
      preguntas: [
        { p: 'Was verteilt die Verbindung an die Geräte im Haus?', o: ['Der Router', 'Der Stromzähler', 'Das Antennenkabel', 'Das Modem des Nachbarn'], c: 0 },
        { p: 'Welches WLAN-Band reicht weiter und kommt besser durch Wände?', o: ['2,4 GHz', '5 GHz', '60 GHz', 'Alle gleich'], c: 0 },
        { p: 'Welches Band ist meist schneller, hat aber weniger Reichweite?', o: ['5 GHz', '2,4 GHz', '900 MHz', 'Keines'], c: 0 },
        { p: 'Wo steht der Router am besten?', o: ['Hoch und zentral', 'In einem Metallschrank', 'Neben der Mikrowelle', 'Auf dem Kellerboden'], c: 0 },
        { p: 'Was ist der erste Schritt, um den Router zu schützen?', o: ['Das Standardpasswort ändern', 'Ihn anmalen', 'Ihn nachts ausschalten', 'Ihn abdecken'], c: 0 },
        { p: 'Welche WLAN-Verschlüsselung wird heute empfohlen?', o: ['WPA2 oder WPA3', 'Keine', 'WEP', 'Ein offenes Netz'], c: 0 },
        { p: 'Was ist eine IP-Adresse?', o: ['Die Nummer, die ein Gerät im Netz kennzeichnet', 'Das WLAN-Passwort', 'Die Internetgeschwindigkeit', 'Der Name des Routers'], c: 0 },
        { p: 'Welche Verbindung ist für einen festen Fernseher oder eine Konsole am stabilsten?', o: ['Ein Ethernet-Kabel', 'Das entfernteste WLAN', 'Bluetooth', 'Mobile Daten'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Wenn du den Strom im Haus verstehst, kannst du sicher eine Steckdose tauschen, ein Kabel wählen oder wissen, wie viel ein Gerät verbraucht.',
      errores: [
        'Unter Spannung arbeiten: Am Verteiler abschalten und mit einem Prüfer kontrollieren.',
        'Watt (Leistung) mit kWh (verbrauchte Energie über die Zeit) verwechseln.',
        'Ein dünneres Kabel nehmen, als der Strom verlangt: Es wird heiß.',
      ],
      consejo: 'Halt $V = I · R$ und $P = V · I$ bereit: Fast jede Stromrechnung im Haus kommt daraus.',
    },
    obra: {
      intro: 'Gut messen, das richtige Werkzeug wählen und das Material berechnen: Das unterscheidet eine professionelle Arbeit von einer improvisierten.',
      errores: [
        'Sägen, ohne zweimal zu messen.',
        'Zoll und Millimeter auf demselben Plan mischen.',
        'Genau die nötige Farbe kaufen: Kauf etwas mehr für den zweiten Anstrich und Ausbesserungen.',
      ],
      consejo: 'Führe ein Baustellenheft mit Maßen, Rechnungen und Einkaufsliste, bevor du in den Baumarkt gehst.',
    },
    mantenimiento: {
      intro: 'Wasser, Holz und Beton: was du brauchst, um ein Leck zu reparieren, ein Möbel zu bauen oder eine kleine Bodenplatte zu gießen.',
      errores: [
        'Ein Rohr reparieren, ohne das Absperrventil zu schließen.',
        'Zu viel Wasser in die Mischung geben, damit sie leicht zu verarbeiten ist: Sie verliert Festigkeit.',
        'Bei der Schnittplanung die Schnittfuge vergessen.',
      ],
      consejo: 'Mach vor jeder Arbeit die Liste: Material, Werkzeug, Schutz und wo man Wasser oder Strom abstellt.',
    },
    energia: {
      intro: 'Eigene Energie erzeugen, weniger verbrauchen und ein schnelles, sicheres Heimnetz haben: Das erwarten wir heute von einem modernen Zuhause.',
      errores: [
        'Module berechnen, ohne die Sonnenstunden am eigenen Ort zu berücksichtigen.',
        'Glauben, das Ausschalten mit der Fernbedienung reiche: Geräte im Standby verbrauchen weiter Strom.',
        'Den Router mit dem Standardpasswort lassen.',
      ],
      consejo: 'Nimm deine Stromrechnung: Mit den kWh des Monats und diesen Formeln weißt du, wie viele Module oder wie viel Ersparnis du erwarten kannst.',
    },
  },
}
