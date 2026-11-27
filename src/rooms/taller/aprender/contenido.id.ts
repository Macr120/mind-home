import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Listrik di rumah',
    obra: 'Mengukur, memotong, dan mengecat',
    mantenimiento: 'Air, kayu, dan beton',
    energia: 'Energi dan jaringan di rumah',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Rangkaian dan keselamatan listrik',
      teoria: [
        'Rangkaian adalah jalur tertutup tempat arus mengalir: sumber (jaringan PLN atau baterai), penghantar (kabel), beban (lampu, motor), dan sakelar yang membuka atau menutup jalur.',
        'Pada rangkaian seri, perangkat berjajar satu di belakang yang lain dan jika satu rusak, semuanya padam. Pada rangkaian paralel, masing-masing punya jalurnya sendiri: begitulah stopkontak di rumah dipasang.',
        'Sebelum menyentuh instalasi, matikan listrik di panel MCB dan pastikan dengan tespen bahwa tidak ada tegangan. Sekring atau MCB memutus sendiri jika arus terlalu besar; ELCB/RCD memutus jika arus bocor ke tanah, misalnya lewat tubuh seseorang.',
      ],
      ejemplo: {
        enunciado: 'Satu bohlam di lampu hias Natal lama putus dan seluruh rangkaian padam. Mengapa?',
        pasos: [{ texto: 'Bohlam-bohlamnya dirangkai seri: berbagi satu jalur.' }, { texto: 'Jika satu putus, rangkaian terbuka untuk semuanya.' }],
      },
      preguntas: [
        { p: 'Apa yang dilakukan pertama kali sebelum mengganti stopkontak?', o: ['Mematikan listrik di panel dan memastikan tidak ada tegangan', 'Memakai sarung tangan wol', 'Hanya mematikan lampu ruangan', 'Membasahi obeng'], c: 0 },
        { p: 'Bagaimana stopkontak di rumah dipasang?', o: ['Paralel', 'Seri', 'Tanpa kabel', 'Saling bertumpuk'], c: 0, x: 'Karena itu kamu bisa mencabut satu tanpa yang lain padam.' },
        { p: 'Perangkat apa yang melindungi orang dari sengatan listrik?', o: ['ELCB/RCD', 'Lampu', 'Steker', 'Kabel roll'], c: 0, x: 'Ia mendeteksi arus yang bocor ke tanah dan memutus dalam hitungan milidetik.' },
        { p: 'Untuk apa kabel arde (pembumian)?', o: ['Mengalirkan arus gangguan ke tanah', 'Agar perangkat lebih hemat', 'Menaikkan tegangan', 'Menghias instalasi'], c: 0 },
        { p: 'Bahan apa yang merupakan penghantar yang baik?', o: ['Tembaga', 'Plastik', 'Kayu kering', 'Kaca'], c: 0 },
        { p: 'Pada rangkaian seri, jika satu lampu putus…', o: ['Semua padam', 'Yang lain menyala lebih terang', 'Tidak terjadi apa-apa', 'Lampu lain menyala'], c: 0 },
        { p: 'Apa fungsi sakelar dalam rangkaian?', o: ['Membuka atau menutup jalur arus', 'Menaikkan tegangan', 'Menyimpan energi', 'Mendinginkan kabel'], c: 0 },
        { p: 'Dengan apa kamu memastikan tidak ada tegangan sebelum bekerja?', o: ['Dengan tespen atau penguji tegangan', 'Dengan tangan', 'Dengan palu', 'Dengan waterpas'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Tegangan, arus, dan hukum Ohm',
      teoria: [
        'Tegangan (V, dalam volt) adalah dorongan yang menggerakkan elektron; arus (I, dalam ampere) adalah berapa banyak yang lewat per detik; hambatan (R, dalam ohm, Ω) adalah seberapa besar bahan menahan aliran itu.',
        'Hukum Ohm menghubungkan ketiganya: $V = I · R$. Dengan dua besaran kamu bisa mencari yang ketiga: $I = V / R$ dan $R = V / I$.',
        'Triknya adalah segitiga: V di atas, I dan R di bawah. Tutup yang dicari, sisanya adalah rumusnya.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Resistor 10 Ω dihubungkan ke baterai 9 V. Berapa arus yang mengalir?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'Dalam satuan apa hambatan diukur?', o: ['Ohm (Ω)', 'Volt (V)', 'Ampere (A)', 'Watt (W)'], c: 0 },
        { p: 'Dengan tegangan sama, jika hambatan menjadi dua kali, arusnya…', o: ['Menjadi setengah', 'Menjadi dua kali', 'Tetap', 'Menjadi empat kali'], c: 0 },
        { p: 'Alat apa untuk mengukur tegangan, arus, dan hambatan?', o: ['Multimeter', 'Jangka sorong', 'Waterpas', 'Penyiku'], c: 0 },
        { p: 'Apa yang diukur ampere?', o: ['Arus', 'Tegangan', 'Daya', 'Energi'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Daya dan konsumsi',
      teoria: [
        'Daya (P, dalam watt) adalah berapa banyak energi yang dipakai perangkat setiap detik: $P = V · I$. Lampu LED memakai sekitar 9 W; setrika lebih dari 1000 W.',
        'Yang ditagih perusahaan listrik adalah energi, dalam kilowatt-jam: $kWh = W · jam / 1000$. Perangkat 1000 W yang menyala satu jam memakai 1 kWh.',
        'Mengetahui berapa ampere yang ditarik perangkat ($I = P / V$) memberi tahu apakah kabel atau kabel roll sanggup menahannya.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Oven 1500 W menyala selama 2 jam. Berapa energi yang dipakai?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Dibagi 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'Mana yang memakai energi lebih banyak?', o: ['Setrika 1200 W selama satu jam', 'Lampu LED 9 W selama satu jam', 'Pengisi daya 5 W selama satu jam', 'Router 10 W selama satu jam'], c: 0 },
        { p: 'Apa yang diukur kilowatt-jam (kWh)?', o: ['Energi yang terpakai', 'Daya sesaat', 'Tegangan', 'Hambatan'], c: 0 },
        { p: 'Mengganti bohlam 60 W dengan LED 9 W menghemat sekitar…', o: ['85 % energi', '10 % energi', 'Tidak ada', 'Dua kali lipat'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Jika perangkat menarik ampere lebih besar dari kemampuan kabel…', o: ['Kabel memanas dan bisa terbakar', 'Perangkat bekerja lebih baik', 'Tagihan turun', 'Tidak terjadi apa-apa'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Mengukur dengan benar: satuan dan inci',
      teoria: [
        'Di bengkel, sistem metrik (milimeter, sentimeter) hidup berdampingan dengan sistem imperial (inci, kaki). Satu inci tepat 25.4 mm dan satu kaki sama dengan 12 inci.',
        'Mata bor, pipa, dan kunci sering memakai pecahan inci: 1/4", 3/8", 1/2". Untuk mengubahnya ke milimeter, kalikan dengan 25.4.',
        'Ukur dua kali, potong sekali: tandai dengan pensil runcing, selalu ukur dari ujung yang sama, dan ingat gergaji memakan tebal bilahnya.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Berapa milimeter mata bor 3/8"?',
        pasos: [{ texto: '$3/8 = 0.375$ inci.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Berapa inci dalam satu kaki?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Alat apa yang mengukur hingga sepersepuluh milimeter?', o: ['Jangka sorong', 'Meteran gulung', 'Waterpas', 'Penyiku'], c: 0 },
        { p: 'Mata bor mana yang paling besar?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Mengapa ada pepatah “ukur dua kali, potong sekali”?', o: ['Karena potongan yang salah tidak bisa dibatalkan', 'Karena meteran bisa melar', 'Karena lebih cepat', 'Karena diwajibkan aturan listrik'], c: 0 },
        { p: 'Untuk apa waterpas digunakan?', o: ['Memeriksa apakah sesuatu datar atau tegak lurus', 'Mengukur panjang', 'Mengukur sudut 45°', 'Mengukur tegangan'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Perkakas dan cara aman memakainya',
      teoria: [
        'Setiap perkakas punya tugasnya: obeng sesuai jenis dan ukuran sekrup (minus, plus/Phillips, Torx), kunci tepat seukuran mur, palu cakar untuk memaku dan mencabut paku.',
        'Untuk mengebor: mata bor kayu (dengan ujung pemandu), bor besi (baja kecepatan tinggi, HSS), atau bor beton (ujung karbida, dengan mode palu). Jepit benda kerja dengan klem, jangan dengan tangan.',
        'Perlindungan: kacamata pengaman bila ada yang bisa terlempar, pelindung telinga untuk mesin bising, masker untuk debu, dan jangan memakai sarung tangan di dekat bagian yang berputar.',
      ],
      ejemplo: {
        enunciado: 'Kamu akan memasang rak di dinding beton. Apa yang kamu butuhkan?',
        pasos: [{ texto: 'Bor dengan mode palu dan mata bor beton.' }, { texto: 'Fischer (dyna bolt plastik) seukuran mata bor dan sekrup yang cocok; serta kacamata pengaman.' }],
      },
      preguntas: [
        { p: 'Mata bor apa untuk dinding beton?', o: ['Ujung karbida, dengan mode palu', 'Mata bor kayu', 'HSS tanpa mode palu', 'Mana saja'], c: 0 },
        { p: 'Mengapa TIDAK memakai sarung tangan di dekat bor duduk?', o: ['Bagian yang berputar bisa menariknya', 'Mengotori mata bor', 'Ukuran jadi kurang tepat', 'Sarung tangan dilarang di semua bengkel'], c: 0 },
        { p: 'Perlindungan apa yang wajib saat memakai gerinda tangan?', o: ['Kacamata pengaman', 'Topi', 'Sepatu kain', 'Tidak ada'], c: 0 },
        { p: 'Untuk apa fischer (plug dinding)?', o: ['Agar sekrup mencengkeram dinding', 'Memotong kayu', 'Mengukur sudut', 'Mengupas kabel'], c: 0 },
        { p: 'Bagaimana memegang benda kecil saat mengebornya?', o: ['Dengan klem atau ragum', 'Dengan tangan', 'Dengan kaki', 'Tanpa dipegang'], c: 0 },
        { p: 'Obeng apa yang cocok untuk sekrup berkepala silang?', o: ['Phillips (plus)', 'Minus', 'Torx', 'Kunci L (Allen)'], c: 0 },
        { p: 'Mata bor apa yang dipakai untuk logam?', o: ['Baja kecepatan tinggi (HSS)', 'Ujung karbida untuk beton', 'Mata bor pipih untuk kayu', 'Tidak ada: logam tidak bisa dibor'], c: 0 },
        { p: 'Mengapa memakai kunci yang pas dengan ukuran mur?', o: ['Agar sudut mur tidak dol', 'Agar mengencangkan lebih cepat', 'Karena lebih murah', 'Agar mur tidak kotor'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Menghitung bahan: cat dan permukaan',
      teoria: [
        'Untuk tahu berapa cat yang dibeli: hitung luas dinding ($lebar · tinggi$), kurangi pintu dan jendela besar, kalikan dengan jumlah lapisan, lalu bagi dengan daya sebar di kaleng (m² per liter).',
        'Siapkan sebelum mengecat: bersihkan, tambal retakan, amplas, dan beri cat dasar pada dinding baru. Persiapan yang baik menghemat cat.',
        'Selalu beli sedikit lebih (sekitar 10 %) untuk perbaikan dan agar semua dari satu batch dengan warna yang sama.',
      ],
      formula: 'liter = luas · lapisan / daya sebar',
      ejemplo: {
        enunciado: 'Dinding 4 × 2.5 m, dua lapis, cat dengan daya sebar 10 m²/L.',
        pasos: [{ texto: 'Luas: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ liter.' }],
      },
      preguntas: [
        { p: 'Apa yang dilakukan sebelum mengecat dinding gipsum baru?', o: ['Memberi cat dasar', 'Membasahinya dengan air', 'Langsung mengecat tanpa persiapan', 'Mengamplas dengan amplas besi'], c: 0 },
        { p: 'Jika mengecat dua lapis, bukan satu, cat yang dibutuhkan…', o: ['Menjadi dua kali', 'Sama saja', 'Menjadi setengah', 'Menjadi tiga kali'], c: 0 },
        { p: 'Apa arti “daya sebar 10 m² per liter”?', o: ['Satu liter menutup 10 m² untuk satu lapis', 'Butuh 10 liter per m²', 'Kering dalam 10 menit', 'Tahan 10 tahun'], c: 0 },
        { p: 'Berapa luas dinding selebar 3 m dan setinggi 2.5 m?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Mengapa membeli cat sedikit lebih banyak?', o: ['Untuk perbaikan dan agar semua dari satu batch', 'Karena cat menguap di kaleng', 'Karena toko mewajibkannya', 'Untuk diencerkan dengan air'], c: 0 },
      ],
    },
    'tal-plomeria': {
      titulo: 'Dasar-dasar perpipaan',
      teoria: [
        'Ada dua jaringan yang masuk ke rumah: air bersih yang bertekanan (pipa tembaga, CPVC, atau PEX) dan saluran pembuangan yang mengalir karena gravitasi (pipa PVC yang lebih besar, dipasang miring). Sebelum menyentuh pipa apa pun, tutup katup utama.',
        'Di bawah setiap wastafel dan pancuran ada sifon (berbentuk U atau P) yang menahan sedikit air agar bau saluran tidak naik. Banyak sumbatan hilang dengan membongkarnya.',
        'Kebocoran paling umum adalah karet seal yang aus di keran dan katup pembilas kloset. Untuk menyegel ulir dipakai seal tape (pita teflon), dililitkan searah ulir.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Tandon 1100 L diisi dengan keran yang mengalirkan 20 L/menit. Berapa lama?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ menit.' }],
      },
      preguntas: [
        { p: 'Apa yang harus dilakukan sebelum memperbaiki pipa?', o: ['Menutup katup utama', 'Membuka semua keran', 'Memanaskan pipa', 'Mematikan listrik'], c: 0 },
        { p: 'Untuk apa sifon di bawah wastafel?', o: ['Agar bau saluran pembuangan tidak naik', 'Untuk menambah tekanan', 'Untuk memanaskan air', 'Untuk menyaring air bersih'], c: 0 },
        { p: 'Bagaimana air mengalir di saluran pembuangan?', o: ['Karena gravitasi, dengan kemiringan', 'Dengan pompa', 'Karena tekanan jaringan', 'Dengan isapan'], c: 0 },
        { p: 'Untuk apa seal tape dipakai?', o: ['Untuk menyegel ulir', 'Untuk mengisolasi kabel', 'Untuk menempel keramik', 'Untuk mengampelas kayu'], c: 0 },
        { p: 'Ke arah mana seal tape dililitkan?', o: ['Searah ulir', 'Berlawanan dengan ulir', 'Bebas', 'Sepanjang pipa'], c: 0 },
        { p: 'Keran yang menetes biasanya…', o: ['Karet seal-nya aus', 'Kelebihan listrik', 'Tandonnya kosong', 'Salurannya rusak'], c: 0 },
        { p: 'Bahan apa yang lazim untuk saluran pembuangan rumah?', o: ['PVC', 'Tembaga tipis', 'Kaca', 'Aluminium'], c: 0 },
        { p: 'Bagian kloset mana yang sering membuat air terus mengalir?', o: ['Katup pembilas', 'Tutup', 'Dudukan', 'Baut lantai'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Kayu dan sambungan',
      teoria: [
        'Kayu solid punya serat: sepanjang serat ia lebih kuat dan mudah terbelah ke arah itu. Papan (tripleks, MDF, partikel) lebih stabil dan murah, tetapi MDF tidak tahan lembap.',
        'Untuk menyambung ada sekrup (dengan lubang pandu agar kayu tidak pecah), paku, lem kayu putih (perlu klem sampai kering), dan sambungan seperti purus dan lubang atau pen kayu (dowel). Sambungan terkuat biasanya memadukan lem dengan pengikat mekanis.',
        'Gergaji memakan bahan: setiap potongan (alur gergaji) lebarnya 2–3 mm. Perhitungkan saat merencanakan potongan, dan ukur dua kali sebelum memotong sekali.',
      ],
      formula: 'potongan = (panjang + alur) / (potongan + alur), tanpa desimal',
      ejemplo: {
        enunciado: 'Berapa potongan 30 cm yang didapat dari papan 244 cm jika gergaji memakan 3 mm per potongan?',
        pasos: [{ texto: 'Tiap potongan memakai $30 + 0.3 = 30.3$ cm; panjangnya ditambah satu alur karena potongan terakhir tidak perlu dipotong.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → didapat 8 potongan.' }],
      },
      preguntas: [
        { p: 'Ke arah mana kayu solid paling kuat?', o: ['Searah serat', 'Melintang serat', 'Sama ke semua arah', 'Diagonal'], c: 0 },
        { p: 'Mengapa dibuat lubang pandu sebelum menyekrup?', o: ['Agar kayu tidak pecah', 'Agar sekrup mengilap', 'Untuk menghemat lem', 'Untuk mengukur benda'], c: 0 },
        { p: 'Papan mana yang paling tidak tahan lembap?', o: ['MDF', 'Tripleks marine', 'Kayu cedar', 'Pelat baja'], c: 0 },
        { p: 'Apa yang dibutuhkan lem kayu putih untuk sambungan yang baik?', o: ['Klem sampai kering', 'Panas dari pembakar', 'Air di atasnya', 'Diampelas tepat setelah dioles'], c: 0 },
        { p: 'Apa itu alur gergaji?', o: ['Lebar bahan yang terbuang oleh potongan', 'Panjang mata gergaji', 'Kecepatan motor', 'Gagangnya'], c: 0 },
        { p: '«Ukur dua kali, potong sekali» berguna untuk…', o: ['Menghindari kesalahan yang tak bisa diperbaiki', 'Memotong lebih cepat', 'Mengasah gergaji', 'Menghemat ampelas'], c: 0 },
        { p: 'Apa itu sambungan purus dan lubang?', o: ['Satu bagian masuk ke lubang bagian lain', 'Dua bagian dipaku bersudut', 'Engsel logam', 'Sejenis ampelas'], c: 0 },
        { p: 'Mengapa lem dan sekrup sebaiknya dipadukan?', o: ['Bersama-sama memberi sambungan lebih kuat', 'Lem mengendurkan sekrup', 'Agar mebel lebih ringan', 'Agar mudah dibongkar'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Beton dan adukan',
      teoria: [
        'Beton terdiri atas semen, pasir, kerikil (split), dan air. Semen bereaksi dengan air (mengeras) dan merekatkan semuanya; pasir mengisi rongga dan kerikil memberi badan. Mortar tidak memakai kerikil dan dipakai untuk memasang bata atau batako serta memlester dinding.',
        'Adukan ditakar menurut volume dengan ember yang sama: perbandingan umum untuk lantai kerja adalah 1:2:3 (semen : pasir : kerikil). Air lebih banyak membuatnya mudah dikerjakan, tetapi jauh lebih lemah.',
        'Beton tidak mengering: ia mengikat dan mengeras. Beton harus dirawat, dijaga tetap basah beberapa hari agar tidak retak; kekuatannya hampir penuh pada 28 hari. Pelat lantai dan kolom memakai tulangan besi.',
      ],
      formula: 'semen : pasir : kerikil = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'Berapa ember pasir dan kerikil untuk 4 ember semen dengan perbandingan 1:2:3?',
        pasos: [{ texto: 'Pasir: $4 · 2 = 8$ ember.' }, { texto: 'Kerikil: $4 · 3 = 12$ ember.' }],
      },
      preguntas: [
        { p: 'Bahan beton mana yang bereaksi dengan air dan merekatkan semuanya?', o: ['Semen', 'Kerikil', 'Pasir', 'Besi'], c: 0 },
        { p: 'Apa beda mortar dan beton?', o: ['Mortar tidak memakai kerikil', 'Mortar tidak memakai semen', 'Mortar memakai besi', 'Tidak ada bedanya'], c: 0 },
        { p: 'Pada perbandingan 1:2:3, angka 3 mewakili apa?', o: ['Kerikil', 'Semen', 'Pasir', 'Air'], c: 0 },
        { p: 'Apa yang terjadi jika adukan diberi air terlalu banyak?', o: ['Jauh lebih lemah', 'Lebih cepat keras', 'Menjadi kedap air', 'Tidak ada yang berubah'], c: 0 },
        { p: 'Apa maksud merawat beton?', o: ['Menjaganya tetap basah beberapa hari agar tidak retak', 'Mengecatnya', 'Mengampelasnya', 'Memanaskannya dengan pembakar'], c: 0 },
        { p: 'Setelah berapa hari kekuatannya hampir penuh?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Mengapa pelat lantai memakai tulangan besi?', o: ['Untuk menahan tarikan agar tidak patah', 'Agar lebih ringan', 'Agar cepat kering', 'Agar kedap air'], c: 0 },
        { p: 'Untuk apa mortar dipakai?', o: ['Untuk memasang bata dan memlester dinding', 'Untuk mengecor kolom tanpa tulangan', 'Untuk mengecat', 'Untuk menyegel pipa'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Energi surya',
      teoria: [
        'Panel fotovoltaik mengubah sinar matahari menjadi listrik arus searah; inverter mengubahnya menjadi arus bolak-balik untuk dipakai di rumah. Daya panel (misalnya 450 W) adalah yang dihasilkannya di bawah terik matahari penuh.',
        'Berapa yang dihasilkan dalam sehari bergantung pada jam puncak matahari di tempatmu: $energi = daya · jam$. Panel 450 W dengan 5 jam matahari menghasilkan $450 · 5 = 2250$ Wh, yaitu 2,25 kWh per hari.',
        'Pasang tanpa bayangan, menghadap ke khatulistiwa (ke selatan di belahan bumi utara, ke utara di belahan bumi selatan) dan dimiringkan kira-kira sebesar garis lintangmu. Baterai menyimpan energi untuk malam; tanpa baterai, sistem yang terhubung ke jaringan mengirim kelebihannya ke jaringan.',
      ],
      formula: 'energi (kWh) = daya (W) · jam / 1000',
      ejemplo: {
        enunciado: 'Rumahmu memakai 9 kWh per hari dan setiap panel 450 W mendapat 5 jam matahari. Berapa panel yang kamu perlukan?',
        pasos: [{ texto: 'Setiap panel: $450 · 5 / 1000 = 2.25$ kWh per hari.' }, { texto: '$9 / 2.25 = 4$ panel.' }],
      },
      preguntas: [
        { p: 'Apa yang dilakukan panel fotovoltaik?', o: ['Mengubah sinar matahari menjadi listrik', 'Memanaskan air dengan matahari', 'Menyimpan energi untuk malam', 'Mengubah angin menjadi listrik'], c: 0 },
        { p: 'Untuk apa inverter?', o: ['Mengubah arus searah menjadi arus bolak-balik', 'Menyimpan energi', 'Membersihkan panel', 'Mengukur matahari'], c: 0 },
        { p: 'Berapa kWh per hari yang dihasilkan panel 400 W dengan 5 jam matahari?', o: ['2', '20', '0,4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, yaitu 2 kWh.' },
        { p: 'Ke arah mana panel harus menghadap di belahan bumi utara?', o: ['Ke selatan', 'Ke utara', 'Ke tanah', 'Tidak masalah'], c: 0 },
        { p: 'Apa yang paling menurunkan hasil sebuah panel?', o: ['Bayangan', 'Dingin', 'Angin', 'Gerimis'], c: 0 },
        { p: 'Untuk apa baterai dalam sistem surya?', o: ['Menyimpan energi untuk malam', 'Menaikkan daya panel', 'Mendinginkan inverter', 'Mengarahkan panel'], c: 0 },
        { p: 'Apa itu “jam puncak matahari”?', o: ['Jam setara matahari pada daya penuh', 'Semua jam siang hari', 'Hanya tengah hari', 'Jam-jam terpanas'], c: 0 },
        { p: 'Jenis arus apa yang dihasilkan panel surya?', o: ['Searah', 'Bolak-balik', 'Tiga fase', 'Tidak ada'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Menghemat energi di rumah',
      teoria: [
        'Energi termurah adalah energi yang tidak dipakai. Lampu LED memberi terang yang sama dengan lampu pijar memakai sekitar seperdelapan dayanya, dan jauh lebih awet.',
        'Pemakai besar di rumah biasanya pemanas air, kulkas, pemanas ruangan dan AC, serta setrika atau mesin pengering. Mematikan dengan remote pun tidak cukup: banyak perangkat dalam mode siaga menyedot listrik sepanjang hari (“konsumsi siluman”).',
        'Mengisolasi jendela, pintu, dan atap dengan baik mencegah panas atau dingin keluar. Untuk membandingkan, hitunglah: $hemat = (daya sebelum − daya sesudah) · jam$.',
      ],
      formula: 'hemat (kWh) = (W sebelum − W sesudah) · jam / 1000',
      ejemplo: {
        enunciado: 'Kamu mengganti lampu 60 W dengan LED 9 W dan memakainya 5 jam sehari. Berapa yang kamu hemat dalam 30 hari?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh per hari.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh per bulan.' }],
      },
      preguntas: [
        { p: 'Kira-kira berapa daya yang dipakai LED dibanding lampu pijar dengan terang yang sama?', o: ['Sekitar seperdelapan', 'Dua kali lipat', 'Sama', 'Tepat setengahnya'], c: 0 },
        { p: 'Apa itu “konsumsi siluman”?', o: ['Listrik yang dipakai perangkat dalam mode siaga', 'Kesalahan meteran', 'Energi panel di malam hari', 'Jenis lampu'], c: 0 },
        { p: 'Apa yang biasanya paling banyak memakai energi di rumah?', o: ['Pemanas air dan pemanas/AC', 'Pengisi daya ponsel', 'Lampu LED', 'Jam dinding'], c: 0 },
        { p: 'Untuk apa jendela dan atap diisolasi?', o: ['Agar panas atau dingin tidak keluar', 'Agar lebih banyak cahaya masuk', 'Untuk menurunkan tekanan air', 'Untuk memperbaiki Wi-Fi'], c: 0 },
        { p: 'Kamu mengganti lampu 100 W dengan LED 14 W. Berapa yang kamu hemat selama lampu menyala?', o: ['86 W', '14 W', '114 W', 'Tidak ada'], c: 0 },
        { p: 'Sebaiknya apa yang dilakukan dengan perangkat yang tidak dipakai?', o: ['Mencabut stekernya atau mematikannya sepenuhnya', 'Membiarkannya dalam mode siaga', 'Menutupinya', 'Menjemurnya di bawah matahari'], c: 0 },
        { p: 'Dalam satuan apa listrik ditagih di rekening?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Perangkat 1000 W yang menyala 2 jam memakai…', o: ['2 kWh', '2000 kWh', '0,5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'Jaringan di rumahmu',
      teoria: [
        'Modem menghubungkan rumahmu ke internet; router membagi koneksi itu ke perangkat-perangkatmu, lewat kabel (Ethernet) atau Wi-Fi. Setiap perangkat mendapat alamat IP di dalam jaringan rumah.',
        'Wi-Fi 2,4 GHz menjangkau lebih jauh dan lebih baik menembus dinding; 5 GHz lebih cepat tetapi jangkauannya lebih pendek. Letakkan router di tempat tinggi dan di tengah, jauh dari microwave dan dinding tebal.',
        'Lindungi jaringan: ganti kata sandi bawaan router, gunakan enkripsi WPA2 atau WPA3, dan perbarui firmware-nya. Untuk perangkat yang tidak berpindah (TV, konsol, komputer meja), kabel tetap yang paling stabil.',
      ],
      ejemplo: {
        enunciado: 'Wi-Fi lemah di kamar paling belakang. Apa yang kamu lakukan?',
        pasos: [{ texto: 'Pindahkan router ke tempat tinggi dan di tengah, lalu coba pita 2,4 GHz, yang lebih baik menembus dinding.' }, { texto: 'Jika belum cukup, pasang repeater atau sistem mesh di tengah jalan.' }],
      },
      preguntas: [
        { p: 'Apa yang membagi koneksi ke perangkat-perangkat di rumah?', o: ['Router', 'Meteran listrik', 'Kabel antena', 'Modem tetangga'], c: 0 },
        { p: 'Pita Wi-Fi mana yang menjangkau lebih jauh dan lebih baik menembus dinding?', o: ['2,4 GHz', '5 GHz', '60 GHz', 'Semuanya sama'], c: 0 },
        { p: 'Pita mana yang biasanya lebih cepat tetapi jangkauannya lebih pendek?', o: ['5 GHz', '2,4 GHz', '900 MHz', 'Tidak ada'], c: 0 },
        { p: 'Di mana tempat terbaik untuk router?', o: ['Di tempat tinggi dan di tengah', 'Di dalam lemari logam', 'Di samping microwave', 'Di lantai gudang bawah tanah'], c: 0 },
        { p: 'Apa langkah pertama untuk melindungi router?', o: ['Mengganti kata sandi bawaan', 'Mengecatnya', 'Mematikannya di malam hari', 'Memberinya sarung'], c: 0 },
        { p: 'Enkripsi Wi-Fi apa yang dianjurkan sekarang?', o: ['WPA2 atau WPA3', 'Tanpa enkripsi', 'WEP', 'Jaringan terbuka'], c: 0 },
        { p: 'Apa itu alamat IP?', o: ['Nomor yang mengenali sebuah perangkat di jaringan', 'Kata sandi Wi-Fi', 'Kecepatan internet', 'Nama router'], c: 0 },
        { p: 'Koneksi mana yang paling stabil untuk TV atau konsol yang tidak berpindah?', o: ['Kabel Ethernet', 'Wi-Fi yang paling jauh', 'Bluetooth', 'Data seluler'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Memahami listrik rumah membuatmu bisa mengganti stopkontak, memilih kabel, atau tahu berapa daya sebuah alat, dengan aman.',
      errores: [
        'Bekerja saat listrik menyala: matikan di panel dan periksa dengan tespen.',
        'Mencampuradukkan watt (daya) dengan kWh (energi yang terpakai dalam waktu).',
        'Memakai kabel yang lebih kecil dari kebutuhan arus: kabelnya panas.',
      ],
      consejo: 'Siapkan $V = I · R$ dan $P = V · I$: hampir semua hitungan listrik rumah berasal dari sana.',
    },
    obra: {
      intro: 'Mengukur dengan benar, memilih alat yang tepat, dan menghitung bahan adalah pembeda pekerjaan profesional dari yang asal jadi.',
      errores: [
        'Memotong tanpa mengukur dua kali.',
        'Mencampur inci dan milimeter dalam satu gambar.',
        'Membeli cat pas-pasan: beli sedikit lebih untuk lapisan kedua dan perbaikan.',
      ],
      consejo: 'Buat buku catatan kerja berisi ukuran, hitungan, dan daftar belanja sebelum pergi ke toko bangunan.',
    },
    mantenimiento: {
      intro: 'Air, kayu, dan beton: yang kamu butuhkan untuk memperbaiki kebocoran, membuat mebel, atau mengecor lantai kecil.',
      errores: [
        'Memperbaiki pipa tanpa menutup katup utama.',
        'Menambah air ke adukan agar mudah dikerjakan: kekuatannya hilang.',
        'Lupa memperhitungkan alur gergaji saat merencanakan potongan.',
      ],
      consejo: 'Sebelum tiap pekerjaan, buat daftar: bahan, alat, pelindung, dan di mana air atau listrik dimatikan.',
    },
    energia: {
      intro: 'Menghasilkan energi sendiri, memakai lebih sedikit, dan punya jaringan rumah yang cepat dan aman: itulah yang kita harapkan dari rumah modern sekarang.',
      errores: [
        'Menghitung panel tanpa memperhitungkan jam matahari di tempatmu.',
        'Mengira mematikan dengan remote sudah cukup: perangkat dalam mode siaga tetap menyedot listrik.',
        'Membiarkan router dengan kata sandi bawaan.',
      ],
      consejo: 'Ambil tagihan listrikmu: dengan kWh bulan itu dan rumus-rumus ini kamu akan tahu berapa panel atau berapa penghematan yang bisa kamu harapkan.',
    },
  },
}
