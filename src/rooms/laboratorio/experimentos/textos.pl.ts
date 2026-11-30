import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Wahadło",
      "resumen": "Ciężarek na nici, który kołysze się tam i z powrotem. Jego rytm zależy od długości nici i grawitacji, prawie wcale od ciężaru ani od tego, jak daleko go odchylisz.",
      "puntos": [
        "Gdy go puścisz, grawitacja ciągnie go w dół i zamienia wysokość na prędkość: na dole porusza się najszybciej.",
        "Okres (tam i z powrotem) to 2π·√(długość ÷ grawitacja): nić cztery razy dłuższa potrzebuje dwa razy więcej czasu.",
        "Przy małych kątach okres prawie się nie zmienia: dlatego wahadłami mierzono czas."
      ],
      "prueba": [
        "Zabierz je na Księżyc: o ile wolniej się kołysze?",
        "Znajdź długość, która na Ziemi daje okres 2 sekund."
      ],
      "vida": "Zegary wahadłowe, huśtawki, metronom, dźwig z ładunkiem."
    },
    "tiro": {
      "nombre": "Rzut ukośny",
      "resumen": "Piłka rzucona pod kątem rysuje parabolę: leci do przodu ze stałą prędkością, a grawitacja hamuje ją w górę i przyspiesza w dół.",
      "puntos": [
        "Prędkość dzieli się na dwie: pozioma się nie zmienia, a na pionową działa grawitacja.",
        "Wznosi się, aż jej prędkość pionowa spadnie do zera, a potem spada tak szybko, jak się wznosiła.",
        "Bez powietrza największy zasięg jest przy 45°; kąty, które razem dają 90° (30° i 60°), lądują w tym samym miejscu."
      ],
      "prueba": [
        "Porównaj 30° z 60°: ten sam zasięg, inna wysokość.",
        "Rzuć ją na Jowiszu i na Księżycu z tą samą siłą."
      ],
      "vida": "Rzut wolny, strumień z węża ogrodowego, skok w dal, fajerwerki."
    },
    "resorte": {
      "nombre": "Sprężyna i masa",
      "resumen": "Ciężarek na sprężynie podskakuje w górę i w dół. Prawo Hooke'a mówi, że sprężyna pcha tym mocniej, im bardziej ją rozciągniesz.",
      "puntos": [
        "Siła = k × wydłużenie: k mówi, jak twarda jest sprężyna.",
        "Z ciężarem zostaje rozciągnięta o mg ÷ k; jeśli pociągniesz mocniej i puścisz, drga wokół tego punktu.",
        "Okres to 2π·√(masa ÷ k): nie zależy od tego, jak mocno ciągniesz, ani od grawitacji."
      ],
      "prueba": [
        "Zwiększ masę czterokrotnie: czy okres się podwaja?",
        "Znajdź sprężynę, której drganie trwa dokładnie 1 sekundę."
      ],
      "vida": "Zawieszenie samochodu, materac, waga sprężynowa, trampolina."
    },
    "atomo": {
      "nombre": "Atom",
      "resumen": "Jądro z protonów i neutronów, a wokół elektrony ułożone w powłokach. Od wodoru do wapnia liczba protonów mówi, jaki to pierwiastek.",
      "puntos": [
        "Liczba atomowa (Z) to liczba protonów; obojętny atom ma tyle samo elektronów.",
        "Elektrony wypełniają powłoki: 2 na pierwszej i 8 na kolejnych (dla tych pierwszych pierwiastków).",
        "Elektrony z ostatniej powłoki decydują, jak reaguje: z pełną powłoką (gazy szlachetne) prawie nie reaguje."
      ],
      "prueba": [
        "Przejdź od neonu do sodu: co dzieje się z ostatnią powłoką?",
        "Znajdź pierwiastki z tylko jednym elektronem na ostatniej powłoce."
      ],
      "vida": "Węgiel życia, tlen, którym oddychasz, sód i chlor w soli, wapń w twoich kościach."
    },
    "moleculas": {
      "nombre": "Cząsteczki w 3D",
      "resumen": "Atomy połączone wiązaniami tworzą cząsteczki o dokładnym kształcie. Ten kształt wyjaśnia wiele ich właściwości.",
      "puntos": [
        "Każde wiązanie to wspólna para elektronów; wiązanie podwójne dzieli dwie pary.",
        "Pary elektronów odpychają się i oddalają jak najbardziej: stąd biorą się kąty.",
        "Woda jest zgięta, bo tlen ma dwie wolne pary, które odpychają wodory."
      ],
      "prueba": [
        "Porównaj wodę z CO₂: obie mają trzy atomy, dlaczego jedna jest prosta?",
        "Obróć metan i znajdź jego kształt czworościanu."
      ],
      "vida": "Woda, gaz w napojach (CO₂), gaz ziemny (metan), środki czystości z amoniakiem, etylen, który przyspiesza dojrzewanie owoców."
    },
    "gases": {
      "nombre": "Gaz w pudełku",
      "resumen": "Gaz to cząstki, które bez przerwy się zderzają. Ciśnienie to siła tych uderzeń o ścianki.",
      "puntos": [
        "Więcej ciepła = szybsze cząstki = mocniejsze uderzenia i większe ciśnienie.",
        "Mniej miejsca = więcej uderzeń na sekundę w każdą ściankę: ciśnienie rośnie.",
        "Równanie gazu doskonałego to podsumowuje: P·V = n·R·T."
      ],
      "prueba": [
        "Podwój temperaturę: czy ciśnienie też się podwaja?",
        "Zmniejsz objętość o połowę i zobacz, co dzieje się z ciśnieniem."
      ],
      "vida": "Napompowana opona, szybkowar, balon na słońcu, spray, który chłodnieje przy używaniu."
    },
    "celula": {
      "nombre": "Komórka",
      "resumen": "Podstawowa jednostka życia, od środka. Dotknij każdej części, żeby zobaczyć, co robi; przełącz między komórką zwierzęcą i roślinną, żeby porównać.",
      "puntos": [
        "Jądro przechowuje DNA: instrukcje, jak zrobić wszystko, czego komórka potrzebuje.",
        "Rybosomy, siateczka i aparat Golgiego to fabryka: robią białka, składają je, pakują i wysyłają.",
        "Mitochondria wyciągają energię z pożywienia; rośliny mają też chloroplasty do łapania światła słonecznego."
      ],
      "prueba": [
        "Znajdź trzy rzeczy, które ma tylko komórka roślinna.",
        "Prześledź drogę białka: od jądra do błony."
      ],
      "vida": "Twoje ciało ma około 30 bilionów komórek; liść szpinaku – miliony chloroplastów."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "Podwójna helisa przechowująca informację genetyczną: dwie skręcone nici połączone parami zasad.",
      "puntos": [
        "Są cztery zasady: A, T, G i C. A zawsze łączy się z T, a G z C.",
        "A–T łączą 2 wiązania wodorowe, G–C – 3: więcej G i C czyni DNA odporniejszym na ciepło.",
        "Każda nić jest matrycą dla drugiej: tak DNA się kopiuje, gdy komórka się dzieli."
      ],
      "prueba": [
        "Ustaw G i C na 100 % i policz wiązania wodorowe.",
        "Przeczytaj nić i sam zapisz komplementarną, zanim spojrzysz."
      ],
      "vida": "Testy na ojcostwo, szczepionki mRNA, kryminalistyka, chleb i piwo (drożdże)."
    },
    "poblacion": {
      "nombre": "Drapieżnik i ofiara",
      "resumen": "Króliki i lisy na łące. Ich liczebność rośnie i spada w cyklach: gdy królików jest dużo, lisom się wiedzie, a potem brakuje im jedzenia.",
      "puntos": [
        "Króliki rozmnażają się same; lisów przybywa tylko, gdy polują na króliki.",
        "Dużo królików → więcej lisów → mniej królików → lisy głodują i jest ich mniej → króliki się odradzają.",
        "Cykl lisów jest trochę spóźniony względem cyklu królików (model Lotki-Volterry)."
      ],
      "prueba": [
        "Zacznij dokładnie w punkcie równowagi: czy są cykle?",
        "Zwiększ rozrodczość: kto zyskuje więcej, króliki czy lisy?"
      ],
      "vida": "Rysie i zające w Kanadzie, szkodniki i ich wrogowie na polach, ryby w jeziorze."
    },
    "superficies": {
      "nombre": "Funkcje w 3D",
      "resumen": "Funkcja dwóch zmiennych, z = f(x, y), to krajobraz: każdy punkt na ziemi ma swoją wysokość.",
      "puntos": [
        "Paraboloida to miska z minimum; siodło wznosi się w jedną stronę i opada w drugą.",
        "Zmiana „a” rozciąga krajobraz w górę; zmiana „b” ściska go lub rozluźnia na boki.",
        "Kolory pokazują wysokość: tak czyta się mapy rzeźby terenu i temperatury."
      ],
      "prueba": [
        "Znajdź funkcję z punktem, który w jedną stronę jest minimum, a w drugą maksimum.",
        "Zwiększ „b” w fali i policz szczyty."
      ],
      "vida": "Mapy topograficzne, anteny satelitarne, dachy niektórych stadionów (paraboloida hiperboliczna), krzywa dzwonowa."
    },
    "solidos": {
      "nombre": "Bryły i objętość",
      "resumen": "Sześcian, walec, stożek, kula i ostrosłup: ile się w nich mieści (objętość) i ile mają skóry (pole powierzchni).",
      "puntos": [
        "Objętość graniastosłupa lub walca to pole podstawy razy wysokość.",
        "Stożek lub ostrosłup mieści się dokładnie trzy razy w walcu lub graniastosłupie o tej samej podstawie i wysokości.",
        "Po podwojeniu wymiarów pole rośnie ×4, a objętość ×8."
      ],
      "prueba": [
        "Przy tym samym promieniu i wysokości porównaj walec ze stożkiem.",
        "Podwój bok sześcianu i zobacz, o ile rośnie objętość."
      ],
      "vida": "Puszka napoju, wafel do lodów, piłka, piramidy, ile litrów mieści zbiornik na wodę."
    },
    "trigonometria": {
      "nombre": "Okrąg jednostkowy",
      "resumen": "Punkt krążący po okręgu o promieniu 1: jego wysokość to sinus, a szerokość to cosinus. Krążąc, rysuje falę.",
      "puntos": [
        "Kąt mierzy się od prawej, przeciwnie do ruchu wskazówek zegara; 360° = 2π radianów.",
        "Sinus = wysokość punktu, cosinus = odległość w bok; zawsze sin² + cos² = 1.",
        "Jeśli rozwiniesz wysokość podczas obrotu, powstaje sinusoida: kształt dźwięku i światła."
      ],
      "prueba": [
        "Znajdź kąty, przy których sinus wynosi 0,5.",
        "W których ćwiartkach cosinus jest ujemny?"
      ],
      "vida": "Fale dźwiękowe, prąd przemienny, pływy, położenie gondoli diabelskiego młyna."
    },
    "sistemaSolar": {
      "nombre": "Układ Słoneczny",
      "resumen": "Osiem planet krąży wokół Słońca w prawdziwym tempie. Wybierz jedną, żeby zobaczyć, jak daleko jest, ile trwa jej rok i ile byś tam ważył.",
      "puntos": [
        "Grawitacja Słońca trzyma je na orbicie: bez niej poleciałyby prosto przed siebie.",
        "Im dalej, tym wolniej: Merkury okrąża Słońce w 88 dni, a Neptun w 165 lat.",
        "Trzecie prawo Keplera: rok do kwadratu podzielony przez odległość do sześcianu daje dla wszystkich to samo (w latach i au prawie 1)."
      ],
      "prueba": [
        "Zwiększ dni na sekundę i policz, ile okrążeń zrobi Merkury, gdy Ziemia zrobi jedno.",
        "Porównaj grawitację Jowisza z ziemską: ile byś tam ważył?"
      ],
      "vida": "Kalendarz (rok = jedno okrążenie Słońca), planety widoczne o zmierzchu, misje NASA na Marsa."
    },
    "estaciones": {
      "nombre": "Pory roku",
      "resumen": "Ziemia krąży wokół Słońca z nachyloną osią. To nachylenie, a nie odległość od Słońca, powoduje lato i zimę.",
      "puntos": [
        "Oś zawsze wskazuje to samo miejsce na niebie: w połowie roku północ jest zwrócona ku Słońcu, a pod koniec roku – południe.",
        "Gdy Słońce jest wyżej, promienie padają bardziej prosto i dzień trwa dłużej: jest lato.",
        "Dlatego gdy na północy jest lato, na południu jest zima, a na równiku prawie nic się nie zmienia."
      ],
      "prueba": [
        "Ustaw nachylenie na 0°: czy nadal są pory roku?",
        "Znajdź swoją szerokość i porównaj godziny światła 21 czerwca (dzień 172) i 21 grudnia (dzień 355)."
      ],
      "vida": "Długie letnie dni, słońce o północy w Norwegii, Boże Narodzenie w upale w Argentynie."
    },
    "fasesLuna": {
      "nombre": "Fazy Księżyca",
      "resumen": "Połowa Księżyca jest zawsze oświetlona przez Słońce; zależnie od tego, gdzie jest na orbicie, z Ziemi widzimy więcej lub mniej tej połowy.",
      "puntos": [
        "Księżyc nie świeci sam: odbija światło Słońca.",
        "Przy nowiu jest między Ziemią a Słońcem (widzimy jego ciemną stronę); przy pełni – po drugiej stronie.",
        "Pełny cykl trwa około 29,5 dnia: stąd pomysł na „miesiąc”."
      ],
      "prueba": [
        "Znajdź dzień, w którym oświetlona jest prawa połowa (pierwsza kwadra).",
        "Sprawdź, ile dni mija między jedną pełnią a następną."
      ],
      "vida": "Pływy, kalendarze księżycowe (ramadan, chiński Nowy Rok), Wielkanoc, zaćmienia."
    },
    "placas": {
      "nombre": "Tektonika płyt",
      "resumen": "Skorupa ziemska jest podzielona na płyty, które pływają po płaszczu i przesuwają się o kilka centymetrów rocznie. Tam, gdzie się stykają, powstają góry, wulkany i trzęsienia ziemi.",
      "puntos": [
        "Rozbieżne: płyty się rozsuwają, a magma wznosi się i tworzy nowe dno.",
        "Zbieżne: zderzają się; gęstsza wsuwa się pod drugą, a wypiętrzają się góry i wulkany.",
        "Przesuwcze: przesuwają się obok siebie; napięcie narasta i uwalnia się nagle w trzęsieniu ziemi."
      ],
      "prueba": [
        "Ile milionów lat trzeba, by przy 5 cm rocznie otworzył się ocean szeroki na 3000 km?",
        "Porównaj prędkość płyt z prędkością rośnięcia twoich paznokci."
      ],
      "vida": "Trzęsienia ziemi w Meksyku i Japonii, Himalaje, wulkany Pacyficznego Pierścienia Ognia, Islandia podzielona na pół."
    },
    "refraccion": {
      "nombre": "Załamanie światła",
      "resumen": "Promień światła przechodzi z powietrza do przezroczystego materiału i zmienia kierunek. Wybierz wodę, szkło albo diament i kąt, pod jakim wpada.",
      "puntos": [
        "Światło zwalnia w wodzie i szkle; hamując ukosem, promień skręca w stronę prostopadłej (normalnej).",
        "Prawo Snelliusa: n₁·sin(padania) = n₂·sin(wewnątrz). Im większe n, tym mocniej się załamuje.",
        "Przy wyjściu jest odwrotnie; za kątem granicznym światło już nie wychodzi i odbija się w całości: całkowite wewnętrzne odbicie."
      ],
      "prueba": [
        "Wpuść promień pod kątem 0°: czy się załamie?",
        "Porównaj kąt graniczny wody i diamentu: dlaczego diament tak błyszczy?"
      ],
      "vida": "Łyżeczka, która w szklance wygląda na złamaną, okulary, światłowody internetu, tęcza."
    },
    "circuito": {
      "nombre": "Obwód elektryczny",
      "resumen": "Bateria i dwie jednakowe żarówki połączone jedna za drugą (szeregowo) albo każda osobno (równolegle). Patrz na prąd i na to, jak mocno świecą.",
      "puntos": [
        "Bateria popycha elektrony; opór każdej żarówki je hamuje. Prawo Ohma: prąd = napięcie ÷ opór.",
        "Szeregowo prąd płynie przez obie żarówki: opory się sumują i żarówki świecą słabiej.",
        "Równolegle każda żarówka dostaje pełne napięcie: świecą jaśniej, ale bateria daje dwa razy większy prąd i szybciej się wyczerpuje."
      ],
      "prueba": [
        "Zmień połączenie z szeregowego na równoległe: ile razy większą moc ma każda żarówka?",
        "Podwój napięcie: co dzieje się z prądem i mocą?"
      ],
      "vida": "Instalacja w domach jest równoległa (zgaszenie jednej lampy nie gasi innych); stare lampki choinkowe były łączone szeregowo."
    },
    "ph": {
      "nombre": "Kwasy i zasady (pH)",
      "resumen": "pH mówi, jak kwaśna lub zasadowa jest ciecz, od 0 do 14. Wskaźnik uniwersalny zmienia kolor, a każdy stopień jest dziesięć razy silniejszy od następnego.",
      "puntos": [
        "Kwasy oddają do wody jony H₃O⁺; zasady jony OH⁻, które je zabierają.",
        "7 to odczyn obojętny (czysta woda). Poniżej kwaśny, powyżej zasadowy.",
        "Skala jest logarytmiczna: pH 3 ma dziesięć razy więcej H₃O⁺ niż pH 4 i sto razy więcej niż pH 5."
      ],
      "prueba": [
        "Ile razy cytryna (pH 2) jest kwaśniejsza od kawy (pH 5)?",
        "Sprawdź, jaki kolor przybiera wskaźnik z mydłem."
      ],
      "vida": "Sok żołądkowy, sok z cytryny, soda oczyszczona na zgagę, wybielacz, pH wody w basenie."
    },
    "estados": {
      "nombre": "Stany skupienia wody",
      "resumen": "Podgrzej albo ochłodź wodę i zobacz, co robią jej cząsteczki: w lodzie drgają w miejscu, w cieczy prześlizgują się, a w parze odlatują.",
      "puntos": [
        "Wyższa temperatura to więcej ruchu: cząsteczki drgają mocniej i się oddalają.",
        "Na poziomie morza lód topi się w 0 °C, a woda wrze w 100 °C.",
        "Podczas zmiany stanu temperatura nie rośnie: ciepło idzie na uwalnianie cząsteczek."
      ],
      "prueba": [
        "Znajdź dokładną temperaturę, w której lód staje się cieczą.",
        "Porównaj prędkość cząsteczek w −50 °C i w 150 °C."
      ],
      "vida": "Kostki lodu w napoju, szybkowar, para pod prysznicem; wysoko w górach woda wrze poniżej 100 °C, bo ciśnienie jest niższe."
    },
    "mendel": {
      "nombre": "Dziedziczenie (Mendel)",
      "resumen": "Skrzyżuj dwie rośliny grochu i zobacz w kwadracie Punnetta, jakiego koloru będą kwiaty ich potomstwa.",
      "puntos": [
        "Każda roślina ma dwie kopie genu koloru i każdemu potomkowi przekazuje losowo jedną z nich.",
        "Kopia fioletowa (A) dominuje: wystarczy jedna, żeby kwiat był fioletowy. Tylko „aa” daje białe kwiaty.",
        "Dlatego dwie fioletowe rośliny Aa mogą mieć białe potomstwo: średnio jedno na cztery."
      ],
      "prueba": [
        "Skrzyżuj Aa × Aa: jaki wychodzi stosunek kwiatów fioletowych do białych?",
        "Znajdź krzyżówkę, w której żaden potomek nie może być biały."
      ],
      "vida": "Kolor oczu, grupy krwi, choroby dziedziczne, hodowla roślin i zwierząt."
    },
    "seleccion": {
      "nombre": "Dobór naturalny",
      "resumen": "Jasne i ciemne ćmy żyją na pniach jednego koloru. Ptaki łapią głównie te widoczne; z pokolenia na pokolenie zmienia się, który kolor przeważa.",
      "puntos": [
        "Ćmy, które zlewają się z pniem, częściej przeżywają i mają więcej potomstwa w swoim kolorze.",
        "Nikt nie decyduje o zmianie: wystarczy mała przewaga powtarzana przez wiele pokoleń.",
        "Gdy zmienia się środowisko (sadza czerni pnie albo powietrze robi się czystsze), zmienia się też zwycięski kolor."
      ],
      "prueba": [
        "Przy okopconych pniach: po ilu pokoleniach ciemne ćmy przekroczą 90 %?",
        "Zmniejsz polowanie do 5 %: czy zmienia się wynik końcowy, czy tylko tempo?"
      ],
      "vida": "Krępak nabrzozak w Anglii podczas rewolucji przemysłowej, bakterie odporne na antybiotyki, owady odporne na pestycydy."
    },
    "probabilidad": {
      "nombre": "Prawdopodobieństwo z kostkami",
      "resumen": "Rzucaj kostkami setki razy i porównaj, jak często wypada każda suma, z tym, co mówi teoria.",
      "puntos": [
        "Przy jednej kostce każda ścianka wypada raz na sześć; przy dwóch 7 jest najczęstszą sumą, bo da się ją ułożyć na najwięcej sposobów.",
        "Przy małej liczbie rzutów wyniki skaczą; przy dużej coraz bardziej zbliżają się do teorii (prawo wielkich liczb).",
        "Im więcej kostek, tym bardziej słupki przypominają dzwon."
      ],
      "prueba": [
        "Na ile sposobów można wyrzucić 7 dwiema kostkami? A 12?",
        "Przejdź z 20 do 2000 rzutów: co dzieje się z różnicą między słupkami a znacznikami?"
      ],
      "vida": "Gry planszowe, sondaże, ubezpieczenia, prognoza pogody."
    },
    "fractal": {
      "nombre": "Fraktale",
      "resumen": "Drzewo zbudowane przez powtarzanie jednej zasady: każda gałąź dzieli się na dwie mniejsze. Każdy kawałek wygląda jak całe drzewo.",
      "puntos": [
        "Fraktal powtarza sam siebie w coraz mniejszej skali.",
        "Każdy poziom podwaja liczbę gałęzi: przy 9 poziomach jest ich już 511.",
        "Jeśli każda nowa gałąź ma połowę długości lub więcej, łączna długość rośnie bez końca z każdym poziomem, choć drzewo prawie nie rośnie w górę."
      ],
      "prueba": [
        "Zmieniaj kąt i długość, aż będzie wyglądało jak prawdziwe drzewo.",
        "Przy długości 50 %: ile każdy nowy poziom dodaje do długości całkowitej?"
      ],
      "vida": "Drzewa, płuca, rzeki widziane z góry, kalafior romanesco, błyskawice, linie brzegowe."
    },
    "eclipses": {
      "nombre": "Zaćmienia",
      "resumen": "Słońce, Ziemia i Księżyc w jednej linii. Przy zaćmieniu Słońca Księżyc je zasłania; przy zaćmieniu Księżyca Ziemia rzuca na niego cień.",
      "puntos": [
        "Orbita Księżyca jest nachylona o około 5°: prawie zawsze przechodzi on nad cieniem albo pod nim.",
        "Zaćmienie jest tylko wtedy, gdy nów (Słońca) albo pełnia (Księżyca) wypada blisko węzła, gdzie orbita przecina płaszczyznę Ziemi.",
        "Cień Księżyca jest mały i dotyka tylko pasa Ziemi; cień Ziemi zakrywa cały Księżyc i widać go z połowy planety."
      ],
      "prueba": [
        "Odsuwaj Księżyc od węzła, aż zaćmienie Słońca przestanie być całkowite.",
        "Dlaczego zaćmienie Księżyca trwa dużo dłużej niż zaćmienie Słońca?"
      ],
      "vida": "Całkowite zaćmienie Słońca 8 kwietnia 2024 w Ameryce Północnej, czerwony Księżyc podczas zaćmienia. Nigdy nie patrz na Słońce bez specjalnego filtra."
    },
    "cicloAgua": {
      "nombre": "Obieg wody",
      "resumen": "Słońce odparowuje wodę z morza, para unosi się, stygnie i tworzy chmury; w górach pada deszcz, a rzeka oddaje wodę do morza.",
      "puntos": [
        "Ciepłe powietrze mieści więcej pary: około 7 % więcej na każdy stopień.",
        "Wznoszące się powietrze się ochładza; gdy osiąga punkt rosy, para skrapla się w kropelki: rodzi się chmura.",
        "Przy większej wilgotności punkt rosy zbliża się do temperatury i chmury tworzą się niżej."
      ],
      "prueba": [
        "Ustaw wilgotność na 100 %: na jakiej wysokości rodzą się chmury?",
        "Przy tej samej wilgotności porównaj wodę w powietrzu w 10 °C i w 35 °C."
      ],
      "vida": "Rosa na trawie, zimna szklanka, która paruje, poranna mgła, letnie burze."
    }
  },
  "opciones": {
    "tierra": "Ziemia",
    "luna": "Księżyc",
    "marte": "Mars",
    "jupiter": "Jowisz",
    "animal": "Zwierzęca",
    "vegetal": "Roślinna",
    "paraboloide": "Paraboloida",
    "silla": "Siodło",
    "onda": "Fala",
    "campana": "Dzwon",
    "cubo": "Sześcian",
    "cilindro": "Walec",
    "cono": "Stożek",
    "esfera": "Kula",
    "piramide": "Ostrosłup",
    "lineal": "Liniowa",
    "angular": "Zgięta",
    "tetraedrica": "Tetraedryczna",
    "piramidal": "Piramida trygonalna",
    "plana": "Płaska",
    "mercurio": "Merkury",
    "venus": "Wenus",
    "saturno": "Saturn",
    "urano": "Uran",
    "neptuno": "Neptun",
    "primavera": "Wiosna",
    "verano": "Lato",
    "otono": "Jesień",
    "invierno": "Zima",
    "nueva": "Nów",
    "creciente": "Przybywający sierp",
    "cuartoCreciente": "Pierwsza kwadra",
    "gibosaCreciente": "Garbaty przybywający",
    "llena": "Pełnia",
    "gibosaMenguante": "Garbaty ubywający",
    "cuartoMenguante": "Ostatnia kwadra",
    "menguante": "Ubywający sierp",
    "divergente": "Rozbieżna",
    "convergente": "Zbieżna",
    "transformante": "Przesuwcza",
    "formaDivergente": "Grzbiet oceaniczny i nowe dno morskie",
    "formaConvergente": "Góry, wulkany i rowy oceaniczne",
    "formaTransformante": "Uskoki i trzęsienia ziemi",
    "ejDivergente": "Grzbiet Śródatlantycki",
    "ejConvergente": "Andy · Himalaje",
    "ejTransformante": "Uskok San Andreas",
    "agua": "Woda",
    "vidrio": "Szkło",
    "diamante": "Diament",
    "serie": "Szeregowo",
    "paralelo": "Równolegle",
    "acido": "Kwaśny",
    "neutro": "Obojętny",
    "basico": "Zasadowy",
    "phBateria": "Kwas akumulatorowy",
    "phLimon": "Sok z cytryny",
    "phVinagre": "Ocet",
    "phCafe": "Kawa",
    "phLeche": "Mleko",
    "phAgua": "Czysta woda",
    "phBicarbonato": "Soda oczyszczona w wodzie",
    "phJabon": "Woda z mydłem",
    "phAmoniaco": "Amoniak do czyszczenia",
    "phCloro": "Wybielacz",
    "solido": "Ciało stałe (lód)",
    "liquido": "Ciecz",
    "gas": "Gaz (para)",
    "troncoClaro": "Jasne",
    "troncoHollin": "Okopcone",
    "solar": "Słońca",
    "lunar": "Księżyca",
    "total": "Zaćmienie całkowite",
    "parcial": "Zaćmienie częściowe",
    "ninguno": "Brak zaćmienia",
    "franja": "Wąski pas Ziemi",
    "mitadNoche": "Cała połowa Ziemi, na której jest noc",
    "AA": "AA",
    "Aa": "Aa",
    "aa": "aa"
  },
  "elementos": [
    "Wodór",
    "Hel",
    "Lit",
    "Beryl",
    "Bor",
    "Węgiel",
    "Azot",
    "Tlen",
    "Fluor",
    "Neon",
    "Sód",
    "Magnez",
    "Glin",
    "Krzem",
    "Fosfor",
    "Siarka",
    "Chlor",
    "Argon",
    "Potas",
    "Wapń"
  ],
  "moleculas": {
    "agua": "Woda",
    "co2": "Dwutlenek węgla",
    "metano": "Metan",
    "amoniaco": "Amoniak",
    "oxigeno": "Tlen",
    "etileno": "Etylen"
  },
  "organelos": {
    "membrana": [
      "Błona komórkowa",
      "Skóra komórki: decyduje, co wchodzi, a co wychodzi."
    ],
    "pared": [
      "Ściana komórkowa",
      "Sztywne pudełko z celulozy na zewnątrz błony: daje roślinie kształt i podporę."
    ],
    "citoplasma": [
      "Cytoplazma",
      "Galaretowaty płyn, w którym pływają organella i zachodzi wiele reakcji."
    ],
    "nucleo": [
      "Jądro",
      "Przechowuje DNA i kieruje komórką: stąd wychodzą polecenia, by robić białka."
    ],
    "mitocondria": [
      "Mitochondrium",
      "Elektrownia: spala cukier z tlenem i wytwarza ATP, „baterię” komórki."
    ],
    "ribosomas": [
      "Rybosomy",
      "Czytają instrukcje DNA (skopiowane do RNA) i składają białka."
    ],
    "reticulo": [
      "Siateczka śródplazmatyczna",
      "Sieć korytarzy, w których białka są fałdowane, a tłuszcze wytwarzane."
    ],
    "golgi": [
      "Aparat Golgiego",
      "Poczta: pakuje białka w pęcherzyki i wysyła je tam, gdzie są potrzebne."
    ],
    "lisosoma": [
      "Lizosom",
      "Recykling: woreczki z enzymami, które trawią to, co stare, lub to, co przychodzi z zewnątrz."
    ],
    "vacuola": [
      "Wakuola",
      "Duży zbiornik wody: utrzymuje roślinę jędrną. Gdy się opróżnia, roślina więdnie."
    ],
    "cloroplasto": [
      "Chloroplast",
      "Łapie światło słoneczne chlorofilem i robi cukier z wody i CO₂: fotosynteza."
    ]
  }
}
