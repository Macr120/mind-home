import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'Isi perut planet',
    atmosfera: 'Cuaca dan iklim',
    mapas: 'Samudra, relief, dan peta',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Lapisan Bumi dan batuan',
      teoria: [
        'Bumi berlapis-lapis seperti bawang. Kerak adalah lapisan paling tipis (sekitar 5 km di bawah samudra hingga sekitar 70 km di bawah pegunungan); di bawahnya ada mantel, batuan panas yang mengalir sangat lambat; dan di pusatnya ada inti besi dan nikel: inti luar cair dan inti dalam padat, dengan suhu lebih dari 5000 °C.',
        'Batuan digolongkan menurut cara terbentuknya. Batuan beku terbentuk dari magma yang mendingin (granit, basal); batuan sedimen dari lapisan endapan yang memadat (batu pasir, batu gamping), dan batuan inilah yang menyimpan fosil; batuan metamorf berasal dari batuan lain yang berubah karena panas dan tekanan (marmer, batu sabak).',
        'Siklus batuan menghubungkan ketiganya: erosi mengubah batuan apa pun menjadi sedimen, panas melelehkannya menjadi magma, dan tekanan mengubah bentuknya. Batuan tersusun dari mineral, yaitu padatan alami dengan komposisi dan struktur kristal tertentu, seperti kuarsa atau feldspar.',
      ],
      ejemplo: {
        enunciado: 'Kamu menemukan batu berlapis-lapis dengan fosil kerang di dalamnya. Batu jenis apa itu?',
        pasos: [
          { texto: 'Lapisan-lapisannya menunjukkan bahwa batu itu terbentuk dari endapan sedimen yang menumpuk.' },
          { texto: 'Itu batuan sedimen: satu-satunya jenis yang biasanya mengawetkan fosil, karena panas pada jenis lain menghancurkannya.' },
        ],
      },
      preguntas: [
        { p: 'Lapisan Bumi mana yang paling tipis?', o: ['Kerak', 'Mantel', 'Inti luar', 'Inti dalam'], c: 0 },
        { p: 'Inti Bumi terutama tersusun dari apa?', o: ['Besi dan nikel', 'Granit', 'Air', 'Pasir dan lempung'], c: 0 },
        { p: 'Seperti apa inti luar Bumi?', o: ['Cair', 'Padat', 'Berupa gas', 'Berongga'], c: 0 },
        { p: 'Batuan yang terbentuk saat magma mendingin disebut…', o: ['Batuan beku', 'Batuan sedimen', 'Batuan metamorf', 'Fosil'], c: 0 },
        { p: 'Jenis batuan apa yang biasanya mengandung fosil?', o: ['Sedimen', 'Beku', 'Metamorf', 'Vulkanik'], c: 0 },
        { p: 'Marmer adalah batuan…', o: ['Metamorf', 'Beku', 'Sedimen', 'Bulan'], c: 0, x: 'Marmer terbentuk ketika batu gamping berubah karena panas dan tekanan.' },
        { p: 'Apa itu mineral?', o: ['Padatan alami dengan komposisi dan struktur kristal tertentu', 'Batu apa saja yang indah', 'Sebuah fosil', 'Salah satu jenis tanah'], c: 0 },
        { p: 'Apa peran erosi dalam siklus batuan?', o: ['Mengubah batuan menjadi sedimen', 'Melelehkan batuan', 'Membentuk mineral baru di inti', 'Menghentikan siklus'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Lempeng, gempa, dan gunung api',
      teoria: [
        'Kerak Bumi terpecah menjadi lempeng-lempeng tektonik besar yang bergerak beberapa sentimeter per tahun, kira-kira secepat kuku tumbuh, terdorong oleh panas dari mantel. Alfred Wegener pada tahun 1912 mengusulkan bahwa benua-benua bergeser; sekitar 250 juta tahun lalu benua-benua itu menyatu dalam Pangaea.',
        'Di tempat lempeng saling menjauh, terbentuk kerak baru (punggung tengah samudra); di tempat lempeng bertabrakan, satu lempeng menunjam ke bawah yang lain (subduksi) atau terangkat menjadi pegunungan seperti Himalaya; di tempat lempeng bergeser ke samping terbentuk sesar seperti Sesar San Andreas. Hampir semua gempa dan gunung api berada di batas-batas itu, misalnya Cincin Api Pasifik.',
        'Gempa melepaskan energi dalam bentuk gelombang: gelombang P lebih cepat dan tiba lebih dulu, lalu gelombang S. Makin lama jeda antara S dan P, makin jauh pusat gempanya (sekitar 8 km untuk tiap detik selisih). Pada skala magnitudo, setiap naik satu angka melepaskan energi sekitar 32 kali lebih besar. Saat gempa: merunduk, berlindung, dan berpegangan, jauh dari jendela.',
      ],
      formula: 'jarak ≈ 8 km · (detik antara P dan S)',
      ejemplo: {
        enunciado: 'Gelombang S tiba 12 detik setelah gelombang P. Seberapa jauh pusat gempanya?',
        pasos: [{ texto: 'Tiap detik selisih kira-kira 8 km: $12 · 8 = 96$ km.' }, { texto: 'Pusat gempa berjarak sekitar 96 km.' }],
      },
      preguntas: [
        { p: 'Apa yang menggerakkan lempeng tektonik?', o: ['Panas dari mantel', 'Angin', 'Pasang surut', 'Bulan'], c: 0 },
        { p: 'Siapa yang mengusulkan teori pergeseran benua?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], c: 0 },
        { p: 'Apa nama superbenua sekitar 250 juta tahun lalu?', o: ['Pangaea', 'Atlantis', 'Gondwana Selatan', 'Eurasia'], c: 0 },
        { p: 'Apa yang terjadi di zona subduksi?', o: ['Satu lempeng menunjam ke bawah lempeng lain', 'Lempeng saling menjauh', 'Terbentuk gurun', 'Tidak ada gempa'], c: 0 },
        { p: 'Bagaimana Himalaya terbentuk?', o: ['Karena tabrakan dua lempeng', 'Karena erosi sungai', 'Karena meteorit', 'Karena gunung api'], c: 0 },
        { p: 'Gelombang seismik mana yang tiba lebih dulu?', o: ['Gelombang P', 'Gelombang S', 'Gelombang permukaan', 'Semuanya bersamaan'], c: 0 },
        { p: 'Di mana gempa dan gunung api terpusat?', o: ['Di batas-batas lempeng', 'Di tengah benua', 'Di kutub', 'Secara acak'], c: 0 },
        { p: 'Apa yang harus dilakukan saat gempa ketika berada di dalam rumah?', o: ['Merunduk, berlindung, dan berpegangan, jauh dari jendela', 'Naik lift', 'Berlari ke arah jendela', 'Berlari menuruni tangga'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fosil dan waktu geologi',
      teoria: [
        'Umur Bumi sekitar 4540 juta tahun. Agar rentang waktu sepanjang itu mudah dipahami, waktu dibagi menjadi eon, era, dan periode. Kehidupan muncul lebih dari 3500 juta tahun lalu, tetapi hewan besar yang beragam baru muncul sekitar 540 juta tahun lalu (dikenal sebagai «ledakan Kambrium»).',
        'Fosil adalah sisa atau jejak makhluk hidup yang terawetkan dalam batuan, hampir selalu batuan sedimen. Menurut hukum superposisi, pada lapisan yang tidak terganggu, lapisan bawah lebih tua. Dinosaurus berjaya hingga 66 juta tahun lalu, ketika sebuah asteroid memicu kepunahan massal.',
        'Untuk menentukan umur digunakan unsur radioaktif yang meluruh dengan laju tetap: waktu paruh adalah waktu yang dibutuhkan agar separuhnya meluruh. Karbon-14, dengan waktu paruh 5730 tahun, dipakai untuk sisa berumur hingga sekitar 50 000 tahun; untuk batuan yang sangat tua dipakai unsur lain, seperti uranium.',
      ],
      formula: 'umur = jumlah waktu paruh · 5730 tahun (karbon-14)',
      ejemplo: {
        enunciado: 'Sepotong kayu tinggal memiliki 25 % karbon-14 aslinya. Berapa umurnya?',
        pasos: [{ texto: '$100 → 50 → 25$: sudah melewati 2 waktu paruh.' }, { texto: '$2 · 5730 = 11 460$ tahun.' }],
      },
      preguntas: [
        { p: 'Kira-kira berapa umur Bumi?', o: ['Sekitar 4540 juta tahun', 'Sekitar 6000 tahun', 'Sekitar 10 juta tahun', 'Sekitar 100 000 juta tahun'], c: 0 },
        { p: 'Apa itu fosil?', o: ['Sisa atau jejak makhluk hidup yang terawetkan dalam batuan', 'Mineral yang berkilau', 'Salah satu jenis gunung api', 'Batuan beku'], c: 0 },
        { p: 'Menurut hukum superposisi, pada lapisan yang tidak terganggu…', o: ['Lapisan bawah lebih tua', 'Lapisan atas lebih tua', 'Semua lapisan sama tuanya', 'Tidak ada yang bisa diketahui'], c: 0 },
        { p: 'Kapan dinosaurus non-unggas punah?', o: ['Sekitar 66 juta tahun lalu', '10 000 tahun lalu', '1000 juta tahun lalu', '2000 tahun lalu'], c: 0 },
        { p: 'Apa itu waktu paruh unsur radioaktif?', o: ['Waktu yang dibutuhkan agar separuhnya meluruh', 'Waktu yang dibutuhkan agar semuanya meluruh', 'Umur unsur tersebut', 'Beratnya'], c: 0 },
        { p: 'Karbon-14 berguna untuk menentukan umur sisa yang mana?', o: ['Sisa berumur hingga sekitar 50 000 tahun', 'Batuan berumur jutaan tahun', 'Meteorit', 'Batuan vulkanik apa pun'], c: 0 },
        { p: 'Apa itu ledakan Kambrium?', o: ['Munculnya beragam hewan secara cepat sekitar 540 juta tahun lalu', 'Letusan gunung api raksasa', 'Tumbukan asteroid', 'Asal-usul Bulan'], c: 0 },
        { p: 'Setelah 3 waktu paruh, berapa bagian yang tersisa?', o: ['Seperdelapan', 'Sepertiga', 'Separuh', 'Seperenam'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'Atmosfer',
      teoria: [
        'Atmosfer adalah lapisan gas yang menyelimuti Bumi: 78 % nitrogen, 21 % oksigen, serta sedikit argon, karbon dioksida, dan uap air. Atmosfer memberi kita udara untuk bernapas, menahan panas, dan melindungi kita dari radiasi Matahari.',
        'Atmosfer terbagi menjadi beberapa lapisan. Di troposfer, lapisan terbawah (sekitar 12 km), terjadi cuaca, dan suhu turun sekitar 6,5 °C setiap naik 1 km: itulah sebabnya pegunungan terasa dingin. Di atasnya ada stratosfer, tempat lapisan ozon yang menyaring sinar ultraviolet; lalu mesosfer dan termosfer.',
        'Udara punya berat: tekanan atmosfer di permukaan laut sekitar 1013 hektopascal dan makin rendah seiring ketinggian. Angin adalah udara yang bergerak dari daerah bertekanan tinggi ke daerah bertekanan rendah, didorong oleh perbedaan suhu.',
      ],
      formula: 'T(ketinggian) ≈ T(permukaan) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Di permukaan laut suhunya 20 °C. Berapa suhu di puncak setinggi 3 km?',
        pasos: [{ texto: 'Suhu turun $6,5 · 3 = 19,5$ °C.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Gas apa yang paling banyak di udara?', o: ['Nitrogen', 'Oksigen', 'Karbon dioksida', 'Hidrogen'], c: 0 },
        { p: 'Berapa persen udara yang berupa oksigen?', o: ['Sekitar 21 %', 'Sekitar 78 %', 'Sekitar 50 %', 'Kurang dari 1 %'], c: 0 },
        { p: 'Di lapisan mana cuaca terjadi?', o: ['Troposfer', 'Stratosfer', 'Mesosfer', 'Termosfer'], c: 0 },
        { p: 'Di mana letak lapisan ozon?', o: ['Di stratosfer', 'Di troposfer', 'Di inti Bumi', 'Di samudra'], c: 0 },
        { p: 'Apa yang disaring oleh lapisan ozon?', o: ['Sinar ultraviolet', 'Hujan', 'Angin', 'Suara'], c: 0 },
        { p: 'Berapa penurunan suhu per km di troposfer?', o: ['Sekitar 6,5 °C', 'Sekitar 50 °C', 'Tidak turun sama sekali', 'Justru naik 10 °C'], c: 0 },
        { p: 'Ke mana angin bergerak?', o: ['Dari tekanan tinggi ke tekanan rendah', 'Dari tekanan rendah ke tekanan tinggi', 'Selalu ke utara', 'Hanya ke atas'], c: 0 },
        { p: 'Apa yang terjadi pada tekanan udara saat mendaki gunung?', o: ['Menurun', 'Meningkat', 'Tidak berubah', 'Menjadi dua kali lipat'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'Cuaca: awan dan hujan',
      teoria: [
        'Cuaca adalah keadaan atmosfer pada waktu dan tempat tertentu: suhu, kelembapan, angin, awan, dan presipitasi. Iklim, sebaliknya, adalah rata-rata cuaca itu selama sedikitnya 30 tahun.',
        'Siklus air menggerakkan semuanya: Matahari menguapkan air dari laut dan sungai; saat naik, uap air mendingin dan mengembun menjadi butiran kecil yang membentuk awan; ketika butirannya membesar, air jatuh sebagai hujan, salju, atau hujan es (presipitasi), lalu kembali ke sungai, tanah, dan laut.',
        'Awan diberi nama menurut bentuknya: kumulus seperti kapas dan menandakan cuaca cerah; stratus berupa lapisan kelabu yang menutupi langit; sirus tipis dan tinggi, terbuat dari es; dan kumulonimbus berupa menara raksasa pembawa badai. Front adalah pertemuan dua massa udara yang berbeda dan biasanya membawa perubahan cuaca.',
      ],
      ejemplo: {
        enunciado: 'Sore hari kamu melihat awan raksasa berbentuk menara yang bagian bawahnya gelap. Apa yang perlu kamu perkirakan?',
        pasos: [{ texto: 'Itu awan kumulonimbus, awan pembawa badai.' }, { texto: 'Sebentar lagi bisa turun hujan lebat, petir, bahkan hujan es: sebaiknya segera berteduh.' }],
      },
      preguntas: [
        { p: 'Apa beda cuaca dan iklim?', o: ['Iklim adalah rata-rata cuaca selama bertahun-tahun', 'Keduanya sama saja', 'Cuaca berlangsung 30 tahun', 'Iklim hanya mengukur hujan'], c: 0 },
        { p: 'Bagaimana awan terbentuk?', o: ['Uap air mendingin dan mengembun', 'Angin membawa debu', 'Asap naik ke langit', 'Air laut melompat'], c: 0 },
        { p: 'Apa yang menggerakkan siklus air?', o: ['Matahari', 'Bulan', 'Gunung api', 'Inti Bumi'], c: 0 },
        { p: 'Awan apa yang membawa badai?', o: ['Kumulonimbus', 'Sirus', 'Kumulus cuaca cerah', 'Tidak ada'], c: 0 },
        { p: 'Awan tipis dan tinggi yang terbuat dari es disebut…', o: ['Sirus', 'Stratus', 'Kumulonimbus', 'Kabut'], c: 0 },
        { p: 'Apa itu front?', o: ['Pertemuan dua massa udara yang berbeda', 'Sebuah gunung', 'Salah satu jenis awan', 'Bagian depan badai pasir'], c: 0 },
        { p: 'Apa itu presipitasi?', o: ['Air yang jatuh: hujan, salju, atau hujan es', 'Uap yang naik', 'Kabut', 'Angin kencang'], c: 0 },
        { p: 'Minimal berapa tahun dipakai untuk menentukan iklim?', o: ['Sekitar 30', 'Satu', 'Lima', 'Seribu'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Iklim dan perubahan iklim',
      teoria: [
        'Iklim terutama bergantung pada lintang: di dekat khatulistiwa sinar Matahari datang lebih tegak dan udara panas sepanjang tahun; ke arah kutub sinarnya datang miring dan udara dingin. Ketinggian, jarak ke laut, dan arus laut juga berpengaruh. Dari situlah muncul iklim tropis, gurun, sedang, dan kutub.',
        'Efek rumah kaca itu alami dan dibutuhkan: gas seperti karbon dioksida dan metana menahan sebagian panas yang dipancarkan Bumi. Tanpanya, suhu rata-rata Bumi sekitar −18 °C, bukan sekitar 15 °C.',
        'Dengan membakar batu bara, minyak bumi, dan gas, serta menebang hutan, kita sangat menambah karbon dioksida di udara, dan planet ini sudah menghangat lebih dari 1 °C sejak masa praindustri. Akibatnya: gletser mencair, permukaan laut naik, dan cuaca ekstrem makin sering. Cara melawannya adalah mengurangi emisi, memakai energi bersih, dan menghemat energi.',
      ],
      ejemplo: {
        enunciado: 'Dua kota berada di lintang yang sama, satu di pesisir dan satu di pedalaman. Mana yang musim dinginnya lebih hangat?',
        pasos: [{ texto: 'Laut memanas dan mendingin dengan lambat, sehingga suhu di pesisir lebih stabil.' }, { texto: 'Kota pesisir akan punya musim dingin yang lebih hangat dan musim panas yang lebih sejuk.' }],
      },
      preguntas: [
        { p: 'Faktor apa yang paling memengaruhi iklim suatu tempat?', o: ['Lintang', 'Jumlah penduduk', 'Jam dalam sehari', 'Bahasa'], c: 0 },
        { p: 'Mengapa di kutub lebih dingin?', o: ['Sinar Matahari datang sangat miring', 'Kutub lebih jauh dari Matahari', 'Tidak ada udara', 'Ada lebih banyak gunung api'], c: 0 },
        { p: 'Apakah efek rumah kaca itu sendiri buruk?', o: ['Tidak: tanpanya Bumi akan jauh lebih dingin', 'Ya, selalu', 'Efek itu tidak ada', 'Hanya ada di rumah kaca'], c: 0 },
        { p: 'Gas apa yang terutama bertambah saat membakar bahan bakar fosil?', o: ['Karbon dioksida', 'Oksigen', 'Nitrogen', 'Helium'], c: 0 },
        { p: 'Seberapa besar planet ini menghangat sejak masa praindustri?', o: ['Lebih dari 1 °C', 'Tidak sama sekali', 'Sekitar 20 °C', 'Malah mendingin'], c: 0 },
        { p: 'Mana salah satu akibat pemanasan global?', o: ['Naiknya permukaan laut', 'Es di kutub bertambah', 'Hari menjadi lebih panjang', 'Hujan berkurang merata di seluruh dunia'], c: 0 },
        { p: 'Bagaimana laut memengaruhi iklim pesisir?', o: ['Membuat suhu lebih stabil', 'Membuat suhu lebih ekstrem', 'Tidak berpengaruh', 'Hanya membawa kabut'], c: 0 },
        { p: 'Apa yang membantu menahan laju perubahan iklim?', o: ['Mengurangi emisi dan memakai energi bersih', 'Menebang lebih banyak hutan', 'Membakar lebih banyak batu bara', 'Tidak ada yang bisa dilakukan'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Samudra',
      teoria: [
        'Samudra menutupi sekitar 71 % permukaan Bumi dan menyimpan 97 % air di planet ini, yang semuanya asin. Samudra terbesar dan terdalam adalah Pasifik: di Palung Mariana kedalamannya lebih dari 10 900 m.',
        'Arus laut adalah «sungai» di dalam laut yang menyebarkan panas ke seluruh planet. Arus Teluk membawa air hangat dari Karibia ke Eropa dan membuat iklimnya lebih hangat. Arus laut dalam, yang digerakkan oleh perbedaan suhu dan salinitas, membentuk «sabuk konveyor» global.',
        'Pasang surut adalah naik turunnya permukaan laut, terutama akibat gaya tarik Bulan dan sebagian kecil Matahari: biasanya terjadi dua kali pasang dan dua kali surut setiap hari. Samudra menyerap banyak karbon dioksida dan panas, sehingga sangat penting bagi iklim.',
      ],
      ejemplo: {
        enunciado: 'Mengapa musim dingin di London lebih hangat daripada di kota-kota Kanada pada lintang yang sama?',
        pasos: [{ texto: 'Arus Teluk membawa air hangat dari Karibia sampai ke pantai Eropa.' }, { texto: 'Panas dari laut itu menghangatkan udara dan membuat musim dingin Eropa lebih ringan.' }],
      },
      preguntas: [
        { p: 'Berapa bagian permukaan Bumi yang ditutupi samudra?', o: ['Sekitar 71 %', 'Sekitar 30 %', 'Tepat separuh', '95 %'], c: 0 },
        { p: 'Samudra apa yang terbesar?', o: ['Pasifik', 'Atlantik', 'Hindia', 'Arktik'], c: 0 },
        { p: 'Di mana titik terdalam samudra?', o: ['Di Palung Mariana', 'Di Laut Tengah', 'Di Kutub Selatan', 'Di Laut Mati'], c: 0 },
        { p: 'Apa fungsi arus laut?', o: ['Menyebarkan panas ke seluruh planet', 'Menyebabkan gempa', 'Membentuk awan', 'Menghentikan pasang surut'], c: 0 },
        { p: 'Apa penyebab utama pasang surut?', o: ['Gaya tarik Bulan', 'Angin', 'Gempa bumi', 'Kapal-kapal'], c: 0 },
        { p: 'Biasanya berapa kali pasang naik dalam sehari?', o: ['Dua kali', 'Sekali seminggu', 'Tidak pernah', 'Sepuluh kali'], c: 0 },
        { p: 'Arus mana yang membuat iklim Eropa Barat lebih hangat?', o: ['Arus Teluk', 'Arus Humboldt', 'Arus California', 'Tidak ada'], c: 0 },
        { p: 'Berapa persen air di planet ini yang asin?', o: ['Sekitar 97 %', 'Sekitar 50 %', 'Sekitar 10 %', '100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Peta, koordinat, dan zona waktu',
      teoria: [
        'Peta menggambarkan Bumi dengan skala. Pada skala 1:100 000, 1 cm di peta sama dengan 100 000 cm sebenarnya, yaitu 1 km. Makin besar angka setelah titik dua, makin luas wilayah yang muat dan makin sedikit detail yang terlihat.',
        'Setiap tempat dapat ditentukan dengan dua koordinat. Lintang mengukur derajat ke utara atau selatan khatulistiwa (0° sampai 90°); bujur mengukur derajat ke timur atau barat meridian Greenwich (0° sampai 180°). Peta datar selalu mengubah bentuk sesuatu: pada proyeksi Mercator, Greenland tampak sebesar Afrika, padahal sekitar 14 kali lebih kecil.',
        'Bumi berputar 360° dalam 24 jam, artinya 15° per jam. Karena itu dunia dibagi menjadi zona waktu: ke arah timur jam lebih maju dan ke arah barat jam lebih mundur. Kini peta digital dan GPS menghitung posisi kita dengan bantuan satelit.',
      ],
      formula: 'nyata = peta · E (skala 1:E) · jam = derajat / 15',
      ejemplo: {
        enunciado: 'Pada peta berskala 1:50 000, dua desa berjarak 6 cm. Berapa km jarak sebenarnya?',
        pasos: [{ texto: '$6 · 50 000 = 300 000$ cm sebenarnya.' }, { texto: '$300 000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'Pada skala 1:100 000, 1 cm di peta sama dengan berapa?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'Apa yang diukur oleh lintang?', o: ['Derajat ke utara atau selatan khatulistiwa', 'Derajat ke timur atau barat Greenwich', 'Ketinggian di atas permukaan laut', 'Jarak ke Matahari'], c: 0 },
        { p: 'Bujur diukur dari meridian mana?', o: ['Greenwich', 'Khatulistiwa', 'Garis Balik Utara', 'Kutub Utara'], c: 0 },
        { p: 'Berapa derajat Bumi berputar setiap jam?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Jika kamu bepergian ke timur, waktu setempat…', o: ['Lebih maju', 'Lebih awal', 'Sama saja', 'Selalu tengah malam'], c: 0 },
        { p: 'Apa yang diubah oleh proyeksi Mercator?', o: ['Membesarkan wilayah dekat kutub', 'Mengecilkan khatulistiwa menjadi separuhnya', 'Mengubah nama-nama tempat', 'Tidak mengubah apa pun'], c: 0 },
        { p: 'Peta mana yang menampilkan detail kota paling banyak?', o: ['Peta berskala 1:10 000', 'Peta berskala 1:1 000 000', 'Peta berskala 1:50 000 000', 'Semuanya sama'], c: 0, x: 'Makin kecil angka setelah titik dua, makin besar wilayah itu digambar.' },
        { p: 'Berapa lintang khatulistiwa?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Relief dan erosi',
      teoria: [
        'Relief adalah bentuk-bentuk permukaan Bumi: gunung, dataran rendah, dataran tinggi, dan lembah. Tenaga dari dalam, seperti tabrakan lempeng dan gunung api, mengangkatnya; tenaga dari luar, seperti air, angin, dan es, mengikisnya. Geomorfologi mempelajari tarik-menarik itu.',
        'Erosi mengikis material; transportasi membawanya, dan sedimentasi mengendapkannya. Sungai mengukir lembah berbentuk V dan membentuk delta di muaranya; gletser memahat lembah berbentuk U; angin membentuk bukit pasir di gurun, dan ombak membentuk tebing serta pantai.',
        'Prosesnya lambat tetapi tak terhentikan: Sungai Colorado butuh jutaan tahun untuk mengukir Grand Canyon. Manusia juga mengubah relief: penebangan hutan mempercepat erosi tanah, padahal tanah butuh berabad-abad untuk terbentuk, dan bendungan menahan sedimen yang dulu mengisi pantai.',
      ],
      ejemplo: {
        enunciado: 'Sebuah lembah pegunungan memiliki dasar lebar dan datar serta lereng yang sangat curam, berbentuk U. Apa yang mengukirnya?',
        pasos: [{ texto: 'Sungai meninggalkan lembah berbentuk V yang sempit di dasarnya.' }, { texto: 'Bentuk U adalah jejak gletser yang dulu memenuhi seluruh lembah.' }],
      },
      preguntas: [
        { p: 'Tenaga apa yang mengangkat relief?', o: ['Tenaga dari dalam, seperti tabrakan lempeng', 'Hanya hujan', 'Angin', 'Bulan'], c: 0 },
        { p: 'Apa bentuk lembah yang diukir sungai?', o: ['Bentuk V', 'Bentuk U', 'Melingkar', 'Persegi'], c: 0 },
        { p: 'Apa bentuk lembah gletser?', o: ['Bentuk U', 'Bentuk V', 'Zig-zag', 'Bintang'], c: 0 },
        { p: 'Apa itu sedimentasi?', o: ['Pengendapan material yang terangkut', 'Pengikisan batuan', 'Letusan gunung api', 'Pembentukan awan'], c: 0 },
        { p: 'Apa yang dibentuk sungai di muaranya saat mengendapkan sedimen?', o: ['Delta', 'Gletser', 'Gunung api', 'Bukit pasir'], c: 0 },
        { p: 'Apa yang membentuk bukit pasir?', o: ['Angin', 'Gletser', 'Gempa bumi', 'Pasang surut'], c: 0 },
        { p: 'Apa yang mengukir Grand Canyon?', o: ['Sungai Colorado, selama jutaan tahun', 'Gempa dalam satu hari', 'Meteorit', 'Manusia'], c: 0 },
        { p: 'Apa dampak penebangan hutan terhadap tanah?', o: ['Mempercepat erosinya', 'Melindunginya', 'Tidak berdampak', 'Membuatnya menjadi vulkanik'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'Bumi tersusun dari apa, mengapa benua bergerak, dan bagaimana kita membaca sejarah panjangnya dari batuan dan fosil.',
      errores: [
        'Mengira mantel adalah lava cair: sebenarnya batuan padat yang mengalir sangat lambat.',
        'Mengira benua diam di tempat: benua bergerak beberapa sentimeter per tahun.',
        'Menyamakan waktu paruh dengan umur total: waktu paruh adalah waktu hingga SEPARUHNYA meluruh.',
      ],
      consejo: 'Untuk jarak ke pusat gempa, ingat: detik antara P dan S dikali 8 km.',
    },
    atmosfera: {
      intro: 'Udara di sekitar kita, bagaimana awan dan hujan terbentuk, apa yang menentukan iklim setiap tempat, dan mengapa iklim berubah.',
      errores: [
        'Menyamakan cuaca (keadaan hari ini) dengan iklim (rata-rata puluhan tahun).',
        'Mengira efek rumah kaca itu sendiri buruk: masalahnya adalah memperkuatnya.',
        'Mengira puncak gunung lebih panas karena lebih dekat ke Matahari: justru dingin.',
      ],
      consejo: 'Lihat langit hari ini dan sebutkan awan yang kamu lihat: kumulus, stratus, sirus, atau kumulonimbus.',
    },
    mapas: {
      intro: 'Samudra dan arusnya, cara membaca peta dan skalanya, serta bagaimana air, angin, dan es memahat bentang alam.',
      errores: [
        'Tertukar antara lintang (utara-selatan) dan bujur (timur-barat).',
        'Mengira skala dengan angka lebih besar menampilkan lebih banyak detail: justru sebaliknya.',
        'Menganggap ukuran Greenland di peta Mercator sebagai ukuran sebenarnya.',
      ],
      consejo: 'Cari koordinat rumahmu di peta digital dan periksa di belahan bumi mana kamu berada.',
    },
  },
}
