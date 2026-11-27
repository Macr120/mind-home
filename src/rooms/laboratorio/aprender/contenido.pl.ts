import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Materia',
    movimiento: 'Ruch i energia',
    vida: 'Życie',
    quimica: 'Reakcje chemiczne',
    ondas: 'Ciepło, fale i światło',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Stany skupienia i gęstość',
      teoria: [
        'Wszystko, co zajmuje miejsce i ma masę, jest materią. Najczęstsze stany skupienia to stały (stały kształt i objętość), ciekły (stała objętość, przyjmuje kształt naczynia) i gazowy (ani stały kształt, ani objętość). Plazma to czwarty stan — stan gwiazd.',
        'Przemiany zależą od temperatury i ciśnienia: topnienie (ze stałego w ciekły), parowanie (z ciekłego w gaz), skraplanie (z gazu w ciecz), krzepnięcie i sublimacja (ze stałego od razu w gaz).',
        'Gęstość mówi, ile masy mieści się w objętości: $ρ = m / V$. Woda ma 1 g/cm³; co ma mniejszą gęstość, pływa.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Klocek o masie 54 g zajmuje 20 cm³. Jaka jest jego gęstość?',
        pasos: [{ texto: 'Podziel masę przez objętość: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: to aluminium i tonie w wodzie.' }],
      },
      preguntas: [
        { p: 'Jak nazywa się przejście ze stanu stałego w gaz z pominięciem cieczy?', o: ['Sublimacja', 'Topnienie', 'Skraplanie', 'Parowanie'], c: 0, x: 'Suchy lód (stały CO₂) sublimuje w temperaturze pokojowej.' },
        { p: 'Który stan ma stałą objętość, ale przyjmuje kształt naczynia?', o: ['Ciekły', 'Stały', 'Gazowy', 'Plazma'], c: 0 },
        { p: 'Przedmiot o gęstości 0.8 g/cm³ włożony do wody…', o: ['Pływa', 'Tonie', 'Zostaje w połowie', 'Rozpuszcza się'], c: 0, x: 'Pływa, bo ma mniejszą gęstość niż woda (1 g/cm³).' },
        { p: 'Jak nazywa się przejście z gazu w ciecz?', o: ['Skraplanie', 'Sublimacja', 'Topnienie', 'Krzepnięcie'], c: 0, x: 'Tak powstają krople na zimnej szklance.' },
        { p: 'W jakiej temperaturze wrze woda na poziomie morza?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 to stopnie Fahrenheita, nie Celsjusza.' },
      ],
    },
    'lab-atomo': {
      titulo: 'Atom',
      teoria: [
        'Atom ma maleńkie jądro z protonami (ładunek dodatni) i neutronami (bez ładunku), a wokół chmurę dużo lżejszych elektronów (ładunek ujemny).',
        'Liczba protonów to liczba atomowa (Z) i decyduje o pierwiastku: każdy atom z 6 protonami to węgiel. Jeśli zmienia się liczba neutronów, to izotop tego samego pierwiastka; jeśli zyskuje lub traci elektrony — jon.',
        'Liczba masowa (A) to protony plus neutrony: $neutrony = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Węgiel-14 ma Z = 6. Ile ma neutronów?',
        pasos: [{ texto: 'Liczba masowa wynosi 14.' }, { texto: '$N = 14 − 6 = 8$ neutronów.' }],
      },
      preguntas: [
        { p: 'Która cząstka decyduje, jakim pierwiastkiem jest atom?', o: ['Proton', 'Neutron', 'Elektron', 'Foton'], c: 0, x: 'Ich liczba to liczba atomowa Z.' },
        { p: 'Jaki ładunek ma elektron?', o: ['Ujemny', 'Dodatni', 'Żaden', 'Zależy od pierwiastka'], c: 0 },
        { p: 'Dwa atomy z tą samą liczbą protonów, a inną liczbą neutronów to…', o: ['Izotopy', 'Jony', 'Cząsteczki', 'Różne pierwiastki'], c: 0 },
        { p: 'Atom o A = 23 i Z = 11 ma… neutronów', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. To sód.' },
        { p: 'Atom, który stracił elektron, staje się…', o: ['Naładowany dodatnio (kation)', 'Naładowany ujemnie (anion)', 'Obojętny', 'Innym pierwiastkiem'], c: 0 },
        { p: 'Gdzie skupia się prawie cała masa atomu?', o: ['W jądrze', 'W elektronach', 'W pustej przestrzeni', 'Rozkłada się równo'], c: 0 },
        { p: 'Jaki ładunek ma neutron?', o: ['Żaden', 'Dodatni', 'Ujemny', 'Podwójnie dodatni'], c: 0 },
        { p: 'Węgiel ma Z = 6. Ile elektronów ma obojętny atom?', o: ['6', '12', '3', '0'], c: 0, x: 'Obojętny atom ma tyle elektronów, ile protonów.' },
      ],
    },
    'lab-tabla': {
      titulo: 'Układ okresowy i wiązania',
      teoria: [
        'Układ okresowy porządkuje pierwiastki według liczby atomowej. Wiersze to okresy, a kolumny — grupy: pierwiastki z tej samej grupy zachowują się podobnie, bo mają tyle samo elektronów na zewnętrznej powłoce.',
        'Po lewej są metale (błyszczą, przewodzą), po prawej niemetale, a w ostatniej kolumnie gazy szlachetne, które prawie nie reagują.',
        'Atomy łączą się, by uzupełnić zewnętrzną powłokę: w wiązaniu jonowym jeden oddaje elektrony drugiemu (sól: NaCl); w kowalencyjnym je współdzielą (woda: H₂O); w metalicznym tworzą „morze” elektronów.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: 'Jakie wiązanie jest w cząsteczce wody, H₂O?',
        pasos: [{ texto: 'Wodór i tlen to niemetale: żaden nie oddaje, współdzielą.' }, { texto: 'To wiązanie kowalencyjne.' }],
      },
      preguntas: [
        { p: 'Co mają wspólnego pierwiastki z tej samej grupy?', o: ['Elektrony zewnętrznej powłoki', 'Tę samą masę', 'Tę samą liczbę neutronów', 'Ten sam rok odkrycia'], c: 0 },
        { p: 'Który jest gazem szlachetnym?', o: ['Neon', 'Tlen', 'Azot', 'Chlor'], c: 0 },
        { p: 'Jaki symbol ma żelazo?', o: ['Fe', 'Ż', 'Ir', 'Zn'], c: 0, x: 'Pochodzi od łacińskiego ferrum.' },
        { p: 'W soli kuchennej (NaCl) wiązanie jest…', o: ['Jonowe', 'Kowalencyjne', 'Metaliczne', 'Wodorowe'], c: 0, x: 'Sód oddaje jeden elektron chlorowi.' },
        { p: 'Gdzie w układzie okresowym są metale?', o: ['Głównie po lewej i w środku', 'Tylko w ostatniej kolumnie', 'Tylko w prawym górnym rogu', 'Rozrzucone bez porządku'], c: 0 },
        { p: 'Jakim pierwiastkiem jest O w układzie okresowym?', o: ['Tlen', 'Złoto', 'Osm', 'Ozon'], c: 0 },
        { p: 'Jak związane są atomy w wodzie ($H₂O$)?', o: ['Współdzielą elektrony (wiązanie kowalencyjne)', 'Całkowicie oddają sobie elektrony', 'Nie są związane', 'Wiązaniem metalicznym'], c: 0 },
        { p: 'Kto ułożył pierwszy nowoczesny układ okresowy?', o: ['Mendelejew', 'Einstein', 'Maria Skłodowska-Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Prędkość i przyspieszenie',
      teoria: [
        'Prędkość średnia to przebyta droga podzielona przez czas: $v = d / t$. W układzie SI mierzy się ją w metrach na sekundę (m/s); 1 m/s to 3.6 km/h.',
        'Przyspieszenie to zmiana prędkości w każdej sekundzie: $a = Δv / t$, w m/s². Hamowanie też jest przyspieszaniem, tylko ze znakiem minus.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Biegacz pokonuje 100 m w 12.5 s. Jaka jest jego prędkość średnia?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, czyli $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: 'Ile km/h to 10 m/s?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'Mnoży się przez 3.6.' },
        { p: 'Auto rozpędza się od 0 do 20 m/s w 4 s. Jego przyspieszenie?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: 'W jakiej jednostce mierzy się przyspieszenie?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'Jeśli prędkość się nie zmienia, przyspieszenie jest…', o: ['Zerowe', 'Równe prędkości', 'Ujemne', 'Nieskończone'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Siły i zasady dynamiki Newtona',
      teoria: [
        'Pierwsza zasada (bezwładność): ciało pozostaje w spoczynku lub porusza się prosto ze stałą prędkością, jeśli nic go nie popycha.',
        'Druga zasada: siła wypadkowa to masa razy przyspieszenie, $F = m · a$, mierzona w niutonach (N). Przy tej samej sile cięższe przyspiesza mniej.',
        'Trzecia zasada: każdej akcji towarzyszy reakcja równa co do wartości i przeciwnie skierowana. Ciężar to siła, z jaką przyciąga cię Ziemia: $Q = m · g$, gdzie $g ≈ 9.8$ m/s².',
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'Jaka siła jest potrzebna, by nadać 50 kg przyspieszenie 2 m/s²?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Gdy skaczesz z łódki na pomost, łódka odpływa. Która to zasada?', o: ['Trzecia (akcja i reakcja)', 'Pierwsza (bezwładność)', 'Druga (F = m · a)', 'Prawo grawitacji'], c: 0 },
        { p: 'Gdy autobus hamuje i lecisz do przodu, to z powodu…', o: ['Bezwładności', 'Reakcji siedzenia', 'Grawitacji', 'Oporu powietrza'], c: 0 },
        { p: 'Ile waży w niutonach masa 10 kg na Ziemi?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'Q = 10 · 9.8 = 98 N.' },
        { p: 'Przy tej samej sile i podwojonej masie przyspieszenie…', o: ['Maleje o połowę', 'Rośnie dwukrotnie', 'Nie zmienia się', 'Rośnie czterokrotnie'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Energia i jej zachowanie',
      teoria: [
        'Energia to zdolność do wykonania pracy; mierzy się ją w dżulach (J). Kinetyczna to energia ruchu, $Ec = ½ · m · v²$; potencjalna grawitacji to energia wysokości, $Ep = m · g · h$.',
        'Energia nie powstaje ani nie znika: przemienia się. Spadająca piłka zamienia energię potencjalną na kinetyczną; przy zatrzymaniu część zamienia się w ciepło przez tarcie.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: 'Ile energii kinetycznej ma piłka o masie 2 kg przy 3 m/s?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'Gdy prędkość rośnie dwukrotnie, energia kinetyczna…', o: ['Rośnie czterokrotnie', 'Rośnie dwukrotnie', 'Nie zmienia się', 'Maleje o połowę'], c: 0, x: 'Zależy od kwadratu prędkości: 2² = 4.' },
        { p: 'W najwyższym punkcie odbicia piłka ma głównie energię…', o: ['Potencjalną', 'Kinetyczną', 'Chemiczną', 'Jądrową'], c: 0 },
        { p: 'W jakiej jednostce mierzy się energię?', o: ['Dżul (J)', 'Niuton (N)', 'Wat (W)', 'Paskal (Pa)'], c: 0, x: 'Wat to energia na sekundę: moc.' },
        { p: 'Panel słoneczny zamienia energię…', o: ['Świetlną na elektryczną', 'Elektryczną na świetlną', 'Chemiczną na cieplną', 'Kinetyczną na potencjalną'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'Komórka',
      teoria: [
        'Komórka to najmniejsza jednostka życia. Prokarionty (bakterie) nie mają jądra; eukarionty (zwierzęta, rośliny, grzyby) przechowują DNA w jądrze.',
        'Kluczowe części: błona kontroluje, co wchodzi i wychodzi; mitochondria wytwarzają energię w oddychaniu komórkowym; rybosomy budują białka. Komórki roślinne mają też ścianę komórkową i chloroplasty, w których zachodzi fotosynteza.',
      ],
      formula: '6CO₂ + 6H₂O + światło → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Które organellum odróżnia komórkę liścia od komórki mięśnia?',
        pasos: [{ texto: 'Liść prowadzi fotosyntezę, mięsień nie.' }, { texto: 'To chloroplasty (a także ściana komórkowa).' }],
      },
      preguntas: [
        { p: 'Które organellum wytwarza większość energii komórki?', o: ['Mitochondrium', 'Rybosom', 'Jądro', 'Wakuola'], c: 0 },
        { p: 'Które komórki NIE mają jądra?', o: ['Prokarionty (bakterie)', 'Komórki roślin', 'Komórki grzybów', 'Neurony'], c: 0 },
        { p: 'Gdzie zachodzi fotosynteza?', o: ['W chloroplastach', 'W mitochondriach', 'W jądrze', 'W błonie'], c: 0 },
        { p: 'Co wytwarzają rybosomy?', o: ['Białka', 'Cukry', 'DNA', 'Tłuszcze'], c: 0 },
        { p: 'Jaki gaz wydzielają rośliny podczas fotosyntezy?', o: ['Tlen', 'Dwutlenek węgla', 'Azot', 'Metan'], c: 0 },
        { p: 'Która struktura kontroluje, co wchodzi do komórki i z niej wychodzi?', o: ['Błona', 'Jądro', 'Rybosom', 'Mitochondrium'], c: 0 },
        { p: 'Co mają komórki roślinne, czego nie mają zwierzęce?', o: ['Ścianę komórkową i chloroplasty', 'Jądro', 'Błonę', 'Mitochondria'], c: 0 },
        { p: 'Gdzie komórka eukariotyczna przechowuje DNA?', o: ['W jądrze', 'W ścianie komórkowej', 'W rybosomach', 'Poza komórką'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, geny i dziedziczenie',
      teoria: [
        'DNA to podwójna helisa, której „litery” to cztery zasady: adenina (A), tymina (T), cytozyna (C) i guanina (G). A zawsze łączy się z T, a C z G.',
        'Gen to fragment DNA z przepisem na białko. Każdy dziedziczy dwie kopie (allele) każdego genu, po jednej od rodzica; allel dominujący ujawnia się już przy jednej kopii, recesywny dopiero przy dwóch.',
        'Mutacje zmieniają DNA; dobór naturalny faworyzuje te, które pomagają przeżyć i się rozmnażać — tak ewoluują gatunki.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Która nić jest komplementarna do ATGC?',
        pasos: [{ texto: 'A z T, T z A, G z C, C z G.' }, { texto: 'Nić komplementarna to TACG.' }],
      },
      preguntas: [
        { p: 'Z jaką zasadą łączy się adenina (A)?', o: ['Tymina (T)', 'Guanina (G)', 'Cytozyna (C)', 'Adenina (A)'], c: 0 },
        { p: 'Czym jest gen?', o: ['Fragmentem DNA z przepisem na białko', 'Rodzajem komórki', 'Organellum', 'Chorobą dziedziczną'], c: 0 },
        { p: 'Jeśli oboje rodzice są Aa, jakie jest prawdopodobieństwo dziecka aa?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Z czterech kombinacji (AA, Aa, aA, aa) tylko jedna to aa.' },
        { p: 'Kto zaproponował ewolucję przez dobór naturalny?', o: ['Karol Darwin', 'Grzegorz Mendel', 'Izaak Newton', 'Maria Skłodowska-Curie'], c: 0, x: 'Mendel odkrył prawa dziedziczenia.' },
        { p: 'Jaki kształt ma cząsteczka DNA?', o: ['Podwójna helisa', 'Kula', 'Pojedynczy prosty łańcuch', 'Pierścień'], c: 0 },
        { p: 'Z ilu różnych zasad składa się «alfabet» DNA?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'Czym jest mutacja?', o: ['Zmianą w DNA', 'Rodzajem komórki', 'Białkiem', 'Narządem'], c: 0 },
        { p: 'Allel dominujący…', o: ['Ujawnia się już przy jednej kopii', 'Potrzebuje dwóch kopii, by się ujawnić', 'Nigdy się nie ujawnia', 'Pojawia się tylko u dziadków'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reakcje i równania chemiczne',
      teoria: [
        'W reakcji chemicznej jedne substancje (substraty) zmieniają się w inne (produkty) o innych właściwościach: wiązania pękają i powstają nowe. Oznaki to zmiana barwy, pęcherzyki gazu, ciepło, światło albo pojawiające się ciało stałe (osad).',
        'Prawo zachowania masy (Lavoisier) mówi, że atomy nie powstają ani nie znikają, tylko się przegrupowują. Dlatego równanie chemiczne się uzgadnia: po obu stronach tyle samo atomów każdego pierwiastka, jak w $2H₂ + O₂ → 2H₂O$.',
        'Częste typy: synteza ($A + B → AB$), rozkład ($AB → A + B$), spalanie (z tlenem, wydziela energię) i wymiana. Reakcje egzotermiczne oddają ciepło, endotermiczne je pochłaniają.',
      ],
      formula: 'masa substratów = masa produktów',
      ejemplo: {
        enunciado: 'Uzgodnij spalanie metanu: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Węgiel: po 1 z każdej strony, gotowe.' }, { texto: 'Wodór: 4 po lewej; postaw 2 przed wodą: $2H₂O$.' }, { texto: 'Tlen: teraz po prawej są 4; postaw 2 przed $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'Co mówi prawo zachowania masy?', o: ['Masa substratów równa się masie produktów', 'Masa rośnie przy ogrzewaniu', 'Atomy niszczą się podczas reakcji', 'Gazy nie mają masy'], c: 0 },
        { p: 'Która z tych przemian jest chemiczna?', o: ['Spalanie papieru', 'Topnienie lodu', 'Stłuczenie szklanki', 'Rozpuszczanie cukru w wodzie'], c: 0, x: 'Podczas spalania powstają nowe substancje: dwutlenek węgla, woda i popiół.' },
        { p: 'Ile atomów wodoru jest po każdej stronie w $2H₂ + O₂ → 2H₂O$?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Reakcja, która wydziela ciepło, jest…', o: ['Egzotermiczna', 'Endotermiczna', 'Obojętna', 'Odwracalna'], c: 0 },
        { p: '$AB → A + B$ to reakcja…', o: ['Rozkładu', 'Syntezy', 'Spalania', 'Zobojętniania'], c: 0 },
        { p: 'Czego potrzebuje każde spalanie?', o: ['Tlenu', 'Wody', 'Światła', 'Żelaza'], c: 0 },
        { p: 'Jaka oznaka pokazuje, że zaszła reakcja chemiczna?', o: ['Pojawia się gaz, którego wcześniej nie było', 'Woda zamarza', 'Przedmiot się przesuwa', 'Cukier się rozpuszcza'], c: 0 },
        { p: 'Kto sformułował prawo zachowania masy?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendelejew'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'Mol i masa molowa',
      teoria: [
        'Atomy są tak małe, że liczy się je paczkami: mol to $6.022 × 10²³$ cząstek (liczba Avogadra), tak jak tuzin to 12.',
        'Masa molowa (M) to masa jednego mola w g/mol; otrzymuje się ją, dodając masy atomowe z układu okresowego: H = 1, C = 12, O = 16, więc $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Żeby przejść z gramów na mole, dzieli się przez masę molową: $n = m / M$. Tak oblicza się, ile substratu potrzebuje chemiczny «przepis».',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'Ile moli jest w 88 g $CO₂$?',
        pasos: [{ texto: 'Masa molowa: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Ile cząstek jest w jednym molu?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Jaka jest masa molowa wody ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (wodór) + 16 (tlen) = 18.' },
        { p: 'Jaka jest masa molowa $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Jakim wzorem przelicza się gramy na mole?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Jaka jest przybliżona masa atomowa węgla?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Jeden mol dowolnej substancji zawiera…', o: ['Tyle samo cząstek', 'Tę samą masę', 'Zawsze tę samą objętość', 'Jeden gram'], c: 0 },
        { p: 'Ile waży mol gazowego tlenu ($O₂$)?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'Jak nazywa się liczba 6.022 × 10²³?', o: ['Liczba Avogadra', 'Stała Plancka', 'Złota liczba', 'Liczba atomowa'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Kwasy, zasady i pH',
      teoria: [
        'Kwasy (cytryna, ocet, sok żołądkowy) uwalniają w wodzie jony $H⁺$ i mają kwaśny smak; zasady (mydło, soda oczyszczona, wybielacz) je wiążą, są śliskie w dotyku i gorzkie.',
        'pH mierzy kwasowość od 0 do 14: poniżej 7 jest kwaśno, 7 to odczyn obojętny (czysta woda), powyżej 7 zasadowo. Skala jest logarytmiczna: każda jednostka mniej to 10 razy bardziej kwaśno.',
        'Kwas i zasada zobojętniają się, dając sól i wodę: $HCl + NaOH → NaCl + H₂O$. Wskaźniki, jak papierek lakmusowy czy wywar z czerwonej kapusty, zmieniają barwę zależnie od pH.',
      ],
      formula: 'razy bardziej kwaśny = 10^(różnica pH)',
      ejemplo: {
        enunciado: 'Ile razy bardziej kwaśny jest roztwór o pH 3 niż roztwór o pH 6?',
        pasos: [{ texto: 'Różnica: $6 − 3 = 3$ jednostki.' }, { texto: '$10³ = 1000$ razy bardziej kwaśny.' }],
      },
      preguntas: [
        { p: 'Jakie pH ma substancja obojętna?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Substancja o pH 2 jest…', o: ['Bardzo kwaśna', 'Obojętna', 'Bardzo zasadowa', 'Lekko zasadowa'], c: 0 },
        { p: 'Która z nich jest zasadą?', o: ['Soda oczyszczona', 'Sok z cytryny', 'Ocet', 'Cola'], c: 0 },
        { p: 'Ile razy bardziej kwaśne jest pH 4 od pH 5?', o: ['10', '1', '2', '100'], c: 0, x: 'Każda jednostka pH to czynnik 10.' },
        { p: 'Kwas i zasada dają razem…', o: ['Sól i wodę', 'Tylko gaz', 'Metal', 'Cukier'], c: 0 },
        { p: 'Jakie jony uwalniają kwasy w wodzie?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'Do czego służy papierek lakmusowy?', o: ['Do sprawdzenia, czy coś jest kwaśne czy zasadowe', 'Do mierzenia temperatury', 'Do filtrowania wody', 'Do ważenia substancji'], c: 0 },
        { p: 'Jakie mniej więcej pH ma sok żołądkowy?', o: ['1 do 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Temperatura i ciepło',
      teoria: [
        'Temperatura mierzy, jak mocno drgają cząstki ciała; ciepło to energia, która przepływa od ciała gorącego do zimnego, aż oba się wyrównają (równowaga termiczna). Mierzy się je w dżulach (J) lub kaloriach.',
        'Ciepło przenosi się na trzy sposoby: przewodzenie (przez dotyk, jak łyżka w zupie), konwekcja (prądy w cieczach i gazach, jak wrząca woda) i promieniowanie (bez dotyku, jak ciepło Słońca).',
        'Aby coś ogrzać, potrzeba $Q = m · c · ΔT$, gdzie c to ciepło właściwe. Woda ma je bardzo duże (4,18 J/g·°C): wolno się nagrzewa i wolno stygnie, dlatego łagodzi klimat wybrzeży.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'Ile energii potrzeba, by ogrzać 200 g wody od 20 °C do 70 °C?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'Co mierzy temperatura?', o: ['Jak mocno drgają cząstki', 'Całkowitą energię ciała', 'Ciężar ciała', 'Objętość gazu'], c: 0 },
        { p: 'W którą stronę przepływa ciepło?', o: ['Od ciała gorącego do zimnego', 'Od zimnego do gorącego', 'Zawsze do góry', 'Nie przepływa'], c: 0 },
        { p: 'Jak ciepło Słońca dociera do Ziemi?', o: ['Przez promieniowanie', 'Przez przewodzenie', 'Przez konwekcję', 'Przez powietrze'], c: 0, x: 'Między Słońcem a Ziemią jest próżnia: przejść przez nią może tylko promieniowanie.' },
        { p: 'Metalowa łyżka nagrzewa się w zupie przez…', o: ['Przewodzenie', 'Promieniowanie', 'Konwekcję', 'Parowanie'], c: 0 },
        { p: 'Prądy we wrzącej wodzie to przykład…', o: ['Konwekcji', 'Przewodzenia', 'Promieniowania', 'Topnienia'], c: 0 },
        { p: 'W jakiej jednostce układu SI mierzy się energię?', o: ['W dżulach', 'W stopniach Celsjusza', 'W watach', 'W niutonach'], c: 0 },
        { p: 'Dlaczego woda wolno się nagrzewa?', o: ['Bo ma bardzo duże ciepło właściwe', 'Bo jest przezroczysta', 'Bo mało waży', 'Bo nie przewodzi ciepła'], c: 0 },
        { p: 'Dwa stykające się ciała osiągają tę samą temperaturę. Jak to się nazywa?', o: ['Równowaga termiczna', 'Temperatura wrzenia', 'Ciepło utajone', 'Promieniowanie'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Fale i dźwięk',
      teoria: [
        'Fala przenosi energię z miejsca na miejsce, nie przenosząc materii. Jej długość (λ) to odległość między dwoma grzbietami; częstotliwość (f) to liczba grzbietów na sekundę, w hercach (Hz); a prędkość spełnia $v = f · λ$.',
        'Dźwięk to fala mechaniczna: potrzebuje ośrodka (powietrza, wody, ciała stałego) i nie rozchodzi się w próżni. W powietrzu ma prędkość około 340 m/s, a w wodzie i ciałach stałych większą.',
        'Częstotliwość decyduje o wysokości: niski dźwięk przy małej, wysoki przy dużej. Ludzkie ucho słyszy mniej więcej od 20 do 20 000 Hz; poniżej są infradźwięki, a powyżej ultradźwięki, których używają nietoperze i USG.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Jaka jest długość fali dźwięku o częstotliwości 680 Hz w powietrzu?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'Co przenosi fala?', o: ['Energię, bez przenoszenia materii', 'Materię z miejsca na miejsce', 'Tylko światło', 'Tylko dźwięk'], c: 0 },
        { p: 'W jakiej jednostce mierzy się częstotliwość?', o: ['W hercach (Hz)', 'W metrach', 'W decybelach', 'W dżulach'], c: 0 },
        { p: 'Dlaczego w kosmosie nie słychać dźwięku?', o: ['Bo w próżni nie ma ośrodka, który by drgał', 'Bo jest bardzo zimno', 'Bo światło go blokuje', 'Bo jest za szybki'], c: 0 },
        { p: 'Z jaką mniej więcej prędkością dźwięk rozchodzi się w powietrzu?', o: ['340 m/s', '3 m/s', '300 000 km/s', '34 000 m/s'], c: 0 },
        { p: 'Wysoki dźwięk ma…', o: ['Dużą częstotliwość', 'Małą częstotliwość', 'Zerową amplitudę', 'Nieskończoną długość fali'], c: 0 },
        { p: 'Czego używają nietoperze do orientacji?', o: ['Ultradźwięków', 'Infradźwięków', 'Światła podczerwonego', 'Fal radiowych'], c: 0 },
        { p: 'Jaki jest mniej więcej zakres słyszenia człowieka?', o: ['Od 20 do 20 000 Hz', 'Od 1 do 10 Hz', 'Od 20 000 do 100 000 Hz', 'Tylko 440 Hz'], c: 0 },
        { p: 'Gdy częstotliwość rośnie, a prędkość się nie zmienia, długość fali…', o: ['Maleje', 'Rośnie', 'Się nie zmienia', 'Spada do zera'], c: 0, x: 'W $v = f · λ$ przy stałym v wielkości f i λ zmieniają się w przeciwne strony.' },
      ],
    },
    'lab-luz': {
      titulo: 'Światło',
      teoria: [
        'Światło to fala elektromagnetyczna: nie potrzebuje ośrodka i w próżni pędzi z prędkością około 300 000 km/s, najszybciej ze wszystkiego. Światło Słońca dociera do Ziemi w około 8 minut.',
        'Gdy pada na powierzchnię, odbija się (w lustrze kąt odbicia równa się kątowi padania); gdy przechodzi z jednego ośrodka do drugiego, załamuje się i zmienia kierunek, dlatego ołówek w wodzie wygląda na złamany. Soczewki działają dzięki załamaniu.',
        'Białe światło zawiera wszystkie barwy: pryzmat albo krople deszczu rozszczepiają je w tęczę. Przedmiot widzimy jako czerwony, bo odbija czerwień i pochłania pozostałe barwy. Poza światłem widzialnym są podczerwień i ultrafiolet.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego czarna koszulka nagrzewa się na słońcu bardziej niż biała?',
        pasos: [{ texto: 'Czarna pochłania prawie wszystkie barwy światła, a ta energia zamienia się w ciepło.' }, { texto: 'Biała odbija prawie całe światło, więc pochłania mniej energii.' }],
      },
      preguntas: [
        { p: 'Z jaką mniej więcej prędkością światło biegnie w próżni?', o: ['300 000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: 'Ile czasu światło Słońca potrzebuje, by dotrzeć do Ziemi?', o: ['Około 8 minut', 'Chwilę', 'Dzień', 'Rok'], c: 0 },
        { p: 'Dlaczego ołówek w szklance wody wygląda na złamany?', o: ['Przez załamanie światła', 'Przez odbicie', 'Przez echo', 'Bo woda go wygina'], c: 0 },
        { p: 'W płaskim lustrze kąt odbicia jest…', o: ['Równy kątowi padania', 'Dwa razy większy od kąta padania', 'Zawsze równy 90°', 'Zerowy'], c: 0 },
        { p: 'Co rozszczepia białe światło na barwy?', o: ['Pryzmat', 'Płaskie lustro', 'Kartka papieru', 'Magnes'], c: 0 },
        { p: 'Przedmiot wygląda na czerwony, bo…', o: ['Odbija czerwień i pochłania pozostałe barwy', 'Pochłania czerwień', 'Zawsze świeci na czerwono', 'Jest gorący'], c: 0 },
        { p: 'Które niewidzialne promieniowanie wywołuje oparzenia słoneczne?', o: ['Ultrafiolet', 'Podczerwień', 'Światło zielone', 'Dźwięk'], c: 0 },
        { p: 'Czy światło potrzebuje ośrodka, by się rozchodzić?', o: ['Nie, biegnie też w próżni', 'Tak, potrzebuje powietrza', 'Tak, potrzebuje wody', 'Biegnie tylko w ciałach stałych'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Wszystko, czego dotykasz, to materia. Tu widzisz, z czego się składa (atomy), jak uporządkowane są pierwiastki i jak zmienia stan skupienia: to podstawa całej chemii.',
      errores: [
        'Mylenie masy z objętością: łączy je gęstość, $ρ = m / V$.',
        'Myślenie, że o pierwiastku decydują neutrony: decyduje liczba protonów (Z).',
        'Przekonanie, że gazy szlachetne łatwo reagują: mają pełną powłokę zewnętrzną.',
      ],
      consejo: 'Miej podczas nauki układ okresowy przed oczami i odszukuj każdy pierwiastek, który się pojawia.',
    },
    movimiento: {
      intro: 'Prędkość, siła i energia wyjaśniają wszystko, od hamującego auta po spadającą piłkę. Wzorów jest niewiele, ale trzeba wiedzieć, którego użyć.',
      errores: [
        'Mieszanie jednostek (km/h z m/s, gramy z kilogramami): przed liczeniem przelicz wszystko na jednostki SI.',
        'Zapominanie, że w $Ec = ½ · m · v²$ prędkość jest do kwadratu: dwa razy szybciej to cztery razy więcej energii.',
        'Mylenie masy (kg) z ciężarem (N): ciężar to $m · g$.',
      ],
      consejo: 'Przed liczeniem wypisz dane z jednostkami i szukaną; potem wybierz wzór, który je łączy.',
    },
    vida: {
      intro: 'Od komórki do DNA: jak żywy organizm działa od środka i jak cechy przechodzą z rodziców na dzieci.',
      errores: [
        'Myślenie, że rośliny nie oddychają: też mają mitochondria.',
        'Przekonanie, że cecha dominująca jest najczęstsza w populacji.',
        'Mylenie genu, allelu i chromosomu: chromosom zawiera wiele genów, a każdy gen może mieć kilka alleli.',
      ],
      consejo: 'Rysuj na papierze kwadrat Punnetta dla każdej krzyżówki: gdy go widzisz, unikasz prawie wszystkich błędów.',
    },
    quimica: {
      intro: 'W reakcji atomy przegrupowują się w nowe substancje. Tu nauczysz się uzgadniać równania, liczyć atomy w molach i mierzyć kwasowość za pomocą pH.',
      errores: [
        'Uzgadnianie przez zmianę indeksów dolnych ($H₂O$ na $H₂O₂$): zmieniają się tylko liczby z przodu.',
        'Zapominanie, że pH jest logarytmiczne: z pH 3 do pH 5 to nie dwa razy, tylko 100 razy.',
        'Używanie masy atomowej jednego pierwiastka zamiast masy molowej całego związku.',
      ],
      consejo: 'Uzgadnianie zaczynaj od pierwiastka, który występuje w najmniejszej liczbie substancji, a tlen i wodór zostaw na koniec.',
    },
    ondas: {
      intro: 'Ciepło, dźwięk i światło to energia w ruchu. Zobaczysz tu, jak ciepło przechodzi z ciała do ciała, jak rozchodzą się fale i dlaczego widzimy barwy.',
      errores: [
        'Mylenie ciepła z temperaturą: ciepło to płynąca energia; temperatura mówi, jak mocno drgają cząstki.',
        'Myślenie, że dźwięk biegnie w próżni: potrzebuje ośrodka, a światło nie.',
        'Zapominanie, że w $v = f · λ$ przy stałej prędkości większa częstotliwość oznacza krótszą falę.',
      ],
      consejo: 'Poszukaj każdej idei w domu: łyżki w zupie, echa w korytarzu, tęczy w szklance wody na słońcu.',
    },
  },
}
