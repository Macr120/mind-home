import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Strom im Haus',
    obra: 'Messen, sägen und streichen',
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
  },
}
