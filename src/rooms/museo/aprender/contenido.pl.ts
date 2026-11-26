import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'Starożytność',
    moderna: 'Nowożytność i współczesność',
    patrimonio: 'Dziedzictwo i pamięć',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'Pierwsze cywilizacje',
      teoria: [
        'Około 11 000 lat temu w Żyznym Półksiężycu (między Eufratem i Tygrysem, Nilem i Lewantem) ludzie zaczęli uprawiać ziemię i hodować zwierzęta: powstały wioski, a dzięki nadwyżkom — miasta.',
        'W Mezopotamii Sumerowie wynaleźli pismo klinowe około 3200 r. p.n.e., na glinianych tabliczkach. Babilon pozostawił jeden z pierwszych zbiorów praw — kodeks Hammurabiego.',
        'W Egipcie Nil i jego wylewy utrzymywały królestwo rządzone przez faraonów, z pismem hieroglificznym i piramidami jako grobowcami królów.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego pierwsze cywilizacje powstają nad wielkimi rzekami?',
        pasos: [{ texto: 'Rzeki dają wodę do nawadniania i żyzną ziemię przy każdym wylewie.' }, { texto: 'Więcej jedzenia oznacza więcej ludzi, miasta i zawody inne niż rolnictwo.' }],
      },
      preguntas: [
        { p: 'Który lud wynalazł pismo klinowe?', o: ['Sumerowie', 'Egipcjanie', 'Grecy', 'Fenicjanie'], c: 0 },
        { p: 'Między jakimi rzekami leżała Mezopotamia?', o: ['Eufrat i Tygrys', 'Nil i Jordan', 'Indus i Ganges', 'Dunaj i Ren'], c: 0, x: 'Mezopotamia znaczy „między rzekami”.' },
        { p: 'Czym był kodeks Hammurabiego?', o: ['Jednym z pierwszych spisanych zbiorów praw', 'Egipskim kalendarzem', 'Greckim poematem epickim', 'Mapą Babilonu'], c: 0 },
        { p: 'Po co zbudowano piramidy w Gizie?', o: ['Jako grobowce faraonów', 'Jako greckie świątynie', 'Jako spichlerze', 'Jako rzymskie obserwatoria'], c: 0 },
        { p: 'Jaka zmiana umożliwiła powstanie pierwszych miast?', o: ['Rolnictwo', 'Druk', 'Koło wodne', 'Pieniądz papierowy'], c: 0 },
      ],
      fechas: [
        { t: 'Pierwsze wioski rolnicze w Żyznym Półksiężycu', a: -9000 },
        { t: 'Pismo klinowe w Sumerze', a: -3200 },
        { t: 'Wielka Piramida w Gizie', a: -2560 },
        { t: 'Kodeks Hammurabiego', a: -1754 },
        { t: 'Panowanie Tutanchamona', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'Starożytna Grecja',
      teoria: [
        'Grecja nie była jednym państwem, lecz wieloma niezależnymi miastami-państwami (polis), jak Ateny i Sparta, które łączyły język, bogowie i igrzyska olimpijskie.',
        'Ateny stworzyły demokrację: obywatele mężczyźni głosowali nad prawami na zgromadzeniu (kobiety, niewolnicy i cudzoziemcy byli wykluczeni). Tam myśleli Sokrates, Platon i Arystoteles, twórcy filozofii zachodniej.',
        'Aleksander Wielki, król Macedonii, podbił ziemie od Grecji po Indie i rozpowszechnił kulturę grecką na Wschodzie: epoka hellenistyczna.',
      ],
      ejemplo: {
        enunciado: 'W czym demokracja ateńska przypomina dzisiejszą, a w czym nie?',
        pasos: [{ texto: 'Podobieństwo: nad prawami się głosuje.' }, { texto: 'Różnica: głosowano bezpośrednio i tylko mniejszość mieszkańców.' }],
      },
      preguntas: [
        { p: 'Czym była polis?', o: ['Niezależnym miastem-państwem', 'Świątynią', 'Rodzajem statku', 'Armią'], c: 0 },
        { p: 'Które greckie miasto jest kolebką demokracji?', o: ['Ateny', 'Sparta', 'Troja', 'Korynt'], c: 0 },
        { p: 'Kto był nauczycielem Aleksandra Wielkiego?', o: ['Arystoteles', 'Sokrates', 'Homer', 'Pitagoras'], c: 0 },
        { p: 'Kto NIE mógł głosować w klasycznych Atenach?', o: ['Kobiety, niewolnicy i cudzoziemcy', 'Tylko niewolnicy', 'Żołnierze', 'Osoby po czterdziestce'], c: 0 },
        { p: 'Komu przypisuje się Iliadę i Odyseję?', o: ['Homerowi', 'Platonowi', 'Herodotowi', 'Sofoklesowi'], c: 0 },
      ],
      fechas: [
        { t: 'Pierwsze igrzyska olimpijskie', a: -776 },
        { t: 'Reformy demokratyczne Klejstenesa w Atenach', a: -508 },
        { t: 'Bitwa pod Maratonem', a: -490 },
        { t: 'Śmierć Sokratesa', a: -399 },
        { t: 'Śmierć Aleksandra Wielkiego', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Rzym',
      teoria: [
        'Według legendy Romulus założył Rzym w 753 r. p.n.e. Był królestwem, potem republiką (rządzoną przez konsulów i senat), a od Augusta — cesarstwem.',
        'Rzym zapanował nad całym Morzem Śródziemnym i pozostawił łacinę (matkę hiszpańskiego, francuskiego, włoskiego…), prawo rzymskie, drogi, akwedukty i miasta w całej Europie.',
        'W 395 r. cesarstwo podzieliło się na dwie części. Zachodnie upadło w 476 r.; wschodnie (Bizancjum) przetrwało do 1453 r.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego mówimy, że hiszpański jest językiem romańskim?',
        pasos: [{ texto: 'Pochodzi od łaciny, którą mówili Rzymianie w Hiszpanii.' }, { texto: '„Romański” znaczy „na sposób rzymski”.' }],
      },
      preguntas: [
        { p: 'Kto był pierwszym cesarzem rzymskim?', o: ['August', 'Juliusz Cezar', 'Neron', 'Konstantyn'], c: 0, x: 'Juliusz Cezar był dyktatorem, ale nigdy cesarzem.' },
        { p: 'Jakim językiem mówili Rzymianie?', o: ['Łaciną', 'Greką', 'Włoskim', 'Etruskim'], c: 0 },
        { p: 'Jakie miasto zasypał Wezuwiusz w 79 r.?', o: ['Pompeje', 'Rzym', 'Kartaginę', 'Ateny'], c: 0 },
        { p: 'Który organ miał dużą władzę w Republice Rzymskiej?', o: ['Senat', 'Faraon', 'Zgromadzenie Sparty', 'Parlament angielski'], c: 0 },
        { p: 'Która część cesarstwa przetrwała do 1453 r.?', o: ['Wschodnia (Bizancjum)', 'Zachodnia', 'Hiszpania', 'Żadna'], c: 0 },
      ],
      fechas: [
        { t: 'Legendarne założenie Rzymu', a: -753 },
        { t: 'Powstaje Republika Rzymska', a: -509 },
        { t: 'Zabójstwo Juliusza Cezara', a: -44 },
        { t: 'Wezuwiusz zasypuje Pompeje', a: 79 },
        { t: 'Upadek cesarstwa zachodniorzymskiego', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'Cywilizacje Ameryki',
      teoria: [
        'W Mezoameryce Olmekowie byli jedną z pierwszych złożonych kultur. Po nich przyszli Teotihuacan, Majowie —z własnym pismem, bardzo dokładnym kalendarzem i użyciem zera— oraz w XIV wieku Mexica, którzy założyli Tenochtitlan na wysepce jeziora Texcoco.',
        'W Andach Inkowie zbudowali największe imperium Ameryki, połączone tysiącami kilometrów dróg, ze stolicą w Cuzco i miastami jak Machu Picchu.',
        'Przybycie Europejczyków od 1492 r. przyniosło podbój, epidemie, które zdziesiątkowały ludność, oraz wymianę roślin, zwierząt i kultur między kontynentami.',
      ],
      ejemplo: {
        enunciado: 'Jakie produkty z Ameryki zmieniły jedzenie na świecie?',
        pasos: [{ texto: 'Kukurydza, ziemniak, pomidor, kakao i papryczka chili.' }, { texto: 'Trafiły do Europy, Afryki i Azji w tzw. wymianie kolumbijskiej.' }],
      },
      preguntas: [
        { p: 'Która kultura używała zera i bardzo dokładnego kalendarza?', o: ['Majowie', 'Inkowie', 'Olmekowie', 'Guaraní'], c: 0 },
        { p: 'Gdzie Mexica założyli Tenochtitlan?', o: ['Na wysepce jeziora Texcoco', 'Na półwyspie Jukatan', 'W Andach', 'Nad Pacyfikiem'], c: 0 },
        { p: 'Co było stolicą imperium Inków?', o: ['Cuzco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Który z tych produktów pochodzi z Ameryki?', o: ['Kakao', 'Pszenica', 'Ryż', 'Trzcina cukrowa'], c: 0 },
        { p: 'Co spajało imperium Inków?', o: ['Sieć dróg', 'Wielka żeglowna rzeka', 'Kamienny mur', 'Kolej'], c: 0 },
      ],
      fechas: [
        { t: 'Rozkwit Olmeków', a: -1200 },
        { t: 'Początek klasycznego okresu Majów', a: 250 },
        { t: 'Założenie Tenochtitlanu', a: 1325 },
        { t: 'Budowa Machu Picchu', a: 1450 },
        { t: 'Upadek Tenochtitlanu', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renesans i wielkie odkrycia',
      teoria: [
        'W XV i XVI wieku, najpierw we Włoszech, a potem w całej Europie, ponownie zwrócono się ku Grecji i Rzymowi: humanizm postawił człowieka w centrum. Leonardo da Vinci, Michał Anioł i Rafael to jego wielcy artyści.',
        'Druk Gutenberga (ok. 1450) potanił książki i przyspieszył szerzenie idei, także Lutra, który w 1517 r. zapoczątkował reformację.',
        'Portugalia i Kastylia szukały morskich szlaków do Azji: Kolumb dotarł do Ameryki w 1492 r., a wyprawa Magellana i Elcano opłynęła świat jako pierwsza.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego druk pomógł reformacji?',
        pasos: [{ texto: 'Pisma Lutra drukowano w tysiącach egzemplarzy w kilka tygodni.' }, { texto: 'Wcześniej przepisanie książki ręcznie trwało miesiącami.' }],
      },
      preguntas: [
        { p: 'Kto namalował Mona Lisę?', o: ['Leonardo da Vinci', 'Michał Anioł', 'Rafael', 'Botticelli'], c: 0 },
        { p: 'Który wynalazek Gutenberga zmienił szerzenie wiedzy?', o: ['Druk ruchomą czcionką', 'Teleskop', 'Kompas', 'Zegar mechaniczny'], c: 0 },
        { p: 'Kto zapoczątkował reformację?', o: ['Marcin Luter', 'Jan Kalwin', 'Erazm', 'Henryk VIII'], c: 0 },
        { p: 'Która wyprawa jako pierwsza opłynęła świat?', o: ['Magellana i Elcano', 'Kolumba', 'Vasco da Gamy', 'Marco Polo'], c: 0 },
        { p: 'Co humanizm stawiał w centrum?', o: ['Człowieka', 'Kościół', 'Króla', 'Dziką przyrodę'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg drukuje ruchomą czcionką', a: 1450 },
        { t: 'Upadek Konstantynopola', a: 1453 },
        { t: 'Kolumb dociera do Ameryki', a: 1492 },
        { t: 'Luter ogłasza 95 tez', a: 1517 },
        { t: 'Koniec pierwszej podróży dookoła świata', a: 1522 },
        { t: 'Kopernik ogłasza, że Ziemia krąży wokół Słońca', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'Epoka rewolucji',
      teoria: [
        'Oświecenie (XVIII wiek) broniło rozumu, wolności i trójpodziału władzy przeciw monarchii absolutnej. Jego idee zainspirowały niepodległość Stanów Zjednoczonych (1776) i rewolucję francuską (1789) z hasłem „wolność, równość, braterstwo”.',
        'W latach 1810–1825 niemal cała Ameryka hiszpańska uniezależniła się od Hiszpanii.',
        'W tym samym czasie w Wielkiej Brytanii zaczęła się rewolucja przemysłowa: maszyna parowa, fabryki i kolej zmieniły pracę i miasta.',
      ],
      ejemplo: {
        enunciado: 'Co łączy niepodległość USA i rewolucję francuską?',
        pasos: [{ texto: 'Obie opierają się na ideach oświecenia.' }, { texto: 'Odrzucają absolutną władzę króla i ogłaszają prawa obywateli.' }],
      },
      preguntas: [
        { p: 'Jakie wydarzenie uważa się za początek rewolucji francuskiej?', o: ['Zdobycie Bastylii', 'Koronację Napoleona', 'Bitwę pod Waterloo', 'Śmierć Ludwika XIV'], c: 0 },
        { p: 'Gdzie zaczęła się rewolucja przemysłowa?', o: ['W Wielkiej Brytanii', 'We Francji', 'W USA', 'W Niemczech'], c: 0 },
        { p: 'Kto zaproponował trójpodział władzy?', o: ['Monteskiusz', 'Rousseau', 'Wolter', 'Napoleon'], c: 0 },
        { p: 'Który ruch XVIII wieku bronił rozumu przed tradycją?', o: ['Oświecenie', 'Renesans', 'Romantyzm', 'Kontrreformacja'], c: 0 },
        { p: 'Jaki wynalazek napędzał pierwsze fabryki?', o: ['Maszyna parowa', 'Silnik elektryczny', 'Silnik benzynowy', 'Energia jądrowa'], c: 0 },
      ],
      fechas: [
        { t: 'Watt patentuje maszynę parową', a: 1769 },
        { t: 'Niepodległość Stanów Zjednoczonych', a: 1776 },
        { t: 'Zdobycie Bastylii', a: 1789 },
        { t: 'Grito de Dolores: początek niepodległości Meksyku', a: 1810 },
        { t: 'Brazylia znosi niewolnictwo', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'XX wiek',
      teoria: [
        'Dwie wojny światowe (1914–1918 i 1939–1945) naznaczyły stulecie. Druga, z Holokaustem i bombami atomowymi, doprowadziła do powstania ONZ w 1945 r.',
        'Potem nastała zimna wojna między USA a Związkiem Radzieckim: wyścig zbrojeń i wyścig kosmiczny, który w 1969 r. zaprowadził człowieka na Księżyc. Skończyła się upadkiem muru berlińskiego (1989) i rozpadem ZSRR (1991).',
        'Był to też wiek dekolonizacji Afryki i Azji, praw wyborczych kobiet, praw obywatelskich i narodzin internetu.',
      ],
      ejemplo: {
        enunciado: 'Dlaczego zimną wojnę nazwano „zimną”?',
        pasos: [{ texto: 'Dwa supermocarstwa nigdy nie walczyły ze sobą bezpośrednio.' }, { texto: 'Rywalizowały bronią, szpiegostwem, propagandą i wojnami w innych krajach.' }],
      },
      preguntas: [
        { p: 'Jaką organizację założono w 1945 r., by zapobiec kolejnej wojnie światowej?', o: ['ONZ', 'NATO', 'Unię Europejską', 'Ligę Narodów'], c: 0, x: 'Liga Narodów powstała w 1919 r. i poniosła porażkę.' },
        { p: 'Kto pierwszy stanął na Księżycu?', o: ['Neil Armstrong', 'Jurij Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin pierwszy poleciał w kosmos (1961).' },
        { p: 'Co symbolizował upadek muru berlińskiego?', o: ['Koniec zimnej wojny', 'Początek II wojny światowej', 'Założenie ONZ', 'Lądowanie na Księżycu'], c: 0 },
        { p: 'Co wywołało I wojnę światową?', o: ['Zamach na arcyksięcia Franciszka Ferdynanda', 'Napaść na Polskę', 'Atak na Pearl Harbor', 'Rewolucja rosyjska'], c: 0, x: 'Napaść na Polskę rozpoczęła drugą.' },
        { p: 'Między jakimi mocarstwami toczyła się zimna wojna?', o: ['USA i ZSRR', 'Niemcy i Francja', 'Chiny i Japonia', 'Wielka Brytania i Hiszpania'], c: 0 },
      ],
      fechas: [
        { t: 'Początek rewolucji meksykańskiej', a: 1910 },
        { t: 'Początek I wojny światowej', a: 1914 },
        { t: 'Rewolucja rosyjska', a: 1917 },
        { t: 'Początek II wojny światowej', a: 1939 },
        { t: 'Lądowanie na Księżycu', a: 1969 },
        { t: 'Upadek muru berlińskiego', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Jak powstaje historia',
      teoria: [
        'Historię odtwarza się ze źródeł. Pierwotne pochodzą z danej epoki (list, moneta, zdjęcie, pamiętnik); wtórne to to, co napisano później na ich podstawie (podręcznik, film dokumentalny).',
        'Każde źródło ma autora z własnymi interesami: trzeba pytać, kto je stworzył, kiedy, dla kogo i co przemilcza. Porównywanie wielu źródeł to podstawa warsztatu.',
        'Archeologia bada pozostałości materialne i datuje je metodami takimi jak węgiel 14; muzea je przechowują i objaśniają publiczności.',
      ],
      ejemplo: {
        enunciado: 'Gazeta z 1810 r. opisująca Grito de Dolores — jakie to źródło?',
        pasos: [{ texto: 'Pochodzi z tego samego czasu co wydarzenie.' }, { texto: 'To źródło pierwotne, choć trzeba czytać je z uwzględnieniem jego stronniczości.' }],
      },
      preguntas: [
        { p: 'Które jest źródłem pierwotnym o rewolucji francuskiej?', o: ['List napisany w Paryżu w 1789 r.', 'Dzisiejszy podręcznik', 'Film z 2010 r.', 'Artykuł z Wikipedii'], c: 0 },
        { p: 'Do czego służy węgiel 14?', o: ['Do datowania szczątków organicznych', 'Do czyszczenia obrazów', 'Do tłumaczenia inskrypcji', 'Do mierzenia wysokości budynku'], c: 0 },
        { p: 'Porównywanie źródeł oznacza…', o: ['Sprawdzanie, w czym się zgadzają, a w czym nie', 'Zachowanie najstarszego', 'Przepisanie najdłuższego', 'Odrzucenie tych, które się nie podobają'], c: 0 },
        { p: 'Która dziedzina bada przeszłość przez pozostałości materialne?', o: ['Archeologia', 'Astrologia', 'Geologia', 'Filologia'], c: 0 },
        { p: 'Film dokumentalny o Majach z 2020 r. to źródło…', o: ['Wtórne', 'Pierwotne', 'Archeologiczne', 'Ustne'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mity i bogowie',
      teoria: [
        'Mity to opowieści wyjaśniające pochodzenie świata, bogów i obyczajów ludu. Nie udają historii: przekazują wartości i sposób patrzenia na świat.',
        'Każda kultura miała swój panteon: Zeus i bogowie olimpijscy w Grecji (Jowisz w Rzymie), Ra i Ozyrys w Egipcie, Odyn i Thor u ludów nordyckich, Quetzalcoatl i Huitzilopochtli w Mezoameryce.',
        'Wiele mitów dzieli wspólne motywy: potop, bohater schodzący do krainy umarłych, stworzenie z chaosu.',
      ],
      ejemplo: {
        enunciado: 'Co wyjaśnia mit o Prometeuszu?',
        pasos: [{ texto: 'Prometeusz kradnie bogom ogień, by dać go ludziom.' }, { texto: 'Wyjaśnia pochodzenie techniki i karę za przeciwstawienie się bogom.' }],
      },
      preguntas: [
        { p: 'Kto był królem greckich bogów?', o: ['Zeus', 'Apollo', 'Posejdon', 'Hades'], c: 0 },
        { p: 'Pod jakim imieniem Rzymianie znali Zeusa?', o: ['Jowisz', 'Mars', 'Neptun', 'Saturn'], c: 0 },
        { p: 'Który bóg Mezoameryki był „pierzastym wężem”?', o: ['Quetzalcoatl', 'Tlaloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'Majowie nazywali go Kukulkan.' },
        { p: 'Który bóg nordycki nosi młot?', o: ['Thor', 'Odyn', 'Loki', 'Frejr'], c: 0 },
        { p: 'Czemu służyły mity?', o: ['Wyjaśnianiu świata i przekazywaniu wartości', 'Zapisywaniu dokładnych dat', 'Ściąganiu podatków', 'Spisywaniu praw'], c: 0 },
      ],
    },
  },
}
