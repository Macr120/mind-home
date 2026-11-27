import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Wörter und Sätze',
    literatura: 'Literatur',
    comunicacion: 'Kommunikation und Argumentation',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Die Wortarten',
      teoria: [
        'Wörter lassen sich nach ihrer Aufgabe im Satz in Wortarten einteilen. Das Nomen (Substantiv) bezeichnet Lebewesen, Dinge oder Ideen (Hund, Stadt, Freude); das Verb drückt Handlungen, Zustände oder Vorgänge aus (laufen, sein, wachsen); das Adjektiv sagt, wie etwas ist (groß, rot, freundlich).',
        'Das Adverb bestimmt ein Verb, ein Adjektiv oder ein anderes Adverb näher und gibt meist Art und Weise, Zeit, Ort oder Grad an (gern, gestern, hier, sehr). Das Pronomen steht für ein Nomen, damit man es nicht wiederholen muss (sie, wir, dies).',
        'Präpositionen (in, mit, von) und Konjunktionen (und, aber, weil) verbinden Wörter und Sätze. Ein Wort kann je nach Gebrauch die Wortart wechseln: In „das Singen“ wird ein Verb zum Nomen.',
      ],
      ejemplo: {
        enunciado: 'Welche Wortart hat jedes Wort in „Das neugierige Mädchen las gestern ein Buch“?',
        pasos: [
          { texto: '„Mädchen“ und „Buch“ sind Nomen; „neugierige“ ist ein Adjektiv, das sagt, wie das Mädchen ist.' },
          { texto: '„las“ ist das Verb und „gestern“ ein Adverb der Zeit; „das“ und „ein“ sind Artikel (Begleiter).' },
        ],
      },
      preguntas: [
        { p: 'Welche Wortart bezeichnet Lebewesen, Dinge oder Ideen?', o: ['Das Nomen', 'Das Verb', 'Das Adverb', 'Die Präposition'], c: 0 },
        { p: 'Was drückt das Verb aus?', o: ['Handlungen, Zustände oder Vorgänge', 'Wie ein Gegenstand ist', 'Einen genauen Ort', 'Die Verbindung zweier Sätze'], c: 0 },
        { p: 'Was ist „riesiges“ in „ein riesiges Haus“?', o: ['Ein Adjektiv', 'Ein Verb', 'Ein Pronomen', 'Eine Konjunktion'], c: 0 },
        { p: 'Was macht ein Pronomen?', o: ['Es steht für ein Nomen', 'Es beschreibt eine Handlung', 'Es verbindet zwei Sätze', 'Es gibt eine genaue Menge an'], c: 0 },
        { p: 'Was ist „sehr“ in „Sie singt sehr gern“?', o: ['Ein Adverb', 'Ein Nomen', 'Ein Adjektiv', 'Ein Verb'], c: 0, x: '„sehr“ bestimmt ein anderes Adverb („gern“) näher – das kann nur ein Adverb.' },
        { p: 'Wozu dienen Konjunktionen wie „und“, „aber“ oder „weil“?', o: ['Sie verbinden Wörter oder Sätze', 'Sie benennen Gegenstände', 'Sie drücken Handlungen aus', 'Sie geben einen Ort an'], c: 0 },
        { p: 'Welches dieser Wörter ist ein abstraktes Nomen?', o: ['Freude', 'Tisch', 'Laufen', 'Blau'], c: 0, x: 'Es bezeichnet eine Idee oder ein Gefühl, etwas, das man nicht anfassen kann.' },
        { p: 'Kann ein Wort je nach Gebrauch die Wortart wechseln?', o: ['Ja, zum Beispiel ein Verb, das als Nomen gebraucht wird', 'Nein, nie', 'Nur in Gedichten', 'Nur bei Zahlen'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'Der Satz: Subjekt und Prädikat',
      teoria: [
        'Der Satz ist die kleinste Einheit mit einem vollständigen Sinn. Meist hat er zwei Kernteile: das Subjekt, über das etwas gesagt wird, und das Prädikat, das aussagt, was es tut oder was mit ihm geschieht. Das Prädikat ist das Verb (oft mehrteilig: „hat geschickt“), und es richtet sich in Person und Zahl nach dem Subjekt.',
        'Dazu kommen Satzglieder, die das Prädikat ergänzen: Das Akkusativobjekt (Wen oder was?) ist meist das Ziel der Handlung („Ich kaufte Brot“), das Dativobjekt (Wem?) nennt, für wen oder an wen etwas geht („Ich gab Ana ein Buch“), und die adverbialen Bestimmungen sagen, wann, wo, wie oder warum („gestern“, „zu Hause“).',
        'Ein einfacher Satz hat ein einziges gebeugtes Verb; ein zusammengesetzter Satz hat zwei oder mehr, verbunden durch Konjunktionen oder Satzzeichen. Sprachen wie Spanisch oder Italienisch können das Subjekt weglassen, weil die Verbendung es zeigt. Im Deutschen steht es fast immer; die wichtigste Ausnahme ist der Imperativ, bei dem „du“ mitgedacht wird: „Mach die Tür zu!“',
      ],
      ejemplo: {
        enunciado: 'Bestimme die Satzglieder: „Mein Bruder schickte seiner Oma am Montag einen Brief.“',
        pasos: [
          { texto: 'Subjekt: „Mein Bruder“ (Wer schickte?). Prädikat: das Verb „schickte“.' },
          { texto: 'Akkusativobjekt: „einen Brief“; Dativobjekt: „seiner Oma“; adverbiale Bestimmung der Zeit: „am Montag“.' },
        ],
      },
      preguntas: [
        { p: 'Was ist das Subjekt eines Satzes?', o: ['Das, worüber etwas gesagt wird', 'Das, was über das Subjekt gesagt wird', 'Der Ort der Handlung', 'Die Zeitform'], c: 0 },
        { p: 'Welche Wortart bildet das Prädikat?', o: ['Das Verb', 'Das Nomen', 'Das Adjektiv', 'Der Artikel'], c: 0 },
        { p: 'Welches Satzglied ist „Brot“ in „Ich kaufte Brot“?', o: ['Akkusativobjekt', 'Subjekt', 'Dativobjekt', 'Adverbiale Bestimmung des Ortes'], c: 0 },
        { p: 'Was geben adverbiale Bestimmungen an?', o: ['Wann, wo, wie oder warum', 'Wer die Handlung ausführt', 'Was die Handlung betrifft', 'Das Geschlecht eines Wortes'], c: 0 },
        { p: 'Was ist „Luis“ in „Ich gab Luis ein Geschenk“?', o: ['Dativobjekt', 'Akkusativobjekt', 'Subjekt', 'Prädikativ'], c: 0 },
        { p: 'Wie viele gebeugte Verben hat ein einfacher Satz?', o: ['Eins', 'Keins', 'Zwei', 'Drei oder mehr'], c: 0 },
        { p: 'Wo ist das Subjekt in „Mach die Tür zu!“?', o: ['Es wird mitgedacht: „du“', 'Es ist „Tür“', 'Das ist kein Satz', 'Es ist „mach“'], c: 0 },
        { p: 'Subjekt und Verb stimmen überein in…', o: ['Person und Zahl', 'Farbe und Größe', 'Zeit und Ort', 'Länge'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'Die Bedeutung der Wörter',
      teoria: [
        'Die Semantik untersucht die Bedeutung. Synonyme bedeuten dasselbe oder fast dasselbe (anfangen, beginnen); Antonyme das Gegenteil (kalt, heiß). Ein mehrdeutiges (polysemes) Wort hat mehrere verwandte Bedeutungen (die „Birne“ als Obst und als Glühbirne), während Homonyme gleich klingen, aber nichts miteinander zu tun haben („Lerche“ und „Lärche“).',
        'Die Denotation ist die sachliche Bedeutung eines Wortes; die Konnotation das, was es mitschwingen lässt. „Haus“ und „Zuhause“ bezeichnen fast dasselbe, aber „Zuhause“ klingt nach Wärme und Familie.',
        'Die Pragmatik untersucht die Bedeutung im Kontext. „Hast du die Uhrzeit?“ fragt nicht, ob du eine Uhr besitzt, sondern wie spät es ist. Ironie sagt das Gegenteil dessen, was man meint, und man versteht sie nur durch Kontext und Tonfall.',
      ],
      ejemplo: {
        enunciado: 'Jemand kommt klatschnass herein und sagt: „Was für ein herrlicher Tag!“ Was meint er?',
        pasos: [
          { texto: 'Wörtlich lobt er den Tag, aber der Kontext (er ist durchnässt) widerspricht dem.' },
          { texto: 'Das ist Ironie: Er meint, dass der Tag schlecht ist. Das erklärt die Pragmatik, nicht das Wörterbuch.' },
        ],
      },
      preguntas: [
        { p: 'Was sind Synonyme?', o: ['Wörter mit gleicher oder ähnlicher Bedeutung', 'Wörter mit gegensätzlicher Bedeutung', 'Wörter, die gleich klingen', 'Wörter aus einer anderen Sprache'], c: 0 },
        { p: 'Was ist ein Antonym von „öffnen“?', o: ['Schließen', 'Aufmachen', 'Beginnen', 'Zerbrechen'], c: 0 },
        { p: 'Ein Wort mit mehreren verwandten Bedeutungen ist…', o: ['Polysem', 'Ein Synonym', 'Ein Antonym', 'Ein Fremdwort'], c: 0 },
        { p: 'Was ist die Konnotation?', o: ['Das, was ein Wort mitschwingen lässt', 'Seine Wörterbuchbedeutung', 'Seine Buchstabenzahl', 'Seine Herkunft'], c: 0 },
        { p: 'Was untersucht die Pragmatik?', o: ['Die Bedeutung im Kontext', 'Die Laute einer Sprache', 'Die Wortstellung', 'Die Rechtschreibung'], c: 0 },
        { p: 'Was wird bei „Kannst du mir das Salz geben?“ erwartet?', o: ['Dass du das Salz reichst, nicht dass du „ja, kann ich“ antwortest', 'Dass du erklärst, was Salz ist', 'Dass du sagst, ob du Salz magst', 'Nichts'], c: 0, x: 'Es ist eine Bitte in Form einer Frage: Den Sinn gibt der Kontext.' },
        { p: 'Das Gegenteil dessen sagen, was man meint, damit es verstanden wird, ist…', o: ['Ironie', 'Synonymie', 'Eine Definition', 'Eine Übersetzung'], c: 0 },
        { p: '„Haus“ und „Zuhause“ unterscheiden sich vor allem in…', o: ['Der Konnotation', 'Der Denotation', 'Der Wortart', 'Der Zahl'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Die literarischen Gattungen',
      teoria: [
        'Traditionell teilt man die Literatur in drei große Gattungen ein. Die Epik erzählt eine Geschichte durch einen Erzähler (Roman, Kurzgeschichte, Epos); die Lyrik drückt Gefühle und Stimmungen aus, fast immer in Versen (Gedicht, Ode, Sonett); die Dramatik stellt die Handlung im Dialog der Figuren dar und ist für die Bühne gedacht.',
        'Heute nennt man oft noch den Essay: einen Prosatext, in dem der Autor in persönlichem Stil über ein Thema nachdenkt. Verse sind in Zeilen mit Rhythmus und manchmal Reim gegliedert; Prosa läuft über die ganze Zeile.',
        'Jede Erzählung hat einen Erzähler, der nicht der Autor ist. Er kann in der Ich-Form erzählen, als Hauptfigur oder Zeuge, oder in der Er-/Sie-Form; der allwissende Erzähler weiß alles, sogar was die Figuren denken. Die Reihenfolge der Ereignisse lässt sich durch Rückblenden (Analepsen) oder Vorausdeutungen verändern.',
      ],
      ejemplo: {
        enunciado: 'Ein Text beginnt: „An jenem Morgen ahnte ich nicht, dass sich mein Leben ändern würde.“ Welche Gattung, welcher Erzähler?',
        pasos: [
          { texto: 'Er erzählt eine Geschichte: Das ist Epik.' },
          { texto: 'Er sagt „ich“, und der Erzählende erlebt die Ereignisse selbst: Ich-Erzähler als Hauptfigur.' },
        ],
      },
      preguntas: [
        { p: 'Welche Gattung drückt vor allem Gefühle aus, oft in Versen?', o: ['Die Lyrik', 'Die Epik', 'Die Dramatik', 'Der Journalismus'], c: 0 },
        { p: 'Welche Gattung ist für die Aufführung gedacht?', o: ['Die Dramatik', 'Die Lyrik', 'Der Essay', 'Der Roman'], c: 0 },
        { p: 'Roman und Kurzgeschichte gehören zur…', o: ['Epik', 'Lyrik', 'Dramatik', 'Rhetorik'], c: 0 },
        { p: 'Was ist ein Essay?', o: ['Ein Prosatext, der über ein Thema nachdenkt', 'Ein Gedicht mit vierzehn Versen', 'Ein kurzes Theaterstück', 'Eine Nachricht'], c: 0 },
        { p: 'Ist der Erzähler dasselbe wie der Autor?', o: ['Nein, er ist eine vom Autor erfundene Stimme', 'Ja, immer', 'Nur in Romanen', 'Nur in der Ich-Form'], c: 0 },
        { p: 'Was weiß der allwissende Erzähler?', o: ['Alles, sogar was die Figuren denken', 'Nur das, was er sieht', 'Nichts über das Ende', 'Nur sein eigenes Leben'], c: 0 },
        { p: 'Was ist eine Analepse?', o: ['Ein Rücksprung in der Zeit der Handlung', 'Ein Reim', 'Eine Art Theater', 'Das Ende einer Geschichte'], c: 0 },
        { p: 'Was unterscheidet Verse von Prosa?', o: ['Sie sind in rhythmische Zeilen gegliedert', 'Sie sind immer länger', 'Sie haben keine Wörter', 'Sie kommen nur in Nachrichten vor'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Stilmittel',
      teoria: [
        'Stilmittel (oder rhetorische Figuren) setzen Sprache besonders ein, um sie schöner oder ausdrucksstärker zu machen. Der Vergleich verbindet zwei Dinge mit einem Vergleichswort („deine Augen sind wie das Meer“); die Metapher setzt sie ohne Vergleichswort gleich („deine Augen sind das Meer“).',
        'Die Personifikation gibt Dingen oder Tieren menschliche Eigenschaften („der Wind flüsterte“); die Hyperbel übertreibt („ich hab’s dir tausendmal gesagt“); die Anapher wiederholt Wörter am Anfang mehrerer Verse oder Sätze, um Rhythmus und Nachdruck zu erzeugen.',
        'Die Alliteration wiederholt Anlaute („Milch macht müde Männer munter“); die Antithese stellt Gegensätze gegenüber („Die Liebe ist so kurz, das Vergessen so lang“). Sie gehören nicht nur zur Lyrik: Man findet sie in der Werbung, in Reden und im Alltagsgespräch.',
      ],
      ejemplo: {
        enunciado: 'Welches Stilmittel steckt in „Die Stadt schlief unter dem Regen“?',
        pasos: [
          { texto: 'Schlafen tun Lebewesen, keine Städte.' },
          { texto: 'Einem Ding wird eine menschliche Handlung zugeschrieben: Das ist eine Personifikation.' },
        ],
      },
      preguntas: [
        { p: '„Deine Zähne sind Perlen“ ist…', o: ['Eine Metapher', 'Ein Vergleich', 'Eine Hyperbel', 'Eine Anapher'], c: 0 },
        { p: '„Schnell wie der Blitz“ ist…', o: ['Ein Vergleich', 'Eine Metapher', 'Eine Personifikation', 'Eine Antithese'], c: 0, x: 'Es hat das Vergleichswort „wie“: Es vergleicht, ohne gleichzusetzen.' },
        { p: '„Die Sonne lachte uns an“ ist…', o: ['Eine Personifikation', 'Eine Hyperbel', 'Eine Alliteration', 'Ein Vergleich'], c: 0 },
        { p: '„Ich sterbe vor Hunger“ ist…', o: ['Eine Hyperbel', 'Eine Metapher', 'Eine Anapher', 'Eine Antithese'], c: 0 },
        { p: 'Wörter am Anfang mehrerer Verse zu wiederholen, ist…', o: ['Eine Anapher', 'Eine Hyperbel', 'Ein Vergleich', 'Ironie'], c: 0 },
        { p: 'Was ist eine Antithese?', o: ['Gegensätzliche Gedanken gegenüberstellen', 'Übertreiben', 'Laute wiederholen', 'Mit „wie“ vergleichen'], c: 0 },
        { p: 'Die Wiederholung gleicher Anlaute für eine Wirkung heißt…', o: ['Alliteration', 'Metapher', 'Personifikation', 'Analepse'], c: 0 },
        { p: 'Wo kommen Stilmittel vor?', o: ['In Gedichten, in der Werbung und im Alltag', 'Nur in alten Gedichten', 'Nur in Wörterbüchern', 'Nur im Theater'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Große Werke der Literatur',
      teoria: [
        'Das älteste erhaltene Werk der Literatur ist das Gilgamesch-Epos aus Mesopotamien. Im antiken Griechenland setzten die Ilias und die Odyssee, die Homer zugeschrieben werden, die Maßstäbe für das Epos. In Japan schrieb Murasaki Shikibu um das Jahr 1000 die Geschichte vom Prinzen Genji, die oft als erster Roman gilt.',
        'Im Mittelalter verfasste Dante die Göttliche Komödie, eine Reise durch Hölle, Fegefeuer und Paradies. Zu Beginn des 17. Jahrhunderts veröffentlichte Cervantes den Don Quijote, die Grundlage des modernen Romans, und Shakespeare schrieb Tragödien wie Hamlet.',
        'Das 19. Jahrhundert brachte den großen realistischen Roman (Jane Austen, Tolstoi, Dostojewski), und das 20. erneuerte ihn mit neuen Techniken: dem inneren Monolog oder dem magischen Realismus von Gabriel García Márquez’ Hundert Jahre Einsamkeit. Übersetzungen öffnen die Literaturen der ganzen Welt.',
      ],
      ejemplo: {
        enunciado: 'Warum sagt man, dass der Don Quijote den modernen Roman begründet?',
        pasos: [
          { texto: 'Er verbindet die Parodie auf Ritterromane mit vielschichtigen Figuren, die sich im Lauf des Werks verändern.' },
          { texto: 'Er spielt mit dem Erzählen selbst und mit verschiedenen Blickwinkeln – etwas, das spätere Romane aufgreifen.' },
        ],
      },
      preguntas: [
        { p: 'Welches ist das älteste erhaltene literarische Werk?', o: ['Das Gilgamesch-Epos', 'Die Ilias', 'Don Quijote', 'Hamlet'], c: 0 },
        { p: 'Wem werden die Ilias und die Odyssee zugeschrieben?', o: ['Homer', 'Dante', 'Cervantes', 'Tolstoi'], c: 0 },
        { p: 'Wer schrieb die Geschichte vom Prinzen Genji?', o: ['Murasaki Shikibu', 'Konfuzius', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'Wovon handelt die Göttliche Komödie?', o: ['Von einer Reise durch Hölle, Fegefeuer und Paradies', 'Von den Abenteuern eines verrückten Ritters', 'Vom Trojanischen Krieg', 'Von einem Prinzen, der seinen Vater rächt'], c: 0 },
        { p: 'Wer schrieb den Don Quijote?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet ist eine Tragödie von…', o: ['William Shakespeare', 'Homer', 'Murasaki Shikibu', 'Fjodor Dostojewski'], c: 0 },
        { p: 'Mit welcher Strömung verbindet man Hundert Jahre Einsamkeit?', o: ['Dem magischen Realismus', 'Der Romantik', 'Dem griechischen Epos', 'Dem absurden Theater'], c: 0 },
        { p: 'Welche Art von Roman prägte das 19. Jahrhundert?', o: ['Der realistische Roman', 'Der Ritterroman', 'Das Epos', 'Die Graphic Novel'], c: 0 },
      ],
      fechas: [
        { t: 'Babylonische Fassung des Gilgamesch-Epos', a: -1800 },
        { t: 'Die Ilias', a: -750 },
        { t: 'Die Geschichte vom Prinzen Genji', a: 1008 },
        { t: 'Die Göttliche Komödie', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Don Quijote (erster Teil)', a: 1605 },
        { t: 'Stolz und Vorurteil', a: 1813 },
        { t: 'Krieg und Frieden', a: 1869 },
        { t: 'Hundert Jahre Einsamkeit', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Textsorten und Sprachebenen',
      teoria: [
        'Je nach Absicht sind Texte erzählend (sie berichten Ereignisse), beschreibend (sie sagen, wie etwas ist), erklärend (sie informieren oder erklären, wie ein Schulbuch), argumentierend (sie vertreten eine Meinung) oder anleitend (sie geben Schritte vor, wie ein Rezept).',
        'Ein guter Text ist kohärent, weil sich alle Teile sinnvoll um ein Thema drehen, und kohäsiv, weil seine Sätze gut verbunden sind – durch Bindewörter („außerdem“, „jedoch“, „deshalb“) und durch Pronomen, die Wiederholungen vermeiden.',
        'Die Sprachebene (das Register) ist der Grad der Förmlichkeit: Einem Freund schreibt man anders als in einer Bewerbung. Sich auf Empfänger, Zweck und Situation einzustellen, ist so wichtig wie die Rechtschreibung.',
      ],
      ejemplo: {
        enunciado: 'Ein Text sagt: „Heize zuerst den Ofen vor; vermische dann das Mehl mit den Eiern.“ Welche Textsorte ist das?',
        pasos: [
          { texto: 'Er gibt geordnete Schritte vor, um etwas zu tun.' },
          { texto: 'Es ist ein anleitender Text; „zuerst“ und „dann“ sind Bindewörter der Reihenfolge, die ihn zusammenhalten.' },
        ],
      },
      preguntas: [
        { p: 'Eine Bedienungsanleitung ist ein Text, der…', o: ['Anleitet', 'Erzählt', 'Lyrisch ist', 'Argumentiert'], c: 0 },
        { p: 'Was macht ein argumentierender Text?', o: ['Er vertritt eine Meinung mit Begründungen', 'Er erzählt ein Märchen', 'Er beschreibt eine Landschaft', 'Er gibt die Schritte eines Rezepts vor'], c: 0 },
        { p: 'Ein Lexikonartikel, der die Fotosynthese erklärt, ist…', o: ['Erklärend', 'Erzählend', 'Anleitend', 'Dramatisch'], c: 0 },
        { p: 'Was ist die Kohäsion eines Textes?', o: ['Dass seine Sätze gut verbunden sind', 'Dass er sehr lang ist', 'Dass er einen Titel hat', 'Dass er schwierige Wörter benutzt'], c: 0 },
        { p: 'Was ist Kohärenz?', o: ['Dass sich alles sinnvoll um ein Thema dreht', 'Dass er sich reimt', 'Dass er keine Bindewörter hat', 'Dass er nur kurze Sätze benutzt'], c: 0 },
        { p: 'Welches dieser Wörter drückt einen Gegensatz aus?', o: ['Jedoch', 'Außerdem', 'Zuerst', 'Zum Beispiel'], c: 0 },
        { p: 'Was ist die Sprachebene?', o: ['Der Grad der Förmlichkeit der Sprache', 'Eine Wortliste', 'Die Schriftgröße', 'Die Sprache des Textes'], c: 0 },
        { p: 'Welche Sprachebene passt zu einer Bewerbung?', o: ['Förmlich', 'Locker mit Witzen', 'Mit Chat-Abkürzungen', 'Egal welche'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Argumentieren und Fehlschlüsse erkennen',
      teoria: [
        'Argumentieren heißt, eine Idee – die These – mit Begründungen oder Argumenten zu vertreten: mit Fakten, Beispielen, Expertenmeinungen oder Ursache-Wirkungs-Zusammenhängen. Ein guter argumentierender Text stellt die These vor, stützt sie, geht auf Einwände ein und endet mit einem Schluss.',
        'Ein Fehlschluss ist eine Argumentation, die gültig wirkt, es aber nicht ist. Der persönliche Angriff (ad hominem) kritisiert die Person statt ihres Arguments; das Strohmann-Argument verzerrt die Position des anderen, um sie leicht widerlegen zu können; das falsche Dilemma bietet nur zwei Möglichkeiten an, obwohl es mehr gibt.',
        'Weitere häufige Fehlschlüsse: der Appell an die Mehrheit („alle machen das“), an eine Autorität, die auf dem Gebiet keine Expertin ist, oder die schiefe Ebene, die ohne Belege eine Kette katastrophaler Folgen unterstellt. Wer sie erkennt, diskutiert besser und lässt sich weniger manipulieren.',
      ],
      ejemplo: {
        enunciado: '„Hör nicht auf ihren Verkehrsvorschlag – sie kann sich ja nicht mal anziehen.“ Welcher Fehlschluss ist das?',
        pasos: [
          { texto: 'Es geht nicht um den Vorschlag, sondern um eine Eigenschaft der Person, die ihn macht.' },
          { texto: 'Das ist ein persönlicher Angriff (ad hominem): Wie sich jemand kleidet, sagt nichts darüber, ob der Vorschlag gut ist.' },
        ],
      },
      preguntas: [
        { p: 'Was ist die These eines argumentierenden Textes?', o: ['Die Idee, die vertreten wird', 'Der Titel', 'Immer der erste Satz', 'Eine Zahl'], c: 0 },
        { p: 'Was ist ein Fehlschluss?', o: ['Eine Argumentation, die gültig wirkt, es aber nicht ist', 'Eine falsche Angabe', 'Ein Stilmittel', 'Eine rhetorische Frage'], c: 0 },
        { p: 'Die Person statt ihres Arguments zu kritisieren, ist…', o: ['Ad hominem', 'Ein Strohmann', 'Ein falsches Dilemma', 'Eine schiefe Ebene'], c: 0 },
        { p: '„Entweder bist du für mich oder gegen mich“ ist…', o: ['Ein falsches Dilemma', 'Ein Ad-hominem-Argument', 'Ein Autoritätsargument', 'Ein gültiges Argument'], c: 0 },
        { p: 'Die Position des anderen zu verzerren, um sie leicht zu widerlegen, ist…', o: ['Das Strohmann-Argument', 'Die schiefe Ebene', 'Ironie', 'Eine Anapher'], c: 0 },
        { p: '„Wenn wir das erlauben, herrscht bald Chaos“ ohne Belege ist…', o: ['Eine schiefe Ebene', 'Ad hominem', 'Ein Strohmann', 'Ein Vergleich'], c: 0 },
        { p: '„Es muss stimmen, weil viele Leute es glauben“ beruft sich auf…', o: ['Die Mehrheit', 'Die Logik', 'Die Daten', 'Die eigene Erfahrung'], c: 0 },
        { p: 'Was macht ein guter Argumentierender mit Einwänden?', o: ['Er geht auf sie ein', 'Er ignoriert sie', 'Er greift an, wer sie vorbringt', 'Er wechselt das Thema'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'Die Nachricht und der Journalismus',
      teoria: [
        'Eine Nachricht berichtet über ein aktuelles, wichtiges Ereignis. Sie beantwortet die W-Fragen: Was, wer, wann, wo, wie und warum. Sie hat eine Schlagzeile, einen Vorspann (den ersten Absatz mit dem Wichtigsten) und einen Hauptteil mit den Einzelheiten.',
        'Sie folgt dem Prinzip der umgekehrten Pyramide: Das Wichtigste kommt zuerst, die Einzelheiten danach, damit man das Wesentliche kennt, auch wenn man nicht zu Ende liest. Man sollte Information (überprüfbare Fakten) von Meinung (Leitartikel, Kolumnen) unterscheiden.',
        'Guter Journalismus gleicht Quellen ab und prüft die Fakten. Bei einer zweifelhaften Meldung lohnt der Blick darauf, wer sie veröffentlicht, wann, ob andere Medien sie bestätigen und ob die Schlagzeile zum Inhalt passt: Reißerische Schlagzeilen wollen eher Klicks als informieren.',
      ],
      ejemplo: {
        enunciado: 'Du bekommst eine alarmierende Nachricht ohne Quelle mit der Aufforderung „Sofort teilen!“. Was tust du?',
        pasos: [
          { texto: 'Sei misstrauisch bei Eile und fehlender Quelle: Das sind typische Anzeichen für Desinformation.' },
          { texto: 'Prüfe die Meldung in seriösen Medien oder bei Faktencheckern, bevor du sie teilst.' },
        ],
      },
      preguntas: [
        { p: 'Welche Fragen beantwortet eine Nachricht?', o: ['Was, wer, wann, wo, wie und warum', 'Nur was und wann', 'Nur die Meinung des Autors', 'Keine bestimmten'], c: 0 },
        { p: 'Was ist die umgekehrte Pyramide?', o: ['Das Wichtigste an den Anfang stellen', 'Den Schluss an den Anfang und den Titel ans Ende stellen', 'In Versen schreiben', 'Alphabetisch ordnen'], c: 0 },
        { p: 'Was ist der Vorspann?', o: ['Der erste Absatz mit dem Wichtigsten', 'Das Titelfoto', 'Der Name der Zeitung', 'Die letzte Zeile'], c: 0 },
        { p: 'Eine namentlich gezeichnete Kolumne mit der Sicht des Autors ist…', o: ['Ein Meinungstext', 'Eine Nachricht', 'Eine Anzeige', 'Ein Interview'], c: 0 },
        { p: 'Was macht eine gute Journalistin mit Fakten?', o: ['Sie prüft sie und gleicht Quellen ab', 'Sie erfindet sie, wenn welche fehlen', 'Sie übernimmt die erstbeste', 'Sie übertreibt sie'], c: 0 },
        { p: 'Was ist ein mögliches Anzeichen für Desinformation?', o: ['Druck zum Teilen und keine Quelle', 'Mehrere übereinstimmende Quellen', 'Klares Datum und klarer Autor', 'Ein sachlicher Ton'], c: 0 },
        { p: 'Was wollen reißerische Schlagzeilen?', o: ['Eher Klicks als informieren', 'Genau informieren', 'Den Text gut zusammenfassen', 'Quellen nennen'], c: 0 },
        { p: 'Warum hilft die umgekehrte Pyramide den Lesern?', o: ['Sie kennen das Wesentliche, auch wenn sie aufhören zu lesen', 'Sie müssen bis zum Ende lesen', 'Das Thema bleibt verborgen', 'Das Ende kommt erst zuletzt'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'Die Bausteine jeder Nachricht: Wortarten, wie ein Satz aufgebaut ist und wie sich die Bedeutung mit dem Kontext ändert.',
      errores: [
        'Adjektiv (sagt, wie etwas ist) und Adverb (bestimmt ein Verb oder Adjektiv näher) verwechseln.',
        'Das Subjekt immer am Satzanfang suchen: Es kann auch nach dem Verb stehen („Gestern kam mein Bruder“) oder im Imperativ fehlen.',
        'Nur den wörtlichen Sinn lesen: Kontext und Tonfall können ändern, was gemeint ist.',
      ],
      consejo: 'Um das Subjekt zu finden, frag „Wer oder was?“ zusammen mit dem Verb.',
    },
    literatura: {
      intro: 'Die Gattungen, die Stilmittel, aus denen Literatur gemacht ist, und einige Werke, die man kennen sollte – von Gilgamesch bis ins 20. Jahrhundert.',
      errores: [
        'Den Erzähler für den Autor halten: Er ist eine Stimme, die der Autor erfindet.',
        'Metapher und Vergleich verwechseln: Der Vergleich hat ein Vergleichswort wie „wie“.',
        'Glauben, dass Stilmittel nur in Gedichten vorkommen: Es gibt sie auch in Werbung und Reden.',
      ],
      consejo: 'Unterstreiche beim Lesen ein Stilmittel pro Seite und überlege, welche Wirkung es erzielen will.',
    },
    comunicacion: {
      intro: 'Wie man mit klarem Ziel schreibt, eine Idee ohne Tricks vertritt und Nachrichten mit kritischem Blick liest.',
      errores: [
        'In jeder Situation gleich schreiben: Die Sprachebene muss zum Empfänger passen.',
        'Die Person angreifen, statt auf ihr Argument einzugehen.',
        'Eine Meldung wegen der Schlagzeile teilen, ohne sie zu lesen oder die Quelle zu prüfen.',
      ],
      consejo: 'Bevor du etwas teilst, frag dich: Wer sagt das, wann, und bestätigt es eine andere Quelle?',
    },
  },
}
