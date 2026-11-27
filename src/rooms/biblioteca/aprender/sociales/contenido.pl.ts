import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Społeczeństwo i kultura',
    economia: 'Ekonomia',
    politica: 'Polityka i obywatelstwo',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Życie w społeczeństwie',
      teoria: [
        'Socjologia bada, jak ludzie organizują się w grupy i społeczeństwa. Od urodzenia uczymy się norm, wartości i zwyczajów naszego otoczenia: to socjalizacja, a jej pierwszymi czynnikami są rodzina, szkoła, przyjaciele i media.',
        'Każdy zajmuje różne pozycje, czyli statusy (córka, uczennica, pracownica), a z każdą z nich wiąże się rola, czyli oczekiwane zachowanie. Instytucje — rodzina, szkoła, państwo, rynek czy religie — to trwałe sposoby organizowania wspólnego życia.',
        'Społeczeństwa są uwarstwione: zasoby, władza i prestiż nie są rozdzielone po równo, co tworzy klasy lub warstwy społeczne. Ruchliwość społeczna to możliwość zmiany pozycji; socjologowie badają, co jej sprzyja, a co ją hamuje, na przykład wykształcenie czy pochodzenie rodzinne.',
      ],
      ejemplo: {
        enunciado: 'Dziecko uczy się witać przez podanie ręki, bo widzi to w domu i w szkole. Jaki to proces?',
        pasos: [{ texto: 'Uczy się normy swojego otoczenia za pośrednictwem rodziny i szkoły.' }, { texto: 'To socjalizacja: w ten sposób zwyczaje przechodzą z pokolenia na pokolenie.' }],
      },
      preguntas: [
        { p: 'Co bada socjologia?', o: ['Jak ludzie organizują się w grupy i społeczeństwa', 'Ciała niebieskie', 'Skały', 'Ludzkie ciało'], c: 0 },
        { p: 'Czym jest socjalizacja?', o: ['Uczeniem się norm i wartości otoczenia', 'Korzystaniem z mediów społecznościowych', 'Chodzeniem na imprezy', 'Przeprowadzką do innego kraju'], c: 0 },
        { p: 'Co zwykle jest pierwszym czynnikiem socjalizacji?', o: ['Rodzina', 'Rząd', 'Firma', 'Wojsko'], c: 0 },
        { p: 'Czym jest rola społeczna?', o: ['Zachowaniem oczekiwanym od danej pozycji', 'Wyłącznie rolą w przedstawieniu teatralnym', 'Rodzajem podatku', 'Portalem społecznościowym'], c: 0 },
        { p: 'Która z tych rzeczy jest instytucją społeczną?', o: ['Szkoła', 'Chmura', 'Rzeka', 'Wulkan'], c: 0 },
        { p: 'Czym jest stratyfikacja społeczna?', o: ['Nierównym podziałem zasobów, władzy i prestiżu na warstwy', 'Podziałem gleby na warstwy', 'Układem pięter w budynku', 'Rodzajem wyborów'], c: 0 },
        { p: 'Czym jest ruchliwość społeczna?', o: ['Możliwością zmiany pozycji społecznej', 'Przeprowadzką', 'Ruchem ulicznym w mieście', 'Podróżą za granicę'], c: 0 },
        { p: 'Co zwykle sprzyja ruchliwości społecznej?', o: ['Wykształcenie', 'Klimat', 'Wzrost', 'Znak zodiaku'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Kultura i różnorodność',
      teoria: [
        'W naukach społecznych kultura to wszystko, czego grupa się uczy i co dzieli: język, wierzenia, zwyczaje, jedzenie, sztuka, techniki i wartości. Nie dziedziczy się jej w genach, lecz przekazuje, i zmienia się z czasem oraz w kontakcie między ludami.',
        'Antropologia bada różnorodność kultur ludzkich. Jej klasyczną metodą są badania terenowe: wielomiesięczne życie wśród danej społeczności i obserwacja uczestnicząca. Spopularyzował je Bronisław Malinowski na początku XX wieku na Wyspach Trobrianda.',
        'Etnocentryzm to ocenianie innych kultur według kryteriów własnej, tak jakby to ona była „normalna”. Relatywizm kulturowy proponuje rozumieć każdą praktykę w jej kontekście. Tożsamości wyrażają się w symbolach i rytuałach: flagach, świętach, obrzędach przejścia, takich jak ślub czy ukończenie szkoły.',
      ],
      ejemplo: {
        enunciado: 'Podróżnik mówi, że jedzenie w innym kraju jest „dziwne”, bo nie przypomina jego własnego. Jaką postawę prezentuje?',
        pasos: [{ texto: 'Ocenia inną kulturę, traktując własną jako miarę tego, co normalne.' }, { texto: 'To etnocentryzm; relatywizm kulturowy zachęcałby go do zrozumienia tego jedzenia w jego kontekście.' }],
      },
      preguntas: [
        { p: 'Czym jest kultura w naukach społecznych?', o: ['Wszystkim, czego grupa się uczy i co dzieli', 'Tylko sztuką w muzeach', 'Tym, co dziedziczy się w genach', 'Tylko muzyką klasyczną'], c: 0 },
        { p: 'Jak przekazywana jest kultura?', o: ['Przez uczenie się i przekazywanie', 'Dziedziczy się ją w genach', 'Kupuje się ją', 'Nie jest przekazywana'], c: 0 },
        { p: 'Co bada antropologia?', o: ['Różnorodność kultur ludzkich', 'Minerały', 'Klimat', 'Planety'], c: 0 },
        { p: 'Na czym polegają badania terenowe?', o: ['Na życiu wśród społeczności i obserwacji uczestniczącej', 'Na uprawie pola', 'Wyłącznie na ankietach telefonicznych', 'Na czytaniu książek w bibliotece'], c: 0 },
        { p: 'Czym jest etnocentryzm?', o: ['Ocenianiem innych kultur według kryteriów własnej', 'Dogłębnym badaniem innych kultur', 'Znajomością kilku języków', 'Mieszkaniem w centrum miasta'], c: 0 },
        { p: 'Co proponuje relatywizm kulturowy?', o: ['Rozumienie każdej praktyki w jej kontekście', 'Uznanie jednej kultury za wyższą', 'Że wszystkie kultury są we wszystkim takie same', 'Zakazanie zwyczajów'], c: 0 },
        { p: 'Ślub czy ukończenie szkoły to przykłady…', o: ['Obrzędów przejścia', 'Instytucji gospodarczych', 'Ustaw', 'Spisów ludności'], c: 0 },
        { p: 'Kto spopularyzował badania terenowe na Wyspach Trobrianda?', o: ['Bronisław Malinowski', 'Karol Marks', 'Adam Smith', 'Platon'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Ludność, migracje i miasta',
      teoria: [
        'Demografia bada ludność za pomocą liczb. Współczynnik urodzeń to liczba urodzeń na 1000 mieszkańców w ciągu roku (‰), a współczynnik zgonów — liczba zgonów. Ich różnica to przyrost naturalny; po doliczeniu migracji otrzymuje się przyrost rzeczywisty.',
        'Ludzkość przekroczyła 8 miliardów osób w 2022 roku. Wiele krajów przeszło „przejście demograficzne”: najpierw dzięki medycynie i higienie spada umieralność, ludność szybko rośnie, a potem spada także liczba urodzeń. Dziś niektóre kraje się starzeją i mają mało urodzeń.',
        'Migracje przemieszczają ludzi z powodu pracy, nauki, rodziny albo ucieczki przed konfliktami i katastrofami. Od 2007 roku ponad połowa ludzkości mieszka w miastach. Gęstość zaludnienia (mieszkańcy na km²) pomaga porównywać bardzo różne terytoria.',
      ],
      formula: 'urodzenia (‰) = liczba urodzeń / ludność · 1000 · gęstość = mieszkańcy / km²',
      ejemplo: {
        enunciado: 'W mieście liczącym 200 000 mieszkańców w ciągu roku jest 3000 urodzeń i 1600 zgonów. Ile wynosi przyrost naturalny?',
        pasos: [{ texto: 'Urodzenia: $3000 / 200 000 · 1000 = 15$ ‰. Zgony: $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Przyrost naturalny: $15 − 8 = 7$ ‰, czyli $0,7$ %.' }],
      },
      preguntas: [
        { p: 'Co bada demografia?', o: ['Ludność', 'Wulkany', 'Prawo', 'Ceny'], c: 0 },
        { p: 'Jak wyraża się współczynnik urodzeń?', o: ['Liczbą urodzeń na 1000 mieszkańców', 'Liczbą urodzeń na kraj', 'Liczbą mieszkańców na km²', 'Odsetkiem osób starszych'], c: 0 },
        { p: 'Czym jest przyrost naturalny?', o: ['Urodzeniami minus zgony', 'Urodzeniami plus migracje', 'Łączną liczbą mieszkańców', 'Powierzchnią kraju'], c: 0 },
        { p: 'Kiedy ludzkość przekroczyła 8 miliardów osób?', o: ['W 2022 roku', 'W 1900 roku', 'W 1950 roku', 'Jeszcze ich nie przekroczyła'], c: 0 },
        { p: 'Co spada jako pierwsze w przejściu demograficznym?', o: ['Umieralność', 'Liczba urodzeń', 'Migracja', 'Powierzchnia'], c: 0 },
        { p: 'Jak oblicza się gęstość zaludnienia?', o: ['Liczbę mieszkańców dzieli się przez km²', 'Km² dzieli się przez liczbę mieszkańców', 'Urodzenia dzieli się przez zgony', 'Liczy się mieszkańców na rodzinę'], c: 0 },
        { p: 'Od kiedy ponad połowa ludzkości mieszka w miastach?', o: ['Od około 2007 roku', 'Od średniowiecza', 'Od 1800 roku', 'To się nigdy nie stało'], c: 0 },
        { p: 'Jaki jest częsty powód migracji?', o: ['Szukanie pracy', 'Zmiana znaku zodiaku', 'Nauka pływania', 'Obejrzenie zaćmienia'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Podaż, popyt i wybory',
      teoria: [
        'Ekonomia bada, jak wykorzystujemy ograniczone zasoby, by zaspokajać potrzeby. Nie można mieć wszystkiego, więc wybór oznacza rezygnację: koszt alternatywny to wartość najlepszej opcji, z której rezygnujesz. Godzina nauki kosztuje cię godzinę zabawy, na którą już nie starczyło czasu.',
        'Na rynku popyt to ilość, jaką konsumenci chcą kupić przy każdej cenie: im drożej, tym mniej się kupuje. Podaż to ilość, jaką producenci chcą sprzedać: im drożej, tym więcej się oferuje. Tam, gdzie się przecinają, leży cena równowagi.',
        'Jeśli cena jest powyżej równowagi, produktu jest za dużo (nadwyżka podaży); jeśli poniżej, brakuje go (niedobór). Cena maksymalna ustalona ustawowo poniżej równowagi powoduje niedobór. Gdy popyt na coś rośnie, na przykład przez modę, jego cena zwykle idzie w górę.',
      ],
      formula: 'równowaga: Qd = Qs',
      ejemplo: {
        enunciado: 'Popyt to Qd = 100 − 2·P, a podaż Qs = 20 + 2·P. Ile wynosi cena równowagi?',
        pasos: [{ texto: 'Przyrównaj: $100 − 2·P = 20 + 2·P$, więc $80 = 4·P$.' }, { texto: '$P = 20$, a wymienia się $Q = 20 + 2 · 20 = 60$ jednostek.' }],
      },
      preguntas: [
        { p: 'Czym jest koszt alternatywny?', o: ['Wartością najlepszej opcji, z której rezygnujesz', 'Ceną produktu w promocji', 'Podatkiem', 'Płacą minimalną'], c: 0 },
        { p: 'Gdy cena produktu rośnie, wielkość popytu zwykle…', o: ['Spada', 'Rośnie', 'Się nie zmienia', 'Całkowicie znika'], c: 0 },
        { p: 'Gdy cena rośnie, wielkość podaży zwykle…', o: ['Rośnie', 'Spada', 'Się nie zmienia', 'Spada do zera'], c: 0 },
        { p: 'Czym jest cena równowagi?', o: ['Ceną, przy której wielkość popytu równa się wielkości podaży', 'Najwyższą możliwą ceną', 'Ceną zawsze ustalaną przez rząd', 'Ceną kosztu'], c: 0 },
        { p: 'Jeśli cena jest poniżej równowagi, występuje…', o: ['Niedobór', 'Nadwyżka podaży', 'Równowaga', 'Na pewno inflacja'], c: 0 },
        { p: 'Co powoduje cena maksymalna ustalona poniżej równowagi?', o: ['Niedobór', 'Nadmiar produktu', 'Większą podaż', 'Nic'], c: 0 },
        { p: 'Gdy produkt staje się modny i rośnie popyt na niego, jego cena zwykle…', o: ['Rośnie', 'Spada', 'Zawsze pozostaje taka sama', 'Spada do zera'], c: 0 },
        { p: 'Co bada ekonomia?', o: ['Jak wykorzystywać ograniczone zasoby, by zaspokajać potrzeby', 'Tylko pieniądze w bankach', 'Tylko giełdę', 'Skały i minerały'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'PKB, inflacja i zatrudnienie',
      teoria: [
        'Makroekonomia patrzy na gospodarkę całego kraju. Produkt krajowy brutto (PKB) to wartość wszystkich dóbr i usług finalnych wytworzonych w ciągu roku; podzielony przez liczbę ludności daje PKB per capita, przydatny do porównywania krajów, choć nie mierzy ani podziału bogactwa, ani dobrobytu.',
        'Inflacja to ogólny wzrost cen: za te same pieniądze można kupić mniej. Mierzy się ją wskaźnikiem cen koszyka produktów. Niska i stabilna inflacja uchodzi za zdrową; bardzo wysoka zubaża, zwłaszcza osoby żyjące ze stałej pensji.',
        'Bezrobocie obejmuje osoby, które szukają pracy i nie mogą jej znaleźć. Rządy prowadzą politykę fiskalną (podatki i wydatki publiczne), a banki centralne politykę pieniężną (stopy procentowe): podniesienie stóp podraża kredyt i zwykle hamuje inflację.',
      ],
      formula: 'inflacja (%) = (nowa cena − stara cena) / stara cena · 100',
      ejemplo: {
        enunciado: 'Koszyk kosztował 500, a rok później kosztuje 530. Ile wyniosła inflacja?',
        pasos: [{ texto: 'Wzrost: $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'Co mierzy PKB?', o: ['Wartość dóbr i usług finalnych wytworzonych w ciągu roku', 'Liczbę mieszkańców', 'Zadłużenie gospodarstw domowych', 'Cenę ropy'], c: 0 },
        { p: 'Czym jest PKB per capita?', o: ['PKB podzielonym przez liczbę ludności', 'PKB jednego miasta', 'Płacą minimalną', 'Podatkami na osobę'], c: 0 },
        { p: 'Czego PKB per capita dobrze nie mierzy?', o: ['Podziału bogactwa', 'Całkowitej produkcji', 'Wielkości gospodarki', 'Wartości wytworzonych dóbr'], c: 0 },
        { p: 'Czym jest inflacja?', o: ['Ogólnym wzrostem cen', 'Spadkiem płac', 'Wzrostem liczby ludności', 'Rodzajem podatku'], c: 0 },
        { p: 'Komu najbardziej szkodzi wysoka inflacja?', o: ['Osobom żyjącym ze stałej pensji', 'Nikomu', 'Tylko bankom', 'Tylko turystom'], c: 0 },
        { p: 'Czym jest polityka fiskalna?', o: ['Podatkami i wydatkami publicznymi', 'Decyzjami policji', 'Przepisami ruchu drogowego', 'Kontrolą granic'], c: 0 },
        { p: 'Co zwykle robi bank centralny, by zahamować inflację?', o: ['Podnosi stopy procentowe', 'Drukuje więcej pieniędzy', 'Obniża wszystkie podatki', 'Zamyka sklepy'], c: 0 },
        { p: 'Kogo uznaje się za bezrobotnego?', o: ['Osobę, która szuka pracy i nie może jej znaleźć', 'Każdego, kto nie ma pensji', 'Uczniów i studentów', 'Emerytów'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Handel i globalizacja',
      teoria: [
        'Kraje handlują, bo nikt nie produkuje dobrze wszystkiego. Adam Smith bronił specjalizacji, a David Ricardo wyjaśnił przewagę komparatywną: opłaca się produkować to, w czym twój koszt alternatywny jest najniższy, a resztę wymieniać, nawet jeśli ktoś inny jest lepszy we wszystkim.',
        'Eksport to to, co kraj sprzedaje za granicę, a import to, co kupuje. Cła to podatki od importu: podrażają towary zagraniczne i chronią lokalnych producentów, ale podnoszą ceny dla konsumentów. Bilans handlowy porównuje eksport z importem.',
        'Globalizacja to rosnące powiązanie gospodarek świata. Telefon projektuje się w jednym kraju, jego części produkuje w innych, a składa w jeszcze innym: to globalny łańcuch wartości. Przynosi tańsze produkty i wzrost, ale też zależność między krajami i wyzwania dla niektórych branż.',
      ],
      ejemplo: {
        enunciado: 'Kraj nakłada 20-procentowe cło na importowane samochody. Jakich skutków się spodziewasz?',
        pasos: [{ texto: 'Zagraniczne samochody drożeją, co sprzyja lokalnym producentom.' }, { texto: 'Konsumenci płacą więcej i mają mniej tanich opcji do wyboru.' }],
      },
      preguntas: [
        { p: 'Dlaczego kraje handlują?', o: ['Bo nikt nie produkuje dobrze wszystkiego', 'Z obowiązku nałożonego przez ONZ', 'Tylko z powodu turystyki', 'Nie handlują'], c: 0 },
        { p: 'Kto wyjaśnił przewagę komparatywną?', o: ['David Ricardo', 'Karol Marks', 'Arystoteles', 'Newton'], c: 0 },
        { p: 'Czym jest eksport?', o: ['Tym, co kraj sprzedaje za granicę', 'Tym, co kraj kupuje za granicą', 'Podatkami wewnętrznymi', 'Przyjeżdżającymi turystami'], c: 0 },
        { p: 'Czym jest cło?', o: ['Podatkiem od importu', 'Dopłatą do eksportu', 'Rodzajem waluty', 'Traktatem pokojowym'], c: 0 },
        { p: 'Komu zwykle szkodzi cło?', o: ['Konsumentom, którzy płacą więcej', 'Lokalnym producentom', 'Nikomu', 'Tylko rządowi'], c: 0 },
        { p: 'Czym jest bilans handlowy?', o: ['Porównaniem eksportu i importu', 'Wagą na targu', 'Budżetem domowym', 'Liczbą firm'], c: 0 },
        { p: 'Czym jest globalny łańcuch wartości?', o: ['Produkcją jednego dobra rozłożoną na kilka krajów', 'Siecią sklepów', 'Biżuterią', 'Międzynarodowym bankiem'], c: 0 },
        { p: 'Czego bronił Adam Smith?', o: ['Specjalizacji i wymiany', 'Tego, by każdy kraj sam produkował wszystko', 'Zakazu handlu', 'Zniesienia pieniądza'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'Państwo i rząd',
      teoria: [
        'Państwo ma terytorium, ludność i rząd o suwerennej władzy: może stanowić prawo, pobierać podatki i wymierzać sprawiedliwość. Max Weber zdefiniował je przez monopol na prawomocne użycie siły na swoim terytorium.',
        'Istnieją różne formy rządów. W demokracji władza pochodzi od obywateli, którzy wybierają przedstawicieli w wolnych i regularnych wyborach; w autokracji władza skupia się w rękach jednej osoby lub grupy bez rzeczywistej kontroli. Monarchia może być absolutna lub parlamentarna, a republika ma wybieraną głowę państwa.',
        'Monteskiusz zaproponował podział władzy, by jej gałęzie wzajemnie się kontrolowały: władza ustawodawcza stanowi prawo, wykonawcza je stosuje i rządzi, a sądownicza orzeka, czy jest przestrzegane. Konstytucja to najwyższe prawo, które organizuje państwo i uznaje prawa obywateli.',
      ],
      ejemplo: {
        enunciado: 'Sąd uchyla ustawę, bo jest sprzeczna z konstytucją. Jaka zasada tu działa?',
        pasos: [{ texto: 'Władza sądownicza kontroluje to, co zrobiła władza ustawodawcza.' }, { texto: 'To podział władzy, z konstytucją jako najwyższym prawem.' }],
      },
      preguntas: [
        { p: 'Z jakich elementów składa się państwo?', o: ['Z terytorium, ludności i suwerennego rządu', 'Tylko z flagi', 'Tylko z wojska', 'Tylko ze stolicy'], c: 0 },
        { p: 'Jak Weber zdefiniował państwo?', o: ['Przez monopol na prawomocne użycie siły', 'Przez jego bogactwo', 'Przez jego język', 'Przez jego religię'], c: 0 },
        { p: 'Skąd w demokracji pochodzi władza?', o: ['Od obywateli', 'Od jednej rodziny', 'Od wojska', 'Od banków'], c: 0 },
        { p: 'Kto zaproponował podział władzy?', o: ['Monteskiusz', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'Czym zajmuje się władza ustawodawcza?', o: ['Stanowi prawo', 'Sądzi przestępstwa', 'Wyłącznie dowodzi wojskiem', 'Pobiera mandaty drogowe'], c: 0 },
        { p: 'Czym zajmuje się władza sądownicza?', o: ['Orzeka, czy prawo jest przestrzegane', 'Stanowi prawo', 'Rządzi na co dzień', 'Zawsze organizuje wybory'], c: 0 },
        { p: 'Czym jest konstytucja?', o: ['Najwyższym prawem, które organizuje państwo', 'Regulaminem szkolnym', 'Umową o pracę', 'Hymnem narodowym'], c: 0 },
        { p: 'Co wyróżnia republikę?', o: ['Jej głowa państwa jest wybierana', 'Zawsze ma króla', 'Nie ma praw', 'Nie ma rządu'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Prawa człowieka i obywatelstwo',
      teoria: [
        'Prawa człowieka przysługują każdej osobie z samego faktu bycia człowiekiem, bez względu na pochodzenie, płeć, religię czy poglądy. Są powszechne, niezbywalne (nie można ich odebrać ani sprzedać) i niepodzielne. Powszechną Deklarację Praw Człowieka ONZ przyjęła w 1948 roku.',
        'Zwykle dzieli się je na osobiste i polityczne (życie, wolność słowa, prawo wyborcze, sprawiedliwy proces) oraz ekonomiczne, społeczne i kulturalne (edukacja, zdrowie, praca, mieszkanie). Od niedawna mówi się też o prawach zbiorowych, takich jak prawo do zdrowego środowiska.',
        'Obywatelstwo to przynależność do wspólnoty politycznej z prawami i obowiązkami: głosowaniem, płaceniem podatków, przestrzeganiem prawa, uczestnictwem. Prawa chronią sądy, rzecznicy praw obywatelskich i organizacje międzynarodowe, a poszerza je zaangażowanie społeczeństwa.',
      ],
      ejemplo: {
        enunciado: 'Ktoś zostaje zatrzymany i skazany bez procesu i bez adwokata. Jakie prawo zostaje naruszone?',
        pasos: [{ texto: 'Każdy oskarżony ma prawo bronić się przed niezależnym sądem.' }, { texto: 'Naruszone jest prawo do sprawiedliwego procesu, prawo osobiste uznane w Powszechnej Deklaracji.' }],
      },
      preguntas: [
        { p: 'Komu przysługują prawa człowieka?', o: ['Każdej osobie, z samego faktu bycia człowiekiem', 'Tylko obywatelom danego kraju', 'Tylko dorosłym', 'Tylko płacącym podatki'], c: 0 },
        { p: 'Kiedy przyjęto Powszechną Deklarację Praw Człowieka?', o: ['W 1948 roku', 'W 1789 roku', 'W 1918 roku', 'W 2000 roku'], c: 0 },
        { p: 'Co znaczy, że prawa są niezbywalne?', o: ['Że nie można ich odebrać ani sprzedać', 'Że są tylko dla cudzoziemców', 'Że zmieniają się co roku', 'Że się je kupuje'], c: 0 },
        { p: 'Które z nich jest prawem osobistym i politycznym?', o: ['Wolność słowa', 'Mieszkanie', 'Zdrowie', 'Płatny urlop'], c: 0 },
        { p: 'Które z nich jest prawem ekonomicznym, społecznym lub kulturalnym?', o: ['Edukacja', 'Prawo wyborcze', 'Sprawiedliwy proces', 'Wolność zgromadzeń'], c: 0 },
        { p: 'Czym jest obywatelstwo?', o: ['Przynależnością do wspólnoty politycznej z prawami i obowiązkami', 'Mieszkaniem w mieście', 'Posiadaniem paszportu do podróży', 'Płaceniem za komunikację miejską'], c: 0 },
        { p: 'Który z nich jest obowiązkiem obywatela?', o: ['Przestrzeganie prawa', 'Posiadanie samochodu', 'Podróżowanie za granicę', 'Korzystanie z mediów społecznościowych'], c: 0 },
        { p: 'Kto chroni prawa, gdy zostają naruszone?', o: ['Sądy, rzecznicy praw obywatelskich i organizacje międzynarodowe', 'Nikt', 'Tylko media', 'Firmy'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Stosunki międzynarodowe',
      teoria: [
        'Stosunki międzynarodowe badają, jak odnoszą się do siebie państwa i inni aktorzy: organizacje międzynarodowe, firmy i organizacje obywatelskie. Pokój westfalski z 1648 roku uważa się zwykle za początek systemu suwerennych państw, które uznają się za równe.',
        'Dyplomacja rozwiązuje spory przez negocjacje, za pośrednictwem ambasad i traktatów. Po II wojnie światowej, w 1945 roku, założono Organizację Narodów Zjednoczonych (ONZ), by utrzymywać pokój i wspierać współpracę; jej Rada Bezpieczeństwa ma pięciu stałych członków z prawem weta.',
        'Istnieją też organizacje regionalne i tematyczne: Unia Europejska, Unia Afrykańska, Światowa Organizacja Handlu czy Światowa Organizacja Zdrowia. Wielkie wyzwania — klimat, pandemie, migracje — nie mieszczą się w granicach jednego państwa i wymagają współpracy, jak porozumienie paryskie w sprawie klimatu.',
      ],
      ejemplo: {
        enunciado: 'Dwa kraje spierają się o granicę i godzą się, by rozstrzygnął to sąd międzynarodowy. Jaką drogę wybierają?',
        pasos: [{ texto: 'Rezygnują z siły i szukają rozwiązania zgodnego z prawem międzynarodowym.' }, { texto: 'To droga pokojowa, jaką oferuje na przykład Międzynarodowy Trybunał Sprawiedliwości ONZ.' }],
      },
      preguntas: [
        { p: 'Który traktat uważa się za początek systemu suwerennych państw?', o: ['Pokój westfalski', 'Porozumienie paryskie', 'Wielka Karta Swobód', 'Traktat z Maastricht'], c: 0 },
        { p: 'Kiedy założono ONZ?', o: ['W 1945 roku', 'W 1918 roku', 'W 1648 roku', 'W 1989 roku'], c: 0 },
        { p: 'W jakim celu założono ONZ?', o: ['By utrzymywać pokój i wspierać współpracę', 'By rządzić wszystkimi krajami', 'By organizować igrzyska olimpijskie', 'By emitować światową walutę'], c: 0 },
        { p: 'Ilu stałych członków ma Rada Bezpieczeństwa?', o: ['Pięciu', 'Dziesięciu', 'Jednego', 'Wszystkie kraje'], c: 0 },
        { p: 'Czym jest dyplomacja?', o: ['Rozwiązywaniem sporów przez negocjacje', 'Wypowiadaniem wojny', 'Zamykaniem granic', 'Podnoszeniem ceł'], c: 0 },
        { p: 'Która organizacja zajmuje się handlem światowym?', o: ['Światowa Organizacja Handlu', 'Światowa Organizacja Zdrowia', 'UNESCO', 'FIFA'], c: 0 },
        { p: 'Dlaczego globalne wyzwania wymagają współpracy?', o: ['Bo nie mieszczą się w granicach jednego państwa', 'Bo tak każe moda', 'Bo są niewielkie', 'Nie wymagają'], c: 0 },
        { p: 'Czego dotyczy porozumienie paryskie?', o: ['Zmian klimatu', 'Handlu winem', 'Rewolucji francuskiej', 'Piłki nożnej'], c: 0 },
      ],
      fechas: [
        { t: 'Pokój westfalski', a: 1648 },
        { t: 'Konstytucja Stanów Zjednoczonych', a: 1787 },
        { t: 'Deklaracja Praw Człowieka i Obywatela', a: 1789 },
        { t: 'Założenie ONZ', a: 1945 },
        { t: 'Powszechna Deklaracja Praw Człowieka', a: 1948 },
        { t: 'Traktat z Maastricht (Unia Europejska)', a: 1992 },
        { t: 'Utworzenie Światowej Organizacji Handlu', a: 1995 },
        { t: 'Porozumienie paryskie w sprawie klimatu', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Jak organizujemy się w społeczeństwie, czym jest kultura i jak zmieniają się ludność, migracje i miasta.',
      errores: [
        'Myślenie, że kultura dziedziczy się w genach: uczymy się jej.',
        'Ocenianie cudzych zwyczajów jako „dziwnych” bez zrozumienia ich kontekstu.',
        'Mylenie przyrostu naturalnego (urodzenia minus zgony) z przyrostem całkowitym, który uwzględnia migracje.',
      ],
      consejo: 'Pomyśl o trzech rolach, które dziś pełnisz, i o tym, czego oczekuje się od ciebie w każdej z nich.',
    },
    economia: {
      intro: 'Jak podejmujemy decyzje przy ograniczonych zasobach, jak kształtują się ceny i co mierzą PKB, inflacja oraz handel między krajami.',
      errores: [
        'Zapominanie o koszcie alternatywnym: wybór czegoś zawsze oznacza rezygnację z czegoś innego.',
        'Mylenie wzrostu JEDNEJ ceny z inflacją, czyli ogólnym wzrostem cen.',
        'Traktowanie PKB per capita jako miary dobrobytu wszystkich: nie mówi, jak bogactwo jest rozdzielone.',
      ],
      consejo: 'Aby znaleźć równowagę, przyrównaj popyt do podaży i wyznacz P.',
    },
    politica: {
      intro: 'Czym jest państwo, jak dzieli się władza, jakie mamy prawa i jak kraje utrzymują ze sobą stosunki.',
      errores: [
        'Mylenie państwa z rządem: rząd się zmienia, państwo trwa.',
        'Myślenie, że prawa człowieka przysługują tylko obywatelom danego kraju: przysługują każdej osobie.',
        'Przekonanie, że ONZ to rząd światowy: koordynuje suwerenne państwa.',
      ],
      consejo: 'Znajdź konstytucję swojego kraju i sprawdź, jak dzieli trzy władze.',
    },
  },
}
