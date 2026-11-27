import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'Der menschliche Körper',
    nutricion: 'Ernährung',
    prevencion: 'Vorbeugung und Erste Hilfe',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Die Organsysteme',
      teoria: [
        'Der Körper ist in Ebenen aufgebaut: Zellen, Gewebe, Organe und Organsysteme. Jedes System vereint Organe, die zusammenarbeiten: Das Verdauungssystem verarbeitet die Nahrung, das Atmungssystem tauscht Gase aus, der Kreislauf verteilt das Blut, das Nervensystem steuert und das Immunsystem verteidigt.',
        'Die Systeme arbeiten nicht getrennt: Beim Laufen gibt das Nervensystem den Befehl, Muskeln und Knochen (der Bewegungsapparat) bewegen sich, das Atmungssystem nimmt mehr Sauerstoff auf und der Kreislauf bringt ihn schneller zu den Muskeln.',
        'Homöostase ist das innere Gleichgewicht, das der Körper hält: eine Temperatur um 37 °C, Wasser, Blutzucker, Blutdruck. Weicht etwas ab, reagiert der Körper: Schwitzen bei Hitze oder Zittern bei Kälte sind Beispiele.',
      ],
      ejemplo: {
        enunciado: 'Welche Systeme arbeiten mit, wenn du einen Apfel isst?',
        pasos: [{ texto: 'Das Verdauungssystem zerkleinert ihn, verdaut ihn und nimmt seine Nährstoffe im Darm auf.' }, { texto: 'Der Kreislauf verteilt diese Nährstoffe, und das Nervensystem steuert Kauen und Schlucken.' }],
      },
      preguntas: [
        { p: 'Welche Reihenfolge beschreibt den Aufbau des Körpers richtig?', o: ['Zellen, Gewebe, Organe, Systeme', 'Organe, Zellen, Systeme, Gewebe', 'Gewebe, Zellen, Systeme, Organe', 'Systeme, Organe, Zellen, Gewebe'], c: 0 },
        { p: 'Welches System tauscht Sauerstoff und Kohlendioxid aus?', o: ['Das Atmungssystem', 'Das Verdauungssystem', 'Das Nervensystem', 'Das Ausscheidungssystem'], c: 0 },
        { p: 'Welches System verteidigt den Körper gegen Keime?', o: ['Das Immunsystem', 'Das Skelettsystem', 'Das Verdauungssystem', 'Das Hormonsystem'], c: 0 },
        { p: 'Was ist Homöostase?', o: ['Das innere Gleichgewicht, das der Körper hält', 'Eine Blutkrankheit', 'Das Wachstum der Knochen', 'Die Verdauung von Fetten'], c: 0 },
        { p: 'Warum schwitzen wir, wenn es heiß ist?', o: ['Um die Körpertemperatur zu senken', 'Um Wasser zu gewinnen', 'Um besser zu verdauen', 'Um Energie zu erzeugen'], c: 0, x: 'Beim Verdunsten nimmt der Schweiß Wärme von der Haut mit.' },
        { p: 'Welches Organ filtert das Blut und bildet Urin?', o: ['Die Niere', 'Die Leber', 'Die Lunge', 'Der Magen'], c: 0 },
        { p: 'Wie hoch ist ungefähr die normale Körpertemperatur?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Welches System bildet Hormone wie Insulin?', o: ['Das Hormonsystem', 'Das Atmungssystem', 'Das Muskelsystem', 'Das Lymphsystem'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'Das Herz und der Kreislauf',
      teoria: [
        'Das Herz ist ein Muskel mit vier Kammern (zwei Vorhöfen und zwei Herzkammern), der ununterbrochen pumpt. Arterien führen das Blut vom Herzen weg, Venen zurück; die hauchdünnen Kapillaren übernehmen den Austausch mit jeder Zelle.',
        'Es gibt zwei Kreisläufe: den Lungenkreislauf, der das Blut zur Lunge bringt, wo es Sauerstoff aufnimmt, und den Körperkreislauf, der es im ganzen Körper verteilt. In Ruhe hat ein Erwachsener meist 60 bis 100 Schläge pro Minute.',
        'Den Puls misst man am Handgelenk oder am Hals: Man zählt die Schläge in 15 Sekunden und multipliziert mit 4. Eine einfache Schätzung der maximalen Herzfrequenz ist $220 − Alter$, nützlich, um die Belastung beim Sport einzuschätzen.',
      ],
      formula: 'HFmax ≈ 220 − Alter',
      ejemplo: {
        enunciado: 'Du zählst 18 Schläge in 15 Sekunden. Wie hoch ist dein Puls?',
        pasos: [{ texto: '15 Sekunden sind eine Viertelminute: mit 4 multiplizieren.' }, { texto: '$18 · 4 = 72$ Schläge pro Minute: in Ruhe normal.' }],
      },
      preguntas: [
        { p: 'Wie viele Kammern hat das menschliche Herz?', o: ['Vier', 'Zwei', 'Drei', 'Sechs'], c: 0 },
        { p: 'Welche Gefäße führen das Blut vom Herzen in den Körper?', o: ['Die Arterien', 'Die Venen', 'Die Nerven', 'Die Lymphgefäße'], c: 0 },
        { p: 'Wo findet der Stoffaustausch mit den Zellen statt?', o: ['In den Kapillaren', 'In der Aorta', 'In den Vorhöfen', 'In den Herzklappen'], c: 0 },
        { p: 'Wozu dient der Lungenkreislauf?', o: ['Damit das Blut Sauerstoff aufnimmt', 'Um Nahrung zu verdauen', 'Um Urin zu filtern', 'Um Hormone zu bilden'], c: 0 },
        { p: 'Wie hoch ist der normale Ruhepuls eines Erwachsenen?', o: ['Zwischen 60 und 100 Schlägen pro Minute', 'Zwischen 20 und 40', 'Zwischen 150 und 200', 'Über 220'], c: 0 },
        { p: 'Wo lässt sich der Puls leicht messen?', o: ['Am Handgelenk oder am Hals', 'Am Knie', 'Am Ohr', 'Am Ellbogen'], c: 0 },
        { p: 'Wie hoch ist nach der Formel 220 − Alter die geschätzte maximale Herzfrequenz mit 40?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ Schläge pro Minute.' },
        { p: 'Was hilft, das Herz gesund zu halten?', o: ['Regelmäßige Bewegung und nicht rauchen', 'Weniger schlafen', 'Mehr Salz essen', 'Den ganzen Tag sitzen'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'Gehirn und Nerven',
      teoria: [
        'Das Nervensystem hat einen zentralen Teil (Gehirn und Rückenmark) und einen peripheren Teil (die Nerven, die den ganzen Körper erreichen). Seine Zellen, die Neuronen, verständigen sich über elektrische und chemische Signale an den Synapsen.',
        'Jeder Bereich des Gehirns ist spezialisiert: Der Stirnlappen plant und entscheidet, der Hinterhauptslappen verarbeitet das Sehen, das Kleinhirn steuert Bewegung und Gleichgewicht, und der Hirnstamm regelt Atmung und Herzschlag.',
        'Reflexe, etwa die Hand von etwas Heißem wegziehen, laufen über das Rückenmark, ohne auf das Gehirn zu warten: Deshalb sind sie so schnell. Guter Schlaf ist wichtig: Im Schlaf festigt das Gehirn Erinnerungen und räumt Abfallstoffe weg.',
      ],
      ejemplo: {
        enunciado: 'Du berührst einen heißen Topf und ziehst die Hand weg, bevor du Schmerz spürst. Warum?',
        pasos: [{ texto: 'Es ist ein Reflex: Das Signal geht vom Nerv zum Rückenmark und zurück zum Muskel.' }, { texto: 'Die Meldung ans Gehirn, die den Schmerz erzeugt, kommt einen Augenblick später an.' }],
      },
      preguntas: [
        { p: 'Was bildet das zentrale Nervensystem?', o: ['Gehirn und Rückenmark', 'Die Nerven von Armen und Beinen', 'Herz und Gefäße', 'Augen und Ohren'], c: 0 },
        { p: 'Wie heißen die Zellen, die Nervenimpulse weiterleiten?', o: ['Neuronen', 'Rote Blutkörperchen', 'Knochenzellen', 'Blutplättchen'], c: 0 },
        { p: 'Wie heißt die Verbindung zwischen zwei Neuronen?', o: ['Synapse', 'Arterie', 'Lungenbläschen', 'Sehne'], c: 0 },
        { p: 'Welcher Teil des Gehirns steuert das Gleichgewicht?', o: ['Das Kleinhirn', 'Der Stirnlappen', 'Die Hirnanhangsdrüse', 'Der Thalamus'], c: 0 },
        { p: 'Was regelt der Hirnstamm?', o: ['Atmung und Herzschlag', 'Die Schriftsprache', 'Das Farbensehen', 'Den Geruchssinn'], c: 0 },
        { p: 'Warum sind Reflexe so schnell?', o: ['Weil das Signal über das Rückenmark läuft, ohne auf das Gehirn zu warten', 'Weil sie willkürlich sind', 'Weil der Magen sie steuert', 'Weil sie über das Blut laufen'], c: 0 },
        { p: 'Welcher Lappen verarbeitet vor allem das Sehen?', o: ['Der Hinterhauptslappen', 'Der Stirnlappen', 'Der Schläfenlappen', 'Der Scheitellappen'], c: 0 },
        { p: 'Was tut das Gehirn unter anderem im Schlaf?', o: ['Es festigt Erinnerungen', 'Es hört ganz auf zu arbeiten', 'Es bildet rote Blutkörperchen', 'Es verdaut das Abendessen'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Die Makronährstoffe',
      teoria: [
        'Makronährstoffe essen wir in größter Menge, und sie liefern Energie: Kohlenhydrate (Brot, Reis, Obst), Eiweiß (Fleisch, Ei, Hülsenfrüchte) und Fett (Öl, Nüsse). Energie misst man in Kilokalorien (kcal).',
        'Ein Gramm Kohlenhydrate oder Eiweiß liefert etwa 4 kcal, ein Gramm Fett etwa 9. Deshalb stecken fettreiche Lebensmittel viel Energie in wenig Volumen. Ballaststoffe, eine Art Kohlenhydrat, liefern kaum Energie, helfen aber der Verdauung.',
        'Eiweiß baut Gewebe auf und repariert es; Kohlenhydrate sind der bevorzugte Treibstoff von Gehirn und Muskeln; Fette bilden Zellmembranen und transportieren Vitamine. Eine ausgewogene Ernährung kombiniert alle drei, mit mehr Gemüse, Hülsenfrüchten und Vollkorn als hochverarbeiteten Produkten.',
      ],
      formula: 'kcal = 4 · Kohlenhydrate + 4 · Eiweiß + 9 · Fett',
      ejemplo: {
        enunciado: 'Ein Joghurt hat 12 g Kohlenhydrate, 6 g Eiweiß und 3 g Fett. Wie viele kcal liefert er?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Wie viele kcal liefert ein Gramm Fett ungefähr?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Wie viele kcal liefert ein Gramm Eiweiß ungefähr?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Was ist die Hauptaufgabe von Eiweiß?', o: ['Gewebe aufbauen und reparieren', 'Die Haut färben', 'Wasser speichern', 'Ballaststoffe bilden'], c: 0 },
        { p: 'Welches dieser Lebensmittel ist reich an Kohlenhydraten?', o: ['Reis', 'Öl', 'Ei', 'Butter'], c: 0 },
        { p: 'Was leisten Ballaststoffe?', o: ['Sie helfen der Verdauung und liefern kaum Energie', 'Viel schnelle Energie', 'Hochwertiges Eiweiß', 'Vitamin D'], c: 0 },
        { p: 'Welches dieser Lebensmittel ist eine gute pflanzliche Eiweißquelle?', o: ['Linsen', 'Zucker', 'Kopfsalat', 'Wasser'], c: 0 },
        { p: 'Warum haben Nüsse so viele Kalorien?', o: ['Weil sie reich an Fett sind', 'Weil sie viel Wasser enthalten', 'Weil sie Ballaststoffe haben', 'Weil sie salzig sind'], c: 0 },
        { p: 'Was ist der bevorzugte Treibstoff des Gehirns?', o: ['Glukose (Kohlenhydrate)', 'Gesättigtes Fett', 'Eiweiß', 'Salz'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Gewicht, BMI und Energiebilanz',
      teoria: [
        'Der Body-Mass-Index setzt Gewicht und Größe in Beziehung: $BMI = Gewicht / Größe²$ (kg und Meter). Bei Erwachsenen gilt 18,5 bis 24,9 als Normalgewicht, 25 bis 29,9 als Übergewicht, ab 30 als Adipositas.',
        'Der BMI ist ein grober Richtwert, keine Diagnose: Er unterscheidet nicht zwischen Muskeln und Fett, deshalb kann ein muskulöser Sportler hoch liegen. Der Taillenumfang sagt etwas über das Bauchfett, das am stärksten mit dem Herz-Kreislauf-Risiko zusammenhängt.',
        'Das Gewicht hängt von der Energiebilanz ab: Nimmst du mehr Energie auf, als du verbrauchst, speichert der Körper sie; verbrauchst du mehr, greift er auf Reserven zurück. Tägliche Bewegung, guter Schlaf und wenig verarbeitete Lebensmittel helfen mehr als extreme Diäten.',
      ],
      formula: 'BMI = Gewicht (kg) / Größe² (m)',
      ejemplo: {
        enunciado: 'Eine Person wiegt 72 kg und ist 1,75 m groß. Wie hoch ist ihr BMI?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: Normalgewicht.' }],
      },
      preguntas: [
        { p: 'Was setzt der BMI in Beziehung?', o: ['Gewicht und Größe', 'Alter und Puls', 'Fett und Wasser', 'Größe und Alter'], c: 0 },
        { p: 'Welcher BMI gilt bei Erwachsenen als Normalgewicht?', o: ['18,5 bis 24,9', '10 bis 15', '30 bis 35', 'Über 40'], c: 0 },
        { p: 'Ein BMI von 27 bei einem Erwachsenen bedeutet…', o: ['Übergewicht', 'Untergewicht', 'Normalgewicht', 'Starke Adipositas'], c: 0 },
        { p: 'Was ist eine Schwäche des BMI?', o: ['Er unterscheidet nicht zwischen Muskeln und Fett', 'Er gilt nur für Kinder', 'Er braucht eine Blutprobe', 'Er ändert sich stündlich'], c: 0 },
        { p: 'Welches Maß sagt etwas über das Bauchfett?', o: ['Der Taillenumfang', 'Die Schuhgröße', 'Der Puls', 'Die Temperatur'], c: 0 },
        { p: 'Nimmst du wochenlang mehr Energie auf, als du verbrauchst, dann wirst du meist…', o: ['Zunehmen', 'Abnehmen', 'Immer gleich bleiben', 'Größer werden'], c: 0 },
        { p: 'Was hilft langfristig am meisten für ein gesundes Gewicht?', o: ['Täglich bewegen und wenig Verarbeitetes essen', 'Mahlzeiten auslassen', 'Diäten mit nur einem Lebensmittel', 'Sehr wenig schlafen'], c: 0 },
        { p: 'Eine Person wiegt 60 kg und ist 1,60 m groß. Wie hoch ist ihr BMI ungefähr?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitamine, Mineralstoffe und Wasser',
      teoria: [
        'Mikronährstoffe braucht man in kleinen Mengen, aber sie sind unverzichtbar. Vitamine steuern Vorgänge: Vitamin C unterstützt die Abwehr und die Eisenaufnahme, D den Einbau von Kalzium, A das Sehen, B12 die Bildung roter Blutkörperchen.',
        'Mineralstoffe bauen Strukturen und regeln Funktionen: Kalzium die Knochen, Eisen das Hämoglobin, das Sauerstoff transportiert, Natrium und Kalium den Flüssigkeitshaushalt. Zu viel Salz hängt mit Bluthochdruck zusammen.',
        'Wasser macht mehr als die Hälfte des Körpergewichts aus. Es geht beim Atmen, Schwitzen und Wasserlassen verloren und muss ersetzt werden; Durst und dunkler Urin zeigen, dass es fehlt. Abwechslungsreiches Obst und Gemüse liefert fast alle Mikronährstoffe.',
      ],
      ejemplo: {
        enunciado: 'Warum ist es sinnvoll, zu Linsen Obst mit viel Vitamin C zu essen?',
        pasos: [{ texto: 'Linsen liefern pflanzliches Eisen, das schwer aufgenommen wird.' }, { texto: 'Vitamin C verbessert diese Aufnahme.' }],
      },
      preguntas: [
        { p: 'Welches Vitamin hilft, Kalzium in die Knochen einzubauen?', o: ['Vitamin D', 'Vitamin C', 'Vitamin K', 'Vitamin B1'], c: 0 },
        { p: 'Welcher Mineralstoff ist Teil des Hämoglobins?', o: ['Eisen', 'Natrium', 'Jod', 'Fluor'], c: 0 },
        { p: 'Womit hängt zu viel Salz zusammen?', o: ['Mit Bluthochdruck', 'Mit Kurzsichtigkeit', 'Mit Haarausfall', 'Mit Schlafmangel'], c: 0 },
        { p: 'Welches Vitamin bildet die Haut mit Sonnenlicht?', o: ['Vitamin D', 'Vitamin A', 'Vitamin C', 'Vitamin B12'], c: 0 },
        { p: 'Welches Zeichen zeigt, dass Wasser fehlt?', o: ['Durst und dunkler Urin', 'Sehr heller Urin', 'Mehr Energie', 'Lust auf Süßes'], c: 0 },
        { p: 'Welcher Mineralstoff ist für Knochen und Zähne entscheidend?', o: ['Kalzium', 'Natrium', 'Kupfer', 'Eisen'], c: 0 },
        { p: 'Welches Vitamin steckt vor allem in tierischen Lebensmitteln und bildet rote Blutkörperchen?', o: ['Vitamin B12', 'Vitamin C', 'Vitamin E', 'Vitamin K'], c: 0 },
        { p: 'Welcher Anteil des Körpergewichts ist ungefähr Wasser?', o: ['Mehr als die Hälfte', 'Etwa 10 %', 'Etwa 90 %', 'Fast nichts'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Gesunde Gewohnheiten',
      teoria: [
        'Über die Gesundheit entscheidet vor allem der Alltag. Für Erwachsene lautet die allgemeine Empfehlung: mindestens 150 Minuten mäßige Bewegung pro Woche (etwa zügiges Gehen), dazu zweimal pro Woche Kraftübungen, und sich oft bewegen statt stundenlang zu sitzen.',
        '7 bis 9 Stunden Schlaf lassen den Körper sich erholen und das Gehirn das Gelernte festigen. Feste Zeiten, wenig Bildschirm vor dem Schlafengehen und ein dunkles, kühles Zimmer helfen beim Einschlafen.',
        'Nicht rauchen, wenig Alkohol, auf die seelische Gesundheit achten und regelmäßige Vorsorge (Blutdruck, Laborwerte, Früherkennung je nach Alter) beugen vielen Krankheiten vor. Kleine, beständige Änderungen wirken besser als radikale.',
      ],
      ejemplo: {
        enunciado: 'Du gehst an 5 Tagen pro Woche 30 Minuten zügig. Erfüllst du die Bewegungsempfehlung?',
        pasos: [{ texto: '$30 · 5 = 150$ Minuten mäßige Bewegung pro Woche.' }, { texto: 'Ja: Du erreichst das Minimum. Ergänze an zwei Tagen Kraftübungen.' }],
      },
      preguntas: [
        { p: 'Wie viel mäßige Bewegung pro Woche wird Erwachsenen empfohlen?', o: ['Mindestens 150 Minuten', '10 Minuten', '30 Minuten', 'Nur am Wochenende'], c: 0 },
        { p: 'Wie viele Stunden Schlaf werden Erwachsenen empfohlen?', o: ['7 bis 9', '3 bis 4', '11 bis 12', 'Das ist egal'], c: 0 },
        { p: 'Was hilft beim besseren Schlafen?', o: ['Feste Zeiten und wenig Bildschirm vor dem Schlafen', 'Kaffee am Abend', 'Ein sehr helles Zimmer', 'Ein üppiges, sehr spätes Abendessen'], c: 0 },
        { p: 'Wie oft pro Woche werden Kraftübungen empfohlen?', o: ['Mindestens zweimal', 'Nie', 'Einmal im Monat', 'Siebenmal am Tag'], c: 0 },
        { p: 'Welche dieser Gewohnheiten beugt den meisten Krankheiten vor?', o: ['Nicht rauchen', 'Das Frühstück auslassen', 'Limonade trinken', 'Mit laufendem Fernseher schlafen'], c: 0 },
        { p: 'Wozu dienen regelmäßige Vorsorgeuntersuchungen?', o: ['Um Probleme rechtzeitig zu erkennen', 'Damit man nicht schlafen muss', 'Als Ersatz für Bewegung', 'Zu nichts'], c: 0 },
        { p: 'Welche Art von Veränderung hält meist am längsten?', o: ['Klein und beständig', 'Radikal und von heute auf morgen', 'Nur im Urlaub', 'Eine, die man nie misst'], c: 0 },
        { p: 'Was solltest du tun, wenn du viele Stunden sitzt?', o: ['Oft aufstehen und dich bewegen', 'Gerader sitzen und still bleiben', 'Mehr essen', 'Nichts'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Keime, Abwehr und Impfungen',
      teoria: [
        'Viele Krankheiten werden von Keimen verursacht: Bakterien, Viren, Pilzen und Parasiten. Sie verbreiten sich über die Luft, Berührung, verunreinigtes Wasser oder Essen oder durch Stiche. Händewaschen gehört zu den wirksamsten Mitteln gegen Ansteckung.',
        'Das Immunsystem erkennt Eindringlinge und bildet Antikörper; außerdem hat es ein Gedächtnis, deshalb bekommt man manche Krankheiten nicht zweimal. Antibiotika wirken gegen Bakterien, nicht gegen Viren wie die einer Erkältung.',
        'Eine Impfung bringt dem Immunsystem bei, einen Keim zu erkennen, ohne die Krankheit durchzumachen. Sind die meisten geimpft, verbreitet sich der Keim weniger und schützt auch jene, die nicht geimpft werden können (Herdenimmunität). Dank Impfungen wurden die Pocken 1980 ausgerottet.',
      ],
      ejemplo: {
        enunciado: 'Warum bringt es nichts, bei einer Erkältung Antibiotika zu nehmen?',
        pasos: [{ texto: 'Eine Erkältung wird von einem Virus verursacht.' }, { texto: 'Antibiotika wirken nur gegen Bakterien; unnötig eingesetzt, fördern sie außerdem Resistenzen.' }],
      },
      preguntas: [
        { p: 'Wogegen wirken Antibiotika?', o: ['Gegen Bakterien', 'Gegen Viren', 'Gegen Allergien', 'Gegen Schmerzen'], c: 0 },
        { p: 'Was bildet das Immunsystem, um Eindringlinge unschädlich zu machen?', o: ['Antikörper', 'Hormone', 'Verdauungsenzyme', 'Glukose'], c: 0 },
        { p: 'Wie wirkt eine Impfung?', o: ['Sie bringt der Abwehr bei, einen Keim zu erkennen', 'Sie tötet alle Keime im Körper', 'Sie ersetzt die weißen Blutkörperchen', 'Sie heilt jede fortgeschrittene Krankheit'], c: 0 },
        { p: 'Was ist Herdenimmunität?', o: ['Der Schutz aller, wenn die meisten geimpft sind', 'Eine ansteckende Krankheit', 'Eine Art Antibiotikum', 'Nur Erwachsene impfen'], c: 0 },
        { p: 'Welche Krankheit gilt seit 1980 dank Impfungen als ausgerottet?', o: ['Die Pocken', 'Die Grippe', 'Die Erkältung', 'Die Windpocken'], c: 0 },
        { p: 'Was gehört zu den wirksamsten Mitteln gegen Ansteckung?', o: ['Händewaschen', 'Vorsorglich Antibiotika nehmen', 'Mit geschlossenem Fenster schlafen', 'Scharf essen'], c: 0 },
        { p: 'Was verursacht eine gewöhnliche Erkältung?', o: ['Ein Virus', 'Ein Bakterium', 'Kälte allein', 'Ein Pilz'], c: 0 },
        { p: 'Was fördert der falsche Gebrauch von Antibiotika?', o: ['Resistente Bakterien', 'Das Verschwinden von Viren', 'Knochenwachstum', 'Nichts'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Erste Hilfe',
      teoria: [
        'Im Notfall gilt: Absichern, Notruf, Helfen. Stelle zuerst sicher, dass weder dir noch der verletzten Person Gefahr droht, ruf die Notrufnummer deines Landes an und hilf dann, so gut du kannst.',
        'Reagiert eine Person nicht und atmet nicht normal, beginnt man mit der Herz-Lungen-Wiederbelebung: Drücken in der Mitte des Brustkorbs, kräftig und schnell, 100 bis 120 Mal pro Minute. Wenn du es gelernt hast, wechsle 30 Kompressionen mit 2 Beatmungen ab; sonst nur drücken. Ist ein Defibrillator (AED) da, benutze ihn nach seinen Anweisungen.',
        'Weitere häufige Fälle: Bei einer Blutung die Wunde mit einem sauberen Tuch abdrücken; bei einer leichten Verbrennung etwa 10 bis 20 Minuten mit kühlem Wasser kühlen, kein Eis und keine Hausmittel; bei Verschlucken mit Husten zum Husten ermuntern, und wenn die Person nicht atmen kann, Schläge auf den Rücken und Oberbauchkompressionen.',
      ],
      formula: 'Wiederbelebung: 30 Kompressionen + 2 Beatmungen · 100–120 pro Minute',
      ejemplo: {
        enunciado: 'Du findest jemanden, der auf der Straße liegt. Was tust du zuerst?',
        pasos: [{ texto: 'Absichern: Prüfe, dass kein Verkehr und keine andere Gefahr droht.' }, { texto: 'Prüfe, ob die Person reagiert und atmet, setze den Notruf ab und beginne mit der Wiederbelebung, wenn sie nicht normal atmet.' }],
      },
      preguntas: [
        { p: 'Wie lautet die Grundregel im Notfall?', o: ['Absichern, Notruf, Helfen', 'Helfen, Absichern, Notruf', 'Notruf und weggehen', 'Warten, bis jemand kommt'], c: 0 },
        { p: 'In welchem Takt drückt man bei der Wiederbelebung?', o: ['100–120 pro Minute', '20–30 pro Minute', '200–250 pro Minute', 'Einmal alle 10 Sekunden'], c: 0 },
        { p: 'Wann beginnt man mit der Wiederbelebung?', o: ['Wenn die Person nicht reagiert und nicht normal atmet', 'Wenn sie Kopfschmerzen hat', 'Wenn sie Fieber hat', 'Wenn sie schläft und gut atmet'], c: 0 },
        { p: 'Welches Verhältnis von Kompressionen und Beatmungen gilt bei Erwachsenen?', o: ['30 und 2', '5 und 1', '15 und 15', '2 und 30'], c: 0 },
        { p: 'Was tun bei einer leichten Verbrennung?', o: ['Einige Minuten mit kühlem Wasser kühlen', 'Direkt Eis auflegen', 'Butter auftragen', 'Die Blasen aufstechen'], c: 0 },
        { p: 'Was tun bei einer blutenden Wunde?', o: ['Mit einem sauberen Tuch abdrücken', 'Mit Alkohol reinigen und offen lassen', 'Erde darauf tun', 'Ignorieren'], c: 0 },
        { p: 'Wozu dient ein AED?', o: ['Er gibt einen Schock, der den Herzrhythmus wiederherstellen kann', 'Um Fieber zu messen', 'Um Brüche zu schienen', 'Um Sauerstoff zu geben'], c: 0 },
        { p: 'Jemand hat sich verschluckt, hustet aber kräftig. Was tust du?', o: ['Ihn ermuntern, weiter zu husten', 'Ihm sofort Wasser geben', 'Ihn auf den Rücken legen', 'Ihm auf die Brust schlagen'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Wie der Körper aufgebaut ist und wie seine Systeme zusammenarbeiten: vom Herzen, das pumpt, bis zum Gehirn, das steuert.',
      errores: [
        'Organe getrennt betrachten: Fast alles, was du tust, beschäftigt mehrere Systeme zugleich.',
        'Arterien und Venen verwechseln: Arterien führen vom Herzen weg, Venen zu ihm zurück.',
        'Glauben, das Gehirn entscheide über Reflexe: Sie laufen über das Rückenmark.',
      ],
      consejo: 'Miss deinen Puls in Ruhe und nach ein paar Treppen: Du siehst, wie sich der Kreislauf sofort anpasst.',
    },
    nutricion: {
      intro: 'Woraus Essen besteht und was es im Körper tut: Energie, Aufbau und Regulation, und wie es mit dem Gewicht zusammenhängt.',
      errores: [
        'Vergessen, dass Fett pro Gramm mehr als doppelt so viel Energie liefert wie Kohlenhydrate oder Eiweiß.',
        'Den BMI als Diagnose nehmen: Er ist ein Richtwert, der Muskeln nicht von Fett unterscheidet.',
        'Glauben, Vitamine lieferten Energie: Sie steuern Vorgänge, haben aber keine Kalorien.',
      ],
      consejo: 'Lies das Etikett eines Lebensmittels, das du oft isst, und rechne seine kcal mit der Formel dieser Einheit aus.',
    },
    prevencion: {
      intro: 'Was die Gesundheit am meisten schützt: tägliche Gewohnheiten, Abwehr und Impfungen und was in den ersten Minuten eines Notfalls zu tun ist. Das sind allgemeine Informationen: Frag im Zweifel eine Fachperson.',
      errores: [
        'Antibiotika gegen Viren wie bei einer Erkältung nehmen: Sie wirken nicht und fördern Resistenzen.',
        'Eis oder Hausmittel auf eine Verbrennung geben: Richtig ist kühles Wasser.',
        'Helfen, ohne dich vorher abzusichern oder den Notruf abzusetzen.',
      ],
      consejo: 'Such dir einen Erste-Hilfe-Kurs vor Ort: Das Üben an einer Puppe lässt sich durch keine Theorie ersetzen.',
    },
  },
}
