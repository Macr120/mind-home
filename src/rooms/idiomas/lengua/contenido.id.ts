import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Kata dan kalimat',
    literatura: 'Sastra',
    comunicacion: 'Komunikasi dan argumentasi',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Kelas kata',
      teoria: [
        'Kata dikelompokkan ke dalam kelas menurut fungsinya dalam kalimat. Nomina (kata benda) menamai makhluk, benda, atau gagasan (anjing, kota, kegembiraan); verba (kata kerja) menyatakan tindakan, keadaan, atau proses (berlari, tidur, tumbuh); adjektiva (kata sifat) menyatakan sifat suatu benda (tinggi, merah, ramah).',
        'Adverbia (kata keterangan) menerangkan verba, adjektiva, atau adverbia lain, dan biasanya menyatakan cara, waktu, atau tingkat (segera, sering, sangat). Pronomina (kata ganti) menggantikan nomina agar tidak diulang-ulang (dia, kami, ini).',
        'Preposisi (di, dengan, dari) dan konjungsi (dan, tetapi, karena) menghubungkan kata dan kalimat. Satu kata bisa berpindah kelas menurut pemakaiannya: dalam “Membaca itu menyenangkan”, verba “membaca” berfungsi seperti nomina.',
      ],
      ejemplo: {
        enunciado: 'Dalam “Gadis pintar itu segera membaca sebuah buku”, apa kelas setiap katanya?',
        pasos: [
          { texto: '“gadis” dan “buku” adalah nomina; “pintar” adalah adjektiva yang menyatakan sifat gadis itu.' },
          { texto: '“membaca” adalah verba dan “segera” adalah adverbia; “itu” adalah kata penunjuk, sedangkan “sebuah” adalah numeralia.' },
        ],
      },
      preguntas: [
        { p: 'Kelas kata apa yang menamai makhluk, benda, atau gagasan?', o: ['Nomina', 'Verba', 'Adverbia', 'Preposisi'], c: 0 },
        { p: 'Apa yang dinyatakan oleh verba?', o: ['Tindakan, keadaan, atau proses', 'Sifat suatu benda', 'Tempat yang tepat', 'Hubungan dua kalimat'], c: 0 },
        { p: 'Dalam “rumah yang besar”, kata “besar” adalah…', o: ['Adjektiva', 'Verba', 'Pronomina', 'Konjungsi'], c: 0 },
        { p: 'Apa fungsi pronomina?', o: ['Menggantikan nomina', 'Menyatakan tindakan', 'Menghubungkan dua kalimat', 'Menyatakan jumlah yang pasti'], c: 0 },
        { p: 'Dalam “Ia berlari sangat cepat”, kata “sangat” adalah…', o: ['Adverbia', 'Nomina', 'Adjektiva', 'Verba'], c: 0, x: '“sangat” menerangkan kata lain (“cepat”) dan menyatakan tingkat: itulah tugas adverbia.' },
        { p: 'Apa gunanya konjungsi seperti “dan”, “tetapi”, atau “karena”?', o: ['Menghubungkan kata atau kalimat', 'Menamai benda', 'Menyatakan tindakan', 'Menunjukkan tempat'], c: 0 },
        { p: 'Manakah yang merupakan nomina abstrak?', o: ['Kegembiraan', 'Meja', 'Berlari', 'Biru'], c: 0, x: 'Kata ini menamai gagasan atau perasaan, sesuatu yang tidak bisa disentuh.' },
        { p: 'Bisakah sebuah kata berpindah kelas menurut pemakaiannya?', o: ['Bisa, misalnya verba yang berfungsi sebagai nomina', 'Tidak pernah', 'Hanya dalam puisi', 'Hanya angka'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'Kalimat: subjek dan predikat',
      teoria: [
        'Kalimat adalah satuan bahasa terkecil yang mengungkapkan pikiran yang utuh. Sebagian besar kalimat punya dua bagian: subjek, yaitu hal yang dibicarakan, dan predikat, yaitu apa yang dikatakan tentang subjek. Predikat sering berupa verba, tetapi bisa juga adjektiva atau nomina. Verba bahasa Indonesia tidak berubah bentuk menurut persona atau jumlah subjek: saya makan, kamu makan, mereka makan.',
        'Predikat dilengkapi unsur lain. Objek menerima tindakan (“membeli roti”); pelengkap melengkapi predikat, misalnya dalam “Ibu memberi Ana sebuah buku”, “Ana” adalah objek dan “sebuah buku” pelengkap; keterangan menyatakan kapan, di mana, bagaimana, atau mengapa (“kemarin”, “di rumah”).',
        'Kalimat tunggal hanya punya satu predikat; kalimat majemuk punya dua atau lebih, yang dihubungkan dengan konjungsi atau tanda baca. Dalam bahasa baku, subjek biasanya disebut, tetapi dalam percakapan sering dilesapkan jika sudah jelas dari konteks: “Sudah makan?”.',
      ],
      ejemplo: {
        enunciado: 'Analisislah: “Kakak saya mengirim surat kepada nenek pada hari Senin.”',
        pasos: [
          { texto: 'Subjek: “Kakak saya”. Predikat: “mengirim”.' },
          { texto: 'Objek: “surat”; keterangan tujuan: “kepada nenek”; keterangan waktu: “pada hari Senin”.' },
        ],
      },
      preguntas: [
        { p: 'Apa itu subjek kalimat?', o: ['Hal yang dibicarakan dalam kalimat', 'Apa yang dikatakan tentang subjek', 'Tempat terjadinya tindakan', 'Kala verba'], c: 0 },
        { p: 'Bagian kalimat yang menyatakan apa yang dikatakan tentang subjek disebut…', o: ['Predikat', 'Objek', 'Keterangan', 'Pelengkap'], c: 0 },
        { p: 'Dalam “Saya membeli roti”, apa fungsi “roti”?', o: ['Objek', 'Subjek', 'Predikat', 'Keterangan tempat'], c: 0 },
        { p: 'Apa yang dinyatakan oleh keterangan?', o: ['Kapan, di mana, bagaimana, atau mengapa', 'Siapa yang melakukan tindakan', 'Benda yang menerima tindakan', 'Jenis kelamin kata'], c: 0 },
        { p: 'Dalam “Saya memberi Luis sebuah hadiah”, apa fungsi “sebuah hadiah”?', o: ['Pelengkap', 'Subjek', 'Predikat', 'Keterangan waktu'], c: 0 },
        { p: 'Berapa predikat yang dimiliki kalimat tunggal?', o: ['Satu', 'Tidak ada', 'Dua', 'Tiga atau lebih'], c: 0 },
        { p: 'Dalam pertanyaan santai “Sudah makan?”, di mana subjeknya?', o: ['Dilesapkan dan dipahami dari konteks (misalnya “kamu”)', 'Yaitu “sudah”', 'Itu bukan kalimat', 'Yaitu “makan”'], c: 0 },
        { p: 'Apakah verba bahasa Indonesia berubah bentuk menurut persona subjek?', o: ['Tidak, bentuknya sama untuk saya, kamu, atau mereka', 'Ya, untuk setiap persona', 'Hanya jika subjeknya jamak', 'Hanya dalam kalimat tanya'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'Makna kata',
      teoria: [
        'Semantik mempelajari makna. Sinonim adalah kata yang maknanya sama atau hampir sama (senang, gembira); antonim, kata yang maknanya berlawanan (dingin, panas). Kata polisemi punya beberapa makna yang berkaitan (“kepala” manusia dan “kepala” sekolah), sedangkan homonim bunyinya sama tetapi maknanya tidak berhubungan (“bisa” ular dan “bisa” yang berarti dapat).',
        'Denotasi adalah makna objektif sebuah kata; konotasi adalah apa yang disiratkan atau dibangkitkannya. “Mati” dan “wafat” berdenotasi sama, tetapi “wafat” berkonotasi hormat.',
        'Pragmatik mempelajari makna dalam konteks. “Panas sekali di sini, ya” bisa jadi bukan sekadar komentar, melainkan permintaan agar jendela dibuka. Ironi mengatakan kebalikan dari yang dipikirkan, dan hanya bisa dipahami lewat konteks dan nada.',
      ],
      ejemplo: {
        enunciado: 'Seseorang datang basah kuyup dan berkata, “Wah, cuacanya indah sekali!”. Apa maksudnya?',
        pasos: [
          { texto: 'Secara harfiah ia memuji cuaca, tetapi konteksnya (ia basah kuyup) bertentangan.' },
          { texto: 'Itu ironi: maksudnya cuacanya buruk. Yang menjelaskannya adalah pragmatik, bukan kamus.' },
        ],
      },
      preguntas: [
        { p: 'Apa itu sinonim?', o: ['Kata yang maknanya sama atau mirip', 'Kata yang maknanya berlawanan', 'Kata yang bunyinya sama', 'Kata dari bahasa lain'], c: 0 },
        { p: 'Apa antonim “membuka”?', o: ['Menutup', 'Membongkar', 'Memulai', 'Merusak'], c: 0 },
        { p: 'Kata yang punya beberapa makna yang berkaitan disebut…', o: ['Polisemi', 'Sinonim', 'Antonim', 'Kata serapan'], c: 0 },
        { p: 'Apa itu konotasi?', o: ['Apa yang disiratkan atau dibangkitkan sebuah kata', 'Makna kamusnya', 'Jumlah hurufnya', 'Asal-usul sejarahnya'], c: 0 },
        { p: 'Apa yang dipelajari pragmatik?', o: ['Makna dalam konteks', 'Bunyi bahasa', 'Urutan kata', 'Ejaan'], c: 0 },
        { p: 'Saat ditanya “Bisa tolong ambilkan garam?”, apa yang diharapkan?', o: ['Kamu mengambilkan garam, bukan menjawab “bisa”', 'Kamu menjelaskan apa itu garam', 'Kamu mengatakan suka garam atau tidak', 'Tidak ada'], c: 0, x: 'Ini permintaan yang berbentuk pertanyaan: maknanya ditentukan oleh konteks.' },
        { p: 'Mengatakan kebalikan dari yang dipikirkan, agar dipahami, disebut…', o: ['Ironi', 'Sinonimi', 'Definisi', 'Terjemahan'], c: 0 },
        { p: '“Mati” dan “wafat” terutama berbeda dalam hal…', o: ['Konotasi', 'Denotasi', 'Kelas kata', 'Jumlah'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Genre sastra',
      teoria: [
        'Secara tradisional, sastra dibagi menjadi tiga genre besar. Prosa naratif menceritakan kisah melalui seorang pencerita (novel, cerpen, epos); puisi lirik mengungkapkan perasaan dan emosi, hampir selalu dalam bentuk larik (puisi, ode, soneta); drama menyajikan kisah lewat dialog para tokoh untuk dipentaskan.',
        'Kini esai sering ditambahkan: teks prosa tempat penulis merenungkan suatu topik dengan gaya pribadi. Puisi disusun dalam larik berirama dan kadang berima; prosa memenuhi seluruh baris.',
        'Setiap narasi punya pencerita, yang bukan pengarangnya. Pencerita bisa bercerita sebagai orang pertama, sebagai tokoh utama atau saksi, atau sebagai orang ketiga; pencerita serba tahu mengetahui segalanya, bahkan isi pikiran para tokoh. Urutan peristiwa bisa diubah dengan kilas balik (analepsis) atau lompatan ke depan.',
      ],
      ejemplo: {
        enunciado: 'Sebuah teks dimulai: “Pagi itu aku tidak tahu bahwa hidupku akan berubah.” Genre dan pencerita apa?',
        pasos: [
          { texto: 'Teks itu menceritakan kisah: termasuk prosa naratif.' },
          { texto: 'Memakai “aku” dan yang bercerita mengalami sendiri peristiwanya: pencerita orang pertama, tokoh utama.' },
        ],
      },
      preguntas: [
        { p: 'Genre apa yang terutama mengungkapkan perasaan, sering dalam bentuk larik?', o: ['Puisi lirik', 'Prosa naratif', 'Drama', 'Jurnalistik'], c: 0 },
        { p: 'Genre apa yang dibuat untuk dipentaskan?', o: ['Drama', 'Puisi lirik', 'Esai', 'Novel'], c: 0 },
        { p: 'Novel dan cerpen termasuk…', o: ['Prosa naratif', 'Puisi lirik', 'Drama', 'Pidato'], c: 0 },
        { p: 'Apa itu esai?', o: ['Teks prosa yang merenungkan suatu topik', 'Puisi empat belas larik', 'Drama pendek', 'Berita'], c: 0 },
        { p: 'Apakah pencerita sama dengan pengarang?', o: ['Tidak, itu suara yang diciptakan pengarang', 'Ya, selalu', 'Hanya dalam novel', 'Hanya pada orang pertama'], c: 0 },
        { p: 'Apa yang diketahui pencerita serba tahu?', o: ['Segalanya, bahkan isi pikiran para tokoh', 'Hanya yang ia lihat', 'Tidak tahu apa pun tentang akhir cerita', 'Hanya hidupnya sendiri'], c: 0 },
        { p: 'Apa itu analepsis?', o: ['Kilas balik ke masa lalu dalam cerita', 'Sejenis rima', 'Sejenis drama', 'Akhir sebuah cerpen'], c: 0 },
        { p: 'Apa yang membedakan puisi dari prosa?', o: ['Disusun dalam larik yang berirama', 'Selalu lebih panjang', 'Tidak punya kata', 'Hanya dipakai dalam berita'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Majas',
      teoria: [
        'Majas (gaya bahasa) memakai bahasa secara khusus agar lebih indah atau ekspresif. Simile membandingkan dua hal dengan kata penghubung (“matamu seperti laut”); metafora menyamakan keduanya tanpa kata penghubung (“matamu adalah laut”).',
        'Personifikasi memberi sifat manusia kepada benda atau hewan (“angin berbisik”); hiperbola melebih-lebihkan (“sudah seribu kali kubilang”); anafora mengulang kata di awal beberapa larik atau kalimat untuk memberi irama dan penekanan.',
        'Aliterasi mengulang bunyi konsonan; antitesis mempertentangkan gagasan yang berlawanan (“cinta begitu singkat dan lupa begitu panjang”, kata Neruda). Majas tidak hanya ada dalam puisi: kita menemukannya dalam iklan, pidato, dan percakapan sehari-hari.',
      ],
      ejemplo: {
        enunciado: 'Majas apa dalam “Kota itu tertidur di bawah hujan”?',
        pasos: [
          { texto: 'Tidur adalah hal yang dilakukan makhluk hidup, bukan kota.' },
          { texto: 'Tindakan manusia diberikan kepada benda: itu personifikasi.' },
        ],
      },
      preguntas: [
        { p: '“Gigimu adalah mutiara” adalah…', o: ['Metafora', 'Simile', 'Hiperbola', 'Anafora'], c: 0 },
        { p: '“Cepat seperti kilat” adalah…', o: ['Simile', 'Metafora', 'Personifikasi', 'Antitesis'], c: 0, x: 'Ada kata penghubung “seperti”: membandingkan tanpa menyamakan.' },
        { p: '“Matahari tersenyum kepada kami” adalah…', o: ['Personifikasi', 'Hiperbola', 'Aliterasi', 'Simile'], c: 0 },
        { p: '“Aku lapar setengah mati” adalah…', o: ['Hiperbola', 'Metafora', 'Anafora', 'Antitesis'], c: 0 },
        { p: 'Mengulang kata di awal beberapa larik disebut…', o: ['Anafora', 'Hiperbola', 'Simile', 'Ironi'], c: 0 },
        { p: 'Apa itu antitesis?', o: ['Mempertentangkan gagasan yang berlawanan', 'Melebih-lebihkan', 'Mengulang bunyi', 'Membandingkan dengan “seperti”'], c: 0 },
        { p: 'Pengulangan bunyi untuk menimbulkan efek disebut…', o: ['Aliterasi', 'Metafora', 'Personifikasi', 'Analepsis'], c: 0 },
        { p: 'Di mana majas muncul?', o: ['Dalam puisi, iklan, dan percakapan sehari-hari', 'Hanya dalam puisi kuno', 'Hanya dalam kamus', 'Hanya dalam drama'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Karya besar sastra',
      teoria: [
        'Karya sastra tertulis tertua yang masih ada adalah Epos Gilgamesh dari Mesopotamia. Di Yunani kuno, Iliad dan Odisseia, yang dikaitkan dengan Homeros, menjadi teladan epos. Di Jepang, sekitar tahun 1000, Murasaki Shikibu menulis Hikayat Genji, yang sering disebut novel pertama.',
        'Pada Abad Pertengahan, Dante menggubah Komedi Ilahi, perjalanan melewati neraka, api penyucian, dan surga. Pada awal abad ke-17, Cervantes menerbitkan Don Quijote, dasar novel modern, dan Shakespeare menulis tragedi seperti Hamlet.',
        'Abad ke-19 melahirkan novel realis besar (Jane Austen, Tolstoy, Dostoyevsky), dan abad ke-20 memperbaruinya dengan teknik baru: monolog batin atau realisme magis dalam Seratus Tahun Kesunyian karya Gabriel García Márquez. Membaca terjemahan membuka sastra dari seluruh dunia.',
      ],
      ejemplo: {
        enunciado: 'Mengapa Don Quijote disebut sebagai awal novel modern?',
        pasos: [
          { texto: 'Karya ini memadukan parodi kisah ksatria dengan tokoh-tokoh kompleks yang berubah sepanjang cerita.' },
          { texto: 'Ia bermain dengan tindakan bercerita itu sendiri dan dengan berbagai sudut pandang, hal yang kelak diteruskan novel-novel sesudahnya.' },
        ],
      },
      preguntas: [
        { p: 'Apa karya sastra tertua yang masih ada?', o: ['Epos Gilgamesh', 'Iliad', 'Don Quijote', 'Hamlet'], c: 0 },
        { p: 'Iliad dan Odisseia dikaitkan dengan siapa?', o: ['Homeros', 'Dante', 'Cervantes', 'Tolstoy'], c: 0 },
        { p: 'Siapa yang menulis Hikayat Genji?', o: ['Murasaki Shikibu', 'Konfusius', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'Komedi Ilahi bercerita tentang apa?', o: ['Perjalanan melewati neraka, api penyucian, dan surga', 'Petualangan seorang ksatria yang gila', 'Perang Troya', 'Seorang pangeran yang membalas dendam ayahnya'], c: 0 },
        { p: 'Siapa yang menulis Don Quijote?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet adalah tragedi karya…', o: ['William Shakespeare', 'Homeros', 'Murasaki Shikibu', 'Fyodor Dostoyevsky'], c: 0 },
        { p: 'Aliran apa yang dikaitkan dengan Seratus Tahun Kesunyian?', o: ['Realisme magis', 'Romantisme', 'Epos Yunani', 'Teater absurd'], c: 0 },
        { p: 'Jenis novel apa yang mendominasi abad ke-19?', o: ['Novel realis', 'Novel ksatria', 'Epos', 'Novel grafis'], c: 0 },
      ],
      fechas: [
        { t: 'Versi Babilonia Epos Gilgamesh', a: -1800 },
        { t: 'Iliad', a: -750 },
        { t: 'Hikayat Genji', a: 1008 },
        { t: 'Komedi Ilahi', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Don Quijote (bagian pertama)', a: 1605 },
        { t: 'Pride and Prejudice', a: 1813 },
        { t: 'Perang dan Damai', a: 1869 },
        { t: 'Seratus Tahun Kesunyian', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Jenis teks dan ragam bahasa',
      teoria: [
        'Menurut tujuannya, teks bisa naratif (menceritakan peristiwa), deskriptif (menggambarkan sesuatu), eksposisi (memberi informasi atau menjelaskan, seperti buku pelajaran), argumentatif (mempertahankan pendapat), dan prosedur (memberi langkah-langkah, seperti resep).',
        'Teks yang baik punya koherensi, karena semua bagiannya berpusat pada satu topik secara masuk akal, dan kohesi, karena kalimat-kalimatnya terjalin baik dengan kata penghubung (“selain itu”, “namun”, “oleh karena itu”) dan dengan kata ganti yang menghindari pengulangan.',
        'Ragam bahasa menunjukkan tingkat keformalan: kita tidak menulis kepada teman dengan cara yang sama seperti dalam surat lamaran kerja. Menyesuaikan diri dengan pembaca, tujuan, dan situasi sama pentingnya dengan ejaan.',
      ],
      ejemplo: {
        enunciado: 'Sebuah teks berbunyi: “Pertama, panaskan oven; setelah itu, campurkan tepung dengan telur.” Jenis teks apa?',
        pasos: [
          { texto: 'Teks itu memberi langkah-langkah berurutan untuk melakukan sesuatu.' },
          { texto: 'Itu teks prosedur; “pertama” dan “setelah itu” adalah kata penghubung urutan yang membuatnya kohesif.' },
        ],
      },
      preguntas: [
        { p: 'Buku petunjuk pemakaian adalah teks…', o: ['Prosedur', 'Naratif', 'Lirik', 'Argumentatif'], c: 0 },
        { p: 'Apa yang dilakukan teks argumentatif?', o: ['Mempertahankan pendapat dengan alasan', 'Menceritakan dongeng', 'Menggambarkan pemandangan', 'Memberi langkah sebuah resep'], c: 0 },
        { p: 'Artikel ensiklopedia yang menjelaskan fotosintesis adalah teks…', o: ['Eksposisi', 'Naratif', 'Prosedur', 'Drama'], c: 0 },
        { p: 'Apa itu kohesi teks?', o: ['Kalimat-kalimatnya terjalin dengan baik', 'Teksnya sangat panjang', 'Teksnya punya judul', 'Teksnya memakai kata-kata sulit'], c: 0 },
        { p: 'Apa itu koherensi?', o: ['Semua bagian berpusat pada satu topik secara masuk akal', 'Teksnya berima', 'Tidak ada kata penghubung', 'Hanya memakai kalimat pendek'], c: 0 },
        { p: 'Manakah kata penghubung yang menyatakan pertentangan?', o: ['Namun', 'Selain itu', 'Pertama', 'Misalnya'], c: 0 },
        { p: 'Apa itu ragam bahasa?', o: ['Tingkat keformalan bahasa', 'Daftar kata', 'Ukuran huruf', 'Bahasa yang dipakai teks'], c: 0 },
        { p: 'Ragam apa yang cocok untuk surat lamaran kerja?', o: ['Formal', 'Santai dan penuh candaan', 'Dengan singkatan obrolan', 'Apa saja sama'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Berargumen dan mengenali sesat pikir',
      teoria: [
        'Berargumen berarti mempertahankan suatu gagasan, yaitu tesis, dengan alasan atau argumen: data, contoh, pendapat ahli, atau hubungan sebab-akibat. Teks argumentatif yang baik menyajikan tesis, mendukungnya, menjawab keberatan, dan diakhiri dengan simpulan.',
        'Sesat pikir (falasi) adalah penalaran yang tampak benar padahal tidak. Serangan pribadi (ad hominem) mengkritik orangnya, bukan argumennya; orang-orangan sawah (strawman) memelintir pendapat lawan agar mudah dibantah; dilema palsu hanya menyajikan dua pilihan padahal ada lebih banyak.',
        'Sesat pikir lain yang sering muncul: menarik suara mayoritas (“semua orang melakukannya”), mengandalkan otoritas yang bukan ahli di bidangnya, atau lereng licin, yang menganggap pasti terjadinya rangkaian akibat buruk tanpa bukti. Mengenalinya membantu kita berdebat dan tidak mudah dimanipulasi.',
      ],
      ejemplo: {
        enunciado: '“Jangan dengarkan usulannya soal transportasi: berpakaian saja dia tidak bisa.” Sesat pikir apa ini?',
        pasos: [
          { texto: 'Yang dibahas bukan usulannya, melainkan ciri orang yang mengusulkannya.' },
          { texto: 'Itu serangan pribadi (ad hominem): cara berpakaian tidak mengatakan apa pun tentang baik-buruknya usulan.' },
        ],
      },
      preguntas: [
        { p: 'Apa tesis dalam teks argumentatif?', o: ['Gagasan yang dipertahankan', 'Judulnya', 'Selalu kalimat pertama', 'Sebuah data angka'], c: 0 },
        { p: 'Apa itu sesat pikir?', o: ['Penalaran yang tampak benar padahal tidak', 'Data yang salah', 'Sebuah majas', 'Pertanyaan retoris'], c: 0 },
        { p: 'Mengkritik orangnya, bukan argumennya, disebut…', o: ['Ad hominem', 'Orang-orangan sawah', 'Dilema palsu', 'Lereng licin'], c: 0 },
        { p: '“Kalau tidak bersamaku, berarti kamu melawanku” adalah…', o: ['Dilema palsu', 'Ad hominem', 'Argumen dari otoritas', 'Argumen yang sahih'], c: 0 },
        { p: 'Memelintir pendapat lawan agar mudah dibantah disebut…', o: ['Orang-orangan sawah', 'Lereng licin', 'Ironi', 'Anafora'], c: 0 },
        { p: '“Kalau ini dibiarkan, sebentar lagi semuanya kacau” tanpa bukti adalah…', o: ['Lereng licin', 'Ad hominem', 'Orang-orangan sawah', 'Simile'], c: 0 },
        { p: '“Pasti benar karena banyak orang memercayainya” mengandalkan…', o: ['Suara mayoritas', 'Logika', 'Data', 'Pengalaman sendiri'], c: 0 },
        { p: 'Apa yang dilakukan orang yang pandai berargumen terhadap keberatan?', o: ['Menjawabnya', 'Mengabaikannya', 'Menyerang orang yang mengajukannya', 'Mengganti topik'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'Berita dan jurnalisme',
      teoria: [
        'Berita melaporkan peristiwa terkini yang penting. Berita menjawab enam pertanyaan dasar (5W+1H): apa, siapa, kapan, di mana, bagaimana, dan mengapa. Berita punya judul, teras berita (paragraf pertama yang memuat inti) dan tubuh berita yang berisi rincian.',
        'Berita mengikuti struktur piramida terbalik: yang paling penting di awal dan rinciannya kemudian, agar pembaca tahu intinya meskipun berhenti membaca. Kita perlu membedakan informasi (fakta yang bisa diperiksa) dari opini (tajuk rencana, kolom).',
        'Jurnalisme yang baik membandingkan sumber dan memeriksa data. Saat menemui berita yang meragukan, lihat siapa yang menerbitkannya, kapan, apakah media lain mengonfirmasinya, dan apakah judulnya sesuai dengan isinya: judul sensasional lebih mengejar klik daripada memberi informasi.',
      ],
      ejemplo: {
        enunciado: 'Kamu menerima pesan yang meresahkan tanpa sumber yang meminta “Sebarkan sekarang juga!”. Apa yang kamu lakukan?',
        pasos: [
          { texto: 'Waspadai desakan dan tidak adanya sumber: itu tanda khas disinformasi.' },
          { texto: 'Carilah di media tepercaya atau situs cek fakta sebelum membagikannya.' },
        ],
      },
      preguntas: [
        { p: 'Pertanyaan apa saja yang dijawab berita?', o: ['Apa, siapa, kapan, di mana, bagaimana, dan mengapa', 'Hanya apa dan kapan', 'Hanya opini penulis', 'Tidak ada yang khusus'], c: 0 },
        { p: 'Apa itu piramida terbalik?', o: ['Menaruh hal terpenting di awal', 'Menaruh simpulan di awal dan judul di akhir', 'Menulis dalam bentuk puisi', 'Mengurutkan menurut abjad'], c: 0 },
        { p: 'Apa itu teras berita?', o: ['Paragraf pertama yang memuat inti', 'Foto di halaman depan', 'Nama surat kabar', 'Baris terakhir'], c: 0 },
        { p: 'Kolom bernama penulis yang berisi pandangannya adalah…', o: ['Teks opini', 'Berita', 'Iklan', 'Wawancara'], c: 0 },
        { p: 'Apa yang dilakukan jurnalis yang baik terhadap data?', o: ['Memeriksanya dan membandingkan sumber', 'Mengarangnya jika kurang', 'Menyalin yang pertama dilihat', 'Membesar-besarkannya'], c: 0 },
        { p: 'Apa tanda kemungkinan disinformasi?', o: ['Desakan untuk membagikan dan tanpa sumber', 'Beberapa sumber yang sama', 'Tanggal dan penulis yang jelas', 'Nada yang tenang'], c: 0 },
        { p: 'Apa yang dicari judul sensasional?', o: ['Klik lebih daripada memberi informasi', 'Memberi informasi dengan tepat', 'Merangkum teks dengan baik', 'Menyebut sumber'], c: 0 },
        { p: 'Mengapa piramida terbalik membantu pembaca?', o: ['Ia tahu intinya meskipun berhenti membaca', 'Ia dipaksa membaca sampai habis', 'Topiknya disembunyikan', 'Akhir ceritanya diberikan paling belakang'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'Kepingan pembentuk setiap pesan: kelas kata, cara menyusun kalimat, dan bagaimana makna berubah menurut konteks.',
      errores: [
        'Mencampuradukkan adjektiva (menyatakan sifat) dengan adverbia (menerangkan verba atau adjektiva).',
        'Selalu mencari subjek di awal kalimat: subjek bisa terletak sesudah predikat atau dilesapkan.',
        'Hanya membaca makna harfiah: konteks dan nada bisa mengubah maksud yang ingin disampaikan.',
      ],
      consejo: 'Untuk menemukan subjek, tanyakan kepada predikat: “siapa?” atau “apa?”. Jawabannya adalah subjek.',
    },
    literatura: {
      intro: 'Genre, majas yang dipakai dalam sastra, dan beberapa karya yang perlu dikenal, dari Gilgamesh sampai abad ke-20.',
      errores: [
        'Mengira pencerita adalah pengarang: pencerita adalah suara yang diciptakan pengarang.',
        'Mencampuradukkan metafora dengan simile: simile memakai kata penghubung seperti “seperti”.',
        'Mengira majas hanya ada dalam puisi: majas juga ada dalam iklan dan pidato.',
      ],
      consejo: 'Saat membaca, garis bawahi satu majas di setiap halaman dan pikirkan efek apa yang ingin dicapainya.',
    },
    comunicacion: {
      intro: 'Cara menulis dengan tujuan yang jelas, mempertahankan gagasan tanpa trik, dan membaca berita dengan kritis.',
      errores: [
        'Menulis dengan cara yang sama dalam situasi apa pun: ragam bahasa harus disesuaikan dengan pembaca.',
        'Menyerang orangnya alih-alih menjawab argumennya.',
        'Membagikan berita hanya karena judulnya tanpa membacanya atau memeriksa sumbernya.',
      ],
      consejo: 'Sebelum membagikan sesuatu, tanyakan: siapa yang mengatakannya, kapan, dan apakah ada sumber lain yang mengonfirmasinya?',
    },
  },
}
