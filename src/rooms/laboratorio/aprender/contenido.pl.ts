import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Materia',
    movimiento: 'Ruch i energia',
    vida: 'Życie',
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
      ],
    },
  },
}
