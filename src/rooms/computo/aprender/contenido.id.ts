import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Berhitung cepat',
    aritmetica: 'Aritmetika',
    fracciones: 'Pecahan dan perbandingan',
    algebra: 'Aljabar',
    funciones: 'Fungsi',
    geometria: 'Geometri',
    probabilidad: 'Peluang dan statistika',
    calculo: 'Kalkulus',
    lineal: 'Aljabar linear',
    logica: 'Logika dan matematika diskret',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Menjumlah dan mengurang di luar kepala',
      teoria: [
        'Di luar kepala kita tidak menjumlah bersusun: bilangan kedua diuraikan menjadi ratusan, puluhan, dan satuan, lalu dijumlahkan sebagian demi sebagian, dari yang besar ke yang kecil.',
        'Trik lain adalah membulatkan: untuk menambah 49, tambahkan 50 lalu kurangi 1. Yang penting, jangan pernah mengingat lebih dari satu bilangan sekaligus.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Hitung $67 + 25$ di luar kepala.',
        pasos: [{ texto: 'Uraikan 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Tabel perkalian',
      teoria: [
        'Tabel perkalian adalah dasar dari semua hitungan di luar kepala. Kalau ada yang lupa, susun lagi dari yang mudah: perkalian 5 dan 10 hampir tidak pernah meleset.',
        'Pecah faktornya: $7 \\times 8$ sama dengan $7 \\times 5 + 7 \\times 3$. Untuk 11 sampai 15, $13 \\times 6$ sama dengan $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Hitung $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ dan $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Trik perkalian',
      teoria: [
        'Beberapa bilangan menyimpan jalan pintas. Kali 5 adalah kali 10 lalu dibagi dua; kali 9 adalah kali 10 dikurangi bilangan itu sekali; kali 25 adalah kali 100 dibagi 4; kali 99 adalah kali 100 dikurangi bilangan itu sekali.',
        'Kali 11 untuk bilangan dua angka: jumlahkan kedua angkanya dan taruh hasilnya di tengah. $36 \\times 11$: $3 + 6 = 9$, jadi 396. Jika jumlahnya lebih dari 9, tambahkan 1 ke angka pertama.',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Hitung $48 \\times 25$.',
        pasos: [{ texto: 'Kali 100: $4800$.' }, { texto: 'Bagi 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Persen di luar kepala',
      teoria: [
        '10% berarti menggeser koma desimal satu tempat ke kiri, dan 50% adalah setengahnya. Hampir semua persen bisa disusun dari dua bagian itu.',
        '5% adalah setengah dari 10%; 20% adalah dua kali 10%; 15% adalah 10% + 5%; 25% adalah seperempat; 75% adalah 50% + 25%.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'Berapa tip 15% dari 240?',
        pasos: [{ texto: '10%: $24$. 5%: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Urutan operasi hitung',
      teoria: [
        'Jika sebuah ekspresi mencampur beberapa operasi, kita tidak sekadar menghitung dari kiri ke kanan: ada urutan yang disepakati agar semua orang mendapat hasil yang sama.',
        'Pertama tanda kurung, lalu pangkat dan akar, kemudian perkalian dan pembagian, dan terakhir penjumlahan dan pengurangan. Untuk operasi yang setingkat, kerjakan dari kiri ke kanan.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Hitung $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Pangkat: $2^2 = 4$.' }, { texto: 'Perkalian: $4 \\times 4 = 16$.' }, { texto: 'Penjumlahan: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Keterbagian dan bilangan prima',
      teoria: [
        'Bilangan prima hanya habis dibagi 1 dan dirinya sendiri: 2, 3, 5, 7, 11… Setiap bilangan bulat lebih dari 1 dapat ditulis, dengan satu cara saja, sebagai hasil kali bilangan prima.',
        'Dari faktorisasi itu didapat faktor persekutuan terbesar (faktor prima yang sama dengan pangkat terkecil) dan kelipatan persekutuan terkecil (semua faktor prima dengan pangkat terbesar).',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Cari $\\gcd(12, 18)$ dan $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Uraikan: $12 = 2^2 \\cdot 3$ dan $18 = 2 \\cdot 3^2$.' },
          { texto: 'Yang sama, pangkat terkecil: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Semuanya, pangkat terbesar: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Pangkat dan akar',
      teoria: [
        'Pangkat adalah perkalian berulang: $a^n$ mengalikan bilangan pokok $a$ dengan dirinya sendiri sebanyak $n$ kali. Akar kuadrat melakukan kebalikannya: mencari bilangan yang jika dikuadratkan menghasilkan bilangan di dalam akar.',
        'Dengan bilangan pokok yang sama, perkalian menjumlahkan pangkat dan pembagian menguranginya. Memangkatkan pangkat mengalikan pangkatnya.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Sederhanakan $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Perkalian menjumlahkan: $x^{5+3} = x^8$.' }, { texto: 'Pembagian mengurangkan: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Notasi ilmiah',
      teoria: [
        'Notasi ini dipakai untuk menulis bilangan yang sangat besar atau sangat kecil tanpa deretan nol: bilangan antara 1 dan 10 dikalikan pangkat dari 10.',
        'Pangkatnya menghitung berapa tempat koma desimal bergeser: positif jika bilangannya besar, negatif jika kurang dari 1. Saat mengalikan, kalikan bilangannya dan jumlahkan pangkatnya.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Tulis $0.00052$ dalam notasi ilmiah.',
        pasos: [{ texto: 'Koma bergeser 4 tempat ke kanan menjadi $5.2$.' }, { texto: 'Pangkat negatif: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Operasi pecahan',
      teoria: [
        'Pecahan $\\frac{a}{b}$ berarti $a$ bagian dari satu utuh yang dibagi menjadi $b$. Pecahan disederhanakan dengan membagi pembilang dan penyebut dengan bilangan yang sama.',
        'Untuk menjumlahkan atau mengurangkan diperlukan penyebut yang sama. Untuk mengalikan, pembilang kali pembilang dan penyebut kali penyebut. Untuk membagi, kalikan dengan pecahan yang dibalik.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Hitung $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Penyebut sama 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Jumlahkan pembilangnya: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Bilangan desimal',
      teoria: [
        'Desimal adalah cara lain menulis pecahan: $\\frac{3}{4}$ sama dengan $3 \\div 4 = 0.75$. Pecahan yang penyebutnya hanya punya faktor prima 2 dan 5 menghasilkan desimal berhingga.',
        'Untuk mengalikan desimal, kalikan seperti bilangan bulat, lalu beri angka di belakang koma sebanyak jumlah angka desimal kedua faktor.',
      ],
      ejemplo: {
        enunciado: 'Hitung $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'Totalnya ada dua angka desimal: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Persen',
      teoria: [
        'Persen adalah pecahan berpenyebut 100: 25% sama dengan $\\frac{25}{100} = 0.25$. Menghitung $p$% dari suatu jumlah berarti mengalikannya dengan $\\frac{p}{100}$.',
        'Untuk menaikkan $p$%, kalikan dengan $1 + \\frac{p}{100}$; untuk diskon, dengan $1 - \\frac{p}{100}$. Dengan begitu cukup satu langkah.',
      ],
      formula: 'p\\,\\% \\text{ dari } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Mantel seharga 800 didiskon 15%. Berapa yang dibayar?',
        pasos: [{ texto: 'Faktor: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Perbandingan',
      teoria: [
        'Dua besaran berbanding senilai jika satu menjadi dua kali lipat saat yang lain dua kali lipat (lebih banyak buku, lebih banyak uang). Maka perbandingannya sama dan diselesaikan dengan perkalian silang.',
        'Keduanya berbanding berbalik nilai jika satu menjadi setengah saat yang lain dua kali lipat (lebih banyak orang, lebih sedikit hari). Dalam hal ini yang tetap adalah hasil kalinya.',
      ],
      formula: '\\text{senilai: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{berbalik: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Jika 3 kg harganya 45, berapa harga 5 kg?',
        pasos: [{ texto: 'Senilai: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Bentuk aljabar',
      teoria: [
        'Dalam aljabar, huruf mewakili bilangan yang bisa berubah. Bentuk seperti $3x^2 - 2x + 1$ terdiri atas suku-suku; suku dengan variabel yang sama ($5x$ dan $-2x$) disebut suku sejenis dan bisa dijumlahkan.',
        'Memfaktorkan berarti menulis suatu bentuk sebagai hasil kali. Trinomial $x^2 + bx + c$ difaktorkan dengan mencari dua bilangan yang jumlahnya $b$ dan hasil kalinya $c$.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Faktorkan $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Dua bilangan yang jumlahnya $-5$ dan hasil kalinya $6$: $-2$ dan $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Persamaan linear',
      teoria: [
        'Persamaan adalah kesamaan yang memuat variabel. Menyelesaikannya berarti mencari nilai yang membuatnya benar. Aturan emasnya: apa pun yang kamu lakukan di satu ruas, lakukan juga di ruas lain.',
        'Uraikan tanda kurung, kumpulkan $x$ di satu ruas dan bilangan di ruas lain, lalu bagi dengan koefisien $x$. Kamu selalu bisa memeriksa dengan substitusi.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Selesaikan $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Uraikan: $2x + 6 = 5x - 9$.' }, { texto: 'Kumpulkan: $6 + 9 = 5x - 2x$, jadi $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Persamaan kuadrat',
      teoria: [
        'Persamaan kuadrat berbentuk $ax^2 + bx + c = 0$ dan bisa punya dua, satu, atau tidak punya penyelesaian real: itulah titik-titik tempat parabola memotong sumbu x.',
        'Jika mudah difaktorkan, setiap faktor yang disamakan dengan nol memberi satu penyelesaian. Jika tidak, rumus abc selalu berhasil; diskriminan $\\Delta = b^2 - 4ac$ menunjukkan banyaknya penyelesaian.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Selesaikan $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Faktorkan: $(x - 3)(x + 2) = 0$.' }, { texto: 'Penyelesaian: $x = 3$ dan $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Sistem persamaan',
      teoria: [
        'Sistem 2×2 terdiri atas dua persamaan dengan dua variabel; penyelesaiannya adalah pasangan $(x, y)$ yang memenuhi keduanya sekaligus: titik potong dua garis.',
        'Dengan eliminasi, persamaan dikalikan agar satu variabel hilang saat dijumlahkan. Dengan substitusi, satu variabel dinyatakan dalam variabel lain lalu dimasukkan ke persamaan yang satunya.',
      ],
      ejemplo: {
        enunciado: 'Selesaikan $x + y = 7$ dan $x - y = 1$.',
        pasos: [{ texto: 'Jumlahkan keduanya: $2x = 8$, jadi $x = 4$.' }, { texto: 'Substitusi: $4 + y = 7$, jadi $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Pertidaksamaan',
      teoria: [
        'Pertidaksamaan membandingkan dengan $<$, $>$, $\\le$, atau $\\ge$, dan penyelesaiannya bukan satu bilangan melainkan sebuah selang: semua nilai yang memenuhinya.',
        'Cara menyelesaikannya seperti persamaan, dengan satu perbedaan penting: saat mengalikan atau membagi dengan bilangan negatif, tanda pertidaksamaan berbalik arah.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Selesaikan $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Kurangi 4: $-3x \\ge 6$.' }, { texto: 'Bagi dengan $-3$ dan balik tandanya: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'Apa itu fungsi',
      teoria: [
        'Fungsi adalah aturan yang memasangkan setiap masukan $x$ dengan tepat satu keluaran $f(x)$. Menghitungnya berarti mengganti $x$ dengan sebuah bilangan.',
        'Domain adalah masukan yang diperbolehkan: tidak boleh membagi dengan nol, tidak ada akar kuadrat dari bilangan negatif, dan logaritma hanya menerima bilangan positif. Komposisi $f(g(x))$ berarti memakai keluaran satu fungsi sebagai masukan fungsi lain.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Jika $f(x) = 2x + 1$, hitung $f(3)$.',
        pasos: [{ texto: 'Substitusi: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Fungsi linear dan kemiringan',
      teoria: [
        'Grafik fungsi linear $y = mx + b$ berupa garis lurus. Kemiringan $m$ menunjukkan berapa $y$ naik setiap $x$ bertambah satu; $b$ adalah titik potong dengan sumbu y.',
        'Dari dua titik, kemiringan didapat dengan membagi perubahan $y$ dengan perubahan $x$. Lalu masukkan satu titik untuk mencari $b$.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Garis melalui $(1, 3)$ dan $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, jadi $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Fungsi kuadrat',
      teoria: [
        'Grafik $y = ax^2 + bx + c$ adalah parabola: terbuka ke atas jika $a > 0$ dan ke bawah jika $a < 0$. Titik ekstremnya adalah titik puncak.',
        'Nilai $x$ titik puncak adalah $-\\frac{b}{2a}$; nilai $y$ didapat dengan substitusi. Diskriminan menunjukkan berapa kali parabola memotong sumbu x: dua jika positif, satu jika nol, tidak sama sekali jika negatif.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Titik puncak $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: puncak $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Eksponen dan logaritma',
      teoria: [
        'Pada fungsi eksponensial $b^x$ variabelnya ada di pangkat: tumbuh dengan dikalikan, bukan dijumlahkan. Begitulah bunga majemuk dan populasi tumbuh.',
        'Logaritma adalah operasi kebalikannya: $\\log_b y$ menanyakan pangkat berapa yang harus diberikan pada $b$ agar menjadi $y$. Logaritma hasil kali adalah jumlah logaritma.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Selesaikan $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Jadi $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Fungsi trigonometri',
      teoria: [
        'Sinus dan kosinus menggambarkan hal yang berulang: gelombang, bandul, musim. Sudut 30°, 45°, dan 60° punya nilai tepat yang perlu diketahui.',
        'Dalam matematika sudut sering diukur dalam radian: 180° sama dengan $\\pi$. Periode $\\sin(bx)$ adalah $\\frac{2\\pi}{b}$: makin besar $b$, makin cepat berulang.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Ubah $60^\\circ$ ke radian.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Sudut',
      teoria: [
        'Dua sudut saling berpenyiku jika jumlahnya 90° dan berpelurus jika jumlahnya 180°. Tiga sudut segitiga mana pun selalu berjumlah 180°.',
        'Segi-$n$ dapat dibagi menjadi $n - 2$ segitiga, jadi jumlah sudutnya $180° (n - 2)$. Jika beraturan, tiap sudut adalah jumlah itu dibagi $n$.',
      ],
      formula: '\\text{jumlah} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Sudut dalam segi enam beraturan.',
        pasos: [{ texto: 'Jumlah: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Luas dan keliling',
      teoria: [
        'Keliling adalah panjang tepi sebuah bangun; luas adalah permukaan yang dilingkupinya. Persegi panjang luasnya alas kali tinggi, segitiga setengahnya.',
        'Lingkaran luasnya $\\pi r^2$ dan kelilingnya $2\\pi r$. $\\pi$ kira-kira 3,1416.',
      ],
      formula: 'L_{\\triangle} = \\frac{a \\cdot t}{2} \\qquad L_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Luas lingkaran berjari-jari 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Teorema Pythagoras',
      teoria: [
        'Pada segitiga siku-siku, kuadrat sisi miring (sisi terpanjang) sama dengan jumlah kuadrat kedua sisi siku-sikunya.',
        'Teorema ini dipakai untuk mencari sisi mana pun dari dua sisi lainnya dan untuk mengukur jarak: jarak dua titik pada bidang adalah sisi miring.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Sisi siku-siku 6 dan 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Volume',
      teoria: [
        'Volume mengukur ruang yang ditempati sebuah bangun ruang. Prisma dan tabung volumenya luas alas kali tinggi.',
        'Kerucut volumenya sepertiga tabung dengan alas dan tinggi sama, dan bola menempati $\\frac{4}{3}\\pi r^3$.',
      ],
      formula: 'V_{\\text{tabung}} = \\pi r^2 t \\qquad V_{\\text{bola}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Tabung berjari-jari 2 dan tinggi 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Trigonometri pada segitiga',
      teoria: [
        'Pada segitiga siku-siku, setiap sudut lancip menghubungkan dua sisi: sinus adalah depan per miring, kosinus samping per miring, dan tangen depan per samping.',
        'Dengan satu sisi dan satu sudut, sisi-sisi lain bisa didapat tanpa diukur: begitulah tinggi gedung dihitung dari bayangannya.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{de}}{\\text{mi}} \\quad \\cos\\theta = \\frac{\\text{sa}}{\\text{mi}} \\quad \\tan\\theta = \\frac{\\text{de}}{\\text{sa}}',
      ejemplo: {
        enunciado: 'Sisi miring 10 dan sudut 30°: sisi depan.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Rata-rata, median, dan modus',
      teoria: [
        'Ketiganya meringkas sekumpulan data dalam satu bilangan. Rata-rata adalah jumlah dibagi banyak data. Modus adalah nilai yang paling sering muncul.',
        'Median adalah nilai tengah setelah data diurutkan; jika banyak data genap, median adalah rata-rata dua nilai tengah. Median lebih tahan terhadap nilai ekstrem daripada rata-rata.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Median dari $3, 9, 4, 7$.',
        pasos: [{ texto: 'Urutkan: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Peluang',
      teoria: [
        'Peluang mengukur seberapa mungkin suatu kejadian, dari 0 (mustahil) sampai 1 (pasti). Jika semua hasil sama mungkinnya, peluang adalah kejadian yang diharapkan dibagi semua kemungkinan.',
        'Untuk dua kejadian berturut-turut, peluangnya dikalikan. Jika yang diambil tidak dikembalikan, hitungan kedua berubah: ada satu unsur lebih sedikit.',
      ],
      formula: 'P(A) = \\frac{\\text{diharapkan}}{\\text{mungkin}}',
      ejemplo: {
        enunciado: 'Peluang mendapat 6 dengan satu dadu.',
        pasos: [{ texto: 'Satu kejadian dari enam: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Kombinatorika',
      teoria: [
        'Menghitung tanpa mendaftar. $n$ benda berbeda dapat disusun dengan $n!$ cara ($n$ faktorial). Jika hanya $k$ yang dipilih dan urutan penting, jumlahnya $n(n-1)\\cdots$ dengan $k$ faktor.',
        'Jika urutan tidak penting (tim, bukan podium), bagi dengan $k!$ cara menyusun yang terpilih: itulah kombinasi.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Tim berisi 2 dari 4 orang.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Distribusi normal',
      teoria: [
        'Banyak ukuran (tinggi badan, galat, nilai) tersebar membentuk lonceng di sekitar rata-rata $\\mu$; simpangan baku $\\sigma$ menunjukkan seberapa lebar loncengnya.',
        'Aturan 68-95-99,7: sekitar 68% data berada dalam satu simpangan baku dari rata-rata, 95% dalam dua, dan 99,7% dalam tiga. Skor z menunjukkan berapa simpangan baku jarak suatu nilai.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Rata-rata 100, simpangan baku 15: skor z dari 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Limit',
      teoria: [
        'Limit menunjukkan nilai yang didekati $f(x)$ ketika $x$ mendekati suatu bilangan, meskipun fungsinya tidak bernilai itu di sana. Jika fungsinya kontinu, seperti polinomial, cukup substitusi.',
        'Jika substitusi menghasilkan $\\frac{0}{0}$, belum ada jawaban: itu bentuk tak tentu. Faktorkan, coret faktor yang bernilai nol, lalu substitusi lagi. Menuju tak hingga, suku berderajat tertinggi yang menentukan.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Hitung $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Substitusi menghasilkan $\\frac{0}{0}$: faktorkan $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Sederhanakan: tersisa $x + 3$.' }, { texto: 'Substitusi: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Turunan',
      teoria: [
        'Turunan mengukur seberapa cepat fungsi berubah: kemiringan garis singgung di setiap titik. Jika posisinya $f(t)$, turunannya adalah kecepatan.',
        'Untuk polinomial cukup aturan pangkat: pangkat diturunkan sebagai pengali lalu dikurangi satu. Turunan jumlah adalah jumlah turunan, dan turunan konstanta adalah nol.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Turunkan $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Aturan turunan',
      teoria: [
        'Ada turunan yang sebaiknya dihafal: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$, dan $(\\cos x)\' = -\\sin x$.',
        'Untuk perkalian dipakai aturan perkalian, dan untuk fungsi di dalam fungsi lain, aturan rantai: turunkan fungsi luar dengan bagian dalam tetap, lalu kalikan dengan turunan bagian dalam.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Turunkan $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Luar: $3(2x + 1)^2$.' }, { texto: 'Dalam: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Integral',
      teoria: [
        'Integral adalah jalan balik dari turunan: dicari fungsi $F$ yang turunannya adalah fungsi yang diberikan. Karena konstanta hilang saat diturunkan, ditambahkan $C$.',
        'Integral tentu antara $a$ dan $b$ mengukur luas (bertanda) di bawah kurva. Dihitung dengan antiturunan: $F(b) - F(a)$. Untuk memeriksa integral, turunkan hasilnya.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Hitung $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Antiturunannya $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Penerapan kalkulus',
      teoria: [
        'Di titik maksimum atau minimum garis singgungnya mendatar, jadi turunannya nol. Titik itu disebut titik kritis, dan begitulah optimasi dilakukan: kotak dengan volume terbesar, biaya terendah.',
        'Integral tentu menghitung luas, jarak tempuh dari kecepatan, atau jumlah yang terkumpul seiring waktu.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{maks. atau min.}',
      ejemplo: {
        enunciado: 'Di mana $f(x) = x^2 - 6x + 2$ mencapai minimum?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vektor',
      teoria: [
        'Vektor punya besar dan arah; di bidang ditulis dengan dua komponen. Vektor dijumlahkan dan dikalikan dengan bilangan komponen demi komponen.',
        'Hasil kali titik mengalikan komponen dengan komponen lalu menjumlahkan: jika nol, vektornya tegak lurus. Besar vektor adalah panjangnya dan dihitung dengan Pythagoras.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Hasil kali titik $(2, 3)$ dan $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matriks',
      teoria: [
        'Matriks adalah tabel bilangan dalam baris dan kolom. Dua matriks berukuran sama dijumlahkan entri demi entri.',
        'Untuk mengalikan, setiap entri hasil adalah baris matriks pertama kali kolom matriks kedua: kalikan berurutan lalu jumlahkan. Urutan itu penting: $AB$ hampir tidak pernah sama dengan $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Entri (1,1) dari $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Baris 1 kali kolom 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinan',
      teoria: [
        'Determinan adalah bilangan yang dihitung dari matriks persegi. Jika nilainya nol, matriks tidak punya invers dan sistem terkait tidak punya solusi tunggal.',
        'Pada matriks 2×2, determinan adalah diagonal utama dikurangi diagonal lainnya. Pada 3×3, ekspansikan menurut satu baris: setiap entri dikali determinan sisa setelah baris dan kolomnya dicoret, dengan tanda bergantian.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Determinan $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Sistem dengan matriks',
      teoria: [
        'Sistem persamaan ditulis sebagai $Ax = b$: matriks koefisien kali vektor variabel. Jika $\\det A \\neq 0$, ada satu solusi tunggal.',
        'Aturan Cramer memberikannya lewat determinan: untuk setiap variabel, kolomnya diganti dengan $b$ lalu dibagi $\\det A$. Bisa juga memakai invers: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Selesaikan $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, jadi $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Proposisi dan tabel kebenaran',
      teoria: [
        'Proposisi adalah pernyataan yang benar (1) atau salah (0). Proposisi digabung dengan kata hubung: bukan ($\\lnot$), dan ($\\land$), atau ($\\lor$), jika… maka ($\\rightarrow$), dan jika dan hanya jika ($\\leftrightarrow$).',
        'Implikasi $p \\rightarrow q$ hanya salah jika $p$ benar dan $q$ salah. Tabel kebenaran mencoba semua kombinasi; jika selalu benar, itu tautologi.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Dengan $p = 1$ dan $q = 0$, berapa nilai $p \\rightarrow q$?',
        pasos: [{ texto: 'Dari yang benar menghasilkan yang salah: implikasinya salah, bernilai $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Himpunan',
      teoria: [
        'Himpunan adalah kumpulan anggota tanpa pengulangan. Gabungan $A \\cup B$ menyatukan anggota keduanya; irisan $A \\cap B$ menyimpan yang sama.',
        'Saat menghitung gabungan, anggota yang sama akan terhitung dua kali: karena itu dikurangi (prinsip inklusi-eksklusi). Himpunan dengan $n$ anggota punya $2^n$ himpunan bagian.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 orang main sepak bola, 15 main basket, dan 5 main keduanya. Berapa yang main sesuatu?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Basis bilangan',
      teoria: [
        'Kita berhitung dengan basis 10, tetapi komputer memakai basis 2 (biner): hanya angka 0 dan 1. Setiap posisi bernilai pangkat dari basisnya: 1, 2, 4, 8, 16…',
        'Untuk mengubah ke desimal, jumlahkan nilai posisinya. Untuk mengubah ke biner, bagi dengan 2 berulang kali dan baca sisanya dari bawah ke atas. Heksadesimal (basis 16) memakai A sampai F untuk 10 sampai 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Ubah $13$ ke biner.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'Dari bawah ke atas: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Barisan dan induksi',
      teoria: [
        'Induksi membuktikan bahwa sesuatu berlaku untuk semua bilangan asli: dibuktikan untuk yang pertama, lalu ditunjukkan bahwa jika berlaku untuk $n$, juga berlaku untuk $n + 1$. Seperti deretan kartu domino.',
        'Begitulah rumus seperti jumlah Gauss atau jumlah bilangan ganjil dibuktikan. Barisan rekursif menentukan setiap suku dari suku sebelumnya.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Jumlah 1 sampai 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Berhitung di kepala melatih memori kerja dan langsung memberi tahu apakah sebuah hasil masuk akal. Ini bukan soal kecepatan semata, melainkan memecah bilangan menjadi bagian-bagian yang mudah.',
      errores: [
        'Menjumlahkan bersusun di kepala: angka simpanannya jadi hilang. Mulailah dari yang besar ke yang kecil.',
        'Lupa mengoreksi setelah membulatkan: kalau kamu menambahkan 50 bukan 49, kurangi 1.',
        'Mengira 10 % sama dengan membagi 100: yang benar membagi 10.',
      ],
      consejo: 'Sedikit tapi sering: satu putaran sehari lebih berguna daripada sepuluh di hari Minggu. Sebelum memakai kalkulator, perkirakan hasilnya di kepala.',
    },
    aritmetica: {
      intro: 'Aritmetika adalah dasar dari semua yang lain: urutan operasi, bilangan prima, dan pangkat muncul di setiap unit berikutnya.',
      errores: [
        'Menghitung dari kiri ke kanan tanpa mengikuti urutan operasi: kurung dulu, lalu pangkat, kemudian perkalian dan pembagian.',
        'Mengira $(-3)^2$ dan $-3^2$ sama: yang pertama 9 dan yang kedua −9.',
        'Menjumlahkan pangkat saat menjumlahkan bilangan berpangkat: $2^3 + 2^2$ bukan $2^5$.',
      ],
      consejo: 'Tulis setiap langkah di baris baru. Saat salah, buka «Lihat langkah» dan cari baris tepat di mana kamu menyimpang.',
    },
    fracciones: {
      intro: 'Pecahan, desimal, dan persen adalah tiga cara menulis hal yang sama: bagian dari keseluruhan. Perbandingan dipakai untuk resep, peta, diskon, dan konversi.',
      errores: [
        'Menjumlahkan pembilang dengan pembilang dan penyebut dengan penyebut: $\\frac{1}{2} + \\frac{1}{3}$ bukan $\\frac{2}{5}$. Cari penyebut yang sama.',
        'Menjumlahkan dua diskon berturut-turut: 20 % lalu 10 % bukan 30 %.',
        'Memakai perbandingan senilai untuk perbandingan berbalik nilai: lebih banyak pekerja butuh lebih sedikit hari.',
      ],
      consejo: 'Ubah ke bentuk yang paling memudahkan: persen ke desimal untuk mengalikan, pecahan untuk menyederhanakan. Dan tanyakan dulu apakah hasilnya harus lebih besar atau lebih kecil.',
    },
    algebra: {
      intro: 'Aljabar memakai huruf untuk membicarakan bilangan yang belum kamu ketahui. Menyelesaikan persamaan berarti melakukan hal yang sama di kedua ruas sampai variabelnya tinggal sendiri.',
      errores: [
        'Memindahkan suku ke ruas lain tanpa mengubah tandanya.',
        'Lupa membalik tanda pertidaksamaan saat mengalikan atau membagi dengan bilangan negatif.',
        'Mencoret suku dalam pecahan: di $\\frac{x + 2}{2}$ angka 2 tidak bisa dicoret.',
      ],
      consejo: 'Periksa setiap solusi dengan memasukkannya ke persamaan awal: kalau tidak cocok, ada kesalahan di salah satu langkah.',
    },
    funciones: {
      intro: 'Fungsi menggambarkan bagaimana satu besaran bergantung pada besaran lain. Membaca grafiknya (di mana naik, di mana memotong sumbu, seberapa cepat tumbuh) sama pentingnya dengan menghitungnya.',
      errores: [
        'Menyamakan $f(x + 1)$ dengan $f(x) + 1$.',
        'Melupakan domain: akar bilangan negatif, pembagian dengan nol, dan logaritma bilangan tidak positif.',
        'Mencampur derajat dan radian dalam fungsi trigonometri.',
      ],
      consejo: 'Gambar grafik setiap fungsi dengan «Coba di alatnya» dan ubah satu angka setiap kali untuk melihat pengaruhnya pada kurva.',
    },
    geometria: {
      intro: 'Geometri mengukur bentuk dan ruang: sudut, luas, volume, dan jarak. Pythagoras dan trigonometri menghubungkan panjang dengan sudut.',
      errores: [
        'Menyamakan keliling (tepinya) dengan luas (permukaannya).',
        'Memakai diameter, bukan jari-jari, dalam $\\pi r^2$.',
        'Lupa satuan persegi atau kubik: m² untuk luas, m³ untuk volume.',
      ],
      consejo: 'Selalu buat gambar, meski hanya sketsa tangan, lalu tandai data dan yang kamu cari.',
    },
    probabilidad: {
      intro: 'Statistika merangkum data dan peluang mengukur ketidakpastian. Bersama-sama, keduanya membantu mengambil keputusan dengan informasi yang tidak lengkap.',
      errores: [
        'Menjumlahkan peluang kejadian yang bisa terjadi bersamaan.',
        'Lupa bahwa tanpa pengembalian jumlah totalnya berubah pada pengambilan kedua.',
        'Memakai permutasi saat urutan tidak penting, atau kombinasi saat urutan penting.',
      ],
      consejo: 'Sebelum menghitung, hitung berapa banyak hasil yang mungkin dan putuskan apakah urutan penting. Perkiraan cepat mencegah jawaban mustahil, seperti peluang lebih dari 1.',
    },
    calculo: {
      intro: 'Kalkulus mempelajari perubahan: turunan mengukur seberapa cepat sesuatu berubah dan integral seberapa banyak yang terkumpul. Ini bahasa fisika, ekonomi, dan teknik.',
      errores: [
        'Menganggap selesai limit yang hasilnya $\\frac{0}{0}$: itu bentuk tak tentu dan harus disederhanakan.',
        'Menurunkan perkalian dengan mengalikan turunannya: pakai aturan perkalian.',
        'Lupa mengalikan dengan turunan bagian dalam pada aturan rantai.',
      ],
      consejo: 'Periksa integralmu dengan menurunkan hasilnya, dan turunanmu dengan melihat kemiringan pada grafik.',
    },
    lineal: {
      intro: 'Aljabar linear bekerja dengan banyak bilangan sekaligus dalam vektor dan matriks. Ia ada di balik grafis 3D, kecerdasan buatan, dan sistem persamaan yang besar.',
      errores: [
        'Mengalikan matriks entri demi entri: hasil kalinya adalah baris kali kolom.',
        'Menganggap $AB = BA$: hampir tidak pernah benar.',
        'Lupa menukar tanda bergantian saat mengekspansi determinan 3×3.',
      ],
      consejo: 'Tulis matriks dengan rapi dan sejajar tanpa terburu-buru, lalu periksa solusi sistem dengan memasukkannya ke semua persamaan.',
    },
    logica: {
      intro: 'Logika mempelajari apa yang mengikuti dari apa, dan matematika diskret menghitung serta menata objek-objek terpisah. Keduanya adalah dasar pemrograman dan pembuktian.',
      errores: [
        'Mengira implikasi dengan premis salah bernilai salah: implikasi hanya salah jika premisnya benar dan kesimpulannya salah.',
        'Menghitung dua kali anggota yang sama saat menggabungkan himpunan.',
        'Membaca sisa dari atas ke bawah saat mengubah ke biner: bacanya dari bawah ke atas.',
      ],
      consejo: 'Kalau ragu, buat tabel lengkap atau tulis semua kasus: dalam matematika diskret, mendaftar semuanya adalah cara memeriksa yang sah.',
    },
  },
}
