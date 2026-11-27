import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'Der Geist: Aufmerksamkeit und Gedächtnis',
    desarrollo: 'Entwicklung und Persönlichkeit',
    bienestar: 'Gefühle und seelische Gesundheit',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Wahrnehmung und Aufmerksamkeit',
      teoria: [
        'Wahrnehmen heißt nicht, die Wirklichkeit wie eine Kamera aufzuzeichnen: Das Gehirn deutet, was bei den Sinnen ankommt, mit dem, was es schon weiß. Deshalb gibt es optische Täuschungen, und deshalb sehen zwei Menschen dasselbe manchmal unterschiedlich.',
        'Aufmerksamkeit ist begrenzt: Wir wählen aus, was wir verarbeiten, und lassen fast alles andere weg. Im berühmten Experiment mit dem unsichtbaren Gorilla sah die Hälfte derer, die Ballpässe zählten, eine Person im Gorillakostüm nicht, die durchs Bild lief (Unaufmerksamkeitsblindheit).',
        'Mehreres gleichzeitig tun („Multitasking“) heißt in Wirklichkeit, von einem zum anderen zu springen, und jeder Sprung kostet Zeit und Fehler. Um dich zu konzentrieren, reduziere Ablenkungen und arbeite in Blöcken mit nur einer Aufgabe.',
      ],
      ejemplo: {
        enunciado: 'Warum ist es gefährlich, beim Autofahren Nachrichten zu schreiben, auch wenn es „nur ein paar Sekunden“ sind?',
        pasos: [{ texto: 'Aufmerksamkeit ist begrenzt: Während du liest oder tippst, verarbeitest du vieles auf der Straße nicht mehr.' }, { texto: 'Zum Fahren zurückzukehren kostet zusätzliche Reaktionszeit, genau dann, wenn du vielleicht bremsen musst.' }],
      },
      preguntas: [
        { p: 'Was zeigt eine optische Täuschung?', o: ['Dass das Gehirn deutet, was wir sehen', 'Dass unsere Augen kaputt sind', 'Dass Licht farbig ist', 'Dass das Gedächtnis perfekt ist'], c: 0 },
        { p: 'Was zeigte das Experiment mit dem „unsichtbaren Gorilla“?', o: ['Wir können Offensichtliches übersehen, wenn die Aufmerksamkeit woanders ist', 'Gorillas sind schwer zu sehen', 'Sehen verbessert sich durch Übung', 'Alle sehen dasselbe'], c: 0 },
        { p: 'Was passiert beim „Multitasking“ wirklich?', o: ['Wir springen zwischen Aufgaben, mit Kosten an Zeit und Fehlern', 'Wir tun zwei Dinge gleichzeitig ohne Kosten', 'Die Konzentration steigt', 'Das Gedächtnis verdoppelt sich'], c: 0 },
        { p: 'Aufmerksamkeit ist…', o: ['Eine begrenzte Ressource', 'Unendlich', 'In jedem Moment gleich', 'Dasselbe wie Gedächtnis'], c: 0 },
        { p: 'Was hilft beim Konzentrieren?', o: ['Ablenkungen reduzieren und eine Aufgabe nach der anderen erledigen', 'Viele Tabs offen haben', 'Jede Minute aufs Handy schauen', 'Weniger schlafen'], c: 0 },
        { p: 'Wahrnehmen heißt…', o: ['Die Informationen der Sinne deuten', 'Die Wirklichkeit genau aufzeichnen', 'Sich an die Vergangenheit erinnern', 'Sich die Zukunft vorstellen'], c: 0 },
        { p: 'Wie nennt man es, etwas Sichtbares nicht zu bemerken, weil die Aufmerksamkeit woanders ist?', o: ['Unaufmerksamkeitsblindheit', 'Farbenblindheit', 'Kurzsichtigkeit', 'Amnesie'], c: 0 },
        { p: 'Warum können zwei Menschen dieselbe Szene unterschiedlich wahrnehmen?', o: ['Weil jedes Gehirn sie mit seinen Erfahrungen deutet', 'Weil einer von beiden lügt', 'Weil das Licht die Farbe wechselt', 'Weil nur einer gut sieht'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Wie das Gedächtnis funktioniert',
      teoria: [
        'Das Gedächtnis hat drei Schritte: Einspeichern (die Information aufnehmen), Behalten (sie aufbewahren) und Abrufen (sie hervorholen, wenn man sie braucht). Scheitert einer der drei, erleben wir das als „Vergessen“.',
        'Das Arbeitsgedächtnis hält nur sehr wenig gleichzeitig, etwa 4 bis 7 Dinge, für Sekunden: Deshalb ist eine lange Telefonnummer schwer zu merken, und es hilft, sie in Blöcke zu teilen. Das Langzeitgedächtnis dagegen ist riesig und hält Jahre.',
        'Hermann Ebbinghaus beschrieb die Vergessenskurve: Frisch Gelerntes geht anfangs sehr schnell verloren, wenn man es nicht wiederholt. Erinnern heißt nicht, eine Aufnahme abzuspielen: Wir rekonstruieren, und deshalb können Erinnerungen sich verändern oder sogar falsch sein.',
      ],
      ejemplo: {
        enunciado: 'Warum ist 55 123 4567 leichter zu merken als 551234567?',
        pasos: [{ texto: 'Das Arbeitsgedächtnis hält nur wenige Elemente gleichzeitig.' }, { texto: 'Gruppieren macht aus neun Ziffern drei „Päckchen“, die besser hineinpassen.' }],
      },
      preguntas: [
        { p: 'Was sind die drei Schritte des Gedächtnisses?', o: ['Einspeichern, Behalten und Abrufen', 'Sehen, Hören und Tasten', 'Lesen, Schreiben und Zählen', 'Schlafen, Träumen und Aufwachen'], c: 0 },
        { p: 'Wie viele Elemente hält das Arbeitsgedächtnis ungefähr?', o: ['Etwa 4 bis 7', 'Etwa 100', 'Nur eines', 'Unendlich viele'], c: 0 },
        { p: 'Was beschreibt die Vergessenskurve von Ebbinghaus?', o: ['Neues vergessen wir sehr schnell, wenn wir es nicht wiederholen', 'Wir vergessen nie etwas', 'Mit den Jahren erinnern wir uns besser', 'Vergessen verläuft gleichmäßig'], c: 0 },
        { p: 'Warum hilft es, eine Nummer in Blöcke zu teilen?', o: ['Es verringert die Elemente, die man halten muss', 'Es macht sie länger', 'Es ändert die Ziffern', 'Es aktiviert das Sehen'], c: 0 },
        { p: 'Sich an etwas erinnern heißt…', o: ['Es rekonstruieren, und es kann sich ändern', 'Eine exakte Aufnahme abspielen', 'Nach einem Jahr unmöglich', 'Dasselbe wie wahrnehmen'], c: 0 },
        { p: 'Wie heißt das Gedächtnis, das Jahre hält und riesig ist?', o: ['Langzeitgedächtnis', 'Arbeitsgedächtnis', 'Sensorisches Gedächtnis', 'Arbeitsspeicher'], c: 0 },
        { p: 'Kann es falsche Erinnerungen geben?', o: ['Ja, weil das Gedächtnis rekonstruiert', 'Nein, das Gedächtnis ist exakt', 'Nur in Träumen', 'Nur bei Kindern'], c: 0 },
        { p: 'Dir fällt ein Name nicht ein, den du kennst. Welcher Schritt hakt?', o: ['Das Abrufen', 'Das Einspeichern', 'Die Wahrnehmung', 'Die Aufmerksamkeit'], c: 0, x: 'Die Information ist gespeichert, aber du bekommst sie nicht heraus: das typische „Es liegt mir auf der Zunge“.' },
      ],
    },
    'psi-aprender': {
      titulo: 'Besser lernen',
      teoria: [
        'Wiederlesen und Markieren fühlen sich nach Können an, helfen aber wenig. Am besten wirkt das Abrufüben: das Buch schließen und versuchen, sich zu erinnern, oder Fragen beantworten, wie in diesen Runden.',
        'Verteiltes Wiederholen nutzt die Vergessenskurve: Wiederholen, gerade wenn man zu vergessen beginnt, mit immer längeren Abständen (1 Tag, 2, 4, 8…), festigt das Gelernte mit weniger Gesamtaufwand. Genau das macht die „Wiederholung für heute“ dieser App.',
        'Hilfreich ist auch, Themen abzuwechseln statt eines am Stück zu lernen, das Gelernte in eigenen Worten zu erklären und gut zu schlafen: Im Schlaf festigt sich das Gedächtnis. Fehler beim Üben sind kein Scheitern: Sie gehören zum Lernen.',
      ],
      formula: 'Wiederholung n = 1 + 2 + 4 + … (n Abstände)',
      ejemplo: {
        enunciado: 'Du lernst heute und wiederholst mit Abständen, die sich verdoppeln: 1, 2, 4 Tage. Auf welchen Tag fällt die dritte Wiederholung?',
        pasos: [{ texto: 'Addiere die Abstände: $1 + 2 + 4$.' }, { texto: 'Die dritte Wiederholung fällt $7$ Tage nach dem Lernen.' }],
      },
      preguntas: [
        { p: 'Welche Lerntechnik wirkt nachweislich am besten?', o: ['Abrufüben', 'Mehrmals wiederlesen', 'Alles markieren', 'Den Text abschreiben'], c: 0 },
        { p: 'Was ist verteiltes Wiederholen?', o: ['Wiederholen mit immer längeren Abständen', 'Alles am Abend vorher lernen', 'Jede Stunde wiederholen', 'Nie wiederholen'], c: 0 },
        { p: 'Warum vermittelt Wiederlesen ein falsches Gefühl von Können?', o: ['Weil Wiedererkennen nicht dasselbe ist wie Erinnern', 'Weil es die Augen ermüdet', 'Weil sich der Text ändert', 'Weil es sehr langsam ist'], c: 0 },
        { p: 'Was bringt guter Schlaf fürs Lernen?', o: ['Er festigt das Gedächtnis', 'Er löscht das Gelernte', 'Nichts', 'Nur körperliche Erholung'], c: 0 },
        { p: 'Was heißt Abwechseln beim Lernen?', o: ['Themen oder Aufgabentypen mischen', 'Ein Thema pro Woche lernen', 'Mit Musik lernen', 'Mit der Hand mitschreiben'], c: 0 },
        { p: 'Welche Rolle spielen Fehler beim Üben?', o: ['Sie gehören zum Lernen', 'Sie beweisen, dass man nichts kann', 'Man muss sie immer vermeiden', 'Sie sind völlig egal'], c: 0 },
        { p: 'Bei Abständen von 1, 2 und 4 Tagen: Wann fällt die dritte Wiederholung?', o: ['Nach 7 Tagen', 'Nach 4 Tagen', 'Nach 3 Tagen', 'Nach 8 Tagen'], c: 0 },
        { p: 'Was hilft, ein Thema zu verstehen und zu behalten?', o: ['Es in eigenen Worten erklären', 'Es auswendig lernen, ohne es zu verstehen', 'Es einmal leise lesen', 'Kurz darauf schauen'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'Die Entwicklung in der Kindheit',
      teoria: [
        'Jean Piaget schlug vor, dass Kinder ihr Denken in Stufen aufbauen: sensomotorisch (0–2 Jahre, Lernen über Sinne und Bewegung), präoperational (2–7, Sprache und Symbolspiel), konkret-operational (7–11, Logik mit echten Gegenständen) und formal-operational (ab 12, abstraktes Denken).',
        'Ein Meilenstein der ersten Stufe ist die Objektpermanenz: zu verstehen, dass etwas weiter existiert, auch wenn man es nicht sieht. Lew Wygotski betonte die Rolle der anderen: Mit der passenden Hilfe schafft ein Kind, was es allein noch nicht könnte (Zone der nächsten Entwicklung).',
        'Die Bindung, die Beziehung zu den Bezugspersonen, gibt dem Kind eine sichere Basis, von der aus es erkundet. Spielen ist keine verlorene Zeit: So üben Kinder körperliche, soziale und sprachliche Fähigkeiten.',
      ],
      ejemplo: {
        enunciado: 'Ein 5 Monate altes Baby sucht ein Spielzeug nicht mehr, wenn du es mit einer Decke zudeckst. Was zeigt das?',
        pasos: [{ texto: 'Es hat die Objektpermanenz noch nicht entwickelt.' }, { texto: 'Gegen Ende des ersten Lebensjahres wird es anfangen, die Decke hochzuheben, um es zu suchen.' }],
      },
      preguntas: [
        { p: 'Wer schlug die Stufen der kognitiven Entwicklung vor?', o: ['Jean Piaget', 'Sigmund Freud', 'Iwan Pawlow', 'Carl Rogers'], c: 0 },
        { p: 'Was ist Objektpermanenz?', o: ['Zu verstehen, dass etwas existiert, auch wenn man es nicht sieht', 'Sich an alle Spielzeuge erinnern', 'Gegenstände nie loslassen', 'Gegenstände zählen können'], c: 0 },
        { p: 'In welcher Stufe tritt nach Piaget abstraktes Denken auf?', o: ['Formal-operational', 'Sensomotorisch', 'Präoperational', 'Konkret-operational'], c: 0 },
        { p: 'Was ist Wygotskis Zone der nächsten Entwicklung?', o: ['Was ein Kind mit Hilfe, aber noch nicht allein schafft', 'Der Teil des Gehirns, der wächst', 'Das Einschulungsalter', 'Der Ort, an dem es spielt'], c: 0 },
        { p: 'Was gibt eine sichere Bindung?', o: ['Eine sichere Basis zum Erkunden', 'Abhängigkeit für immer', 'Angst vor Fremden', 'Nichts Wichtiges'], c: 0 },
        { p: 'Wozu dient das Spiel in der Kindheit?', o: ['Zum Üben körperlicher, sozialer und sprachlicher Fähigkeiten', 'Nur zur Unterhaltung', 'Zum Zeitvertreib ohne Nutzen', 'Als Ersatz für Schlaf'], c: 0 },
        { p: 'Was kennzeichnet die sensomotorische Stufe (0–2 Jahre)?', o: ['Lernen über Sinne und Bewegung', 'Denken in Hypothesen', 'Lesen und Schreiben', 'Rechnen'], c: 0 },
        { p: 'Was betonte Wygotski in der Entwicklung?', o: ['Die Rolle der anderen und der Kultur', 'Nur die Gene', 'Nur die Ernährung', 'Die Geburtsreihenfolge'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'Die Persönlichkeit',
      teoria: [
        'Persönlichkeit ist das relativ stabile Muster, wie ein Mensch denkt, fühlt und handelt. Das in der Forschung meistgenutzte Modell sind die „Big Five“: Offenheit für Erfahrungen, Gewissenhaftigkeit, Extraversion, Verträglichkeit und Neurotizismus (emotionale Labilität).',
        'Jedes Merkmal ist ein Kontinuum, keine Schublade: Fast alle liegen irgendwo in der Mitte. Die Persönlichkeit entsteht aus einer Mischung von Genen und Erfahrung, und obwohl sie recht stabil ist, verändert sie sich im Laufe des Lebens langsam.',
        'Beliebte Tests, die dich in feste „Typen“ einordnen, haben wenig wissenschaftliche Grundlage. Und der Kontext zählt: Wer auf einer Party zurückhaltend ist, kann mit Freunden sehr gesprächig sein.',
      ],
      ejemplo: {
        enunciado: 'Jemand probiert gern neues Essen, reist gern und liebt Kunst. In welchem Merkmal liegt die Person hoch?',
        pasos: [{ texto: 'Sie fühlt sich von Neuem und Anderem angezogen.' }, { texto: 'Das ist Offenheit für Erfahrungen, eines der Big Five.' }],
      },
      preguntas: [
        { p: 'Welches Persönlichkeitsmodell wird in der Forschung am meisten genutzt?', o: ['Die Big Five', 'Die Sternzeichen', 'Die vier Temperamente', 'Die Blutgruppen'], c: 0 },
        { p: 'Welches gehört NICHT zu den Big Five?', o: ['Intelligenz', 'Extraversion', 'Verträglichkeit', 'Gewissenhaftigkeit'], c: 0 },
        { p: 'Was misst Neurotizismus?', o: ['Die Neigung zu emotionaler Labilität', 'Die Intelligenz', 'Die Körperkraft', 'Die Kreativität'], c: 0 },
        { p: 'Persönlichkeitsmerkmale sind…', o: ['Kontinuierlich: Fast alle liegen in der Mitte', 'Feste Schubladen', 'Bei allen gleich', 'Nicht messbar'], c: 0 },
        { p: 'Woher kommt die Persönlichkeit?', o: ['Aus einer Mischung von Genen und Erfahrung', 'Nur aus den Genen', 'Nur aus der Erziehung', 'Aus dem Geburtsmonat'], c: 0 },
        { p: 'Verändert sich die Persönlichkeit mit den Jahren?', o: ['Ja, langsam', 'Nie', 'Jede Woche', 'Nur in der Kindheit'], c: 0 },
        { p: 'Wer ordentlich, pünktlich und beständig ist, liegt hoch bei…', o: ['Gewissenhaftigkeit', 'Neurotizismus', 'Extraversion', 'Offenheit'], c: 0 },
        { p: 'Wie viel wissenschaftliche Grundlage haben Tests, die in feste „Typen“ einordnen?', o: ['Wenig', 'Vollständige', 'So viel wie eine Blutuntersuchung', 'Kein Unterschied zu den Big Five'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'Der Geist in der Gruppe',
      teoria: [
        'Die Sozialpsychologie untersucht, wie andere beeinflussen, was wir denken und tun. In den Experimenten von Solomon Asch gaben viele Menschen eine eindeutig falsche Antwort über die Länge von Linien, nur weil die Gruppe sie gab (Konformität).',
        'In den 1960er-Jahren zeigte Stanley Milgram, dass viele Menschen den Befehlen einer Autorität gehorchten, obwohl sie glaubten, jemandem zu schaden. Der Zuschauereffekt erklärt: Je mehr Menschen einen Notfall sehen, desto unwahrscheinlicher hilft jemand, weil jeder darauf wartet, dass ein anderer handelt.',
        'Unser Denken hat Abkürzungen mit Verzerrungen: Der Bestätigungsfehler lässt uns suchen, was wir schon glauben, und der Attributionsfehler bringt uns dazu, bei anderen den Charakter und bei uns die Umstände verantwortlich zu machen. Sie zu kennen hilft, sie zu korrigieren.',
      ],
      ejemplo: {
        enunciado: 'Jemand bricht auf einer belebten Straße zusammen, und niemand geht hin. Was erklärt das, und was tust du?',
        pasos: [{ texto: 'Das ist der Zuschauereffekt: Die Verantwortung verteilt sich auf viele.' }, { texto: 'Um ihn zu durchbrechen, handle und bitte eine bestimmte Person um Hilfe: „Sie im blauen Hemd, rufen Sie den Notruf!“' }],
      },
      preguntas: [
        { p: 'Was zeigten die Experimente von Asch?', o: ['Gruppendruck kann uns eine falsche Antwort geben lassen', 'In Gruppen lässt das Sehen nach', 'Linien täuschen', 'Menschen sagen immer die Wahrheit'], c: 0 },
        { p: 'Was untersuchte Milgram?', o: ['Gehorsam gegenüber Autorität', 'Das Gedächtnis von Kindern', 'Träume', 'Farbwahrnehmung'], c: 0 },
        { p: 'Was ist der Zuschauereffekt?', o: ['Je mehr Zeugen, desto unwahrscheinlicher hilft jemand', 'In der Gruppe besser sehen', 'Im Theater klatschen', 'Schauspieler nachahmen'], c: 0 },
        { p: 'Was ist der Bestätigungsfehler?', o: ['Zu suchen, was bestätigt, was wir schon glauben', 'Einen Arzttermin bestätigen', 'An allem zweifeln', 'Sich an alles genau erinnern'], c: 0 },
        { p: 'Was ist Konformität?', o: ['Das eigene Tun oder Sagen der Gruppe anpassen', 'Gut gelaunt sein', 'Immer widersprechen', 'Einen Vertrag unterschreiben'], c: 0 },
        { p: 'Wie durchbricht man den Zuschauereffekt in einem Notfall?', o: ['Einer bestimmten Person Anweisungen geben', 'Warten, bis ein anderer handelt', 'Mit dem Handy filmen', 'Schnell weggehen'], c: 0 },
        { p: 'Der Attributionsfehler bringt uns dazu…', o: ['Bei anderen den Charakter und bei uns die Umstände verantwortlich zu machen', 'Immer uns selbst die Schuld zu geben', 'Nie zu urteilen', 'Daten falsch zu behalten'], c: 0 },
        { p: 'Wozu ist es gut, Denkfehler zu kennen?', o: ['Um sie zu erkennen und zu korrigieren', 'Um sie ganz loszuwerden', 'Zu nichts', 'Um alle zu manipulieren'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Gefühle',
      teoria: [
        'Gefühle sind schnelle Reaktionen, die den Körper aufs Handeln vorbereiten: Angst, um zu fliehen oder sich zu schützen, Wut, um Grenzen zu verteidigen, Traurigkeit, um Halt zu suchen und einen Verlust anzunehmen, Freude, um uns dem zu nähern, was uns guttut. Alle haben eine Funktion.',
        'Paul Ekman fand Grundgefühle (Freude, Traurigkeit, Angst, Wut, Ekel und Überraschung), deren Gesichtsausdrücke in sehr verschiedenen Kulturen erkannt werden. Ein Gefühl umfasst Veränderungen im Körper (Puls, Atmung), eine Art zu denken und einen Drang, etwas zu tun.',
        'Ein Gefühl zu regulieren heißt nicht, es zu unterdrücken: Es heißt, es zu benennen, zu verstehen, was es auslöst, und zu wählen, was man damit tut. Langsam atmen, die Situation anders betrachten (Neubewertung) und mit jemandem sprechen sind Strategien, die funktionieren.',
      ],
      ejemplo: {
        enunciado: 'Du ärgerst dich sehr, weil ein Freund zu spät kam. Wie könntest du diese Wut regulieren?',
        pasos: [{ texto: 'Benenne sie und atme langsam: Die Erregung zu senken hilft beim Denken.' }, { texto: 'Bewerte neu (hatte er vielleicht etwas Unvorhergesehenes?) und sag ihm dann ruhig, wie es dir ging.' }],
      },
      preguntas: [
        { p: 'Wozu dienen Gefühle?', o: ['Sie bereiten Körper und Geist aufs Handeln vor', 'Zu nichts', 'Nur um uns zu stören', 'Um besser zu schlafen'], c: 0 },
        { p: 'Welches ist nach Ekman ein Grundgefühl?', o: ['Ekel', 'Nostalgie', 'Nationalstolz', 'Langeweile'], c: 0 },
        { p: 'Was fand Ekman über Gesichtsausdrücke heraus?', o: ['Manche werden in sehr verschiedenen Kulturen erkannt', 'Jedes Land hat andere Gesichter', 'Niemand erkennt fremde Gefühle', 'Nur Erwachsene erkennen sie'], c: 0 },
        { p: 'Ein Gefühl zu regulieren heißt…', o: ['Es benennen, verstehen und wählen, was man tut', 'Es immer unterdrücken', 'Es für dich entscheiden lassen', 'So tun, als gäbe es es nicht'], c: 0 },
        { p: 'Welche Funktion hat Traurigkeit?', o: ['Halt suchen und einen Verlust annehmen', 'Keine', 'Andere angreifen', 'Vor Gefahr fliehen'], c: 0 },
        { p: 'Was heißt, eine Situation neu zu bewerten?', o: ['Sie aus einem anderen Blickwinkel sehen, um anders zu fühlen', 'Sie vergessen', 'Sie allen erzählen', 'Sie übertreiben'], c: 0 },
        { p: 'Was hilft, ein sehr starkes Gefühl zu beruhigen?', o: ['Langsam atmen', 'Lauter schreien', 'Schnell entscheiden', 'Den Atem anhalten'], c: 0 },
        { p: 'Was umfasst ein Gefühl?', o: ['Veränderungen im Körper, im Denken und einen Handlungsdrang', 'Nur einen Gedanken', 'Nur eine Geste', 'Nur eine Erinnerung'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stress und Angst',
      teoria: [
        'Stress ist die Antwort des Körpers auf eine Anforderung: Adrenalin und Cortisol steigen, das Herz schlägt schneller, der Geist wird wachsam. In kurzen Dosen hilft er, Leistung zu bringen; ist er stark und hält lange an, zehrt er an Schlaf, Stimmung, Verdauung und Abwehrkräften.',
        'Angst ist Sorge oder vorweggenommene Furcht vor etwas, das passieren könnte. Sie manchmal zu spüren ist normal; zum Problem wird sie, wenn sie unverhältnismäßig ist, wochenlang anhält und den Alltag beeinträchtigt.',
        'Am meisten hilft: gut schlafen, Sport treiben, langsam atmen, Probleme in kleine Schritte teilen, mit einer Vertrauensperson sprechen und Kaffee und Bildschirme begrenzen. Immer zu meiden, was Angst macht, erleichtert kurz, lässt die Angst auf Dauer aber wachsen.',
      ],
      ejemplo: {
        enunciado: 'Du hast in einer Woche eine Prüfung und kannst nicht schlafen, weil du daran denkst. Was könntest du tun?',
        pasos: [{ texto: 'Mach aus der Sorge einen Plan: Teile den Stoff in Teile und weise jedem Tag einen zu.' }, { texto: 'Achte auf Schlaf und Bewegung, und übe vor dem Schlafengehen langsames Atmen.' }],
      },
      preguntas: [
        { p: 'Welche Hormone steigen bei Stress?', o: ['Adrenalin und Cortisol', 'Insulin und Melatonin', 'Vitamin D', 'Keine'], c: 0 },
        { p: 'Ist Stress immer schlecht?', o: ['Nein: In kurzen Dosen hilft er, Leistung zu bringen', 'Ja, immer', 'Nur morgens', 'Nur bei Kindern'], c: 0 },
        { p: 'Was ist Angst?', o: ['Sorge oder vorweggenommene Furcht vor etwas, das passieren könnte', 'Eine Art Allergie', 'Vitaminmangel', 'Ein Gefühl der Freude'], c: 0 },
        { p: 'Wann wird Angst zum Problem?', o: ['Wenn sie unverhältnismäßig ist, anhält und den Alltag stört', 'Wenn sie einmal auftritt', 'Nie', 'Wenn es kalt ist'], c: 0 },
        { p: 'Was bewirkt es, immer zu meiden, was Angst macht?', o: ['Kurz Erleichterung, auf Dauer aber mehr Angst', 'Es heilt die Angst', 'Keine Wirkung', 'Besseren Schlaf'], c: 0 },
        { p: 'Was hilft, mit Stress umzugehen?', o: ['Gut schlafen, Sport treiben und Probleme aufteilen', 'Mehr Kaffee trinken', 'Sich von allen abschotten', 'Ohne Pause arbeiten'], c: 0 },
        { p: 'Woran kann chronischer Stress zehren?', o: ['An Schlaf, Stimmung und Abwehrkräften', 'Nur an den Haaren', 'An nichts', 'Nur an der Sehkraft'], c: 0 },
        { p: 'Wie macht man aus einer Sorge etwas Nützliches?', o: ['Einen Plan aus kleinen Schritten daraus machen', 'Die ganze Nacht grübeln', 'Das Problem ignorieren', 'Warten, bis es sich von selbst löst'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Seelische Gesundheit und Hilfe suchen',
      teoria: [
        'Seelische Gesundheit gehört zur Gesundheit: Sie heißt nicht nur, keine Störung zu haben, sondern mit Stress umgehen, arbeiten, Beziehungen pflegen und das Leben genießen zu können. Im Laufe des Lebens hat jeder vierte Mensch ein psychisches Problem; Depression und Angststörungen sind am häufigsten.',
        'Depression ist nicht „einen Tag traurig sein“: Es ist eine gedrückte Stimmung oder Interessenverlust über Wochen, mit Veränderungen bei Schlaf, Appetit und Energie. Sie ist behandelbar: mit Psychotherapie (etwa kognitiver Verhaltenstherapie) und in manchen Fällen mit Medikamenten, die eine Fachperson verordnet.',
        'Hilfe zu suchen ist ein Zeichen von Stärke, nicht von Schwäche. Spricht jemand davon, sich etwas anzutun oder nicht mehr leben zu wollen, nimm es ernst: Hör ohne Urteil zu, lass die Person nicht allein und hol fachliche Hilfe oder ruf den Notruf deines Landes. Geht es dir selbst so, erzähl es heute einer Vertrauensperson.',
      ],
      ejemplo: {
        enunciado: 'Eine Freundin hat seit Wochen zu nichts Lust, schläft schlecht und hat ihre Hobbys aufgegeben. Was kannst du tun?',
        pasos: [{ texto: 'Sag ihr liebevoll, was dir aufgefallen ist, und hör ihr zu, ohne zu urteilen oder zu belehren.' }, { texto: 'Ermutige sie, mit einer Fachperson zu sprechen, und biete an, sie bei der Suche nach Hilfe zu begleiten.' }],
      },
      preguntas: [
        { p: 'Was ist seelische Gesundheit?', o: ['Mit Stress umgehen, Beziehungen pflegen und das Leben genießen können, nicht nur keine Störung haben', 'Nie weinen', 'Immer glücklich sein', 'Ein gutes Gedächtnis haben'], c: 0 },
        { p: 'Welche psychischen Probleme sind am häufigsten?', o: ['Depression und Angststörungen', 'Völlige Amnesie', 'Angst vor Farben', 'Keines ist häufig'], c: 0 },
        { p: 'Was unterscheidet Depression von einem traurigen Tag?', o: ['Sie hält Wochen an und betrifft Schlaf, Appetit und Energie', 'Nichts, es ist dasselbe', 'Sie dauert nur eine Stunde', 'Man sieht sie immer im Gesicht'], c: 0 },
        { p: 'Ist Depression behandelbar?', o: ['Ja: mit Psychotherapie und manchmal Medikamenten', 'Nein, nie', 'Nur mit Willenskraft', 'Nur mit Urlaub'], c: 0 },
        { p: 'Was tun, wenn jemand sagt, er wolle sich etwas antun?', o: ['Es ernst nehmen, ihn nicht allein lassen und fachliche Hilfe holen', 'Das Thema wechseln', 'Denken, dass er übertreibt', 'Es geheim halten'], c: 0 },
        { p: 'Psychologische Hilfe zu suchen ist…', o: ['Ein Zeichen von Stärke und Selbstfürsorge', 'Ein Zeichen von Schwäche', 'Nur etwas für Extremfälle', 'Nutzlos'], c: 0 },
        { p: 'Wie kann man jemanden begleiten, dem es schlecht geht?', o: ['Ohne Urteil zuhören und ermutigen, Hilfe zu suchen', 'Sagen, dass es nicht so schlimm ist', 'Viele Ratschläge geben, ohne zuzuhören', 'Der Person ausweichen'], c: 0 },
        { p: 'Wie viele Menschen haben im Laufe des Lebens ungefähr ein psychisches Problem?', o: ['Jeder vierte', 'Jeder tausendste', 'Niemand', 'Alle, immer'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Wie wir wahrnehmen, aufmerksam sind und uns erinnern, und wie man das nutzt, um besser zu lernen: die nützlichste Psychologie fürs Lernen.',
      errores: [
        'Glauben, wir sähen die Wirklichkeit, wie sie ist: Das Gehirn deutet, was es wahrnimmt.',
        'Auf Wiederlesen und Markieren setzen: Erinnern zu üben wirkt viel besser.',
        'Meinen, das Gedächtnis zeichne wie eine Kamera auf: Es rekonstruiert und kann sich irren.',
      ],
      consejo: 'Schließ nach einer Lektion die Theorie und versuch, sie laut zu erklären: Das ist Abrufüben.',
    },
    desarrollo: {
      intro: 'Wie sich das Denken in der Kindheit aufbaut, was Persönlichkeit ist und wie andere uns beeinflussen.',
      errores: [
        'Persönlichkeitsmerkmale als Schubladen sehen: Sie sind kontinuierlich und ändern sich langsam.',
        'Glauben, man ließe sich von der Gruppe nicht beeinflussen: Experimente zeigen das Gegenteil.',
        'Meinen, Kinderspiel sei verlorene Zeit: So lernen Kinder.',
      ],
      consejo: 'Wenn du das nächste Mal jemanden beurteilst, frag dich, welche Umstände erklären könnten, was er getan hat.',
    },
    bienestar: {
      intro: 'Was Gefühle, Stress und Angst sind, wie man mit ihnen umgeht und wann man Hilfe suchen sollte. Das sind allgemeine Informationen: Sie ersetzen keine fachliche Begleitung.',
      errores: [
        'Ein Gefühl zu regulieren mit es zu unterdrücken verwechseln.',
        'Immer meiden, was Angst macht: Es erleichtert kurz, aber die Angst wächst.',
        'Denken, Hilfe zu suchen sei etwas für Schwache: Es ist eine Form der Selbstfürsorge.',
      ],
      consejo: 'Wenn es dir oder jemandem in deiner Nähe schlecht geht, ist es der erste Schritt, heute mit einer Vertrauensperson oder einer Fachperson darüber zu sprechen.',
    },
  },
}
