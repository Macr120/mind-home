import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'Ludzkie ciało',
    nutricion: 'Odżywianie',
    prevencion: 'Profilaktyka i pierwsza pomoc',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Układy narządów',
      teoria: [
        'Ciało jest zbudowane warstwami: komórki, tkanki, narządy i układy. Każdy układ łączy narządy, które pracują razem: pokarmowy przetwarza jedzenie, oddechowy wymienia gazy, krwionośny rozprowadza krew, nerwowy steruje, a odpornościowy broni.',
        'Układy nie działają osobno: przy bieganiu układ nerwowy wydaje polecenie, mięśnie i kości (układ ruchu) się poruszają, oddechowy pobiera więcej tlenu, a krwionośny szybciej dostarcza go do mięśni.',
        'Homeostaza to wewnętrzna równowaga, którą utrzymuje ciało: temperatura około 37 °C, woda, cukier we krwi, ciśnienie. Gdy coś się odchyla, ciało reaguje: pocenie się w upale czy dreszcze na zimnie to przykłady.',
      ],
      ejemplo: {
        enunciado: 'Które układy biorą udział, gdy jesz jabłko?',
        pasos: [{ texto: 'Pokarmowy je rozdrabnia, trawi i wchłania składniki odżywcze w jelicie.' }, { texto: 'Krwionośny rozprowadza te składniki, a nerwowy steruje żuciem i przełykaniem.' }],
      },
      preguntas: [
        { p: 'Jaka jest prawidłowa kolejność budowy ciała?', o: ['Komórki, tkanki, narządy, układy', 'Narządy, komórki, układy, tkanki', 'Tkanki, komórki, układy, narządy', 'Układy, narządy, komórki, tkanki'], c: 0 },
        { p: 'Który układ wymienia tlen i dwutlenek węgla?', o: ['Oddechowy', 'Pokarmowy', 'Nerwowy', 'Wydalniczy'], c: 0 },
        { p: 'Który układ broni ciała przed drobnoustrojami?', o: ['Odpornościowy', 'Kostny', 'Pokarmowy', 'Hormonalny'], c: 0 },
        { p: 'Czym jest homeostaza?', o: ['Wewnętrzną równowagą, którą utrzymuje ciało', 'Chorobą krwi', 'Wzrostem kości', 'Trawieniem tłuszczów'], c: 0 },
        { p: 'Dlaczego pocimy się w upale?', o: ['Żeby obniżyć temperaturę ciała', 'Żeby zyskać wodę', 'Żeby lepiej trawić', 'Żeby wytworzyć energię'], c: 0, x: 'Parujący pot zabiera ciepło ze skóry.' },
        { p: 'Który narząd filtruje krew i wytwarza mocz?', o: ['Nerka', 'Wątroba', 'Płuco', 'Żołądek'], c: 0 },
        { p: 'Jaka jest przybliżona prawidłowa temperatura ciała?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Który układ wytwarza hormony, takie jak insulina?', o: ['Hormonalny', 'Oddechowy', 'Mięśniowy', 'Limfatyczny'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'Serce i krążenie',
      teoria: [
        'Serce to mięsień z czterema jamami (dwa przedsionki i dwie komory), który pompuje bez przerwy. Tętnice wyprowadzają krew z serca, żyły ją przyprowadzają, a cieniutkie naczynia włosowate prowadzą wymianę z każdą komórką.',
        'Są dwa obiegi: płucny, który prowadzi krew do płuc po tlen, i duży, który rozprowadza ją po całym ciele. W spoczynku dorosły ma zwykle od 60 do 100 uderzeń na minutę.',
        'Tętno mierzy się na nadgarstku lub szyi: liczysz uderzenia przez 15 sekund i mnożysz przez 4. Prostym oszacowaniem tętna maksymalnego jest $220 − wiek$, przydatnym do oceny intensywności wysiłku.',
      ],
      formula: 'HRmax ≈ 220 − wiek',
      ejemplo: {
        enunciado: 'Liczysz 18 uderzeń w 15 sekund. Jakie masz tętno?',
        pasos: [{ texto: '15 sekund to ćwierć minuty: pomnóż przez 4.' }, { texto: '$18 · 4 = 72$ uderzenia na minutę: w spoczynku to norma.' }],
      },
      preguntas: [
        { p: 'Ile jam ma ludzkie serce?', o: ['Cztery', 'Dwie', 'Trzy', 'Sześć'], c: 0 },
        { p: 'Które naczynia prowadzą krew z serca do ciała?', o: ['Tętnice', 'Żyły', 'Nerwy', 'Naczynia limfatyczne'], c: 0 },
        { p: 'Gdzie zachodzi wymiana substancji z komórkami?', o: ['W naczyniach włosowatych', 'W aorcie', 'W przedsionkach', 'W zastawkach'], c: 0 },
        { p: 'Do czego służy krążenie płucne?', o: ['Żeby krew pobrała tlen', 'Do trawienia jedzenia', 'Do filtrowania moczu', 'Do wytwarzania hormonów'], c: 0 },
        { p: 'Jakie jest prawidłowe tętno spoczynkowe dorosłego?', o: ['Od 60 do 100 uderzeń na minutę', 'Od 20 do 40', 'Od 150 do 200', 'Ponad 220'], c: 0 },
        { p: 'Gdzie łatwo zmierzyć tętno?', o: ['Na nadgarstku lub szyi', 'Na kolanie', 'Na uchu', 'Na łokciu'], c: 0 },
        { p: 'Jakie jest szacowane tętno maksymalne 40-latka według wzoru 220 − wiek?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ uderzeń na minutę.' },
        { p: 'Co pomaga utrzymać zdrowe serce?', o: ['Regularny ruch i niepalenie', 'Mniej snu', 'Więcej soli', 'Siedzenie cały dzień'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'Mózg i nerwy',
      teoria: [
        'Układ nerwowy ma część ośrodkową (mózgowie i rdzeń kręgowy) i obwodową (nerwy, które docierają do całego ciała). Jego komórki, neurony, porozumiewają się sygnałami elektrycznymi i chemicznymi przez synapsy.',
        'Każda część mózgu się specjalizuje: kora czołowa planuje i decyduje, płat potyliczny przetwarza wzrok, móżdżek koordynuje ruch i równowagę, a pień mózgu kontroluje oddychanie i bicie serca.',
        'Odruchy, jak cofnięcie ręki od czegoś gorącego, przechodzą przez rdzeń kręgowy, nie czekając na mózg: dlatego są tak szybkie. Dobry sen jest kluczowy: podczas snu mózg utrwala pamięć i oczyszcza się z odpadów.',
      ],
      ejemplo: {
        enunciado: 'Dotykasz gorącego garnka i cofasz rękę, zanim poczujesz ból. Dlaczego?',
        pasos: [{ texto: 'To odruch: sygnał biegnie z nerwu do rdzenia kręgowego i wraca do mięśnia.' }, { texto: 'Wiadomość do mózgu, która wywołuje uczucie bólu, dociera chwilę później.' }],
      },
      preguntas: [
        { p: 'Co tworzy ośrodkowy układ nerwowy?', o: ['Mózgowie i rdzeń kręgowy', 'Nerwy rąk i nóg', 'Serce i naczynia', 'Oczy i uszy'], c: 0 },
        { p: 'Jak nazywają się komórki przewodzące impulsy nerwowe?', o: ['Neurony', 'Czerwone krwinki', 'Komórki kostne', 'Płytki krwi'], c: 0 },
        { p: 'Jak nazywa się połączenie między dwoma neuronami?', o: ['Synapsa', 'Tętnica', 'Pęcherzyk płucny', 'Ścięgno'], c: 0 },
        { p: 'Która część mózgowia koordynuje równowagę?', o: ['Móżdżek', 'Płat czołowy', 'Przysadka', 'Wzgórze'], c: 0 },
        { p: 'Co kontroluje pień mózgu?', o: ['Oddychanie i bicie serca', 'Pismo', 'Widzenie barw', 'Węch'], c: 0 },
        { p: 'Dlaczego odruchy są tak szybkie?', o: ['Bo sygnał przechodzi przez rdzeń, nie czekając na mózg', 'Bo są dowolne', 'Bo kontroluje je żołądek', 'Bo płyną z krwią'], c: 0 },
        { p: 'Który płat przetwarza głównie wzrok?', o: ['Potyliczny', 'Czołowy', 'Skroniowy', 'Ciemieniowy'], c: 0 },
        { p: 'Co między innymi robi mózg podczas snu?', o: ['Utrwala pamięć', 'Całkiem przestaje działać', 'Wytwarza czerwone krwinki', 'Trawi kolację'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Makroskładniki',
      teoria: [
        'Makroskładniki to to, co jemy w największych ilościach, i to one dają nam energię: węglowodany (chleb, ryż, owoce), białka (mięso, jajka, rośliny strączkowe) i tłuszcze (olej, orzechy). Energię mierzy się w kilokaloriach (kcal).',
        'Gram węglowodanów lub białka dostarcza około 4 kcal, a gram tłuszczu około 9. Dlatego tłuste produkty mieszczą dużo energii w małej objętości. Błonnik, rodzaj węglowodanu, prawie nie daje energii, ale pomaga w trawieniu.',
        'Białka budują i naprawiają tkanki; węglowodany są ulubionym paliwem mózgu i mięśni; tłuszcze tworzą błony komórkowe i przenoszą witaminy. Zbilansowana dieta łączy wszystkie trzy, z przewagą warzyw, strączków i pełnych ziaren nad żywnością wysoko przetworzoną.',
      ],
      formula: 'kcal = 4 · węglowodany + 4 · białko + 9 · tłuszcz',
      ejemplo: {
        enunciado: 'Jogurt ma 12 g węglowodanów, 6 g białka i 3 g tłuszczu. Ile kcal dostarcza?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Ile mniej więcej kcal dostarcza gram tłuszczu?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Ile mniej więcej kcal dostarcza gram białka?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Jaka jest główna rola białek?', o: ['Budowanie i naprawa tkanek', 'Barwienie skóry', 'Magazynowanie wody', 'Wytwarzanie błonnika'], c: 0 },
        { p: 'Który z tych produktów jest bogaty w węglowodany?', o: ['Ryż', 'Olej', 'Jajko', 'Masło'], c: 0 },
        { p: 'Co robi błonnik?', o: ['Pomaga w trawieniu i prawie nie daje energii', 'Daje dużo szybkiej energii', 'Dostarcza pełnowartościowego białka', 'Dostarcza witaminy D'], c: 0 },
        { p: 'Który z tych produktów jest dobrym źródłem białka roślinnego?', o: ['Soczewica', 'Cukier', 'Sałata', 'Woda'], c: 0 },
        { p: 'Dlaczego orzechy są tak kaloryczne?', o: ['Bo są bogate w tłuszcz', 'Bo mają dużo wody', 'Bo mają błonnik', 'Bo są słone'], c: 0 },
        { p: 'Jakie jest ulubione paliwo mózgu?', o: ['Glukoza (węglowodany)', 'Tłuszcz nasycony', 'Białko', 'Sól'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Waga, BMI i bilans energii',
      teoria: [
        'Wskaźnik masy ciała łączy wagę ze wzrostem: $BMI = waga / wzrost²$ (kg i metry). U dorosłych od 18,5 do 24,9 to prawidłowa waga; od 25 do 29,9 — nadwaga; 30 i więcej — otyłość.',
        'BMI to szybka wskazówka, a nie diagnoza: nie odróżnia mięśni od tłuszczu, więc umięśniony sportowiec może mieć wysoki wynik. Obwód talii mówi więcej o tłuszczu brzusznym, najsilniej związanym z ryzykiem sercowo-naczyniowym.',
        'Waga zmienia się zgodnie z bilansem energii: jeśli przyjmujesz więcej energii, niż zużywasz, ciało ją magazynuje; jeśli zużywasz więcej, sięga po zapasy. Codzienny ruch, dobry sen i mało przetworzone jedzenie pomagają bardziej niż skrajne diety.',
      ],
      formula: 'BMI = waga (kg) / wzrost² (m)',
      ejemplo: {
        enunciado: 'Osoba waży 72 kg i ma 1,75 m wzrostu. Jakie ma BMI?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: prawidłowa waga.' }],
      },
      preguntas: [
        { p: 'Co łączy BMI?', o: ['Wagę ze wzrostem', 'Wiek z tętnem', 'Tłuszcz z wodą', 'Wzrost z wiekiem'], c: 0 },
        { p: 'Jakie BMI u dorosłych oznacza prawidłową wagę?', o: ['Od 18,5 do 24,9', 'Od 10 do 15', 'Od 30 do 35', 'Ponad 40'], c: 0 },
        { p: 'BMI równe 27 u dorosłego wskazuje na…', o: ['Nadwagę', 'Niedowagę', 'Prawidłową wagę', 'Ciężką otyłość'], c: 0 },
        { p: 'Jakie jest jedno z ograniczeń BMI?', o: ['Nie odróżnia mięśni od tłuszczu', 'Działa tylko u dzieci', 'Wymaga badania krwi', 'Zmienia się co godzinę'], c: 0 },
        { p: 'Który pomiar mówi o tłuszczu brzusznym?', o: ['Obwód talii', 'Rozmiar buta', 'Tętno', 'Temperatura'], c: 0 },
        { p: 'Jeśli przez tygodnie przyjmujesz więcej energii, niż zużywasz, zwykle…', o: ['Tyjesz', 'Chudniesz', 'Zawsze ważysz tyle samo', 'Rośniesz'], c: 0 },
        { p: 'Co najbardziej pomaga utrzymać zdrową wagę na dłuższą metę?', o: ['Codzienny ruch i mało przetworzone jedzenie', 'Pomijanie posiłków', 'Diety jednoskładnikowe', 'Bardzo mało snu'], c: 0 },
        { p: 'Osoba ważąca 60 kg ma 1,60 m wzrostu. Jakie ma mniej więcej BMI?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Witaminy, minerały i woda',
      teoria: [
        'Mikroskładniki są potrzebne w małych ilościach, ale niezbędne. Witaminy regulują procesy: C wspiera odporność i wchłanianie żelaza, D wbudowywanie wapnia, A wzrok, B12 tworzenie czerwonych krwinek.',
        'Minerały budują struktury i regulują funkcje: wapń — kości; żelazo — hemoglobinę, która przenosi tlen; sód i potas — gospodarkę wodną. Nadmiar soli wiąże się z nadciśnieniem.',
        'Woda to ponad połowa masy ciała. Tracimy ją przy oddychaniu, poceniu się i oddawaniu moczu i trzeba ją uzupełniać; pragnienie i ciemny mocz ostrzegają, że jej brakuje. Różnorodne owoce i warzywa dostarczają prawie wszystkich mikroskładników.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego warto jeść owoce bogate w witaminę C razem z soczewicą?',
        pasos: [{ texto: 'Soczewica dostarcza żelaza roślinnego, które słabo się wchłania.' }, { texto: 'Witamina C poprawia to wchłanianie.' }],
      },
      preguntas: [
        { p: 'Która witamina pomaga wbudować wapń w kości?', o: ['D', 'C', 'K', 'B1'], c: 0 },
        { p: 'Który minerał wchodzi w skład hemoglobiny?', o: ['Żelazo', 'Sód', 'Jod', 'Fluor'], c: 0 },
        { p: 'Z czym wiąże się nadmiar soli?', o: ['Z nadciśnieniem tętniczym', 'Z krótkowzrocznością', 'Z wypadaniem włosów', 'Z brakiem snu'], c: 0 },
        { p: 'Która witamina powstaje w skórze pod wpływem słońca?', o: ['D', 'A', 'C', 'B12'], c: 0 },
        { p: 'Jaki sygnał wskazuje na brak wody?', o: ['Pragnienie i ciemny mocz', 'Bardzo jasny mocz', 'Więcej energii', 'Ochota na słodycze'], c: 0 },
        { p: 'Który minerał jest kluczowy dla kości i zębów?', o: ['Wapń', 'Sód', 'Miedź', 'Żelazo'], c: 0 },
        { p: 'Która witamina występuje głównie w produktach zwierzęcych i tworzy czerwone krwinki?', o: ['B12', 'C', 'E', 'K'], c: 0 },
        { p: 'Jaką część masy ciała stanowi mniej więcej woda?', o: ['Ponad połowę', 'Około 10 %', 'Około 90 %', 'Prawie nic'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Zdrowe nawyki',
      teoria: [
        'Większość zdrowia rozgrywa się na co dzień. Ogólne zalecenie dla dorosłych to co najmniej 150 minut umiarkowanej aktywności tygodniowo (np. szybki marsz), do tego ćwiczenia siłowe dwa razy w tygodniu, i częsty ruch zamiast wielogodzinnego siedzenia.',
        'Sen od 7 do 9 godzin pozwala ciału się zregenerować, a umysłowi utrwalić to, czego się nauczył. Stałe godziny, mało ekranów przed snem i ciemny, chłodny pokój pomagają lepiej spać.',
        'Niepalenie, ograniczanie alkoholu, dbanie o zdrowie psychiczne i regularne badania (ciśnienie, badania krwi, przesiewowe zależnie od wieku) zapobiegają wielu chorobom. Małe, stałe zmiany działają lepiej niż radykalne.',
      ],
      ejemplo: {
        enunciado: 'Szybko maszerujesz 30 minut, 5 dni w tygodniu. Czy spełniasz zalecenie aktywności?',
        pasos: [{ texto: '$30 · 5 = 150$ minut umiarkowanej aktywności tygodniowo.' }, { texto: 'Tak: osiągasz minimum. Dodaj ćwiczenia siłowe w dwa dni, by je dopełnić.' }],
      },
      preguntas: [
        { p: 'Ile umiarkowanej aktywności tygodniowo zaleca się dorosłym?', o: ['Co najmniej 150 minut', '10 minut', '30 minut', 'Tylko w weekendy'], c: 0 },
        { p: 'Ile godzin snu zaleca się dorosłym?', o: ['Od 7 do 9', 'Od 3 do 4', 'Od 11 do 12', 'To bez znaczenia'], c: 0 },
        { p: 'Co pomaga lepiej spać?', o: ['Stałe godziny i mało ekranów przed snem', 'Kawa wieczorem', 'Bardzo jasny pokój', 'Obfita, bardzo późna kolacja'], c: 0 },
        { p: 'Jak często w tygodniu zaleca się ćwiczenia siłowe?', o: ['Co najmniej dwa razy', 'Nigdy', 'Raz w miesiącu', 'Siedem razy dziennie'], c: 0 },
        { p: 'Który z tych nawyków zapobiega największej liczbie chorób?', o: ['Niepalenie', 'Pomijanie śniadania', 'Picie słodzonych napojów', 'Spanie przy włączonym telewizorze'], c: 0 },
        { p: 'Po co są regularne badania?', o: ['Żeby wcześnie wykryć problemy', 'Żeby nie trzeba było spać', 'Żeby zastąpić ruch', 'Po nic'], c: 0 },
        { p: 'Jaka zmiana nawyków zwykle trwa najdłużej?', o: ['Mała i stała', 'Radykalna i z dnia na dzień', 'Tylko na wakacjach', 'Taka, której się nie mierzy'], c: 0 },
        { p: 'Co warto robić, gdy siedzisz wiele godzin?', o: ['Często wstawać i się ruszać', 'Siedzieć prościej i się nie ruszać', 'Więcej jeść', 'Nic'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Drobnoustroje, odporność i szczepionki',
      teoria: [
        'Wiele chorób wywołują drobnoustroje: bakterie, wirusy, grzyby i pasożyty. Przenoszą się drogą powietrzną, przez dotyk, skażoną wodę lub jedzenie albo przez ukąszenia. Mycie rąk to jeden z najskuteczniejszych sposobów, by przerwać zakażenie.',
        'Układ odpornościowy rozpoznaje intruzów i wytwarza przeciwciała; ma też pamięć, dlatego niektóre choroby nie wracają. Antybiotyki działają na bakterie, a nie na wirusy, takie jak wirus przeziębienia.',
        'Szczepionka uczy układ odpornościowy rozpoznawać drobnoustrój bez przechodzenia choroby. Gdy zaszczepi się większość, drobnoustrój krąży mniej i chroni też tych, którzy zaszczepić się nie mogą (odporność zbiorowiskowa). Dzięki szczepieniom ospę prawdziwą wykorzeniono w 1980 roku.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego branie antybiotyków na przeziębienie nie ma sensu?',
        pasos: [{ texto: 'Przeziębienie wywołuje wirus.' }, { texto: 'Antybiotyki działają tylko na bakterie; stosowanie ich bez potrzeby sprzyja dodatkowo oporności bakterii.' }],
      },
      preguntas: [
        { p: 'Na co działają antybiotyki?', o: ['Na bakterie', 'Na wirusy', 'Na alergie', 'Na ból'], c: 0 },
        { p: 'Co wytwarza układ odpornościowy, by unieszkodliwić intruzów?', o: ['Przeciwciała', 'Hormony', 'Enzymy trawienne', 'Glukozę'], c: 0 },
        { p: 'Jak działa szczepionka?', o: ['Uczy odporność rozpoznawać drobnoustrój', 'Zabija wszystkie drobnoustroje w ciele', 'Zastępuje białe krwinki', 'Leczy każdą zaawansowaną chorobę'], c: 0 },
        { p: 'Czym jest odporność zbiorowiskowa?', o: ['Ochroną wszystkich, gdy zaszczepi się większość', 'Chorobą zakaźną', 'Rodzajem antybiotyku', 'Szczepieniem tylko dorosłych'], c: 0 },
        { p: 'Którą chorobę uznano za wykorzenioną w 1980 roku dzięki szczepionkom?', o: ['Ospę prawdziwą', 'Grypę', 'Przeziębienie', 'Ospę wietrzną'], c: 0 },
        { p: 'Jaki jest jeden z najskuteczniejszych sposobów, by uniknąć zakażenia?', o: ['Mycie rąk', 'Branie antybiotyków na wszelki wypadek', 'Spanie przy zamkniętym oknie', 'Jedzenie ostrych potraw'], c: 0 },
        { p: 'Co wywołuje zwykłe przeziębienie?', o: ['Wirus', 'Bakteria', 'Samo zimno', 'Grzyb'], c: 0 },
        { p: 'Czemu sprzyja niewłaściwe stosowanie antybiotyków?', o: ['Temu, że bakterie stają się oporne', 'Znikaniu wirusów', 'Wzrostowi kości', 'Niczemu'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Pierwsza pomoc',
      teoria: [
        'W nagłym wypadku kolejność to: Zabezpiecz, Wezwij pomoc i Udziel pomocy. Najpierw upewnij się, że nic nie grozi tobie ani poszkodowanemu, zadzwoń na numer alarmowy swojego kraju, a potem pomóż tak, jak potrafisz.',
        'Jeśli osoba nie reaguje i nie oddycha prawidłowo, trzeba rozpocząć resuscytację krążeniowo-oddechową (RKO): uciśnięcia na środku klatki piersiowej, mocne i szybkie, 100–120 na minutę. Jeśli umiesz, rób na przemian 30 uciśnięć i 2 oddechy; jeśli nie — same uciśnięcia. Jeśli jest defibrylator (AED), użyj go zgodnie z jego poleceniami.',
        'Inne częste sytuacje: przy krwawieniu uciśnij ranę czystą tkaniną; przy lekkim oparzeniu chłodna woda przez około 10–20 minut, bez lodu i domowych sposobów; przy zadławieniu z kaszlem zachęcaj do kaszlu, a gdy osoba nie może oddychać — uderzenia w plecy i uciśnięcia nadbrzusza.',
      ],
      formula: 'RKO: 30 uciśnięć + 2 oddechy · 100–120 na minutę',
      ejemplo: {
        enunciado: 'Znajdujesz kogoś leżącego na ulicy. Co robisz najpierw?',
        pasos: [{ texto: 'Zabezpiecz: sprawdź, czy nie ma ruchu ulicznego ani innego zagrożenia.' }, { texto: 'Sprawdź, czy reaguje i oddycha, wezwij pogotowie i, jeśli nie oddycha prawidłowo, zacznij RKO.' }],
      },
      preguntas: [
        { p: 'Jaka jest podstawowa kolejność w nagłym wypadku?', o: ['Zabezpiecz, wezwij pomoc, udziel pomocy', 'Udziel pomocy, zabezpiecz, wezwij pomoc', 'Wezwij pomoc i odejdź', 'Czekaj, aż ktoś przyjdzie'], c: 0 },
        { p: 'W jakim tempie wykonuje się uciśnięcia w RKO?', o: ['100–120 na minutę', '20–30 na minutę', '200–250 na minutę', 'Jedno co 10 sekund'], c: 0 },
        { p: 'Kiedy zaczyna się RKO?', o: ['Gdy osoba nie reaguje i nie oddycha prawidłowo', 'Gdy boli ją głowa', 'Gdy ma gorączkę', 'Gdy śpi i dobrze oddycha'], c: 0 },
        { p: 'Jaki stosunek uciśnięć do oddechów stosuje się w RKO dorosłych?', o: ['30 i 2', '5 i 1', '15 i 15', '2 i 30'], c: 0 },
        { p: 'Co zrobić przy lekkim oparzeniu?', o: ['Chłodzić wodą przez kilka minut', 'Przyłożyć lód bezpośrednio', 'Posmarować masłem', 'Przekłuć pęcherze'], c: 0 },
        { p: 'Co zrobić z krwawiącą raną?', o: ['Uciskać ją czystą tkaniną', 'Przemyć alkoholem i zostawić odkrytą', 'Posypać ziemią', 'Zignorować'], c: 0 },
        { p: 'Do czego służy AED?', o: ['Do wyładowania, które może przywrócić rytm serca', 'Do mierzenia gorączki', 'Do unieruchamiania złamań', 'Do podawania tlenu'], c: 0 },
        { p: 'Ktoś się zadławił, ale mocno kaszle. Co robisz?', o: ['Zachęcasz go do dalszego kaszlu', 'Od razu dajesz mu wodę', 'Kładziesz go na plecach', 'Uderzasz go w klatkę piersiową'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Jak jest zbudowane ciało i jak współpracują jego układy: od serca, które pompuje, po mózg, który steruje.',
      errores: [
        'Myślenie o narządach osobno: prawie wszystko, co robisz, angażuje kilka układów naraz.',
        'Mylenie tętnic i żył: tętnice wychodzą z serca, żyły do niego wracają.',
        'Przekonanie, że o odruchach decyduje mózg: przechodzą przez rdzeń kręgowy.',
      ],
      consejo: 'Zmierz tętno w spoczynku i po wejściu po schodach: zobaczysz, jak krążenie dostosowuje się na bieżąco.',
    },
    nutricion: {
      intro: 'Z czego składa się jedzenie i co robi w ciele: energia, budowa i regulacja oraz jego związek z wagą.',
      errores: [
        'Zapominanie, że tłuszcz daje ponad dwa razy więcej energii na gram niż węglowodany czy białko.',
        'Traktowanie BMI jak diagnozy: to wskazówka, która nie odróżnia mięśni od tłuszczu.',
        'Myślenie, że witaminy dają energię: regulują procesy, ale nie dostarczają kalorii.',
      ],
      consejo: 'Przeczytaj etykietę produktu, który często jesz, i policz jego kcal wzorem z tej jednostki.',
    },
    prevencion: {
      intro: 'Co najbardziej chroni zdrowie: codzienne nawyki, odporność i szczepionki oraz co robić w pierwszych minutach nagłego wypadku. To ogólne informacje: w razie wątpliwości zapytaj specjalistę.',
      errores: [
        'Stosowanie antybiotyków na wirusy, jak przy przeziębieniu: nie działają i sprzyjają oporności.',
        'Przykładanie lodu lub domowych sposobów do oparzenia: właściwa jest chłodna woda.',
        'Udzielanie pomocy bez zabezpieczenia się i wcześniejszego wezwania pomocy.',
      ],
      consejo: 'Poszukaj stacjonarnego kursu pierwszej pomocy i RKO: ćwiczenia na fantomie nie zastąpi teoria.',
    },
  },
}
