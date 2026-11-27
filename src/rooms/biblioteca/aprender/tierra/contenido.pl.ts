import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'Wnętrze planety',
    atmosfera: 'Pogoda i klimat',
    mapas: 'Oceany, rzeźba terenu i mapy',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Warstwy Ziemi i skały',
      teoria: [
        'Ziemia ma warstwy jak cebula. Skorupa jest najcieńsza (od około 5 km pod oceanami do około 70 km pod górami); pod nią leży płaszcz z gorącej skały, która płynie bardzo powoli; a w środku jest jądro z żelaza i niklu: zewnętrzne ciekłe, a wewnętrzne stałe, o temperaturze ponad 5000 °C.',
        'Skały dzielimy według tego, jak powstają. Magmowe tworzą się z magmy, gdy stygnie (granit, bazalt); osadowe z warstw osadów, które się zagęszczają (piaskowiec, wapień), i to w nich zachowują się skamieniałości; metamorficzne powstają z innych skał przeobrażonych przez ciepło i ciśnienie (marmur, łupek).',
        'Cykl skalny łączy wszystkie trzy rodzaje: erozja zamienia każdą skałę w osad, ciepło topi ją w magmę, a ciśnienie ją przeobraża. Skały składają się z minerałów, czyli naturalnych ciał stałych o określonym składzie i budowie krystalicznej, takich jak kwarc czy skaleń.',
      ],
      ejemplo: {
        enunciado: 'Znajdujesz skałę zbudowaną z warstw, a w środku skamieniałą muszlę. Jaki to rodzaj skały?',
        pasos: [
          { texto: 'Warstwy wskazują, że powstała z nagromadzonych osadów.' },
          { texto: 'To skała osadowa: jedyny rodzaj, który zwykle zachowuje skamieniałości, bo ciepło niszczy je w pozostałych.' },
        ],
      },
      preguntas: [
        { p: 'Która warstwa Ziemi jest najcieńsza?', o: ['Skorupa', 'Płaszcz', 'Jądro zewnętrzne', 'Jądro wewnętrzne'], c: 0 },
        { p: 'Z czego głównie składa się jądro?', o: ['Z żelaza i niklu', 'Z granitu', 'Z wody', 'Z piasku i gliny'], c: 0 },
        { p: 'Jakie jest jądro zewnętrzne?', o: ['Ciekłe', 'Stałe', 'Gazowe', 'Puste'], c: 0 },
        { p: 'Skały, które powstają, gdy stygnie magma, to skały…', o: ['Magmowe', 'Osadowe', 'Metamorficzne', 'Kopalne'], c: 0 },
        { p: 'Jaki rodzaj skał zwykle zawiera skamieniałości?', o: ['Osadowe', 'Magmowe', 'Metamorficzne', 'Wulkaniczne'], c: 0 },
        { p: 'Marmur to skała…', o: ['Metamorficzna', 'Magmowa', 'Osadowa', 'Księżycowa'], c: 0, x: 'Powstaje, gdy wapień przeobraża się pod wpływem ciepła i ciśnienia.' },
        { p: 'Czym jest minerał?', o: ['Naturalnym ciałem stałym o określonym składzie i budowie krystalicznej', 'Każdym ładnym kamieniem', 'Skamieniałością', 'Rodzajem gleby'], c: 0 },
        { p: 'Co robi erozja w cyklu skalnym?', o: ['Zamienia skały w osady', 'Topi skały', 'Tworzy nowe minerały w jądrze', 'Zatrzymuje cykl'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Płyty, trzęsienia ziemi i wulkany',
      teoria: [
        'Skorupa jest pęknięta na wielkie płyty tektoniczne, które przesuwają się o kilka centymetrów rocznie, mniej więcej tyle, ile rosną twoje paznokcie, napędzane ciepłem płaszcza. Alfred Wegener zaproponował w 1912 roku, że kontynenty się przemieszczają; około 250 milionów lat temu były połączone w Pangeę.',
        'Tam, gdzie płyty się rozsuwają, powstaje nowa skorupa (grzbiety śródoceaniczne); tam, gdzie się zderzają, jedna wsuwa się pod drugą (subdukcja) albo wypiętrzają się łańcuchy górskie, takie jak Himalaje; tam, gdzie przesuwają się bokiem, tworzą się uskoki, jak uskok San Andreas. Niemal wszystkie trzęsienia ziemi i wulkany leżą na tych granicach, na przykład w Pacyficznym Pierścieniu Ognia.',
        'Trzęsienie ziemi uwalnia energię w postaci fal: szybsze fale P docierają pierwsze, a fale S później. Im dłuższe opóźnienie fal S względem P, tym dalej jest trzęsienie (około 8 km na każdą sekundę różnicy). W skali magnitudy każdy stopień oznacza około 32 razy więcej energii. Podczas trzęsienia: padnij, schowaj się i trzymaj się, z dala od okien.',
      ],
      formula: 'odległość ≈ 8 km · (sekundy między P a S)',
      ejemplo: {
        enunciado: 'Fale S docierają 12 s po falach P. W jakiej odległości jest trzęsienie ziemi?',
        pasos: [{ texto: 'Każda sekunda różnicy to około 8 km: $12 · 8 = 96$ km.' }, { texto: 'Trzęsienie jest około 96 km stąd.' }],
      },
      preguntas: [
        { p: 'Co porusza płytami tektonicznymi?', o: ['Ciepło płaszcza', 'Wiatr', 'Pływy', 'Księżyc'], c: 0 },
        { p: 'Kto zaproponował teorię wędrówki kontynentów?', o: ['Alfred Wegener', 'Karol Darwin', 'Isaac Newton', 'Galileusz'], c: 0 },
        { p: 'Jak nazywał się superkontynent sprzed około 250 milionów lat?', o: ['Pangea', 'Atlantyda', 'Gondwana Południowa', 'Eurazja'], c: 0 },
        { p: 'Co dzieje się w strefie subdukcji?', o: ['Jedna płyta wsuwa się pod drugą', 'Płyty się rozsuwają', 'Powstaje pustynia', 'Nie ma trzęsień ziemi'], c: 0 },
        { p: 'Jak powstały Himalaje?', o: ['Przez zderzenie dwóch płyt', 'Przez erozję rzeki', 'Przez uderzenie meteorytu', 'Przez wybuch wulkanu'], c: 0 },
        { p: 'Które fale sejsmiczne docierają pierwsze?', o: ['Fale P', 'Fale S', 'Fale powierzchniowe', 'Wszystkie naraz'], c: 0 },
        { p: 'Gdzie skupiają się trzęsienia ziemi i wulkany?', o: ['Na granicach płyt', 'W środku kontynentów', 'Na biegunach', 'Przypadkowo'], c: 0 },
        { p: 'Co robić podczas trzęsienia ziemi w domu?', o: ['Paść, schować się i trzymać się, z dala od okien', 'Skorzystać z windy', 'Biec do okien', 'Zbiegać po schodach'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Skamieniałości i czas geologiczny',
      teoria: [
        'Ziemia ma około 4540 milionów lat. Aby ogarnąć tak długi czas, dzieli się go na eony, ery i okresy. Życie pojawiło się ponad 3500 milionów lat temu, ale duże i zróżnicowane zwierzęta powstały dopiero około 540 milionów lat temu („eksplozja kambryjska”).',
        'Skamieniałość to szczątek lub ślad żywego organizmu zachowany w skale, prawie zawsze osadowej. Zgodnie z zasadą superpozycji w nienaruszonych warstwach te niżej są starsze. Dinozaury dominowały do 66 milionów lat temu, kiedy asteroida wywołała masowe wymieranie.',
        'Do datowania używa się pierwiastków promieniotwórczych, które rozpadają się w stałym tempie: okres półtrwania to czas, w którym rozpada się połowa. Węgiel 14, o okresie półtrwania 5730 lat, nadaje się do szczątków sprzed maksymalnie około 50 000 lat; do starych skał używa się innych pierwiastków, na przykład uranu.',
      ],
      formula: 'wiek = liczba okresów półtrwania · 5730 lat (węgiel 14)',
      ejemplo: {
        enunciado: 'W kawałku drewna zostało 25 % węgla 14. Ile ma lat?',
        pasos: [{ texto: '$100 → 50 → 25$: minęły 2 okresy półtrwania.' }, { texto: '$2 · 5730 = 11 460$ lat.' }],
      },
      preguntas: [
        { p: 'Ile mniej więcej lat ma Ziemia?', o: ['Około 4540 milionów lat', 'Około 6000 lat', 'Około 10 milionów lat', 'Około 100 miliardów lat'], c: 0 },
        { p: 'Czym jest skamieniałość?', o: ['Szczątkiem lub śladem organizmu zachowanym w skale', 'Lśniącym minerałem', 'Rodzajem wulkanu', 'Skałą magmową'], c: 0 },
        { p: 'Zgodnie z zasadą superpozycji w nienaruszonych warstwach…', o: ['Te niżej są starsze', 'Te wyżej są starsze', 'Wszystkie są w tym samym wieku', 'Nic nie da się ustalić'], c: 0 },
        { p: 'Kiedy wymarły dinozaury nieptasie?', o: ['Około 66 milionów lat temu', '10 000 lat temu', 'Miliard lat temu', '2000 lat temu'], c: 0 },
        { p: 'Czym jest okres półtrwania pierwiastka promieniotwórczego?', o: ['Czasem, w którym rozpada się połowa', 'Czasem rozpadu całości', 'Wiekiem pierwiastka', 'Jego masą'], c: 0 },
        { p: 'Do jakich szczątków nadaje się węgiel 14?', o: ['Do szczątków sprzed maksymalnie około 50 000 lat', 'Do skał sprzed milionów lat', 'Do meteorytów', 'Do każdej skały wulkanicznej'], c: 0 },
        { p: 'Czym była eksplozja kambryjska?', o: ['Szybkim pojawieniem się różnorodnych zwierząt około 540 milionów lat temu', 'Ogromną erupcją', 'Uderzeniem asteroidy', 'Powstaniem Księżyca'], c: 0 },
        { p: 'Jaka część zostaje po 3 okresach półtrwania?', o: ['Jedna ósma', 'Jedna trzecia', 'Połowa', 'Jedna szósta'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'Atmosfera',
      teoria: [
        'Atmosfera to warstwa gazów otaczająca Ziemię: 78 % azotu, 21 % tlenu i trochę argonu, dwutlenku węgla i pary wodnej. Daje nam powietrze do oddychania, zatrzymuje ciepło i chroni nas przed promieniowaniem Słońca.',
        'Dzieli się na warstwy. W troposferze, najniższej (około 12 km), kształtuje się pogoda, a temperatura spada o około 6,5 °C na każdy kilometr wysokości: dlatego w górach jest zimno. Wyżej leży stratosfera z warstwą ozonową, która pochłania promienie ultrafioletowe; dalej mezosfera i termosfera.',
        'Powietrze ma ciężar: ciśnienie atmosferyczne na poziomie morza wynosi około 1013 hektopaskali i maleje z wysokością. Wiatr to powietrze przemieszczające się z obszarów wysokiego ciśnienia do obszarów niskiego ciśnienia, napędzane różnicami temperatury.',
      ],
      formula: 'T(wysokość) ≈ T(grunt) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Na poziomie morza jest 20 °C. Jaka temperatura będzie na szczycie na wysokości 3 km?',
        pasos: [{ texto: 'Spada o $6,5 · 3 = 19,5$ °C.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Którego gazu jest najwięcej w powietrzu?', o: ['Azotu', 'Tlenu', 'Dwutlenku węgla', 'Wodoru'], c: 0 },
        { p: 'Jaki procent powietrza stanowi tlen?', o: ['Około 21 %', 'Około 78 %', 'Około 50 %', 'Mniej niż 1 %'], c: 0 },
        { p: 'W której warstwie kształtuje się pogoda?', o: ['W troposferze', 'W stratosferze', 'W mezosferze', 'W termosferze'], c: 0 },
        { p: 'Gdzie znajduje się warstwa ozonowa?', o: ['W stratosferze', 'W troposferze', 'W jądrze Ziemi', 'W oceanach'], c: 0 },
        { p: 'Co zatrzymuje warstwa ozonowa?', o: ['Promienie ultrafioletowe', 'Deszcz', 'Wiatr', 'Dźwięk'], c: 0 },
        { p: 'O ile spada temperatura na każdy kilometr w troposferze?', o: ['O około 6,5 °C', 'O około 50 °C', 'Wcale nie spada', 'Rośnie o 10 °C'], c: 0 },
        { p: 'W którą stronę wieje wiatr?', o: ['Od wysokiego ciśnienia do niskiego', 'Od niskiego ciśnienia do wysokiego', 'Zawsze na północ', 'Tylko w górę'], c: 0 },
        { p: 'Co dzieje się z ciśnieniem powietrza, gdy wchodzisz na górę?', o: ['Maleje', 'Rośnie', 'Nie zmienia się', 'Podwaja się'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'Pogoda: chmury i deszcz',
      teoria: [
        'Pogoda to stan atmosfery w danym miejscu i czasie: temperatura, wilgotność, wiatr, zachmurzenie i opady. Klimat to natomiast średnia pogoda z co najmniej 30 lat.',
        'Wszystko napędza obieg wody: Słońce odparowuje wodę z mórz i rzek; unosząca się para stygnie i skrapla się w kropelki, które tworzą chmury; gdy krople urosną, spadają jako deszcz, śnieg lub grad (opady), a woda wraca do rzek, gleby i mórz.',
        'Chmury nazywa się według kształtu: cumulusy przypominają watę i zapowiadają ładną pogodę; stratusy to szare warstwy zakrywające niebo; cirrusy są cienkie, wysokie i lodowe; a cumulonimbusy to ogromne wieże, które przynoszą burze. Front to zetknięcie dwóch różnych mas powietrza i zwykle przynosi zmianę pogody.',
      ],
      ejemplo: {
        enunciado: 'Po południu widzisz, jak rośnie ogromna chmura w kształcie wieży, ciemna od spodu. Czego się spodziewasz?',
        pasos: [{ texto: 'To cumulonimbus, chmura burzowa.' }, { texto: 'Wkrótce może być ulewa, pioruny, a nawet grad: lepiej się schronić.' }],
      },
      preguntas: [
        { p: 'Czym różni się pogoda od klimatu?', o: ['Klimat to średnia pogoda z wielu lat', 'To to samo', 'Pogoda trwa 30 lat', 'Klimat mierzy tylko deszcz'], c: 0 },
        { p: 'Jak powstają chmury?', o: ['Para wodna stygnie i się skrapla', 'Wiatr unosi pył', 'Dym unosi się do nieba', 'Ocean podskakuje'], c: 0 },
        { p: 'Co napędza obieg wody?', o: ['Słońce', 'Księżyc', 'Wulkany', 'Jądro Ziemi'], c: 0 },
        { p: 'Która chmura przynosi burze?', o: ['Cumulonimbus', 'Cirrus', 'Cumulus ładnej pogody', 'Żadna'], c: 0 },
        { p: 'Cienkie, wysokie chmury z lodu to…', o: ['Cirrusy', 'Stratusy', 'Cumulonimbusy', 'Mgły'], c: 0 },
        { p: 'Czym jest front atmosferyczny?', o: ['Zetknięciem dwóch różnych mas powietrza', 'Górą', 'Rodzajem chmury', 'Czołem burzy piaskowej'], c: 0 },
        { p: 'Czym są opady?', o: ['Wodą, która spada: deszczem, śniegiem lub gradem', 'Parą, która się unosi', 'Mgłą', 'Silnym wiatrem'], c: 0 },
        { p: 'Z ilu co najmniej lat wyznacza się klimat?', o: ['Około 30', 'Z jednego', 'Z pięciu', 'Z tysiąca'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Klimat i zmiana klimatu',
      teoria: [
        'Klimat zależy przede wszystkim od szerokości geograficznej: przy równiku promienie Słońca padają bardziej prostopadle i przez cały rok jest gorąco; ku biegunom padają ukośnie i jest zimno. Znaczenie mają też wysokość, bliskość morza i prądy oceaniczne. Tak powstają klimaty tropikalne, pustynne, umiarkowane i polarne.',
        'Efekt cieplarniany jest naturalny i potrzebny: gazy takie jak dwutlenek węgla i metan zatrzymują część ciepła, które wypromieniowuje Ziemia. Bez niego średnia temperatura wynosiłaby około −18 °C zamiast około 15 °C.',
        'Spalając węgiel, ropę i gaz oraz wycinając lasy, mocno zwiększyliśmy ilość dwutlenku węgla w powietrzu, a planeta ogrzała się o ponad 1 °C od czasów przedprzemysłowych. Skutki: topnienie lodowców, wzrost poziomu morza i częstsze zjawiska ekstremalne. Przeciwdziała się temu, ograniczając emisje, korzystając z czystej energii i oszczędzając ją.',
      ],
      ejemplo: {
        enunciado: 'Dwa miasta leżą na tej samej szerokości geograficznej, jedno na wybrzeżu, drugie w głębi lądu. Które będzie miało łagodniejsze zimy?',
        pasos: [{ texto: 'Morze nagrzewa się i stygnie powoli, więc łagodzi temperatury na wybrzeżu.' }, { texto: 'Miasto nadmorskie będzie miało łagodniejsze zimy i chłodniejsze lata.' }],
      },
      preguntas: [
        { p: 'Który czynnik najbardziej wpływa na klimat danego miejsca?', o: ['Szerokość geograficzna', 'Liczba mieszkańców', 'Pora dnia', 'Język'], c: 0 },
        { p: 'Dlaczego na biegunach jest zimniej?', o: ['Promienie Słońca padają bardzo ukośnie', 'Są dalej od Słońca', 'Nie ma tam powietrza', 'Jest tam więcej wulkanów'], c: 0 },
        { p: 'Czy efekt cieplarniany jest sam w sobie zły?', o: ['Nie: bez niego Ziemia byłaby znacznie zimniejsza', 'Tak, zawsze', 'Nie istnieje', 'Występuje tylko w szklarniach'], c: 0 },
        { p: 'Którego gazu przybywa przede wszystkim przy spalaniu paliw kopalnych?', o: ['Dwutlenku węgla', 'Tlenu', 'Azotu', 'Helu'], c: 0 },
        { p: 'O ile ogrzała się planeta od czasów przedprzemysłowych?', o: ['O ponad 1 °C', 'Wcale', 'O około 20 °C', 'Ochłodziła się'], c: 0 },
        { p: 'Co jest skutkiem globalnego ocieplenia?', o: ['Wzrost poziomu morza', 'Więcej lodu na biegunach', 'Dłuższe dni', 'Równomiernie mniej deszczu na całym świecie'], c: 0 },
        { p: 'Jak morze wpływa na klimat wybrzeża?', o: ['Łagodzi temperatury', 'Czyni je bardziej skrajnymi', 'Nie wpływa', 'Przynosi tylko mgłę'], c: 0 },
        { p: 'Co pomaga hamować zmianę klimatu?', o: ['Ograniczanie emisji i czysta energia', 'Wycinanie kolejnych lasów', 'Spalanie większej ilości węgla', 'Nic nie da się zrobić'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Oceany',
      teoria: [
        'Oceany pokrywają około 71 % powierzchni Ziemi i mieszczą 97 % wody na planecie, która jest słona. Największy i najgłębszy jest Ocean Spokojny: w Rowie Mariańskim głębokość przekracza 10 900 m.',
        'Prądy oceaniczne to rzeki w morzu, które rozprowadzają ciepło po planecie. Golfsztrom niesie ciepłą wodę z Karaibów w stronę Europy i łagodzi jej klimat. Prądy głębinowe, napędzane różnicami temperatury i zasolenia, tworzą globalny „taśmociąg”.',
        'Pływy to podnoszenie się i opadanie poziomu morza, wywołane głównie przyciąganiem Księżyca, a w mniejszym stopniu Słońca: zwykle są dwa przypływy i dwa odpływy na dobę. Oceany pochłaniają dużo dwutlenku węgla i ciepła, dlatego są kluczowe dla klimatu.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego Londyn ma łagodniejsze zimy niż miasta w Kanadzie na tej samej szerokości geograficznej?',
        pasos: [{ texto: 'Golfsztrom niesie ciepłą wodę z Karaibów aż do wybrzeży Europy.' }, { texto: 'To ciepło morza ogrzewa powietrze i łagodzi europejskie zimy.' }],
      },
      preguntas: [
        { p: 'Jaką część powierzchni Ziemi pokrywają oceany?', o: ['Około 71 %', 'Około 30 %', 'Dokładnie połowę', '95 %'], c: 0 },
        { p: 'Który ocean jest największy?', o: ['Ocean Spokojny', 'Ocean Atlantycki', 'Ocean Indyjski', 'Ocean Arktyczny'], c: 0 },
        { p: 'Gdzie jest najgłębsze miejsce w oceanie?', o: ['W Rowie Mariańskim', 'W Morzu Śródziemnym', 'Na biegunie południowym', 'W Morzu Martwym'], c: 0 },
        { p: 'Co robią prądy oceaniczne?', o: ['Rozprowadzają ciepło po planecie', 'Wywołują trzęsienia ziemi', 'Tworzą chmury', 'Zatrzymują pływy'], c: 0 },
        { p: 'Co głównie wywołuje pływy?', o: ['Przyciąganie Księżyca', 'Wiatr', 'Trzęsienia ziemi', 'Statki'], c: 0 },
        { p: 'Ile przypływów jest zwykle na dobę?', o: ['Dwa', 'Jeden na tydzień', 'Żaden', 'Dziesięć'], c: 0 },
        { p: 'Który prąd łagodzi klimat Europy Zachodniej?', o: ['Golfsztrom', 'Prąd Humboldta', 'Prąd Kalifornijski', 'Żaden'], c: 0 },
        { p: 'Jaki procent wody na planecie jest słony?', o: ['Około 97 %', 'Około 50 %', 'Około 10 %', '100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Mapy, współrzędne i strefy czasowe',
      teoria: [
        'Mapa przedstawia Ziemię w skali. W skali 1:100 000 1 cm na mapie odpowiada 100 000 cm w terenie, czyli 1 km. Im większa liczba po dwukropku, tym więcej terenu się mieści i tym mniej widać szczegółów.',
        'Każde miejsce wyznaczają dwie współrzędne. Szerokość geograficzna to liczba stopni na północ lub na południe od równika (od 0° do 90°); długość geograficzna to liczba stopni na wschód lub na zachód od południka Greenwich (od 0° do 180°). Płaskie mapy zawsze coś zniekształcają: w odwzorowaniu Mercatora Grenlandia wygląda na tak dużą jak Afryka, choć jest około 14 razy mniejsza.',
        'Ziemia obraca się o 360° w 24 godziny, czyli o 15° na godzinę. Dlatego świat dzieli się na strefy czasowe: na wschodzie jest później, a na zachodzie wcześniej. Dziś mapy cyfrowe i GPS wyznaczają naszą pozycję za pomocą satelitów.',
      ],
      formula: 'teren = mapa · E (skala 1:E) · godziny = stopnie / 15',
      ejemplo: {
        enunciado: 'Na mapie w skali 1:50 000 dwie wsie dzieli 6 cm. Ile kilometrów są od siebie oddalone?',
        pasos: [{ texto: '$6 · 50 000 = 300 000$ cm w terenie.' }, { texto: '$300 000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'Ile wynosi 1 cm na mapie w skali 1:100 000?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'Co mierzy szerokość geograficzna?', o: ['Stopnie na północ lub południe od równika', 'Stopnie na wschód lub zachód od Greenwich', 'Wysokość nad poziomem morza', 'Odległość od Słońca'], c: 0 },
        { p: 'Od którego południka mierzy się długość geograficzną?', o: ['Od Greenwich', 'Od równika', 'Od zwrotnika Raka', 'Od bieguna północnego'], c: 0 },
        { p: 'O ile stopni obraca się Ziemia w ciągu godziny?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Gdy podróżujesz na wschód, czas lokalny jest…', o: ['Późniejszy', 'Wcześniejszy', 'Taki sam', 'Zawsze północ'], c: 0 },
        { p: 'Co zniekształca odwzorowanie Mercatora?', o: ['Powiększa obszary blisko biegunów', 'Zmniejsza równik o połowę', 'Zmienia nazwy', 'Niczego nie zniekształca'], c: 0 },
        { p: 'Która mapa pokazuje więcej szczegółów miasta?', o: ['W skali 1:10 000', 'W skali 1:1 000 000', 'W skali 1:50 000 000', 'Wszystkie tyle samo'], c: 0, x: 'Im mniejsza liczba po dwukropku, tym większy jest rysunek terenu.' },
        { p: 'Jaka jest szerokość geograficzna równika?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Rzeźba terenu i erozja',
      teoria: [
        'Rzeźba terenu to kształty powierzchni: góry, niziny, płaskowyże, doliny. Siły wewnętrzne, takie jak zderzenia płyt i wulkany, ją wypiętrzają; siły zewnętrzne, takie jak woda, wiatr i lód, ją niszczą. Tę walkę bada geomorfologia.',
        'Erozja odrywa materiał; transport go przenosi, a sedymentacja odkłada. Rzeki żłobią doliny w kształcie litery V i tworzą delty u ujścia; lodowce rzeźbią doliny w kształcie litery U; wiatr usypuje wydmy na pustyniach, a fale kształtują klify i plaże.',
        'To procesy powolne, ale nieustanne: rzeka Kolorado żłobiła Wielki Kanion przez miliony lat. Ludzie też zmieniają rzeźbę terenu: wycinka lasów przyspiesza erozję gleby, która tworzy się przez stulecia, a zapory zatrzymują osady, które zasilały plaże.',
      ],
      ejemplo: {
        enunciado: 'Górska dolina ma szerokie, płaskie dno i bardzo strome zbocza w kształcie litery U. Co ją wyżłobiło?',
        pasos: [{ texto: 'Rzeki zostawiają doliny w kształcie litery V, wąskie u dołu.' }, { texto: 'Kształt U to ślad lodowca, który wypełniał całą dolinę.' }],
      },
      preguntas: [
        { p: 'Jakie siły wypiętrzają rzeźbę terenu?', o: ['Wewnętrzne, jak zderzenia płyt', 'Tylko deszcz', 'Wiatr', 'Księżyc'], c: 0 },
        { p: 'Jaki kształt mają doliny wyżłobione przez rzeki?', o: ['Litery V', 'Litery U', 'Koła', 'Kwadratu'], c: 0 },
        { p: 'Jaki kształt mają doliny lodowcowe?', o: ['Litery U', 'Litery V', 'Zygzaka', 'Gwiazdy'], c: 0 },
        { p: 'Czym jest sedymentacja?', o: ['Odkładaniem przeniesionego materiału', 'Odrywaniem skał', 'Erupcją', 'Powstawaniem chmur'], c: 0 },
        { p: 'Co tworzy rzeka u ujścia, gdy odkłada osady?', o: ['Deltę', 'Lodowiec', 'Wulkan', 'Wydmę'], c: 0 },
        { p: 'Co kształtuje wydmy?', o: ['Wiatr', 'Lodowce', 'Trzęsienia ziemi', 'Pływy'], c: 0 },
        { p: 'Co wyżłobiło Wielki Kanion?', o: ['Rzeka Kolorado przez miliony lat', 'Trzęsienie ziemi w jeden dzień', 'Meteoryt', 'Ludzie'], c: 0 },
        { p: 'Jak wycinka lasów wpływa na glebę?', o: ['Przyspiesza jej erozję', 'Chroni ją', 'Nie ma wpływu', 'Zamienia ją w wulkaniczną'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'Z czego zbudowana jest Ziemia, dlaczego kontynenty się przesuwają i jak odczytujemy jej długą historię ze skał i skamieniałości.',
      errores: [
        'Myślenie, że płaszcz to ciekła lawa: to stała skała, która płynie bardzo powoli.',
        'Przekonanie, że kontynenty stoją w miejscu: przesuwają się o kilka centymetrów rocznie.',
        'Mylenie okresu półtrwania z całkowitym czasem rozpadu: to czas, w którym rozpada się POŁOWA.',
      ],
      consejo: 'Odległość do trzęsienia ziemi: pomnóż sekundy między falami P i S przez 8 km.',
    },
    atmosfera: {
      intro: 'Powietrze wokół nas, jak powstają chmury i deszcz, co decyduje o klimacie danego miejsca i dlaczego klimat się zmienia.',
      errores: [
        'Mylenie pogody (tego, co dziś) z klimatem (średnią z dziesięcioleci).',
        'Przekonanie, że efekt cieplarniany jest sam w sobie zły: problemem jest jego wzmacnianie.',
        'Myślenie, że na szczycie góry jest cieplej, bo jest bliżej Słońca: jest zimniej.',
      ],
      consejo: 'Spójrz dziś w niebo i nazwij chmury, które widzisz: cumulusy, stratusy, cirrusy czy cumulonimbusy.',
    },
    mapas: {
      intro: 'Oceany i ich prądy, jak czytać mapę i jej skalę oraz jak woda, wiatr i lód rzeźbią krajobraz.',
      errores: [
        'Mylenie szerokości geograficznej (północ–południe) z długością (wschód–zachód).',
        'Przekonanie, że skala z większą liczbą pokazuje więcej szczegółów: jest odwrotnie.',
        'Branie wielkości Grenlandii na mapie Mercatora za prawdziwą.',
      ],
      consejo: 'Znajdź współrzędne swojego domu na mapie cyfrowej i sprawdź, na których półkulach jesteś.',
    },
  },
}
