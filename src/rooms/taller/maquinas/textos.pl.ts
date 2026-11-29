import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Dźwignia',
      resumen: 'Sztywny pręt obracający się wokół punktu podparcia. Zamienia siłę na drogę: pchasz słabiej, ale dłużej.',
      puntos: [
        'Liczą się ramiona: odległość od punktu podparcia do twojej ręki i od punktu podparcia do ciężaru.',
        'Siła × ramię siły = ciężar × ramię ciężaru. Jeśli twoje ramię jest dwa razy dłuższe, potrzebujesz połowy siły.',
        'Rodzaj 1: podparcie w środku (huśtawka). Rodzaj 2: ciężar w środku (taczka). Rodzaj 3: siła w środku (pęseta): traci siłę, ale zyskuje szybkość.',
        'Nic za darmo: co zaoszczędzisz na sile, zapłacisz drogą.',
      ],
      ejemplos: 'Huśtawka, nożyczki, taczka, dziadek do orzechów, otwieracz do butelek, pęseta, twoje przedramię.',
    },
    plano: {
      nombre: 'Równia pochyła',
      resumen: 'Rampa: wepchnięcie czegoś pod górę wymaga mniej siły niż podniesienie pionowo, w zamian za dłuższą drogę.',
      puntos: [
        'Bez tarcia siła to ciężar razy sinus kąta: im łagodniej, tym mniej siły.',
        'Rampa jest dłuższa niż wysokość: przełożenie siły to długość ÷ wysokość.',
        'Praca (siła × droga) jest taka sama z rampą i bez: tylko rozkładasz ją na więcej metrów.',
      ],
      ejemplos: 'Podjazdy dla wózków, serpentyny w górach, rampa ciężarówki do przeprowadzek.',
    },
    poleas: {
      nombre: 'Bloczki',
      resumen: 'Koła z liną. Bloczek stały zmienia tylko kierunek siły; bloczki ruchome dzielą ją na kilka odcinków liny.',
      puntos: [
        'Policz odcinki liny, które trzymają ciężar: siła dzieli się między nie.',
        'Przy 4 odcinkach podnosisz 80 kg siłą 20 kg.',
        'Cena: by podnieść ciężar o 1 m, ciągniesz tyle metrów liny, ile jest odcinków.',
      ],
      ejemplos: 'Dźwigi budowlane, windy, maszt żaglówki, suszarki na pranie i studnie.',
    },
    ruedaEje: {
      nombre: 'Koło i oś',
      resumen: 'Duże koło połączone z cienką osią, które obracają się razem. Mała siła na kole daje dużą siłę na osi.',
      puntos: [
        'To dźwignia, która się kręci: promień koła to ramię siły, a promień osi to ramię ciężaru.',
        'Przełożenie siły = promień koła ÷ promień osi.',
        'Odwrotnie (napęd na oś, by kręcić kołem) zyskuje się prędkość: tak działają koła samochodu.',
      ],
      ejemplos: 'Kierownica samochodu, gałka drzwi, śrubokręt, kołowrót studni, młyn.',
    },
    tornillo: {
      nombre: 'Śruba',
      resumen: 'Równia pochyła nawinięta na walec. Każdy obrót przesuwa ją o mały odcinek: skok gwintu.',
      puntos: [
        'W jednym obrocie twoja ręka zatacza cały okrąg (2π × ramię), a śruba przesuwa się tylko o skok.',
        'Przełożenie siły = 2π × ramię ÷ skok: przy ramieniu 20 cm i skoku 2 mm siła rośnie ponad 600 razy.',
        'Prawdziwe tarcie zjada sporą część i dlatego śruba nie odkręca się sama.',
      ],
      ejemplos: 'Prasy i imadła, podnośniki samochodowe, zakrętki słoików, korkociągi, wkręty do drewna.',
    },
    cuna: {
      nombre: 'Klin',
      resumen: 'Dwie równie pochyłe złożone grzbietami. Zamienia uderzenie w dół na siły na boki, które rozłupują lub tną.',
      puntos: [
        'Im ostrzejszy (mniejszy kąt), tym większa siła na boki przy tym samym uderzeniu.',
        'W zamian musi wejść głębiej, by rozsunąć tyle samo.',
        'Przełożenie siły ≈ długość ÷ grubość klina.',
      ],
      ejemplos: 'Siekiera, nóż, dłuto, gwóźdź, klin do drzwi, dziób statku.',
    },
    engranajes: {
      nombre: 'Koła zębate',
      resumen: 'Koła z zębami, które pchają się ząb po zębie. Przekazują obrót i zmieniają jego prędkość, siłę i kierunek.',
      puntos: [
        'Dwa zazębione koła kręcą się w przeciwne strony.',
        'Przełożenie = zęby koła napędzanego ÷ zęby koła napędzającego: z 12 na 36 zębów kręci się 3 razy wolniej i z 3 razy większą siłą (momentem).',
        'Przy dwóch stopniach przełożenia się mnożą: 3 × 3 = 9 razy wolniej.',
        'Koła na tej samej osi kręcą się razem: tak łączy się stopnie.',
      ],
      ejemplos: 'Zegary, miksery, skrzynie biegów, wiertarki, wiatraki.',
    },
    banda: {
      nombre: 'Przekładnia pasowa',
      resumen: 'Dwa koła pasowe połączone pasem. Przenosi obrót na odległą oś, w tym samym kierunku.',
      puntos: [
        'Pas porusza się tak samo szybko na obu kołach, więc małe robi więcej obrotów.',
        'Przełożenie = promień koła napędzanego ÷ promień napędzającego.',
        'Gdy ciężar się zablokuje, pas się ślizga, zamiast coś zepsuć.',
      ],
      ejemplos: 'Pralki, silniki samochodów (pasek alternatora), wentylatory przemysłowe, tokarki.',
    },
    piston: {
      nombre: 'Korbowód i tłok',
      resumen: 'Korbowód łączy obracający się wał korbowy z tłokiem, który chodzi w górę i w dół. Zamienia obrót w ruch posuwisto-zwrotny lub odwrotnie.',
      puntos: [
        'Przy każdym obrocie tłok pokonuje dwa promienie wykorbienia: to skok.',
        'W silniku wybuch pcha tłok, a korbowód obraca wał korbowy.',
        'Ciężkie koło zamachowe przechowuje rozpęd, by przejść przez martwe punkty (górny i dolny).',
      ],
      ejemplos: 'Silniki samochodów i motocykli, sprężarki, maszyny do szycia, parowóz.',
    },
    leva: {
      nombre: 'Krzywka',
      resumen: 'Część o określonym kształcie (tu mimośrodowa tarcza), która obracając się, pcha popychacz w górę i w dół.',
      puntos: [
        'Kształt krzywki decyduje o ruchu: kiedy podnosi, jak wysoko i jak długo trzyma.',
        'Przy tarczy mimośrodowej popychacz chodzi w górę i w dół o dwa mimośrody.',
        'W silniku krzywki otwierają i zamykają zawory dokładnie we właściwej chwili.',
      ],
      ejemplos: 'Wałek rozrządu silnika, mechaniczne zabawki (automaty), pozytywki, maszyny do szycia.',
    },
    bicicleta: {
      nombre: 'Rower',
      resumen: 'Nogi kręcą pedałami; duża zębatka przekazuje obrót łańcuchem na małą zębatkę tylnego koła.',
      puntos: [
        'Przód 44 i tył 16 zębów: każdy obrót korby daje 44 ÷ 16 = 2,75 obrotu koła.',
        'Przy 60 obrotach korby na minutę i kołach 68 cm jedziesz około 21 km/h.',
        'Przerzutki zakładają większe zębatki pod górę (więcej siły) albo mniejsze dla prędkości.',
        'Rama z trójkątów jest sztywna i lekka.',
      ],
      ejemplos: 'Spróbuj w konstruktorze: zmień zęby tylnej zębatki i zobacz, jak zmieniają się obroty i prędkość.',
    },
    moto: {
      nombre: 'Motocykl',
      resumen: 'Silnik tłokowy obraca wał korbowy; łańcuch przenosi ten obrót na tylne koło.',
      puntos: [
        'Tłok chodzi w górę i w dół; korbowód zamienia ten ruch na obrót wału.',
        'Silnik kręci się bardzo szybko (tu 1500 obr./min) z małą siłą: łańcuch z 15 na 45 zębów zwalnia go 3 razy.',
        'Prawdziwy motocykl ma też skrzynię biegów i sprzęgło między silnikiem a łańcuchem.',
        'Animacja jest zwolniona: w prawdziwym tempie nie dałoby się zobaczyć tłoka.',
      ],
      ejemplos: 'Motocykle, skutery, quady i kosiarki korzystają z tej samej idei.',
    },
  },
  piezas: {
    motor: ['Silnik', 'Daje obrót: wybierasz obroty na minutę i kierunek.'],
    manivela: ['Korba lub pedał', 'Ramię kręcone ręką lub stopą. Też wprawia napęd w ruch.'],
    engranaje: ['Koło zębate', 'Koło z zębami. Zazębia się z innym na swojej warstwie, gdy ich brzegi się stykają, i kręci się w przeciwną stronę.'],
    catarina: ['Zębatka łańcuchowa', 'Koło zębate pod łańcuch, jak przednia i tylna zębatka roweru.'],
    polea: ['Koło pasowe', 'Koło z rowkiem na pas.'],
    rueda: ['Koło', 'Koło z oponą. Może mieć pas albo stać na ziemi razem z innym kołem.'],
    piston: ['Korbowód i tłok', 'Zamienia obrót swojej osi na ruch w górę i w dół.'],
    leva: ['Krzywka', 'Mimośrodowa tarcza, która pcha popychacz w górę i w dół.'],
    helice: ['Śmigło', 'Łopaty, które obracając się, pchają powietrze.'],
    barra: ['Pręt', 'Stała część do ramy lub konstrukcji. Nie obraca się.'],
  },
  enlaces: {
    cadena: ['Łańcuch', 'Łączy dwie zębatki: kręcą się w tę samą stronę, a przełożenie wynika z ich zębów.'],
    banda: ['Pas', 'Łączy dwa koła pasowe lub koła: kręcą się w tę samą stronę, a przełożenie wynika z ich promieni.'],
    suelo: ['Ziemia', 'Dwa koła na tej samej ziemi jadą razem, jak w rowerze.'],
  },
}
