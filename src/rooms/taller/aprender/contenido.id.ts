import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Listrik di rumah',
    obra: 'Mengukur, memotong, dan mengecat',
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
  },
}
