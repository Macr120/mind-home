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
    "plana": "Płaska"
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
