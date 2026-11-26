import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Zihinden işlemler',
    aritmetica: 'Aritmetik',
    fracciones: 'Kesirler ve orantı',
    algebra: 'Cebir',
    funciones: 'Fonksiyonlar',
    geometria: 'Geometri',
    probabilidad: 'Olasılık ve istatistik',
    calculo: 'Kalkülüs',
    lineal: 'Lineer cebir',
    logica: 'Mantık ve ayrık matematik',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Zihinden toplama ve çıkarma',
      teoria: [
        'Zihinden hesaplarken alt alta toplama yapılmaz: ikinci sayı yüzler, onlar ve birler olarak parçalanır ve büyükten küçüğe parça parça eklenir.',
        'Bir başka yol yuvarlamaktır: 49 eklemek için 50 ekle ve 1 çıkar. Önemli olan, aynı anda akılda birden fazla sayı tutmamaktır.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: '$67 + 25$ işlemini zihinden yap.',
        pasos: [{ texto: '25’i parçala: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Çarpım tablosu',
      teoria: [
        'Çarpım tablosu zihinden hesaplamanın temelidir. Biri aklına gelmezse kolay olandan yeniden kur: 5’ler ve 10’lar neredeyse hiç şaşmaz.',
        'Çarpanı parçala: $7 \\times 8$, $7 \\times 5 + 7 \\times 3$ demektir. 11’den 15’e kadar olanlarda da $13 \\times 6$, $10 \\times 6 + 3 \\times 6$ eder.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: '$7 \\times 8$ işlemini hesapla.',
        pasos: [{ texto: '$7 \\times 5 = 35$ ve $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Çarpma kısayolları',
      teoria: [
        'Bazı sayılar kısayol saklar. 5 ile çarpmak 10 ile çarpıp yarısını almak; 9 ile çarpmak 10 ile çarpıp sayıyı bir kez çıkarmak; 25 ile çarpmak 100 ile çarpıp 4’e bölmek; 99 ile çarpmak 100 ile çarpıp sayıyı bir kez çıkarmaktır.',
        'İki basamaklı bir sayıyı 11 ile çarparken rakamları toplanır ve sonuç ortaya yazılır. $36 \\times 11$: $3 + 6 = 9$, yani 396. Toplam 9’u geçerse ilk rakama 1 eklenir.',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: '$48 \\times 25$ işlemini hesapla.',
        pasos: [{ texto: '100 ile çarp: $4800$.' }, { texto: '4’e böl: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Zihinden yüzde hesabı',
      teoria: [
        '%10, virgülü bir basamak sola kaydırmaktır; %50 ise yarısıdır. Neredeyse her yüzde bu iki parçayla oluşturulur.',
        '%5, %10’un yarısıdır; %20, %10’un iki katıdır; %15, %10 + %5’tir; %25 dörtte biridir; %75, %50 + %25’tir.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: '240’ın %15’i kadar bahşiş ne kadar eder?',
        pasos: [{ texto: '%10: $24$. %5: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'İşlem önceliği',
      teoria: [
        'Bir ifadede birden fazla işlem varsa, öylece soldan sağa gidilmez: herkesin aynı sonuca ulaşması için üzerinde anlaşılmış bir sıra vardır.',
        'Önce parantezler, sonra üslü ifadeler ve kökler, ardından çarpma ve bölme, en son da toplama ve çıkarma. Aynı düzeydeki işlemlerde soldan sağa ilerlenir.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: '$3 + 4 \\times 2^2$ işlemini hesapla.',
        pasos: [{ texto: 'Üs: $2^2 = 4$.' }, { texto: 'Çarpma: $4 \\times 4 = 16$.' }, { texto: 'Toplama: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Bölünebilme ve asal sayılar',
      teoria: [
        'Asal sayı yalnızca 1’e ve kendisine tam bölünür: 2, 3, 5, 7, 11… 1’den büyük her tam sayı, tek bir şekilde asal sayıların çarpımı olarak yazılabilir.',
        'Bu ayrıştırmadan en büyük ortak bölen (ortak asal çarpanlar, en küçük üsleriyle) ve en küçük ortak kat (tüm asal çarpanlar, en büyük üsleriyle) bulunur.',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: '$\\gcd(12, 18)$ ve $\\operatorname{lcm}(12, 18)$ değerlerini bul.',
        pasos: [
          { texto: 'Ayrıştır: $12 = 2^2 \\cdot 3$ ve $18 = 2 \\cdot 3^2$.' },
          { texto: 'Ortaklar, en küçük üsle: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Hepsi, en büyük üsle: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Üslü ve köklü sayılar',
      teoria: [
        'Üs, tekrarlanan çarpmadır: $a^n$, $a$ tabanını kendisiyle $n$ kez çarpar. Karekök bunun tersini yapar: karesi kök içindeki sayıyı veren sayıyı arar.',
        'Tabanlar aynıysa çarparken üsler toplanır, bölerken çıkarılır. Bir üssün üssü alınırken üsler çarpılır.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: '$\\frac{x^5 \\cdot x^3}{x^2}$ ifadesini sadeleştir.',
        pasos: [{ texto: 'Çarpma toplar: $x^{5+3} = x^8$.' }, { texto: 'Bölme çıkarır: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Bilimsel gösterim',
      teoria: [
        'Çok büyük ya da çok küçük sayıları sıra sıra sıfır yazmadan göstermeye yarar: 1 ile 10 arasında bir sayının 10’un bir kuvvetiyle çarpımı.',
        'Üs, ondalık virgülün kaç basamak kaydığını sayar: sayı büyükse pozitif, 1’den küçükse negatiftir. Çarparken sayılar çarpılır ve üsler toplanır.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: '$0.00052$ sayısını bilimsel gösterimle yaz.',
        pasos: [{ texto: 'Virgül 4 basamak sağa kayarak $5.2$ olur.' }, { texto: 'Negatif üs: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Kesirlerle işlemler',
      teoria: [
        '$\\frac{a}{b}$ kesri, $b$ parçaya bölünmüş bir bütünün $a$ parçasıdır. Pay ve payda aynı sayıya bölünerek sadeleştirilir.',
        'Toplamak ya da çıkarmak için ortak payda gerekir. Çarparken pay ile pay, payda ile payda çarpılır. Bölerken ters çevrilmiş kesirle çarpılır.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: '$\\frac{1}{4} + \\frac{2}{3}$ işlemini hesapla.',
        pasos: [{ texto: 'Ortak payda 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Payları topla: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Ondalık sayılar',
      teoria: [
        'Ondalık sayı, kesrin başka bir yazılışıdır: $\\frac{3}{4}$, $3 \\div 4 = 0.75$ eder. Paydasında yalnızca 2 ve 5 asal çarpanları olan kesirler sonlu ondalık sayı verir.',
        'Ondalık sayılar çarpılırken tam sayıymış gibi çarpılır, sonra iki çarpanın toplam ondalık basamağı kadar basamak ayrılır.',
      ],
      ejemplo: {
        enunciado: '$1.2 \\times 0.3$ işlemini hesapla.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'Toplam iki ondalık basamak var: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Yüzdeler',
      teoria: [
        'Yüzde, paydası 100 olan bir kesirdir: %25, $\\frac{25}{100} = 0.25$ demektir. Bir miktarın %$p$’sini bulmak, onu $\\frac{p}{100}$ ile çarpmaktır.',
        '%$p$ artırmak için $1 + \\frac{p}{100}$ ile, indirim için $1 - \\frac{p}{100}$ ile çarpılır. Böylece hesap tek adımda yapılır.',
      ],
      formula: 'N \\text{ sayısının } \\%p \\text{’si} = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: '800 olan bir montta %15 indirim var. Ne kadar ödenir?',
        pasos: [{ texto: 'Katsayı: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Orantı',
      teoria: [
        'Biri iki katına çıktığında diğeri de iki katına çıkıyorsa iki çokluk doğru orantılıdır (daha çok defter, daha çok para). O zaman oranları eşittir ve içler dışlar çarpımıyla çözülür.',
        'Biri iki katına çıktığında diğeri yarıya iniyorsa ters orantılıdırlar (daha çok kişi, daha az gün). Bu durumda sabit kalan çarpımdır.',
      ],
      formula: '\\text{doğru: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{ters: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: '3 kg 45 ediyorsa 5 kg kaç eder?',
        pasos: [{ texto: 'Doğru orantı: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Cebirsel ifadeler',
      teoria: [
        'Cebirde harfler değişebilen sayıları temsil eder. $3x^2 - 2x + 1$ gibi bir ifadenin terimleri vardır; harf kısmı aynı olanlar ($5x$ ve $-2x$) benzer terimlerdir ve toplanabilir.',
        'Çarpanlara ayırmak, bir ifadeyi çarpım olarak yazmaktır. $x^2 + bx + c$ üç terimlisi, toplamı $b$ ve çarpımı $c$ olan iki sayı bulunarak çarpanlarına ayrılır.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: '$x^2 - 5x + 6$ ifadesini çarpanlarına ayır.',
        pasos: [{ texto: 'Toplamı $-5$, çarpımı $6$ olan iki sayı: $-2$ ve $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Birinci dereceden denklemler',
      teoria: [
        'Denklem, bilinmeyen içeren bir eşitliktir. Çözmek, onu doğru yapan değeri bulmaktır. Altın kural: bir tarafa ne yaparsan diğer tarafa da aynısını yap.',
        'Parantezler açılır, $x$’ler bir tarafta, sayılar diğer tarafta toplanır ve en sonda $x$’in katsayısına bölünür. Yerine koyarak her zaman kontrol edebilirsin.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: '$2(x + 3) = 5x - 9$ denklemini çöz.',
        pasos: [{ texto: 'Parantezi aç: $2x + 6 = 5x - 9$.' }, { texto: 'Topla: $6 + 9 = 5x - 2x$, yani $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'İkinci dereceden denklemler',
      teoria: [
        'İkinci dereceden bir denklem $ax^2 + bx + c = 0$ biçimindedir ve iki, bir ya da hiç gerçek çözümü olmayabilir: bunlar parabolün x eksenini kestiği noktalardır.',
        'Kolayca çarpanlarına ayrılıyorsa, sıfıra eşitlenen her çarpan bir çözüm verir. Ayrılmıyorsa genel formül her zaman işe yarar; diskriminant $\\Delta = b^2 - 4ac$ kaç çözüm olduğunu söyler.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: '$x^2 - x - 6 = 0$ denklemini çöz.',
        pasos: [{ texto: 'Çarpanlara ayır: $(x - 3)(x + 2) = 0$.' }, { texto: 'Çözümler: $x = 3$ ve $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Denklem sistemleri',
      teoria: [
        '2×2 sistem, iki bilinmeyenli iki denklemdir; çözüm, ikisini aynı anda sağlayan $(x, y)$ ikilisidir: iki doğrunun kesiştiği nokta.',
        'Yok etme yönteminde denklemler, toplanınca bir bilinmeyen yok olacak şekilde çarpılır. Yerine koyma yönteminde bir bilinmeyen yalnız bırakılır ve diğer denklemde yerine yazılır.',
      ],
      ejemplo: {
        enunciado: '$x + y = 7$ ve $x - y = 1$ sistemini çöz.',
        pasos: [{ texto: 'İkisini topla: $2x = 8$, yani $x = 4$.' }, { texto: 'Yerine koy: $4 + y = 7$, yani $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Eşitsizlikler',
      teoria: [
        'Eşitsizlik $<$, $>$, $\\le$ ya da $\\ge$ ile karşılaştırır ve çözümü tek bir sayı değil, bir aralıktır: onu sağlayan tüm değerler.',
        'Denklem gibi çözülür, ama önemli bir fark vardır: negatif bir sayıyla çarpıldığında ya da bölündüğünde eşitsizliğin yönü değişir.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: '$-3x + 4 \\ge 10$ eşitsizliğini çöz.',
        pasos: [{ texto: '4 çıkar: $-3x \\ge 6$.' }, { texto: '$-3$’e böl ve yönü değiştir: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'Fonksiyon nedir',
      teoria: [
        'Fonksiyon, her $x$ girdisine tam olarak bir $f(x)$ çıktısı atayan bir kuraldır. Değerini bulmak, $x$ yerine bir sayı koymaktır.',
        'Tanım kümesi izin verilen girdilerdir: sıfıra bölünmez, negatif sayının karekökü alınmaz ve logaritma yalnızca pozitif sayıları kabul eder. Bileşke $f(g(x))$, birinin çıktısını diğerine girdi olarak vermektir.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: '$f(x) = 2x + 1$ ise $f(3)$ değerini bul.',
        pasos: [{ texto: 'Yerine koy: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Doğrusal fonksiyonlar ve eğim',
      teoria: [
        'Doğrusal bir fonksiyon $y = mx + b$ bir doğru çizer. Eğim $m$, $x$ bir birim arttığında $y$’nin ne kadar arttığını söyler; $b$ ise doğrunun y eksenini kestiği yerdir.',
        'İki noktadan eğim, $y$’deki değişim $x$’teki değişime bölünerek bulunur. Sonra bir nokta yerine konarak $b$ bulunur.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: '$(1, 3)$ ve $(3, 7)$ noktalarından geçen doğru.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, yani $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'İkinci dereceden fonksiyonlar',
      teoria: [
        '$y = ax^2 + bx + c$ fonksiyonunun grafiği bir paraboldür: $a > 0$ ise kolları yukarı, $a < 0$ ise aşağı bakar. Uç noktası tepe noktasıdır.',
        'Tepe noktasının $x$’i $-\\frac{b}{2a}$’dır; $y$ yerine koyarak bulunur. Diskriminant, parabolün x eksenini kaç kez kestiğini söyler: pozitifse iki, sıfırsa bir, negatifse hiç.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: '$y = x^2 - 4x + 1$ parabolünün tepe noktası.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: tepe noktası $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Üstel fonksiyonlar ve logaritma',
      teoria: [
        'Üstel bir fonksiyonda $b^x$ değişken üstedir: toplayarak değil, çarparak büyür. Bileşik faiz ve nüfuslar böyle büyür.',
        'Logaritma ters işlemdir: $\\log_b y$, $y$’yi elde etmek için $b$’nin hangi kuvvete yükseltilmesi gerektiğini sorar. Bir çarpımın logaritması, logaritmaların toplamıdır.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: '$2^x = 32$ denklemini çöz.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Yani $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Trigonometrik fonksiyonlar',
      teoria: [
        'Sinüs ve kosinüs tekrar eden şeyleri anlatır: dalgalar, sarkaçlar, mevsimler. 30°, 45° ve 60° açıların bilinmeye değer tam değerleri vardır.',
        'Matematikte açılar çoğunlukla radyanla ölçülür: 180° eşittir $\\pi$. $\\sin(bx)$’in periyodu $\\frac{2\\pi}{b}$’dir: $b$ büyüdükçe daha hızlı tekrar eder.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: '$60^\\circ$’yi radyana çevir.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Açılar',
      teoria: [
        'İki açının toplamı 90° ise tümler, 180° ise bütünlerdir. Her üçgenin üç açısının toplamı her zaman 180°’dir.',
        '$n$ kenarlı bir çokgen $n - 2$ üçgene bölünebilir; bu yüzden açılarının toplamı $180° (n - 2)$’dir. Düzgünse her açı bu toplamın $n$’ye bölümüdür.',
      ],
      formula: '\\text{toplam} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Düzgün altıgenin iç açısı.',
        pasos: [{ texto: 'Toplam: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Alan ve çevre',
      teoria: [
        'Çevre bir şeklin kenarının uzunluğu, alan ise kapladığı yüzeydir. Dikdörtgenin alanı taban çarpı yükseklik, üçgeninki bunun yarısıdır.',
        'Dairenin alanı $\\pi r^2$, çemberin uzunluğu $2\\pi r$’dir. $\\pi$ yaklaşık 3,1416’dır.',
      ],
      formula: 'A_{\\triangle} = \\frac{t \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Yarıçapı 3 olan dairenin alanı.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Pisagor teoremi',
      teoria: [
        'Bir dik üçgende hipotenüsün (en uzun kenarın) karesi, dik kenarların karelerinin toplamına eşittir.',
        'Diğer ikisini bilerek herhangi bir kenarı bulmaya ve uzaklık ölçmeye yarar: düzlemdeki iki nokta arasındaki uzaklık bir hipotenüstür.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Dik kenarlar 6 ve 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Hacimler',
      teoria: [
        'Hacim, bir cismin kapladığı alanı ölçer. Prizma ve silindirin hacmi taban alanı çarpı yüksekliktir.',
        'Koni, aynı taban ve yükseklikteki silindirin hacminin üçte biridir; küre ise $\\frac{4}{3}\\pi r^3$ yer kaplar.',
      ],
      formula: 'V_{\\text{sil}} = \\pi r^2 h \\qquad V_{\\text{küre}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Yarıçapı 2, yüksekliği 5 olan silindir.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Dik üçgende trigonometri',
      teoria: [
        'Bir dik üçgende her dar açı iki kenarı ilişkilendirir: sinüs karşı bölü hipotenüs, kosinüs komşu bölü hipotenüs, tanjant karşı bölü komşudur.',
        'Bir kenar ve bir açıyla diğer kenarlar ölçmeden bulunur: bir binanın yüksekliği gölgesinden böyle hesaplanır.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{karşı}}{\\text{hip}} \\quad \\cos\\theta = \\frac{\\text{komşu}}{\\text{hip}} \\quad \\tan\\theta = \\frac{\\text{karşı}}{\\text{komşu}}',
      ejemplo: {
        enunciado: 'Hipotenüs 10 ve açı 30°: karşı dik kenar.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Ortalama, ortanca ve tepe değer',
      teoria: [
        'Bir veri kümesini tek bir sayıyla özetlerler. Ortalama, toplamın veri sayısına bölümüdür. Tepe değer (mod), en çok tekrar eden değerdir.',
        'Ortanca (medyan), veriler sıralandığında ortadaki değerdir; veri sayısı çiftse ortadaki ikisinin ortalamasıdır. Uç değerlere ortalamadan daha dayanıklıdır.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: '$3, 9, 4, 7$ verilerinin ortancası.',
        pasos: [{ texto: 'Sırala: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Olasılık',
      teoria: [
        'Olasılık, bir olayın ne kadar mümkün olduğunu 0 (imkânsız) ile 1 (kesin) arasında ölçer. Tüm sonuçlar eşit olasılıklıysa istenen durumlar bölü tüm durumlardır.',
        'Art arda iki olay için olasılıklar çarpılır. Çekilen geri konmazsa ikinci sayım değişir: bir eleman eksiktir.',
      ],
      formula: 'P(A) = \\frac{\\text{istenen}}{\\text{tüm}}',
      ejemplo: {
        enunciado: 'Bir zarla 6 gelme olasılığı.',
        pasos: [{ texto: 'Altıda bir istenen durum: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Sayma ve kombinasyon',
      teoria: [
        'Tek tek yazmadan saymak. $n$ farklı nesne $n!$ şekilde sıralanabilir ($n$ faktöriyel). Yalnızca $k$ tanesi seçiliyor ve sıra önemliyse $n(n-1)\\cdots$ şeklinde $k$ çarpan vardır.',
        'Sıra önemli değilse (kürsü değil, takım) seçilenlerin $k!$ sıralanışına bölünür: bunlar kombinasyonlardır.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: '4 kişiden 2 kişilik takımlar.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Normal dağılım',
      teoria: [
        'Pek çok ölçüm (boy, hata, not) ortalama $\\mu$ çevresinde çan biçiminde dağılır; standart sapma $\\sigma$ çanın ne kadar geniş olduğunu söyler.',
        '68-95-99,7 kuralı: verilerin yaklaşık %68’i ortalamadan bir standart sapma, %95’i iki ve %99,7’si üç standart sapma içindedir. z puanı bir değerin kaç standart sapma uzakta olduğunu söyler.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Ortalama 100, standart sapma 15: 130’un z puanı.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Limitler',
      teoria: [
        'Limit, $x$ bir sayıya yaklaşırken $f(x)$ değerinin hangi değere yaklaştığını söyler; fonksiyon orada o değeri almasa bile. Fonksiyon polinom gibi sürekliyse yerine koymak yeterlidir.',
        'Yerine koyunca $\\frac{0}{0}$ çıkıyorsa henüz cevap yoktur: bu bir belirsizliktir. Çarpanlarına ayrılır, sıfır veren çarpan sadeleştirilir ve tekrar yerine konur. Sonsuzda en yüksek dereceli terimler belirleyicidir.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: '$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$ limitini hesapla.',
        pasos: [{ texto: 'Yerine koymak $\\frac{0}{0}$ verir: $x^2 - 9 = (x - 3)(x + 3)$ diye ayır.' }, { texto: 'Sadeleştir: $x + 3$ kalır.' }, { texto: 'Yerine koy: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Türevler',
      teoria: [
        'Türev, bir fonksiyonun ne kadar hızlı değiştiğini ölçer: her noktadaki teğet doğrunun eğimidir. Konum $f(t)$ ise türevi hızdır.',
        'Polinomlar için kuvvet kuralı yeterlidir: üs çarpan olarak başa iner ve bir azalır. Toplamın türevi türevlerin toplamıdır, sabitin türevi sıfırdır.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: '$f(x) = 4x^3 - 2x + 7$ fonksiyonunun türevini al.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Türev alma kuralları',
      teoria: [
        'Bazı türevleri ezbere bilmek işe yarar: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ ve $(\\cos x)\' = -\\sin x$.',
        'Çarpım için çarpım kuralı, iç içe fonksiyonlar için zincir kuralı kullanılır: dıştakinin türevi içi aynen bırakılarak alınır ve içtekinin türeviyle çarpılır.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: '$f(x) = (2x + 1)^3$ fonksiyonunun türevini al.',
        pasos: [{ texto: 'Dış: $3(2x + 1)^2$.' }, { texto: 'İç: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'İntegraller',
      teoria: [
        'İntegral almak türevin tersidir: türevi elimizdeki fonksiyon olan bir $F$ fonksiyonu aranır. Türev alınca sabitler kaybolduğu için bir $C$ eklenir.',
        '$a$ ile $b$ arasındaki belirli integral, eğrinin altındaki (işaretli) alanı ölçer. Bir ilkel fonksiyonla hesaplanır: $F(b) - F(a)$. Bir integrali kontrol etmek için sonucun türevini al.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: '$\\int_0^2 3x^2\\,dx$ integralini hesapla.',
        pasos: [{ texto: 'Bir ilkel fonksiyon: $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Kalkülüsün uygulamaları',
      teoria: [
        'Maksimum veya minimumda teğet yataydır, yani türev sıfırdır. Bu noktalara kritik nokta denir ve optimizasyon böyle yapılır: en büyük hacimli kutu, en düşük maliyet.',
        'Belirli integral alanları, hızdan yola çıkarak alınan yolu veya zamanla biriken miktarları hesaplar.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{maks. veya min.}',
      ejemplo: {
        enunciado: '$f(x) = x^2 - 6x + 2$ minimumunu nerede alır?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vektörler',
      teoria: [
        'Bir vektörün büyüklüğü ve yönü vardır; düzlemde iki bileşenle yazılır. Vektörler bileşen bileşen toplanır ve bir sayıyla çarpılır.',
        'İç çarpım bileşenleri karşılıklı çarpıp toplar: sıfır çıkarsa vektörler diktir. Büyüklük vektörün uzunluğudur ve Pisagor teoremiyle hesaplanır.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: '$(2, 3)$ ve $(4, -1)$ vektörlerinin iç çarpımı.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrisler',
      teoria: [
        'Matris, satır ve sütunlardan oluşan bir sayı tablosudur. Aynı boyuttaki iki matris eleman eleman toplanır.',
        'Çarparken sonucun her elemanı birincinin bir satırı çarpı ikincinin bir sütunudur: sırayla çarpılır ve toplanır. Sıra önemlidir: $AB$ neredeyse hiçbir zaman $BA$ ile eşit değildir.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: '$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$ çarpımının (1,1) elemanı.',
        pasos: [{ texto: '1. satır çarpı 1. sütun: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinantlar',
      teoria: [
        'Determinant, kare bir matristen hesaplanan bir sayıdır. Sıfırsa matrisin tersi yoktur ve ilgili sistemin tek bir çözümü yoktur.',
        '2×2 matriste ana köşegen eksi diğer köşegendir. 3×3 matriste bir satıra göre açılır: her eleman, satırı ve sütunu silindikten sonra kalanın determinantıyla çarpılır ve işaretler değişir.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: '$\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$ matrisinin determinantı.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Matrislerle sistemler',
      teoria: [
        'Bir denklem sistemi $Ax = b$ biçiminde yazılır: katsayılar matrisi çarpı bilinmeyenler vektörü. $\\det A \\neq 0$ ise tek bir çözüm vardır.',
        'Cramer kuralı bunu determinantlarla verir: her bilinmeyen için sütunu $b$ ile değiştirilir ve $\\det A$ ile bölünür. Ters matris de kullanılabilir: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: '$x + y = 5$, $x - y = 1$ sistemini çöz.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, dolayısıyla $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Önermeler ve doğruluk tabloları',
      teoria: [
        'Önerme, doğru (1) ya da yanlış (0) olan bir ifadedir. Bağlaçlarla birleştirilir: değil ($\\lnot$), ve ($\\land$), veya ($\\lor$), ise ($\\rightarrow$) ve ancak ve ancak ($\\leftrightarrow$).',
        '$p \\rightarrow q$ koşullu önermesi yalnızca $p$ doğru ve $q$ yanlışken yanlıştır. Doğruluk tablosu tüm kombinasyonları dener; hepsinde doğru çıkarsa totolojidir.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: '$p = 1$ ve $q = 0$ iken $p \\rightarrow q$ kaçtır?',
        pasos: [{ texto: 'Doğrudan yanlış çıkıyor: koşullu önerme yanlıştır, değeri $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Kümeler',
      teoria: [
        'Küme, tekrarsız elemanlardan oluşan bir topluluktur. Birleşim $A \\cup B$ ikisinin elemanlarını bir araya getirir; kesişim $A \\cap B$ ortak olanları tutar.',
        'Bir birleşimi sayarken ortak elemanlar iki kez sayılırdı: bu yüzden çıkarılırlar (içerme-dışlama ilkesi). $n$ elemanlı bir kümenin $2^n$ alt kümesi vardır.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 kişi futbol, 15 kişi basketbol oynuyor ve 5 kişi ikisini de oynuyor. Kaç kişi bir şey oynuyor?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Sayı tabanları',
      teoria: [
        'Biz onluk tabanda sayarız, bilgisayarlar ise ikilik tabanı kullanır: yalnızca 0 ve 1 rakamları. Her basamak tabanın bir kuvvetidir: 1, 2, 4, 8, 16…',
        'Onluğa çevirmek için basamak değerleri toplanır. İkiliğe çevirmek için tekrar tekrar 2\'ye bölünür ve kalanlar aşağıdan yukarıya okunur. Onaltılık taban (16) 10–15 için A–F harflerini kullanır.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: '$13$ sayısını ikilik tabana çevir.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'Aşağıdan yukarıya: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Diziler ve tümevarım',
      teoria: [
        'Tümevarım, bir şeyin tüm doğal sayılar için geçerli olduğunu kanıtlar: önce ilk sayı için doğrulanır, sonra $n$ için geçerliyse $n + 1$ için de geçerli olduğu gösterilir. Sıra sıra dizilmiş domino taşları gibi.',
        'Gauss toplamı veya tek sayıların toplamı gibi formüller böyle kanıtlanır. Özyinelemeli bir dizi her terimi bir öncekinden tanımlar.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: '1\'den 10\'a kadar toplam.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Zihinden işlem çalışma belleğini güçlendirir ve bir sonucun mantıklı olup olmadığını hemen söyler. Mesele sadece hız değil, sayıları kolay parçalara bölmektir.',
      errores: [
        'Kafadan alt alta toplamak: eldeler kaybolur. Büyükten küçüğe git.',
        'Yuvarladıktan sonra düzeltmeyi unutmak: 49 yerine 50 eklediysen 1 çıkar.',
        '%10\'u 100\'e bölmekle karıştırmak: 10\'a bölmektir.',
      ],
      consejo: 'Az ama sık: günde bir tur, pazar günü on turdan daha değerlidir. Hesap makinesini kullanmadan önce sonucu kafadan tahmin et.',
    },
    aritmetica: {
      intro: 'Aritmetik her şeyin temelidir: işlem sırası, asal sayılar ve üslü sayılar sonraki her ünitede karşına çıkar.',
      errores: [
        'İşlem önceliğine uymadan soldan sağa hesaplamak: önce parantezler, sonra üsler, ardından çarpma ve bölme.',
        '$(-3)^2$ ile $-3^2$ aynı sanmak: ilki 9, ikincisi −9 eder.',
        'Üslü sayıları toplarken üsleri toplamak: $2^3 + 2^2$, $2^5$ değildir.',
      ],
      consejo: 'Her adımı yeni bir satıra yaz. Yanlış yaptığında «Adımları göster»i aç ve yoldan çıktığın satırı bul.',
    },
    fracciones: {
      intro: 'Kesirler, ondalık sayılar ve yüzdeler aynı şeyi yazmanın üç yoludur: bir bütünün parçası. Oranlar tariflerde, haritalarda, indirimlerde ve dönüşümlerde kullanılır.',
      errores: [
        'Payları ve paydaları toplamak: $\\frac{1}{2} + \\frac{1}{3}$, $\\frac{2}{5}$ değildir. Ortak paydayı bul.',
        'Art arda iki indirimi toplamak: önce %20 sonra %10, %30 etmez.',
        'Ters orantıda doğru orantı kullanmak: daha çok işçi daha az günde bitirir.',
      ],
      consejo: 'İşine gelen biçime geç: çarpmak için yüzdeyi ondalığa, sadeleştirmek için kesre. Ve önce sonucun daha büyük mü daha küçük mü çıkması gerektiğini kendine sor.',
    },
    algebra: {
      intro: 'Cebir, henüz bilmediğin sayılardan söz etmek için harfler kullanır. Denklem çözmek, bilinmeyen yalnız kalana kadar iki tarafa da aynı işlemi yapmaktır.',
      errores: [
        'Bir terimi karşı tarafa işaretini değiştirmeden geçirmek.',
        'Negatif bir sayıyla çarparken ya da bölerken eşitsizliğin yönünü çevirmeyi unutmak.',
        'Kesirde toplananları sadeleştirmek: $\\frac{x + 2}{2}$ ifadesinde 2 sadeleşmez.',
      ],
      consejo: 'Her çözümü ilk denklemde yerine koyarak kontrol et: tutmuyorsa bir adımda hata vardır.',
    },
    funciones: {
      intro: 'Fonksiyon, bir niceliğin başka birine nasıl bağlı olduğunu anlatır. Grafiğini okumak (nerede arttığı, eksenleri nerede kestiği, ne kadar hızlı büyüdüğü) onu hesaplamak kadar önemlidir.',
      errores: [
        '$f(x + 1)$ ile $f(x) + 1$\'i karıştırmak.',
        'Tanım kümesini unutmak: negatiflerin karekökü, sıfıra bölme ve pozitif olmayan sayıların logaritması.',
        'Trigonometrik fonksiyonlarda derece ile radyanı karıştırmak.',
      ],
      consejo: 'Her fonksiyonu «Araçta dene» ile çiz ve eğriye ne yaptığını görmek için bir seferde yalnızca bir sayıyı değiştir.',
    },
    geometria: {
      intro: 'Geometri şekilleri ve uzayı ölçer: açılar, alanlar, hacimler ve uzaklıklar. Pisagor ve trigonometri uzunlukları açılara bağlar.',
      errores: [
        'Çevreyi (kenarı) alanla (yüzeyle) karıştırmak.',
        '$\\pi r^2$ içinde yarıçap yerine çapı kullanmak.',
        'Kare ve küp birimleri unutmak: alanlar için m², hacimler için m³.',
      ],
      consejo: 'Elle bile olsa her zaman bir çizim yap ve üzerine verileri ve aradığın şeyi işaretle.',
    },
    probabilidad: {
      intro: 'İstatistik verileri özetler, olasılık da belirsizliği ölçer. Birlikte, eksik bilgiyle karar vermeye yardım ederler.',
      errores: [
        'Aynı anda gerçekleşebilecek olayların olasılıklarını toplamak.',
        'Geri koymadan çekişte ikinci çekilişte toplamın değiştiğini unutmak.',
        'Sıra önemli değilken permütasyon, önemliyken kombinasyon kullanmak.',
      ],
      consejo: 'Hesaplamadan önce kaç sonuç mümkün olduğunu say ve sıranın önemli olup olmadığına karar ver. Hızlı bir tahmin, 1\'den büyük bir olasılık gibi imkânsız cevapları önler.',
    },
    calculo: {
      intro: 'Kalkülüs değişimi inceler: türev bir şeyin ne kadar hızlı değiştiğini, integral de ne kadar biriktiğini ölçer. Fiziğin, ekonominin ve mühendisliğin dilidir.',
      errores: [
        '$\\frac{0}{0}$ çıkan bir limiti bitmiş saymak: bu bir belirsizliktir, sadeleştirmek gerekir.',
        'Bir çarpımın türevini türevleri çarparak almak: çarpım kuralı kullanılır.',
        'Zincir kuralında içtekinin türeviyle çarpmayı unutmak.',
      ],
      consejo: 'İntegrallerini sonucun türevini alarak, türevlerini de grafikteki eğime bakarak kontrol et.',
    },
    lineal: {
      intro: 'Lineer cebir, vektörler ve matrislerde aynı anda birçok sayıyla çalışır. 3B grafiklerin, yapay zekânın ve büyük denklem sistemlerinin arkasında o vardır.',
      errores: [
        'Matrisleri eleman eleman çarpmak: çarpım satır çarpı sütundur.',
        '$AB = BA$ olduğunu varsaymak: neredeyse hiçbir zaman doğru değildir.',
        '3×3 bir determinantı açarken işaretleri değiştirmeyi unutmak.',
      ],
      consejo: 'Matrisleri hizalı ve acele etmeden yaz; bir sistemin çözümünü tüm denklemlerde yerine koyarak kontrol et.',
    },
    logica: {
      intro: 'Mantık neyin neden çıktığını, ayrık matematik de ayrı nesneleri saymayı ve düzenlemeyi inceler. Programlamanın ve ispatların temelidirler.',
      errores: [
        'Öncülü yanlış olan bir koşullu önermenin yanlış olduğunu sanmak: yalnızca öncül doğru ve sonuç yanlışken yanlıştır.',
        'Kümeleri birleştirirken ortak elemanları iki kez saymak.',
        'İkili tabana çevirirken kalanları yukarıdan aşağı okumak: aşağıdan yukarı okunurlar.',
      ],
      consejo: 'Şüphedeysen tablonun tamamını yap ya da tüm durumları yaz: ayrık matematikte hepsini saymak geçerli bir kontrol yoludur.',
    },
  },
}
