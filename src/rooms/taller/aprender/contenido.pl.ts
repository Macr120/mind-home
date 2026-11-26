import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Elektryka w domu',
    obra: 'Mierzyć, ciąć i malować',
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
  },
}
