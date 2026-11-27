import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Masyarakat dan budaya',
    economia: 'Ekonomi',
    politica: 'Politik dan kewarganegaraan',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Hidup bermasyarakat',
      teoria: [
        'Sosiologi mempelajari bagaimana orang mengorganisasi diri dalam kelompok dan masyarakat. Sejak lahir kita mempelajari norma, nilai, dan kebiasaan lingkungan kita: inilah sosialisasi, dan agen pertamanya adalah keluarga, sekolah, teman, dan media.',
        'Setiap orang menempati posisi atau status (anak perempuan, pelajar, pekerja), dan pada setiap posisi diharapkan suatu peran, yaitu perilaku tertentu. Lembaga atau institusi —keluarga, sekolah, negara, pasar, atau agama— adalah cara yang stabil untuk mengatur kehidupan bersama.',
        'Masyarakat terstratifikasi: sumber daya, kekuasaan, dan prestise tidak terbagi rata, sehingga terbentuk kelas atau lapisan sosial. Mobilitas sosial adalah kemungkinan berpindah posisi; para sosiolog meneliti apa yang mendorong atau menghambatnya, seperti pendidikan atau latar belakang keluarga.',
      ],
      ejemplo: {
        enunciado: 'Seorang anak belajar memberi salam dengan berjabat tangan karena melihatnya di rumah dan di sekolah. Proses apakah ini?',
        pasos: [{ texto: 'Ia sedang mempelajari norma lingkungannya melalui keluarga dan sekolah.' }, { texto: 'Ini sosialisasi: begitulah kebiasaan diwariskan dari generasi ke generasi.' }],
      },
      preguntas: [
        { p: 'Apa yang dipelajari sosiologi?', o: ['Cara orang mengorganisasi diri dalam kelompok dan masyarakat', 'Benda-benda langit', 'Batuan', 'Tubuh manusia'], c: 0 },
        { p: 'Apa itu sosialisasi?', o: ['Mempelajari norma dan nilai lingkungan', 'Memakai media sosial', 'Pergi ke pesta', 'Pindah negara'], c: 0 },
        { p: 'Apa yang biasanya menjadi agen sosialisasi pertama?', o: ['Keluarga', 'Pemerintah', 'Perusahaan', 'Tentara'], c: 0 },
        { p: 'Apa itu peran sosial?', o: ['Perilaku yang diharapkan dari suatu posisi', 'Hanya peran dalam drama', 'Sejenis pajak', 'Sebuah media sosial'], c: 0 },
        { p: 'Manakah yang merupakan institusi sosial?', o: ['Sekolah', 'Awan', 'Sungai', 'Gunung api'], c: 0 },
        { p: 'Apa itu stratifikasi sosial?', o: ['Pembagian sumber daya, kekuasaan, dan prestise yang tidak merata dalam lapisan', 'Pembagian tanah menjadi strata', 'Susunan sebuah gedung', 'Sejenis pemilihan umum'], c: 0 },
        { p: 'Apa itu mobilitas sosial?', o: ['Kemungkinan berpindah posisi sosial', 'Pindah rumah', 'Lalu lintas sebuah kota', 'Bepergian ke luar negeri'], c: 0 },
        { p: 'Faktor apa yang biasanya mendorong mobilitas sosial?', o: ['Pendidikan', 'Iklim', 'Tinggi badan', 'Zodiak'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Budaya dan keberagaman',
      teoria: [
        'Dalam ilmu sosial, budaya adalah segala sesuatu yang dipelajari dan dimiliki bersama oleh suatu kelompok: bahasa, kepercayaan, kebiasaan, makanan, seni, teknologi, dan nilai. Budaya tidak diwariskan lewat gen, melainkan ditularkan, dan berubah seiring waktu serta karena kontak antarbangsa.',
        'Antropologi mempelajari keberagaman budaya manusia. Metode klasiknya adalah kerja lapangan: tinggal berbulan-bulan bersama suatu komunitas dan mengamati sambil ikut serta. Bronisław Malinowski memopulerkannya pada awal abad ke-20 di Kepulauan Trobriand.',
        'Etnosentrisme adalah menilai budaya lain dengan ukuran budaya sendiri, seolah-olah budaya sendiri itulah yang «normal». Relativisme budaya mengajak memahami setiap praktik dalam konteksnya. Identitas diungkapkan lewat simbol dan ritual: bendera, perayaan, dan upacara peralihan seperti pernikahan atau wisuda.',
      ],
      ejemplo: {
        enunciado: 'Seorang pelancong mengatakan makanan di negara lain «aneh» karena tidak mirip dengan makanannya. Sikap apa yang ia tunjukkan?',
        pasos: [{ texto: 'Ia menilai budaya lain dengan menjadikan budayanya sendiri sebagai ukuran kenormalan.' }, { texto: 'Itu etnosentrisme; relativisme budaya akan mengajaknya memahami makanan itu dalam konteksnya.' }],
      },
      preguntas: [
        { p: 'Apa itu budaya dalam ilmu sosial?', o: ['Segala sesuatu yang dipelajari dan dimiliki bersama oleh suatu kelompok', 'Hanya seni di museum', 'Sesuatu yang diwariskan lewat gen', 'Hanya musik klasik'], c: 0 },
        { p: 'Bagaimana budaya diwariskan?', o: ['Dipelajari dan ditularkan', 'Diwariskan lewat gen', 'Dibeli', 'Tidak diwariskan'], c: 0 },
        { p: 'Apa yang dipelajari antropologi?', o: ['Keberagaman budaya manusia', 'Mineral', 'Iklim', 'Planet'], c: 0 },
        { p: 'Apa itu kerja lapangan?', o: ['Tinggal bersama komunitas dan mengamati sambil ikut serta', 'Menggarap ladang', 'Hanya melakukan survei lewat telepon', 'Membaca buku di perpustakaan'], c: 0 },
        { p: 'Apa itu etnosentrisme?', o: ['Menilai budaya lain dengan ukuran budaya sendiri', 'Mempelajari budaya lain secara mendalam', 'Berbicara beberapa bahasa', 'Tinggal di pusat kota'], c: 0 },
        { p: 'Apa yang diusulkan relativisme budaya?', o: ['Memahami setiap praktik dalam konteksnya', 'Bahwa satu budaya lebih unggul', 'Bahwa semua budaya sama dalam segala hal', 'Melarang kebiasaan'], c: 0 },
        { p: 'Pernikahan atau wisuda adalah contoh…', o: ['Upacara peralihan', 'Institusi ekonomi', 'Undang-undang', 'Sensus'], c: 0 },
        { p: 'Siapa yang memopulerkan kerja lapangan di Kepulauan Trobriand?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Plato'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Penduduk, migrasi, dan kota',
      teoria: [
        'Demografi mempelajari penduduk dengan angka. Angka kelahiran menghitung kelahiran per 1000 penduduk dalam setahun (‰), dan angka kematian menghitung kematian. Selisihnya adalah pertumbuhan alami; jika ditambah migrasi, diperoleh pertumbuhan yang sebenarnya.',
        'Penduduk dunia melampaui 8 miliar jiwa pada 2022. Banyak negara telah melewati «transisi demografi»: mula-mula angka kematian turun berkat kedokteran dan kebersihan sehingga penduduk tumbuh cepat, lalu angka kelahiran ikut turun. Kini sejumlah negara menua dan memiliki sedikit kelahiran.',
        'Migrasi memindahkan orang karena pekerjaan, studi, keluarga, atau untuk menghindari konflik dan bencana. Sejak 2007 lebih dari separuh umat manusia tinggal di kota. Kepadatan penduduk (jiwa per km²) membantu membandingkan wilayah yang sangat berbeda.',
      ],
      formula: 'angka kelahiran (‰) = kelahiran / penduduk · 1000 · kepadatan = penduduk / km²',
      ejemplo: {
        enunciado: 'Sebuah kota berpenduduk 200 000 jiwa mencatat 3000 kelahiran dan 1600 kematian dalam setahun. Berapa pertumbuhan alaminya?',
        pasos: [{ texto: 'Angka kelahiran: $3000 / 200 000 · 1000 = 15$ ‰. Angka kematian: $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Pertumbuhan alami: $15 − 8 = 7$ ‰, yaitu $0,7$ %.' }],
      },
      preguntas: [
        { p: 'Apa yang dipelajari demografi?', o: ['Penduduk', 'Gunung api', 'Hukum', 'Harga'], c: 0 },
        { p: 'Bagaimana angka kelahiran dinyatakan?', o: ['Kelahiran per 1000 penduduk', 'Kelahiran per negara', 'Penduduk per km²', 'Persentase lansia'], c: 0 },
        { p: 'Apa itu pertumbuhan alami?', o: ['Angka kelahiran dikurangi angka kematian', 'Angka kelahiran ditambah migrasi', 'Jumlah total penduduk', 'Luas sebuah negara'], c: 0 },
        { p: 'Kapan penduduk dunia melampaui 8 miliar jiwa?', o: ['Pada 2022', 'Pada 1900', 'Pada 1950', 'Belum melampauinya'], c: 0 },
        { p: 'Apa yang pertama kali turun dalam transisi demografi?', o: ['Angka kematian', 'Angka kelahiran', 'Migrasi', 'Luas wilayah'], c: 0 },
        { p: 'Bagaimana kepadatan penduduk dihitung?', o: ['Jumlah penduduk dibagi km²', 'Km² dibagi jumlah penduduk', 'Kelahiran dibagi kematian', 'Jumlah orang per keluarga'], c: 0 },
        { p: 'Sejak kapan lebih dari separuh umat manusia tinggal di kota?', o: ['Sejak sekitar 2007', 'Sejak Abad Pertengahan', 'Sejak 1800', 'Belum pernah terjadi'], c: 0 },
        { p: 'Apa alasan umum orang bermigrasi?', o: ['Mencari pekerjaan', 'Mengganti zodiak', 'Belajar berenang', 'Melihat gerhana'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Penawaran, permintaan, dan keputusan',
      teoria: [
        'Ekonomi mempelajari cara kita memakai sumber daya yang langka untuk memenuhi kebutuhan. Karena tidak bisa memiliki semuanya, memilih berarti merelakan sesuatu: biaya peluang adalah nilai alternatif terbaik yang kamu lepaskan. Satu jam belajar «berharga» satu jam bermain yang tidak kamu nikmati.',
        'Di pasar, permintaan adalah berapa banyak konsumen ingin membeli pada setiap harga: makin mahal, makin sedikit yang dibeli. Penawaran adalah berapa banyak produsen ingin menjual: makin mahal, makin banyak yang ditawarkan. Titik pertemuan keduanya adalah harga keseimbangan.',
        'Jika harga di atas keseimbangan, barang berlebih (kelebihan penawaran); jika di bawahnya, barang kurang (kelangkaan). Harga maksimum yang ditetapkan undang-undang di bawah keseimbangan menimbulkan kelangkaan. Ketika permintaan suatu barang naik, misalnya karena sedang tren, harganya cenderung naik.',
      ],
      formula: 'keseimbangan: Qd = Qs',
      ejemplo: {
        enunciado: 'Permintaan Qd = 100 − 2·P dan penawaran Qs = 20 + 2·P. Berapa harga keseimbangannya?',
        pasos: [{ texto: 'Samakan: $100 − 2·P = 20 + 2·P$, jadi $80 = 4·P$.' }, { texto: '$P = 20$, dan jumlah yang diperdagangkan $Q = 20 + 2 · 20 = 60$ unit.' }],
      },
      preguntas: [
        { p: 'Apa itu biaya peluang?', o: ['Nilai alternatif terbaik yang kamu lepaskan', 'Harga barang yang sedang diskon', 'Sejenis pajak', 'Upah minimum'], c: 0 },
        { p: 'Jika harga suatu barang naik, biasanya jumlah yang diminta…', o: ['Turun', 'Naik', 'Tidak berubah', 'Hilang sama sekali'], c: 0 },
        { p: 'Jika harga naik, biasanya jumlah yang ditawarkan…', o: ['Naik', 'Turun', 'Tidak berubah', 'Menjadi nol'], c: 0 },
        { p: 'Apa itu harga keseimbangan?', o: ['Harga saat jumlah yang diminta sama dengan jumlah yang ditawarkan', 'Harga tertinggi yang mungkin', 'Harga yang selalu ditetapkan pemerintah', 'Harga pokok'], c: 0 },
        { p: 'Jika harga di bawah keseimbangan, terjadi…', o: ['Kelangkaan', 'Kelebihan penawaran', 'Keseimbangan', 'Pasti inflasi'], c: 0 },
        { p: 'Apa akibat harga maksimum yang ditetapkan di bawah keseimbangan?', o: ['Kelangkaan', 'Barang berlebih', 'Penawaran bertambah', 'Tidak ada'], c: 0 },
        { p: 'Jika suatu barang sedang tren dan permintaannya naik, harganya cenderung…', o: ['Naik', 'Turun', 'Selalu tetap', 'Menjadi nol'], c: 0 },
        { p: 'Apa yang dipelajari ekonomi?', o: ['Cara memakai sumber daya langka untuk memenuhi kebutuhan', 'Hanya uang di bank', 'Hanya bursa saham', 'Batuan dan mineral'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'PDB, inflasi, dan lapangan kerja',
      teoria: [
        'Makroekonomi melihat perekonomian satu negara secara keseluruhan. Produk domestik bruto (PDB) adalah nilai seluruh barang dan jasa akhir yang diproduksi dalam setahun; jika dibagi jumlah penduduk menjadi PDB per kapita, yang berguna untuk membandingkan negara, meski tidak mengukur bagaimana kekayaan dibagi ataupun kesejahteraan.',
        'Inflasi adalah kenaikan harga secara umum: dengan uang yang sama, barang yang bisa dibeli makin sedikit. Inflasi diukur dengan indeks harga sekeranjang barang. Inflasi yang rendah dan stabil dianggap sehat; inflasi yang sangat tinggi memiskinkan, terutama bagi mereka yang hidup dari gaji tetap.',
        'Pengangguran menghitung orang yang mencari kerja tetapi tidak mendapatkannya. Pemerintah memakai kebijakan fiskal (pajak dan belanja negara), dan bank sentral memakai kebijakan moneter (suku bunga): menaikkan suku bunga membuat kredit lebih mahal dan biasanya meredam inflasi.',
      ],
      formula: 'inflasi (%) = (harga baru − harga lama) / harga lama · 100',
      ejemplo: {
        enunciado: 'Sekeranjang barang dulu seharga 500 dan setahun kemudian seharga 530. Berapa inflasinya?',
        pasos: [{ texto: 'Naik $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'Apa yang diukur PDB?', o: ['Nilai barang dan jasa akhir yang diproduksi dalam setahun', 'Jumlah penduduk', 'Utang rumah tangga', 'Harga minyak'], c: 0 },
        { p: 'Apa itu PDB per kapita?', o: ['PDB dibagi jumlah penduduk', 'PDB sebuah kota', 'Upah minimum', 'Pajak per orang'], c: 0 },
        { p: 'Apa yang tidak diukur dengan baik oleh PDB per kapita?', o: ['Bagaimana kekayaan dibagi', 'Produksi total', 'Besarnya perekonomian', 'Nilai hasil produksi'], c: 0 },
        { p: 'Apa itu inflasi?', o: ['Kenaikan harga secara umum', 'Penurunan gaji', 'Pertambahan penduduk', 'Sejenis pajak'], c: 0 },
        { p: 'Siapa yang paling dirugikan oleh inflasi tinggi?', o: ['Orang yang hidup dari gaji tetap', 'Tidak ada', 'Hanya bank', 'Hanya wisatawan'], c: 0 },
        { p: 'Apa itu kebijakan fiskal?', o: ['Pajak dan belanja negara', 'Keputusan polisi', 'Aturan lalu lintas', 'Pengawasan perbatasan'], c: 0 },
        { p: 'Apa yang biasanya dilakukan bank sentral untuk meredam inflasi?', o: ['Menaikkan suku bunga', 'Mencetak lebih banyak uang', 'Menurunkan semua pajak', 'Menutup toko-toko'], c: 0 },
        { p: 'Siapa yang dihitung sebagai penganggur?', o: ['Orang yang mencari kerja tetapi tidak mendapatkannya', 'Siapa saja yang tidak bergaji', 'Pelajar', 'Pensiunan'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Perdagangan dan globalisasi',
      teoria: [
        'Negara-negara berdagang karena tidak ada yang bisa memproduksi segalanya dengan baik. Adam Smith membela spesialisasi, dan David Ricardo menjelaskan keunggulan komparatif: lebih menguntungkan memproduksi barang yang biaya peluangnya paling kecil bagimu lalu menukar sisanya, meskipun pihak lain lebih unggul dalam segala hal.',
        'Ekspor adalah apa yang dijual suatu negara ke luar negeri, dan impor adalah apa yang dibelinya. Tarif adalah pajak atas impor: membuat barang asing lebih mahal dan melindungi produsen lokal, tetapi menaikkan harga bagi konsumen. Neraca perdagangan membandingkan ekspor dan impor.',
        'Globalisasi adalah makin eratnya keterhubungan perekonomian dunia. Sebuah ponsel dirancang di satu negara, komponennya dibuat di negara-negara lain, lalu dirakit di negara lain lagi: inilah rantai nilai global. Globalisasi membawa barang yang lebih murah dan pertumbuhan, tetapi juga ketergantungan antarnegara dan tantangan bagi sebagian sektor.',
      ],
      ejemplo: {
        enunciado: 'Sebuah negara menetapkan tarif 20 % untuk mobil impor. Dampak apa yang kamu perkirakan?',
        pasos: [{ texto: 'Mobil asing menjadi lebih mahal, sehingga menguntungkan produsen lokal.' }, { texto: 'Konsumen membayar lebih dan pilihan yang murah menjadi lebih sedikit.' }],
      },
      preguntas: [
        { p: 'Mengapa negara-negara berdagang?', o: ['Karena tidak ada yang bisa memproduksi segalanya dengan baik', 'Karena diwajibkan PBB', 'Hanya untuk pariwisata', 'Mereka tidak berdagang'], c: 0 },
        { p: 'Siapa yang menjelaskan keunggulan komparatif?', o: ['David Ricardo', 'Karl Marx', 'Aristoteles', 'Newton'], c: 0 },
        { p: 'Apa itu ekspor?', o: ['Apa yang dijual suatu negara ke luar negeri', 'Apa yang dibeli suatu negara dari luar negeri', 'Pajak dalam negeri', 'Wisatawan yang datang'], c: 0 },
        { p: 'Apa itu tarif?', o: ['Pajak atas impor', 'Subsidi untuk ekspor', 'Sejenis mata uang', 'Perjanjian damai'], c: 0 },
        { p: 'Siapa yang biasanya dirugikan oleh tarif?', o: ['Konsumen, yang membayar lebih', 'Produsen lokal', 'Tidak ada', 'Hanya pemerintah'], c: 0 },
        { p: 'Apa itu neraca perdagangan?', o: ['Perbandingan antara ekspor dan impor', 'Timbangan di pasar', 'Anggaran keluarga', 'Jumlah perusahaan'], c: 0 },
        { p: 'Apa itu rantai nilai global?', o: ['Produksi suatu barang yang dibagi di beberapa negara', 'Jaringan toko waralaba', 'Sebuah perhiasan', 'Bank internasional'], c: 0 },
        { p: 'Apa yang dibela Adam Smith?', o: ['Spesialisasi dan pertukaran', 'Setiap negara memproduksi segalanya sendiri', 'Melarang perdagangan', 'Menghapus uang'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'Negara dan pemerintahan',
      teoria: [
        'Sebuah negara memiliki wilayah, penduduk, dan pemerintah yang berdaulat: negara dapat membuat undang-undang, memungut pajak, dan menegakkan keadilan. Max Weber mendefinisikannya sebagai pemegang monopoli atas penggunaan kekerasan yang sah di wilayahnya.',
        'Ada berbagai bentuk pemerintahan. Dalam demokrasi, kekuasaan berasal dari warga negara, yang memilih wakil-wakilnya dalam pemilu yang bebas dan berkala; dalam autokrasi, kekuasaan terpusat pada satu orang atau kelompok tanpa pengawasan nyata. Monarki bisa absolut atau parlementer, dan republik memiliki kepala negara yang dipilih.',
        'Montesquieu mengusulkan pemisahan kekuasaan agar saling mengawasi: legislatif membuat undang-undang, eksekutif menjalankannya dan memerintah, dan yudikatif mengadili apakah undang-undang dipatuhi. Konstitusi adalah hukum tertinggi yang mengatur negara dan menjamin hak-hak.',
      ],
      ejemplo: {
        enunciado: 'Sebuah pengadilan membatalkan undang-undang karena bertentangan dengan konstitusi. Prinsip apa yang sedang bekerja?',
        pasos: [{ texto: 'Kekuasaan yudikatif mengawasi apa yang dibuat legislatif.' }, { texto: 'Inilah pemisahan kekuasaan, dengan konstitusi sebagai hukum tertinggi.' }],
      },
      preguntas: [
        { p: 'Apa saja unsur sebuah negara?', o: ['Wilayah, penduduk, dan pemerintah yang berdaulat', 'Hanya bendera', 'Hanya tentara', 'Hanya ibu kota'], c: 0 },
        { p: 'Bagaimana Weber mendefinisikan negara?', o: ['Dengan monopoli atas penggunaan kekerasan yang sah', 'Dengan kekayaannya', 'Dengan bahasanya', 'Dengan agamanya'], c: 0 },
        { p: 'Dalam demokrasi, dari mana kekuasaan berasal?', o: ['Dari warga negara', 'Dari satu keluarga', 'Dari tentara', 'Dari bank'], c: 0 },
        { p: 'Siapa yang mengusulkan pemisahan kekuasaan?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'Apa tugas kekuasaan legislatif?', o: ['Membuat undang-undang', 'Mengadili kejahatan', 'Memimpin tentara seorang diri', 'Memungut denda lalu lintas'], c: 0 },
        { p: 'Apa tugas kekuasaan yudikatif?', o: ['Mengadili apakah undang-undang dipatuhi', 'Membuat undang-undang', 'Menjalankan pemerintahan sehari-hari', 'Selalu menyelenggarakan pemilu'], c: 0 },
        { p: 'Apa itu konstitusi?', o: ['Hukum tertinggi yang mengatur negara', 'Tata tertib sekolah', 'Kontrak kerja', 'Lagu kebangsaan'], c: 0 },
        { p: 'Apa ciri khas republik?', o: ['Kepala negaranya dipilih', 'Selalu punya raja', 'Tidak punya undang-undang', 'Tidak punya pemerintah'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Hak asasi manusia dan kewarganegaraan',
      teoria: [
        'Hak asasi manusia adalah hak yang dimiliki setiap orang semata-mata karena ia manusia, tanpa membedakan asal-usul, jenis kelamin, agama, atau pendapat. Hak ini bersifat universal, tidak dapat dicabut (tidak bisa diambil maupun dijual), dan tidak dapat dipisahkan. Deklarasi Universal Hak Asasi Manusia disahkan oleh PBB pada 1948.',
        'Hak-hak ini biasanya dikelompokkan menjadi hak sipil dan politik (hidup, kebebasan berpendapat, memilih, peradilan yang adil) serta hak ekonomi, sosial, dan budaya (pendidikan, kesehatan, pekerjaan, tempat tinggal). Belakangan juga dibicarakan hak kolektif, seperti hak atas lingkungan yang sehat.',
        'Kewarganegaraan adalah keanggotaan dalam suatu komunitas politik dengan hak dan kewajiban: memilih, membayar pajak, mematuhi hukum, berpartisipasi. Hak dilindungi lewat pengadilan, lembaga ombudsman, dan organisasi internasional, serta diperluas melalui partisipasi masyarakat.',
      ],
      ejemplo: {
        enunciado: 'Seseorang ditangkap dan dihukum tanpa diadili dan tanpa pengacara. Hak apa yang dilanggar?',
        pasos: [{ texto: 'Setiap orang yang dituduh berhak membela diri di hadapan pengadilan yang independen.' }, { texto: 'Yang dilanggar adalah hak atas peradilan yang adil, sebuah hak sipil yang diakui dalam Deklarasi Universal.' }],
      },
      preguntas: [
        { p: 'Siapa yang memiliki hak asasi manusia?', o: ['Setiap orang, semata-mata karena ia manusia', 'Hanya warga suatu negara', 'Hanya orang dewasa', 'Hanya pembayar pajak'], c: 0 },
        { p: 'Kapan Deklarasi Universal Hak Asasi Manusia disahkan?', o: ['Pada 1948', 'Pada 1789', 'Pada 1918', 'Pada 2000'], c: 0 },
        { p: 'Apa arti hak yang tidak dapat dicabut?', o: ['Tidak bisa diambil maupun dijual', 'Hanya untuk orang asing', 'Berubah setiap tahun', 'Bisa dibeli'], c: 0 },
        { p: 'Manakah yang termasuk hak sipil dan politik?', o: ['Kebebasan berpendapat', 'Tempat tinggal', 'Kesehatan', 'Cuti berbayar'], c: 0 },
        { p: 'Manakah yang termasuk hak ekonomi, sosial, atau budaya?', o: ['Pendidikan', 'Hak memilih', 'Peradilan yang adil', 'Kebebasan berkumpul'], c: 0 },
        { p: 'Apa itu kewarganegaraan?', o: ['Menjadi anggota komunitas politik dengan hak dan kewajiban', 'Tinggal di kota', 'Punya paspor untuk bepergian', 'Membayar transportasi umum'], c: 0 },
        { p: 'Manakah kewajiban warga negara?', o: ['Mematuhi hukum', 'Punya mobil', 'Bepergian ke luar negeri', 'Memakai media sosial'], c: 0 },
        { p: 'Siapa yang melindungi hak ketika dilanggar?', o: ['Pengadilan, ombudsman, dan organisasi internasional', 'Tidak ada', 'Hanya media', 'Perusahaan'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Hubungan internasional',
      teoria: [
        'Hubungan internasional mempelajari bagaimana negara dan aktor lain —organisasi internasional, perusahaan, dan organisasi masyarakat sipil— saling berhubungan. Perdamaian Westfalen tahun 1648 sering dianggap sebagai awal sistem negara-negara berdaulat yang saling mengakui sebagai setara.',
        'Diplomasi menyelesaikan perbedaan dengan berunding, melalui kedutaan dan perjanjian. Setelah Perang Dunia II, pada 1945 didirikan Perserikatan Bangsa-Bangsa (PBB) untuk menjaga perdamaian dan mendorong kerja sama; Dewan Keamanannya memiliki lima anggota tetap yang punya hak veto.',
        'Ada juga organisasi regional dan tematik: Uni Eropa, Uni Afrika, Organisasi Perdagangan Dunia, atau Organisasi Kesehatan Dunia. Tantangan besar —iklim, pandemi, migrasi— tidak terbatas pada satu negara dan menuntut kerja sama, seperti Perjanjian Paris tentang iklim.',
      ],
      ejemplo: {
        enunciado: 'Dua negara bersengketa soal perbatasan dan sepakat menyerahkan keputusan kepada pengadilan internasional. Jalan apa yang mereka pilih?',
        pasos: [{ texto: 'Mereka menolak memakai kekerasan dan mencari penyelesaian berdasarkan hukum internasional.' }, { texto: 'Ini jalan damai, seperti yang ditawarkan Mahkamah Internasional PBB.' }],
      },
      preguntas: [
        { p: 'Perjanjian apa yang dianggap sebagai awal sistem negara berdaulat?', o: ['Perdamaian Westfalen', 'Perjanjian Paris', 'Magna Carta', 'Perjanjian Maastricht'], c: 0 },
        { p: 'Kapan PBB didirikan?', o: ['Pada 1945', 'Pada 1918', 'Pada 1648', 'Pada 1989'], c: 0 },
        { p: 'Untuk apa PBB didirikan?', o: ['Untuk menjaga perdamaian dan mendorong kerja sama', 'Untuk memerintah semua negara', 'Untuk menyelenggarakan Olimpiade', 'Untuk menerbitkan mata uang dunia'], c: 0 },
        { p: 'Berapa anggota tetap Dewan Keamanan?', o: ['Lima', 'Sepuluh', 'Satu', 'Semua negara'], c: 0 },
        { p: 'Apa itu diplomasi?', o: ['Menyelesaikan perbedaan dengan berunding', 'Menyatakan perang', 'Menutup perbatasan', 'Menaikkan tarif'], c: 0 },
        { p: 'Organisasi apa yang mengurus perdagangan dunia?', o: ['Organisasi Perdagangan Dunia', 'Organisasi Kesehatan Dunia', 'UNESCO', 'FIFA'], c: 0 },
        { p: 'Mengapa tantangan global menuntut kerja sama?', o: ['Karena tidak terbatas pada satu negara', 'Karena sedang tren', 'Karena masalahnya kecil', 'Tidak menuntut kerja sama'], c: 0 },
        { p: 'Perjanjian Paris membahas tentang apa?', o: ['Perubahan iklim', 'Perdagangan anggur', 'Revolusi Prancis', 'Sepak bola'], c: 0 },
      ],
      fechas: [
        { t: 'Perdamaian Westfalen', a: 1648 },
        { t: 'Konstitusi Amerika Serikat', a: 1787 },
        { t: 'Deklarasi Hak-Hak Manusia dan Warga Negara', a: 1789 },
        { t: 'Berdirinya PBB', a: 1945 },
        { t: 'Deklarasi Universal Hak Asasi Manusia', a: 1948 },
        { t: 'Perjanjian Maastricht (Uni Eropa)', a: 1992 },
        { t: 'Berdirinya Organisasi Perdagangan Dunia', a: 1995 },
        { t: 'Perjanjian Paris tentang iklim', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Bagaimana kita mengorganisasi diri dalam masyarakat, apa itu budaya, dan bagaimana penduduk, migrasi, serta kota berubah.',
      errores: [
        'Mengira budaya diwariskan lewat gen: budaya itu dipelajari.',
        'Menilai kebiasaan lain «aneh» tanpa memahami konteksnya.',
        'Mencampuradukkan pertumbuhan alami (kelahiran dikurangi kematian) dengan pertumbuhan total, yang juga menghitung migrasi.',
      ],
      consejo: 'Pikirkan tiga peran yang kamu jalani hari ini dan apa yang diharapkan darimu di masing-masing peran.',
    },
    economia: {
      intro: 'Bagaimana kita memutuskan dengan sumber daya yang langka, bagaimana harga terbentuk, dan apa yang diukur oleh PDB, inflasi, serta perdagangan antarnegara.',
      errores: [
        'Melupakan biaya peluang: memilih sesuatu selalu berarti merelakan hal lain.',
        'Mencampuradukkan kenaikan SATU harga dengan inflasi, yaitu kenaikan harga secara umum.',
        'Menganggap PDB per kapita sebagai ukuran kesejahteraan semua orang: angka itu tidak menunjukkan bagaimana kekayaan dibagi.',
      ],
      consejo: 'Untuk mencari keseimbangan, samakan permintaan dan penawaran, lalu selesaikan untuk P.',
    },
    politica: {
      intro: 'Apa itu negara, bagaimana kekuasaan dibagi, hak apa saja yang kita miliki, dan bagaimana negara-negara saling berhubungan.',
      errores: [
        'Mencampuradukkan negara dengan pemerintah: pemerintah berganti, negara tetap ada.',
        'Mengira hak asasi manusia hanya untuk warga suatu negara: hak itu milik setiap orang.',
        'Mengira PBB adalah pemerintah dunia: PBB mengoordinasikan negara-negara berdaulat.',
      ],
      consejo: 'Carilah konstitusi negaramu dan temukan bagaimana konstitusi itu membagi tiga kekuasaan.',
    },
  },
}
