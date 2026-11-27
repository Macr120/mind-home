import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'Pikiran: perhatian dan ingatan',
    desarrollo: 'Perkembangan dan kepribadian',
    bienestar: 'Emosi dan kesehatan mental',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Persepsi dan perhatian',
      teoria: [
        'Mempersepsi bukan merekam kenyataan seperti kamera: otak menafsirkan apa yang sampai ke indra dengan memakai apa yang sudah ia ketahui. Karena itu ada ilusi optik, dan karena itu dua orang bisa melihat hal yang sama secara berbeda.',
        'Perhatian itu terbatas: kita memilih apa yang diolah dan mengabaikan hampir semua yang lain. Dalam eksperimen terkenal gorila tak terlihat, separuh orang yang menghitung operan bola tidak melihat seseorang berkostum gorila melintas (kebutaan karena tidak memperhatikan).',
        'Mengerjakan beberapa hal sekaligus («multitasking») sebenarnya melompat dari satu ke yang lain, dan setiap lompatan memakan waktu dan menambah kesalahan. Untuk fokus, kurangi gangguan dan bekerjalah dalam blok berisi satu tugas saja.',
      ],
      ejemplo: {
        enunciado: 'Mengapa mengetik pesan sambil menyetir berbahaya, walaupun «cuma beberapa detik»?',
        pasos: [{ texto: 'Perhatian terbatas: saat membaca atau mengetik, kamu berhenti mengolah banyak hal yang terjadi di jalan.' }, { texto: 'Kembali fokus menyetir butuh waktu reaksi tambahan, tepat saat mungkin kamu harus mengerem.' }],
      },
      preguntas: [
        { p: 'Apa yang ditunjukkan ilusi optik?', o: ['Bahwa otak menafsirkan apa yang kita lihat', 'Bahwa mata kita rusak', 'Bahwa cahaya berwarna', 'Bahwa ingatan sempurna'], c: 0 },
        { p: 'Apa yang ditunjukkan eksperimen «gorila tak terlihat»?', o: ['Kita bisa tidak melihat hal yang jelas jika perhatian ada di tempat lain', 'Gorila sulit dilihat', 'Penglihatan membaik dengan latihan', 'Semua orang melihat hal yang sama'], c: 0 },
        { p: 'Apa yang sebenarnya terjadi saat «multitasking»?', o: ['Kita melompat antartugas, dengan biaya waktu dan kesalahan', 'Kita melakukan dua hal sekaligus tanpa biaya', 'Konsentrasi meningkat', 'Ingatan berlipat ganda'], c: 0 },
        { p: 'Perhatian adalah…', o: ['Sumber daya yang terbatas', 'Tak terbatas', 'Sama di setiap saat', 'Sama dengan ingatan'], c: 0 },
        { p: 'Apa yang membantu berkonsentrasi?', o: ['Mengurangi gangguan dan mengerjakan satu tugas sekali waktu', 'Membuka banyak tab', 'Melihat ponsel setiap menit', 'Tidur lebih sedikit'], c: 0 },
        { p: 'Mempersepsi berarti…', o: ['Menafsirkan informasi dari indra', 'Merekam kenyataan apa adanya', 'Mengingat masa lalu', 'Membayangkan masa depan'], c: 0 },
        { p: 'Apa nama tidak menyadari sesuatu yang terlihat karena perhatian ada di tempat lain?', o: ['Kebutaan karena tidak memperhatikan', 'Buta warna', 'Rabun jauh', 'Amnesia'], c: 0 },
        { p: 'Mengapa dua orang bisa mempersepsi adegan yang sama secara berbeda?', o: ['Karena setiap otak menafsirkannya dengan pengalamannya sendiri', 'Karena salah satunya berbohong', 'Karena cahaya berganti warna', 'Karena hanya satu yang penglihatannya baik'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Cara kerja ingatan',
      teoria: [
        'Ingatan punya tiga langkah: mengodekan (memasukkan informasi), menyimpan (menjaganya) dan memanggil kembali (mengeluarkannya saat dibutuhkan). Gagal di salah satu dari ketiganya terasa sebagai «lupa».',
        'Memori kerja hanya menahan sangat sedikit hal sekaligus, sekitar 4 sampai 7, selama beberapa detik: karena itu nomor telepon panjang sulit diingat dan membaginya menjadi kelompok membantu. Memori jangka panjang, sebaliknya, sangat besar dan bertahan bertahun-tahun.',
        'Hermann Ebbinghaus menggambarkan kurva lupa: apa yang baru dipelajari hilang sangat cepat di awal jika tidak diulang. Mengingat bukan memutar rekaman: kita merekonstruksi, karena itu kenangan bisa berubah atau bahkan palsu.',
      ],
      ejemplo: {
        enunciado: 'Mengapa 55 123 4567 lebih mudah diingat daripada 551234567?',
        pasos: [{ texto: 'Memori kerja hanya menahan sedikit unsur sekaligus.' }, { texto: 'Mengelompokkan mengubah sembilan angka menjadi tiga «paket», yang lebih muat.' }],
      },
      preguntas: [
        { p: 'Apa tiga langkah ingatan?', o: ['Mengodekan, menyimpan, dan memanggil kembali', 'Melihat, mendengar, dan meraba', 'Membaca, menulis, dan berhitung', 'Tidur, bermimpi, dan bangun'], c: 0 },
        { p: 'Kira-kira berapa unsur yang ditahan memori kerja?', o: ['Sekitar 4 sampai 7', 'Sekitar 100', 'Hanya satu', 'Tak terhingga'], c: 0 },
        { p: 'Apa yang digambarkan kurva lupa Ebbinghaus?', o: ['Kita sangat cepat melupakan hal baru jika tidak diulang', 'Kita tidak pernah lupa', 'Kita makin ingat seiring tahun', 'Lupa berjalan lurus'], c: 0 },
        { p: 'Mengapa mengelompokkan nomor membantu?', o: ['Mengurangi unsur yang harus ditahan', 'Membuatnya lebih panjang', 'Mengubah angkanya', 'Mengaktifkan penglihatan'], c: 0 },
        { p: 'Mengingat sesuatu berarti…', o: ['Merekonstruksinya, dan bisa berubah', 'Memutar rekaman yang persis', 'Mustahil setelah setahun', 'Sama dengan mempersepsi'], c: 0 },
        { p: 'Apa nama ingatan yang bertahan bertahun-tahun dan berkapasitas sangat besar?', o: ['Memori jangka panjang', 'Memori kerja', 'Memori sensorik', 'RAM'], c: 0 },
        { p: 'Apakah kenangan palsu bisa ada?', o: ['Ya, karena ingatan merekonstruksi', 'Tidak, ingatan itu persis', 'Hanya dalam mimpi', 'Hanya pada anak-anak'], c: 0 },
        { p: 'Jika kamu tidak bisa mengingat nama yang kamu tahu, langkah mana yang gagal?', o: ['Memanggil kembali', 'Mengodekan', 'Persepsi', 'Perhatian'], c: 0, x: 'Informasinya tersimpan, tetapi kamu tidak bisa mengeluarkannya: yang khas «sudah di ujung lidah».' },
      ],
    },
    'psi-aprender': {
      titulo: 'Cara belajar lebih baik',
      teoria: [
        'Membaca ulang dan menandai memberi rasa sudah menguasai, tetapi kurang membantu. Yang paling berhasil adalah latihan mengingat kembali: menutup buku dan mencoba mengingat, atau menjawab soal, seperti di putaran-putaran ini.',
        'Pengulangan berjarak memanfaatkan kurva lupa: mengulang tepat saat kamu mulai lupa, dengan jeda yang makin panjang (1 hari, 2, 4, 8…), memantapkan pelajaran dengan usaha total yang lebih sedikit. Itulah yang dilakukan «Ulangan hari ini» di aplikasi ini.',
        'Membantu juga untuk menyelang-nyeling topik alih-alih mempelajari satu topik terus-menerus, menjelaskan apa yang dipelajari dengan kata-katamu sendiri, dan tidur cukup: ingatan dimantapkan saat tidur. Salah saat berlatih bukan kegagalan: itu bagian dari belajar.',
      ],
      formula: 'ulangan ke-n = 1 + 2 + 4 + … (n jeda)',
      ejemplo: {
        enunciado: 'Kamu belajar hari ini dan mengulang dengan jeda yang berlipat dua: 1, 2, 4 hari. Pada hari ke berapa ulangan ketiga?',
        pasos: [{ texto: 'Jumlahkan jedanya: $1 + 2 + 4$.' }, { texto: 'Ulangan ketiga jatuh $7$ hari setelah belajar.' }],
      },
      preguntas: [
        { p: 'Teknik belajar mana yang terbukti paling berhasil?', o: ['Latihan mengingat kembali', 'Membaca ulang berkali-kali', 'Menandai semuanya', 'Menyalin teks'], c: 0 },
        { p: 'Apa itu pengulangan berjarak?', o: ['Mengulang dengan jeda yang makin panjang', 'Belajar semuanya malam sebelumnya', 'Mengulang setiap jam', 'Tidak pernah mengulang'], c: 0 },
        { p: 'Mengapa membaca ulang memberi rasa menguasai yang palsu?', o: ['Karena mengenali tidak sama dengan mengingat', 'Karena melelahkan mata', 'Karena teksnya berubah', 'Karena sangat lambat'], c: 0 },
        { p: 'Apa manfaat tidur cukup bagi belajar?', o: ['Memantapkan ingatan', 'Menghapus pelajaran', 'Tidak ada', 'Hanya istirahat fisik'], c: 0 },
        { p: 'Apa artinya menyelang-nyeling saat belajar?', o: ['Mencampur topik atau jenis soal', 'Belajar satu topik per minggu', 'Belajar sambil mendengar musik', 'Mencatat dengan tangan'], c: 0 },
        { p: 'Apa peran kesalahan saat berlatih?', o: ['Bagian dari belajar', 'Bukti kamu tidak mampu', 'Harus selalu dihindari', 'Tidak penting sama sekali'], c: 0 },
        { p: 'Dengan jeda 1, 2, dan 4 hari, kapan ulangan ketiga?', o: ['Setelah 7 hari', 'Setelah 4 hari', 'Setelah 3 hari', 'Setelah 8 hari'], c: 0 },
        { p: 'Apa yang membantu memahami dan mengingat suatu topik?', o: ['Menjelaskannya dengan kata-kata sendiri', 'Menghafalnya tanpa paham', 'Membacanya sekali dalam hati', 'Melihatnya sekilas'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'Perkembangan masa kanak-kanak',
      teoria: [
        'Jean Piaget mengusulkan bahwa anak membangun pikirannya melalui tahap-tahap: sensorimotor (0–2 tahun, belajar lewat indra dan gerak), praoperasional (2–7, bahasa dan permainan simbolis), operasional konkret (7–11, logika dengan benda nyata) dan operasional formal (sejak 12 tahun, pemikiran abstrak).',
        'Tonggak tahap pertama adalah ketetapan objek: memahami bahwa sesuatu tetap ada meski tidak terlihat. Lev Vygotsky menekankan peran orang lain: dengan bantuan yang tepat, anak mampu melakukan apa yang belum bisa ia lakukan sendiri (zona perkembangan proksimal).',
        'Kelekatan, ikatan dengan orang yang merawatnya, memberi anak landasan aman untuk menjelajah. Bermain bukan buang waktu: begitulah anak melatih keterampilan fisik, sosial, dan bahasa.',
      ],
      ejemplo: {
        enunciado: 'Bayi 5 bulan berhenti mencari mainan saat kamu menutupinya dengan selimut. Apa artinya?',
        pasos: [{ texto: 'Ia belum mengembangkan ketetapan objek.' }, { texto: 'Menjelang akhir tahun pertama, ia akan mulai mengangkat selimut untuk mencarinya.' }],
      },
      preguntas: [
        { p: 'Siapa yang mengusulkan tahap-tahap perkembangan kognitif?', o: ['Jean Piaget', 'Sigmund Freud', 'Ivan Pavlov', 'Carl Rogers'], c: 0 },
        { p: 'Apa itu ketetapan objek?', o: ['Memahami bahwa sesuatu tetap ada meski tak terlihat', 'Mengingat semua mainan', 'Tidak pernah melepas benda', 'Bisa menghitung benda'], c: 0 },
        { p: 'Menurut Piaget, pada tahap apa pemikiran abstrak muncul?', o: ['Operasional formal', 'Sensorimotor', 'Praoperasional', 'Operasional konkret'], c: 0 },
        { p: 'Apa itu zona perkembangan proksimal Vygotsky?', o: ['Apa yang bisa dilakukan anak dengan bantuan tetapi belum sendiri', 'Bagian otak yang tumbuh', 'Usia masuk sekolah', 'Tempat ia bermain'], c: 0 },
        { p: 'Apa yang diberikan kelekatan yang aman?', o: ['Landasan aman untuk menjelajah', 'Ketergantungan selamanya', 'Takut pada orang asing', 'Tidak ada yang penting'], c: 0 },
        { p: 'Apa guna bermain bagi anak?', o: ['Melatih keterampilan fisik, sosial, dan bahasa', 'Hanya hiburan', 'Membuang waktu', 'Menggantikan tidur'], c: 0 },
        { p: 'Apa ciri tahap sensorimotor (0–2 tahun)?', o: ['Belajar lewat indra dan gerak', 'Bernalar dengan hipotesis', 'Membaca dan menulis', 'Berhitung'], c: 0 },
        { p: 'Apa yang ditekankan Vygotsky dalam perkembangan?', o: ['Peran orang lain dan budaya', 'Hanya genetika', 'Hanya gizi', 'Urutan kelahiran'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'Kepribadian',
      teoria: [
        'Kepribadian adalah pola yang relatif tetap dalam cara seseorang berpikir, merasa, dan bertindak. Model yang paling banyak dipakai dalam penelitian adalah «Lima Besar»: keterbukaan terhadap pengalaman, kehati-hatian (conscientiousness), ekstraversi, keramahan, dan neurotisisme (ketidakstabilan emosi).',
        'Setiap sifat adalah rentang, bukan kotak: hampir semua orang berada di suatu titik di tengah. Kepribadian lahir dari campuran genetika dan pengalaman, dan meski cukup stabil, ia berubah perlahan sepanjang hidup.',
        'Tes populer yang memasukkanmu ke «tipe» tertutup punya dasar ilmiah yang lemah. Konteks juga berpengaruh: orang yang pendiam di pesta bisa sangat banyak bicara dengan teman-temannya.',
      ],
      ejemplo: {
        enunciado: 'Seseorang senang mencoba makanan baru, bepergian, dan menyukai seni. Pada sifat apa skornya tinggi?',
        pasos: [{ texto: 'Ia tertarik pada hal yang baru dan berbeda.' }, { texto: 'Itu keterbukaan terhadap pengalaman, salah satu dari Lima Besar.' }],
      },
      preguntas: [
        { p: 'Model kepribadian mana yang paling banyak dipakai dalam penelitian?', o: ['Lima Besar', 'Zodiak', 'Empat temperamen', 'Golongan darah'], c: 0 },
        { p: 'Mana yang BUKAN bagian dari Lima Besar?', o: ['Kecerdasan', 'Ekstraversi', 'Keramahan', 'Kehati-hatian'], c: 0 },
        { p: 'Apa yang diukur neurotisisme?', o: ['Kecenderungan ketidakstabilan emosi', 'Kecerdasan', 'Kekuatan fisik', 'Kreativitas'], c: 0 },
        { p: 'Sifat kepribadian itu…', o: ['Berupa rentang: hampir semua orang di tengah', 'Kotak tertutup', 'Sama pada semua orang', 'Tidak bisa diukur'], c: 0 },
        { p: 'Dari mana kepribadian berasal?', o: ['Dari campuran genetika dan pengalaman', 'Hanya dari genetika', 'Hanya dari pendidikan', 'Dari bulan kelahiran'], c: 0 },
        { p: 'Apakah kepribadian berubah seiring tahun?', o: ['Ya, perlahan', 'Tidak pernah', 'Setiap minggu', 'Hanya di masa kecil'], c: 0 },
        { p: 'Orang yang teratur, tepat waktu, dan tekun skornya tinggi pada…', o: ['Kehati-hatian', 'Neurotisisme', 'Ekstraversi', 'Keterbukaan'], c: 0 },
        { p: 'Seberapa kuat dasar ilmiah tes yang membagi orang ke «tipe» tertutup?', o: ['Lemah', 'Sepenuhnya kuat', 'Sekuat tes darah', 'Tidak beda dengan Lima Besar'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'Pikiran dalam kelompok',
      teoria: [
        'Psikologi sosial mempelajari bagaimana orang lain memengaruhi apa yang kita pikirkan dan lakukan. Dalam eksperimen Solomon Asch, banyak orang memberi jawaban yang jelas salah tentang panjang garis hanya karena kelompok menjawab begitu (konformitas).',
        'Pada 1960-an, Stanley Milgram menunjukkan bahwa banyak orang menuruti perintah otoritas meski percaya sedang menyakiti orang lain. Efek penonton menjelaskan bahwa makin banyak orang menyaksikan keadaan darurat, makin kecil kemungkinan ada yang menolong: setiap orang menunggu orang lain bertindak.',
        'Pikiran kita punya jalan pintas yang bias: bias konfirmasi membuat kita mencari yang membenarkan keyakinan kita, dan kesalahan atribusi membuat kita menyalahkan watak orang lain tetapi keadaan untuk diri sendiri. Mengenalnya membantu memperbaikinya.',
      ],
      ejemplo: {
        enunciado: 'Seseorang pingsan di jalan yang ramai dan tidak ada yang mendekat. Apa penjelasannya dan apa yang harus dilakukan?',
        pasos: [{ texto: 'Itu efek penonton: tanggung jawab terbagi di antara banyak orang.' }, { texto: 'Untuk mematahkannya, bertindaklah dan minta tolong kepada orang tertentu: «Kamu, yang berkemeja biru, telepon layanan darurat».' }],
      },
      preguntas: [
        { p: 'Apa yang ditunjukkan eksperimen Asch?', o: ['Tekanan kelompok bisa membuat kita memberi jawaban salah', 'Penglihatan memburuk dalam kelompok', 'Garis itu menipu', 'Orang selalu berkata jujur'], c: 0 },
        { p: 'Apa yang diteliti Milgram?', o: ['Kepatuhan pada otoritas', 'Ingatan anak-anak', 'Mimpi', 'Persepsi warna'], c: 0 },
        { p: 'Apa itu efek penonton?', o: ['Makin banyak saksi, makin kecil kemungkinan ada yang menolong', 'Melihat lebih baik dalam kelompok', 'Bertepuk tangan di teater', 'Meniru aktor'], c: 0 },
        { p: 'Apa itu bias konfirmasi?', o: ['Mencari yang membenarkan keyakinan kita', 'Mengonfirmasi janji dokter', 'Meragukan segalanya', 'Mengingat semuanya dengan tepat'], c: 0 },
        { p: 'Apa itu konformitas?', o: ['Menyesuaikan tindakan atau ucapan dengan kelompok', 'Sedang senang hati', 'Selalu membantah', 'Menandatangani kontrak'], c: 0 },
        { p: 'Bagaimana mematahkan efek penonton dalam keadaan darurat?', o: ['Memberi instruksi kepada orang tertentu', 'Menunggu orang lain bertindak', 'Merekam dengan ponsel', 'Cepat-cepat pergi'], c: 0 },
        { p: 'Kesalahan atribusi membuat kita…', o: ['Menyalahkan watak orang lain tetapi keadaan untuk diri sendiri', 'Selalu menyalahkan diri sendiri', 'Tidak pernah menilai', 'Salah mengingat tanggal'], c: 0 },
        { p: 'Apa gunanya mengenal bias?', o: ['Untuk mengenali dan memperbaikinya', 'Untuk menghapusnya sepenuhnya', 'Tidak ada gunanya', 'Untuk memanipulasi semua orang'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Emosi',
      teoria: [
        'Emosi adalah reaksi cepat yang menyiapkan tubuh untuk bertindak: takut untuk lari atau melindungi diri, marah untuk mempertahankan batas, sedih untuk mencari dukungan dan menerima kehilangan, gembira untuk mendekat pada yang baik bagi kita. Semuanya punya fungsi.',
        'Paul Ekman menemukan emosi dasar (gembira, sedih, takut, marah, jijik, dan terkejut) yang ekspresi wajahnya dikenali di budaya yang sangat berbeda. Emosi mencakup perubahan di tubuh (denyut, napas), cara berpikir, dan dorongan untuk berbuat sesuatu.',
        'Mengatur emosi bukan menekannya: melainkan menamainya, memahami pemicunya, dan memilih apa yang dilakukan dengannya. Bernapas perlahan, melihat situasi dari sudut lain (penilaian ulang), dan berbicara dengan seseorang adalah strategi yang berhasil.',
      ],
      ejemplo: {
        enunciado: 'Kamu sangat marah karena teman datang terlambat. Bagaimana kamu bisa mengatur kemarahan itu?',
        pasos: [{ texto: 'Namai dan bernapaslah perlahan: menurunkan ketegangan membantu berpikir.' }, { texto: 'Nilai ulang (mungkin ia mengalami halangan?) lalu katakan dengan tenang apa yang kamu rasakan.' }],
      },
      preguntas: [
        { p: 'Apa gunanya emosi?', o: ['Menyiapkan tubuh dan pikiran untuk bertindak', 'Tidak ada', 'Hanya mengganggu', 'Agar tidur lebih nyenyak'], c: 0 },
        { p: 'Mana yang termasuk emosi dasar menurut Ekman?', o: ['Jijik', 'Nostalgia', 'Kebanggaan nasional', 'Bosan'], c: 0 },
        { p: 'Apa yang ditemukan Ekman tentang ekspresi wajah?', o: ['Sebagian dikenali di budaya yang sangat berbeda', 'Setiap negara punya wajah berbeda', 'Tak ada yang bisa mengenali emosi orang lain', 'Hanya orang dewasa yang mengenalinya'], c: 0 },
        { p: 'Mengatur emosi berarti…', o: ['Menamai, memahami, dan memilih apa yang dilakukan', 'Selalu menekannya', 'Membiarkannya memutuskan untukmu', 'Berpura-pura tidak ada'], c: 0 },
        { p: 'Apa fungsi kesedihan?', o: ['Mencari dukungan dan menerima kehilangan', 'Tidak ada', 'Menyerang orang lain', 'Lari dari bahaya'], c: 0 },
        { p: 'Apa itu menilai ulang suatu situasi?', o: ['Melihatnya dari sudut lain untuk mengubah perasaanmu', 'Melupakannya', 'Menceritakannya ke semua orang', 'Melebih-lebihkannya'], c: 0 },
        { p: 'Apa yang membantu meredakan emosi yang sangat kuat?', o: ['Bernapas perlahan', 'Berteriak lebih keras', 'Mengambil keputusan cepat', 'Menahan napas'], c: 0 },
        { p: 'Apa saja yang tercakup dalam emosi?', o: ['Perubahan di tubuh, di pikiran, dan dorongan untuk bertindak', 'Hanya pikiran', 'Hanya gerak tubuh', 'Hanya kenangan'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stres dan kecemasan',
      teoria: [
        'Stres adalah respons tubuh terhadap tuntutan: adrenalin dan kortisol naik, jantung berdebar lebih cepat, dan pikiran waspada. Dalam dosis singkat ia membantu berprestasi; bila kuat dan berlangsung lama, ia menggerus tidur, suasana hati, pencernaan, dan daya tahan tubuh.',
        'Kecemasan adalah kekhawatiran atau rasa takut lebih dulu terhadap sesuatu yang mungkin terjadi. Merasakannya sesekali itu wajar; ia menjadi masalah bila tidak sebanding, berlangsung berminggu-minggu, dan mengganggu kehidupan sehari-hari.',
        'Yang paling membantu: tidur cukup, berolahraga, bernapas perlahan, memecah masalah menjadi langkah kecil, berbicara dengan orang yang dipercaya, dan membatasi kopi serta layar. Selalu menghindari yang menakutkan memberi lega sesaat, tetapi dalam jangka panjang membuat kecemasan tumbuh.',
      ],
      ejemplo: {
        enunciado: 'Seminggu lagi kamu ujian dan tidak bisa tidur karena memikirkannya. Apa yang bisa kamu lakukan?',
        pasos: [{ texto: 'Ubah kekhawatiran menjadi rencana: bagi materi menjadi beberapa bagian dan tetapkan satu untuk tiap hari.' }, { texto: 'Jaga tidur dan olahraga, dan latih napas perlahan sebelum tidur.' }],
      },
      preguntas: [
        { p: 'Hormon apa yang naik saat stres?', o: ['Adrenalin dan kortisol', 'Insulin dan melatonin', 'Vitamin D', 'Tidak ada'], c: 0 },
        { p: 'Apakah stres selalu buruk?', o: ['Tidak: dalam dosis singkat ia membantu berprestasi', 'Ya, selalu', 'Hanya pagi hari', 'Hanya pada anak-anak'], c: 0 },
        { p: 'Apa itu kecemasan?', o: ['Kekhawatiran atau rasa takut lebih dulu terhadap sesuatu yang mungkin terjadi', 'Sejenis alergi', 'Kekurangan vitamin', 'Emosi gembira'], c: 0 },
        { p: 'Kapan kecemasan menjadi masalah?', o: ['Bila tidak sebanding, berlangsung lama, dan mengganggu hidup', 'Bila muncul sekali', 'Tidak pernah', 'Saat cuaca dingin'], c: 0 },
        { p: 'Apa akibat selalu menghindari yang menakutkan?', o: ['Lega sesaat, tetapi lebih cemas dalam jangka panjang', 'Menyembuhkan kecemasan', 'Tidak berpengaruh', 'Tidur lebih nyenyak'], c: 0 },
        { p: 'Apa yang membantu mengelola stres?', o: ['Tidur cukup, olahraga, dan memecah masalah', 'Minum lebih banyak kopi', 'Menjauh dari semua orang', 'Bekerja tanpa istirahat'], c: 0 },
        { p: 'Apa yang bisa digerus stres kronis?', o: ['Tidur, suasana hati, dan daya tahan tubuh', 'Hanya rambut', 'Tidak ada', 'Hanya penglihatan'], c: 0 },
        { p: 'Bagaimana mengubah kekhawatiran menjadi sesuatu yang berguna?', o: ['Mengubahnya menjadi rencana langkah-langkah kecil', 'Memikirkannya semalaman', 'Mengabaikan masalah', 'Menunggu beres sendiri'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Kesehatan mental dan meminta bantuan',
      teoria: [
        'Kesehatan mental adalah bagian dari kesehatan: bukan sekadar tidak punya gangguan, melainkan mampu menghadapi stres, bekerja, menjalin hubungan, dan menikmati hidup. Sepanjang hidup, satu dari empat orang mengalami masalah kesehatan mental; depresi dan gangguan kecemasan paling umum.',
        'Depresi bukan «sedih sehari»: ia adalah suasana hati murung atau hilangnya minat selama berminggu-minggu, disertai perubahan tidur, nafsu makan, dan tenaga. Depresi bisa diobati: dengan psikoterapi (seperti terapi kognitif-perilaku) dan, pada sebagian kasus, obat yang diresepkan tenaga profesional.',
        'Meminta bantuan adalah tanda kekuatan, bukan kelemahan. Jika seseorang berbicara tentang menyakiti diri atau tidak ingin hidup, anggap serius: dengarkan tanpa menghakimi, jangan biarkan ia sendirian, dan cari bantuan profesional atau nomor darurat negaramu. Jika kamu sendiri yang merasa begitu, ceritakan hari ini kepada orang yang kamu percaya.',
      ],
      ejemplo: {
        enunciado: 'Seorang teman sudah berminggu-minggu tidak bersemangat, tidurnya buruk, dan meninggalkan hobinya. Apa yang bisa kamu lakukan?',
        pasos: [{ texto: 'Katakan dengan lembut apa yang kamu perhatikan, dan dengarkan tanpa menghakimi atau menceramahi.' }, { texto: 'Dorong ia berbicara dengan tenaga profesional dan tawarkan untuk menemaninya mencari bantuan.' }],
      },
      preguntas: [
        { p: 'Apa itu kesehatan mental?', o: ['Mampu menghadapi stres, menjalin hubungan, dan menikmati hidup, bukan sekadar tidak punya gangguan', 'Tidak pernah menangis', 'Selalu bahagia', 'Punya ingatan kuat'], c: 0 },
        { p: 'Masalah kesehatan mental apa yang paling umum?', o: ['Depresi dan gangguan kecemasan', 'Amnesia total', 'Fobia warna', 'Tidak ada yang umum'], c: 0 },
        { p: 'Apa yang membedakan depresi dari hari yang sedih?', o: ['Berlangsung berminggu-minggu dan memengaruhi tidur, nafsu makan, dan tenaga', 'Tidak ada, sama saja', 'Hanya berlangsung sejam', 'Selalu terlihat di wajah'], c: 0 },
        { p: 'Apakah depresi bisa diobati?', o: ['Ya: psikoterapi dan kadang obat', 'Tidak pernah', 'Hanya dengan tekad', 'Hanya dengan liburan'], c: 0 },
        { p: 'Apa yang dilakukan jika seseorang berkata ingin menyakiti diri?', o: ['Menganggapnya serius, tidak meninggalkannya sendirian, dan mencari bantuan profesional', 'Mengganti topik', 'Menganggapnya berlebihan', 'Merahasiakannya'], c: 0 },
        { p: 'Meminta bantuan psikologis adalah…', o: ['Tanda kekuatan dan kepedulian pada diri', 'Tanda kelemahan', 'Hanya untuk kasus ekstrem', 'Sia-sia'], c: 0 },
        { p: 'Bagaimana mendampingi orang yang sedang kesulitan?', o: ['Mendengarkan tanpa menghakimi dan mendorongnya mencari bantuan', 'Bilang itu bukan masalah besar', 'Memberi banyak nasihat tanpa mendengarkan', 'Menghindarinya'], c: 0 },
        { p: 'Kira-kira berapa orang yang mengalami masalah kesehatan mental sepanjang hidupnya?', o: ['Satu dari empat', 'Satu dari seribu', 'Tidak ada', 'Semua orang, selalu'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Bagaimana kita mempersepsi, memperhatikan, dan mengingat, serta cara memakainya untuk belajar lebih baik: psikologi yang paling berguna untuk belajar.',
      errores: [
        'Mengira kita melihat kenyataan apa adanya: otak menafsirkan apa yang dipersepsi.',
        'Mengandalkan membaca ulang dan menandai: latihan mengingat jauh lebih berhasil.',
        'Mengira ingatan merekam seperti kamera: ia merekonstruksi dan bisa keliru.',
      ],
      consejo: 'Selesai satu pelajaran, tutup teorinya dan coba jelaskan dengan suara keras: itulah latihan mengingat kembali.',
    },
    desarrollo: {
      intro: 'Bagaimana pikiran dibangun di masa kanak-kanak, apa itu kepribadian, dan bagaimana orang lain memengaruhi kita.',
      errores: [
        'Melihat sifat kepribadian sebagai kotak: sifat itu berupa rentang dan berubah perlahan.',
        'Yakin kamu tidak akan terpengaruh kelompok: eksperimen menunjukkan sebaliknya.',
        'Mengira bermain itu buang waktu: begitulah anak belajar.',
      ],
      consejo: 'Lain kali kamu menilai seseorang, tanyakan pada dirimu keadaan apa yang bisa menjelaskan perbuatannya.',
    },
    bienestar: {
      intro: 'Apa itu emosi, stres, dan kecemasan, bagaimana mengelolanya, dan kapan meminta bantuan. Ini informasi umum: tidak menggantikan pendampingan tenaga profesional.',
      errores: [
        'Menyamakan mengatur emosi dengan menekannya.',
        'Selalu menghindari yang menakutkan: lega sebentar, tetapi kecemasan bertambah.',
        'Mengira meminta bantuan itu untuk orang lemah: itu cara merawat diri.',
      ],
      consejo: 'Jika kamu atau orang dekatmu sedang kesulitan, langkah pertama adalah membicarakannya hari ini dengan orang yang dipercaya atau tenaga profesional.',
    },
  },
}
