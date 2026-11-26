import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Liczenie w pamięci',
    aritmetica: 'Arytmetyka',
    fracciones: 'Ułamki i proporcje',
    algebra: 'Algebra',
    funciones: 'Funkcje',
    geometria: 'Geometria',
    probabilidad: 'Prawdopodobieństwo i statystyka',
    calculo: 'Analiza matematyczna',
    lineal: 'Algebra liniowa',
    logica: 'Logika i matematyka dyskretna',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Dodawanie i odejmowanie w pamięci',
      teoria: [
        'W pamięci nie liczy się pisemnie: drugą liczbę rozkłada się na setki, dziesiątki i jedności i dodaje po kawałku, od największego do najmniejszego.',
        'Inny sposób to zaokrąglanie: żeby dodać 49, dodaj 50 i odejmij 1. Najważniejsze, żeby nigdy nie trzymać w głowie więcej niż jednej liczby naraz.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Policz w pamięci $67 + 25$.',
        pasos: [{ texto: 'Rozłóż 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Tabliczka mnożenia',
      teoria: [
        'Tabliczka mnożenia to podstawa liczenia w pamięci. Jeśli czegoś nie pamiętasz, odtwórz to z łatwiejszego mnożenia: przez 5 i przez 10 prawie nigdy nie zawodzą.',
        'Rozłóż czynnik: $7 \\times 8$ to $7 \\times 5 + 7 \\times 3$. A dla liczb od 11 do 15: $13 \\times 6$ to $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Policz $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ i $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Sztuczki przy mnożeniu',
      teoria: [
        'Niektóre liczby kryją skróty. Razy 5 to razy 10 i połowa; razy 9 to razy 10 minus raz ta liczba; razy 25 to razy 100 przez 4; razy 99 to razy 100 minus raz ta liczba.',
        'Razy 11 dla liczby dwucyfrowej: dodaje się jej cyfry i wstawia wynik w środek. $36 \\times 11$: $3 + 6 = 9$, więc 396. Jeśli suma przekracza 9, przenosi się 1 do pierwszej cyfry.',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Policz $48 \\times 25$.',
        pasos: [{ texto: 'Razy 100: $4800$.' }, { texto: 'Przez 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Procenty w pamięci',
      teoria: [
        '10% to przesunięcie przecinka o jedno miejsce w lewo, a 50% to połowa. Prawie każdy procent da się złożyć z tych dwóch klocków.',
        '5% to połowa z 10%; 20% to dwa razy 10%; 15% to 10% + 5%; 25% to ćwierć; 75% to 50% + 25%.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'Ile to 15% napiwku od 240?',
        pasos: [{ texto: '10%: $24$. 5%: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Kolejność działań',
      teoria: [
        'Gdy wyrażenie łączy różne działania, nie liczy się go po prostu od lewej do prawej: istnieje umówiona kolejność, żeby każdy otrzymał ten sam wynik.',
        'Najpierw nawiasy, potem potęgi i pierwiastki, następnie mnożenie i dzielenie, a na końcu dodawanie i odejmowanie. Działania tego samego stopnia wykonuje się od lewej do prawej.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Oblicz $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Potęga: $2^2 = 4$.' }, { texto: 'Mnożenie: $4 \\times 4 = 16$.' }, { texto: 'Dodawanie: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Podzielność i liczby pierwsze',
      teoria: [
        'Liczba pierwsza dzieli się bez reszty tylko przez 1 i przez samą siebie: 2, 3, 5, 7, 11… Każdą liczbę całkowitą większą od 1 można zapisać, i to tylko na jeden sposób, jako iloczyn liczb pierwszych.',
        'Z tego rozkładu otrzymuje się największy wspólny dzielnik (wspólne czynniki z najmniejszym wykładnikiem) i najmniejszą wspólną wielokrotność (wszystkie czynniki z największym wykładnikiem).',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Znajdź $\\gcd(12, 18)$ i $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Rozłóż: $12 = 2^2 \\cdot 3$ i $18 = 2 \\cdot 3^2$.' },
          { texto: 'Wspólne z najmniejszym wykładnikiem: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Wszystkie z największym wykładnikiem: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Potęgi i pierwiastki',
      teoria: [
        'Potęga to powtarzane mnożenie: $a^n$ mnoży podstawę $a$ przez siebie $n$ razy. Pierwiastek kwadratowy działa odwrotnie: szuka liczby, która podniesiona do kwadratu daje liczbę pod pierwiastkiem.',
        'Przy tej samej podstawie mnożenie dodaje wykładniki, a dzielenie je odejmuje. Podnoszenie potęgi do potęgi mnoży wykładniki.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Uprość $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Mnożenie dodaje: $x^{5+3} = x^8$.' }, { texto: 'Dzielenie odejmuje: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Notacja wykładnicza',
      teoria: [
        'Służy do zapisywania bardzo dużych lub bardzo małych liczb bez rzędu zer: liczba od 1 do 10 pomnożona przez potęgę 10.',
        'Wykładnik mówi, o ile miejsc przesunął się przecinek: dodatni dla dużych liczb, ujemny dla liczb mniejszych od 1. Przy mnożeniu mnoży się liczby i dodaje wykładniki.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Zapisz $0.00052$ w notacji wykładniczej.',
        pasos: [{ texto: 'Przecinek przesuwa się o 4 miejsca w prawo, do $5.2$.' }, { texto: 'Wykładnik ujemny: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Działania na ułamkach',
      teoria: [
        'Ułamek $\\frac{a}{b}$ to $a$ części całości podzielonej na $b$. Skraca się go, dzieląc licznik i mianownik przez tę samą liczbę.',
        'Żeby dodawać lub odejmować, potrzebny jest wspólny mianownik. Przy mnożeniu licznik mnoży się przez licznik, a mianownik przez mianownik. Przy dzieleniu mnoży się przez odwrotność ułamka.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Oblicz $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Wspólny mianownik 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Dodaj liczniki: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Ułamki dziesiętne',
      teoria: [
        'Ułamek dziesiętny to inny zapis ułamka zwykłego: $\\frac{3}{4}$ to $3 \\div 4 = 0.75$. Ułamki, których mianownik ma tylko czynniki 2 i 5, dają skończone rozwinięcia dziesiętne.',
        'Przy mnożeniu ułamków dziesiętnych mnoży się jak liczby całkowite, a potem odlicza tyle miejsc po przecinku, ile mają razem oba czynniki.',
      ],
      ejemplo: {
        enunciado: 'Oblicz $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'Razem są dwa miejsca po przecinku: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Procenty',
      teoria: [
        'Procent to ułamek o mianowniku 100: 25% to $\\frac{25}{100} = 0.25$. Obliczenie $p$% danej wielkości to pomnożenie jej przez $\\frac{p}{100}$.',
        'Aby zwiększyć o $p$%, mnoży się przez $1 + \\frac{p}{100}$; przy rabacie przez $1 - \\frac{p}{100}$. Wtedy liczy się to w jednym kroku.',
      ],
      formula: 'p\\,\\% \\text{ z } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Płaszcz za 800 ma 15% rabatu. Ile się płaci?',
        pasos: [{ texto: 'Współczynnik: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Proporcje i reguła trzech',
      teoria: [
        'Dwie wielkości są wprost proporcjonalne, jeśli gdy jedna rośnie dwa razy, druga też rośnie dwa razy (więcej zeszytów, więcej pieniędzy). Wtedy ich ilorazy są równe i rozwiązuje się to, mnożąc na krzyż.',
        'Są odwrotnie proporcjonalne, jeśli gdy jedna rośnie dwa razy, druga maleje o połowę (więcej osób, mniej dni). W takim przypadku stały pozostaje iloczyn.',
      ],
      formula: '\\text{prosta: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{odwrotna: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Jeśli 3 kg kosztują 45, ile kosztuje 5 kg?',
        pasos: [{ texto: 'Proporcja prosta: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Wyrażenia algebraiczne',
      teoria: [
        'W algebrze litery oznaczają liczby, które mogą się zmieniać. Wyrażenie takie jak $3x^2 - 2x + 1$ składa się z wyrazów; te z tą samą częścią literową ($5x$ i $-2x$) są podobne i można je dodać.',
        'Rozłożyć na czynniki to zapisać wyrażenie jako iloczyn. Trójmian $x^2 + bx + c$ rozkłada się, szukając dwóch liczb o sumie $b$ i iloczynie $c$.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Rozłóż na czynniki $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Dwie liczby o sumie $-5$ i iloczynie $6$: $-2$ i $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Równania liniowe',
      teoria: [
        'Równanie to równość z niewiadomą. Rozwiązać je, to znaleźć wartość, dla której jest prawdziwe. Złota zasada: co robisz po jednej stronie, zrób też po drugiej.',
        'Wymnaża się nawiasy, zbiera $x$ po jednej stronie, a liczby po drugiej, i na końcu dzieli przez współczynnik przy $x$. Zawsze możesz sprawdzić wynik, podstawiając go.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Rozwiąż $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Wymnóż: $2x + 6 = 5x - 9$.' }, { texto: 'Zbierz: $6 + 9 = 5x - 2x$, czyli $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Równania kwadratowe',
      teoria: [
        'Równanie kwadratowe ma postać $ax^2 + bx + c = 0$ i może mieć dwa, jedno lub żadnego rozwiązania rzeczywistego: to punkty, w których parabola przecina oś x.',
        'Jeśli łatwo je rozłożyć, każdy czynnik przyrównany do zera daje rozwiązanie. Jeśli nie, zawsze działa wzór ogólny; wyróżnik $\\Delta = b^2 - 4ac$ mówi, ile jest rozwiązań.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Rozwiąż $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Rozłóż: $(x - 3)(x + 2) = 0$.' }, { texto: 'Rozwiązania: $x = 3$ i $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Układy równań',
      teoria: [
        'Układ 2×2 to dwa równania z dwiema niewiadomymi; rozwiązaniem jest para $(x, y)$, która spełnia oba naraz: punkt przecięcia dwóch prostych.',
        'Metodą przeciwnych współczynników mnoży się równania tak, żeby jedna niewiadoma zniknęła po dodaniu. Metodą podstawiania wyznacza się jedną niewiadomą i wstawia ją do drugiego równania.',
      ],
      ejemplo: {
        enunciado: 'Rozwiąż $x + y = 7$ i $x - y = 1$.',
        pasos: [{ texto: 'Dodaj oba: $2x = 8$, więc $x = 4$.' }, { texto: 'Podstaw: $4 + y = 7$, więc $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Nierówności',
      teoria: [
        'Nierówność porównuje za pomocą $<$, $>$, $\\le$ lub $\\ge$, a jej rozwiązaniem nie jest jedna liczba, tylko przedział: wszystkie wartości, które ją spełniają.',
        'Rozwiązuje się ją jak równanie, z jedną ważną różnicą: przy mnożeniu lub dzieleniu przez liczbę ujemną znak nierówności się odwraca.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Rozwiąż $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Odejmij 4: $-3x \\ge 6$.' }, { texto: 'Podziel przez $-3$ i odwróć znak: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'Czym jest funkcja',
      teoria: [
        'Funkcja to reguła, która każdemu argumentowi $x$ przyporządkowuje dokładnie jedną wartość $f(x)$. Obliczyć ją, to podstawić za $x$ liczbę.',
        'Dziedzina to dozwolone argumenty: nie dzieli się przez zero, nie ma pierwiastka z liczby ujemnej, a logarytm przyjmuje tylko liczby dodatnie. Złożenie $f(g(x))$ to użycie wyniku jednej funkcji jako argumentu drugiej.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Jeśli $f(x) = 2x + 1$, oblicz $f(3)$.',
        pasos: [{ texto: 'Podstaw: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Funkcja liniowa i nachylenie',
      teoria: [
        'Wykresem funkcji liniowej $y = mx + b$ jest prosta. Współczynnik kierunkowy $m$ mówi, o ile rośnie $y$, gdy $x$ rośnie o jeden; wyraz wolny $b$ to punkt przecięcia z osią y.',
        'Z dwóch punktów nachylenie otrzymuje się, dzieląc zmianę $y$ przez zmianę $x$. Potem podstawia się punkt, żeby wyznaczyć $b$.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Prosta przez $(1, 3)$ i $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, więc $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Funkcja kwadratowa',
      teoria: [
        'Wykresem $y = ax^2 + bx + c$ jest parabola: ramionami do góry, gdy $a > 0$, i w dół, gdy $a < 0$. Jej punkt skrajny to wierzchołek.',
        'Współrzędna $x$ wierzchołka to $-\\frac{b}{2a}$; $y$ otrzymuje się przez podstawienie. Wyróżnik mówi, ile razy parabola przecina oś x: dwa razy, gdy jest dodatni, raz przy zerze, ani razu, gdy jest ujemny.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Wierzchołek $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: wierzchołek $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Funkcja wykładnicza i logarytmy',
      teoria: [
        'W funkcji wykładniczej $b^x$ zmienna jest w wykładniku: rośnie przez mnożenie, a nie dodawanie. Tak rosną procent składany i populacje.',
        'Logarytm to działanie odwrotne: $\\log_b y$ pyta, do jakiej potęgi trzeba podnieść $b$, żeby otrzymać $y$. Logarytm iloczynu to suma logarytmów.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Rozwiąż $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Więc $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Funkcje trygonometryczne',
      teoria: [
        'Sinus i cosinus opisują to, co się powtarza: fale, wahadła, pory roku. Kąty 30°, 45° i 60° mają dokładne wartości, które warto znać.',
        'W matematyce kąty często mierzy się w radianach: 180° to $\\pi$. Okres $\\sin(bx)$ to $\\frac{2\\pi}{b}$: im większe $b$, tym szybciej się powtarza.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Zamień $60^\\circ$ na radiany.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Kąty',
      teoria: [
        'Dwa kąty się dopełniają, gdy razem mają 90°, i są przyległe, gdy razem mają 180°. Trzy kąty każdego trójkąta zawsze sumują się do 180°.',
        'Wielokąt o $n$ bokach można podzielić na $n - 2$ trójkąty, więc jego kąty sumują się do $180° (n - 2)$. Jeśli jest foremny, każdy kąt to ta suma podzielona przez $n$.',
      ],
      formula: '\\text{suma} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Kąt wewnętrzny sześciokąta foremnego.',
        pasos: [{ texto: 'Suma: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Pola i obwody',
      teoria: [
        'Obwód to długość brzegu figury, a pole to powierzchnia, którą zajmuje. Prostokąt ma pole podstawa razy wysokość, a trójkąt połowę tego.',
        'Koło ma pole $\\pi r^2$, a okrąg długość $2\\pi r$. $\\pi$ to w przybliżeniu 3,1416.',
      ],
      formula: 'P_{\\triangle} = \\frac{a \\cdot h}{2} \\qquad P_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Pole koła o promieniu 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Twierdzenie Pitagorasa',
      teoria: [
        'W trójkącie prostokątnym kwadrat przeciwprostokątnej (najdłuższego boku) jest równy sumie kwadratów przyprostokątnych.',
        'Pozwala znaleźć dowolny bok, znając dwa pozostałe, i mierzyć odległości: odległość dwóch punktów na płaszczyźnie to przeciwprostokątna.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Przyprostokątne 6 i 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Objętości',
      teoria: [
        'Objętość mierzy przestrzeń zajmowaną przez bryłę. Graniastosłup i walec mają pole podstawy razy wysokość.',
        'Stożek ma jedną trzecią objętości walca o tej samej podstawie i wysokości, a kula zajmuje $\\frac{4}{3}\\pi r^3$.',
      ],
      formula: 'V_{\\text{walca}} = \\pi r^2 h \\qquad V_{\\text{kuli}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Walec o promieniu 2 i wysokości 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Trygonometria w trójkącie',
      teoria: [
        'W trójkącie prostokątnym każdy kąt ostry łączy dwa boki: sinus to naprzeciwległa przez przeciwprostokątną, cosinus to przyległa przez przeciwprostokątną, a tangens to naprzeciwległa przez przyległą.',
        'Mając jeden bok i jeden kąt, otrzymasz pozostałe boki bez mierzenia: tak oblicza się wysokość budynku z jego cienia.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{nap}}{\\text{przeciw}} \\quad \\cos\\theta = \\frac{\\text{przy}}{\\text{przeciw}} \\quad \\tan\\theta = \\frac{\\text{nap}}{\\text{przy}}',
      ejemplo: {
        enunciado: 'Przeciwprostokątna 10 i kąt 30°: przyprostokątna naprzeciw kąta.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Średnia, mediana i dominanta',
      teoria: [
        'Streszczają zbiór danych jedną liczbą. Średnia to suma podzielona przez liczbę danych. Dominanta to wartość, która powtarza się najczęściej.',
        'Mediana to środkowa wartość po uporządkowaniu; przy parzystej liczbie to średnia dwóch środkowych. Jest mniej wrażliwa na wartości skrajne niż średnia.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Mediana liczb $3, 9, 4, 7$.',
        pasos: [{ texto: 'Uporządkuj: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Prawdopodobieństwo',
      teoria: [
        'Prawdopodobieństwo mierzy, jak możliwe jest zdarzenie, od 0 (niemożliwe) do 1 (pewne). Gdy wszystkie wyniki są jednakowo prawdopodobne, to zdarzenia sprzyjające przez wszystkie możliwe.',
        'Dla dwóch zdarzeń po kolei mnoży się prawdopodobieństwa. Bez zwracania drugie liczenie się zmienia: jest o jeden element mniej.',
      ],
      formula: 'P(A) = \\frac{\\text{sprzyjające}}{\\text{możliwe}}',
      ejemplo: {
        enunciado: 'Prawdopodobieństwo wyrzucenia 6 jedną kostką.',
        pasos: [{ texto: 'Jeden wynik sprzyjający na sześć: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Kombinatoryka',
      teoria: [
        'Liczenie bez wypisywania. $n$ różnych przedmiotów można ustawić na $n!$ sposobów ($n$ silnia). Jeśli wybiera się tylko $k$ i kolejność ma znaczenie, to $n(n-1)\\cdots$ z $k$ czynnikami.',
        'Jeśli kolejność nie ma znaczenia (drużyna, a nie podium), dzieli się przez $k!$ sposobów ustawienia wybranych: to kombinacje.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Dwuosobowe drużyny z 4 osób.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Rozkład normalny',
      teoria: [
        'Wiele pomiarów (wzrost, błędy, oceny) układa się w kształt dzwonu wokół średniej $\\mu$; odchylenie standardowe $\\sigma$ mówi, jak jest szeroki.',
        'Reguła 68-95-99,7: około 68% danych leży w odległości jednego odchylenia od średniej, 95% dwóch i 99,7% trzech. Wynik z mówi, o ile odchyleń dana wartość jest oddalona.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Średnia 100, odchylenie 15: wynik z dla 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Granice',
      teoria: [
        'Granica mówi, do jakiej wartości zbliża się $f(x)$, gdy $x$ zbliża się do liczby, nawet jeśli funkcja nie przyjmuje tam tej wartości. Jeśli funkcja jest ciągła, jak wielomian, wystarczy podstawić.',
        'Jeśli po podstawieniu wychodzi $\\frac{0}{0}$, nie ma jeszcze odpowiedzi: to symbol nieoznaczony. Rozkłada się na czynniki, skraca czynnik dający zero i podstawia ponownie. W nieskończoności decydują wyrazy najwyższego stopnia.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Oblicz $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Podstawienie daje $\\frac{0}{0}$: rozłóż $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Skróć: zostaje $x + 3$.' }, { texto: 'Podstaw: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Pochodne',
      teoria: [
        'Pochodna mierzy, jak szybko zmienia się funkcja: to nachylenie stycznej w każdym punkcie. Jeśli położenie to $f(t)$, jego pochodna to prędkość.',
        'Dla wielomianów wystarczy reguła potęgi: wykładnik przechodzi przed x jako mnożnik i zmniejsza się o jeden. Pochodna sumy to suma pochodnych, a pochodna stałej wynosi zero.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Oblicz pochodną $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Reguły różniczkowania',
      teoria: [
        'Niektóre pochodne warto znać na pamięć: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ i $(\\cos x)\' = -\\sin x$.',
        'Dla iloczynu stosuje się regułę iloczynu, a dla funkcji złożonej regułę łańcuchową: różniczkuje się funkcję zewnętrzną, zostawiając środek bez zmian, i mnoży przez pochodną środka.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Oblicz pochodną $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Zewnątrz: $3(2x + 1)^2$.' }, { texto: 'Wewnątrz: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Całki',
      teoria: [
        'Całkowanie to droga powrotna od różniczkowania: szuka się funkcji $F$, której pochodną jest dana funkcja. Ponieważ stałe znikają przy różniczkowaniu, dodaje się $C$.',
        'Całka oznaczona od $a$ do $b$ mierzy pole (ze znakiem) pod krzywą. Oblicza się ją z funkcji pierwotnej: $F(b) - F(a)$. Żeby sprawdzić całkę, zróżniczkuj wynik.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Oblicz $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Funkcja pierwotna to $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Zastosowania analizy',
      teoria: [
        'W maksimum lub minimum styczna jest pozioma, więc pochodna wynosi zero. Takie punkty nazywa się krytycznymi i tak się optymalizuje: pudełko o największej objętości, najniższy koszt.',
        'Całka oznaczona oblicza pola, przebytą drogę na podstawie prędkości albo wielkości gromadzące się w czasie.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{maks. lub min.}',
      ejemplo: {
        enunciado: 'Gdzie $f(x) = x^2 - 6x + 2$ ma minimum?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Wektory',
      teoria: [
        'Wektor ma długość i kierunek; na płaszczyźnie zapisuje się go dwiema współrzędnymi. Wektory dodaje się i mnoży przez liczbę współrzędna po współrzędnej.',
        'Iloczyn skalarny mnoży współrzędne parami i dodaje: jeśli wynosi zero, wektory są prostopadłe. Długość wektora oblicza się z twierdzenia Pitagorasa.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Iloczyn skalarny $(2, 3)$ i $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Macierze',
      teoria: [
        'Macierz to tabela liczb w wierszach i kolumnach. Dwie macierze tego samego rozmiaru dodaje się element po elemencie.',
        'Przy mnożeniu każdy element wyniku to wiersz pierwszej razy kolumna drugiej: mnoży się po kolei i dodaje. Kolejność ma znaczenie: $AB$ prawie nigdy nie jest równe $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Element (1,1) iloczynu $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Wiersz 1 razy kolumna 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Wyznaczniki',
      teoria: [
        'Wyznacznik to liczba obliczana z macierzy kwadratowej. Jeśli wynosi zero, macierz nie ma odwrotnej, a powiązany układ nie ma jednoznacznego rozwiązania.',
        'Dla macierzy 2×2 to przekątna główna minus druga. Dla 3×3 rozwija się względem wiersza: każdy element razy wyznacznik tego, co zostaje po skreśleniu jego wiersza i kolumny, ze zmiennymi znakami.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Wyznacznik $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Układy równań i macierze',
      teoria: [
        'Układ równań zapisuje się jako $Ax = b$: macierz współczynników razy wektor niewiadomych. Jeśli $\\det A \\neq 0$, rozwiązanie jest jedno.',
        'Wzory Cramera dają je przez wyznaczniki: dla każdej niewiadomej zastępuje się jej kolumnę wektorem $b$ i dzieli przez $\\det A$. Można też użyć odwrotnej: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Rozwiąż $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, więc $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Zdania i tabele prawdy',
      teoria: [
        'Zdanie logiczne jest prawdziwe (1) albo fałszywe (0). Łączy się je spójnikami: nie ($\\lnot$), i ($\\land$), lub ($\\lor$), jeśli… to ($\\rightarrow$) oraz wtedy i tylko wtedy ($\\leftrightarrow$).',
        'Implikacja $p \\rightarrow q$ jest fałszywa tylko wtedy, gdy $p$ jest prawdziwe, a $q$ fałszywe. Tabela prawdy sprawdza wszystkie kombinacje; jeśli wszędzie wychodzi prawda, to tautologia.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Dla $p = 1$ i $q = 0$: ile wynosi $p \\rightarrow q$?',
        pasos: [{ texto: 'Z prawdy wynika fałsz: implikacja jest fałszywa, wynosi $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Zbiory',
      teoria: [
        'Zbiór to kolekcja elementów bez powtórzeń. Suma $A \\cup B$ łączy elementy obu; iloczyn $A \\cap B$ zostawia wspólne.',
        'Licząc sumę, wspólne elementy liczyłoby się dwa razy: dlatego się je odejmuje (zasada włączeń i wyłączeń). Zbiór o $n$ elementach ma $2^n$ podzbiorów.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 osób gra w piłkę nożną, 15 w koszykówkę, a 5 w obie. Ile osób w coś gra?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Systemy liczbowe',
      teoria: [
        'Liczymy w systemie dziesiątkowym, ale komputery używają dwójkowego: tylko cyfr 0 i 1. Każda pozycja to potęga podstawy: 1, 2, 4, 8, 16…',
        'Żeby przejść na dziesiętny, dodaje się wartości pozycji. Żeby przejść na dwójkowy, dzieli się przez 2 raz za razem i czyta reszty od dołu do góry. System szesnastkowy używa liter A–F dla 10–15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Zamień $13$ na system dwójkowy.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'Od dołu do góry: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Ciągi i indukcja',
      teoria: [
        'Indukcja dowodzi, że coś zachodzi dla wszystkich liczb naturalnych: sprawdza się to dla pierwszej i pokazuje, że jeśli zachodzi dla $n$, to także dla $n + 1$. Jak rząd kostek domina.',
        'Tak dowodzi się wzorów, takich jak suma Gaussa czy suma liczb nieparzystych. Ciąg rekurencyjny określa każdy wyraz na podstawie poprzedniego.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Suma od 1 do 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Liczenie w pamięci ćwiczy pamięć roboczą i od razu mówi ci, czy wynik ma sens. Nie chodzi o samą szybkość, tylko o rozkładanie liczb na łatwe kawałki.',
      errores: [
        'Dodawanie pisemne w głowie: gubią się przeniesienia. Idź od dużego do małego.',
        'Zapominanie o wyrównaniu po zaokrągleniu: jeśli dodałeś 50 zamiast 49, odejmij 1.',
        'Mylenie 10 % z dzieleniem przez 100: to dzielenie przez 10.',
      ],
      consejo: 'Mało, ale często: jedna seria dziennie daje więcej niż dziesięć w niedzielę. Zanim sięgniesz po kalkulator, oszacuj wynik w pamięci.',
    },
    aritmetica: {
      intro: 'Arytmetyka to podstawa wszystkiego innego: kolejność działań, liczby pierwsze i potęgi pojawiają się w każdym kolejnym dziale.',
      errores: [
        'Liczenie od lewej do prawej bez kolejności działań: najpierw nawiasy, potem potęgi, potem mnożenie i dzielenie.',
        'Myślenie, że $(-3)^2$ i $-3^2$ to to samo: pierwsze daje 9, a drugie −9.',
        'Dodawanie wykładników przy dodawaniu potęg: $2^3 + 2^2$ to nie $2^5$.',
      ],
      consejo: 'Każdy krok zapisuj w nowej linijce. Gdy się pomylisz, otwórz „Pokaż kroki” i znajdź dokładnie tę linijkę, w której zboczyłeś.',
    },
    fracciones: {
      intro: 'Ułamki zwykłe, dziesiętne i procenty to trzy sposoby zapisania tego samego: części całości. Proporcje przydają się w przepisach, na mapach, przy rabatach i przeliczeniach.',
      errores: [
        'Dodawanie liczników i mianowników: $\\frac{1}{2} + \\frac{1}{3}$ to nie $\\frac{2}{5}$. Znajdź wspólny mianownik.',
        'Dodawanie dwóch rabatów po kolei: 20 %, a potem 10 % to nie 30 %.',
        'Stosowanie proporcji prostej przy odwrotnej: więcej pracowników potrzebuje mniej dni.',
      ],
      consejo: 'Przechodź do postaci, która ci pasuje: procent na ułamek dziesiętny, żeby mnożyć, ułamek zwykły, żeby skracać. I najpierw zapytaj się, czy wynik ma wyjść większy, czy mniejszy.',
    },
    algebra: {
      intro: 'Algebra używa liter, żeby mówić o liczbach, których jeszcze nie znasz. Rozwiązywanie to robienie tego samego po obu stronach równania, aż niewiadoma zostanie sama.',
      errores: [
        'Przenoszenie wyrazu na drugą stronę bez zmiany znaku.',
        'Zapominanie o odwróceniu nierówności przy mnożeniu lub dzieleniu przez liczbę ujemną.',
        'Skreślanie składników w ułamku: w $\\frac{x + 2}{2}$ dwójka się nie skraca.',
      ],
      consejo: 'Sprawdzaj każde rozwiązanie, podstawiając je do wyjściowego równania: jeśli się nie zgadza, w którymś kroku jest błąd.',
    },
    funciones: {
      intro: 'Funkcja opisuje, jak jedna wielkość zależy od drugiej. Czytanie wykresu (gdzie rośnie, gdzie przecina osie, jak szybko rośnie) jest równie ważne jak liczenie wartości.',
      errores: [
        'Mylenie $f(x + 1)$ z $f(x) + 1$.',
        'Zapominanie o dziedzinie: pierwiastki z liczb ujemnych, dzielenie przez zero i logarytmy liczb niedodatnich.',
        'Mieszanie stopni i radianów w funkcjach trygonometrycznych.',
      ],
      consejo: 'Narysuj każdą funkcję przyciskiem „Wypróbuj w narzędziu” i zmieniaj jedną liczbę naraz, żeby zobaczyć, co robi z krzywą.',
    },
    geometria: {
      intro: 'Geometria mierzy kształty i przestrzenie: kąty, pola, objętości i odległości. Twierdzenie Pitagorasa i trygonometria łączą długości z kątami.',
      errores: [
        'Mylenie obwodu (brzegu) z polem (powierzchnią).',
        'Używanie średnicy zamiast promienia w $\\pi r^2$.',
        'Zapominanie o jednostkach kwadratowych i sześciennych: m² dla pól, m³ dla objętości.',
      ],
      consejo: 'Zawsze rób rysunek, nawet odręczny, i zaznacz na nim dane oraz to, czego szukasz.',
    },
    probabilidad: {
      intro: 'Statystyka podsumowuje dane, a prawdopodobieństwo mierzy niepewność. Razem pomagają podejmować decyzje przy niepełnej informacji.',
      errores: [
        'Dodawanie prawdopodobieństw zdarzeń, które mogą zajść jednocześnie.',
        'Zapominanie, że bez zwracania przy drugim losowaniu zmienia się liczba wszystkich elementów.',
        'Używanie permutacji, gdy kolejność nie ma znaczenia, albo kombinacji, gdy ma.',
      ],
      consejo: 'Zanim zaczniesz liczyć, policz, ile jest możliwych wyników, i zdecyduj, czy kolejność ma znaczenie. Szybkie oszacowanie chroni przed niemożliwymi odpowiedziami, jak prawdopodobieństwo większe od 1.',
    },
    calculo: {
      intro: 'Analiza bada zmianę: pochodna mierzy, jak szybko coś się zmienia, a całka, ile się nagromadziło. To język fizyki, ekonomii i inżynierii.',
      errores: [
        'Uznawanie za skończoną granicy, która wychodzi $\\frac{0}{0}$: to symbol nieoznaczony i trzeba uprościć.',
        'Różniczkowanie iloczynu przez mnożenie pochodnych: trzeba użyć reguły iloczynu.',
        'Zapominanie o pomnożeniu przez pochodną funkcji wewnętrznej w regule łańcuchowej.',
      ],
      consejo: 'Sprawdzaj całki, różniczkując wynik, a pochodne, patrząc na nachylenie na wykresie.',
    },
    lineal: {
      intro: 'Algebra liniowa pracuje z wieloma liczbami naraz w wektorach i macierzach. Stoi za grafiką 3D, sztuczną inteligencją i dużymi układami równań.',
      errores: [
        'Mnożenie macierzy element po elemencie: iloczyn to wiersz razy kolumna.',
        'Zakładanie, że $AB = BA$: prawie nigdy tak nie jest.',
        'Zapominanie o zmianie znaków przy rozwijaniu wyznacznika 3×3.',
      ],
      consejo: 'Zapisuj macierze starannie, wyrównane, bez pośpiechu, i sprawdzaj rozwiązanie układu, podstawiając je do wszystkich równań.',
    },
    logica: {
      intro: 'Logika bada, co z czego wynika, a matematyka dyskretna liczy i porządkuje oddzielne obiekty. To podstawy programowania i dowodzenia.',
      errores: [
        'Myślenie, że implikacja z fałszywym poprzednikiem jest fałszywa: jest fałszywa tylko wtedy, gdy poprzednik jest prawdziwy, a następnik fałszywy.',
        'Liczenie dwa razy wspólnych elementów przy łączeniu zbiorów.',
        'Czytanie reszt od góry do dołu przy zamianie na system dwójkowy: czyta się je od dołu do góry.',
      ],
      consejo: 'W razie wątpliwości zrób całą tabelę albo wypisz wszystkie przypadki: w matematyce dyskretnej wyliczenie wszystkiego to dobry sposób sprawdzania.',
    },
  },
}
