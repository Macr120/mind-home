import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Elektryka w domu',
    obra: 'Mierzyć, ciąć i malować',
    mantenimiento: 'Woda, drewno i beton',
    energia: 'Energia i sieci w domu',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Obwody i bezpieczeństwo elektryczne',
      teoria: [
        'Obwód to zamknięta droga, którą płynie prąd: źródło (sieć lub bateria), przewodniki (przewody), odbiornik (żarówka, silnik) i wyłącznik, który otwiera lub zamyka przejście.',
        'Szeregowo urządzenia są jedno za drugim i gdy jedno się zepsuje, gasną wszystkie. Równolegle każde ma własną drogę: tak podłączone są gniazdka w domu.',
        'Zanim dotkniesz instalacji, wyłącz prąd w rozdzielnicy i sprawdź próbnikiem, że nie ma napięcia. Bezpiecznik lub wyłącznik nadprądowy wyłącza sam, gdy płynie za duży prąd; wyłącznik różnicowoprądowy wyłącza, gdy prąd ucieka do ziemi — na przykład przez człowieka.',
      ],
      ejemplo: {
        enunciado: 'W starym łańcuchu choinkowym przepala się jedna żarówka i gaśnie cały łańcuch. Dlaczego?',
        pasos: [{ texto: 'Żarówki są połączone szeregowo: mają jedną wspólną drogę.' }, { texto: 'Gdy jedna się przerwie, obwód jest otwarty dla wszystkich.' }],
      },
      preguntas: [
        { p: 'Co robisz najpierw przed wymianą gniazdka?', o: ['Wyłączam prąd w rozdzielnicy i sprawdzam brak napięcia', 'Zakładam wełniane rękawiczki', 'Gaszę tylko światło w pokoju', 'Moczę śrubokręt'], c: 0 },
        { p: 'Jak podłączone są gniazdka w domu?', o: ['Równolegle', 'Szeregowo', 'Bez przewodów', 'Jedno w drugim'], c: 0, x: 'Dlatego możesz odłączyć jedno, a reszta działa.' },
        { p: 'Które urządzenie chroni ludzi przed porażeniem?', o: ['Wyłącznik różnicowoprądowy', 'Żarówka', 'Wtyczka', 'Przedłużacz'], c: 0, x: 'Wykrywa prąd uciekający do ziemi i wyłącza w milisekundach.' },
        { p: 'Do czego służy przewód ochronny (uziemienie)?', o: ['Do odprowadzenia prądu awarii do ziemi', 'Żeby urządzenie zużywało mniej', 'Do podniesienia napięcia', 'Do ozdoby instalacji'], c: 0 },
        { p: 'Który materiał jest dobrym przewodnikiem?', o: ['Miedź', 'Plastik', 'Suche drewno', 'Szkło'], c: 0 },
        { p: 'Jeśli w obwodzie szeregowym przepali się jedna żarówka…', o: ['Gasną wszystkie', 'Pozostałe świecą jaśniej', 'Nic się nie dzieje', 'Zapala się inna'], c: 0 },
        { p: 'Co robi wyłącznik w obwodzie?', o: ['Otwiera lub zamyka drogę prądu', 'Podnosi napięcie', 'Magazynuje energię', 'Chłodzi przewody'], c: 0 },
        { p: 'Czym sprawdzasz przed pracą, że nie ma napięcia?', o: ['Próbnikiem napięcia', 'Ręką', 'Młotkiem', 'Poziomicą'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Napięcie, prąd i prawo Ohma',
      teoria: [
        'Napięcie (V, w woltach) to „pchnięcie”, które porusza elektrony; prąd (I, w amperach) to ile ich przepływa na sekundę; opór (R, w omach, Ω) to jak bardzo materiał się temu sprzeciwia.',
        'Prawo Ohma je łączy: $V = I · R$. Znając dwie wielkości, wyliczysz trzecią: $I = V / R$ i $R = V / I$.',
        'Sztuczka: trójkąt. V na górze, I i R na dole. Zakryj to, czego szukasz, a zostanie działanie.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Rezystor 10 Ω podłączono do baterii 9 V. Jaki prąd płynie?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'W jakiej jednostce mierzy się opór?', o: ['Omy (Ω)', 'Wolty (V)', 'Ampery (A)', 'Waty (W)'], c: 0 },
        { p: 'Przy tym samym napięciu i podwojonym oporze prąd…', o: ['Maleje o połowę', 'Rośnie dwukrotnie', 'Nie zmienia się', 'Rośnie czterokrotnie'], c: 0 },
        { p: 'Jakim przyrządem mierzy się napięcie, prąd i opór?', o: ['Multimetrem', 'Suwmiarką', 'Poziomicą', 'Kątownikiem'], c: 0 },
        { p: 'Co mierzy amper?', o: ['Natężenie prądu', 'Napięcie', 'Moc', 'Energię'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Moc i zużycie',
      teoria: [
        'Moc (P, w watach) to ile energii urządzenie zużywa w każdej sekundzie: $P = V · I$. Żarówka LED zużywa ok. 9 W; żelazko ponad 1000 W.',
        'Dostawca liczy energię w kilowatogodzinach: $kWh = W · godziny / 1000$. Urządzenie 1000 W włączone na godzinę zużywa 1 kWh.',
        'Wiedza, ile amperów pobiera urządzenie ($I = P / V$), mówi, czy przewód lub przedłużacz to wytrzyma.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Piekarnik 1500 W pracuje 2 h. Ile energii zużywa?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Podzielić przez 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'Co zużywa więcej energii?', o: ['Żelazko 1200 W przez godzinę', 'Żarówka LED 9 W przez godzinę', 'Ładowarka 5 W przez godzinę', 'Router 10 W przez godzinę'], c: 0 },
        { p: 'Co mierzy kilowatogodzina (kWh)?', o: ['Zużytą energię', 'Moc chwilową', 'Napięcie', 'Opór'], c: 0 },
        { p: 'Wymiana żarówki 60 W na LED 9 W oszczędza około…', o: ['85 % energii', '10 % energii', 'Nic', 'Dwa razy więcej'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Jeśli urządzenie pobiera więcej amperów, niż wytrzyma przewód…', o: ['Przewód się nagrzewa i może wybuchnąć pożar', 'Urządzenie działa lepiej', 'Rachunek spada', 'Nic się nie dzieje'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Dobrze mierzyć: jednostki i cale',
      teoria: [
        'W warsztacie współistnieją układ metryczny (milimetry, centymetry) i imperialny (cale, stopy). Cal to dokładnie 25.4 mm, a stopa to 12 cali.',
        'Wiertła, rury i klucze często mają wymiary w ułamkach cala: 1/4", 3/8", 1/2". Aby przeliczyć na milimetry, pomnóż przez 25.4.',
        'Dwa razy mierz, raz tnij: zaznacz cienkim ołówkiem, mierz zawsze od tego samego końca i pamiętaj, że piła „zjada” grubość brzeszczotu.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Ile milimetrów ma wiertło 3/8"?',
        pasos: [{ texto: '$3/8 = 0.375$ cala.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Ile cali ma stopa?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Który przyrząd mierzy z dokładnością do dziesiątych części milimetra?', o: ['Suwmiarka', 'Miarka zwijana', 'Poziomica', 'Kątownik'], c: 0 },
        { p: 'Które wiertło jest największe?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Dlaczego mówi się „dwa razy mierz, raz tnij”?', o: ['Bo złego cięcia nie da się cofnąć', 'Bo miarka się rozciąga', 'Bo tak szybciej', 'Bo wymaga tego norma elektryczna'], c: 0 },
        { p: 'Do czego służy poziomica?', o: ['Do sprawdzania, czy coś jest poziomo lub pionowo', 'Do mierzenia długości', 'Do mierzenia kątów 45°', 'Do mierzenia napięcia'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Narzędzia i bezpieczna praca',
      teoria: [
        'Każde narzędzie ma swoje zadanie: śrubokręt dopasowany do typu i rozmiaru śruby (płaski, krzyżakowy Phillips, Torx), klucz dokładnie w rozmiarze nakrętki, młotek z pazurem do wbijania i wyciągania gwoździ.',
        'Do wiercenia: wiertło do drewna (z ostrzem centrującym), do metalu (stal szybkotnąca, HSS) lub do betonu (z węglikiem, z udarem). Mocuj element ściskiem, nigdy ręką.',
        'Ochrona: okulary ochronne, gdy coś może odprysnąć, ochronniki słuchu przy głośnych maszynach, maska przy pyle i żadnych rękawic przy obracających się częściach.',
      ],
      ejemplo: {
        enunciado: 'Chcesz powiesić półkę na betonowej ścianie. Czego potrzebujesz?',
        pasos: [{ texto: 'Wiertarki z udarem i wiertła do betonu.' }, { texto: 'Kołków o średnicy wiertła i pasujących wkrętów; i okularów ochronnych.' }],
      },
      preguntas: [
        { p: 'Jakiego wiertła użyjesz do betonowej ściany?', o: ['Z węglikiem, z udarem', 'Do drewna', 'HSS bez udaru', 'Jakiegokolwiek'], c: 0 },
        { p: 'Dlaczego NIE używa się rękawic przy wiertarce stołowej?', o: ['Bo obracająca się część może je wciągnąć', 'Bo brudzą wiertło', 'Bo traci się dokładność pomiaru', 'Bo rękawice są zakazane w każdym warsztacie'], c: 0 },
        { p: 'Jaka ochrona jest obowiązkowa przy szlifierce kątowej?', o: ['Okulary ochronne', 'Czapka', 'Buty z materiału', 'Żadna'], c: 0 },
        { p: 'Do czego służy kołek rozporowy?', o: ['Żeby wkręt trzymał się w ścianie', 'Do cięcia drewna', 'Do mierzenia kątów', 'Do zdejmowania izolacji'], c: 0 },
        { p: 'Jak trzymać mały element do wiercenia?', o: ['Ściskiem lub imadłem', 'Ręką', 'Stopą', 'Wcale'], c: 0 },
        { p: 'Który śrubokręt pasuje do wkrętu z łbem krzyżowym?', o: ['Phillips (krzyżowy)', 'Płaski', 'Torx', 'Imbus'], c: 0 },
        { p: 'Jakiego wiertła używa się do metalu?', o: ['Ze stali szybkotnącej (HSS)', 'Z ostrzem z węglika', 'Płaskiego do drewna', 'Żadnego: metalu się nie wierci'], c: 0 },
        { p: 'Dlaczego używa się klucza dokładnie pasującego do nakrętki?', o: ['Żeby nie zaokrąglić narożników nakrętki', 'Żeby szybciej dokręcić', 'Bo jest tańszy', 'Żeby jej nie pobrudzić'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Liczenie materiału: farba i powierzchnie',
      teoria: [
        'Ile farby kupić? Oblicz powierzchnię ścian ($szerokość · wysokość$), odejmij duże drzwi i okna, pomnóż przez liczbę warstw i podziel przez wydajność z puszki (m² na litr).',
        'Przygotuj przed malowaniem: umyj, zaszpachluj pęknięcia, przeszlifuj i zagruntuj nowe ściany. Dobre przygotowanie oszczędza farbę.',
        'Kupuj zawsze trochę więcej (ok. 10 %) na poprawki i by cała partia miała ten sam odcień.',
      ],
      formula: 'litry = powierzchnia · warstwy / wydajność',
      ejemplo: {
        enunciado: 'Ściana 4 × 2.5 m, dwie warstwy, farba o wydajności 10 m²/L.',
        pasos: [{ texto: 'Powierzchnia: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ litry.' }],
      },
      preguntas: [
        { p: 'Co robi się przed malowaniem nowej ściany z gipsu?', o: ['Gruntuje się ją', 'Moczy wodą', 'Maluje od razu bez przygotowania', 'Szlifuje papierem do metalu'], c: 0 },
        { p: 'Przy dwóch warstwach zamiast jednej potrzebna farba…', o: ['Podwaja się', 'Jest taka sama', 'Maleje o połowę', 'Potraja się'], c: 0 },
        { p: 'Co znaczy „wydajność 10 m² z litra”?', o: ['Litr pokrywa 10 m² jedną warstwą', 'Potrzeba 10 litrów na m²', 'Schnie w 10 minut', 'Wytrzymuje 10 lat'], c: 0 },
        { p: 'Jaka jest powierzchnia ściany o szerokości 3 m i wysokości 2.5 m?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Dlaczego kupuje się trochę więcej farby?', o: ['Na poprawki i żeby wszystko było z jednej partii', 'Bo farba paruje w puszce', 'Bo wymaga tego sklep', 'Żeby rozcieńczyć ją wodą'], c: 0 },
      ],
    },
    'tal-plomeria': {
      titulo: 'Podstawy hydrauliki',
      teoria: [
        'Do domu dochodzą dwie sieci: woda pitna pod ciśnieniem (rury miedziane, z PVC-C lub PEX) i kanalizacja, która spływa grawitacyjnie (grubsze rury PVC ułożone ze spadkiem). Zanim dotkniesz rury, zakręć zawór główny.',
        'Pod każdą umywalką i prysznicem jest syfon (w kształcie U lub P), który trzyma trochę wody i nie pozwala, by z kanalizacji wydobywał się zapach. Wiele zatorów usuwa się, rozkręcając go.',
        'Najczęstsze wycieki to zużyte uszczelki w kranach i zawór spłukujący w toalecie. Gwinty uszczelnia się taśmą teflonową, nawijaną zgodnie z kierunkiem gwintu.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Zbiornik na wodę o pojemności 1100 L napełnia kran dający 20 L/min. Ile to potrwa?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ minut.' }],
      },
      preguntas: [
        { p: 'Co trzeba zrobić przed naprawą rury?', o: ['Zakręcić zawór główny', 'Odkręcić wszystkie krany', 'Podgrzać rurę', 'Wyłączyć prąd'], c: 0 },
        { p: 'Do czego służy syfon pod umywalką?', o: ['Nie pozwala, by z kanalizacji wydobywał się zapach', 'Zwiększa ciśnienie', 'Podgrzewa wodę', 'Filtruje wodę pitną'], c: 0 },
        { p: 'Jak woda spływa kanalizacją?', o: ['Grawitacyjnie, dzięki spadkowi', 'Za pomocą pompy', 'Dzięki ciśnieniu w sieci', 'Przez zasysanie'], c: 0 },
        { p: 'Do czego służy taśma teflonowa?', o: ['Do uszczelniania gwintów', 'Do izolowania przewodów', 'Do klejenia płytek', 'Do szlifowania drewna'], c: 0 },
        { p: 'W którą stronę nawija się taśmę teflonową?', o: ['Zgodnie z kierunkiem gwintu', 'Przeciwnie do gwintu', 'Wszystko jedno', 'Wzdłuż rury'], c: 0 },
        { p: 'Cieknący kran ma zwykle…', o: ['Zużytą uszczelkę', 'Za dużo prądu', 'Pusty zbiornik', 'Zepsutą kanalizację'], c: 0 },
        { p: 'Jaki materiał jest typowy dla kanalizacji w domu?', o: ['PVC', 'Cienka miedź', 'Szkło', 'Aluminium'], c: 0 },
        { p: 'Która część toalety często sprawia, że woda leci bez przerwy?', o: ['Zawór spłukujący', 'Klapa', 'Deska', 'Śruby w podłodze'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Drewno i połączenia',
      teoria: [
        'Lite drewno ma włókna: wzdłuż nich jest mocniejsze i w tym kierunku łatwo pęka. Płyty (sklejka, MDF, wiórowa) są stabilniejsze i tańsze, ale MDF źle znosi wilgoć.',
        'Do łączenia służą wkręty (z otworem pilotowym, by drewno nie pękło), gwoździe, klej do drewna (wymaga ścisków, dopóki nie wyschnie) oraz złącza takie jak czop i gniazdo czy kołki. Najmocniejsze połączenie zwykle łączy klej z czymś mechanicznym.',
        'Piła zjada materiał: każde cięcie (tzw. «rzaz») ma 2 do 3 mm. Uwzględnij to, planując cięcia, i mierz dwa razy, zanim raz utniesz.',
      ],
      formula: 'kawałki = (długość + rzaz) / (kawałek + rzaz), bez części dziesiętnych',
      ejemplo: {
        enunciado: 'Ile kawałków po 30 cm wyjdzie z deski 244 cm, jeśli piła zabiera 3 mm na cięcie?',
        pasos: [{ texto: 'Każdy kawałek zużywa $30 + 0.3 = 30.3$ cm; do długości dodaje się jeden rzaz, bo ostatni kawałek nie wymaga cięcia.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → wychodzi 8 kawałków.' }],
      },
      preguntas: [
        { p: 'W jakim kierunku lite drewno jest najmocniejsze?', o: ['Wzdłuż włókien', 'W poprzek włókien', 'Tak samo we wszystkich', 'Po przekątnej'], c: 0 },
        { p: 'Po co wierci się otwór pilotowy przed wkręceniem?', o: ['Żeby drewno nie pękło', 'Żeby wkręt błyszczał', 'Żeby oszczędzić klej', 'Żeby zmierzyć element'], c: 0 },
        { p: 'Która płyta najgorzej znosi wilgoć?', o: ['MDF', 'Sklejka wodoodporna', 'Drewno cedrowe', 'Blacha stalowa'], c: 0 },
        { p: 'Czego potrzebuje klej do drewna, by połączenie było dobre?', o: ['Ścisków, dopóki nie wyschnie', 'Ciepła z palnika', 'Wody na wierzchu', 'Szlifowania zaraz po nałożeniu'], c: 0 },
        { p: 'Czym jest «rzaz» piły?', o: ['Szerokością materiału, którą zabiera cięcie', 'Długością brzeszczotu', 'Prędkością silnika', 'Rękojeścią'], c: 0 },
        { p: '«Dwa razy mierz, raz tnij» pomaga…', o: ['Uniknąć błędów, których nie da się naprawić', 'Ciąć szybciej', 'Naostrzyć piłę', 'Oszczędzić papier ścierny'], c: 0 },
        { p: 'Czym jest połączenie na czop i gniazdo?', o: ['Jeden element wchodzi w otwór drugiego', 'Dwa elementy przybite pod kątem', 'Metalowy zawias', 'Rodzaj papieru ściernego'], c: 0 },
        { p: 'Dlaczego warto łączyć klej i wkręty?', o: ['Razem dają mocniejsze połączenie', 'Klej poluzowuje wkręty', 'Żeby mebel mniej ważył', 'Żeby łatwo go rozebrać'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Beton i mieszanki',
      teoria: [
        'Beton to cement, piasek, żwir i woda. Cement reaguje z wodą (wiąże) i spaja całość; piasek wypełnia puste przestrzenie, a żwir nadaje masę. Zaprawa nie ma żwiru i służy do murowania bloczków lub cegieł oraz do tynkowania.',
        'Mieszanki odmierza się objętościowo, tym samym wiadrem: typowe proporcje na posadzkę to 1:2:3 (cement : piasek : żwir). Więcej wody ułatwia pracę, ale bardzo osłabia beton.',
        'Beton nie wysycha: wiąże i twardnieje. Trzeba go pielęgnować, czyli kilka dni utrzymywać w wilgoci, żeby nie popękał; po 28 dniach osiąga niemal pełną wytrzymałość. Stropy i słupy mają stalowe zbrojenie.',
      ],
      formula: 'cement : piasek : żwir = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'Ile wiader piasku i żwiru dodać do 4 wiader cementu w proporcji 1:2:3?',
        pasos: [{ texto: 'Piasek: $4 · 2 = 8$ wiader.' }, { texto: 'Żwir: $4 · 3 = 12$ wiader.' }],
      },
      preguntas: [
        { p: 'Który składnik betonu reaguje z wodą i spaja całość?', o: ['Cement', 'Żwir', 'Piasek', 'Stal'], c: 0 },
        { p: 'Czym zaprawa różni się od betonu?', o: ['Zaprawa nie ma żwiru', 'Zaprawa nie ma cementu', 'Zaprawa zawiera stal', 'Nie ma różnicy'], c: 0 },
        { p: 'Co oznacza 3 w proporcji 1:2:3?', o: ['Żwir', 'Cement', 'Piasek', 'Wodę'], c: 0 },
        { p: 'Co się stanie, jeśli dodasz za dużo wody do mieszanki?', o: ['Będzie znacznie słabsza', 'Szybciej stwardnieje', 'Stanie się wodoodporna', 'Nic się nie zmieni'], c: 0 },
        { p: 'Na czym polega pielęgnacja betonu?', o: ['Na utrzymywaniu go kilka dni w wilgoci, żeby nie popękał', 'Na malowaniu', 'Na szlifowaniu', 'Na podgrzewaniu palnikiem'], c: 0 },
        { p: 'Po ilu dniach osiąga niemal pełną wytrzymałość?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Po co strop ma stalowe zbrojenie?', o: ['Żeby przenosić rozciąganie i nie pęknąć', 'Żeby mniej ważyć', 'Żeby szybciej wyschnąć', 'Żeby być wodoodpornym'], c: 0 },
        { p: 'Do czego służy zaprawa?', o: ['Do murowania i tynkowania ścian', 'Do wylewania słupów bez zbrojenia', 'Do malowania', 'Do uszczelniania rur'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Energia słoneczna',
      teoria: [
        'Panel fotowoltaiczny zamienia światło słoneczne w prąd stały; falownik zmienia go w przemienny do użytku w domu. Moc panelu (na przykład 450 W) to to, co daje w pełnym słońcu.',
        'Ile wytworzy w ciągu dnia, zależy od godzin pełnego słońca w twojej okolicy: $energia = moc · godziny$. Panel 450 W przy 5 godzinach słońca daje $450 · 5 = 2250$ Wh, czyli 2,25 kWh dziennie.',
        'Montuj je bez cienia, zwrócone ku równikowi (na półkuli północnej na południe) i nachylone mniej więcej pod kątem twojej szerokości geograficznej. Akumulatory magazynują energię na noc; bez nich instalacja podłączona do sieci oddaje nadwyżkę do sieci.',
      ],
      formula: 'energia (kWh) = moc (W) · godziny / 1000',
      ejemplo: {
        enunciado: 'Twój dom zużywa 9 kWh dziennie, a każdy panel 450 W ma 5 godzin słońca. Ile paneli potrzebujesz?',
        pasos: [{ texto: 'Każdy panel: $450 · 5 / 1000 = 2.25$ kWh dziennie.' }, { texto: '$9 / 2.25 = 4$ panele.' }],
      },
      preguntas: [
        { p: 'Co robi panel fotowoltaiczny?', o: ['Zamienia światło słoneczne w prąd', 'Grzeje wodę słońcem', 'Magazynuje energię na noc', 'Zamienia wiatr w prąd'], c: 0 },
        { p: 'Do czego służy falownik?', o: ['Do zamiany prądu stałego na przemienny', 'Do magazynowania energii', 'Do czyszczenia paneli', 'Do mierzenia słońca'], c: 0 },
        { p: 'Ile kWh dziennie daje panel 400 W przy 5 godzinach słońca?', o: ['2', '20', '0,4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, czyli 2 kWh.' },
        { p: 'W którą stronę kierować panele na półkuli północnej?', o: ['Na południe', 'Na północ', 'W stronę ziemi', 'To bez znaczenia'], c: 0 },
        { p: 'Co najbardziej obniża wydajność panelu?', o: ['Cień', 'Zimno', 'Wiatr', 'Mżawka'], c: 0 },
        { p: 'Do czego służą akumulatory w instalacji słonecznej?', o: ['Do magazynowania energii na noc', 'Do zwiększania mocy panelu', 'Do chłodzenia falownika', 'Do ustawiania paneli'], c: 0 },
        { p: 'Czym są „godziny pełnego słońca”?', o: ['Równoważnymi godzinami słońca przy pełnej mocy', 'Wszystkimi godzinami dnia', 'Tylko południem', 'Najgorętszymi godzinami'], c: 0 },
        { p: 'Jaki prąd wytwarza panel słoneczny?', o: ['Stały', 'Przemienny', 'Trójfazowy', 'Żaden'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Oszczędzanie energii w domu',
      teoria: [
        'Najtańsza energia to ta, której nie zużywasz. Żarówka LED daje tyle samo światła co tradycyjna, zużywając około jednej ósmej mocy, i służy wiele razy dłużej.',
        'Największe zużycie w domu to zwykle ciepła woda, lodówka, ogrzewanie i klimatyzacja oraz żelazko lub suszarka. A wyłączenie pilotem nie wystarcza: wiele urządzeń w trybie czuwania pobiera prąd cały dzień („pobór w czuwaniu”).',
        'Dobra izolacja okien, drzwi i dachów zatrzymuje ciepło lub chłód. Żeby porównać, policz: $oszczędność = (moc przed − moc po) · godziny$.',
      ],
      formula: 'oszczędność (kWh) = (W przed − W po) · godziny / 1000',
      ejemplo: {
        enunciado: 'Wymieniasz żarówkę 60 W na LED 9 W i używasz jej 5 godzin dziennie. Ile oszczędzasz w 30 dni?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh dziennie.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh miesięcznie.' }],
      },
      preguntas: [
        { p: 'Ile mniej więcej zużywa LED w porównaniu z tradycyjną żarówką dającą tyle samo światła?', o: ['Około jednej ósmej', 'Dwa razy więcej', 'Tyle samo', 'Dokładnie połowę'], c: 0 },
        { p: 'Czym jest „pobór w czuwaniu”?', o: ['Prądem, który urządzenia pobierają w trybie czuwania', 'Błędem licznika', 'Energią paneli w nocy', 'Rodzajem żarówki'], c: 0 },
        { p: 'Co zwykle zużywa w domu najwięcej energii?', o: ['Ciepła woda i ogrzewanie/klimatyzacja', 'Ładowarka do telefonu', 'Żarówka LED', 'Zegar ścienny'], c: 0 },
        { p: 'Po co izoluje się okna i dachy?', o: ['Żeby nie uciekało ciepło ani chłód', 'Żeby wpadało więcej światła', 'Żeby obniżyć ciśnienie wody', 'Żeby poprawić Wi-Fi'], c: 0 },
        { p: 'Wymieniasz żarówkę 100 W na LED 14 W. Ile oszczędzasz, gdy świeci?', o: ['86 W', '14 W', '114 W', 'Nic'], c: 0 },
        { p: 'Co warto robić z urządzeniami, których nie używasz?', o: ['Wyjąć wtyczkę lub całkiem je wyłączyć', 'Zostawić w trybie czuwania', 'Przykryć je', 'Postawić na słońcu'], c: 0 },
        { p: 'W jakiej jednostce płaci się za prąd na rachunku?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Urządzenie 1000 W włączone na 2 godziny zużywa…', o: ['2 kWh', '2000 kWh', '0,5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'Sieć w twoim domu',
      teoria: [
        'Modem łączy dom z internetem; router rozdziela to połączenie między twoje urządzenia, kablem (Ethernet) lub przez Wi-Fi. Każde urządzenie dostaje adres IP w sieci domowej.',
        'Wi-Fi 2,4 GHz sięga dalej i lepiej przechodzi przez ściany; 5 GHz jest szybsze, ale ma mniejszy zasięg. Postaw router wysoko i centralnie, z dala od mikrofalówki i grubych ścian.',
        'Chroń sieć: zmień domyślne hasło routera, używaj szyfrowania WPA2 lub WPA3 i aktualizuj jego oprogramowanie. Dla urządzeń, które się nie ruszają (telewizor, konsola, komputer stacjonarny), kabel nadal jest najstabilniejszy.',
      ],
      ejemplo: {
        enunciado: 'Wi-Fi jest słabe w pokoju na końcu mieszkania. Co robisz?',
        pasos: [{ texto: 'Przestaw router wysoko i centralnie i spróbuj pasma 2,4 GHz, które lepiej przechodzi przez ściany.' }, { texto: 'Jeśli to nie wystarczy, dodaj w połowie drogi wzmacniacz albo system mesh.' }],
      },
      preguntas: [
        { p: 'Co rozdziela połączenie między urządzenia w domu?', o: ['Router', 'Licznik prądu', 'Kabel antenowy', 'Modem sąsiada'], c: 0 },
        { p: 'Które pasmo Wi-Fi sięga dalej i lepiej przechodzi przez ściany?', o: ['2,4 GHz', '5 GHz', '60 GHz', 'Wszystkie tak samo'], c: 0 },
        { p: 'Które pasmo jest zwykle szybsze, ale ma mniejszy zasięg?', o: ['5 GHz', '2,4 GHz', '900 MHz', 'Żadne'], c: 0 },
        { p: 'Gdzie najlepiej postawić router?', o: ['Wysoko i centralnie', 'W metalowej szafce', 'Obok mikrofalówki', 'Na podłodze w piwnicy'], c: 0 },
        { p: 'Jaki jest pierwszy krok, by zabezpieczyć router?', o: ['Zmiana domyślnego hasła', 'Pomalowanie go', 'Wyłączanie go na noc', 'Założenie mu pokrowca'], c: 0 },
        { p: 'Jakie szyfrowanie Wi-Fi zaleca się dziś?', o: ['WPA2 lub WPA3', 'Żadne', 'WEP', 'Otwartą sieć'], c: 0 },
        { p: 'Czym jest adres IP?', o: ['Numerem, który identyfikuje urządzenie w sieci', 'Hasłem do Wi-Fi', 'Prędkością internetu', 'Nazwą routera'], c: 0 },
        { p: 'Które połączenie jest najstabilniejsze dla stałego telewizora lub konsoli?', o: ['Kabel Ethernet', 'Najdalsze Wi-Fi', 'Bluetooth', 'Dane komórkowe'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Zrozumienie domowej elektryki pozwala bezpiecznie wymienić gniazdko, dobrać przewód albo wiedzieć, ile zużywa urządzenie.',
      errores: [
        'Praca pod napięciem: wyłącz w rozdzielnicy i sprawdź próbnikiem.',
        'Mylenie watów (moc) z kWh (energia zużyta w czasie).',
        'Używanie cieńszego przewodu, niż wymaga prąd: nagrzewa się.',
      ],
      consejo: 'Miej pod ręką $V = I · R$ i $P = V · I$: prawie każde domowe obliczenie elektryczne z nich wynika.',
    },
    obra: {
      intro: 'Dobry pomiar, właściwe narzędzie i policzony materiał odróżniają fachową robotę od prowizorki.',
      errores: [
        'Cięcie bez dwukrotnego mierzenia.',
        'Mieszanie cali i milimetrów na jednym rysunku.',
        'Kupowanie farby na styk: weź trochę więcej na drugą warstwę i poprawki.',
      ],
      consejo: 'Prowadź zeszyt budowy z wymiarami, obliczeniami i listą zakupów, zanim pójdziesz do sklepu budowlanego.',
    },
    mantenimiento: {
      intro: 'Woda, drewno i beton: wszystko, czego potrzeba, by naprawić wyciek, zbudować mebel albo wylać małą posadzkę.',
      errores: [
        'Naprawa rury bez zakręcenia zaworu głównego.',
        'Dolewanie wody do mieszanki, żeby łatwiej się pracowało: traci wytrzymałość.',
        'Zapominanie o rzazie piły przy planowaniu cięć.',
      ],
      consejo: 'Przed każdą pracą zrób listę: materiał, narzędzia, ochrona i gdzie zakręca się wodę lub wyłącza prąd.',
    },
    energia: {
      intro: 'Wytwarzać własną energię, zużywać mniej i mieć szybką, bezpieczną sieć domową: tego dziś oczekujemy od nowoczesnego domu.',
      errores: [
        'Liczenie paneli bez uwzględnienia godzin słońca w twojej okolicy.',
        'Myślenie, że wyłączenie pilotem wystarczy: urządzenia w czuwaniu dalej pobierają prąd.',
        'Zostawianie routera z domyślnym hasłem.',
      ],
      consejo: 'Weź rachunek za prąd: z kWh z miesiąca i tymi wzorami będziesz wiedzieć, ile paneli lub jakiej oszczędności możesz się spodziewać.',
    },
  },
}
