import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Wyrazy i zdanie',
    literatura: 'Literatura',
    comunicacion: 'Komunikacja i argumentacja',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Części mowy',
      teoria: [
        'Wyrazy dzielimy na części mowy według tego, co robią w zdaniu. Rzeczownik nazywa istoty, rzeczy lub pojęcia (pies, miasto, radość); czasownik wyraża czynności, stany lub procesy (biegać, być, rosnąć); przymiotnik mówi, jaki jest rzeczownik (wysoki, czerwony, uprzejmy).',
        'Przysłówek określa czasownik, przymiotnik lub inny przysłówek i zwykle wskazuje sposób, czas, miejsce lub stopień (szybko, wczoraj, tutaj, bardzo). Zaimek zastępuje rzeczownik, żeby go nie powtarzać (ona, my, to).',
        'Przyimki (w, z, do) i spójniki (i, ale, bo) łączą wyrazy i zdania. Ta sama forma może pełnić różne funkcje: w zdaniu „Śpiewać to radość” bezokolicznik działa jak rzeczownik i jest podmiotem.',
      ],
      ejemplo: {
        enunciado: 'W zdaniu „Ciekawska dziewczynka szybko przeczytała książkę” określ część mowy każdego wyrazu.',
        pasos: [
          { texto: '„dziewczynka” i „książkę” to rzeczowniki; „ciekawska” to przymiotnik, który mówi, jaka jest dziewczynka.' },
          { texto: '„przeczytała” to czasownik, a „szybko” to przysłówek sposobu. W polskim nie ma rodzajników: to, czy chodzi o jakąś, czy o konkretną książkę, wynika z kontekstu.' },
        ],
      },
      preguntas: [
        { p: 'Która część mowy nazywa istoty, rzeczy lub pojęcia?', o: ['Rzeczownik', 'Czasownik', 'Przysłówek', 'Przyimek'], c: 0 },
        { p: 'Co wyraża czasownik?', o: ['Czynności, stany lub procesy', 'Jaki jest przedmiot', 'Dokładne miejsce', 'Połączenie dwóch zdań'], c: 0 },
        { p: 'Czym jest „ogromny” w wyrażeniu „ogromny dom”?', o: ['Przymiotnikiem', 'Czasownikiem', 'Zaimkiem', 'Spójnikiem'], c: 0 },
        { p: 'Co robi zaimek?', o: ['Zastępuje rzeczownik', 'Opisuje czynność', 'Łączy dwa zdania', 'Podaje dokładną liczbę'], c: 0 },
        { p: 'Czym jest „bardzo” w zdaniu „biegnie bardzo szybko”?', o: ['Przysłówkiem', 'Rzeczownikiem', 'Przymiotnikiem', 'Czasownikiem'], c: 0, x: '„bardzo” określa inny przysłówek („szybko”): tak działa tylko przysłówek.' },
        { p: 'Do czego służą spójniki takie jak „i”, „ale” czy „bo”?', o: ['Do łączenia wyrazów lub zdań', 'Do nazywania przedmiotów', 'Do wyrażania czynności', 'Do wskazywania miejsca'], c: 0 },
        { p: 'Który z tych wyrazów jest rzeczownikiem abstrakcyjnym?', o: ['Radość', 'Stół', 'Biegać', 'Niebieski'], c: 0, x: 'Nazywa uczucie lub pojęcie, czyli coś, czego nie można dotknąć.' },
        { p: 'Czy wyraz może pełnić funkcję innej części mowy?', o: ['Tak, na przykład bezokolicznik użyty jak rzeczownik', 'Nie, nigdy', 'Tylko w poezji', 'Tylko liczebniki'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'Zdanie: podmiot i orzeczenie',
      teoria: [
        'Zdanie to najmniejsza wypowiedź o pełnym sensie. Zwykle ma dwie części: podmiot, czyli o kim lub o czym mowa, oraz orzeczenie, czyli co się o nim mówi. Orzeczenie to najczęściej czasownik w formie osobowej, a podmiot zgadza się z nim w liczbie i osobie (w czasie przeszłym także w rodzaju).',
        'Zdanie rozwijają określenia: dopełnienie odpowiada na pytania przypadków zależnych, np. co? („kupiłem chleb”) albo komu? („dałem Ani książkę”), a okoliczniki mówią, kiedy, gdzie, jak lub dlaczego coś się dzieje („wczoraj”, „w domu”). Polska gramatyka szkolna nie dzieli dopełnień na bliższe i dalsze tak jak niektóre inne języki: patrzy się po prostu na pytanie i przypadek.',
        'Zdanie pojedyncze ma jedno orzeczenie; złożone ma dwa lub więcej, połączone spójnikami lub znakami interpunkcyjnymi. W polskim podmiot często się pomija, bo końcówka czasownika wskazuje osobę: „Spóźniliśmy się”.',
      ],
      ejemplo: {
        enunciado: 'Przeanalizuj zdanie: „Mój brat wysłał w poniedziałek babci list”.',
        pasos: [
          { texto: 'Podmiot: „mój brat”. Orzeczenie: „wysłał”; reszta to określenia.' },
          { texto: 'Dopełnienia: „list” (co?, biernik) i „babci” (komu?, celownik); okolicznik czasu: „w poniedziałek”.' },
        ],
      },
      preguntas: [
        { p: 'Czym jest podmiot zdania?', o: ['Tym, o kim lub o czym się mówi', 'Tym, co się mówi o podmiocie', 'Miejscem czynności', 'Czasem gramatycznym'], c: 0 },
        { p: 'Czym najczęściej jest orzeczenie?', o: ['Czasownikiem w formie osobowej', 'Rzeczownikiem', 'Przymiotnikiem', 'Przyimkiem'], c: 0 },
        { p: 'Jaką funkcję pełni „chleb” w zdaniu „Kupiłem chleb”?', o: ['Dopełnienia', 'Podmiotu', 'Orzeczenia', 'Okolicznika miejsca'], c: 0 },
        { p: 'Co wskazują okoliczniki?', o: ['Kiedy, gdzie, jak lub dlaczego', 'Kto wykonuje czynność', 'Jaki przedmiot jest obiektem czynności', 'Rodzaj wyrazu'], c: 0 },
        { p: 'Czym jest „Łukaszowi” w zdaniu „Dałem Łukaszowi prezent”?', o: ['Dopełnieniem w celowniku (komu?)', 'Podmiotem', 'Orzeczeniem', 'Okolicznikiem miejsca'], c: 0 },
        { p: 'Ile orzeczeń ma zdanie pojedyncze?', o: ['Jedno', 'Żadnego', 'Dwa', 'Trzy lub więcej'], c: 0 },
        { p: 'Gdzie jest podmiot w zdaniu „Spóźniliśmy się”?', o: ['Jest domyślny i wynika z końcówki czasownika: „my”', 'To „się”', 'To nie jest zdanie', 'To „spóźniliśmy”'], c: 0 },
        { p: 'Podmiot i orzeczenie zgadzają się przede wszystkim pod względem…', o: ['Liczby i osoby', 'Koloru i wielkości', 'Czasu i miejsca', 'Długości'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'Znaczenie wyrazów',
      teoria: [
        'Semantyka bada znaczenie. Synonimy znaczą to samo lub prawie to samo (zaczynać, rozpoczynać); antonimy znaczą coś przeciwnego (zimny, gorący). Wyraz wieloznaczny ma kilka powiązanych znaczeń („głowa” człowieka i „głowa” rodziny), a homonimy brzmią tak samo, choć ich znaczenia nic nie łączy („zamek” w drzwiach i „zamek” króla).',
        'Denotacja to obiektywne znaczenie wyrazu; konotacja to to, co wyraz sugeruje lub przywołuje. „Dom” i „ognisko domowe” oznaczają podobną rzecz, ale „ognisko domowe” niesie skojarzenia ciepła i rodziny.',
        'Pragmatyka bada znaczenie w kontekście. „Masz zegarek?” zwykle nie jest pytaniem o to, czy go posiadasz: to prośba o podanie godziny. Ironia mówi coś przeciwnego do tego, co się myśli, i rozumiemy ją tylko dzięki kontekstowi i tonowi.',
      ],
      ejemplo: {
        enunciado: 'Ktoś wchodzi przemoczony do suchej nitki i mówi: „Piękny dziś dzień!”. Co ma na myśli?',
        pasos: [
          { texto: 'Dosłownie chwali dzień, ale kontekst (jest cały mokry) temu przeczy.' },
          { texto: 'To ironia: chce powiedzieć, że dzień jest okropny. Wyjaśnia to pragmatyka, a nie słownik.' },
        ],
      },
      preguntas: [
        { p: 'Czym są synonimy?', o: ['Wyrazami o takim samym lub podobnym znaczeniu', 'Wyrazami o przeciwnym znaczeniu', 'Wyrazami, które tak samo brzmią', 'Wyrazami z innego języka'], c: 0 },
        { p: 'Który wyraz jest antonimem słowa „otwierać”?', o: ['Zamykać', 'Odsłaniać', 'Zaczynać', 'Psuć'], c: 0 },
        { p: 'Wyraz o kilku powiązanych znaczeniach jest…', o: ['Wieloznaczny', 'Synonimiczny', 'Antonimiczny', 'Obcy'], c: 0 },
        { p: 'Czym jest konotacja?', o: ['Tym, co wyraz sugeruje lub przywołuje', 'Jego znaczeniem słownikowym', 'Liczbą jego liter', 'Jego pochodzeniem'], c: 0 },
        { p: 'Co bada pragmatyka?', o: ['Znaczenie w kontekście', 'Dźwięki języka', 'Szyk wyrazów', 'Ortografię'], c: 0 },
        { p: 'Czego oczekuje ktoś, kto pyta „Możesz mi podać sól?”', o: ['Że podasz sól, a nie odpowiesz „mogę”', 'Że wyjaśnisz, czym jest sól', 'Że powiesz, czy lubisz sól', 'Niczego'], c: 0, x: 'To prośba w formie pytania: sens nadaje jej kontekst.' },
        { p: 'Mówienie czegoś przeciwnego do tego, co się myśli, tak by to zrozumiano, to…', o: ['Ironia', 'Synonimia', 'Definicja', 'Przekład'], c: 0 },
        { p: '„Dom” i „ognisko domowe” różnią się przede wszystkim…', o: ['Konotacją', 'Denotacją', 'Częścią mowy', 'Liczbą'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Rodzaje literackie',
      teoria: [
        'Tradycyjnie literaturę dzieli się na trzy rodzaje. Epika opowiada historię za pośrednictwem narratora (powieść, opowiadanie, epopeja); liryka wyraża uczucia i przeżycia, zwykle wierszem (wiersz, oda, sonet); dramat przedstawia historię poprzez dialogi postaci i jest przeznaczony do wystawienia na scenie.',
        'Dziś często dodaje się esej: tekst prozą, w którym autor w osobistym stylu rozważa jakiś temat. Wiersz układa się w wersy o określonym rytmie, czasem z rymem; proza wypełnia całą linijkę.',
        'Każda opowieść ma narratora, który nie jest autorem. Może opowiadać w pierwszej osobie jako bohater lub świadek albo w trzeciej osobie; narrator wszechwiedzący wie wszystko, nawet to, co myślą postaci. Kolejność zdarzeń można zmieniać za pomocą retrospekcji (powrotów do przeszłości) lub zapowiedzi tego, co nastąpi.',
      ],
      ejemplo: {
        enunciado: 'Tekst zaczyna się od słów: „Tamtego ranka nie wiedziałem jeszcze, że moje życie się zmieni”. Jaki to rodzaj i jaki narrator?',
        pasos: [
          { texto: 'Opowiada historię: to epika.' },
          { texto: 'Mówi „ja”, a opowiadający sam przeżywa wydarzenia: to narrator pierwszoosobowy, bohater.' },
        ],
      },
      preguntas: [
        { p: 'Który rodzaj wyraża przede wszystkim uczucia, często wierszem?', o: ['Liryka', 'Epika', 'Dramat', 'Publicystyka'], c: 0 },
        { p: 'Który rodzaj jest przeznaczony do wystawienia na scenie?', o: ['Dramat', 'Liryka', 'Esej', 'Powieść'], c: 0 },
        { p: 'Powieść i opowiadanie należą do…', o: ['Epiki', 'Liryki', 'Dramatu', 'Retoryki'], c: 0 },
        { p: 'Czym jest esej?', o: ['Tekstem prozą, który rozważa jakiś temat', 'Wierszem z czternastu wersów', 'Krótką sztuką teatralną', 'Wiadomością prasową'], c: 0 },
        { p: 'Czy narrator to to samo co autor?', o: ['Nie, to głos stworzony przez autora', 'Tak, zawsze', 'Tylko w powieściach', 'Tylko w pierwszej osobie'], c: 0 },
        { p: 'Co wie narrator wszechwiedzący?', o: ['Wszystko, nawet to, co myślą postaci', 'Tylko to, co widzi', 'Nic o zakończeniu', 'Tylko o własnym życiu'], c: 0 },
        { p: 'Czym jest retrospekcja?', o: ['Powrotem do wcześniejszych wydarzeń w opowieści', 'Rymem', 'Rodzajem teatru', 'Zakończeniem opowiadania'], c: 0 },
        { p: 'Co odróżnia wiersz od prozy?', o: ['Układa się w wersy o określonym rytmie', 'Zawsze jest dłuższy', 'Nie ma słów', 'Używa się go tylko w wiadomościach'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Środki stylistyczne',
      teoria: [
        'Środki stylistyczne (figury retoryczne) wykorzystują język w szczególny sposób, by go upiększyć lub uczynić bardziej wyrazistym. Porównanie zestawia dwie rzeczy za pomocą słowa łączącego („twoje oczy są jak morze”); przenośnia, czyli metafora, utożsamia je bez takiego słowa („twoje oczy są morzem”).',
        'Uosobienie (personifikacja) przypisuje rzeczom lub zwierzętom cechy ludzkie („wiatr szeptał”); hiperbola wyolbrzymia („mówiłem ci to tysiąc razy”); anafora powtarza te same słowa na początku kilku wersów lub zdań, by nadać rytm i podkreślić myśl.',
        'Aliteracja powtarza te same głoski; antyteza zestawia przeciwstawne myśli („tak krótka jest miłość, a tak długie zapomnienie”). Środki te nie należą tylko do poezji: spotkasz je w reklamach, przemówieniach i codziennych rozmowach.',
      ],
      ejemplo: {
        enunciado: 'Jaki środek występuje w zdaniu „Miasto spało w strugach deszczu”?',
        pasos: [
          { texto: 'Spać mogą istoty żywe, a nie miasta.' },
          { texto: 'Rzeczy przypisano ludzką czynność: to uosobienie.' },
        ],
      },
      preguntas: [
        { p: '„Twoje zęby to perły” to…', o: ['Metafora', 'Porównanie', 'Hiperbola', 'Anafora'], c: 0 },
        { p: '„Szybki jak błyskawica” to…', o: ['Porównanie', 'Metafora', 'Uosobienie', 'Antyteza'], c: 0, x: 'Zawiera słowo „jak”: porównuje, ale nie utożsamia.' },
        { p: '„Słońce się do nas uśmiechało” to…', o: ['Uosobienie', 'Hiperbola', 'Aliteracja', 'Porównanie'], c: 0 },
        { p: '„Umieram z głodu” to…', o: ['Hiperbola', 'Metafora', 'Anafora', 'Antyteza'], c: 0 },
        { p: 'Powtarzanie tych samych słów na początku kilku wersów to…', o: ['Anafora', 'Hiperbola', 'Porównanie', 'Ironia'], c: 0 },
        { p: 'Czym jest antyteza?', o: ['Zestawieniem przeciwstawnych myśli', 'Wyolbrzymieniem', 'Powtarzaniem głosek', 'Porównaniem ze słowem „jak”'], c: 0 },
        { p: 'Powtarzanie tych samych głosek dla uzyskania efektu to…', o: ['Aliteracja', 'Metafora', 'Uosobienie', 'Retrospekcja'], c: 0 },
        { p: 'Gdzie pojawiają się środki stylistyczne?', o: ['W poezji, reklamie i codziennej mowie', 'Tylko w dawnej poezji', 'Tylko w słownikach', 'Tylko w teatrze'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Wielkie dzieła literatury',
      teoria: [
        'Najstarszym zachowanym dziełem literackim jest „Epos o Gilgameszu” z Mezopotamii. W starożytnej Grecji „Iliada” i „Odyseja”, przypisywane Homerowi, ustaliły wzorce eposu. W Japonii około 1000 roku Murasaki Shikibu napisała „Opowieść o Genjim”, często uznawaną za pierwszą powieść.',
        'W średniowieczu Dante stworzył „Boską komedię”, wędrówkę przez piekło, czyściec i raj. Na początku XVII wieku Cervantes wydał „Don Kichota”, fundament nowoczesnej powieści, a Szekspir pisał tragedie takie jak „Hamlet”.',
        'XIX wiek przyniósł wielką powieść realistyczną (Jane Austen, Tołstoj, Dostojewski), a XX wiek odnowił ją nowymi technikami: monologiem wewnętrznym czy realizmem magicznym „Stu lat samotności” Gabriela Garcíi Márqueza. Czytanie przekładów otwiera literatury całego świata.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego mówi się, że „Don Kichot” zapoczątkował nowoczesną powieść?',
        pasos: [
          { texto: 'Łączy parodię romansów rycerskich ze złożonymi postaciami, które zmieniają się w trakcie utworu.' },
          { texto: 'Bawi się samym aktem opowiadania i różnymi punktami widzenia, do czego nawiązywały późniejsze powieści.' },
        ],
      },
      preguntas: [
        { p: 'Jakie jest najstarsze zachowane dzieło literackie?', o: ['„Epos o Gilgameszu”', '„Iliada”', '„Don Kichot”', '„Hamlet”'], c: 0 },
        { p: 'Komu przypisuje się „Iliadę” i „Odyseję”?', o: ['Homerowi', 'Dantemu', 'Cervantesowi', 'Tołstojowi'], c: 0 },
        { p: 'Kto napisał „Opowieść o Genjim”?', o: ['Murasaki Shikibu', 'Konfucjusz', 'Szekspir', 'Jane Austen'], c: 0 },
        { p: 'O czym jest „Boska komedia”?', o: ['O wędrówce przez piekło, czyściec i raj', 'O przygodach szalonego rycerza', 'O wojnie trojańskiej', 'O księciu, który mści ojca'], c: 0 },
        { p: 'Kto napisał „Don Kichota”?', o: ['Miguel de Cervantes', 'William Szekspir', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: '„Hamlet” to tragedia…', o: ['Williama Szekspira', 'Homera', 'Murasaki Shikibu', 'Fiodora Dostojewskiego'], c: 0 },
        { p: 'Z jakim nurtem kojarzy się „Sto lat samotności”?', o: ['Z realizmem magicznym', 'Z romantyzmem', 'Z eposem greckim', 'Z teatrem absurdu'], c: 0 },
        { p: 'Jaki rodzaj powieści dominował w XIX wieku?', o: ['Powieść realistyczna', 'Romans rycerski', 'Epopeja', 'Powieść graficzna'], c: 0 },
      ],
      fechas: [
        { t: 'Babilońska wersja „Eposu o Gilgameszu”', a: -1800 },
        { t: '„Iliada”', a: -750 },
        { t: '„Opowieść o Genjim”', a: 1008 },
        { t: '„Boska komedia”', a: 1320 },
        { t: '„Hamlet”', a: 1601 },
        { t: '„Don Kichot” (część pierwsza)', a: 1605 },
        { t: '„Duma i uprzedzenie”', a: 1813 },
        { t: '„Wojna i pokój”', a: 1869 },
        { t: '„Sto lat samotności”', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Rodzaje tekstów i rejestr',
      teoria: [
        'Ze względu na cel teksty mogą być narracyjne (opowiadają o zdarzeniach), opisowe (mówią, jak coś wygląda), informacyjne (informują lub wyjaśniają, jak podręcznik), argumentacyjne (bronią jakiegoś stanowiska) i instruktażowe (podają kolejne kroki, jak przepis).',
        'Dobry tekst jest spójny logicznie, bo wszystkie jego części dotyczą jednego tematu i mają sens, oraz spójny językowo, bo zdania łączą się dzięki wyrażeniom takim jak „ponadto”, „jednak”, „dlatego” i zaimkom, które pozwalają uniknąć powtórzeń.',
        'Rejestr to stopień oficjalności: inaczej piszemy do przyjaciela, a inaczej list motywacyjny. Dopasowanie się do odbiorcy, celu i sytuacji jest równie ważne jak ortografia.',
      ],
      ejemplo: {
        enunciado: 'Tekst brzmi: „Najpierw rozgrzej piekarnik, potem wymieszaj mąkę z jajkami”. Jaki to typ tekstu?',
        pasos: [
          { texto: 'Podaje uporządkowane kroki, by coś zrobić.' },
          { texto: 'To tekst instruktażowy; „najpierw” i „potem” to wyrażenia porządkujące, które zapewniają mu spójność.' },
        ],
      },
      preguntas: [
        { p: 'Instrukcja obsługi to tekst…', o: ['Instruktażowy', 'Narracyjny', 'Liryczny', 'Argumentacyjny'], c: 0 },
        { p: 'Co robi tekst argumentacyjny?', o: ['Broni stanowiska za pomocą racji', 'Opowiada bajkę', 'Opisuje krajobraz', 'Podaje kroki przepisu'], c: 0 },
        { p: 'Hasło w encyklopedii wyjaśniające fotosyntezę to tekst…', o: ['Informacyjny', 'Narracyjny', 'Instruktażowy', 'Dramatyczny'], c: 0 },
        { p: 'Czym jest spójność językowa tekstu?', o: ['Tym, że zdania są dobrze ze sobą połączone', 'Tym, że jest bardzo długi', 'Tym, że ma tytuł', 'Tym, że używa trudnych słów'], c: 0 },
        { p: 'Czym jest spójność logiczna?', o: ['Tym, że całość sensownie dotyczy jednego tematu', 'Tym, że się rymuje', 'Tym, że nie ma wyrażeń łączących', 'Tym, że ma tylko krótkie zdania'], c: 0 },
        { p: 'Które z tych wyrażeń wprowadza przeciwstawienie?', o: ['Jednak', 'Ponadto', 'Najpierw', 'Na przykład'], c: 0 },
        { p: 'Czym jest rejestr?', o: ['Stopniem oficjalności języka', 'Listą słów', 'Wielkością liter', 'Językiem tekstu'], c: 0 },
        { p: 'Jaki rejestr pasuje do listu motywacyjnego?', o: ['Oficjalny', 'Potoczny, z żartami', 'Ze skrótami z czatu', 'Jakikolwiek, bez znaczenia'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Argumentowanie i błędy logiczne',
      teoria: [
        'Argumentować to bronić jakiejś myśli, czyli tezy, za pomocą racji, inaczej argumentów: danych, przykładów, opinii ekspertów lub związków przyczynowo-skutkowych. Dobry tekst argumentacyjny przedstawia tezę, uzasadnia ją, odpowiada na zarzuty i kończy się wnioskiem.',
        'Błąd logiczny to rozumowanie, które wydaje się poprawne, ale nim nie jest. Argument ad personam (ad hominem) atakuje osobę zamiast jej argumentu; chochoł (argument ze słomianej kukły) zniekształca stanowisko drugiej strony, by łatwo je obalić; fałszywa alternatywa przedstawia tylko dwie możliwości, gdy jest ich więcej.',
        'Inne częste błędy: odwołanie do większości („wszyscy tak robią”), do autorytetu, który nie jest ekspertem w danej dziedzinie, albo równia pochyła, która bez dowodów zakłada łańcuch katastrofalnych skutków. Umiejętność ich rozpoznawania pomaga w dyskusji i chroni przed manipulacją.',
      ],
      ejemplo: {
        enunciado: '„Nie słuchaj jego pomysłu na komunikację miejską: on nawet nie umie się ubrać”. Jaki to błąd?',
        pasos: [
          { texto: 'Nie odnosi się do pomysłu, tylko do cechy osoby, która go przedstawia.' },
          { texto: 'To argument ad personam (ad hominem): sposób ubierania się nic nie mówi o tym, czy pomysł jest dobry.' },
        ],
      },
      preguntas: [
        { p: 'Czym jest teza tekstu argumentacyjnego?', o: ['Myślą, której się broni', 'Tytułem', 'Zawsze pierwszym zdaniem', 'Daną liczbową'], c: 0 },
        { p: 'Czym jest błąd logiczny?', o: ['Rozumowaniem, które wydaje się poprawne, ale nim nie jest', 'Fałszywą daną', 'Środkiem stylistycznym', 'Pytaniem retorycznym'], c: 0 },
        { p: 'Krytykowanie osoby zamiast jej argumentu to…', o: ['Argument ad personam', 'Chochoł', 'Fałszywa alternatywa', 'Równia pochyła'], c: 0 },
        { p: '„Albo jesteś ze mną, albo przeciwko mnie” to…', o: ['Fałszywa alternatywa', 'Argument ad personam', 'Odwołanie do autorytetu', 'Poprawny argument'], c: 0 },
        { p: 'Zniekształcanie stanowiska drugiej strony, by łatwo je obalić, to…', o: ['Chochoł', 'Równia pochyła', 'Ironia', 'Anafora'], c: 0 },
        { p: '„Jeśli na to pozwolimy, wkrótce zapanuje chaos” powiedziane bez dowodów to…', o: ['Równia pochyła', 'Argument ad personam', 'Chochoł', 'Porównanie'], c: 0 },
        { p: '„To musi być prawda, bo wierzy w to wielu ludzi” odwołuje się do…', o: ['Większości', 'Logiki', 'Danych', 'Własnego doświadczenia'], c: 0 },
        { p: 'Co robi dobry dyskutant z zarzutami?', o: ['Odpowiada na nie', 'Ignoruje je', 'Atakuje tego, kto je zgłasza', 'Zmienia temat'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'Wiadomość i dziennikarstwo',
      teoria: [
        'Wiadomość informuje o aktualnym i ważnym wydarzeniu. Odpowiada na sześć podstawowych pytań: co, kto, kiedy, gdzie, jak i dlaczego. Ma tytuł, lead (pierwszy akapit z najważniejszymi informacjami) i rozwinięcie ze szczegółami.',
        'Wiadomość ma budowę odwróconej piramidy: najważniejsze informacje są na początku, szczegóły później, żeby czytelnik poznał sedno, nawet jeśli przestanie czytać. Trzeba odróżniać informację (sprawdzalne fakty) od opinii (artykuły redakcyjne, felietony).',
        'Dobre dziennikarstwo porównuje źródła i sprawdza dane. Gdy wiadomość budzi wątpliwości, warto sprawdzić, kto ją opublikował, z kiedy jest, czy potwierdzają ją inne media i czy tytuł zgadza się z treścią: sensacyjne tytuły mają przyciągać kliknięcia, a nie informować.',
      ],
      ejemplo: {
        enunciado: 'Dostajesz alarmującą wiadomość bez źródła z apelem „Udostępnij natychmiast!”. Co robisz?',
        pasos: [
          { texto: 'Bądź nieufny wobec pośpiechu i braku źródła: to typowe sygnały dezinformacji.' },
          { texto: 'Zanim ją udostępnisz, poszukaj jej w wiarygodnych mediach lub w serwisach weryfikujących fakty.' },
        ],
      },
      preguntas: [
        { p: 'Na jakie pytania odpowiada wiadomość?', o: ['Co, kto, kiedy, gdzie, jak i dlaczego', 'Tylko co i kiedy', 'Tylko o zdanie autora', 'Na żadne konkretne'], c: 0 },
        { p: 'Czym jest odwrócona piramida?', o: ['Umieszczeniem najważniejszych informacji na początku', 'Umieszczeniem wniosku na początku, a tytułu na końcu', 'Pisaniem wierszem', 'Układaniem w kolejności alfabetycznej'], c: 0 },
        { p: 'Czym jest lead?', o: ['Pierwszym akapitem z najważniejszymi informacjami', 'Zdjęciem na pierwszej stronie', 'Nazwą gazety', 'Ostatnim wierszem'], c: 0 },
        { p: 'Podpisany felieton przedstawiający poglądy autora to…', o: ['Tekst opiniotwórczy', 'Wiadomość', 'Reklama', 'Wywiad'], c: 0 },
        { p: 'Co dobry dziennikarz robi z danymi?', o: ['Sprawdza je i porównuje źródła', 'Wymyśla je, gdy ich brakuje', 'Kopiuje pierwsze, jakie znajdzie', 'Wyolbrzymia je'], c: 0 },
        { p: 'Co może być sygnałem dezinformacji?', o: ['Pośpiech w udostępnianiu i brak źródła', 'Kilka zgodnych źródeł', 'Jasna data i autor', 'Spokojny ton'], c: 0 },
        { p: 'Do czego dążą sensacyjne tytuły?', o: ['Do kliknięć bardziej niż do informowania', 'Do precyzyjnego informowania', 'Do dobrego streszczenia tekstu', 'Do podania źródeł'], c: 0 },
        { p: 'Dlaczego odwrócona piramida pomaga czytelnikowi?', o: ['Poznaje sedno, nawet jeśli przestanie czytać', 'Zmusza go do czytania do końca', 'Ukrywa przed nim temat', 'Zostawia najważniejsze na koniec'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'Elementy, z których buduje się każdą wypowiedź: części mowy, budowa zdania i to, jak znaczenie zmienia się w zależności od kontekstu.',
      errores: [
        'Mylenie przymiotnika (mówi, jaki coś jest) z przysłówkiem (określa czasownik lub przymiotnik).',
        'Szukanie podmiotu zawsze na początku zdania: może stać po orzeczeniu albo być pominięty.',
        'Odczytywanie tylko dosłownego sensu: kontekst i ton mogą zmienić to, co ktoś chce powiedzieć.',
      ],
      consejo: 'Żeby znaleźć podmiot, zmień liczbę orzeczenia: wyraz, który zmienia się razem z nim, jest podmiotem.',
    },
    literatura: {
      intro: 'Rodzaje literackie, środki, którymi pisze się literaturę, i kilka dzieł, które warto znać, od Gilgamesza po XX wiek.',
      errores: [
        'Myślenie, że narrator to autor: to głos, który autor wymyśla.',
        'Mylenie metafory z porównaniem: porównanie zawiera słowo łączące, np. „jak”.',
        'Przekonanie, że środki stylistyczne występują tylko w wierszach: są też w reklamach i przemówieniach.',
      ],
      consejo: 'Podczas czytania zaznacz jeden środek stylistyczny na stronę i zastanów się, jaki efekt ma wywołać.',
    },
    comunicacion: {
      intro: 'Jak pisać z jasnym celem, bronić swojej myśli bez nieuczciwych chwytów i krytycznie czytać wiadomości.',
      errores: [
        'Pisanie tak samo w każdej sytuacji: rejestr trzeba dopasować do odbiorcy.',
        'Atakowanie osoby zamiast odpowiedzi na jej argument.',
        'Udostępnianie wiadomości po samym tytule, bez przeczytania i sprawdzenia źródła.',
      ],
      consejo: 'Zanim coś udostępnisz, zapytaj siebie: kto to mówi, kiedy i czy potwierdza to inne źródło?',
    },
  },
}
