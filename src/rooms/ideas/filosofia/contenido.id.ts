import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'Pertanyaan-pertanyaan besar',
    conocer: 'Mengetahui dan bernalar',
    etica: 'Etika dan masyarakat',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'Apa itu filsafat?',
      teoria: [
        'Filsafat berarti “cinta akan kebijaksanaan”. Filsafat lahir ketika sejumlah pemikir mulai mencari alasan alih-alih menjelaskan dunia dengan mitos: di Yunani, sekitar abad ke-6 SM, Thales dari Miletos mengajukan gagasan bahwa segala sesuatu berasal dari air. Pada masa yang sama, Konfusius di Tiongkok dan Buddha di India merenungkan bagaimana seharusnya manusia hidup.',
        'Sokrates tidak menulis apa pun, tetapi ia mengubah cara berpikir: ia bertanya dan terus bertanya sampai tampak bahwa apa yang kita kira kita ketahui ternyata tidak jelas (metode Sokratik). “Aku tahu bahwa aku tidak tahu apa-apa” merangkum titik tolaknya. Muridnya, Plato, mendirikan Akademia, dan Aristoteles, murid Plato, mendirikan Lykeion.',
        'Filsafat terbagi menjadi beberapa cabang: metafisika bertanya apa yang ada; epistemologi, apa yang bisa kita ketahui; logika, bagaimana bernalar dengan benar; etika, bagaimana kita seharusnya bertindak; estetika, apa itu keindahan; dan filsafat politik, bagaimana masyarakat diatur.',
      ],
      ejemplo: {
        enunciado: 'Seseorang berkata, “Berani berarti tidak punya rasa takut.” Bagaimana Sokrates akan menanggapinya?',
        pasos: [
          { texto: 'Dengan sebuah pertanyaan: “Orang yang tidak takut karena tidak melihat bahaya, apakah ia berani atau ceroboh?”' },
          { texto: 'Definisinya ternyata belum lengkap dan perlu dipertajam: mungkin orang berani adalah orang yang bertindak benar MESKIPUN merasa takut.' },
        ],
      },
      preguntas: [
        { p: 'Apa arti “filsafat”?', o: ['Cinta akan kebijaksanaan', 'Ilmu tentang angka', 'Kajian tentang para dewa', 'Seni berbicara'], c: 0 },
        { p: 'Apa ciri metode Sokratik?', o: ['Bertanya untuk menguji apa yang kita kira kita ketahui', 'Menulis risalah panjang', 'Melakukan percobaan di laboratorium', 'Mengulang ucapan orang bijak'], c: 0 },
        { p: 'Siapa yang mendirikan Akademia?', o: ['Plato', 'Sokrates', 'Thales', 'Konfusius'], c: 0 },
        { p: 'Siapa murid Plato yang mendirikan Lykeion?', o: ['Aristoteles', 'Sokrates', 'Descartes', 'Kant'], c: 0 },
        { p: 'Cabang filsafat apa yang mengkaji bagaimana kita seharusnya bertindak?', o: ['Etika', 'Logika', 'Estetika', 'Metafisika'], c: 0 },
        { p: 'Apa yang ditanyakan epistemologi?', o: ['Apa yang bisa kita ketahui dan bagaimana', 'Apa itu keindahan', 'Bagaimana memerintah sebuah negara', 'Seberapa besar alam semesta'], c: 0 },
        { p: 'Apa yang berubah ketika filsafat lahir di Yunani?', o: ['Orang mencari alasan alih-alih mitos', 'Orang berhenti memikirkan alam', 'Pertanyaan dilarang', 'Tulisan ditemukan'], c: 0 },
        { p: 'Pemikir Tiongkok mana yang merenungkan kebajikan dan masyarakat pada abad ke-6 SM?', o: ['Konfusius', 'Plato', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Thales dari Miletos meramalkan gerhana', a: -585 },
        { t: 'Sokrates wafat', a: -399 },
        { t: 'Plato mendirikan Akademia', a: -387 },
        { t: 'Aristoteles mendirikan Lykeion', a: -335 },
        { t: 'Agustinus dari Hippo menulis Pengakuan-Pengakuan', a: 397 },
        { t: 'Descartes menerbitkan Diskursus tentang Metode', a: 1637 },
        { t: 'Kant menerbitkan Kritik atas Rasio Murni', a: 1781 },
        { t: 'Simone de Beauvoir menerbitkan Jenis Kelamin Kedua', a: 1949 },
        { t: 'Rawls menerbitkan Teori Keadilan', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'Pikiran dan kesadaran',
      teoria: [
        'Masalah pikiran-tubuh menanyakan bagaimana pikiran dan perasaan berhubungan dengan tubuh dan otak. René Descartes membela dualisme: pikiran dan tubuh adalah dua substansi yang berbeda, yang satu berpikir dan yang lain menempati ruang.',
        'Materialisme (atau fisikalisme) berpendapat bahwa pikiran adalah apa yang dikerjakan otak: tidak ada apa pun selain materi. Fungsionalisme mendefinisikan keadaan mental menurut apa yang dilakukannya, bukan menurut bahan penyusunnya, sehingga membuka kemungkinan bahwa sebuah mesin bisa berpikir.',
        '“Masalah sulit” kesadaran menanyakan mengapa pengalaman subjektif itu ada, yaitu “bagaimana rasanya” melihat warna merah. Alan Turing mengusulkan untuk menilai apakah sebuah mesin berpikir dari apakah percakapannya tidak bisa dibedakan dari percakapan manusia: uji Turing, yang kini kembali diperdebatkan seiring hadirnya kecerdasan buatan.',
      ],
      ejemplo: {
        enunciado: 'Sebuah chatbot bercakap seperti manusia. Menurut uji Turing, apakah ia berpikir? Apa keberatan seorang kritikus?',
        pasos: [
          { texto: 'Bagi Turing, jika kita tidak bisa membedakannya dari manusia, kita punya alasan yang sama untuk mengatakan bahwa ia berpikir.' },
          { texto: 'Seorang kritikus akan menjawab bahwa meniru percakapan tidak membuktikan adanya pemahaman ataupun pengalaman subjektif.' },
        ],
      },
      preguntas: [
        { p: 'Apa yang ditanyakan masalah pikiran-tubuh?', o: ['Bagaimana pikiran dan tubuh berhubungan', 'Berapa berat otak', 'Mengapa kita bermimpi', 'Bagaimana belajar bahasa'], c: 0 },
        { p: 'Apa yang dibela Descartes?', o: ['Dualisme: pikiran dan tubuh adalah substansi yang berbeda', 'Bahwa pikiran tidak ada', 'Bahwa segalanya adalah air', 'Bahwa mesin berpikir'], c: 0 },
        { p: 'Apa pendapat materialisme tentang pikiran?', o: ['Pikiran adalah apa yang dikerjakan otak', 'Pikiran adalah jiwa yang abadi', 'Pikiran ada di luar tubuh', 'Pikiran tidak bisa dikaji'], c: 0 },
        { p: 'Bagaimana fungsionalisme mendefinisikan keadaan mental?', o: ['Menurut apa yang dilakukannya, bukan bahan penyusunnya', 'Menurut beratnya', 'Menurut warnanya', 'Menurut usia orangnya'], c: 0 },
        { p: 'Apa itu “masalah sulit” kesadaran?', o: ['Mengapa pengalaman subjektif itu ada', 'Cara menghafal lebih cepat', 'Berapa jumlah neuron', 'Mengapa kita lupa'], c: 0 },
        { p: 'Apa yang diusulkan uji Turing?', o: ['Menilai apakah mesin berpikir dari apakah percakapannya tampak manusiawi', 'Mengukur kecerdasan dengan angka', 'Memeriksa apakah mesin merasakan sakit', 'Menghitung kata dalam sebuah teks'], c: 0 },
        { p: 'Teori mana yang membuka kemungkinan mesin memiliki pikiran?', o: ['Fungsionalisme', 'Dualisme substansi', 'Mitos', 'Tidak ada'], c: 0 },
        { p: 'Apa kritik terhadap uji Turing?', o: ['Meniru percakapan tidak membuktikan pemahaman', 'Terlalu sulit dilakukan', 'Hanya berlaku untuk hewan', 'Tidak memakai pertanyaan'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Kebebasan dan determinisme',
      teoria: [
        'Determinisme berpendapat bahwa segala yang terjadi, termasuk keputusan kita, disebabkan oleh apa yang terjadi sebelumnya dan oleh hukum alam. Jika memang begitu, apakah kita bisa bertindak dengan cara lain?',
        'Kaum libertarian percaya bahwa kita benar-benar bebas dan determinisme itu keliru, setidaknya dalam keputusan kita. Kaum kompatibilis, seperti David Hume, berpendapat bahwa kebebasan dan determinisme tidak bertentangan: kamu bebas jika bertindak sesuai keinginanmu sendiri dan tidak ada yang memaksamu, meskipun keinginan itu punya sebab.',
        'Eksistensialisme, bersama Jean-Paul Sartre, menaruh kebebasan di pusat: “manusia dikutuk untuk bebas”, karena tidak memilih pun adalah memilih, dan kita bertanggung jawab atas apa yang kita jadikan dari diri kita. Pertanyaan ini penting dalam kehidupan nyata: darinya bergantung cara kita memahami tanggung jawab dan hukuman.',
      ],
      ejemplo: {
        enunciado: 'Ana memilih teh, bukan kopi, karena sedang ingin. Pilihannya punya sebab (selera, kebiasaan). Apakah ia bebas?',
        pasos: [
          { texto: 'Seorang kompatibilis akan menjawab ya: ia bertindak sesuai keinginannya sendiri dan tidak ada yang memaksanya.' },
          { texto: 'Seorang determinis yang ketat akan menjawab bahwa, dengan sebab-sebab itu, ia tidak bisa memilih yang lain; seorang libertarian, bahwa ia bisa.' },
        ],
      },
      preguntas: [
        { p: 'Apa pendapat determinisme?', o: ['Segala sesuatu, termasuk keputusan, punya sebab sebelumnya', 'Segalanya terjadi secara kebetulan', 'Kita sepenuhnya bebas', 'Masa depan tidak ada'], c: 0 },
        { p: 'Apa yang ditegaskan kaum kompatibilis?', o: ['Kebebasan dan determinisme bisa berdampingan', 'Tidak ada yang bebas', 'Segalanya kebetulan', 'Hukum alam tidak ada'], c: 0 },
        { p: 'Filsuf mana yang merupakan kompatibilis klasik?', o: ['David Hume', 'Plato', 'Thales', 'Konfusius'], c: 0 },
        { p: 'Apa keyakinan kaum libertarian tentang kebebasan?', o: ['Kita benar-benar bebas dan determinisme keliru', 'Kebebasan tidak ada', 'Hanya raja yang bebas', 'Tergantung uang'], c: 0 },
        { p: '“Manusia dikutuk untuk bebas” adalah gagasan…', o: ['Sartre', 'Aristoteles', 'Hume', 'Descartes'], c: 0 },
        { p: 'Bagi seorang kompatibilis, kapan kamu bebas?', o: ['Saat bertindak sesuai keinginanmu tanpa dipaksa', 'Tidak pernah', 'Hanya jika tindakanmu tidak punya sebab', 'Hanya saat tidur'], c: 0 },
        { p: 'Mengapa perdebatan tentang kebebasan itu penting?', o: ['Memengaruhi cara kita memahami tanggung jawab', 'Tidak ada akibatnya', 'Hanya penting dalam matematika', 'Hanya memengaruhi iklim'], c: 0 },
        { p: 'Menurut Sartre, tidak memilih adalah…', o: ['Juga sebuah pilihan', 'Cara untuk tidak bertanggung jawab', 'Mustahil', 'Hal yang paling bebas'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Bernalar dengan benar: logika',
      teoria: [
        'Sebuah argumen terdiri atas premis (alasan) dan kesimpulan. Dalam argumen deduktif, jika premisnya benar, kesimpulannya pasti benar: “Semua manusia fana; Sokrates manusia; jadi Sokrates fana.” Pola ini disebut silogisme dan dikaji oleh Aristoteles.',
        'Sebuah argumen valid jika bentuknya menjamin kesimpulan, meskipun premisnya salah: “semua ikan bisa terbang; Nemo seekor ikan; jadi Nemo bisa terbang” valid tetapi salah. Argumen disebut sehat (sound) jika selain valid, premisnya juga benar.',
        'Induksi menggeneralisasi dari kasus-kasus: “semua angsa yang pernah kulihat berwarna putih, jadi semua angsa putih.” Induksi berguna tetapi tidak memberi kepastian: di Australia ada angsa hitam. Begitulah banyak ilmu bernalar, selalu terbuka untuk dikoreksi.',
      ],
      ejemplo: {
        enunciado: '“Jika hujan, tanah basah. Tanah basah. Jadi tadi hujan.” Apakah ini valid?',
        pasos: [
          { texto: 'Tidak: tanah bisa basah karena sebab lain, misalnya alat penyiram.' },
          { texto: 'Ini sesat pikir mengafirmasi konsekuen. Yang valid adalah: “hujan, jadi tanah basah”.' },
        ],
      },
      preguntas: [
        { p: 'Apa itu premis dalam sebuah argumen?', o: ['Alasan yang mendukung kesimpulan', 'Kesimpulannya', 'Judulnya', 'Pertanyaannya'], c: 0 },
        { p: 'Dalam argumen deduktif yang valid dengan premis yang benar, kesimpulannya…', o: ['Pasti benar', 'Mungkin salah', 'Selalu meragukan', 'Tidak relevan'], c: 0 },
        { p: 'Siapa yang mengkaji silogisme?', o: ['Aristoteles', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '“Semua ikan bisa terbang; Nemo seekor ikan; jadi Nemo bisa terbang” adalah…', o: ['Valid tetapi tidak sehat', 'Sehat', 'Tidak valid', 'Induktif'], c: 0, x: 'Bentuknya benar (valid), tetapi salah satu premisnya salah, jadi argumennya tidak sehat.' },
        { p: 'Apa itu induksi?', o: ['Menggeneralisasi dari kasus yang diamati', 'Menyimpulkan dengan kepastian mutlak', 'Mengarang premis', 'Menyangkal kesimpulan'], c: 0 },
        { p: 'Apa pelajaran dari contoh angsa hitam?', o: ['Induksi tidak memberi kepastian', 'Semua angsa putih', 'Deduksi selalu gagal', 'Angsa tidak ada'], c: 0 },
        { p: '“Jika hujan, tanah basah; tanah basah; jadi tadi hujan” adalah…', o: ['Sesat pikir: mengafirmasi konsekuen', 'Argumen yang valid', 'Silogisme yang benar', 'Induksi yang sempurna'], c: 0 },
        { p: 'Sebuah argumen disebut sehat jika…', o: ['Valid dan premisnya benar', 'Panjang', 'Meyakinkan banyak orang', 'Memakai istilah teknis'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'Apa yang bisa kita ketahui?',
      teoria: [
        'Sejak Plato, pengetahuan didefinisikan sebagai keyakinan yang benar dan terjustifikasi: tidak cukup menebak dengan benar karena untung, kita perlu alasan yang baik. Epistemologi mengkaji apa yang dihitung sebagai alasan yang baik.',
        'Kaum rasionalis, seperti Descartes, mengandalkan akal: dengan meragukan segalanya ia sampai pada sesuatu yang tak bisa diragukan, “aku berpikir, maka aku ada”. Kaum empiris, seperti John Locke dan David Hume, berpendapat bahwa semua pengetahuan berasal dari pengalaman: pikiran bermula seperti kertas kosong.',
        'Immanuel Kant berusaha menyatukan kedua pandangan: pengetahuan bermula dari pengalaman, tetapi pikiran menatanya dengan bentuk-bentuknya sendiri, seperti ruang, waktu, dan kausalitas. Sementara itu, skeptisisme mengingatkan bahwa kita bisa keliru dan sebaiknya meninjau kembali keyakinan kita.',
      ],
      ejemplo: {
        enunciado: 'Kamu melihat jam yang mati, yang kebetulan menunjukkan waktu yang tepat. Apakah kamu tahu sekarang jam berapa?',
        pasos: [
          { texto: 'Keyakinanmu benar dan tampak terjustifikasi, karena kamu melihat jam.' },
          { texto: 'Tetapi kamu benar karena kebetulan: banyak filsuf akan berkata bahwa itu bukan pengetahuan. Kasus seperti ini menguji definisi klasik.' },
        ],
      },
      preguntas: [
        { p: 'Bagaimana pengetahuan didefinisikan secara klasik?', o: ['Keyakinan yang benar dan terjustifikasi', 'Pendapat apa saja', 'Apa yang dikatakan mayoritas', 'Apa yang dirasakan'], c: 0 },
        { p: '“Aku berpikir, maka aku ada” berasal dari…', o: ['Descartes', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: 'Apa pendapat kaum empiris?', o: ['Semua pengetahuan berasal dari pengalaman', 'Kita lahir dengan mengetahui segalanya', 'Akal tidak berguna', 'Tidak ada yang ada'], c: 0 },
        { p: 'Kaum rasionalis mengandalkan apa?', o: ['Akal', 'Hanya indra', 'Tradisi', 'Kebetulan'], c: 0 },
        { p: 'Filsuf mana yang berusaha menyatukan rasionalisme dan empirisme?', o: ['Kant', 'Sokrates', 'Thales', 'Sartre'], c: 0 },
        { p: 'Gambaran pikiran sebagai “kertas kosong” berasal dari…', o: ['Empirisme', 'Rasionalisme', 'Eksistensialisme', 'Utilitarianisme'], c: 0 },
        { p: 'Apa sumbangan skeptisisme?', o: ['Mengingatkan bahwa kita bisa keliru', 'Kepastian mutlak', 'Menolak semua pertanyaan', 'Memercayai semua yang didengar'], c: 0 },
        { p: 'Menebak waktu dengan benar dari jam yang mati menunjukkan bahwa…', o: ['Keyakinan yang benar belum tentu pengetahuan', 'Jam tidak berguna', 'Segalanya adalah pengetahuan', 'Waktu tidak ada'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Filsafat ilmu',
      teoria: [
        'Filsafat ilmu bertanya apa yang membuat sebuah teori menjadi ilmiah. Francis Bacon menganjurkan untuk mengamati dan bereksperimen alih-alih bergantung pada otoritas: inilah asal-usul metode eksperimen.',
        'Karl Popper mengusulkan kriteria falsifiabilitas: sebuah teori ilmiah jika teori itu bisa dibuktikan salah oleh suatu pengamatan. “Semua logam memuai jika dipanaskan” bisa difalsifikasi; “sesuatu yang misterius menuntun nasib kita” tidak. Bagi Popper, ilmu maju dengan menguji teori-teorinya dan berusaha membantahnya.',
        'Thomas Kuhn menggambarkan bahwa ilmu bekerja di dalam sebuah paradigma, kerangka bersama, sampai anomali menumpuk dan terjadilah revolusi ilmiah, seperti peralihan dari model Ptolemaios, dengan Bumi sebagai pusat, ke model Kopernikus.',
      ],
      ejemplo: {
        enunciado: '“Gelang ini meningkatkan energimu dengan cara yang tidak bisa diukur alat apa pun.” Apakah ini pernyataan ilmiah?',
        pasos: [
          { texto: 'Tidak ada pengamatan mana pun yang bisa membuktikan bahwa pernyataan itu salah.' },
          { texto: 'Menurut Popper, pernyataan itu tidak bisa difalsifikasi sehingga tidak ilmiah, meskipun dibungkus dengan istilah teknis.' },
        ],
      },
      preguntas: [
        { p: 'Apa itu falsifiabilitas menurut Popper?', o: ['Sebuah teori bisa dibuktikan salah oleh suatu pengamatan', 'Sebuah teori itu salah', 'Tidak ada yang memahaminya', 'Teorinya sangat tua'], c: 0 },
        { p: 'Pernyataan mana yang bisa difalsifikasi?', o: ['Semua logam memuai jika dipanaskan', 'Kekuatan tak terlihat dan tak terdeteksi menuntun kita', 'Nasib sudah tertulis', 'Segala sesuatu terjadi karena suatu alasan'], c: 0 },
        { p: 'Apa itu paradigma bagi Kuhn?', o: ['Kerangka bersama tempat ilmu bekerja', 'Eksperimen yang gagal', 'Hukum fisika', 'Buku pelajaran'], c: 0 },
        { p: 'Contoh klasik revolusi ilmiah adalah…', o: ['Dari Ptolemaios ke Kopernikus', 'Dari roda ke kereta', 'Dari kertas ke layar', 'Dari bahasa Latin ke bahasa Spanyol'], c: 0 },
        { p: 'Apa yang dianjurkan Francis Bacon?', o: ['Mengamati dan bereksperimen alih-alih bergantung pada otoritas', 'Hanya memercayai orang-orang kuno', 'Tidak bereksperimen', 'Bahwa ilmu itu mustahil'], c: 0 },
        { p: 'Bagi Popper, ilmu maju dengan…', o: ['Berusaha membantah teori-teorinya', 'Selalu membenarkan hal yang sama', 'Mengabaikan data', 'Pemungutan suara'], c: 0 },
        { p: 'Menurut Kuhn, apa yang memicu revolusi ilmiah?', o: ['Menumpuknya anomali', 'Pergantian pemerintahan', 'Tren', 'Kebetulan semata'], c: 0 },
        { p: 'Pernyataan yang tidak bisa dibantah oleh pengamatan apa pun, menurut Popper, adalah…', o: ['Tidak ilmiah', 'Paling ilmiah', 'Selalu benar', 'Sebuah hukum'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Teori-teori etika',
      teoria: [
        'Utilitarianisme, dari Jeremy Bentham dan John Stuart Mill, menilai tindakan dari akibatnya: yang benar adalah yang menghasilkan kesejahteraan terbesar bagi sebanyak mungkin orang.',
        'Etika deontologis Immanuel Kant menilai tindakan berdasarkan kewajiban, bukan hasilnya. Imperatif kategorisnya meminta kita bertindak hanya menurut aturan yang bisa kita kehendaki untuk diikuti semua orang, dan memperlakukan manusia selalu sebagai tujuan, tidak pernah semata-mata sebagai sarana.',
        'Etika keutamaan dari Aristoteles bertanya ingin menjadi orang seperti apa kita: keutamaan seperti keberanian atau kemurahan hati adalah jalan tengah di antara dua ekstrem, diperoleh lewat latihan, dan mengarah pada hidup yang utuh (eudaimonia).',
      ],
      ejemplo: {
        enunciado: 'Apakah boleh berbohong kepada teman agar tidak melukai perasaannya? Apa kata setiap teori?',
        pasos: [
          { texto: 'Seorang utilitarian akan menimbang akibatnya: jika kebohongan itu mencegah kerugian yang lebih besar, ia bisa dibenarkan.' },
          { texto: 'Kant akan berkata tidak: kamu tidak bisa menghendaki semua orang berbohong. Aristoteles akan mencari jalan tengah antara kekejaman dan tipu daya: mengatakan kebenaran dengan bijak.' },
        ],
      },
      preguntas: [
        { p: 'Bagaimana utilitarianisme menilai tindakan?', o: ['Dari akibatnya', 'Hanya dari niatnya', 'Dari tradisi', 'Dari hukum'], c: 0 },
        { p: 'Siapa tokoh utilitarianisme?', o: ['Bentham dan Mill', 'Plato dan Sokrates', 'Kant dan Descartes', 'Popper dan Kuhn'], c: 0 },
        { p: 'Etika Kant berlandaskan pada…', o: ['Kewajiban', 'Kesenangan', 'Hasil', 'Mayoritas'], c: 0 },
        { p: 'Memperlakukan manusia sebagai tujuan dan tidak pernah semata-mata sebagai sarana adalah gagasan…', o: ['Kant', 'Bentham', 'Aristoteles', 'Hume'], c: 0 },
        { p: 'Bagi Aristoteles, keutamaan adalah…', o: ['Jalan tengah di antara dua ekstrem', 'Selalu menuruti hukum', 'Mengejar kesenangan sebesar-besarnya', 'Patuh tanpa berpikir'], c: 0 },
        { p: 'Menurut Aristoteles, bagaimana keutamaan diperoleh?', o: ['Lewat latihan', 'Sejak lahir', 'Dengan membaca buku', 'Lewat undian'], c: 0 },
        { p: 'Keberanian adalah jalan tengah antara…', o: ['Kepengecutan dan kenekatan', 'Kegembiraan dan kesedihan', 'Kekayaan dan kemiskinan', 'Siang dan malam'], c: 0 },
        { p: '“Kesejahteraan terbesar bagi sebanyak mungkin orang” merangkum…', o: ['Utilitarianisme', 'Deontologi', 'Etika keutamaan', 'Skeptisisme'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Keadilan dan masyarakat',
      teoria: [
        'Teori kontrak sosial menjelaskan negara sebagai kesepakatan antarmanusia. Thomas Hobbes berpendapat bahwa tanpa negara hidup akan “sunyi, miskin, buruk, kejam, dan singkat”, dan bahwa kita menerima kekuasaan yang kuat demi keamanan. John Locke membela hak-hak alami atas hidup, kebebasan, dan milik, yang harus dilindungi pemerintah.',
        'Jean-Jacques Rousseau berbicara tentang “kehendak umum”: hukum yang sah adalah hukum yang diberikan rakyat kepada dirinya sendiri. Gagasan-gagasan ini mengilhami revolusi-revolusi dan demokrasi modern.',
        'Pada abad ke-20, John Rawls mengusulkan tabir ketidaktahuan: memilih aturan sebuah masyarakat tanpa tahu tempat mana yang akan kamu tempati di dalamnya (kaya atau miskin, sehat atau sakit). Dengan begitu, katanya, kita akan memilih aturan yang adil bagi semua. Sebaliknya, Robert Nozick berpendapat bahwa yang adil adalah menghormati milik yang diperoleh secara sah.',
      ],
      ejemplo: {
        enunciado: 'Kamu harus merancang sistem kesehatan sebuah negara tanpa tahu apakah kamu akan kaya atau miskin. Apa yang akan kamu lakukan?',
        pasos: [
          { texto: 'Ini adalah eksperimen pikiran tabir ketidaktahuan dari Rawls.' },
          { texto: 'Karena kamu bisa saja miskin atau sakit, kemungkinan besar kamu akan menjamin layanan minimum bagi semua orang.' },
        ],
      },
      preguntas: [
        { p: 'Apa yang dijelaskan teori kontrak sosial?', o: ['Negara sebagai kesepakatan antarmanusia', 'Asal-usul alam semesta', 'Cara menulis kontrak kerja', 'Evolusi spesies'], c: 0 },
        { p: 'Menurut Hobbes, tanpa negara hidup akan…', o: ['Sunyi, miskin, buruk, kejam, dan singkat', 'Bahagia dan damai', 'Sama seperti sekarang', 'Lebih adil'], c: 0 },
        { p: 'Hak alami apa yang dibela Locke?', o: ['Hidup, kebebasan, dan milik', 'Makanan, pakaian, dan rumah', 'Hanya memilih dan dipilih', 'Tidak ada'], c: 0 },
        { p: 'Siapa yang dikaitkan dengan “kehendak umum”?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'Apa itu tabir ketidaktahuan Rawls?', o: ['Memilih aturan tanpa tahu tempat yang akan kamu tempati', 'Tidak bisa membaca', 'Menyembunyikan hukum', 'Memilih secara rahasia'], c: 0 },
        { p: 'Apa yang dibela Nozick sebagai tanggapan atas Rawls?', o: ['Yang adil adalah menghormati milik yang diperoleh secara sah', 'Semuanya harus dibagi rata', 'Tidak perlu negara maupun hukum', 'Tabir itu wajib'], c: 0 },
        { p: 'Apa yang diilhami teori-teori kontrak sosial?', o: ['Revolusi dan demokrasi modern', 'Monarki absolut abad pertengahan', 'Pertanian', 'Filsafat Yunani'], c: 0 },
        { p: 'Bagi Hobbes, kita menerima kekuasaan yang kuat demi…', o: ['Keamanan', 'Kekayaan', 'Hiburan', 'Perjalanan'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioetika dan etika terapan',
      teoria: [
        'Bioetika menerapkan etika pada kedokteran, biologi, dan teknologi. Empat prinsip klasiknya adalah: otonomi (menghormati keputusan setiap orang atas tubuhnya), berbuat baik (beneficence), tidak merugikan (non-maleficence), dan keadilan (membagi sumber daya secara adil).',
        'Dari otonomi lahirlah persetujuan setelah penjelasan (informed consent): sebelum menjalani pengobatan atau ikut serta dalam penelitian, seseorang harus memahami risikonya dan menyetujuinya dengan bebas. Banyak dilema muncul ketika prinsip-prinsip itu berbenturan, misalnya ketika apa yang diinginkan seseorang bisa merugikannya.',
        'Etika terapan juga mengkaji teknologi baru: penyuntingan gen, privasi data, atau kecerdasan buatan memunculkan pertanyaan seperti siapa yang bertanggung jawab atas keputusan sebuah mesin atau bagaimana mencegahnya melakukan diskriminasi. Tidak ada jawaban otomatis: yang penting adalah berargumen dengan baik.',
      ],
      ejemplo: {
        enunciado: 'Sebuah rumah sakit ingin memakai algoritma untuk menentukan siapa yang dilayani lebih dulu. Pertanyaan etis apa yang muncul?',
        pasos: [
          { texto: 'Keadilan: apakah algoritma itu memperlakukan semua orang sama, atau mendiskriminasi kelompok tertentu karena cara ia dilatih?' },
          { texto: 'Tanggung jawab dan transparansi: siapa yang bertanggung jawab jika ia keliru, dan bisakah pasien mengetahui mengapa keputusan itu diambil?' },
        ],
      },
      preguntas: [
        { p: 'Apa yang dikaji bioetika?', o: ['Etika yang diterapkan pada kedokteran, biologi, dan teknologi', 'Biologi tumbuhan', 'Sejarah kedokteran', 'Kimia obat-obatan'], c: 0 },
        { p: 'Apa yang dituntut prinsip otonomi?', o: ['Menghormati keputusan setiap orang atas dirinya', 'Dokter selalu yang memutuskan', 'Tidak ada yang memutuskan apa pun', 'Menuruti kata mayoritas'], c: 0 },
        { p: 'Apa arti “tidak merugikan”?', o: ['Tidak menimbulkan kerugian', 'Berbuat baik dengan cara apa pun', 'Membagi sumber daya', 'Meneliti lebih banyak'], c: 0 },
        { p: 'Apa itu persetujuan setelah penjelasan?', o: ['Menerima pengobatan dengan bebas setelah memahami risikonya', 'Menandatangani tanpa membaca', 'Keluarga yang memutuskan untukmu', 'Asuransi kesehatan'], c: 0 },
        { p: 'Prinsip mana yang menuntut pembagian sumber daya secara adil?', o: ['Keadilan', 'Otonomi', 'Berbuat baik', 'Tidak merugikan'], c: 0 },
        { p: 'Kapan dilema bioetika muncul?', o: ['Ketika prinsip-prinsip saling berbenturan', 'Tidak pernah', 'Hanya di film', 'Hanya pada hewan'], c: 0 },
        { p: 'Pertanyaan etis apa yang dimunculkan kecerdasan buatan?', o: ['Siapa yang bertanggung jawab atas keputusan sebuah mesin', 'Apa warnanya', 'Berapa beratnya', 'Bahasa apa yang ia pakai'], c: 0 },
        { p: 'Berapa prinsip klasik bioetika?', o: ['Empat', 'Dua', 'Sepuluh', 'Satu'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Apa itu filsafat dan bagaimana ia lahir, serta dua pertanyaan besarnya: apa itu pikiran dan apakah kita bebas.',
      errores: [
        'Mengira filsafat hanya memberi pendapat: filsafat mencari alasan dan mengujinya.',
        'Mencampuradukkan determinisme dengan fatalisme: determinisme tidak berkata bahwa semuanya percuma, melainkan bahwa segalanya punya sebab.',
        'Mengira uji Turing membuktikan bahwa mesin bisa merasakan: uji itu hanya melihat cara ia bercakap.',
      ],
      consejo: 'Ambil satu keyakinanmu dan tanyakan “mengapa?” tiga kali berturut-turut, seperti yang dilakukan Sokrates.',
    },
    conocer: {
      intro: 'Cara bernalar dengan benar, apa artinya mengetahui sesuatu, dan apa yang membedakan ilmu dari hal yang hanya tampak ilmiah.',
      errores: [
        'Mencampuradukkan argumen yang valid dengan argumen yang benar: validitas menyangkut bentuk.',
        'Mengira induksi memberi kepastian: induksi menggeneralisasi dan bisa keliru.',
        'Mengira sebuah teori makin ilmiah jika makin tidak bisa dibantah: justru sebaliknya.',
      ],
      consejo: 'Saat menghadapi sebuah pernyataan, tanyakan: pengamatan apa yang bisa membuktikan bahwa pernyataan ini salah?',
    },
    etica: {
      intro: 'Teori-teori etika besar, apa yang membuat sebuah masyarakat adil, dan bagaimana semua itu diterapkan pada kedokteran dan teknologi.',
      errores: [
        'Mengira ada satu teori yang menyelesaikan semua dilema: setiap teori menerangi sisi yang berbeda.',
        'Menyempitkan utilitarianisme menjadi “tujuan menghalalkan cara”: utilitarianisme menghitung kesejahteraan semua pihak yang terdampak.',
        'Memandang etika sebagai daftar larangan: etika adalah belajar berargumen tentang apa yang lebih baik dilakukan.',
      ],
      consejo: 'Ambil satu dilema dari berita dan analisislah dengan ketiga teori: akibat, kewajiban, dan keutamaan.',
    },
  },
}
