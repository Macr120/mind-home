import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'Wielkie pytania',
    conocer: 'Poznanie i rozumowanie',
    etica: 'Etyka i społeczeństwo',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'Czym jest filozofia?',
      teoria: [
        'Filozofia znaczy „umiłowanie mądrości”. Narodziła się, gdy niektórzy myśliciele zamiast tłumaczyć świat mitami zaczęli szukać racji: w Grecji, około VI wieku p.n.e., Tales z Miletu twierdził, że wszystko pochodzi z wody. W tym samym czasie Konfucjusz w Chinach i Budda w Indiach zastanawiali się, jak żyć.',
        'Sokrates niczego nie napisał, a jednak zmienił sposób myślenia: pytał i dopytywał, aż wychodziło na jaw, że to, co uważaliśmy za oczywiste, wcale nie jest jasne (metoda sokratejska). Jego punkt wyjścia streszcza zdanie „Wiem, że nic nie wiem”. Jego uczeń Platon założył Akademię, a Arystoteles, uczeń Platona, Likejon.',
        'Filozofia dzieli się na dziedziny: metafizyka pyta, co istnieje; epistemologia, co możemy poznać; logika, jak poprawnie rozumować; etyka, jak powinniśmy postępować; estetyka, czym jest piękno; a filozofia polityczna, jak urządzić społeczeństwo.',
      ],
      ejemplo: {
        enunciado: 'Ktoś mówi: „Być odważnym to nie odczuwać strachu”. Jak odpowiedziałby Sokrates?',
        pasos: [
          { texto: 'Pytaniem: „A czy ten, kto nie czuje strachu, bo nie dostrzega niebezpieczeństwa, jest odważny, czy raczej lekkomyślny?”.' },
          { texto: 'Definicja okazuje się niepełna i trzeba ją doprecyzować: być może odważny jest ten, kto postępuje słusznie MIMO strachu.' },
        ],
      },
      preguntas: [
        { p: 'Co znaczy słowo „filozofia”?', o: ['Umiłowanie mądrości', 'Nauka o liczbach', 'Badanie bogów', 'Sztuka mówienia'], c: 0 },
        { p: 'Co cechuje metodę sokratejską?', o: ['Zadawanie pytań, by zbadać to, co rzekomo wiemy', 'Pisanie długich traktatów', 'Przeprowadzanie doświadczeń w laboratorium', 'Powtarzanie słów mędrców'], c: 0 },
        { p: 'Kto założył Akademię?', o: ['Platon', 'Sokrates', 'Tales', 'Konfucjusz'], c: 0 },
        { p: 'Kto był uczniem Platona i założył Likejon?', o: ['Arystoteles', 'Sokrates', 'Kartezjusz', 'Kant'], c: 0 },
        { p: 'Która dziedzina filozofii bada, jak powinniśmy postępować?', o: ['Etyka', 'Logika', 'Estetyka', 'Metafizyka'], c: 0 },
        { p: 'O co pyta epistemologia?', o: ['Co i jak możemy poznać', 'Czym jest piękno', 'Jak rządzić państwem', 'Jak wielki jest wszechświat'], c: 0 },
        { p: 'Co się zmieniło, gdy w Grecji narodziła się filozofia?', o: ['Zamiast mitów zaczęto szukać racji', 'Przestano myśleć o przyrodzie', 'Zakazano zadawania pytań', 'Wynaleziono pismo'], c: 0 },
        { p: 'Który chiński myśliciel rozważał w VI wieku p.n.e. cnotę i społeczeństwo?', o: ['Konfucjusz', 'Platon', 'Kant', 'Kartezjusz'], c: 0 },
      ],
      fechas: [
        { t: 'Tales z Miletu przepowiada zaćmienie', a: -585 },
        { t: 'Śmierć Sokratesa', a: -399 },
        { t: 'Platon zakłada Akademię', a: -387 },
        { t: 'Arystoteles zakłada Likejon', a: -335 },
        { t: 'Augustyn z Hippony pisze „Wyznania”', a: 397 },
        { t: 'Kartezjusz publikuje „Rozprawę o metodzie”', a: 1637 },
        { t: 'Kant publikuje „Krytykę czystego rozumu”', a: 1781 },
        { t: 'Simone de Beauvoir publikuje „Drugą płeć”', a: 1949 },
        { t: 'Rawls publikuje „Teorię sprawiedliwości”', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'Umysł i świadomość',
      teoria: [
        'Problem psychofizyczny (umysł–ciało) pyta, jak myśli i uczucia mają się do ciała i mózgu. Kartezjusz bronił dualizmu: umysł i ciało miałyby być dwiema odrębnymi substancjami, jedną myślącą, drugą zajmującą przestrzeń.',
        'Materializm (fizykalizm) głosi, że umysł to po prostu to, co robi mózg: nie istnieje nic poza materią. Funkcjonalizm określa stany umysłowe przez to, co robią, a nie przez to, z czego są zbudowane, i dlatego dopuszcza możliwość, że maszyna myśli.',
        '„Trudny problem” świadomości pyta, dlaczego w ogóle istnieje subiektywne doświadczenie, to, „jak to jest” widzieć czerwień. Alan Turing zaproponował, by oceniać, czy maszyna myśli, po tym, czy jej rozmowy nie da się odróżnić od rozmowy z człowiekiem: to test Turinga, o którym znów dyskutuje się w dobie sztucznej inteligencji.',
      ],
      ejemplo: {
        enunciado: 'Chatbot rozmawia jak człowiek. Czy według testu Turinga myśli? Co zarzuciłby krytyk?',
        pasos: [
          { texto: 'Dla Turinga, jeśli nie potrafimy go odróżnić od człowieka, mamy ten sam powód, by powiedzieć, że myśli.' },
          { texto: 'Krytyk odpowiedziałby, że naśladowanie rozmowy nie dowodzi ani rozumienia, ani subiektywnego doświadczenia.' },
        ],
      },
      preguntas: [
        { p: 'O co pyta problem psychofizyczny?', o: ['Jak umysł ma się do ciała', 'Ile waży mózg', 'Dlaczego śnimy', 'Jak nauczyć się języka'], c: 0 },
        { p: 'Czego bronił Kartezjusz?', o: ['Dualizmu: umysł i ciało to odrębne substancje', 'Tezy, że umysł nie istnieje', 'Tezy, że wszystko jest wodą', 'Tezy, że maszyny myślą'], c: 0 },
        { p: 'Co materializm głosi o umyśle?', o: ['Że jest tym, co robi mózg', 'Że jest nieśmiertelną duszą', 'Że znajduje się poza ciałem', 'Że nie można go badać'], c: 0 },
        { p: 'Jak funkcjonalizm określa stan umysłowy?', o: ['Przez to, co robi, a nie z czego jest zbudowany', 'Przez jego wagę', 'Przez jego kolor', 'Przez wiek danej osoby'], c: 0 },
        { p: 'Czym jest „trudny problem” świadomości?', o: ['Pytaniem, dlaczego istnieje subiektywne doświadczenie', 'Pytaniem, jak szybciej zapamiętywać', 'Pytaniem, ile jest neuronów', 'Pytaniem, dlaczego zapominamy'], c: 0 },
        { p: 'Co proponuje test Turinga?', o: ['Oceniać, czy maszyna myśli, po tym, czy jej rozmowa wydaje się ludzka', 'Mierzyć inteligencję liczbami', 'Sprawdzać, czy maszyna czuje ból', 'Liczyć słowa w tekście'], c: 0 },
        { p: 'Która teoria dopuszcza możliwość, że maszyna ma umysł?', o: ['Funkcjonalizm', 'Dualizm substancjalny', 'Mit', 'Żadna'], c: 0 },
        { p: 'Jaki zarzut stawia się testowi Turinga?', o: ['Naśladowanie rozmowy nie dowodzi rozumienia', 'Jest zbyt trudny do przeprowadzenia', 'Nadaje się tylko dla zwierząt', 'Nie używa pytań'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Wolność i determinizm',
      teoria: [
        'Determinizm głosi, że wszystko, co się dzieje, łącznie z naszymi decyzjami, jest wywołane przez to, co było wcześniej, i przez prawa przyrody. Jeśli tak jest, czy mogliśmy postąpić inaczej?',
        'Libertarianie (w sensie metafizycznym) uważają, że jesteśmy naprawdę wolni, a determinizm jest fałszywy przynajmniej w odniesieniu do naszych decyzji. Kompatybiliści, jak David Hume, twierdzą, że wolność i determinizm się nie wykluczają: jesteś wolny, jeśli działasz zgodnie z własnymi pragnieniami i nikt cię nie zmusza, nawet jeśli te pragnienia mają przyczyny.',
        'Egzystencjalizm Jeana-Paula Sartre’a postawił wolność w centrum: „człowiek jest skazany na wolność”, bo nawet niewybieranie jest wyborem, a my odpowiadamy za to, co z siebie robimy. To pytanie ma znaczenie w prawdziwym życiu: od niego zależy, jak rozumiemy odpowiedzialność i karę.',
      ],
      ejemplo: {
        enunciado: 'Ania wybiera herbatę zamiast kawy, bo ma na nią ochotę. Jej wybór ma przyczyny (gusta, nawyki). Czy jest wolna?',
        pasos: [
          { texto: 'Kompatybilista powiedziałby, że tak: działa zgodnie z własnym pragnieniem i nikt jej nie zmusza.' },
          { texto: 'Ścisły determinista odpowiedziałby, że przy tych przyczynach nie mogła wybrać inaczej; libertarianin, że mogła.' },
        ],
      },
      preguntas: [
        { p: 'Co głosi determinizm?', o: ['Że wszystko, łącznie z decyzjami, ma wcześniejsze przyczyny', 'Że wszystko dzieje się przypadkiem', 'Że jesteśmy całkowicie wolni', 'Że przyszłość nie istnieje'], c: 0 },
        { p: 'Co twierdzą kompatybiliści?', o: ['Że wolność i determinizm mogą współistnieć', 'Że nikt nie jest wolny', 'Że wszystko jest przypadkiem', 'Że prawa przyrody nie istnieją'], c: 0 },
        { p: 'Który filozof jest klasycznym kompatybilistą?', o: ['David Hume', 'Platon', 'Tales', 'Konfucjusz'], c: 0 },
        { p: 'Co libertarianie sądzą o wolności?', o: ['Że jesteśmy naprawdę wolni, a determinizm jest fałszywy', 'Że nie istnieje', 'Że wolni są tylko królowie', 'Że zależy od pieniędzy'], c: 0 },
        { p: '„Człowiek jest skazany na wolność” to myśl…', o: ['Sartre’a', 'Arystotelesa', 'Hume’a', 'Kartezjusza'], c: 0 },
        { p: 'Kiedy według kompatybilisty jesteś wolny?', o: ['Gdy działasz zgodnie ze swoimi pragnieniami, bez przymusu', 'Nigdy', 'Tylko gdy twoje czyny nie mają przyczyny', 'Tylko we śnie'], c: 0 },
        { p: 'Dlaczego spór o wolność ma znaczenie?', o: ['Wpływa na to, jak rozumiemy odpowiedzialność', 'Nie ma żadnych konsekwencji', 'Ma znaczenie tylko w matematyce', 'Dotyczy tylko klimatu'], c: 0 },
        { p: 'Według Sartre’a niewybieranie jest…', o: ['Również wyborem', 'Sposobem, by nie ponosić odpowiedzialności', 'Niemożliwe', 'Najwyższą wolnością'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Dobre rozumowanie: logika',
      teoria: [
        'Argument składa się z przesłanek (racji) i wniosku. W argumencie dedukcyjnym, jeśli przesłanki są prawdziwe, wniosek musi być prawdziwy: „Wszyscy ludzie są śmiertelni; Sokrates jest człowiekiem; zatem Sokrates jest śmiertelny”. Taki schemat to sylogizm, który badał Arystoteles.',
        'Argument jest poprawny (logicznie ważny), jeśli jego forma gwarantuje wniosek, nawet gdy przesłanki są fałszywe: „wszystkie ryby latają; Nemo jest rybą; zatem Nemo lata” jest poprawny, choć fałszywy. Jest trafny (rzetelny), gdy dodatkowo przesłanki są prawdziwe.',
        'Indukcja uogólnia na podstawie przypadków: „wszystkie łabędzie, jakie widziałem, są białe, więc wszystkie są białe”. Jest użyteczna, ale nie daje pewności: w Australii żyją czarne łabędzie. Tak rozumuje wiele nauk, zawsze gotowych się poprawić.',
      ],
      ejemplo: {
        enunciado: '„Jeśli pada, ziemia jest mokra. Ziemia jest mokra. Zatem padało”. Czy to poprawne rozumowanie?',
        pasos: [
          { texto: 'Nie: ziemia może być mokra z innego powodu, na przykład przez zraszacz.' },
          { texto: 'To błąd afirmacji następnika. Poprawnie byłoby: „pada, zatem ziemia jest mokra”.' },
        ],
      },
      preguntas: [
        { p: 'Czym są przesłanki argumentu?', o: ['Racjami, które wspierają wniosek', 'Wnioskiem', 'Tytułem', 'Pytaniami'], c: 0 },
        { p: 'W poprawnym argumencie dedukcyjnym o prawdziwych przesłankach wniosek jest…', o: ['Koniecznie prawdziwy', 'Prawdopodobnie fałszywy', 'Zawsze wątpliwy', 'Bez znaczenia'], c: 0 },
        { p: 'Kto badał sylogizm?', o: ['Arystoteles', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '„Wszystkie ryby latają; Nemo jest rybą; zatem Nemo lata” to argument…', o: ['Poprawny, ale nietrafny', 'Trafny', 'Niepoprawny', 'Indukcyjny'], c: 0, x: 'Forma jest prawidłowa (poprawny), ale jedna przesłanka jest fałszywa, więc nie jest trafny.' },
        { p: 'Czym jest indukcja?', o: ['Uogólnianiem na podstawie zaobserwowanych przypadków', 'Wnioskowaniem z absolutną pewnością', 'Wymyślaniem przesłanek', 'Zaprzeczaniem wnioskowi'], c: 0 },
        { p: 'Czego uczy przykład czarnych łabędzi?', o: ['Indukcja nie daje pewności', 'Wszystkie łabędzie są białe', 'Dedukcja zawsze zawodzi', 'Łabędzie nie istnieją'], c: 0 },
        { p: '„Jeśli pada, ziemia jest mokra; jest mokra; zatem padało” to…', o: ['Błąd: afirmacja następnika', 'Poprawny argument', 'Prawidłowy sylogizm', 'Doskonała indukcja'], c: 0 },
        { p: 'Argument jest trafny, gdy…', o: ['Jest poprawny, a jego przesłanki prawdziwe', 'Jest długi', 'Przekonuje większość', 'Używa terminów fachowych'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'Co możemy wiedzieć?',
      teoria: [
        'Od czasów Platona wiedzę definiuje się jako prawdziwe i uzasadnione przekonanie: nie wystarczy trafić przypadkiem, trzeba mieć dobre racje. Epistemologia bada, co liczy się jako dobra racja.',
        'Racjonaliści, jak Kartezjusz, ufali rozumowi: wątpiąc we wszystko, doszedł do czegoś niepowątpiewalnego: „myślę, więc jestem”. Empiryści, jak John Locke i David Hume, twierdzili, że cała wiedza pochodzi z doświadczenia: umysł jest na początku czystą tablicą.',
        'Immanuel Kant próbował połączyć oba stanowiska: poznanie zaczyna się od doświadczenia, ale umysł porządkuje je własnymi formami, takimi jak przestrzeń, czas i przyczynowość. Sceptycyzm z kolei przypomina, że możemy się mylić i warto weryfikować nasze pewniki.',
      ],
      ejemplo: {
        enunciado: 'Patrzysz na zepsuty zegar, który przypadkiem pokazuje dokładną godzinę. Czy wiesz, która jest godzina?',
        pasos: [
          { texto: 'Twoje przekonanie jest prawdziwe i wydaje się uzasadnione, bo spojrzałeś na zegar.' },
          { texto: 'Ale trafiłeś przypadkiem: wielu filozofów powiedziałoby, że to nie jest wiedza. Takie przypadki wystawiają klasyczną definicję na próbę.' },
        ],
      },
      preguntas: [
        { p: 'Jak klasycznie definiuje się wiedzę?', o: ['Jako prawdziwe i uzasadnione przekonanie', 'Jako dowolną opinię', 'Jako to, co mówi większość', 'Jako to, co się czuje'], c: 0 },
        { p: '„Myślę, więc jestem” to słowa…', o: ['Kartezjusza', 'Hume’a', 'Locke’a', 'Kanta'], c: 0 },
        { p: 'Co twierdzą empiryści?', o: ['Że cała wiedza pochodzi z doświadczenia', 'Że rodzimy się, wiedząc wszystko', 'Że rozum jest bezużyteczny', 'Że nic nie istnieje'], c: 0 },
        { p: 'Czemu ufali racjonaliści?', o: ['Rozumowi', 'Tylko zmysłom', 'Tradycji', 'Przypadkowi'], c: 0 },
        { p: 'Który filozof próbował połączyć racjonalizm i empiryzm?', o: ['Kant', 'Sokrates', 'Tales', 'Sartre'], c: 0 },
        { p: 'Obraz umysłu jako „czystej tablicy” pochodzi z…', o: ['Empiryzmu', 'Racjonalizmu', 'Egzystencjalizmu', 'Utylitaryzmu'], c: 0 },
        { p: 'Co wnosi sceptycyzm?', o: ['Przypomina, że możemy się mylić', 'Absolutną pewność', 'Odrzucenie wszelkich pytań', 'Wiarę we wszystko, co się słyszy'], c: 0 },
        { p: 'Odczytanie właściwej godziny z zepsutego zegara pokazuje, że…', o: ['Prawdziwe przekonanie może nie być wiedzą', 'Zegary są bezużyteczne', 'Wszystko jest wiedzą', 'Czas nie istnieje'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Filozofia nauki',
      teoria: [
        'Filozofia nauki pyta, co sprawia, że teoria jest naukowa. Francis Bacon zalecał obserwować i eksperymentować zamiast ufać autorytetom: to początek metody doświadczalnej.',
        'Karl Popper zaproponował kryterium falsyfikowalności: teoria jest naukowa, jeśli jakaś obserwacja mogłaby wykazać, że jest fałszywa. „Wszystkie metale rozszerzają się pod wpływem ciepła” jest falsyfikowalne; „coś tajemniczego kieruje naszym losem” nie jest. Według Poppera nauka rozwija się, poddając swoje teorie próbom i usiłując je obalić.',
        'Thomas Kuhn opisał, że nauka pracuje w ramach paradygmatu, wspólnego modelu, dopóki nie nagromadzi się anomalii i nie nastąpi rewolucja naukowa, jak przejście od modelu Ptolemeusza, z Ziemią w centrum, do modelu Kopernika.',
      ],
      ejemplo: {
        enunciado: '„Ta bransoletka poprawia twoją energię w sposób, którego nie zmierzy żadne urządzenie”. Czy to twierdzenie naukowe?',
        pasos: [
          { texto: 'Nie ma takiej obserwacji, która mogłaby wykazać, że jest fałszywe.' },
          { texto: 'Według Poppera nie jest falsyfikowalne, więc nie jest naukowe, nawet jeśli podaje się je fachowymi słowami.' },
        ],
      },
      preguntas: [
        { p: 'Czym jest falsyfikowalność według Poppera?', o: ['Możliwością wykazania fałszywości teorii za pomocą obserwacji', 'Tym, że teoria jest fałszywa', 'Tym, że nikt jej nie rozumie', 'Tym, że jest bardzo stara'], c: 0 },
        { p: 'Które z tych twierdzeń jest falsyfikowalne?', o: ['Wszystkie metale rozszerzają się pod wpływem ciepła', 'Kieruje nami niewidzialna, niewykrywalna siła', 'Los jest zapisany', 'Wszystko dzieje się po coś'], c: 0 },
        { p: 'Czym jest paradygmat według Kuhna?', o: ['Wspólnym modelem, w którego ramach pracuje nauka', 'Nieudanym eksperymentem', 'Prawem fizyki', 'Podręcznikiem'], c: 0 },
        { p: 'Jaki jest klasyczny przykład rewolucji naukowej?', o: ['Od Ptolemeusza do Kopernika', 'Od koła do wozu', 'Od papieru do ekranu', 'Od łaciny do polskiego'], c: 0 },
        { p: 'Czego bronił Francis Bacon?', o: ['Obserwacji i eksperymentu zamiast zaufania autorytetom', 'Zaufania wyłącznie starożytnym', 'Rezygnacji z eksperymentów', 'Tezy, że nauka jest niemożliwa'], c: 0 },
        { p: 'Według Poppera nauka rozwija się…', o: ['Próbując obalać swoje teorie', 'Potwierdzając wciąż to samo', 'Ignorując dane', 'Przez głosowanie'], c: 0 },
        { p: 'Co według Kuhna wywołuje rewolucję naukową?', o: ['Nagromadzenie anomalii', 'Zmiana rządu', 'Moda', 'Czysty przypadek'], c: 0 },
        { p: 'Twierdzenie, którego nie mogłaby obalić żadna obserwacja, jest według Poppera…', o: ['Nienaukowe', 'Najbardziej naukowe', 'Zawsze prawdziwe', 'Prawem'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Teorie etyczne',
      teoria: [
        'Utylitaryzm Jeremy’ego Benthama i Johna Stuarta Milla ocenia czyny według ich skutków: słuszne jest to, co przynosi największe szczęście największej liczbie ludzi.',
        'Etyka deontologiczna Immanuela Kanta ocenia czyny według obowiązku, a nie rezultatów. Jego imperatyw kategoryczny każe postępować tylko według zasad, co do których mógłbyś chcieć, by stosowali je wszyscy, i traktować ludzi zawsze jako cel, nigdy wyłącznie jako środek.',
        'Etyka cnót Arystotelesa pyta, jakim człowiekiem chcesz być: cnoty takie jak męstwo czy hojność są złotym środkiem między dwiema skrajnościami i nabywa się je przez praktykę, dążąc do pełni życia (eudajmonii).',
      ],
      ejemplo: {
        enunciado: 'Czy wolno okłamać przyjaciela, żeby nie zranić jego uczuć? Co powiedziałaby każda z teorii?',
        pasos: [
          { texto: 'Utylitarysta rozważyłby skutki: jeśli kłamstwo zapobiega większej krzywdzie, mogłoby być usprawiedliwione.' },
          { texto: 'Kant powiedziałby, że nie: nie mógłbyś chcieć, by wszyscy kłamali. Arystoteles szukałby złotego środka między okrucieństwem a oszustwem: powiedzieć prawdę z taktem.' },
        ],
      },
      preguntas: [
        { p: 'Jak utylitaryzm ocenia czyny?', o: ['Według ich skutków', 'Wyłącznie według intencji', 'Według tradycji', 'Według prawa'], c: 0 },
        { p: 'Kto należy do utylitarystów?', o: ['Bentham i Mill', 'Platon i Sokrates', 'Kant i Kartezjusz', 'Popper i Kuhn'], c: 0 },
        { p: 'Na czym opiera się etyka Kanta?', o: ['Na obowiązku', 'Na przyjemności', 'Na rezultacie', 'Na zdaniu większości'], c: 0 },
        { p: 'Traktowanie ludzi jako celu, nigdy wyłącznie jako środka, to myśl…', o: ['Kanta', 'Benthama', 'Arystotelesa', 'Hume’a'], c: 0 },
        { p: 'Dla Arystotelesa cnota to…', o: ['Złoty środek między dwiema skrajnościami', 'Zawsze robić to, co mówi prawo', 'Szukać jak największej przyjemności', 'Słuchać bez zastanowienia'], c: 0 },
        { p: 'Jak według Arystotelesa nabywa się cnoty?', o: ['Przez praktykę', 'Przy narodzinach', 'Czytając książkę', 'Przez losowanie'], c: 0 },
        { p: 'Męstwo jest złotym środkiem między…', o: ['Tchórzostwem a brawurą', 'Radością a smutkiem', 'Bogactwem a biedą', 'Dniem a nocą'], c: 0 },
        { p: '„Największe szczęście największej liczby ludzi” streszcza…', o: ['Utylitaryzm', 'Deontologię', 'Etykę cnót', 'Sceptycyzm'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Sprawiedliwość i społeczeństwo',
      teoria: [
        'Teorie umowy społecznej tłumaczą państwo jako porozumienie między ludźmi. Thomas Hobbes uważał, że bez państwa życie byłoby „samotne, biedne, zwierzęce i krótkie” i że godzimy się na silną władzę w zamian za bezpieczeństwo. John Locke bronił naturalnych praw do życia, wolności i własności, które rząd ma chronić.',
        'Jean-Jacques Rousseau mówił o „woli powszechnej”: prawowite są te prawa, które lud sam sobie ustanawia. Te idee zainspirowały rewolucje i nowoczesne demokracje.',
        'W XX wieku John Rawls zaproponował zasłonę niewiedzy: wybierać reguły społeczeństwa, nie wiedząc, jakie miejsce się w nim zajmie (bogaty czy biedny, zdrowy czy chory). Wtedy, jak twierdził, wybralibyśmy reguły sprawiedliwe dla wszystkich. Robert Nozick przeciwnie bronił poglądu, że sprawiedliwe jest poszanowanie własności nabytej w uprawniony sposób.',
      ],
      ejemplo: {
        enunciado: 'Masz zaprojektować system ochrony zdrowia w kraju, nie wiedząc, czy będziesz bogaty, czy biedny. Co byś zrobił?',
        pasos: [
          { texto: 'To eksperyment myślowy Rawlsa z zasłoną niewiedzy.' },
          { texto: 'Ponieważ możesz okazać się biedny lub chory, zapewne zagwarantowałbyś wszystkim minimalną opiekę.' },
        ],
      },
      preguntas: [
        { p: 'Co tłumaczy umowa społeczna?', o: ['Państwo jako porozumienie między ludźmi', 'Pochodzenie wszechświata', 'Jak napisać umowę o pracę', 'Ewolucję gatunków'], c: 0 },
        { p: 'Według Hobbesa bez państwa życie byłoby…', o: ['Samotne, biedne, zwierzęce i krótkie', 'Szczęśliwe i spokojne', 'Takie samo jak teraz', 'Bardziej sprawiedliwe'], c: 0 },
        { p: 'Jakich praw naturalnych bronił Locke?', o: ['Życia, wolności i własności', 'Jedzenia, ubrania i domu', 'Tylko prawa do głosowania i kandydowania', 'Żadnych'], c: 0 },
        { p: 'Z kim kojarzy się „wola powszechna”?', o: ['Z Rousseau', 'Z Hobbesem', 'Z Kantem', 'Z Popperem'], c: 0 },
        { p: 'Czym jest zasłona niewiedzy Rawlsa?', o: ['Wyborem reguł bez wiedzy, jakie miejsce się zajmie', 'Nieumiejętnością czytania', 'Ukrywaniem praw', 'Tajnym głosowaniem'], c: 0 },
        { p: 'Czego Nozick bronił w opozycji do Rawlsa?', o: ['Że sprawiedliwe jest poszanowanie własności nabytej w uprawniony sposób', 'Że wszystko trzeba dzielić po równo', 'Że nie potrzeba ani państwa, ani praw', 'Że zasłona jest obowiązkowa'], c: 0 },
        { p: 'Co zainspirowały teorie umowy społecznej?', o: ['Rewolucje i nowoczesne demokracje', 'Średniowieczne monarchie absolutne', 'Rolnictwo', 'Filozofię grecką'], c: 0 },
        { p: 'Według Hobbesa godzimy się na silną władzę w zamian za…', o: ['Bezpieczeństwo', 'Bogactwo', 'Rozrywkę', 'Podróże'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioetyka i etyka stosowana',
      teoria: [
        'Bioetyka stosuje etykę do medycyny, biologii i technologii. Jej cztery klasyczne zasady to: autonomia (szacunek dla decyzji każdego człowieka dotyczących jego ciała), dobroczynność (czynić dobro), nieszkodzenie (nie wyrządzać krzywdy) i sprawiedliwość (sprawiedliwy podział zasobów).',
        'Z autonomii wynika świadoma zgoda: przed leczeniem lub udziałem w badaniu człowiek musi rozumieć ryzyko i dobrowolnie się zgodzić. Wiele dylematów pojawia się, gdy zasady wchodzą ze sobą w konflikt, na przykład gdy to, czego ktoś chce, może mu zaszkodzić.',
        'Etyka stosowana bada też nowe technologie: edycja genów, prywatność danych czy sztuczna inteligencja rodzą pytania o to, kto odpowiada za decyzje maszyny albo jak sprawić, by nikogo nie dyskryminowała. Nie ma gotowych odpowiedzi: chodzi o to, by dobrze argumentować.',
      ],
      ejemplo: {
        enunciado: 'Szpital chce, by algorytm decydował, kogo przyjąć jako pierwszego. Jakie pytania etyczne to rodzi?',
        pasos: [
          { texto: 'Sprawiedliwość: czy traktuje wszystkich jednakowo, czy dyskryminuje niektóre grupy z powodu tego, jak go wytrenowano?' },
          { texto: 'Odpowiedzialność i przejrzystość: kto odpowiada, jeśli się pomyli, i czy pacjenci mogą się dowiedzieć, dlaczego zapadła taka decyzja?' },
        ],
      },
      preguntas: [
        { p: 'Czym zajmuje się bioetyka?', o: ['Etyką stosowaną w medycynie, biologii i technologii', 'Biologią roślin', 'Historią medycyny', 'Chemią leków'], c: 0 },
        { p: 'Czego wymaga zasada autonomii?', o: ['Szacunku dla decyzji każdego człowieka dotyczących jego samego', 'By zawsze decydował lekarz', 'By nikt o niczym nie decydował', 'By robić to, co mówi większość'], c: 0 },
        { p: 'Co oznacza „nieszkodzenie”?', o: ['Nie wyrządzać krzywdy', 'Czynić dobro za wszelką cenę', 'Dzielić zasoby', 'Więcej badać'], c: 0 },
        { p: 'Czym jest świadoma zgoda?', o: ['Dobrowolną zgodą na leczenie ze zrozumieniem ryzyka', 'Podpisaniem bez czytania', 'Decyzją rodziny za ciebie', 'Ubezpieczeniem zdrowotnym'], c: 0 },
        { p: 'Która zasada wymaga sprawiedliwego podziału zasobów?', o: ['Sprawiedliwość', 'Autonomia', 'Dobroczynność', 'Nieszkodzenie'], c: 0 },
        { p: 'Kiedy pojawiają się dylematy bioetyczne?', o: ['Gdy zasady wchodzą ze sobą w konflikt', 'Nigdy', 'Tylko w filmach', 'Tylko w przypadku zwierząt'], c: 0 },
        { p: 'Jakie pytanie etyczne rodzi sztuczna inteligencja?', o: ['Kto odpowiada za decyzje maszyny', 'Jakiego jest koloru', 'Ile waży', 'Jakim językiem mówi'], c: 0 },
        { p: 'Ile klasycznych zasad ma bioetyka?', o: ['Cztery', 'Dwie', 'Dziesięć', 'Jedną'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Czym jest filozofia i jak się narodziła oraz dwa z jej wielkich pytań: czym jest umysł i czy jesteśmy wolni.',
      errores: [
        'Przekonanie, że filozofia to tylko opinie: szuka racji i poddaje je próbie.',
        'Mylenie determinizmu z fatalizmem: nie mówi, że wszystko jedno, tylko że wszystko ma przyczyny.',
        'Myślenie, że test Turinga dowodzi, iż maszyna czuje: bada tylko, jak rozmawia.',
      ],
      consejo: 'Weź jedno ze swoich przekonań i zapytaj o nie trzy razy z rzędu „dlaczego?”, tak jak zrobiłby Sokrates.',
    },
    conocer: {
      intro: 'Jak dobrze rozumować, co liczy się jako wiedza i co odróżnia naukę od tego, co tylko ją przypomina.',
      errores: [
        'Mylenie argumentu poprawnego z prawdziwym: poprawność dotyczy formy.',
        'Przekonanie, że indukcja daje pewność: uogólnia, więc może zawieść.',
        'Myślenie, że teoria jest tym bardziej naukowa, im trudniej ją obalić: jest odwrotnie.',
      ],
      consejo: 'Słysząc jakieś twierdzenie, zapytaj: jaka obserwacja mogłaby wykazać, że jest fałszywe?',
    },
    etica: {
      intro: 'Wielkie teorie etyczne, to, co czyni społeczeństwo sprawiedliwym, i jak to wszystko stosuje się w medycynie i technologii.',
      errores: [
        'Myślenie, że istnieje teoria, która rozwiązuje wszystkie dylematy: każda naświetla coś innego.',
        'Sprowadzanie utylitaryzmu do hasła „cel uświęca środki”: liczy się dobro wszystkich, których to dotyczy.',
        'Postrzeganie etyki jako listy zakazów: to nauka argumentowania, co lepiej zrobić.',
      ],
      consejo: 'Weź dylemat z wiadomości i przeanalizuj go trzema teoriami: skutki, obowiązek i cnota.',
    },
  },
}
