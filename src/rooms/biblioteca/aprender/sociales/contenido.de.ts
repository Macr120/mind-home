import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Gesellschaft und Kultur',
    economia: 'Wirtschaft',
    politica: 'Politik und Bürgerschaft',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Leben in der Gesellschaft',
      teoria: [
        'Die Soziologie untersucht, wie sich Menschen in Gruppen und Gesellschaften organisieren. Von Geburt an lernen wir die Normen, Werte und Bräuche unseres Umfelds: Das ist Sozialisation, und ihre ersten Instanzen sind Familie, Schule, Freunde und Medien.',
        'Jeder Mensch nimmt Positionen oder Status ein (Tochter, Schülerin, Arbeitnehmerin), und mit jeder ist eine Rolle verbunden, also ein erwartetes Verhalten. Institutionen – Familie, Schule, Staat, Markt oder Religionen – sind dauerhafte Formen, das Zusammenleben zu organisieren.',
        'Gesellschaften sind geschichtet: Ressourcen, Macht und Ansehen sind nicht gleich verteilt, und so entstehen soziale Klassen oder Schichten. Soziale Mobilität ist die Möglichkeit, die eigene Position zu verändern; Soziologen untersuchen, was sie fördert oder bremst, etwa Bildung oder familiäre Herkunft.',
      ],
      ejemplo: {
        enunciado: 'Ein Kind lernt, zur Begrüßung die Hand zu geben, weil es das zu Hause und in der Schule sieht. Welcher Prozess ist das?',
        pasos: [{ texto: 'Es lernt eine Norm seines Umfelds über Familie und Schule.' }, { texto: 'Das ist Sozialisation: So werden Bräuche von Generation zu Generation weitergegeben.' }],
      },
      preguntas: [
        { p: 'Was untersucht die Soziologie?', o: ['Wie sich Menschen in Gruppen und Gesellschaften organisieren', 'Die Gestirne', 'Gesteine', 'Den menschlichen Körper'], c: 0 },
        { p: 'Was ist Sozialisation?', o: ['Das Erlernen der Normen und Werte des eigenen Umfelds', 'Die Nutzung sozialer Netzwerke', 'Auf Partys gehen', 'In ein anderes Land ziehen'], c: 0 },
        { p: 'Was ist meist die erste Sozialisationsinstanz?', o: ['Die Familie', 'Die Regierung', 'Das Unternehmen', 'Das Militär'], c: 0 },
        { p: 'Was ist eine soziale Rolle?', o: ['Das Verhalten, das von einer Position erwartet wird', 'Nur eine Rolle in einem Theaterstück', 'Eine Art Steuer', 'Ein soziales Netzwerk'], c: 0 },
        { p: 'Welches davon ist eine soziale Institution?', o: ['Die Schule', 'Eine Wolke', 'Ein Fluss', 'Ein Vulkan'], c: 0 },
        { p: 'Was ist soziale Schichtung?', o: ['Die ungleiche Verteilung von Ressourcen, Macht und Ansehen in Schichten', 'Die Gliederung des Bodens in Schichten', 'Der Aufbau eines Gebäudes', 'Eine Art Wahl'], c: 0 },
        { p: 'Was ist soziale Mobilität?', o: ['Die Möglichkeit, die soziale Position zu verändern', 'Umziehen', 'Der Verkehr einer Stadt', 'Ins Ausland reisen'], c: 0 },
        { p: 'Welcher Faktor erleichtert soziale Mobilität in der Regel?', o: ['Bildung', 'Das Klima', 'Die Körpergröße', 'Das Sternzeichen'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Kultur und Vielfalt',
      teoria: [
        'In den Sozialwissenschaften ist Kultur alles, was eine Gruppe lernt und teilt: Sprache, Glaubensvorstellungen, Bräuche, Essen, Kunst, Techniken und Werte. Sie wird nicht über die Gene vererbt, sondern weitergegeben, und sie verändert sich mit der Zeit und durch den Kontakt zwischen Völkern.',
        'Die Ethnologie (Kulturanthropologie) untersucht die Vielfalt menschlicher Kulturen. Ihre klassische Methode ist die Feldforschung: monatelang mit einer Gemeinschaft leben und teilnehmend beobachten. Bronisław Malinowski machte sie Anfang des 20. Jahrhunderts auf den Trobriand-Inseln bekannt.',
        'Ethnozentrismus bedeutet, andere Kulturen nach den Maßstäben der eigenen zu beurteilen, als wäre diese die „normale“. Der Kulturrelativismus schlägt vor, jede Praxis in ihrem Kontext zu verstehen. Identitäten drücken sich in Symbolen und Ritualen aus: Flaggen, Feste, Übergangsriten wie eine Hochzeit oder ein Schulabschluss.',
      ],
      ejemplo: {
        enunciado: 'Ein Reisender sagt, das Essen eines anderen Landes sei „seltsam“, weil es nicht wie seines ist. Welche Haltung zeigt er?',
        pasos: [{ texto: 'Er beurteilt eine andere Kultur, indem er seine eigene zum Maßstab des Normalen macht.' }, { texto: 'Das ist Ethnozentrismus; der Kulturrelativismus würde ihn einladen, dieses Essen in seinem Kontext zu verstehen.' }],
      },
      preguntas: [
        { p: 'Was ist Kultur in den Sozialwissenschaften?', o: ['Alles, was eine Gruppe lernt und teilt', 'Nur die Kunst in Museen', 'Was über die Gene vererbt wird', 'Nur klassische Musik'], c: 0 },
        { p: 'Wie wird Kultur weitergegeben?', o: ['Sie wird gelernt und weitergegeben', 'Sie wird über die Gene vererbt', 'Sie wird gekauft', 'Sie wird nicht weitergegeben'], c: 0 },
        { p: 'Was untersucht die Ethnologie?', o: ['Die Vielfalt menschlicher Kulturen', 'Mineralien', 'Das Klima', 'Die Planeten'], c: 0 },
        { p: 'Worin besteht Feldforschung?', o: ['Mit einer Gemeinschaft leben und teilnehmend beobachten', 'Ein Feld bestellen', 'Nur Telefonumfragen durchführen', 'Bücher in einer Bibliothek lesen'], c: 0 },
        { p: 'Was ist Ethnozentrismus?', o: ['Andere Kulturen nach den Maßstäben der eigenen beurteilen', 'Andere Kulturen gründlich erforschen', 'Mehrere Sprachen sprechen', 'Im Stadtzentrum wohnen'], c: 0 },
        { p: 'Was schlägt der Kulturrelativismus vor?', o: ['Jede Praxis in ihrem Kontext zu verstehen', 'Dass eine Kultur überlegen ist', 'Dass alle Kulturen in allem gleich sind', 'Bräuche zu verbieten'], c: 0 },
        { p: 'Eine Hochzeit oder ein Schulabschluss sind Beispiele für …', o: ['Übergangsriten', 'Wirtschaftliche Institutionen', 'Gesetze', 'Volkszählungen'], c: 0 },
        { p: 'Wer machte die Feldforschung auf den Trobriand-Inseln bekannt?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Platon'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Bevölkerung, Migration und Städte',
      teoria: [
        'Die Demografie untersucht die Bevölkerung mit Zahlen. Die Geburtenrate zählt die Geburten pro 1000 Einwohner in einem Jahr (‰), die Sterberate die Todesfälle. Ihre Differenz ist das natürliche Bevölkerungswachstum; rechnet man die Wanderungen hinzu, ergibt sich das tatsächliche Wachstum.',
        'Die Menschheit überschritt 2022 die Marke von 8 Milliarden. Viele Länder durchliefen den „demografischen Übergang“: Zuerst sinkt die Sterblichkeit dank Medizin und Hygiene, die Bevölkerung wächst schnell, und danach sinkt auch die Geburtenrate. Heute altern mehrere Länder und haben wenige Geburten.',
        'Migration bewegt Menschen wegen Arbeit, Studium, Familie oder auf der Flucht vor Konflikten und Katastrophen. Seit 2007 lebt mehr als die Hälfte der Menschheit in Städten. Die Bevölkerungsdichte (Einwohner pro km²) hilft, sehr unterschiedliche Gebiete zu vergleichen.',
      ],
      formula: 'Geburtenrate (‰) = Geburten / Bevölkerung · 1000 · Dichte = Einwohner / km²',
      ejemplo: {
        enunciado: 'Eine Stadt mit 200.000 Einwohnern hat in einem Jahr 3000 Geburten und 1600 Todesfälle. Wie hoch ist ihr natürliches Wachstum?',
        pasos: [{ texto: 'Geburtenrate: $3000 / 200.000 · 1000 = 15$ ‰. Sterberate: $1600 / 200.000 · 1000 = 8$ ‰.' }, { texto: 'Natürliches Wachstum: $15 − 8 = 7$ ‰, also $0,7$ %.' }],
      },
      preguntas: [
        { p: 'Was untersucht die Demografie?', o: ['Die Bevölkerung', 'Vulkane', 'Gesetze', 'Preise'], c: 0 },
        { p: 'Wie wird die Geburtenrate angegeben?', o: ['Geburten pro 1000 Einwohner', 'Geburten pro Land', 'Einwohner pro km²', 'Anteil älterer Menschen in Prozent'], c: 0 },
        { p: 'Was ist das natürliche Bevölkerungswachstum?', o: ['Geburtenrate minus Sterberate', 'Geburtenrate plus Migration', 'Die Gesamtzahl der Einwohner', 'Die Fläche eines Landes'], c: 0 },
        { p: 'Wann überschritt die Menschheit die Marke von 8 Milliarden?', o: ['2022', '1900', '1950', 'Noch gar nicht'], c: 0 },
        { p: 'Was sinkt beim demografischen Übergang zuerst?', o: ['Die Sterblichkeit', 'Die Geburtenrate', 'Die Migration', 'Die Fläche'], c: 0 },
        { p: 'Wie berechnet man die Bevölkerungsdichte?', o: ['Einwohner geteilt durch km²', 'Km² geteilt durch Einwohner', 'Geburten geteilt durch Todesfälle', 'Einwohner pro Familie'], c: 0 },
        { p: 'Seit wann lebt mehr als die Hälfte der Menschheit in Städten?', o: ['Seit etwa 2007', 'Seit dem Mittelalter', 'Seit 1800', 'Das war noch nie so'], c: 0 },
        { p: 'Was ist ein häufiger Grund für Migration?', o: ['Arbeit suchen', 'Das Sternzeichen wechseln', 'Schwimmen lernen', 'Eine Finsternis sehen'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Angebot, Nachfrage und Entscheidungen',
      teoria: [
        'Die Wirtschaftswissenschaft untersucht, wie wir knappe Ressourcen nutzen, um Bedürfnisse zu befriedigen. Da man nicht alles haben kann, heißt Wählen auch Verzichten: Opportunitätskosten sind der Wert der besten Alternative, auf die du verzichtest. Eine Stunde Lernen kostet die Stunde Spielen, die du nicht hattest.',
        'Auf einem Markt ist die Nachfrage die Menge, die Verbraucher zu jedem Preis kaufen wollen: Je teurer, desto weniger wird gekauft. Das Angebot ist die Menge, die Produzenten verkaufen wollen: Je teurer, desto mehr wird angeboten. Wo sich beide schneiden, liegt der Gleichgewichtspreis.',
        'Liegt der Preis über dem Gleichgewicht, gibt es zu viel Ware (Angebotsüberschuss); liegt er darunter, fehlt sie (Knappheit). Ein gesetzlicher Höchstpreis unterhalb des Gleichgewichts führt zu Knappheit. Steigt die Nachfrage nach etwas, etwa wegen eines Trends, steigt meist auch sein Preis.',
      ],
      formula: 'Gleichgewicht: Qd = Qs',
      ejemplo: {
        enunciado: 'Die Nachfrage ist Qd = 100 − 2·P und das Angebot Qs = 20 + 2·P. Wie hoch ist der Gleichgewichtspreis?',
        pasos: [{ texto: 'Gleichsetzen: $100 − 2·P = 20 + 2·P$, also $80 = 4·P$.' }, { texto: '$P = 20$, und es werden $Q = 20 + 2 · 20 = 60$ Einheiten gehandelt.' }],
      },
      preguntas: [
        { p: 'Was sind Opportunitätskosten?', o: ['Der Wert der besten Alternative, auf die du verzichtest', 'Der Preis eines Produkts im Angebot', 'Eine Steuer', 'Der Mindestlohn'], c: 0 },
        { p: 'Steigt der Preis eines Produkts, wird die nachgefragte Menge normalerweise …', o: ['Sinken', 'Steigen', 'Gleich bleiben', 'Ganz verschwinden'], c: 0 },
        { p: 'Steigt der Preis, wird die angebotene Menge normalerweise …', o: ['Steigen', 'Sinken', 'Gleich bleiben', 'Auf null fallen'], c: 0 },
        { p: 'Was ist der Gleichgewichtspreis?', o: ['Der Preis, bei dem die nachgefragte Menge der angebotenen entspricht', 'Der höchstmögliche Preis', 'Der Preis, den immer die Regierung festlegt', 'Der Selbstkostenpreis'], c: 0 },
        { p: 'Liegt der Preis unter dem Gleichgewicht, gibt es …', o: ['Knappheit', 'Einen Angebotsüberschuss', 'Gleichgewicht', 'Sicher Inflation'], c: 0 },
        { p: 'Wozu führt ein Höchstpreis unterhalb des Gleichgewichts?', o: ['Zu Knappheit', 'Zu überschüssiger Ware', 'Zu mehr Angebot', 'Zu nichts'], c: 0 },
        { p: 'Wird ein Produkt zum Trend und steigt seine Nachfrage, dann wird sein Preis tendenziell …', o: ['Steigen', 'Sinken', 'Immer gleich bleiben', 'Auf null fallen'], c: 0 },
        { p: 'Was untersucht die Wirtschaftswissenschaft?', o: ['Wie man knappe Ressourcen nutzt, um Bedürfnisse zu befriedigen', 'Nur das Geld der Banken', 'Nur die Börse', 'Gesteine und Mineralien'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'BIP, Inflation und Beschäftigung',
      teoria: [
        'Die Makroökonomie betrachtet die Wirtschaft eines ganzen Landes. Das Bruttoinlandsprodukt (BIP) ist der Wert aller in einem Jahr produzierten Endgüter und Dienstleistungen; geteilt durch die Bevölkerung ergibt es das BIP pro Kopf, nützlich für Ländervergleiche, auch wenn es weder die Verteilung des Wohlstands noch das Wohlergehen misst.',
        'Inflation ist der allgemeine Anstieg der Preise: Mit demselben Geld kauft man weniger. Gemessen wird sie mit dem Preisindex eines Warenkorbs. Eine niedrige und stabile Inflation gilt als gesund; eine sehr hohe macht ärmer, vor allem Menschen mit festem Einkommen.',
        'Die Arbeitslosigkeit zählt Menschen, die Arbeit suchen und keine finden. Regierungen setzen die Fiskalpolitik ein (Steuern und Staatsausgaben), Zentralbanken die Geldpolitik (Leitzinsen): Höhere Zinsen verteuern Kredite und bremsen meist die Inflation.',
      ],
      formula: 'Inflation (%) = (neuer Preis − alter Preis) / alter Preis · 100',
      ejemplo: {
        enunciado: 'Ein Warenkorb kostete 500 und ein Jahr später 530. Wie hoch war die Inflation?',
        pasos: [{ texto: 'Er stieg um $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'Was misst das BIP?', o: ['Den Wert der in einem Jahr produzierten Endgüter und Dienstleistungen', 'Die Zahl der Einwohner', 'Die Verschuldung der Haushalte', 'Den Ölpreis'], c: 0 },
        { p: 'Was ist das BIP pro Kopf?', o: ['Das BIP geteilt durch die Bevölkerung', 'Das BIP einer Stadt', 'Der Mindestlohn', 'Die Steuern pro Person'], c: 0 },
        { p: 'Was misst das BIP pro Kopf schlecht?', o: ['Wie der Wohlstand verteilt ist', 'Die Gesamtproduktion', 'Die Größe der Wirtschaft', 'Den Wert des Produzierten'], c: 0 },
        { p: 'Was ist Inflation?', o: ['Der allgemeine Anstieg der Preise', 'Das Sinken der Löhne', 'Das Wachstum der Bevölkerung', 'Eine Art Steuer'], c: 0 },
        { p: 'Wem schadet eine hohe Inflation am meisten?', o: ['Menschen mit festem Einkommen', 'Niemandem', 'Nur den Banken', 'Nur Touristen'], c: 0 },
        { p: 'Was ist Fiskalpolitik?', o: ['Steuern und Staatsausgaben', 'Entscheidungen der Polizei', 'Verkehrsregeln', 'Grenzkontrollen'], c: 0 },
        { p: 'Was tut eine Zentralbank meist, um die Inflation zu bremsen?', o: ['Die Leitzinsen erhöhen', 'Mehr Geld drucken', 'Alle Steuern senken', 'Geschäfte schließen'], c: 0 },
        { p: 'Wer gilt als arbeitslos?', o: ['Wer Arbeit sucht und keine findet', 'Jeder ohne Gehalt', 'Studierende', 'Rentner'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Handel und Globalisierung',
      teoria: [
        'Länder treiben Handel, weil niemand alles gut produziert. Adam Smith verteidigte die Spezialisierung, und David Ricardo erklärte den komparativen Vorteil: Es lohnt sich, das herzustellen, wofür deine Opportunitätskosten am geringsten sind, und den Rest einzutauschen – selbst wenn ein anderer in allem besser ist.',
        'Exporte sind, was ein Land ins Ausland verkauft, Importe, was es einkauft. Zölle sind Abgaben auf Importe: Sie verteuern ausländische Waren und schützen heimische Produzenten, erhöhen aber die Preise für Verbraucher. Die Handelsbilanz vergleicht Exporte und Importe.',
        'Globalisierung ist die zunehmende Verflechtung der Volkswirtschaften der Welt. Ein Handy wird in einem Land entworfen, seine Teile werden in anderen gefertigt und es wird in wieder einem anderen montiert: eine globale Wertschöpfungskette. Sie bringt günstigere Produkte und Wachstum, aber auch Abhängigkeiten zwischen Ländern und Herausforderungen für manche Branchen.',
      ],
      ejemplo: {
        enunciado: 'Ein Land erhebt einen Zoll von 20 % auf importierte Autos. Welche Folgen erwartest du?',
        pasos: [{ texto: 'Ausländische Autos werden teurer, was die heimischen Hersteller begünstigt.' }, { texto: 'Die Verbraucher zahlen mehr und haben weniger günstige Optionen zur Auswahl.' }],
      },
      preguntas: [
        { p: 'Warum treiben Länder Handel?', o: ['Weil niemand alles gut produziert', 'Weil die UNO es vorschreibt', 'Nur wegen des Tourismus', 'Sie treiben keinen Handel'], c: 0 },
        { p: 'Wer erklärte den komparativen Vorteil?', o: ['David Ricardo', 'Karl Marx', 'Aristoteles', 'Newton'], c: 0 },
        { p: 'Was sind Exporte?', o: ['Was ein Land ins Ausland verkauft', 'Was ein Land im Ausland kauft', 'Inländische Steuern', 'Ankommende Touristen'], c: 0 },
        { p: 'Was ist ein Zoll?', o: ['Eine Abgabe auf Importe', 'Eine Subvention für Exporte', 'Eine Währung', 'Ein Friedensvertrag'], c: 0 },
        { p: 'Wem schadet ein Zoll normalerweise?', o: ['Den Verbrauchern, die mehr zahlen', 'Den heimischen Produzenten', 'Niemandem', 'Nur der Regierung'], c: 0 },
        { p: 'Was ist die Handelsbilanz?', o: ['Der Vergleich zwischen Exporten und Importen', 'Eine Marktwaage', 'Das Haushaltsbudget einer Familie', 'Die Zahl der Unternehmen'], c: 0 },
        { p: 'Was ist eine globale Wertschöpfungskette?', o: ['Die Herstellung eines Guts, verteilt auf mehrere Länder', 'Eine Ladenkette', 'Ein Schmuckstück', 'Eine internationale Bank'], c: 0 },
        { p: 'Was verteidigte Adam Smith?', o: ['Spezialisierung und Austausch', 'Dass jedes Land alles allein herstellt', 'Ein Handelsverbot', 'Die Abschaffung des Geldes'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'Staat und Regierung',
      teoria: [
        'Ein Staat hat ein Staatsgebiet, ein Staatsvolk und eine Regierung mit souveräner Gewalt: Er kann Gesetze erlassen, Steuern erheben und Recht sprechen. Max Weber definierte ihn über das Monopol legitimer Gewaltsamkeit auf seinem Gebiet.',
        'Es gibt verschiedene Regierungsformen. In einer Demokratie geht die Macht von den Bürgerinnen und Bürgern aus, die ihre Vertreter in freien, regelmäßigen Wahlen bestimmen; in einer Autokratie konzentriert sich die Macht bei einer Person oder Gruppe ohne echte Kontrolle. Eine Monarchie kann absolut oder parlamentarisch sein, und eine Republik hat ein gewähltes Staatsoberhaupt.',
        'Montesquieu schlug die Gewaltenteilung vor, damit sich die Gewalten gegenseitig kontrollieren: Die Legislative macht die Gesetze, die Exekutive setzt sie um und regiert, und die Judikative entscheidet, ob sie eingehalten werden. Die Verfassung ist das oberste Gesetz, das den Staat ordnet und die Rechte anerkennt.',
      ],
      ejemplo: {
        enunciado: 'Ein Gericht hebt ein Gesetz auf, weil es der Verfassung widerspricht. Welches Prinzip wirkt hier?',
        pasos: [{ texto: 'Die Judikative kontrolliert, was die Legislative beschlossen hat.' }, { texto: 'Das ist die Gewaltenteilung, mit der Verfassung als oberstem Gesetz.' }],
      },
      preguntas: [
        { p: 'Welche Elemente hat ein Staat?', o: ['Staatsgebiet, Staatsvolk und eine souveräne Regierung', 'Nur eine Flagge', 'Nur eine Armee', 'Nur eine Hauptstadt'], c: 0 },
        { p: 'Wie definierte Weber den Staat?', o: ['Über das Monopol legitimer Gewaltsamkeit', 'Über seinen Reichtum', 'Über seine Sprache', 'Über seine Religion'], c: 0 },
        { p: 'Von wem geht in einer Demokratie die Macht aus?', o: ['Von den Bürgerinnen und Bürgern', 'Von einer einzigen Familie', 'Vom Militär', 'Von den Banken'], c: 0 },
        { p: 'Wer schlug die Gewaltenteilung vor?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'Was macht die Legislative?', o: ['Sie macht die Gesetze', 'Sie urteilt über Straftaten', 'Sie führt allein das Militär', 'Sie kassiert Verkehrsbußgelder'], c: 0 },
        { p: 'Was macht die Judikative?', o: ['Sie entscheidet, ob Gesetze eingehalten werden', 'Sie macht die Gesetze', 'Sie regiert im Alltag', 'Sie organisiert immer die Wahlen'], c: 0 },
        { p: 'Was ist die Verfassung?', o: ['Das oberste Gesetz, das den Staat ordnet', 'Eine Schulordnung', 'Ein Arbeitsvertrag', 'Die Nationalhymne'], c: 0 },
        { p: 'Was kennzeichnet eine Republik?', o: ['Ihr Staatsoberhaupt wird gewählt', 'Sie hat immer einen König', 'Sie hat keine Gesetze', 'Sie hat keine Regierung'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Menschenrechte und Bürgerschaft',
      teoria: [
        'Menschenrechte sind die Rechte, die jeder Mensch allein deshalb hat, weil er Mensch ist – unabhängig von Herkunft, Geschlecht, Religion oder Meinung. Sie sind universell, unveräußerlich (man kann sie weder wegnehmen noch verkaufen) und unteilbar. Die Allgemeine Erklärung der Menschenrechte wurde 1948 von der UNO verabschiedet.',
        'Meist teilt man sie in bürgerliche und politische Rechte (Leben, Meinungsfreiheit, Wahlrecht, faires Verfahren) und wirtschaftliche, soziale und kulturelle Rechte (Bildung, Gesundheit, Arbeit, Wohnen). In jüngerer Zeit spricht man auch von kollektiven Rechten, etwa dem Recht auf eine gesunde Umwelt.',
        'Bürgerschaft ist die Zugehörigkeit zu einem politischen Gemeinwesen mit Rechten und Pflichten: wählen, Steuern zahlen, Gesetze befolgen, sich beteiligen. Geschützt werden die Rechte durch Gerichte, Ombudsstellen und internationale Organisationen, und sie erweitern sich durch die Beteiligung der Gesellschaft.',
      ],
      ejemplo: {
        enunciado: 'Ein Mensch wird ohne Prozess und ohne Anwalt festgenommen und verurteilt. Welches Recht wird verletzt?',
        pasos: [{ texto: 'Jeder Angeklagte hat das Recht, sich vor einem unabhängigen Gericht zu verteidigen.' }, { texto: 'Verletzt wird das Recht auf ein faires Verfahren, ein bürgerliches Recht, das die Allgemeine Erklärung anerkennt.' }],
      },
      preguntas: [
        { p: 'Wer hat Menschenrechte?', o: ['Jeder Mensch, allein weil er Mensch ist', 'Nur die Staatsbürger eines Landes', 'Nur Erwachsene', 'Nur wer Steuern zahlt'], c: 0 },
        { p: 'Wann wurde die Allgemeine Erklärung der Menschenrechte verabschiedet?', o: ['1948', '1789', '1918', '2000'], c: 0 },
        { p: 'Was bedeutet es, dass Rechte unveräußerlich sind?', o: ['Dass man sie weder wegnehmen noch verkaufen kann', 'Dass sie nur für Ausländer gelten', 'Dass sie sich jedes Jahr ändern', 'Dass man sie kaufen kann'], c: 0 },
        { p: 'Welches ist ein bürgerliches und politisches Recht?', o: ['Die Meinungsfreiheit', 'Das Wohnen', 'Die Gesundheit', 'Bezahlter Urlaub'], c: 0 },
        { p: 'Welches ist ein wirtschaftliches, soziales oder kulturelles Recht?', o: ['Bildung', 'Das Wahlrecht', 'Ein faires Verfahren', 'Die Versammlungsfreiheit'], c: 0 },
        { p: 'Was ist Bürgerschaft?', o: ['Zugehörigkeit zu einem politischen Gemeinwesen mit Rechten und Pflichten', 'In einer Stadt wohnen', 'Einen Reisepass besitzen', 'Den Nahverkehr bezahlen'], c: 0 },
        { p: 'Welches ist eine staatsbürgerliche Pflicht?', o: ['Die Gesetze befolgen', 'Ein Auto besitzen', 'Ins Ausland reisen', 'Soziale Netzwerke nutzen'], c: 0 },
        { p: 'Wer schützt die Rechte, wenn sie verletzt werden?', o: ['Gerichte, Ombudsstellen und internationale Organisationen', 'Niemand', 'Nur die Medien', 'Die Unternehmen'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Internationale Beziehungen',
      teoria: [
        'Die internationalen Beziehungen untersuchen, wie Staaten und andere Akteure miteinander umgehen: internationale Organisationen, Unternehmen und zivilgesellschaftliche Organisationen. Der Westfälische Frieden von 1648 gilt meist als Ursprung des Systems souveräner Staaten, die einander als gleichberechtigt anerkennen.',
        'Die Diplomatie löst Konflikte durch Verhandlungen, über Botschaften und Verträge. Nach dem Zweiten Weltkrieg wurden 1945 die Vereinten Nationen (UNO) gegründet, um den Frieden zu sichern und die Zusammenarbeit zu fördern; ihr Sicherheitsrat hat fünf ständige Mitglieder mit Vetorecht.',
        'Es gibt auch regionale und thematische Organisationen: die Europäische Union, die Afrikanische Union, die Welthandelsorganisation oder die Weltgesundheitsorganisation. Die großen Herausforderungen – Klima, Pandemien, Migration – machen an keiner Grenze halt und erfordern Zusammenarbeit, wie das Pariser Klimaabkommen.',
      ],
      ejemplo: {
        enunciado: 'Zwei Länder streiten über eine Grenze und lassen ein internationales Gericht entscheiden. Welchen Weg wählen sie?',
        pasos: [{ texto: 'Sie verzichten auf Gewalt und suchen eine Lösung nach dem Völkerrecht.' }, { texto: 'Das ist ein friedlicher Weg, wie ihn der Internationale Gerichtshof der UNO bietet.' }],
      },
      preguntas: [
        { p: 'Welcher Vertrag gilt als Ursprung des Systems souveräner Staaten?', o: ['Der Westfälische Frieden', 'Das Pariser Klimaabkommen', 'Die Magna Carta', 'Der Vertrag von Maastricht'], c: 0 },
        { p: 'Wann wurde die UNO gegründet?', o: ['1945', '1918', '1648', '1989'], c: 0 },
        { p: 'Wozu wurde die UNO gegründet?', o: ['Um den Frieden zu sichern und die Zusammenarbeit zu fördern', 'Um alle Länder zu regieren', 'Um die Olympischen Spiele auszurichten', 'Um eine Weltwährung auszugeben'], c: 0 },
        { p: 'Wie viele ständige Mitglieder hat der Sicherheitsrat?', o: ['Fünf', 'Zehn', 'Eines', 'Alle Länder'], c: 0 },
        { p: 'Was ist Diplomatie?', o: ['Konflikte durch Verhandlungen lösen', 'Krieg erklären', 'Grenzen schließen', 'Zölle erhöhen'], c: 0 },
        { p: 'Welche Organisation befasst sich mit dem Welthandel?', o: ['Die Welthandelsorganisation', 'Die Weltgesundheitsorganisation', 'Die UNESCO', 'Die FIFA'], c: 0 },
        { p: 'Warum erfordern globale Herausforderungen Zusammenarbeit?', o: ['Weil sie an keiner einzelnen Grenze haltmachen', 'Weil es gerade Trend ist', 'Weil sie klein sind', 'Das tun sie nicht'], c: 0 },
        { p: 'Worum geht es im Pariser Abkommen?', o: ['Um den Klimawandel', 'Um den Weinhandel', 'Um die Französische Revolution', 'Um Fußball'], c: 0 },
      ],
      fechas: [
        { t: 'Westfälischer Frieden', a: 1648 },
        { t: 'Verfassung der Vereinigten Staaten', a: 1787 },
        { t: 'Erklärung der Menschen- und Bürgerrechte', a: 1789 },
        { t: 'Gründung der UNO', a: 1945 },
        { t: 'Allgemeine Erklärung der Menschenrechte', a: 1948 },
        { t: 'Vertrag von Maastricht (Europäische Union)', a: 1992 },
        { t: 'Gründung der Welthandelsorganisation', a: 1995 },
        { t: 'Pariser Klimaabkommen', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Wie wir uns als Gesellschaft organisieren, was Kultur ist und wie sich Bevölkerung, Migration und Städte verändern.',
      errores: [
        'Glauben, Kultur werde über die Gene vererbt: Sie wird gelernt.',
        'Andere Bräuche als „seltsam“ abtun, ohne ihren Kontext zu verstehen.',
        'Natürliches Wachstum (Geburten minus Todesfälle) mit dem Gesamtwachstum verwechseln, das die Migration einrechnet.',
      ],
      consejo: 'Denk an drei Rollen, die du heute hast, und daran, was in jeder von dir erwartet wird.',
    },
    economia: {
      intro: 'Wie wir mit knappen Ressourcen entscheiden, wie Preise entstehen und was BIP, Inflation und Handel zwischen Ländern messen.',
      errores: [
        'Die Opportunitätskosten vergessen: Wer etwas wählt, verzichtet immer auf etwas anderes.',
        'Den Anstieg EINES Preises mit Inflation verwechseln, die ein allgemeiner Anstieg ist.',
        'Das BIP pro Kopf als Maß für das Wohlergehen aller nehmen: Es sagt nichts über die Verteilung.',
      ],
      consejo: 'Um das Gleichgewicht zu finden, setze Nachfrage und Angebot gleich und löse nach P auf.',
    },
    politica: {
      intro: 'Was der Staat ist, wie die Macht verteilt wird, welche Rechte wir haben und wie Länder miteinander umgehen.',
      errores: [
        'Staat und Regierung verwechseln: Die Regierung wechselt, der Staat bleibt.',
        'Meinen, Menschenrechte gälten nur für die Staatsbürger eines Landes: Sie stehen jedem Menschen zu.',
        'Glauben, die UNO sei eine Weltregierung: Sie koordiniert souveräne Staaten.',
      ],
      consejo: 'Such die Verfassung deines Landes und finde heraus, wie sie die drei Gewalten verteilt.',
    },
  },
}
