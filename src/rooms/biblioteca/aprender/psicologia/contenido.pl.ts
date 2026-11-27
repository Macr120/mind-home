import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'Umysł: uwaga i pamięć',
    desarrollo: 'Rozwój i osobowość',
    bienestar: 'Emocje i zdrowie psychiczne',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Spostrzeganie i uwaga',
      teoria: [
        'Spostrzeganie nie polega na nagrywaniu rzeczywistości jak kamera: mózg interpretuje to, co dociera do zmysłów, korzystając z tego, co już wie. Dlatego istnieją złudzenia optyczne i dlatego dwie osoby mogą widzieć to samo inaczej.',
        'Uwaga jest ograniczona: wybieramy, co przetwarzać, i pomijamy prawie całą resztę. W słynnym eksperymencie z niewidzialnym gorylem połowa osób liczących podania piłki nie zauważyła człowieka w stroju goryla, który przeszedł przez scenę (ślepota z nieuwagi).',
        'Robienie kilku rzeczy naraz („wielozadaniowość”) to w rzeczywistości przeskakiwanie z jednej na drugą, a każdy przeskok kosztuje czas i błędy. Żeby się skupić, ogranicz rozpraszacze i pracuj w blokach jednego zadania.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego pisanie wiadomości podczas jazdy jest niebezpieczne, nawet jeśli to „tylko kilka sekund”?',
        pasos: [{ texto: 'Uwaga jest ograniczona: kiedy czytasz lub piszesz, przestajesz przetwarzać sporą część tego, co dzieje się na drodze.' }, { texto: 'Powrót do prowadzenia wymaga dodatkowego czasu reakcji, właśnie wtedy, gdy może trzeba będzie hamować.' }],
      },
      preguntas: [
        { p: 'Co pokazuje złudzenie optyczne?', o: ['Że mózg interpretuje to, co widzimy', 'Że oczy są wadliwe', 'Że światło jest kolorowe', 'Że pamięć jest doskonała'], c: 0 },
        { p: 'Co pokazał eksperyment z „niewidzialnym gorylem”?', o: ['Możemy nie zauważyć czegoś oczywistego, gdy uwaga jest gdzie indziej', 'Goryle trudno zobaczyć', 'Wzrok poprawia się z ćwiczeniem', 'Wszyscy widzą to samo'], c: 0 },
        { p: 'Co naprawdę dzieje się przy „wielozadaniowości”?', o: ['Przeskakujemy między zadaniami, płacąc czasem i błędami', 'Robimy dwie rzeczy naraz bez kosztów', 'Rośnie koncentracja', 'Pamięć się podwaja'], c: 0 },
        { p: 'Uwaga to…', o: ['Ograniczony zasób', 'Coś nieskończonego', 'To samo w każdej chwili', 'To samo co pamięć'], c: 0 },
        { p: 'Co pomaga się skupić?', o: ['Ograniczenie rozpraszaczy i jedno zadanie naraz', 'Wiele otwartych kart', 'Zaglądanie do telefonu co minutę', 'Mniej snu'], c: 0 },
        { p: 'Spostrzegać to…', o: ['Interpretować informacje ze zmysłów', 'Nagrywać rzeczywistość dokładnie', 'Przypominać sobie przeszłość', 'Wyobrażać sobie przyszłość'], c: 0 },
        { p: 'Jak nazywa się niezauważenie czegoś widocznego, bo uwaga jest gdzie indziej?', o: ['Ślepota z nieuwagi', 'Daltonizm', 'Krótkowzroczność', 'Amnezja'], c: 0 },
        { p: 'Dlaczego dwie osoby mogą inaczej spostrzegać tę samą scenę?', o: ['Bo każdy mózg interpretuje ją przez własne doświadczenia', 'Bo jedna z nich kłamie', 'Bo światło zmienia kolor', 'Bo tylko jedna dobrze widzi'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Jak działa pamięć',
      teoria: [
        'Pamięć ma trzy etapy: kodowanie (wprowadzenie informacji), przechowywanie (zachowanie jej) i wydobywanie (sięgnięcie po nią, gdy jest potrzebna). Porażkę na którymkolwiek z nich przeżywamy jako „zapominanie”.',
        'Pamięć robocza utrzymuje naraz bardzo mało, około 4–7 elementów, przez kilka sekund: dlatego trudno zapamiętać długi numer telefonu, a pomaga podzielenie go na bloki. Pamięć długotrwała jest natomiast ogromna i trwa latami.',
        'Hermann Ebbinghaus opisał krzywą zapominania: to, czego właśnie się nauczyliśmy, na początku znika bardzo szybko, jeśli tego nie powtarzamy. Przypominanie to nie odtwarzanie nagrania: rekonstruujemy, dlatego wspomnienia mogą się zmieniać, a nawet być fałszywe.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego łatwiej zapamiętać 55 123 4567 niż 551234567?',
        pasos: [{ texto: 'Pamięć robocza utrzymuje naraz niewiele elementów.' }, { texto: 'Grupowanie zamienia dziewięć cyfr w trzy „paczki”, które lepiej się mieszczą.' }],
      },
      preguntas: [
        { p: 'Jakie są trzy etapy pamięci?', o: ['Kodowanie, przechowywanie i wydobywanie', 'Widzenie, słyszenie i dotyk', 'Czytanie, pisanie i liczenie', 'Sen, marzenia i budzenie się'], c: 0 },
        { p: 'Ile mniej więcej elementów utrzymuje pamięć robocza?', o: ['Około 4–7', 'Około 100', 'Tylko jeden', 'Nieskończenie wiele'], c: 0 },
        { p: 'Co opisuje krzywa zapominania Ebbinghausa?', o: ['Nowe rzeczy zapominamy bardzo szybko, jeśli ich nie powtarzamy', 'Nigdy niczego nie zapominamy', 'Z wiekiem pamiętamy lepiej', 'Zapominanie przebiega liniowo'], c: 0 },
        { p: 'Dlaczego podział numeru na bloki pomaga?', o: ['Zmniejsza liczbę elementów do utrzymania', 'Wydłuża go', 'Zmienia cyfry', 'Uruchamia wzrok'], c: 0 },
        { p: 'Przypominać sobie coś to…', o: ['Rekonstruować to, a to może się zmienić', 'Odtwarzać dokładne nagranie', 'Niemożliwe po roku', 'To samo co spostrzegać'], c: 0 },
        { p: 'Jak nazywa się pamięć, która trwa latami i ma ogromną pojemność?', o: ['Pamięć długotrwała', 'Pamięć robocza', 'Pamięć sensoryczna', 'Pamięć RAM'], c: 0 },
        { p: 'Czy mogą istnieć fałszywe wspomnienia?', o: ['Tak, bo pamięć rekonstruuje', 'Nie, pamięć jest dokładna', 'Tylko we śnie', 'Tylko u dzieci'], c: 0 },
        { p: 'Nie możesz przypomnieć sobie imienia, które znasz. Który etap zawodzi?', o: ['Wydobywanie', 'Kodowanie', 'Spostrzeganie', 'Uwaga'], c: 0, x: 'Informacja jest zapisana, ale nie możesz jej wydobyć: typowe „mam to na końcu języka”.' },
      ],
    },
    'psi-aprender': {
      titulo: 'Jak lepiej się uczyć',
      teoria: [
        'Ponowne czytanie i podkreślanie dają poczucie opanowania, ale pomagają niewiele. Najlepiej działa praktyka przypominania: zamknąć książkę i spróbować sobie przypomnieć albo odpowiadać na pytania, jak w tych rundach.',
        'Powtórki rozłożone w czasie wykorzystują krzywą zapominania: powtarzanie akurat wtedy, gdy zaczynasz zapominać, w coraz dłuższych odstępach (1 dzień, 2, 4, 8…), utrwala wiedzę przy mniejszym łącznym wysiłku. Tak działa „Powtórka na dziś” w tej aplikacji.',
        'Pomaga też przeplatanie tematów zamiast uczenia się jednego ciągiem, tłumaczenie nauczonego własnymi słowami i dobry sen: podczas snu pamięć się utrwala. Pomyłki podczas ćwiczeń to nie porażka: to część nauki.',
      ],
      formula: 'powtórka n = 1 + 2 + 4 + … (n odstępów)',
      ejemplo: {
        enunciado: 'Uczysz się dziś i powtarzasz w odstępach, które się podwajają: 1, 2, 4 dni. Na który dzień przypada trzecia powtórka?',
        pasos: [{ texto: 'Dodaj odstępy: $1 + 2 + 4$.' }, { texto: 'Trzecia powtórka przypada $7$ dni po nauce.' }],
      },
      preguntas: [
        { p: 'Która technika nauki okazała się najskuteczniejsza?', o: ['Praktyka przypominania', 'Wielokrotne czytanie', 'Podkreślanie wszystkiego', 'Przepisywanie tekstu'], c: 0 },
        { p: 'Czym są powtórki rozłożone w czasie?', o: ['Powtarzaniem w coraz dłuższych odstępach', 'Nauką wszystkiego w noc przed egzaminem', 'Powtarzaniem co godzinę', 'Brakiem powtórek'], c: 0 },
        { p: 'Dlaczego ponowne czytanie daje złudne poczucie opanowania?', o: ['Bo rozpoznawanie to nie to samo co przypominanie', 'Bo męczy wzrok', 'Bo tekst się zmienia', 'Bo jest bardzo wolne'], c: 0 },
        { p: 'Co dobry sen daje nauce?', o: ['Utrwala pamięć', 'Kasuje to, czego się nauczyłeś', 'Nic', 'Tylko odpoczynek fizyczny'], c: 0 },
        { p: 'Czym jest przeplatanie przy nauce?', o: ['Mieszaniem tematów lub typów zadań', 'Nauką jednego tematu na tydzień', 'Nauką przy muzyce', 'Robieniem notatek ręcznie'], c: 0 },
        { p: 'Jaką rolę odgrywają błędy podczas ćwiczeń?', o: ['Są częścią nauki', 'Dowodzą, że się nie nadajesz', 'Zawsze trzeba ich unikać', 'Nie mają znaczenia'], c: 0 },
        { p: 'Przy odstępach 1, 2 i 4 dni: kiedy przypada trzecia powtórka?', o: ['Po 7 dniach', 'Po 4 dniach', 'Po 3 dniach', 'Po 8 dniach'], c: 0 },
        { p: 'Co pomaga zrozumieć i zapamiętać temat?', o: ['Wytłumaczenie go własnymi słowami', 'Wykucie go bez zrozumienia', 'Jednorazowe ciche przeczytanie', 'Rzut oka'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'Rozwój w dzieciństwie',
      teoria: [
        'Jean Piaget zaproponował, że dzieci budują myślenie etapami: sensoryczno-motorycznym (0–2 lata, nauka przez zmysły i ruch), przedoperacyjnym (2–7, język i zabawa symboliczna), operacji konkretnych (7–11, logika na prawdziwych przedmiotach) i operacji formalnych (od 12 lat, myślenie abstrakcyjne).',
        'Kamieniem milowym pierwszego etapu jest stałość przedmiotu: zrozumienie, że coś istnieje, nawet gdy tego nie widać. Lew Wygotski podkreślał rolę innych: z odpowiednią pomocą dziecko osiąga to, czego samo jeszcze by nie zrobiło (strefa najbliższego rozwoju).',
        'Przywiązanie, więź z opiekunami, daje dziecku bezpieczną bazę do odkrywania świata. Zabawa to nie strata czasu: tak dzieci ćwiczą umiejętności ruchowe, społeczne i językowe.',
      ],
      ejemplo: {
        enunciado: 'Pięciomiesięczne niemowlę przestaje szukać zabawki, gdy przykryjesz ją kocem. Co to oznacza?',
        pasos: [{ texto: 'Nie ma jeszcze rozwiniętej stałości przedmiotu.' }, { texto: 'Pod koniec pierwszego roku zacznie podnosić koc, żeby jej szukać.' }],
      },
      preguntas: [
        { p: 'Kto zaproponował etapy rozwoju poznawczego?', o: ['Jean Piaget', 'Zygmunt Freud', 'Iwan Pawłow', 'Carl Rogers'], c: 0 },
        { p: 'Czym jest stałość przedmiotu?', o: ['Zrozumieniem, że coś istnieje, nawet gdy tego nie widać', 'Pamiętaniem wszystkich zabawek', 'Niewypuszczaniem przedmiotów z rąk', 'Umiejętnością liczenia przedmiotów'], c: 0 },
        { p: 'Na którym etapie według Piageta pojawia się myślenie abstrakcyjne?', o: ['Operacji formalnych', 'Sensoryczno-motorycznym', 'Przedoperacyjnym', 'Operacji konkretnych'], c: 0 },
        { p: 'Czym jest strefa najbliższego rozwoju Wygotskiego?', o: ['Tym, co dziecko osiąga z pomocą, a czego jeszcze nie potrafi samo', 'Częścią mózgu, która rośnie', 'Wiekiem pójścia do szkoły', 'Miejscem zabawy'], c: 0 },
        { p: 'Co daje bezpieczne przywiązanie?', o: ['Bezpieczną bazę do odkrywania', 'Zależność na zawsze', 'Lęk przed obcymi', 'Nic ważnego'], c: 0 },
        { p: 'Czemu służy zabawa w dzieciństwie?', o: ['Ćwiczeniu umiejętności ruchowych, społecznych i językowych', 'Tylko rozrywce', 'Traceniu czasu', 'Zastępowaniu snu'], c: 0 },
        { p: 'Co cechuje etap sensoryczno-motoryczny (0–2 lata)?', o: ['Nauka przez zmysły i ruch', 'Rozumowanie hipotezami', 'Czytanie i pisanie', 'Wykonywanie działań'], c: 0 },
        { p: 'Co podkreślał Wygotski w rozwoju?', o: ['Rolę innych ludzi i kultury', 'Tylko geny', 'Tylko odżywianie', 'Kolejność urodzenia'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'Osobowość',
      teoria: [
        'Osobowość to względnie stały sposób myślenia, odczuwania i działania danej osoby. Najczęściej używany w badaniach model to „Wielka Piątka”: otwartość na doświadczenia, sumienność, ekstrawersja, ugodowość i neurotyczność (chwiejność emocjonalna).',
        'Każda cecha to kontinuum, a nie szufladka: prawie wszyscy jesteśmy gdzieś pośrodku. Osobowość wynika z mieszanki genów i doświadczeń i choć jest dość stała, zmienia się powoli przez całe życie.',
        'Popularne testy, które przypisują cię do zamkniętych „typów”, mają słabe podstawy naukowe. A kontekst ma znaczenie: ktoś powściągliwy na imprezie może być bardzo gadatliwy wśród przyjaciół.',
      ],
      ejemplo: {
        enunciado: 'Ktoś uwielbia próbować nowych potraw, podróżować i sztukę. W której cesze ma wysoki wynik?',
        pasos: [{ texto: 'Pociąga go to, co nowe i inne.' }, { texto: 'To otwartość na doświadczenia, jedna z cech Wielkiej Piątki.' }],
      },
      preguntas: [
        { p: 'Który model osobowości jest najczęściej używany w badaniach?', o: ['Wielka Piątka', 'Znaki zodiaku', 'Cztery temperamenty', 'Grupy krwi'], c: 0 },
        { p: 'Która z tych cech NIE należy do Wielkiej Piątki?', o: ['Inteligencja', 'Ekstrawersja', 'Ugodowość', 'Sumienność'], c: 0 },
        { p: 'Co mierzy neurotyczność?', o: ['Skłonność do chwiejności emocjonalnej', 'Inteligencję', 'Siłę fizyczną', 'Kreatywność'], c: 0 },
        { p: 'Cechy osobowości są…', o: ['Ciągłe: prawie wszyscy jesteśmy pośrodku', 'Zamkniętymi szufladkami', 'U wszystkich takie same', 'Niemożliwe do zmierzenia'], c: 0 },
        { p: 'Skąd bierze się osobowość?', o: ['Z mieszanki genów i doświadczeń', 'Tylko z genów', 'Tylko z wychowania', 'Z miesiąca urodzenia'], c: 0 },
        { p: 'Czy osobowość zmienia się z latami?', o: ['Tak, powoli', 'Nigdy', 'Co tydzień', 'Tylko w dzieciństwie'], c: 0 },
        { p: 'Ktoś zorganizowany, punktualny i wytrwały ma wysoki wynik w…', o: ['Sumienności', 'Neurotyczności', 'Ekstrawersji', 'Otwartości'], c: 0 },
        { p: 'Jakie podstawy naukowe mają testy dzielące ludzi na zamknięte „typy”?', o: ['Słabe', 'Pełne', 'Takie jak badanie krwi', 'Żadnej różnicy względem Wielkiej Piątki'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'Umysł w grupie',
      teoria: [
        'Psychologia społeczna bada, jak inni wpływają na to, co myślimy i robimy. W eksperymentach Solomona Ascha wiele osób podawało ewidentnie błędną odpowiedź o długości linii tylko dlatego, że podawała ją grupa (konformizm).',
        'W latach 60. Stanley Milgram pokazał, że wielu ludzi wykonywało polecenia autorytetu, nawet wierząc, że komuś szkodzą. Efekt widza wyjaśnia, że im więcej osób jest świadkami nagłego wypadku, tym mniejsza szansa, że ktoś pomoże: każdy czeka, aż zadziała ktoś inny.',
        'Nasze myślenie ma skróty ze zniekształceniami: efekt potwierdzenia każe nam szukać tego, co potwierdza nasze przekonania, a błąd atrybucji sprawia, że u innych winimy charakter, a u siebie okoliczności. Znajomość tych błędów pomaga je korygować.',
      ],
      ejemplo: {
        enunciado: 'Ktoś mdleje na zatłoczonej ulicy i nikt nie podchodzi. Co to wyjaśnia i co zrobić?',
        pasos: [{ texto: 'To efekt widza: odpowiedzialność rozmywa się między wiele osób.' }, { texto: 'Żeby go przełamać, działaj i poproś o pomoc konkretną osobę: „Pan w niebieskiej koszuli, proszę zadzwonić po pogotowie”.' }],
      },
      preguntas: [
        { p: 'Co pokazały eksperymenty Ascha?', o: ['Presja grupy może skłonić nas do błędnej odpowiedzi', 'W grupie gorzej widzimy', 'Linie są mylące', 'Ludzie zawsze mówią prawdę'], c: 0 },
        { p: 'Co badał Milgram?', o: ['Posłuszeństwo wobec autorytetu', 'Pamięć dzieci', 'Sny', 'Postrzeganie barw'], c: 0 },
        { p: 'Czym jest efekt widza?', o: ['Im więcej świadków, tym mniejsza szansa, że ktoś pomoże', 'Lepsze widzenie w grupie', 'Klaskanie w teatrze', 'Naśladowanie aktorów'], c: 0 },
        { p: 'Czym jest efekt potwierdzenia?', o: ['Szukaniem tego, co potwierdza nasze przekonania', 'Potwierdzaniem wizyty u lekarza', 'Wątpieniem we wszystko', 'Dokładnym zapamiętywaniem wszystkiego'], c: 0 },
        { p: 'Czym jest konformizm?', o: ['Dostosowywaniem tego, co robimy lub mówimy, do grupy', 'Dobrym humorem', 'Ciągłym sprzeciwem', 'Podpisaniem umowy'], c: 0 },
        { p: 'Jak przełamać efekt widza w nagłym wypadku?', o: ['Wydać polecenia konkretnej osobie', 'Czekać, aż zadziała ktoś inny', 'Nagrywać telefonem', 'Szybko odejść'], c: 0 },
        { p: 'Błąd atrybucji sprawia, że…', o: ['U innych winimy charakter, a u siebie okoliczności', 'Zawsze winimy siebie', 'Nigdy nie oceniamy', 'Źle pamiętamy daty'], c: 0 },
        { p: 'Po co znać błędy poznawcze?', o: ['Żeby je wychwytywać i korygować', 'Żeby całkiem się ich pozbyć', 'Po nic', 'Żeby wszystkimi manipulować'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Emocje',
      teoria: [
        'Emocje to szybkie reakcje, które przygotowują ciało do działania: strach do ucieczki lub obrony, złość do obrony granic, smutek do szukania wsparcia i pogodzenia się ze stratą, radość do zbliżania się do tego, co nam służy. Wszystkie pełnią jakąś funkcję.',
        'Paul Ekman odkrył emocje podstawowe (radość, smutek, strach, złość, wstręt i zaskoczenie), których wyraz twarzy rozpoznaje się w bardzo różnych kulturach. Emocja obejmuje zmiany w ciele (tętno, oddech), sposób myślenia i popęd do działania.',
        'Regulowanie emocji to nie jej tłumienie: to nazwanie jej, zrozumienie, co ją wywołuje, i wybór, co z nią zrobić. Powolny oddech, spojrzenie na sytuację inaczej (przewartościowanie) i rozmowa z kimś to strategie, które działają.',
      ],
      ejemplo: {
        enunciado: 'Bardzo się złościsz, bo przyjaciel się spóźnił. Jak możesz uregulować tę złość?',
        pasos: [{ texto: 'Nazwij ją i oddychaj powoli: obniżenie pobudzenia pomaga myśleć.' }, { texto: 'Przewartościuj (może coś mu wypadło?), a potem spokojnie powiedz mu, jak się poczułeś.' }],
      },
      preguntas: [
        { p: 'Do czego służą emocje?', o: ['Przygotowują ciało i umysł do działania', 'Do niczego', 'Tylko żeby przeszkadzać', 'Żeby lepiej spać'], c: 0 },
        { p: 'Która z tych emocji jest podstawowa według Ekmana?', o: ['Wstręt', 'Nostalgia', 'Duma narodowa', 'Nuda'], c: 0 },
        { p: 'Co Ekman odkrył o wyrazach twarzy?', o: ['Niektóre rozpoznaje się w bardzo różnych kulturach', 'Każdy kraj ma inne twarze', 'Nikt nie rozpoznaje cudzych emocji', 'Rozpoznają je tylko dorośli'], c: 0 },
        { p: 'Regulować emocję to…', o: ['Nazwać ją, zrozumieć i wybrać, co zrobić', 'Zawsze ją tłumić', 'Pozwolić jej decydować za ciebie', 'Udawać, że jej nie ma'], c: 0 },
        { p: 'Jaką funkcję pełni smutek?', o: ['Szukanie wsparcia i pogodzenie się ze stratą', 'Żadną', 'Atakowanie innych', 'Ucieczkę przed zagrożeniem'], c: 0 },
        { p: 'Czym jest przewartościowanie sytuacji?', o: ['Spojrzeniem na nią z innej strony, by zmienić to, co czujesz', 'Zapomnieniem jej', 'Opowiedzeniem jej wszystkim', 'Wyolbrzymieniem jej'], c: 0 },
        { p: 'Co pomaga wyciszyć bardzo silną emocję?', o: ['Powolny oddech', 'Głośniejszy krzyk', 'Szybkie decyzje', 'Wstrzymanie oddechu'], c: 0 },
        { p: 'Co obejmuje emocja?', o: ['Zmiany w ciele, w myśleniu i popęd do działania', 'Tylko myśl', 'Tylko gest', 'Tylko wspomnienie'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stres i lęk',
      teoria: [
        'Stres to odpowiedź ciała na wymaganie: rośnie poziom adrenaliny i kortyzolu, serce przyspiesza, a umysł staje się czujny. W krótkich dawkach pomaga działać; gdy jest silny i długotrwały, wyniszcza sen, nastrój, trawienie i odporność.',
        'Lęk to niepokój lub strach na zapas przed czymś, co mogłoby się wydarzyć. Odczuwanie go czasem jest normalne; staje się problemem, gdy jest nieproporcjonalny, trwa tygodniami i utrudnia codzienne życie.',
        'Najbardziej pomaga: dobry sen, ruch, powolny oddech, dzielenie problemów na małe kroki, rozmowa z zaufaną osobą oraz ograniczenie kawy i ekranów. Ciągłe unikanie tego, co budzi strach, przynosi chwilową ulgę, ale na dłuższą metę lęk rośnie.',
      ],
      ejemplo: {
        enunciado: 'Masz egzamin za tydzień i nie możesz spać, bo o nim myślisz. Co możesz zrobić?',
        pasos: [{ texto: 'Zamień zmartwienie w plan: podziel materiał na części i przypisz po jednej na każdy dzień.' }, { texto: 'Zadbaj o sen i ruch, a przed snem ćwicz powolny oddech.' }],
      },
      preguntas: [
        { p: 'Które hormony rosną przy stresie?', o: ['Adrenalina i kortyzol', 'Insulina i melatonina', 'Witamina D', 'Żadne'], c: 0 },
        { p: 'Czy stres jest zawsze zły?', o: ['Nie: w krótkich dawkach pomaga działać', 'Tak, zawsze', 'Tylko rano', 'Tylko u dzieci'], c: 0 },
        { p: 'Czym jest lęk?', o: ['Niepokojem lub strachem na zapas przed czymś, co mogłoby się wydarzyć', 'Rodzajem alergii', 'Brakiem witamin', 'Radosną emocją'], c: 0 },
        { p: 'Kiedy lęk staje się problemem?', o: ['Gdy jest nieproporcjonalny, trwa i utrudnia życie', 'Gdy pojawi się raz', 'Nigdy', 'Gdy jest zimno'], c: 0 },
        { p: 'Jaki skutek ma ciągłe unikanie tego, co budzi strach?', o: ['Chwilową ulgę, ale na dłuższą metę więcej lęku', 'Leczy lęk', 'Żadnego', 'Lepszy sen'], c: 0 },
        { p: 'Co pomaga radzić sobie ze stresem?', o: ['Dobry sen, ruch i dzielenie problemów', 'Więcej kawy', 'Odcięcie się od wszystkich', 'Praca bez przerwy'], c: 0 },
        { p: 'Co może wyniszczać przewlekły stres?', o: ['Sen, nastrój i odporność', 'Tylko włosy', 'Nic', 'Tylko wzrok'], c: 0 },
        { p: 'Jak zamienić zmartwienie w coś użytecznego?', o: ['Zrobić z niego plan małych kroków', 'Rozmyślać całą noc', 'Zignorować problem', 'Czekać, aż sam się rozwiąże'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Zdrowie psychiczne i proszenie o pomoc',
      teoria: [
        'Zdrowie psychiczne jest częścią zdrowia: to nie tylko brak zaburzeń, ale umiejętność radzenia sobie ze stresem, pracy, budowania relacji i cieszenia się życiem. W ciągu życia jedna osoba na cztery ma jakiś problem ze zdrowiem psychicznym; najczęstsze są depresja i zaburzenia lękowe.',
        'Depresja to nie „jeden smutny dzień”: to obniżony nastrój lub utrata zainteresowań trwające tygodniami, ze zmianami snu, apetytu i energii. Da się ją leczyć: psychoterapią (np. poznawczo-behawioralną), a czasem lekami przepisanymi przez specjalistę.',
        'Proszenie o pomoc to oznaka siły, nie słabości. Jeśli ktoś mówi o zrobieniu sobie krzywdy albo o tym, że nie chce żyć, potraktuj to poważnie: słuchaj bez oceniania, nie zostawiaj go samego i szukaj pomocy specjalisty lub zadzwoń na numer alarmowy swojego kraju. Jeśli to ty tak się czujesz, powiedz o tym dziś komuś zaufanemu.',
      ],
      ejemplo: {
        enunciado: 'Przyjaciółka od tygodni nie ma na nic ochoty, źle śpi i porzuciła swoje pasje. Co możesz zrobić?',
        pasos: [{ texto: 'Powiedz jej życzliwie, co zauważyłeś, i słuchaj bez oceniania i moralizowania.' }, { texto: 'Zachęć ją do rozmowy ze specjalistą i zaproponuj, że pójdziesz z nią szukać pomocy.' }],
      },
      preguntas: [
        { p: 'Czym jest zdrowie psychiczne?', o: ['Umiejętnością radzenia sobie ze stresem, budowania relacji i cieszenia się życiem, nie tylko brakiem zaburzeń', 'Tym, że nigdy się nie płacze', 'Ciągłym szczęściem', 'Dobrą pamięcią'], c: 0 },
        { p: 'Jakie problemy ze zdrowiem psychicznym są najczęstsze?', o: ['Depresja i zaburzenia lękowe', 'Całkowita amnezja', 'Fobie kolorów', 'Żaden nie jest częsty'], c: 0 },
        { p: 'Co odróżnia depresję od smutnego dnia?', o: ['Trwa tygodniami i wpływa na sen, apetyt i energię', 'Nic, to to samo', 'Trwa tylko godzinę', 'Zawsze widać ją na twarzy'], c: 0 },
        { p: 'Czy depresję da się leczyć?', o: ['Tak: psychoterapią i czasem lekami', 'Nie, nigdy', 'Tylko siłą woli', 'Tylko urlopem'], c: 0 },
        { p: 'Co zrobić, gdy ktoś mówi, że chce zrobić sobie krzywdę?', o: ['Potraktować to poważnie, nie zostawiać go samego i szukać pomocy specjalisty', 'Zmienić temat', 'Uznać, że przesadza', 'Zachować to w tajemnicy'], c: 0 },
        { p: 'Proszenie o pomoc psychologiczną to…', o: ['Oznaka siły i dbania o siebie', 'Oznaka słabości', 'Coś tylko dla skrajnych przypadków', 'Coś bezużytecznego'], c: 0 },
        { p: 'Jak towarzyszyć komuś, kto przechodzi trudny czas?', o: ['Słuchać bez oceniania i zachęcać do szukania pomocy', 'Mówić, że to nic takiego', 'Dawać mnóstwo rad bez słuchania', 'Unikać go'], c: 0 },
        { p: 'Ile osób mniej więcej ma w ciągu życia jakiś problem ze zdrowiem psychicznym?', o: ['Jedna na cztery', 'Jedna na tysiąc', 'Nikt', 'Wszyscy, zawsze'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Jak spostrzegamy, skupiamy uwagę i zapamiętujemy oraz jak to wykorzystać, by lepiej się uczyć: najbardziej przydatna psychologia do nauki.',
      errores: [
        'Wierzyć, że widzimy rzeczywistość taką, jaka jest: mózg interpretuje to, co spostrzega.',
        'Polegać na ponownym czytaniu i podkreślaniu: ćwiczenie przypominania działa znacznie lepiej.',
        'Myśleć, że pamięć nagrywa jak kamera: ona rekonstruuje i może się mylić.',
      ],
      consejo: 'Po skończeniu lekcji zamknij teorię i spróbuj ją wytłumaczyć na głos: to praktyka przypominania.',
    },
    desarrollo: {
      intro: 'Jak w dzieciństwie buduje się myślenie, czym jest osobowość i jak wpływają na nas inni.',
      errores: [
        'Traktować cechy osobowości jak szufladki: są ciągłe i zmieniają się powoli.',
        'Wierzyć, że grupa by na ciebie nie wpłynęła: eksperymenty pokazują coś przeciwnego.',
        'Myśleć, że zabawa dzieci to strata czasu: tak właśnie się uczą.',
      ],
      consejo: 'Kiedy następnym razem kogoś ocenisz, zapytaj siebie, jakie okoliczności mogłyby wyjaśnić to, co zrobił.',
    },
    bienestar: {
      intro: 'Czym są emocje, stres i lęk, jak sobie z nimi radzić i kiedy prosić o pomoc. To ogólne informacje: nie zastępują opieki specjalisty.',
      errores: [
        'Mylić regulowanie emocji z jej tłumieniem.',
        'Zawsze unikać tego, co budzi strach: przynosi to chwilową ulgę, ale lęk rośnie.',
        'Myśleć, że proszenie o pomoc jest dla słabych: to sposób dbania o siebie.',
      ],
      consejo: 'Jeśli ty albo ktoś bliski przechodzi trudny czas, pierwszym krokiem jest rozmowa jeszcze dziś z zaufaną osobą lub specjalistą.',
    },
  },
}
