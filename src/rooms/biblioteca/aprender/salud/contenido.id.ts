import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'Tubuh manusia',
    nutricion: 'Gizi',
    prevencion: 'Pencegahan dan pertolongan pertama',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Sistem-sistem tubuh',
      teoria: [
        'Tubuh tersusun dalam tingkatan: sel, jaringan, organ, dan sistem organ. Setiap sistem menyatukan organ-organ yang bekerja sama: sistem pencernaan mengolah makanan, sistem pernapasan menukar gas, sistem peredaran darah mengedarkan darah, sistem saraf mengatur, dan sistem imun bertahan.',
        'Sistem-sistem tidak bekerja sendiri-sendiri: saat berlari, sistem saraf memberi perintah, otot dan tulang (sistem gerak) bergerak, sistem pernapasan mengambil lebih banyak oksigen, dan peredaran darah membawanya lebih cepat ke otot.',
        'Homeostasis adalah keseimbangan di dalam yang dijaga tubuh: suhu sekitar 37 °C, air, gula darah, tekanan. Saat sesuatu bergeser, tubuh bereaksi: berkeringat saat panas atau menggigil saat dingin adalah contohnya.',
      ],
      ejemplo: {
        enunciado: 'Sistem apa saja yang bekerja saat kamu makan apel?',
        pasos: [{ texto: 'Sistem pencernaan menghancurkannya, mencernanya, dan menyerap zat gizinya di usus.' }, { texto: 'Peredaran darah mengedarkan zat gizi itu, dan sistem saraf mengatur mengunyah dan menelan.' }],
      },
      preguntas: [
        { p: 'Bagaimana urutan susunan tubuh yang benar?', o: ['Sel, jaringan, organ, sistem', 'Organ, sel, sistem, jaringan', 'Jaringan, sel, sistem, organ', 'Sistem, organ, sel, jaringan'], c: 0 },
        { p: 'Sistem apa yang menukar oksigen dan karbon dioksida?', o: ['Sistem pernapasan', 'Sistem pencernaan', 'Sistem saraf', 'Sistem ekskresi'], c: 0 },
        { p: 'Sistem apa yang melindungi tubuh dari kuman?', o: ['Sistem imun', 'Sistem rangka', 'Sistem pencernaan', 'Sistem endokrin'], c: 0 },
        { p: 'Apa itu homeostasis?', o: ['Keseimbangan di dalam yang dijaga tubuh', 'Penyakit darah', 'Pertumbuhan tulang', 'Pencernaan lemak'], c: 0 },
        { p: 'Mengapa kita berkeringat saat panas?', o: ['Untuk menurunkan suhu tubuh', 'Untuk mendapat air', 'Agar pencernaan lebih baik', 'Untuk menghasilkan energi'], c: 0, x: 'Saat menguap, keringat membawa panas dari kulit.' },
        { p: 'Organ apa yang menyaring darah dan membuat urine?', o: ['Ginjal', 'Hati', 'Paru-paru', 'Lambung'], c: 0 },
        { p: 'Berapa kira-kira suhu tubuh normal?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Sistem apa yang menghasilkan hormon, seperti insulin?', o: ['Sistem endokrin', 'Sistem pernapasan', 'Sistem otot', 'Sistem limfatik'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'Jantung dan peredaran darah',
      teoria: [
        'Jantung adalah otot dengan empat ruang (dua serambi dan dua bilik) yang memompa tanpa henti. Arteri membawa darah keluar dari jantung; vena mengembalikannya; kapiler yang sangat halus melakukan pertukaran dengan setiap sel.',
        'Ada dua peredaran: peredaran kecil, yang membawa darah ke paru-paru untuk mengambil oksigen, dan peredaran besar, yang mengedarkannya ke seluruh tubuh. Saat istirahat, orang dewasa biasanya memiliki 60 sampai 100 denyut per menit.',
        'Denyut nadi diukur di pergelangan tangan atau leher: hitung denyut selama 15 detik lalu kalikan 4. Perkiraan sederhana denyut jantung maksimum adalah $220 − usia$, berguna untuk menakar intensitas olahraga.',
      ],
      formula: 'DJmaks ≈ 220 − usia',
      ejemplo: {
        enunciado: 'Kamu menghitung 18 denyut dalam 15 detik. Berapa denyut nadimu?',
        pasos: [{ texto: '15 detik adalah seperempat menit: kalikan 4.' }, { texto: '$18 · 4 = 72$ denyut per menit: normal saat istirahat.' }],
      },
      preguntas: [
        { p: 'Berapa ruang yang dimiliki jantung manusia?', o: ['Empat', 'Dua', 'Tiga', 'Enam'], c: 0 },
        { p: 'Pembuluh apa yang membawa darah dari jantung ke tubuh?', o: ['Arteri', 'Vena', 'Saraf', 'Pembuluh limfa'], c: 0 },
        { p: 'Di mana terjadi pertukaran zat dengan sel?', o: ['Di kapiler', 'Di aorta', 'Di serambi', 'Di katup'], c: 0 },
        { p: 'Untuk apa peredaran darah kecil?', o: ['Agar darah mengambil oksigen', 'Untuk mencerna makanan', 'Untuk menyaring urine', 'Untuk membuat hormon'], c: 0 },
        { p: 'Berapa denyut nadi normal orang dewasa saat istirahat?', o: ['60 sampai 100 denyut per menit', '20 sampai 40', '150 sampai 200', 'Lebih dari 220'], c: 0 },
        { p: 'Di mana denyut nadi mudah diukur?', o: ['Di pergelangan tangan atau leher', 'Di lutut', 'Di telinga', 'Di siku'], c: 0 },
        { p: 'Menurut rumus 220 − usia, berapa perkiraan denyut jantung maksimum pada usia 40?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ denyut per menit.' },
        { p: 'Apa yang membantu menjaga jantung tetap sehat?', o: ['Olahraga teratur dan tidak merokok', 'Tidur lebih sedikit', 'Makan lebih banyak garam', 'Duduk seharian'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'Otak dan saraf',
      teoria: [
        'Sistem saraf punya bagian pusat (otak dan sumsum tulang belakang) dan bagian tepi (saraf-saraf yang menjangkau seluruh tubuh). Selnya, neuron, berkomunikasi dengan sinyal listrik dan kimia melalui sinapsis.',
        'Setiap bagian otak punya keahlian: korteks depan merencanakan dan memutuskan, lobus oksipital mengolah penglihatan, otak kecil mengatur gerak dan keseimbangan, dan batang otak mengendalikan napas dan detak jantung.',
        'Refleks, seperti menarik tangan dari benda panas, lewat sumsum tulang belakang tanpa menunggu otak: karena itu sangat cepat. Tidur yang cukup penting: saat tidur otak memperkuat ingatan dan membersihkan sisa-sisa zat.',
      ],
      ejemplo: {
        enunciado: 'Kamu menyentuh panci panas dan menarik tangan sebelum merasa sakit. Mengapa?',
        pasos: [{ texto: 'Itu refleks: sinyal berjalan dari saraf ke sumsum tulang belakang lalu kembali ke otot.' }, { texto: 'Pesan ke otak, yang menimbulkan rasa sakit, tiba sesaat kemudian.' }],
      },
      preguntas: [
        { p: 'Apa yang membentuk sistem saraf pusat?', o: ['Otak dan sumsum tulang belakang', 'Saraf lengan dan kaki', 'Jantung dan pembuluh darah', 'Mata dan telinga'], c: 0 },
        { p: 'Apa nama sel yang menghantarkan impuls saraf?', o: ['Neuron', 'Sel darah merah', 'Sel tulang', 'Keping darah'], c: 0 },
        { p: 'Apa nama sambungan antara dua neuron?', o: ['Sinapsis', 'Arteri', 'Alveolus', 'Tendon'], c: 0 },
        { p: 'Bagian otak mana yang mengatur keseimbangan?', o: ['Otak kecil', 'Lobus frontal', 'Kelenjar hipofisis', 'Talamus'], c: 0 },
        { p: 'Apa yang dikendalikan batang otak?', o: ['Napas dan detak jantung', 'Bahasa tulis', 'Penglihatan warna', 'Penciuman'], c: 0 },
        { p: 'Mengapa refleks sangat cepat?', o: ['Karena sinyal lewat sumsum tulang belakang tanpa menunggu otak', 'Karena disengaja', 'Karena dikendalikan lambung', 'Karena berjalan lewat darah'], c: 0 },
        { p: 'Lobus mana yang terutama mengolah penglihatan?', o: ['Lobus oksipital', 'Lobus frontal', 'Lobus temporal', 'Lobus parietal'], c: 0 },
        { p: 'Apa yang dilakukan otak saat tidur, antara lain?', o: ['Memperkuat ingatan', 'Berhenti bekerja sama sekali', 'Membuat sel darah merah', 'Mencerna makan malam'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Makronutrien',
      teoria: [
        'Makronutrien adalah zat yang paling banyak kita makan dan memberi kita energi: karbohidrat (roti, nasi, buah), protein (daging, telur, kacang-kacangan) dan lemak (minyak, kacang). Energi diukur dalam kilokalori (kkal).',
        'Satu gram karbohidrat atau protein memberi sekitar 4 kkal; satu gram lemak sekitar 9. Karena itu makanan berlemak menyimpan banyak energi dalam volume kecil. Serat, sejenis karbohidrat, hampir tidak memberi energi tetapi membantu pencernaan.',
        'Protein membangun dan memperbaiki jaringan; karbohidrat adalah bahan bakar favorit otak dan otot; lemak membentuk membran sel dan mengangkut vitamin. Pola makan seimbang menggabungkan ketiganya, dengan lebih banyak sayur, kacang-kacangan, dan biji-bijian utuh daripada makanan ultraproses.',
      ],
      formula: 'kkal = 4 · karbohidrat + 4 · protein + 9 · lemak',
      ejemplo: {
        enunciado: 'Sebuah yoghurt berisi 12 g karbohidrat, 6 g protein, dan 3 g lemak. Berapa kkal yang diberikannya?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kkal.' }],
      },
      preguntas: [
        { p: 'Kira-kira berapa kkal yang diberikan satu gram lemak?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Kira-kira berapa kkal yang diberikan satu gram protein?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Apa fungsi utama protein?', o: ['Membangun dan memperbaiki jaringan', 'Mewarnai kulit', 'Menyimpan air', 'Membuat serat'], c: 0 },
        { p: 'Makanan mana yang kaya karbohidrat?', o: ['Nasi', 'Minyak', 'Telur', 'Mentega'], c: 0 },
        { p: 'Apa yang dilakukan serat?', o: ['Membantu pencernaan dan hampir tidak memberi energi', 'Memberi banyak energi cepat', 'Memberi protein berkualitas', 'Memberi vitamin D'], c: 0 },
        { p: 'Makanan mana yang merupakan sumber protein nabati yang baik?', o: ['Lentil', 'Gula', 'Selada', 'Air'], c: 0 },
        { p: 'Mengapa kacang-kacangan tinggi kalori?', o: ['Karena kaya lemak', 'Karena banyak mengandung air', 'Karena berserat', 'Karena asin'], c: 0 },
        { p: 'Apa bahan bakar favorit otak?', o: ['Glukosa (karbohidrat)', 'Lemak jenuh', 'Protein', 'Garam'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Berat badan, IMT, dan keseimbangan energi',
      teoria: [
        'Indeks massa tubuh menghubungkan berat dengan tinggi badan: $IMT = berat / tinggi²$ (kg dan meter). Pada orang dewasa, 18,5 sampai 24,9 dianggap berat normal; 25 sampai 29,9 kelebihan berat; 30 atau lebih obesitas.',
        'IMT adalah panduan cepat, bukan diagnosis: ia tidak membedakan otot dari lemak, sehingga atlet berotot bisa mendapat angka tinggi. Lingkar pinggang menambah informasi tentang lemak perut, yang paling terkait dengan risiko jantung dan pembuluh darah.',
        'Berat badan berubah menurut keseimbangan energi: jika kamu memasukkan lebih banyak energi daripada yang kamu pakai, tubuh menyimpannya; jika memakai lebih banyak, tubuh memakai cadangan. Bergerak setiap hari, tidur cukup, dan makan makanan yang sedikit diolah lebih membantu daripada diet ekstrem.',
      ],
      formula: 'IMT = berat (kg) / tinggi² (m)',
      ejemplo: {
        enunciado: 'Seseorang berbobot 72 kg dan tingginya 1,75 m. Berapa IMT-nya?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: berat normal.' }],
      },
      preguntas: [
        { p: 'Apa yang dihubungkan oleh IMT?', o: ['Berat dengan tinggi badan', 'Usia dengan denyut nadi', 'Lemak dengan air', 'Tinggi dengan usia'], c: 0 },
        { p: 'Pada orang dewasa, IMT berapa yang dianggap berat normal?', o: ['18,5 sampai 24,9', '10 sampai 15', '30 sampai 35', 'Lebih dari 40'], c: 0 },
        { p: 'IMT 27 pada orang dewasa menunjukkan…', o: ['Kelebihan berat badan', 'Berat badan kurang', 'Berat normal', 'Obesitas berat'], c: 0 },
        { p: 'Apa salah satu keterbatasan IMT?', o: ['Tidak membedakan otot dari lemak', 'Hanya berlaku untuk anak-anak', 'Butuh tes darah', 'Berubah setiap jam'], c: 0 },
        { p: 'Ukuran apa yang memberi informasi tentang lemak perut?', o: ['Lingkar pinggang', 'Ukuran sepatu', 'Denyut nadi', 'Suhu'], c: 0 },
        { p: 'Jika berminggu-minggu kamu memasukkan lebih banyak energi daripada yang dipakai, biasanya kamu…', o: ['Bertambah berat', 'Turun berat', 'Selalu tetap sama', 'Bertambah tinggi'], c: 0 },
        { p: 'Apa yang paling membantu menjaga berat sehat dalam jangka panjang?', o: ['Bergerak setiap hari dan makan makanan yang sedikit diolah', 'Melewatkan makan', 'Diet satu jenis makanan', 'Tidur sangat sedikit'], c: 0 },
        { p: 'Seseorang berbobot 60 kg dengan tinggi 1,60 m. Berapa kira-kira IMT-nya?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitamin, mineral, dan air',
      teoria: [
        'Mikronutrien dibutuhkan dalam jumlah kecil tetapi sangat penting. Vitamin mengatur proses: C membantu daya tahan tubuh dan penyerapan zat besi, D membantu mengikat kalsium, A untuk penglihatan, B12 untuk membentuk sel darah merah.',
        'Mineral membentuk struktur dan mengatur fungsi: kalsium untuk tulang; zat besi untuk hemoglobin yang mengangkut oksigen; natrium dan kalium untuk keseimbangan cairan. Kelebihan garam berkaitan dengan tekanan darah tinggi.',
        'Air adalah lebih dari separuh berat tubuh. Air hilang saat bernapas, berkeringat, dan buang air kecil, dan harus diganti; rasa haus dan urine yang gelap memberi tanda kekurangan. Buah dan sayur yang beragam memberi hampir semua mikronutrien.',
      ],
      ejemplo: {
        enunciado: 'Mengapa sebaiknya makan buah kaya vitamin C bersama kacang lentil?',
        pasos: [{ texto: 'Lentil memberi zat besi nabati, yang sulit diserap.' }, { texto: 'Vitamin C meningkatkan penyerapan itu.' }],
      },
      preguntas: [
        { p: 'Vitamin apa yang membantu mengikat kalsium di tulang?', o: ['D', 'C', 'K', 'B1'], c: 0 },
        { p: 'Mineral apa yang menjadi bagian dari hemoglobin?', o: ['Zat besi', 'Natrium', 'Yodium', 'Fluor'], c: 0 },
        { p: 'Kelebihan garam berkaitan dengan apa?', o: ['Tekanan darah tinggi', 'Rabun jauh', 'Rambut rontok', 'Kurang tidur'], c: 0 },
        { p: 'Vitamin apa yang dibuat di kulit dengan sinar matahari?', o: ['D', 'A', 'C', 'B12'], c: 0 },
        { p: 'Tanda apa yang menunjukkan kekurangan air?', o: ['Haus dan urine gelap', 'Urine sangat bening', 'Lebih bertenaga', 'Ingin makan manis'], c: 0 },
        { p: 'Mineral apa yang penting untuk tulang dan gigi?', o: ['Kalsium', 'Natrium', 'Tembaga', 'Zat besi'], c: 0 },
        { p: 'Vitamin apa yang terutama ada di makanan hewani dan membentuk sel darah merah?', o: ['B12', 'C', 'E', 'K'], c: 0 },
        { p: 'Kira-kira berapa bagian berat tubuh yang berupa air?', o: ['Lebih dari separuh', 'Sekitar 10 %', 'Sekitar 90 %', 'Hampir tidak ada'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Kebiasaan sehat',
      teoria: [
        'Sebagian besar kesehatan ditentukan dalam keseharian. Untuk orang dewasa, anjuran umumnya adalah setidaknya 150 menit aktivitas sedang per minggu (seperti jalan cepat), ditambah latihan kekuatan dua kali seminggu, dan sering bergerak alih-alih duduk berjam-jam.',
        'Tidur 7 sampai 9 jam membuat tubuh pulih dan pikiran memperkuat apa yang dipelajari. Jam tidur teratur, sedikit layar sebelum tidur, serta kamar yang gelap dan sejuk membantu tidur lebih nyenyak.',
        'Tidak merokok, membatasi alkohol, menjaga kesehatan mental, dan pemeriksaan rutin (tekanan darah, tes laboratorium, skrining sesuai usia) mencegah banyak penyakit. Perubahan kecil yang konsisten lebih berhasil daripada perubahan drastis.',
      ],
      ejemplo: {
        enunciado: 'Kamu berjalan cepat 30 menit, 5 hari seminggu. Apakah kamu memenuhi anjuran aktivitas?',
        pasos: [{ texto: '$30 · 5 = 150$ menit aktivitas sedang per minggu.' }, { texto: 'Ya: kamu mencapai batas minimum. Tambahkan latihan kekuatan dua hari untuk melengkapinya.' }],
      },
      preguntas: [
        { p: 'Berapa banyak aktivitas sedang per minggu yang dianjurkan untuk orang dewasa?', o: ['Setidaknya 150 menit', '10 menit', '30 menit', 'Hanya akhir pekan'], c: 0 },
        { p: 'Berapa jam tidur yang dianjurkan untuk orang dewasa?', o: ['7 sampai 9', '3 sampai 4', '11 sampai 12', 'Tidak penting'], c: 0 },
        { p: 'Apa yang membantu tidur lebih nyenyak?', o: ['Jam tidur teratur dan sedikit layar sebelum tidur', 'Kopi di malam hari', 'Kamar yang sangat terang', 'Makan malam besar dan sangat larut'], c: 0 },
        { p: 'Berapa kali seminggu latihan kekuatan dianjurkan?', o: ['Setidaknya dua kali', 'Tidak pernah', 'Sebulan sekali', 'Tujuh kali sehari'], c: 0 },
        { p: 'Kebiasaan mana yang paling banyak mencegah penyakit?', o: ['Tidak merokok', 'Melewatkan sarapan', 'Minum minuman bersoda', 'Tidur dengan TV menyala'], c: 0 },
        { p: 'Untuk apa pemeriksaan rutin?', o: ['Untuk menemukan masalah lebih awal', 'Agar tidak perlu tidur', 'Untuk menggantikan olahraga', 'Tidak untuk apa-apa'], c: 0 },
        { p: 'Perubahan kebiasaan seperti apa yang biasanya paling bertahan?', o: ['Kecil dan konsisten', 'Drastis dan mendadak', 'Hanya saat liburan', 'Yang tidak pernah dipantau'], c: 0 },
        { p: 'Apa yang sebaiknya dilakukan jika kamu duduk berjam-jam?', o: ['Sering berdiri dan bergerak', 'Duduk lebih tegak dan diam', 'Makan lebih banyak', 'Tidak ada'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Kuman, pertahanan tubuh, dan vaksin',
      teoria: [
        'Banyak penyakit disebabkan oleh kuman: bakteri, virus, jamur, dan parasit. Kuman menular lewat udara, sentuhan, air atau makanan yang tercemar, atau gigitan. Mencuci tangan adalah salah satu cara paling ampuh untuk memutus penularan.',
        'Sistem imun mengenali penyusup dan membuat antibodi; ia juga menyimpan ingatan, karena itu beberapa penyakit tidak terulang. Antibiotik bekerja melawan bakteri, bukan virus seperti virus pilek.',
        'Vaksin mengajari sistem imun mengenali kuman tanpa harus sakit. Jika sebagian besar orang divaksin, kuman lebih sedikit beredar dan ikut melindungi mereka yang tidak bisa divaksin (kekebalan kelompok). Berkat vaksinasi, cacar dinyatakan musnah pada 1980.',
      ],
      ejemplo: {
        enunciado: 'Mengapa minum antibiotik untuk pilek tidak ada gunanya?',
        pasos: [{ texto: 'Pilek disebabkan oleh virus.' }, { texto: 'Antibiotik hanya bekerja melawan bakteri; memakainya tanpa perlu juga membuat bakteri kebal.' }],
      },
      preguntas: [
        { p: 'Antibiotik bekerja melawan apa?', o: ['Bakteri', 'Virus', 'Alergi', 'Rasa sakit'], c: 0 },
        { p: 'Apa yang dibuat sistem imun untuk melumpuhkan penyusup?', o: ['Antibodi', 'Hormon', 'Enzim pencernaan', 'Glukosa'], c: 0 },
        { p: 'Bagaimana cara kerja vaksin?', o: ['Mengajari pertahanan tubuh mengenali kuman', 'Membunuh semua kuman di tubuh', 'Menggantikan sel darah putih', 'Menyembuhkan penyakit apa pun yang sudah parah'], c: 0 },
        { p: 'Apa itu kekebalan kelompok?', o: ['Semua orang terlindungi bila sebagian besar divaksin', 'Penyakit menular', 'Jenis antibiotik', 'Hanya memvaksin orang dewasa'], c: 0 },
        { p: 'Penyakit apa yang dinyatakan musnah pada 1980 berkat vaksin?', o: ['Cacar', 'Flu', 'Pilek', 'Cacar air'], c: 0 },
        { p: 'Apa salah satu cara paling ampuh mencegah penularan?', o: ['Mencuci tangan', 'Minum antibiotik untuk berjaga-jaga', 'Tidur dengan jendela tertutup', 'Makan pedas'], c: 0 },
        { p: 'Apa penyebab pilek biasa?', o: ['Virus', 'Bakteri', 'Udara dingin saja', 'Jamur'], c: 0 },
        { p: 'Apa akibat penggunaan antibiotik yang salah?', o: ['Bakteri menjadi kebal', 'Virus menghilang', 'Tulang tumbuh', 'Tidak ada'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Pertolongan pertama',
      teoria: [
        'Dalam keadaan darurat, urutannya: Amankan, Panggil bantuan, Tolong. Pastikan dulu tidak ada bahaya bagimu maupun korban, telepon nomor darurat negaramu, lalu bantu sebisamu.',
        'Jika seseorang tidak merespons dan tidak bernapas normal, mulailah resusitasi jantung paru (RJP): tekan bagian tengah dada dengan kuat dan cepat, 100–120 kali per menit. Jika kamu terlatih, selingi 30 tekanan dengan 2 napas bantuan; jika tidak, cukup tekanan saja. Jika ada defibrilator (AED), gunakan sesuai petunjuknya.',
        'Situasi umum lainnya: pada perdarahan, tekan luka dengan kain bersih; pada luka bakar ringan, aliri air sejuk sekitar 10 sampai 20 menit, tanpa es atau ramuan rumahan; pada tersedak yang masih batuk, dorong untuk terus batuk, dan jika tidak bisa bernapas, tepukan di punggung dan hentakan perut.',
      ],
      formula: 'RJP: 30 tekanan + 2 napas · 100–120 per menit',
      ejemplo: {
        enunciado: 'Kamu menemukan seseorang tergeletak di jalan. Apa yang kamu lakukan pertama kali?',
        pasos: [{ texto: 'Amankan: pastikan tidak ada lalu lintas atau bahaya lain.' }, { texto: 'Periksa apakah ia merespons dan bernapas, panggil layanan darurat, dan jika ia tidak bernapas normal, mulai RJP.' }],
      },
      preguntas: [
        { p: 'Apa urutan dasar dalam keadaan darurat?', o: ['Amankan, panggil bantuan, tolong', 'Tolong, amankan, panggil bantuan', 'Panggil bantuan lalu pergi', 'Menunggu orang lain datang'], c: 0 },
        { p: 'Berapa kecepatan tekanan dada dalam RJP?', o: ['100–120 per menit', '20–30 per menit', '200–250 per menit', 'Satu kali tiap 10 detik'], c: 0 },
        { p: 'Kapan RJP dimulai?', o: ['Jika orang itu tidak merespons dan tidak bernapas normal', 'Jika ia sakit kepala', 'Jika ia demam', 'Jika ia tidur dan bernapas baik'], c: 0 },
        { p: 'Berapa perbandingan tekanan dan napas bantuan pada RJP dewasa?', o: ['30 dan 2', '5 dan 1', '15 dan 15', '2 dan 30'], c: 0 },
        { p: 'Apa yang dilakukan pada luka bakar ringan?', o: ['Aliri air sejuk beberapa menit', 'Tempelkan es langsung', 'Oleskan mentega', 'Pecahkan lepuhnya'], c: 0 },
        { p: 'Apa yang dilakukan pada luka yang berdarah?', o: ['Menekannya dengan kain bersih', 'Membersihkannya dengan alkohol dan membiarkannya terbuka', 'Menaburkan tanah', 'Mengabaikannya'], c: 0 },
        { p: 'Untuk apa AED?', o: ['Memberi kejutan listrik yang dapat memulihkan irama jantung', 'Mengukur demam', 'Membidai patah tulang', 'Memberi oksigen'], c: 0 },
        { p: 'Jika seseorang tersedak tetapi batuk dengan kuat, apa yang kamu lakukan?', o: ['Mendorongnya terus batuk', 'Langsung memberinya air', 'Membaringkannya telentang', 'Memukul dadanya'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Bagaimana tubuh tersusun dan bagaimana sistem-sistemnya bekerja sama: dari jantung yang memompa sampai otak yang mengatur.',
      errores: [
        'Memikirkan organ secara terpisah: hampir semua yang kamu lakukan melibatkan beberapa sistem sekaligus.',
        'Tertukar antara arteri dan vena: arteri keluar dari jantung, vena kembali ke jantung.',
        'Mengira refleks diputuskan otak: refleks lewat sumsum tulang belakang.',
      ],
      consejo: 'Ukur denyut nadimu saat istirahat dan setelah naik tangga: kamu akan melihat peredaran darah menyesuaikan diri seketika.',
    },
    nutricion: {
      intro: 'Dari apa makanan tersusun dan apa yang dilakukannya di tubuh: energi, pembangunan, dan pengaturan, serta kaitannya dengan berat badan.',
      errores: [
        'Lupa bahwa lemak memberi lebih dari dua kali energi per gram dibanding karbohidrat atau protein.',
        'Menganggap IMT sebagai diagnosis: ia hanya panduan yang tidak membedakan otot dari lemak.',
        'Mengira vitamin memberi energi: vitamin mengatur proses, tetapi tidak berkalori.',
      ],
      consejo: 'Baca label makanan yang sering kamu makan dan hitung kkal-nya dengan rumus di unit ini.',
    },
    prevencion: {
      intro: 'Apa yang paling melindungi kesehatan: kebiasaan sehari-hari, pertahanan tubuh dan vaksin, serta apa yang dilakukan pada menit-menit pertama keadaan darurat. Ini informasi umum: bila ragu, tanyakan kepada tenaga kesehatan.',
      errores: [
        'Memakai antibiotik untuk virus seperti pilek: tidak berguna dan memicu kekebalan bakteri.',
        'Menaruh es atau ramuan rumahan pada luka bakar: yang benar adalah air sejuk.',
        'Mulai menolong tanpa mengamankan diri atau memanggil layanan darurat lebih dulu.',
      ],
      consejo: 'Cari kursus tatap muka pertolongan pertama dan RJP: berlatih pada manekin tidak tergantikan oleh teori.',
    },
  },
}
