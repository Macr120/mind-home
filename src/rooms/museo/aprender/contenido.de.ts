import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'Die Antike',
    moderna: 'Neuzeit und Zeitgeschichte',
    patrimonio: 'Kulturerbe und Erinnerung',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'Die ersten Hochkulturen',
      teoria: [
        'Vor etwa 11 000 Jahren begannen die Menschen im Fruchtbaren Halbmond (zwischen Euphrat und Tigris, dem Nil und der Levante), Felder zu bestellen und Tiere zu halten: So entstanden Dörfer und, dank der Überschüsse, Städte.',
        'In Mesopotamien erfanden die Sumerer um 3200 v. Chr. die Keilschrift auf Tontafeln. Babylon hinterließ eine der ersten Gesetzessammlungen, die des Hammurabi.',
        'In Ägypten ernährten der Nil und seine Überschwemmungen ein Reich, das von Pharaonen regiert wurde, mit Hieroglyphenschrift und Pyramiden als Königsgräbern.',
      ],
      ejemplo: {
        enunciado: 'Warum entstehen die ersten Hochkulturen an großen Flüssen?',
        pasos: [{ texto: 'Flüsse liefern Wasser zum Bewässern und mit jeder Flut fruchtbaren Boden.' }, { texto: 'Mehr Nahrung ermöglicht mehr Menschen, Städte und Berufe jenseits der Landwirtschaft.' }],
      },
      preguntas: [
        { p: 'Welches Volk erfand die Keilschrift?', o: ['Die Sumerer', 'Die Ägypter', 'Die Griechen', 'Die Phönizier'], c: 0 },
        { p: 'Zwischen welchen Flüssen lag Mesopotamien?', o: ['Euphrat und Tigris', 'Nil und Jordan', 'Indus und Ganges', 'Donau und Rhein'], c: 0, x: 'Mesopotamien bedeutet „zwischen den Flüssen“.' },
        { p: 'Was war der Codex Hammurabi?', o: ['Eine der ersten schriftlichen Gesetzessammlungen', 'Ein ägyptischer Kalender', 'Ein griechisches Epos', 'Eine Karte Babylons'], c: 0 },
        { p: 'Wozu wurden die Pyramiden von Gizeh gebaut?', o: ['Als Gräber von Pharaonen', 'Als griechische Tempel', 'Als Kornspeicher', 'Als römische Sternwarten'], c: 0 },
        { p: 'Welche Veränderung ermöglichte die ersten Städte?', o: ['Die Landwirtschaft', 'Der Buchdruck', 'Das Wasserrad', 'Das Papiergeld'], c: 0 },
      ],
      fechas: [
        { t: 'Erste Bauerndörfer im Fruchtbaren Halbmond', a: -9000 },
        { t: 'Keilschrift in Sumer', a: -3200 },
        { t: 'Große Pyramide von Gizeh', a: -2560 },
        { t: 'Codex Hammurabi', a: -1754 },
        { t: 'Herrschaft Tutanchamuns', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'Das antike Griechenland',
      teoria: [
        'Griechenland war kein Staat, sondern viele unabhängige Stadtstaaten (Poleis) wie Athen und Sparta, die Sprache, Götter und die Olympischen Spiele teilten.',
        'Athen erfand die Demokratie: Männliche Bürger stimmten in der Volksversammlung über Gesetze ab (Frauen, Sklaven und Fremde waren ausgeschlossen). Dort dachten Sokrates, Platon und Aristoteles, die Begründer der westlichen Philosophie.',
        'Alexander der Große, König von Makedonien, eroberte das Gebiet von Griechenland bis Indien und verbreitete die griechische Kultur im Orient: der Hellenismus.',
      ],
      ejemplo: {
        enunciado: 'Worin gleicht die athenische Demokratie der heutigen, worin nicht?',
        pasos: [{ texto: 'Gleich: Über Gesetze wird abgestimmt.' }, { texto: 'Anders: Man stimmte direkt ab, und nur eine Minderheit der Bevölkerung durfte es.' }],
      },
      preguntas: [
        { p: 'Was war eine Polis?', o: ['Ein unabhängiger Stadtstaat', 'Ein Tempel', 'Ein Schiffstyp', 'Ein Heer'], c: 0 },
        { p: 'Welche griechische Stadt ist die Wiege der Demokratie?', o: ['Athen', 'Sparta', 'Troja', 'Korinth'], c: 0 },
        { p: 'Wer war der Lehrer Alexanders des Großen?', o: ['Aristoteles', 'Sokrates', 'Homer', 'Pythagoras'], c: 0 },
        { p: 'Wer durfte im klassischen Athen NICHT wählen?', o: ['Frauen, Sklaven und Fremde', 'Nur Sklaven', 'Soldaten', 'Menschen über 40'], c: 0 },
        { p: 'Wem werden die Ilias und die Odyssee zugeschrieben?', o: ['Homer', 'Platon', 'Herodot', 'Sophokles'], c: 0 },
      ],
      fechas: [
        { t: 'Erste Olympische Spiele', a: -776 },
        { t: 'Demokratische Reformen des Kleisthenes in Athen', a: -508 },
        { t: 'Schlacht bei Marathon', a: -490 },
        { t: 'Tod des Sokrates', a: -399 },
        { t: 'Tod Alexanders des Großen', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Rom',
      teoria: [
        'Der Sage nach gründete Romulus Rom im Jahr 753 v. Chr. Es war ein Königreich, dann eine Republik (regiert von Konsuln und dem Senat) und ab Augustus ein Kaiserreich.',
        'Rom beherrschte das gesamte Mittelmeer und hinterließ das Latein (Mutter des Spanischen, Französischen, Italienischen…), das römische Recht, Straßen, Aquädukte und Städte in ganz Europa.',
        '395 wurde das Reich geteilt. Das Weströmische fiel 476; das Oströmische (Byzanz) bestand bis 1453.',
      ],
      ejemplo: {
        enunciado: 'Warum nennt man Französisch eine romanische Sprache?',
        pasos: [{ texto: 'Es stammt vom Latein, das die Römer in Gallien sprachen.' }, { texto: '„Romanisch“ heißt „nach Art Roms“.' }],
      },
      preguntas: [
        { p: 'Wer war der erste römische Kaiser?', o: ['Augustus', 'Julius Caesar', 'Nero', 'Konstantin'], c: 0, x: 'Julius Caesar war Diktator, aber nie Kaiser.' },
        { p: 'Welche Sprache sprachen die Römer?', o: ['Latein', 'Griechisch', 'Italienisch', 'Etruskisch'], c: 0 },
        { p: 'Welche Stadt begrub der Vesuv im Jahr 79?', o: ['Pompeji', 'Rom', 'Karthago', 'Athen'], c: 0 },
        { p: 'Welches Gremium hatte in der Römischen Republik viel Macht?', o: ['Der Senat', 'Der Pharao', 'Die Volksversammlung Spartas', 'Das englische Parlament'], c: 0 },
        { p: 'Welcher Teil des Reiches bestand bis 1453?', o: ['Der östliche (Byzanz)', 'Der westliche', 'Hispanien', 'Keiner'], c: 0 },
      ],
      fechas: [
        { t: 'Sagenhafte Gründung Roms', a: -753 },
        { t: 'Die Römische Republik entsteht', a: -509 },
        { t: 'Ermordung Julius Caesars', a: -44 },
        { t: 'Der Vesuv begräbt Pompeji', a: 79 },
        { t: 'Untergang des Weströmischen Reiches', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'Die Hochkulturen Amerikas',
      teoria: [
        'In Mesoamerika waren die Olmeken eine der ersten komplexen Kulturen. Es folgten Teotihuacan, die Maya —mit eigener Schrift, einem sehr genauen Kalender und der Null— und im 14. Jahrhundert die Mexica, die Tenochtitlan auf einer Insel im Texcoco-See gründeten.',
        'In den Anden schufen die Inka das größte Reich Amerikas, verbunden durch Tausende Kilometer Wege, mit Cusco als Hauptstadt und Städten wie Machu Picchu.',
        'Die Ankunft der Europäer ab 1492 brachte Eroberung, Seuchen, die die Bevölkerung dezimierten, und einen Austausch von Pflanzen, Tieren und Kulturen zwischen den Kontinenten.',
      ],
      ejemplo: {
        enunciado: 'Welche Produkte aus Amerika veränderten die Ernährung der Welt?',
        pasos: [{ texto: 'Mais, Kartoffel, Tomate, Kakao und Chili.' }, { texto: 'Sie gelangten im sogenannten Kolumbianischen Austausch nach Europa, Afrika und Asien.' }],
      },
      preguntas: [
        { p: 'Welche Kultur nutzte die Null und einen sehr genauen Kalender?', o: ['Die Maya', 'Die Inka', 'Die Olmeken', 'Die Guaraní'], c: 0 },
        { p: 'Wo gründeten die Mexica Tenochtitlan?', o: ['Auf einer Insel im Texcoco-See', 'Auf der Halbinsel Yucatán', 'In den Anden', 'An der Pazifikküste'], c: 0 },
        { p: 'Was war die Hauptstadt des Inkareichs?', o: ['Cusco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Welches dieser Lebensmittel stammt aus Amerika?', o: ['Kakao', 'Weizen', 'Reis', 'Zuckerrohr'], c: 0 },
        { p: 'Was hielt das Inkareich zusammen?', o: ['Ein Wegenetz', 'Ein großer schiffbarer Fluss', 'Eine Steinmauer', 'Eine Eisenbahn'], c: 0 },
      ],
      fechas: [
        { t: 'Blütezeit der Olmeken', a: -1200 },
        { t: 'Beginn der klassischen Maya-Zeit', a: 250 },
        { t: 'Gründung Tenochtitlans', a: 1325 },
        { t: 'Bau von Machu Picchu', a: 1450 },
        { t: 'Fall Tenochtitlans', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renaissance und Entdeckungsfahrten',
      teoria: [
        'Im 15. und 16. Jahrhundert, erst in Italien und dann in ganz Europa, besann man sich wieder auf Griechenland und Rom: Der Humanismus stellte den Menschen in den Mittelpunkt. Leonardo da Vinci, Michelangelo und Raffael sind seine großen Künstler.',
        'Gutenbergs Buchdruck (um 1450) machte Bücher billiger und beschleunigte die Verbreitung von Ideen, auch die Luthers, der 1517 die Reformation begann.',
        'Portugal und Kastilien suchten Seewege nach Asien: Kolumbus erreichte 1492 Amerika, und die Expedition von Magellan und Elcano umsegelte als erste die Welt.',
      ],
      ejemplo: {
        enunciado: 'Warum half der Buchdruck der Reformation?',
        pasos: [{ texto: 'Luthers Schriften wurden in wenigen Wochen tausendfach gedruckt.' }, { texto: 'Vorher dauerte das Abschreiben eines Buches Monate.' }],
      },
      preguntas: [
        { p: 'Wer malte die Mona Lisa?', o: ['Leonardo da Vinci', 'Michelangelo', 'Raffael', 'Botticelli'], c: 0 },
        { p: 'Welche Erfindung Gutenbergs veränderte die Verbreitung von Wissen?', o: ['Der Buchdruck mit beweglichen Lettern', 'Das Fernrohr', 'Der Kompass', 'Die mechanische Uhr'], c: 0 },
        { p: 'Wer begann die Reformation?', o: ['Martin Luther', 'Johannes Calvin', 'Erasmus', 'Heinrich VIII.'], c: 0 },
        { p: 'Welche Expedition umsegelte als erste die Welt?', o: ['Die von Magellan und Elcano', 'Die von Kolumbus', 'Die von Vasco da Gama', 'Die von Marco Polo'], c: 0 },
        { p: 'Was stellte der Humanismus in den Mittelpunkt?', o: ['Den Menschen', 'Die Kirche', 'Den König', 'Die wilde Natur'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg druckt mit beweglichen Lettern', a: 1450 },
        { t: 'Fall Konstantinopels', a: 1453 },
        { t: 'Kolumbus erreicht Amerika', a: 1492 },
        { t: 'Luther veröffentlicht seine 95 Thesen', a: 1517 },
        { t: 'Ende der ersten Weltumsegelung', a: 1522 },
        { t: 'Kopernikus veröffentlicht, dass die Erde um die Sonne kreist', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'Das Zeitalter der Revolutionen',
      teoria: [
        'Die Aufklärung (18. Jahrhundert) verteidigte Vernunft, Freiheit und Gewaltenteilung gegen die absolute Monarchie. Ihre Ideen inspirierten die Unabhängigkeit der USA (1776) und die Französische Revolution (1789) mit ihrem Motto „Freiheit, Gleichheit, Brüderlichkeit“.',
        'Zwischen 1810 und 1825 wurde fast ganz Spanisch-Amerika von Spanien unabhängig.',
        'Zur gleichen Zeit begann in Großbritannien die Industrielle Revolution: Dampfmaschine, Fabriken und Eisenbahn veränderten Arbeit und Städte.',
      ],
      ejemplo: {
        enunciado: 'Was haben die Unabhängigkeit der USA und die Französische Revolution gemeinsam?',
        pasos: [{ texto: 'Beide stützen sich auf die Ideen der Aufklärung.' }, { texto: 'Sie lehnen die absolute Macht eines Königs ab und verkünden Bürgerrechte.' }],
      },
      preguntas: [
        { p: 'Welches Ereignis gilt als Beginn der Französischen Revolution?', o: ['Der Sturm auf die Bastille', 'Die Krönung Napoleons', 'Die Schlacht bei Waterloo', 'Der Tod Ludwigs XIV.'], c: 0 },
        { p: 'Wo begann die Industrielle Revolution?', o: ['In Großbritannien', 'In Frankreich', 'In den USA', 'In Deutschland'], c: 0 },
        { p: 'Wer schlug die Gewaltenteilung vor?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoleon'], c: 0 },
        { p: 'Welche Bewegung des 18. Jahrhunderts verteidigte die Vernunft gegen die Tradition?', o: ['Die Aufklärung', 'Die Renaissance', 'Die Romantik', 'Die Gegenreformation'], c: 0 },
        { p: 'Welche Erfindung trieb die ersten Fabriken an?', o: ['Die Dampfmaschine', 'Der Elektromotor', 'Der Benzinmotor', 'Die Kernenergie'], c: 0 },
      ],
      fechas: [
        { t: 'Watt patentiert seine Dampfmaschine', a: 1769 },
        { t: 'Unabhängigkeit der Vereinigten Staaten', a: 1776 },
        { t: 'Sturm auf die Bastille', a: 1789 },
        { t: 'Grito de Dolores: Beginn der Unabhängigkeit Mexikos', a: 1810 },
        { t: 'Brasilien schafft die Sklaverei ab', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'Das 20. Jahrhundert',
      teoria: [
        'Zwei Weltkriege (1914–1918 und 1939–1945) prägten das Jahrhundert. Der zweite, mit dem Holocaust und den Atombomben, führte 1945 zur Gründung der UNO.',
        'Danach kam der Kalte Krieg zwischen den USA und der Sowjetunion: Wettrüsten und Wettlauf ins All, der 1969 Menschen auf den Mond brachte. Er endete mit dem Fall der Berliner Mauer (1989) und dem Ende der UdSSR (1991).',
        'Es war auch das Jahrhundert der Entkolonialisierung Afrikas und Asiens, des Frauenwahlrechts, der Bürgerrechte und der Geburt des Internets.',
      ],
      ejemplo: {
        enunciado: 'Warum hieß der Kalte Krieg „kalt“?',
        pasos: [{ texto: 'Die beiden Supermächte kämpften nie direkt gegeneinander.' }, { texto: 'Sie konkurrierten mit Waffen, Spionage, Propaganda und Kriegen in anderen Ländern.' }],
      },
      preguntas: [
        { p: 'Welche Organisation wurde 1945 gegründet, um einen weiteren Weltkrieg zu verhindern?', o: ['Die UNO', 'Die NATO', 'Die Europäische Union', 'Der Völkerbund'], c: 0, x: 'Der Völkerbund war der von 1919, und er scheiterte.' },
        { p: 'Wer betrat als erster Mensch den Mond?', o: ['Neil Armstrong', 'Juri Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin flog als Erster ins All (1961).' },
        { p: 'Wofür stand der Fall der Berliner Mauer?', o: ['Das Ende des Kalten Krieges', 'Den Beginn des Zweiten Weltkriegs', 'Die Gründung der UNO', 'Die Mondlandung'], c: 0 },
        { p: 'Welches Ereignis löste den Ersten Weltkrieg aus?', o: ['Das Attentat auf Erzherzog Franz Ferdinand', 'Der Überfall auf Polen', 'Der Angriff auf Pearl Harbor', 'Die Russische Revolution'], c: 0, x: 'Der Überfall auf Polen eröffnete den Zweiten.' },
        { p: 'Zwischen welchen Mächten verlief der Kalte Krieg?', o: ['USA und Sowjetunion', 'Deutschland und Frankreich', 'China und Japan', 'Großbritannien und Spanien'], c: 0 },
      ],
      fechas: [
        { t: 'Beginn der Mexikanischen Revolution', a: 1910 },
        { t: 'Beginn des Ersten Weltkriegs', a: 1914 },
        { t: 'Russische Revolution', a: 1917 },
        { t: 'Beginn des Zweiten Weltkriegs', a: 1939 },
        { t: 'Mondlandung', a: 1969 },
        { t: 'Fall der Berliner Mauer', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Wie Geschichte entsteht',
      teoria: [
        'Geschichte wird aus Quellen rekonstruiert. Primärquellen stammen aus der Zeit selbst (ein Brief, eine Münze, ein Foto, ein Tagebuch); Sekundärquellen wurden später auf ihrer Grundlage geschrieben (ein Schulbuch, eine Dokumentation).',
        'Jede Quelle hat einen Urheber mit Interessen: Man fragt, wer sie wann und für wen gemacht hat und was sie verschweigt. Mehrere Quellen zu vergleichen ist die Grundlage des Handwerks.',
        'Die Archäologie untersucht materielle Überreste und datiert sie mit Methoden wie der C14-Methode; Museen bewahren sie und erklären sie der Öffentlichkeit.',
      ],
      ejemplo: {
        enunciado: 'Eine Zeitung von 1810, die über den Grito de Dolores berichtet – welche Quelle ist das?',
        pasos: [{ texto: 'Sie stammt aus derselben Zeit wie das Ereignis.' }, { texto: 'Sie ist eine Primärquelle, auch wenn man ihre Sichtweise mitlesen muss.' }],
      },
      preguntas: [
        { p: 'Welche ist eine Primärquelle zur Französischen Revolution?', o: ['Ein 1789 in Paris geschriebener Brief', 'Ein aktuelles Schulbuch', 'Ein Film von 2010', 'Ein Wikipedia-Artikel'], c: 0 },
        { p: 'Wozu dient die C14-Methode?', o: ['Zur Datierung organischer Überreste', 'Zum Reinigen von Gemälden', 'Zum Übersetzen von Inschriften', 'Zum Messen der Höhe eines Gebäudes'], c: 0 },
        { p: 'Quellen vergleichen heißt…', o: ['prüfen, worin sie übereinstimmen und worin nicht', 'die älteste behalten', 'die längste abschreiben', 'die unliebsamen verwerfen'], c: 0 },
        { p: 'Welche Wissenschaft erforscht die Vergangenheit über materielle Überreste?', o: ['Die Archäologie', 'Die Astrologie', 'Die Geologie', 'Die Philologie'], c: 0 },
        { p: 'Eine Dokumentation über die Maya von 2020 ist eine … Quelle', o: ['Sekundäre', 'Primäre', 'Archäologische', 'Mündliche'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mythen und Götter',
      teoria: [
        'Mythen sind Erzählungen, die den Ursprung der Welt, der Götter und der Bräuche eines Volkes erklären. Sie wollen keine Geschichtsschreibung sein: Sie vermitteln Werte und eine Sicht auf die Welt.',
        'Jede Kultur hatte ihr Pantheon: Zeus und die Olympier in Griechenland (Jupiter in Rom), Re und Osiris in Ägypten, Odin und Thor bei den Germanen, Quetzalcoatl und Huitzilopochtli in Mesoamerika.',
        'Viele Mythen teilen Muster: die Sintflut, der Held, der in die Unterwelt hinabsteigt, die Schöpfung aus dem Chaos.',
      ],
      ejemplo: {
        enunciado: 'Was erklärt der Mythos von Prometheus?',
        pasos: [{ texto: 'Prometheus stiehlt den Göttern das Feuer und gibt es den Menschen.' }, { texto: 'Er erklärt den Ursprung der Technik und die Strafe für den Trotz gegen die Götter.' }],
      },
      preguntas: [
        { p: 'Wer war der König der griechischen Götter?', o: ['Zeus', 'Apollon', 'Poseidon', 'Hades'], c: 0 },
        { p: 'Unter welchem Namen kannten die Römer Zeus?', o: ['Jupiter', 'Mars', 'Neptun', 'Saturn'], c: 0 },
        { p: 'Welcher mesoamerikanische Gott war die „Gefiederte Schlange“?', o: ['Quetzalcoatl', 'Tlaloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'Die Maya nannten ihn Kukulkan.' },
        { p: 'Welcher nordische Gott trägt einen Hammer?', o: ['Thor', 'Odin', 'Loki', 'Freyr'], c: 0 },
        { p: 'Wozu dienten Mythen?', o: ['Die Welt zu erklären und Werte weiterzugeben', 'Genaue Daten festzuhalten', 'Steuern einzutreiben', 'Gesetze zu schreiben'], c: 0 },
      ],
    },
  },
}
