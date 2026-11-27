import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'Die großen Fragen',
    conocer: 'Erkennen und Denken',
    etica: 'Ethik und Gesellschaft',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'Was ist Philosophie?',
      teoria: [
        'Philosophie bedeutet „Liebe zur Weisheit“. Sie entstand, als einige Denker die Welt nicht mehr mit Mythen erklärten, sondern nach Gründen suchten: In Griechenland vertrat Thales von Milet um das 6. Jahrhundert v. Chr. die Ansicht, alles komme aus dem Wasser. Zur selben Zeit dachten Konfuzius in China und Buddha in Indien darüber nach, wie man leben soll.',
        'Sokrates schrieb nichts, veränderte aber das Denken: Er fragte und fragte nach, bis sich zeigte, dass das, was wir zu wissen glaubten, gar nicht klar war (die sokratische Methode). „Ich weiß, dass ich nichts weiß“ fasst seinen Ausgangspunkt zusammen. Sein Schüler Platon gründete die Akademie, und Aristoteles, Platons Schüler, das Lykeion.',
        'Die Philosophie gliedert sich in Bereiche: Die Metaphysik fragt, was es gibt; die Erkenntnistheorie, was wir wissen können; die Logik, wie man richtig schließt; die Ethik, wie wir handeln sollen; die Ästhetik, was Schönheit ist; und die politische Philosophie, wie man eine Gesellschaft ordnet.',
      ],
      ejemplo: {
        enunciado: 'Jemand sagt: „Mutig sein heißt, keine Angst zu haben.“ Wie würde Sokrates antworten?',
        pasos: [
          { texto: 'Mit einer Frage: „Und wer keine Angst hat, weil er die Gefahr nicht sieht – ist der mutig oder leichtsinnig?“' },
          { texto: 'Die Definition erweist sich als unvollständig und muss geschärft werden: Vielleicht ist mutig, wer TROTZ der Angst richtig handelt.' },
        ],
      },
      preguntas: [
        { p: 'Was bedeutet „Philosophie“?', o: ['Liebe zur Weisheit', 'Wissenschaft der Zahlen', 'Lehre von den Göttern', 'Kunst der Rede'], c: 0 },
        { p: 'Was kennzeichnet die sokratische Methode?', o: ['Fragen, um zu prüfen, was wir zu wissen glauben', 'Lange Abhandlungen schreiben', 'Laborexperimente machen', 'Wiederholen, was die Weisen sagen'], c: 0 },
        { p: 'Wer gründete die Akademie?', o: ['Platon', 'Sokrates', 'Thales', 'Konfuzius'], c: 0 },
        { p: 'Wer war Platons Schüler und gründete das Lykeion?', o: ['Aristoteles', 'Sokrates', 'Descartes', 'Kant'], c: 0 },
        { p: 'Welcher Bereich der Philosophie untersucht, wie wir handeln sollen?', o: ['Die Ethik', 'Die Logik', 'Die Ästhetik', 'Die Metaphysik'], c: 0 },
        { p: 'Was fragt die Erkenntnistheorie?', o: ['Was wir wissen können und wie', 'Was schön ist', 'Wie man ein Land regiert', 'Wie groß das Universum ist'], c: 0 },
        { p: 'Was änderte sich, als in Griechenland die Philosophie entstand?', o: ['Man suchte Gründe statt Mythen', 'Man hörte auf, über die Natur nachzudenken', 'Fragen wurden verboten', 'Die Schrift wurde erfunden'], c: 0 },
        { p: 'Welcher chinesische Denker dachte im 6. Jahrhundert v. Chr. über Tugend und Gesellschaft nach?', o: ['Konfuzius', 'Platon', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Thales von Milet sagt eine Sonnenfinsternis voraus', a: -585 },
        { t: 'Tod des Sokrates', a: -399 },
        { t: 'Platon gründet die Akademie', a: -387 },
        { t: 'Aristoteles gründet das Lykeion', a: -335 },
        { t: 'Augustinus von Hippo schreibt seine Bekenntnisse', a: 397 },
        { t: 'Descartes veröffentlicht den Discours de la méthode', a: 1637 },
        { t: 'Kant veröffentlicht die Kritik der reinen Vernunft', a: 1781 },
        { t: 'Simone de Beauvoir veröffentlicht Das andere Geschlecht', a: 1949 },
        { t: 'Rawls veröffentlicht Eine Theorie der Gerechtigkeit', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'Geist und Bewusstsein',
      teoria: [
        'Das Leib-Seele-Problem fragt, wie Gedanken und Gefühle mit dem Körper und dem Gehirn zusammenhängen. René Descartes vertrat den Dualismus: Geist und Körper seien zwei verschiedene Substanzen, eine denkende und eine ausgedehnte.',
        'Der Materialismus (oder Physikalismus) hält den Geist für das, was das Gehirn tut: Es gibt nichts außer Materie. Der Funktionalismus bestimmt geistige Zustände über das, was sie leisten, nicht darüber, woraus sie bestehen – und lässt deshalb offen, dass auch eine Maschine denken könnte.',
        'Das „schwierige Problem“ des Bewusstseins fragt, warum es subjektives Erleben überhaupt gibt: wie es sich anfühlt, die Farbe Rot zu sehen. Alan Turing schlug vor, eine Maschine dann als denkend zu beurteilen, wenn sich ihr Gespräch nicht von dem eines Menschen unterscheiden lässt: der Turing-Test, der mit der künstlichen Intelligenz wieder diskutiert wird.',
      ],
      ejemplo: {
        enunciado: 'Ein Chatbot unterhält sich wie ein Mensch. Denkt er laut Turing-Test? Was würde ein Kritiker einwenden?',
        pasos: [
          { texto: 'Für Turing gilt: Wenn wir ihn nicht von einem Menschen unterscheiden können, haben wir denselben Grund zu sagen, dass er denkt.' },
          { texto: 'Ein Kritiker würde entgegnen, dass das Nachahmen eines Gesprächs weder Verstehen noch subjektives Erleben beweist.' },
        ],
      },
      preguntas: [
        { p: 'Was fragt das Leib-Seele-Problem?', o: ['Wie Geist und Körper zusammenhängen', 'Wie viel das Gehirn wiegt', 'Warum wir träumen', 'Wie man eine Sprache lernt'], c: 0 },
        { p: 'Was vertrat Descartes?', o: ['Den Dualismus: Geist und Körper sind verschiedene Substanzen', 'Dass es den Geist nicht gibt', 'Dass alles Wasser ist', 'Dass Maschinen denken'], c: 0 },
        { p: 'Was sagt der Materialismus über den Geist?', o: ['Dass er das ist, was das Gehirn tut', 'Dass er eine unsterbliche Seele ist', 'Dass er außerhalb des Körpers liegt', 'Dass man ihn nicht erforschen kann'], c: 0 },
        { p: 'Wie bestimmt der Funktionalismus einen geistigen Zustand?', o: ['Über das, was er leistet, nicht darüber, woraus er besteht', 'Über sein Gewicht', 'Über seine Farbe', 'Über das Alter der Person'], c: 0 },
        { p: 'Was ist das „schwierige Problem“ des Bewusstseins?', o: ['Warum es subjektives Erleben gibt', 'Wie man schneller auswendig lernt', 'Wie viele Neuronen es gibt', 'Warum wir vergessen'], c: 0 },
        { p: 'Was schlägt der Turing-Test vor?', o: ['Zu beurteilen, ob eine Maschine denkt, je nachdem, ob ihr Gespräch menschlich wirkt', 'Intelligenz in Zahlen zu messen', 'Zu prüfen, ob eine Maschine Schmerz empfindet', 'Die Wörter eines Textes zu zählen'], c: 0 },
        { p: 'Welche Theorie lässt offen, dass eine Maschine einen Geist hat?', o: ['Der Funktionalismus', 'Der Substanzdualismus', 'Der Mythos', 'Keine'], c: 0 },
        { p: 'Welche Kritik wird am Turing-Test geübt?', o: ['Ein Gespräch nachzuahmen beweist kein Verstehen', 'Er ist zu schwer durchzuführen', 'Er gilt nur für Tiere', 'Er verwendet keine Fragen'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Freiheit und Determinismus',
      teoria: [
        'Der Determinismus besagt, dass alles, was geschieht – auch unsere Entscheidungen –, durch Vorhergehendes und die Naturgesetze verursacht ist. Wenn das stimmt: Hätten wir je anders handeln können?',
        'Libertarier glauben, dass wir wirklich frei sind und der Determinismus zumindest für unsere Entscheidungen falsch ist. Kompatibilisten wie David Hume meinen, dass Freiheit und Determinismus sich nicht widersprechen: Du bist frei, wenn du nach deinen eigenen Wünschen handelst und dich niemand zwingt – auch wenn diese Wünsche Ursachen haben.',
        'Der Existenzialismus rückte mit Jean-Paul Sartre die Freiheit ins Zentrum: Wir sind „zur Freiheit verurteilt“, denn auch nicht zu wählen ist eine Wahl, und wir sind verantwortlich für das, was wir aus uns machen. Die Frage hat praktische Folgen: Von ihr hängt ab, wie wir Verantwortung und Strafe verstehen.',
      ],
      ejemplo: {
        enunciado: 'Ana wählt Tee statt Kaffee, weil sie Lust darauf hat. Ihre Wahl hat Ursachen (Vorlieben, Gewohnheiten). Ist sie frei?',
        pasos: [
          { texto: 'Ein Kompatibilist würde Ja sagen: Sie handelt nach ihrem eigenen Wunsch, und niemand zwingt sie.' },
          { texto: 'Ein strenger Determinist würde antworten, dass sie bei diesen Ursachen nichts anderes wählen konnte; ein Libertarier, dass sie es sehr wohl konnte.' },
        ],
      },
      preguntas: [
        { p: 'Was besagt der Determinismus?', o: ['Dass alles, auch Entscheidungen, vorausgehende Ursachen hat', 'Dass alles zufällig geschieht', 'Dass wir völlig frei sind', 'Dass es die Zukunft nicht gibt'], c: 0 },
        { p: 'Was behaupten Kompatibilisten?', o: ['Dass Freiheit und Determinismus vereinbar sind', 'Dass niemand frei ist', 'Dass alles Zufall ist', 'Dass es keine Naturgesetze gibt'], c: 0 },
        { p: 'Welcher Philosoph ist ein klassischer Kompatibilist?', o: ['David Hume', 'Platon', 'Thales', 'Konfuzius'], c: 0 },
        { p: 'Was glauben Libertarier über die Freiheit?', o: ['Dass wir wirklich frei sind und der Determinismus falsch ist', 'Dass es sie nicht gibt', 'Dass nur Könige frei sind', 'Dass sie vom Geld abhängt'], c: 0 },
        { p: '„Wir sind zur Freiheit verurteilt“ ist ein Gedanke von…', o: ['Sartre', 'Aristoteles', 'Hume', 'Descartes'], c: 0 },
        { p: 'Wann bist du für einen Kompatibilisten frei?', o: ['Wenn du ohne Zwang nach deinen Wünschen handelst', 'Nie', 'Nur wenn deine Handlungen keine Ursache haben', 'Nur im Schlaf'], c: 0 },
        { p: 'Warum ist die Debatte über die Freiheit wichtig?', o: ['Sie betrifft, wie wir Verantwortung verstehen', 'Sie hat keinerlei Folgen', 'Sie zählt nur in der Mathematik', 'Sie betrifft nur das Klima'], c: 0 },
        { p: 'Laut Sartre ist nicht zu wählen…', o: ['Auch eine Wahl', 'Eine Art, nicht verantwortlich zu sein', 'Unmöglich', 'Das Freieste überhaupt'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Richtig denken: Logik',
      teoria: [
        'Ein Argument hat Prämissen (die Gründe) und eine Schlussfolgerung. Bei einem deduktiven Argument muss die Schlussfolgerung wahr sein, wenn die Prämissen wahr sind: „Alle Menschen sind sterblich; Sokrates ist ein Mensch; also ist Sokrates sterblich.“ Dieses Schema heißt Syllogismus und wurde von Aristoteles untersucht.',
        'Ein Argument ist gültig, wenn seine Form die Schlussfolgerung garantiert, auch wenn die Prämissen falsch sind: „Alle Fische fliegen; Nemo ist ein Fisch; also fliegt Nemo“ ist gültig, aber falsch. Schlüssig ist es, wenn zusätzlich die Prämissen wahr sind.',
        'Die Induktion verallgemeinert aus Einzelfällen: „Alle Schwäne, die ich gesehen habe, sind weiß, also sind alle Schwäne weiß.“ Das ist nützlich, gibt aber keine Gewissheit: In Australien gibt es schwarze Schwäne. So gehen viele Wissenschaften vor – immer offen für Korrekturen.',
      ],
      ejemplo: {
        enunciado: '„Wenn es regnet, wird der Boden nass. Der Boden ist nass. Also hat es geregnet.“ Ist das gültig?',
        pasos: [
          { texto: 'Nein: Der Boden kann aus einem anderen Grund nass sein, etwa wegen eines Rasensprengers.' },
          { texto: 'Das ist der Fehlschluss der Bejahung des Konsequens. Gültig wäre: „Es regnet, also wird der Boden nass.“' },
        ],
      },
      preguntas: [
        { p: 'Was sind die Prämissen eines Arguments?', o: ['Die Gründe, die die Schlussfolgerung stützen', 'Die Schlussfolgerung', 'Der Titel', 'Die Fragen'], c: 0 },
        { p: 'Bei einem gültigen deduktiven Argument mit wahren Prämissen ist die Schlussfolgerung…', o: ['Notwendig wahr', 'Wahrscheinlich falsch', 'Immer zweifelhaft', 'Unerheblich'], c: 0 },
        { p: 'Wer untersuchte den Syllogismus?', o: ['Aristoteles', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '„Alle Fische fliegen; Nemo ist ein Fisch; also fliegt Nemo“ ist…', o: ['Gültig, aber nicht schlüssig', 'Schlüssig', 'Ungültig', 'Induktiv'], c: 0, x: 'Die Form stimmt (gültig), aber eine Prämisse ist falsch – also ist es nicht schlüssig.' },
        { p: 'Was ist Induktion?', o: ['Aus beobachteten Fällen verallgemeinern', 'Mit absoluter Gewissheit ableiten', 'Prämissen erfinden', 'Die Schlussfolgerung verneinen'], c: 0 },
        { p: 'Was lehrt das Beispiel der schwarzen Schwäne?', o: ['Induktion gibt keine Gewissheit', 'Alle Schwäne sind weiß', 'Deduktion versagt immer', 'Es gibt keine Schwäne'], c: 0 },
        { p: '„Wenn es regnet, wird der Boden nass; er ist nass; also hat es geregnet“ ist…', o: ['Ein Fehlschluss: Bejahung des Konsequens', 'Ein gültiges Argument', 'Ein korrekter Syllogismus', 'Eine perfekte Induktion'], c: 0 },
        { p: 'Ein Argument ist schlüssig, wenn…', o: ['Es gültig ist und seine Prämissen wahr sind', 'Es lang ist', 'Es die Mehrheit überzeugt', 'Es Fachwörter benutzt'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'Was können wir wissen?',
      teoria: [
        'Seit Platon gilt Wissen als wahre, gerechtfertigte Überzeugung: Es reicht nicht, zufällig richtigzuliegen, man braucht gute Gründe. Die Erkenntnistheorie untersucht, was als guter Grund zählt.',
        'Rationalisten wie Descartes vertrauten der Vernunft: Indem er an allem zweifelte, gelangte er zu etwas Unbezweifelbarem: „Ich denke, also bin ich.“ Empiristen wie John Locke und David Hume meinten, alles Wissen stamme aus der Erfahrung: Der Geist beginnt als unbeschriebenes Blatt.',
        'Immanuel Kant versuchte, beide Positionen zu verbinden: Erkenntnis beginnt mit der Erfahrung, aber der Geist ordnet sie mit seinen eigenen Formen wie Raum, Zeit und Kausalität. Der Skeptizismus wiederum erinnert uns daran, dass wir uns irren können und unsere Gewissheiten überprüfen sollten.',
      ],
      ejemplo: {
        enunciado: 'Du schaust auf eine stehengebliebene Uhr, die zufällig genau die richtige Zeit zeigt. Weißt du, wie spät es ist?',
        pasos: [
          { texto: 'Deine Überzeugung ist wahr und scheint gerechtfertigt, weil du auf eine Uhr geschaut hast.' },
          { texto: 'Aber du lagst nur durch Glück richtig: Viele Philosophen würden sagen, das ist kein Wissen. Solche Fälle stellen die klassische Definition auf die Probe.' },
        ],
      },
      preguntas: [
        { p: 'Wie wurde Wissen klassisch definiert?', o: ['Als wahre, gerechtfertigte Überzeugung', 'Als beliebige Meinung', 'Als das, was die Mehrheit sagt', 'Als das, was man fühlt'], c: 0 },
        { p: '„Ich denke, also bin ich“ stammt von…', o: ['Descartes', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: 'Was vertreten die Empiristen?', o: ['Dass alles Wissen aus der Erfahrung stammt', 'Dass wir alles schon bei der Geburt wissen', 'Dass die Vernunft nutzlos ist', 'Dass nichts existiert'], c: 0 },
        { p: 'Worauf vertrauten die Rationalisten?', o: ['Auf die Vernunft', 'Nur auf die Sinne', 'Auf die Tradition', 'Auf den Zufall'], c: 0 },
        { p: 'Welcher Philosoph versuchte, Rationalismus und Empirismus zu verbinden?', o: ['Kant', 'Sokrates', 'Thales', 'Sartre'], c: 0 },
        { p: 'Das Bild vom Geist als „unbeschriebenes Blatt“ gehört zum…', o: ['Empirismus', 'Rationalismus', 'Existenzialismus', 'Utilitarismus'], c: 0 },
        { p: 'Was leistet der Skeptizismus?', o: ['Er erinnert daran, dass wir uns irren können', 'Absolute Gewissheit', 'Jede Frage abzulehnen', 'Alles zu glauben, was man hört'], c: 0 },
        { p: 'Mit einer stehengebliebenen Uhr die richtige Zeit abzulesen zeigt, dass…', o: ['Eine wahre Überzeugung nicht unbedingt Wissen ist', 'Uhren nutzlos sind', 'Alles Wissen ist', 'Es die Zeit nicht gibt'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Wissenschaftstheorie',
      teoria: [
        'Die Wissenschaftstheorie fragt, was eine Theorie wissenschaftlich macht. Francis Bacon forderte, zu beobachten und zu experimentieren, statt sich auf Autoritäten zu verlassen: der Ursprung der experimentellen Methode.',
        'Karl Popper schlug das Kriterium der Falsifizierbarkeit vor: Eine Theorie ist wissenschaftlich, wenn irgendeine Beobachtung sie widerlegen könnte. „Alle Metalle dehnen sich bei Wärme aus“ ist falsifizierbar; „etwas Geheimnisvolles lenkt unser Schicksal“ nicht. Für Popper schreitet die Wissenschaft voran, indem sie ihre Theorien prüft und zu widerlegen versucht.',
        'Thomas Kuhn beschrieb, dass die Wissenschaft innerhalb eines Paradigmas arbeitet, eines gemeinsamen Rahmens, bis sich Anomalien häufen und eine wissenschaftliche Revolution kommt – etwa der Übergang vom Modell des Ptolemäus mit der Erde im Mittelpunkt zu dem des Kopernikus.',
      ],
      ejemplo: {
        enunciado: '„Dieses Armband steigert deine Energie auf eine Weise, die kein Gerät messen kann.“ Ist das eine wissenschaftliche Aussage?',
        pasos: [
          { texto: 'Es gibt keine mögliche Beobachtung, die sie widerlegen könnte.' },
          { texto: 'Nach Popper ist sie nicht falsifizierbar und deshalb nicht wissenschaftlich – auch wenn sie in Fachwörter verpackt ist.' },
        ],
      },
      preguntas: [
        { p: 'Was ist Falsifizierbarkeit nach Popper?', o: ['Dass eine Beobachtung eine Theorie widerlegen könnte', 'Dass eine Theorie falsch ist', 'Dass niemand sie versteht', 'Dass sie sehr alt ist'], c: 0 },
        { p: 'Welche dieser Aussagen ist falsifizierbar?', o: ['Alle Metalle dehnen sich bei Wärme aus', 'Eine unsichtbare, unmessbare Kraft lenkt uns', 'Das Schicksal steht fest', 'Alles geschieht aus einem Grund'], c: 0 },
        { p: 'Was ist ein Paradigma für Kuhn?', o: ['Ein gemeinsamer Rahmen, in dem die Wissenschaft arbeitet', 'Ein gescheitertes Experiment', 'Ein physikalisches Gesetz', 'Ein Lehrbuch'], c: 0 },
        { p: 'Welches Beispiel für eine wissenschaftliche Revolution ist klassisch?', o: ['Von Ptolemäus zu Kopernikus', 'Vom Rad zum Wagen', 'Vom Papier zum Bildschirm', 'Vom Latein zum Deutschen'], c: 0 },
        { p: 'Was forderte Francis Bacon?', o: ['Beobachten und experimentieren statt Autoritäten zu vertrauen', 'Nur den Alten zu vertrauen', 'Keine Experimente zu machen', 'Dass Wissenschaft unmöglich sei'], c: 0 },
        { p: 'Für Popper schreitet die Wissenschaft voran, indem sie…', o: ['Versucht, ihre Theorien zu widerlegen', 'Immer dasselbe bestätigt', 'Die Daten ignoriert', 'Abstimmungen durchführt'], c: 0 },
        { p: 'Was löst nach Kuhn eine wissenschaftliche Revolution aus?', o: ['Die Häufung von Anomalien', 'Ein Regierungswechsel', 'Die Mode', 'Reiner Zufall'], c: 0 },
        { p: 'Eine Aussage, die keine Beobachtung widerlegen könnte, ist nach Popper…', o: ['Nicht wissenschaftlich', 'Besonders wissenschaftlich', 'Immer wahr', 'Ein Gesetz'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Ethische Theorien',
      teoria: [
        'Der Utilitarismus von Jeremy Bentham und John Stuart Mill beurteilt Handlungen nach ihren Folgen: Richtig ist, was das größte Wohl für die größte Zahl von Menschen hervorbringt.',
        'Die deontologische Ethik Immanuel Kants beurteilt Handlungen nach der Pflicht, nicht nach ihren Ergebnissen. Sein kategorischer Imperativ verlangt, nur nach Regeln zu handeln, von denen du wollen kannst, dass alle ihnen folgen, und Menschen immer als Zweck, nie bloß als Mittel zu behandeln.',
        'Die Tugendethik des Aristoteles fragt, was für ein Mensch du sein willst: Tugenden wie Tapferkeit oder Großzügigkeit sind eine Mitte zwischen zwei Extremen, und man erwirbt sie durch Übung – mit dem Ziel eines gelingenden Lebens (Eudaimonia).',
      ],
      ejemplo: {
        enunciado: 'Ist es richtig, einen Freund anzulügen, um seine Gefühle nicht zu verletzen? Was würde jede Theorie sagen?',
        pasos: [
          { texto: 'Ein Utilitarist würde die Folgen abwägen: Wenn die Lüge größeren Schaden verhindert, könnte sie gerechtfertigt sein.' },
          { texto: 'Kant würde Nein sagen: Du könntest nicht wollen, dass alle lügen. Aristoteles würde die Mitte zwischen Grausamkeit und Täuschung suchen: die Wahrheit mit Takt sagen.' },
        ],
      },
      preguntas: [
        { p: 'Wie beurteilt der Utilitarismus Handlungen?', o: ['Nach ihren Folgen', 'Nur nach der Absicht', 'Nach der Tradition', 'Nach dem Gesetz'], c: 0 },
        { p: 'Wer sind utilitaristische Autoren?', o: ['Bentham und Mill', 'Platon und Sokrates', 'Kant und Descartes', 'Popper und Kuhn'], c: 0 },
        { p: 'Worauf beruht Kants Ethik?', o: ['Auf der Pflicht', 'Auf der Lust', 'Auf dem Ergebnis', 'Auf der Mehrheit'], c: 0 },
        { p: 'Menschen als Zweck und nie bloß als Mittel zu behandeln, ist ein Gedanke von…', o: ['Kant', 'Bentham', 'Aristoteles', 'Hume'], c: 0 },
        { p: 'Für Aristoteles ist die Tugend…', o: ['Eine Mitte zwischen zwei Extremen', 'Immer zu tun, was das Gesetz sagt', 'Die größtmögliche Lust zu suchen', 'Ohne Nachdenken zu gehorchen'], c: 0 },
        { p: 'Wie erwirbt man Tugenden nach Aristoteles?', o: ['Durch Übung', 'Bei der Geburt', 'Durch das Lesen eines Buches', 'Per Los'], c: 0 },
        { p: 'Tapferkeit ist die Mitte zwischen…', o: ['Feigheit und Tollkühnheit', 'Freude und Trauer', 'Reichtum und Armut', 'Tag und Nacht'], c: 0 },
        { p: '„Das größte Wohl für die größte Zahl“ fasst zusammen…', o: ['Den Utilitarismus', 'Die Deontologie', 'Die Tugendethik', 'Den Skeptizismus'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Gerechtigkeit und Gesellschaft',
      teoria: [
        'Die Theorien des Gesellschaftsvertrags erklären den Staat als Übereinkunft zwischen Menschen. Thomas Hobbes meinte, ohne Staat wäre das Leben „einsam, armselig, ekelhaft, tierisch und kurz“, und wir nähmen eine starke Macht im Tausch gegen Sicherheit hin. John Locke verteidigte natürliche Rechte auf Leben, Freiheit und Eigentum, die die Regierung schützen muss.',
        'Jean-Jacques Rousseau sprach vom „Gemeinwillen“: Legitim sind die Gesetze, die sich das Volk selbst gibt. Diese Ideen inspirierten die modernen Revolutionen und Demokratien.',
        'Im 20. Jahrhundert schlug John Rawls den Schleier des Nichtwissens vor: die Regeln einer Gesellschaft zu wählen, ohne zu wissen, welchen Platz man darin einnehmen wird (reich oder arm, gesund oder krank). So, meinte er, würden wir Regeln wählen, die für alle gerecht sind. Robert Nozick hielt dagegen, gerecht sei es, rechtmäßig erworbenes Eigentum zu achten.',
      ],
      ejemplo: {
        enunciado: 'Du sollst das Gesundheitssystem eines Landes entwerfen, ohne zu wissen, ob du reich oder arm sein wirst. Was würdest du tun?',
        pasos: [
          { texto: 'Das ist Rawls’ Gedankenexperiment vom Schleier des Nichtwissens.' },
          { texto: 'Da du arm oder krank sein könntest, würdest du wahrscheinlich eine Grundversorgung für alle sichern.' },
        ],
      },
      preguntas: [
        { p: 'Was erklärt der Gesellschaftsvertrag?', o: ['Den Staat als Übereinkunft zwischen Menschen', 'Den Ursprung des Universums', 'Wie man einen Arbeitsvertrag aufsetzt', 'Die Evolution der Arten'], c: 0 },
        { p: 'Laut Hobbes wäre das Leben ohne Staat…', o: ['Einsam, armselig, ekelhaft, tierisch und kurz', 'Glücklich und friedlich', 'Genau wie heute', 'Gerechter'], c: 0 },
        { p: 'Welche natürlichen Rechte verteidigte Locke?', o: ['Leben, Freiheit und Eigentum', 'Essen, Kleidung und Wohnung', 'Nur wählen und gewählt werden', 'Keine'], c: 0 },
        { p: 'Mit wem verbindet man den „Gemeinwillen“?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'Was ist Rawls’ Schleier des Nichtwissens?', o: ['Regeln wählen, ohne zu wissen, welchen Platz man einnehmen wird', 'Nicht lesen können', 'Die Gesetze verbergen', 'Geheim abstimmen'], c: 0 },
        { p: 'Was hielt Nozick Rawls entgegen?', o: ['Dass gerecht ist, rechtmäßig erworbenes Eigentum zu achten', 'Dass alles gleich verteilt werden muss', 'Dass es weder Staat noch Gesetze braucht', 'Dass der Schleier Pflicht ist'], c: 0 },
        { p: 'Was inspirierten die Theorien des Gesellschaftsvertrags?', o: ['Die modernen Revolutionen und Demokratien', 'Die absoluten Monarchien des Mittelalters', 'Die Landwirtschaft', 'Die griechische Philosophie'], c: 0 },
        { p: 'Für Hobbes nehmen wir eine starke Macht hin im Tausch gegen…', o: ['Sicherheit', 'Reichtum', 'Unterhaltung', 'Reisen'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioethik und angewandte Ethik',
      teoria: [
        'Die Bioethik wendet die Ethik auf Medizin, Biologie und Technik an. Ihre vier klassischen Prinzipien sind: Autonomie (die Entscheidungen jedes Menschen über seinen Körper achten), Fürsorge (Gutes tun), Nichtschaden (keinen Schaden zufügen) und Gerechtigkeit (Ressourcen fair verteilen).',
        'Aus der Autonomie folgt die informierte Einwilligung: Vor einer Behandlung oder der Teilnahme an einer Studie muss die Person die Risiken verstehen und frei zustimmen. Viele Dilemmata entstehen, wenn Prinzipien kollidieren, etwa wenn das, was jemand will, ihm schaden könnte.',
        'Die angewandte Ethik befasst sich auch mit neuen Technologien: Genom-Editierung, Datenschutz oder künstliche Intelligenz werfen Fragen auf, etwa wer für die Entscheidungen einer Maschine verantwortlich ist oder wie man verhindert, dass sie diskriminiert. Automatische Antworten gibt es nicht: Es kommt darauf an, gut zu argumentieren.',
      ],
      ejemplo: {
        enunciado: 'Ein Krankenhaus will mit einem Algorithmus entscheiden, wen es zuerst behandelt. Welche ethischen Fragen wirft das auf?',
        pasos: [
          { texto: 'Gerechtigkeit: Behandelt er alle gleich, oder benachteiligt er manche Gruppen wegen der Art, wie er trainiert wurde?' },
          { texto: 'Verantwortung und Transparenz: Wer haftet, wenn er sich irrt, und können Patienten erfahren, warum so entschieden wurde?' },
        ],
      },
      preguntas: [
        { p: 'Womit befasst sich die Bioethik?', o: ['Mit der auf Medizin, Biologie und Technik angewandten Ethik', 'Mit der Biologie der Pflanzen', 'Mit der Geschichte der Medizin', 'Mit der Chemie der Arzneimittel'], c: 0 },
        { p: 'Was verlangt das Prinzip der Autonomie?', o: ['Die Entscheidungen jedes Menschen über sich selbst zu achten', 'Dass immer der Arzt entscheidet', 'Dass niemand etwas entscheidet', 'Zu tun, was die Mehrheit sagt'], c: 0 },
        { p: 'Was bedeutet „Nichtschaden“?', o: ['Keinen Schaden zufügen', 'Um jeden Preis Gutes tun', 'Ressourcen verteilen', 'Mehr forschen'], c: 0 },
        { p: 'Was ist die informierte Einwilligung?', o: ['Einer Behandlung frei zustimmen und ihre Risiken verstehen', 'Unterschreiben, ohne zu lesen', 'Die Familie für dich entscheiden lassen', 'Eine Krankenversicherung'], c: 0 },
        { p: 'Welches Prinzip verlangt, Ressourcen fair zu verteilen?', o: ['Gerechtigkeit', 'Autonomie', 'Fürsorge', 'Nichtschaden'], c: 0 },
        { p: 'Wann entstehen bioethische Dilemmata?', o: ['Wenn Prinzipien miteinander kollidieren', 'Nie', 'Nur in Filmen', 'Nur bei Tieren'], c: 0 },
        { p: 'Welche ethische Frage wirft künstliche Intelligenz auf?', o: ['Wer für die Entscheidungen einer Maschine einsteht', 'Welche Farbe sie hat', 'Wie viel sie wiegt', 'Welche Sprache sie spricht'], c: 0 },
        { p: 'Wie viele klassische Prinzipien hat die Bioethik?', o: ['Vier', 'Zwei', 'Zehn', 'Eins'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Was Philosophie ist und wie sie entstand – und zwei ihrer großen Fragen: Was ist der Geist, und sind wir frei?',
      errores: [
        'Glauben, Philosophie liefere nur Meinungen: Sie sucht Gründe und stellt sie auf die Probe.',
        'Determinismus mit Fatalismus verwechseln: Er sagt nicht, dass alles egal ist, sondern dass alles Ursachen hat.',
        'Meinen, der Turing-Test beweise, dass eine Maschine fühlt: Er betrachtet nur, wie sie sich unterhält.',
      ],
      consejo: 'Nimm eine deiner Überzeugungen und frag dreimal hintereinander „Warum?“ – wie Sokrates.',
    },
    conocer: {
      intro: 'Wie man richtig denkt, was als Wissen zählt und was Wissenschaft von dem unterscheidet, was nur so aussieht.',
      errores: [
        'Ein gültiges Argument mit einem wahren verwechseln: Gültigkeit betrifft die Form.',
        'Glauben, Induktion gebe Gewissheit: Sie verallgemeinert und kann sich irren.',
        'Meinen, eine Theorie sei umso wissenschaftlicher, je weniger man sie widerlegen kann: Es ist umgekehrt.',
      ],
      consejo: 'Frag bei jeder Behauptung: Welche Beobachtung könnte zeigen, dass sie falsch ist?',
    },
    etica: {
      intro: 'Die großen ethischen Theorien, was eine Gesellschaft gerecht macht und wie sich all das auf Medizin und Technik anwenden lässt.',
      errores: [
        'Meinen, eine Theorie löse alle Dilemmata: Jede beleuchtet etwas anderes.',
        'Den Utilitarismus auf „Der Zweck heiligt die Mittel“ verkürzen: Er zählt das Wohl aller Betroffenen.',
        'Ethik als Liste von Verboten sehen: Sie heißt, begründet abzuwägen, was man am besten tut.',
      ],
      consejo: 'Nimm ein Dilemma aus den Nachrichten und untersuche es mit den drei Theorien: Folgen, Pflicht und Tugend.',
    },
  },
}
