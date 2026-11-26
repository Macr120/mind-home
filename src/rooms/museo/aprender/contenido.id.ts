import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'Dunia kuno',
    moderna: 'Zaman modern dan kontemporer',
    patrimonio: 'Warisan dan ingatan',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'Peradaban pertama',
      teoria: [
        'Sekitar 11.000 tahun lalu, di Bulan Sabit Subur (antara Sungai Tigris dan Efrat, Sungai Nil, dan Levant), manusia mulai bercocok tanam dan beternak: lahirlah desa dan, berkat surplus, kota.',
        'Di Mesopotamia bangsa Sumeria menciptakan tulisan paku sekitar 3200 SM di atas lempeng tanah liat. Babilonia meninggalkan salah satu kitab hukum pertama, Kode Hammurabi.',
        'Di Mesir, Sungai Nil dan banjirnya menghidupi kerajaan yang diperintah firaun, dengan tulisan hieroglif dan piramida sebagai makam raja.',
      ],
      ejemplo: {
        enunciado: 'Mengapa peradaban pertama lahir di dekat sungai besar?',
        pasos: [{ texto: 'Sungai memberi air untuk irigasi dan tanah subur setiap kali banjir.' }, { texto: 'Lebih banyak pangan memungkinkan lebih banyak orang, kota, dan pekerjaan di luar pertanian.' }],
      },
      preguntas: [
        { p: 'Bangsa apa yang menciptakan tulisan paku?', o: ['Sumeria', 'Mesir', 'Yunani', 'Fenisia'], c: 0 },
        { p: 'Mesopotamia terletak di antara sungai apa?', o: ['Tigris dan Efrat', 'Nil dan Yordan', 'Indus dan Gangga', 'Donau dan Rhein'], c: 0, x: 'Mesopotamia berarti “di antara sungai-sungai”.' },
        { p: 'Apa itu Kode Hammurabi?', o: ['Salah satu kumpulan hukum tertulis pertama', 'Kalender Mesir', 'Puisi epik Yunani', 'Peta Babilonia'], c: 0 },
        { p: 'Untuk apa piramida Giza dibangun?', o: ['Sebagai makam firaun', 'Sebagai kuil Yunani', 'Sebagai lumbung', 'Sebagai observatorium Romawi'], c: 0 },
        { p: 'Perubahan apa yang memungkinkan lahirnya kota pertama?', o: ['Pertanian', 'Mesin cetak', 'Kincir air', 'Uang kertas'], c: 0 },
      ],
      fechas: [
        { t: 'Desa pertanian pertama di Bulan Sabit Subur', a: -9000 },
        { t: 'Tulisan paku di Sumeria', a: -3200 },
        { t: 'Piramida Agung Giza', a: -2560 },
        { t: 'Kode Hammurabi', a: -1754 },
        { t: 'Masa pemerintahan Tutankhamun', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'Yunani kuno',
      teoria: [
        'Yunani bukan satu negara, melainkan banyak negara-kota (polis) merdeka seperti Athena dan Sparta, yang berbagi bahasa, dewa-dewi, dan Olimpiade.',
        'Athena menciptakan demokrasi: warga laki-laki memilih undang-undang dalam majelis (perempuan, budak, dan orang asing tidak ikut). Di sana Sokrates, Plato, dan Aristoteles, pendiri filsafat Barat, berpikir.',
        'Aleksander Agung, raja Makedonia, menaklukkan wilayah dari Yunani hingga India dan menyebarkan budaya Yunani ke Timur: zaman Helenistik.',
      ],
      ejemplo: {
        enunciado: 'Apa persamaan dan perbedaan demokrasi Athena dengan demokrasi sekarang?',
        pasos: [{ texto: 'Sama: undang-undang diputuskan lewat pemungutan suara.' }, { texto: 'Beda: suara diberikan langsung, dan hanya sebagian kecil penduduk yang boleh memilih.' }],
      },
      preguntas: [
        { p: 'Apa itu polis?', o: ['Negara-kota yang merdeka', 'Kuil', 'Jenis kapal', 'Pasukan'], c: 0 },
        { p: 'Kota Yunani mana yang menjadi tempat lahir demokrasi?', o: ['Athena', 'Sparta', 'Troya', 'Korintus'], c: 0 },
        { p: 'Siapa guru Aleksander Agung?', o: ['Aristoteles', 'Sokrates', 'Homeros', 'Pythagoras'], c: 0 },
        { p: 'Siapa yang TIDAK boleh memilih di Athena klasik?', o: ['Perempuan, budak, dan orang asing', 'Hanya budak', 'Prajurit', 'Orang berusia di atas 40'], c: 0 },
        { p: 'Iliad dan Odisseia dikaitkan dengan siapa?', o: ['Homeros', 'Plato', 'Herodotus', 'Sofokles'], c: 0 },
      ],
      fechas: [
        { t: 'Olimpiade pertama', a: -776 },
        { t: 'Reformasi demokratis Kleisthenes di Athena', a: -508 },
        { t: 'Pertempuran Marathon', a: -490 },
        { t: 'Kematian Sokrates', a: -399 },
        { t: 'Kematian Aleksander Agung', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Roma',
      teoria: [
        'Menurut legenda, Romulus mendirikan Roma pada 753 SM. Roma pernah menjadi kerajaan, lalu republik (diperintah konsul dan Senat), dan sejak Augustus menjadi kekaisaran.',
        'Roma menguasai seluruh Mediterania dan mewariskan bahasa Latin (induk bahasa Spanyol, Prancis, Italia…), hukum Romawi, jalan, akuaduk, dan kota di seluruh Eropa.',
        'Pada 395 kekaisaran terbelah dua. Kekaisaran Barat runtuh pada 476; Kekaisaran Timur (Bizantium) bertahan hingga 1453.',
      ],
      ejemplo: {
        enunciado: 'Mengapa bahasa Spanyol disebut bahasa Roman?',
        pasos: [{ texto: 'Ia berasal dari bahasa Latin yang dituturkan orang Romawi di Hispania.' }, { texto: '“Roman” berarti “dengan cara Roma”.' }],
      },
      preguntas: [
        { p: 'Siapa kaisar Romawi pertama?', o: ['Augustus', 'Julius Caesar', 'Nero', 'Konstantinus'], c: 0, x: 'Julius Caesar adalah diktator, tetapi tidak pernah menjadi kaisar.' },
        { p: 'Bahasa apa yang dituturkan orang Romawi?', o: ['Latin', 'Yunani', 'Italia', 'Etruska'], c: 0 },
        { p: 'Kota apa yang dikubur Gunung Vesuvius pada tahun 79?', o: ['Pompeii', 'Roma', 'Kartago', 'Athena'], c: 0 },
        { p: 'Lembaga apa yang sangat berkuasa di Republik Romawi?', o: ['Senat', 'Firaun', 'Majelis Sparta', 'Parlemen Inggris'], c: 0 },
        { p: 'Bagian kekaisaran mana yang bertahan hingga 1453?', o: ['Timur (Bizantium)', 'Barat', 'Hispania', 'Tidak ada'], c: 0 },
      ],
      fechas: [
        { t: 'Pendirian legendaris Roma', a: -753 },
        { t: 'Republik Romawi lahir', a: -509 },
        { t: 'Pembunuhan Julius Caesar', a: -44 },
        { t: 'Vesuvius mengubur Pompeii', a: 79 },
        { t: 'Runtuhnya Kekaisaran Romawi Barat', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'Peradaban di Benua Amerika',
      teoria: [
        'Di Mesoamerika, bangsa Olmek adalah salah satu budaya kompleks pertama. Lalu datang Teotihuacan, bangsa Maya —dengan tulisan sendiri, kalender yang sangat tepat, dan penggunaan angka nol— dan pada abad ke-14 bangsa Mexica, yang mendirikan Tenochtitlan di sebuah pulau kecil di Danau Texcoco.',
        'Di Pegunungan Andes, bangsa Inka membangun kekaisaran terbesar di Amerika, dihubungkan ribuan kilometer jalan, dengan Cusco sebagai ibu kota dan kota seperti Machu Picchu.',
        'Kedatangan bangsa Eropa sejak 1492 membawa penaklukan, wabah yang memusnahkan banyak penduduk, dan pertukaran tanaman, hewan, serta budaya antarbenua.',
      ],
      ejemplo: {
        enunciado: 'Produk Amerika apa yang mengubah makanan dunia?',
        pasos: [{ texto: 'Jagung, kentang, tomat, kakao, dan cabai.' }, { texto: 'Semuanya menyebar ke Eropa, Afrika, dan Asia dalam apa yang disebut Pertukaran Kolumbus.' }],
      },
      preguntas: [
        { p: 'Budaya mana yang memakai angka nol dan kalender yang sangat tepat?', o: ['Maya', 'Inka', 'Olmek', 'Guarani'], c: 0 },
        { p: 'Di mana bangsa Mexica mendirikan Tenochtitlan?', o: ['Di pulau kecil di Danau Texcoco', 'Di Semenanjung Yucatán', 'Di Pegunungan Andes', 'Di pantai Pasifik'], c: 0 },
        { p: 'Apa ibu kota Kekaisaran Inka?', o: ['Cusco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Manakah makanan yang berasal dari Amerika?', o: ['Kakao', 'Gandum', 'Beras', 'Tebu'], c: 0 },
        { p: 'Apa yang menyatukan Kekaisaran Inka?', o: ['Jaringan jalan', 'Sungai besar yang dapat dilayari', 'Tembok batu', 'Rel kereta'], c: 0 },
      ],
      fechas: [
        { t: 'Bangsa Olmek berjaya', a: -1200 },
        { t: 'Dimulainya periode klasik Maya', a: 250 },
        { t: 'Pendirian Tenochtitlan', a: 1325 },
        { t: 'Pembangunan Machu Picchu', a: 1450 },
        { t: 'Jatuhnya Tenochtitlan', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renaisans dan penjelajahan besar',
      teoria: [
        'Pada abad ke-15 dan ke-16, mula-mula di Italia lalu di seluruh Eropa, orang kembali menengok Yunani dan Roma: humanisme menempatkan manusia di pusat. Leonardo da Vinci, Michelangelo, dan Raffaello adalah seniman besarnya.',
        'Mesin cetak Gutenberg (sekitar 1450) membuat buku lebih murah dan mempercepat penyebaran gagasan, termasuk gagasan Luther, yang memulai Reformasi Protestan pada 1517.',
        'Portugal dan Kastilia mencari jalur laut ke Asia: Kolumbus tiba di Amerika pada 1492, dan ekspedisi Magellan dan Elcano menjadi yang pertama mengelilingi dunia.',
      ],
      ejemplo: {
        enunciado: 'Mengapa mesin cetak membantu Reformasi?',
        pasos: [{ texto: 'Gagasan Luther dicetak ribuan eksemplar dalam beberapa minggu.' }, { texto: 'Sebelumnya, menyalin satu buku dengan tangan memakan waktu berbulan-bulan.' }],
      },
      preguntas: [
        { p: 'Siapa pelukis Mona Lisa?', o: ['Leonardo da Vinci', 'Michelangelo', 'Raffaello', 'Botticelli'], c: 0 },
        { p: 'Penemuan Gutenberg apa yang mengubah penyebaran ilmu?', o: ['Mesin cetak huruf lepas', 'Teleskop', 'Kompas', 'Jam mekanis'], c: 0 },
        { p: 'Siapa yang memulai Reformasi Protestan?', o: ['Martin Luther', 'Yohanes Calvin', 'Erasmus', 'Henry VIII'], c: 0 },
        { p: 'Ekspedisi mana yang pertama mengelilingi dunia?', o: ['Ekspedisi Magellan dan Elcano', 'Ekspedisi Kolumbus', 'Ekspedisi Vasco da Gama', 'Ekspedisi Marco Polo'], c: 0 },
        { p: 'Apa yang ditempatkan humanisme di pusat?', o: ['Manusia', 'Gereja', 'Raja', 'Alam liar'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg mencetak dengan huruf lepas', a: 1450 },
        { t: 'Jatuhnya Konstantinopel', a: 1453 },
        { t: 'Kolumbus tiba di Amerika', a: 1492 },
        { t: 'Luther menerbitkan 95 tesisnya', a: 1517 },
        { t: 'Pelayaran keliling dunia pertama selesai', a: 1522 },
        { t: 'Copernicus menerbitkan bahwa Bumi mengelilingi Matahari', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'Zaman revolusi',
      teoria: [
        'Pencerahan (abad ke-18) membela akal, kebebasan, dan pemisahan kekuasaan melawan monarki absolut. Gagasannya mengilhami kemerdekaan Amerika Serikat (1776) dan Revolusi Prancis (1789) dengan semboyan “kebebasan, kesetaraan, persaudaraan”.',
        'Antara 1810 dan 1825 hampir seluruh Amerika Spanyol merdeka dari Spanyol.',
        'Pada saat yang sama, Revolusi Industri dimulai di Britania: mesin uap, pabrik, dan kereta api mengubah pekerjaan dan kota.',
      ],
      ejemplo: {
        enunciado: 'Apa kesamaan kemerdekaan AS dan Revolusi Prancis?',
        pasos: [{ texto: 'Keduanya bertumpu pada gagasan Pencerahan.' }, { texto: 'Keduanya menolak kekuasaan mutlak raja dan menyatakan hak-hak warga.' }],
      },
      preguntas: [
        { p: 'Peristiwa apa yang dianggap awal Revolusi Prancis?', o: ['Penyerbuan Bastille', 'Penobatan Napoleon', 'Pertempuran Waterloo', 'Kematian Louis XIV'], c: 0 },
        { p: 'Di mana Revolusi Industri dimulai?', o: ['Di Britania', 'Di Prancis', 'Di Amerika Serikat', 'Di Jerman'], c: 0 },
        { p: 'Siapa yang mengusulkan pemisahan kekuasaan?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoleon'], c: 0 },
        { p: 'Gerakan abad ke-18 mana yang membela akal melawan tradisi?', o: ['Pencerahan', 'Renaisans', 'Romantisme', 'Kontra-Reformasi'], c: 0 },
        { p: 'Penemuan apa yang menggerakkan pabrik-pabrik pertama?', o: ['Mesin uap', 'Motor listrik', 'Mesin bensin', 'Energi nuklir'], c: 0 },
      ],
      fechas: [
        { t: 'Watt mematenkan mesin uapnya', a: 1769 },
        { t: 'Kemerdekaan Amerika Serikat', a: 1776 },
        { t: 'Penyerbuan Bastille', a: 1789 },
        { t: 'Seruan Dolores: kemerdekaan Meksiko dimulai', a: 1810 },
        { t: 'Brasil menghapus perbudakan', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'Abad ke-20',
      teoria: [
        'Dua perang dunia (1914–1918 dan 1939–1945) menandai abad ini. Perang kedua, dengan Holocaust dan bom atom, mendorong berdirinya PBB pada 1945.',
        'Lalu datang Perang Dingin antara Amerika Serikat dan Uni Soviet: perlombaan senjata dan perlombaan antariksa, yang membawa manusia ke Bulan pada 1969. Perang Dingin berakhir dengan runtuhnya Tembok Berlin (1989) dan bubarnya Uni Soviet (1991).',
        'Abad ini juga abad dekolonisasi Afrika dan Asia — termasuk kemerdekaan Indonesia pada 1945 —, hak pilih perempuan, hak sipil, dan lahirnya internet.',
      ],
      ejemplo: {
        enunciado: 'Mengapa Perang Dingin disebut “dingin”?',
        pasos: [{ texto: 'Kedua negara adidaya tidak pernah bertempur secara langsung.' }, { texto: 'Mereka bersaing lewat senjata, spionase, propaganda, dan perang di negara lain.' }],
      },
      preguntas: [
        { p: 'Organisasi apa yang didirikan pada 1945 untuk mencegah perang dunia lagi?', o: ['PBB', 'NATO', 'Uni Eropa', 'Liga Bangsa-Bangsa'], c: 0, x: 'Liga Bangsa-Bangsa didirikan pada 1919 dan gagal.' },
        { p: 'Siapa manusia pertama yang berjalan di Bulan?', o: ['Neil Armstrong', 'Yuri Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin adalah orang pertama yang ke luar angkasa (1961).' },
        { p: 'Apa yang dilambangkan runtuhnya Tembok Berlin?', o: ['Berakhirnya Perang Dingin', 'Dimulainya Perang Dunia II', 'Berdirinya PBB', 'Pendaratan di Bulan'], c: 0 },
        { p: 'Peristiwa apa yang memicu Perang Dunia I?', o: ['Pembunuhan Adipati Agung Franz Ferdinand', 'Invasi ke Polandia', 'Serangan ke Pearl Harbor', 'Revolusi Rusia'], c: 0, x: 'Invasi ke Polandia memulai Perang Dunia II.' },
        { p: 'Antara kekuatan mana Perang Dingin terjadi?', o: ['Amerika Serikat dan Uni Soviet', 'Jerman dan Prancis', 'Tiongkok dan Jepang', 'Inggris dan Spanyol'], c: 0 },
      ],
      fechas: [
        { t: 'Revolusi Meksiko dimulai', a: 1910 },
        { t: 'Perang Dunia I dimulai', a: 1914 },
        { t: 'Revolusi Rusia', a: 1917 },
        { t: 'Perang Dunia II dimulai', a: 1939 },
        { t: 'Pendaratan di Bulan', a: 1969 },
        { t: 'Runtuhnya Tembok Berlin', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Bagaimana sejarah disusun',
      teoria: [
        'Sejarah disusun ulang dari sumber. Sumber primer berasal dari masa itu sendiri (surat, koin, foto, buku harian); sumber sekunder adalah tulisan yang dibuat kemudian berdasarkan sumber primer (buku pelajaran, film dokumenter).',
        'Setiap sumber punya pembuat dengan kepentingan: tanyakan siapa yang membuatnya, kapan, untuk siapa, dan apa yang tidak diceritakannya. Membandingkan banyak sumber adalah dasar pekerjaan sejarawan.',
        'Arkeologi meneliti sisa-sisa benda dan menentukan usianya dengan metode seperti karbon-14; museum menyimpan dan menjelaskannya kepada publik.',
      ],
      ejemplo: {
        enunciado: 'Surat kabar tahun 1810 yang memberitakan Seruan Dolores termasuk sumber apa?',
        pasos: [{ texto: 'Ia berasal dari masa yang sama dengan peristiwanya.' }, { texto: 'Ia sumber primer, meski harus dibaca dengan memperhatikan sudut pandangnya.' }],
      },
      preguntas: [
        { p: 'Manakah sumber primer tentang Revolusi Prancis?', o: ['Surat yang ditulis di Paris pada 1789', 'Buku pelajaran masa kini', 'Film tahun 2010', 'Artikel Wikipedia'], c: 0 },
        { p: 'Untuk apa karbon-14 digunakan?', o: ['Menentukan usia sisa organik', 'Membersihkan lukisan', 'Menerjemahkan prasasti', 'Mengukur tinggi bangunan'], c: 0 },
        { p: 'Membandingkan sumber berarti…', o: ['Melihat di mana mereka sepakat dan di mana tidak', 'Memilih yang paling tua', 'Menyalin yang paling panjang', 'Membuang yang tidak disukai'], c: 0 },
        { p: 'Ilmu apa yang mempelajari masa lalu lewat sisa-sisa benda?', o: ['Arkeologi', 'Astrologi', 'Geologi', 'Filologi'], c: 0 },
        { p: 'Film dokumenter tentang bangsa Maya buatan 2020 adalah sumber…', o: ['Sekunder', 'Primer', 'Arkeologis', 'Lisan'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mitos dan dewa',
      teoria: [
        'Mitos adalah kisah yang menjelaskan asal-usul dunia, para dewa, dan adat suatu bangsa. Mitos tidak berpura-pura menjadi sejarah: ia mewariskan nilai dan cara memandang dunia.',
        'Setiap budaya punya jajaran dewanya: Zeus dan dewa Olimpus di Yunani (Jupiter di Roma), Ra dan Osiris di Mesir, Odin dan Thor di Skandinavia, Quetzalcoatl dan Huitzilopochtli di Mesoamerika.',
        'Banyak mitos berbagi pola: banjir besar, pahlawan yang turun ke dunia bawah, penciptaan dari kekacauan.',
      ],
      ejemplo: {
        enunciado: 'Apa yang dijelaskan mitos Prometheus?',
        pasos: [{ texto: 'Prometheus mencuri api dari para dewa untuk diberikan kepada manusia.' }, { texto: 'Mitos ini menjelaskan asal-usul teknologi dan hukuman bagi yang menantang dewa.' }],
      },
      preguntas: [
        { p: 'Siapa raja para dewa Yunani?', o: ['Zeus', 'Apollo', 'Poseidon', 'Hades'], c: 0 },
        { p: 'Dengan nama apa orang Romawi mengenal Zeus?', o: ['Jupiter', 'Mars', 'Neptunus', 'Saturnus'], c: 0 },
        { p: 'Dewa Mesoamerika mana yang merupakan “ular berbulu”?', o: ['Quetzalcoatl', 'Tlaloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'Bangsa Maya menyebutnya Kukulkan.' },
        { p: 'Dewa Nordik mana yang membawa palu?', o: ['Thor', 'Odin', 'Loki', 'Freyr'], c: 0 },
        { p: 'Untuk apa mitos dibuat?', o: ['Menjelaskan dunia dan mewariskan nilai', 'Mencatat tanggal pasti', 'Memungut pajak', 'Menulis hukum'], c: 0 },
      ],
    },
  },
}
