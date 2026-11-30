import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Bandul",
      "resumen": "Beban yang digantung pada tali dan berayun bolak-balik. Iramanya bergantung pada panjang tali dan gravitasi, hampir tidak pada berat atau seberapa jauh kamu melepaskannya.",
      "puntos": [
        "Saat dilepas, gravitasi menariknya ke bawah dan menukar ketinggian dengan kecepatan: di bawah ia paling cepat.",
        "Periode (pergi-pulang) adalah 2π·√(panjang ÷ gravitasi): tali empat kali lebih panjang butuh waktu dua kali lipat.",
        "Dengan sudut kecil periodenya hampir tidak berubah: karena itu bandul dipakai untuk mengukur waktu."
      ],
      "prueba": [
        "Bawa ke Bulan: seberapa lebih lambat ia berayun?",
        "Cari panjang tali yang memberi periode 2 detik di Bumi."
      ],
      "vida": "Jam bandul, ayunan, metronom, derek dengan bebannya."
    },
    "tiro": {
      "nombre": "Gerak parabola",
      "resumen": "Bola yang dilempar miring membentuk parabola: maju dengan kecepatan tetap sementara gravitasi memperlambatnya saat naik dan mempercepatnya saat turun.",
      "puntos": [
        "Kecepatan terbagi dua: yang mendatar tidak berubah dan gravitasi bekerja pada yang tegak.",
        "Ia naik sampai kecepatan tegaknya nol lalu turun secepat ia naik.",
        "Tanpa udara, jangkauan terjauh ada di 45°; sudut yang jumlahnya 90° (30° dan 60°) jatuh di tempat yang sama."
      ],
      "prueba": [
        "Bandingkan 30° dengan 60°: jangkauan sama, tinggi berbeda.",
        "Lempar di Jupiter dan di Bulan dengan tenaga yang sama."
      ],
      "vida": "Tendangan bebas, semburan air selang, lompat jauh, kembang api."
    },
    "resorte": {
      "nombre": "Pegas dan massa",
      "resumen": "Beban yang digantung pada pegas naik turun. Hukum Hooke menyatakan pegas mendorong balik makin kuat makin jauh kamu menariknya.",
      "puntos": [
        "Gaya = k × pertambahan panjang: k menunjukkan seberapa kaku pegasnya.",
        "Dengan beban, pegas tetap memanjang mg ÷ k; jika ditarik lebih jauh lalu dilepas, ia berosilasi di sekitar titik itu.",
        "Periodenya 2π·√(massa ÷ k): tidak bergantung pada seberapa jauh kamu menarik atau pada gravitasi."
      ],
      "prueba": [
        "Jadikan massa empat kali lipat: apakah periodenya jadi dua kali?",
        "Cari pegas yang butuh tepat 1 detik."
      ],
      "vida": "Suspensi mobil, kasur, timbangan pegas, trampolin."
    },
    "atomo": {
      "nombre": "Atom",
      "resumen": "Inti berisi proton dan neutron dengan elektron di sekelilingnya yang tersusun dalam kulit. Dari hidrogen sampai kalsium, jumlah proton menentukan unsurnya.",
      "puntos": [
        "Nomor atom (Z) adalah jumlah proton; atom netral punya jumlah elektron yang sama.",
        "Elektron mengisi kulit: 2 di kulit pertama dan 8 di kulit berikutnya (untuk unsur-unsur awal ini).",
        "Elektron di kulit terluar menentukan cara bereaksi: dengan kulit penuh (gas mulia) hampir tidak bereaksi."
      ],
      "prueba": [
        "Pindah dari neon ke natrium: apa yang terjadi pada kulit terluar?",
        "Cari unsur yang hanya punya satu elektron di kulit terluar."
      ],
      "vida": "Karbon kehidupan, oksigen yang kamu hirup, natrium dan klorin dalam garam, kalsium di tulangmu."
    },
    "moleculas": {
      "nombre": "Molekul 3D",
      "resumen": "Atom-atom yang terhubung oleh ikatan membentuk molekul dengan bentuk yang tepat. Bentuk itu menjelaskan banyak sifatnya.",
      "puntos": [
        "Setiap ikatan adalah sepasang elektron yang dipakai bersama; ikatan rangkap dua memakai dua pasang.",
        "Pasangan elektron saling tolak dan menjauh sejauh mungkin: dari situlah sudut-sudutnya.",
        "Air berbentuk bengkok karena oksigen punya dua pasangan bebas yang mendorong hidrogen."
      ],
      "prueba": [
        "Bandingkan air dengan CO₂: keduanya punya tiga atom, mengapa yang satu lurus?",
        "Putar metana dan temukan bentuk limas bersisi empatnya."
      ],
      "vida": "Air, gas dalam minuman bersoda (CO₂), gas alam (metana), pembersih beramonia, etilena yang mematangkan buah."
    },
    "gases": {
      "nombre": "Gas dalam kotak",
      "resumen": "Gas adalah partikel yang terus-menerus bertabrakan. Tekanan adalah gaya tumbukan itu pada dinding.",
      "puntos": [
        "Lebih panas = partikel lebih cepat = tumbukan lebih keras dan tekanan lebih besar.",
        "Ruang lebih sempit = lebih banyak tumbukan per detik pada tiap dinding: tekanan naik.",
        "Hukum gas ideal merangkumnya: P·V = n·R·T."
      ],
      "prueba": [
        "Gandakan suhunya: apakah tekanan juga berlipat dua?",
        "Kecilkan volume jadi setengah dan lihat apa yang terjadi pada tekanan."
      ],
      "vida": "Ban yang dipompa, panci presto, balon di bawah matahari, kaleng semprot yang jadi dingin saat dipakai."
    },
    "celula": {
      "nombre": "Sel",
      "resumen": "Satuan kehidupan, dari dalam. Ketuk tiap bagian untuk melihat fungsinya; ganti antara sel hewan dan tumbuhan untuk membandingkan.",
      "puntos": [
        "Inti sel menyimpan DNA: petunjuk untuk membuat semua yang dibutuhkan sel.",
        "Ribosom, retikulum, dan badan Golgi adalah pabrik: membuat protein, melipat, mengemas, dan mengirimnya.",
        "Mitokondria mengambil energi dari makanan; tumbuhan juga punya kloroplas untuk menangkap cahaya matahari."
      ],
      "prueba": [
        "Temukan tiga hal yang hanya dimiliki sel tumbuhan.",
        "Ikuti perjalanan sebuah protein: dari inti sampai membran."
      ],
      "vida": "Tubuhmu punya sekitar 30 triliun sel; sehelai daun bayam, jutaan kloroplas."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "Heliks ganda yang menyimpan informasi genetik: dua untai terpilin yang dihubungkan oleh pasangan basa.",
      "puntos": [
        "Ada empat basa: A, T, G, dan C. A selalu berpasangan dengan T dan G dengan C.",
        "A–T terikat dengan 2 ikatan hidrogen dan G–C dengan 3: lebih banyak G dan C membuat DNA lebih tahan panas.",
        "Setiap untai adalah cetakan bagi untai lainnya: begitulah DNA disalin saat sel membelah."
      ],
      "prueba": [
        "Naikkan G dan C ke 100 % dan hitung ikatan hidrogennya.",
        "Baca untainya dan tulis sendiri komplemennya sebelum melihat."
      ],
      "vida": "Tes paternitas, vaksin RNA, forensik, roti dan bir (ragi)."
    },
    "poblacion": {
      "nombre": "Pemangsa dan mangsa",
      "resumen": "Kelinci dan rubah di padang rumput. Jumlah mereka naik turun dalam siklus: saat kelinci banyak, rubah berkembang, lalu makanannya menipis.",
      "puntos": [
        "Kelinci berkembang biak sendiri; rubah hanya bertambah jika memangsa kelinci.",
        "Banyak kelinci → lebih banyak rubah → lebih sedikit kelinci → rubah kelaparan dan berkurang → kelinci pulih.",
        "Siklus rubah sedikit tertinggal dari siklus kelinci (model Lotka-Volterra)."
      ],
      "prueba": [
        "Mulai tepat di titik keseimbangan: apakah ada siklus?",
        "Naikkan angka kelahiran: siapa yang lebih untung, kelinci atau rubah?"
      ],
      "vida": "Lynx dan kelinci salju di Kanada, hama dan pemangsanya di ladang, ikan di danau."
    },
    "superficies": {
      "nombre": "Fungsi 3D",
      "resumen": "Fungsi dua variabel, z = f(x, y), adalah sebuah lanskap: setiap titik di tanah mendapat ketinggian.",
      "puntos": [
        "Paraboloid adalah mangkuk dengan titik minimum; pelana naik ke satu arah dan turun ke arah lain.",
        "Mengubah «a» meregangkan lanskap ke atas; mengubah «b» merapatkan atau melonggarkannya ke samping.",
        "Warna menunjukkan ketinggian: begitulah peta relief dan suhu dibaca."
      ],
      "prueba": [
        "Temukan fungsi yang punya titik minimum di satu arah dan maksimum di arah lain.",
        "Naikkan «b» pada gelombang dan hitung puncaknya."
      ],
      "vida": "Peta topografi, antena parabola, atap beberapa stadion (paraboloid hiperbolik), kurva lonceng."
    },
    "solidos": {
      "nombre": "Bangun ruang dan volume",
      "resumen": "Kubus, tabung, kerucut, bola, dan limas: berapa yang muat di dalamnya (volume) dan berapa kulitnya (luas permukaan).",
      "puntos": [
        "Volume prisma atau tabung adalah luas alas kali tinggi.",
        "Kerucut atau limas muat tepat tiga kali dalam tabung atau prisma dengan alas dan tinggi yang sama.",
        "Jika ukurannya dilipatgandakan, luasnya jadi ×4 dan volumenya ×8."
      ],
      "prueba": [
        "Dengan jari-jari dan tinggi yang sama, bandingkan tabung dengan kerucut.",
        "Gandakan sisi kubus dan lihat seberapa besar volumenya bertambah."
      ],
      "vida": "Kaleng minuman, cone es krim, bola, piramida, berapa liter yang muat di tandon air."
    },
    "trigonometria": {
      "nombre": "Lingkaran satuan",
      "resumen": "Titik yang berputar pada lingkaran berjari-jari 1: tingginya adalah sinus dan lebarnya kosinus. Saat berputar, ia menggambar gelombang.",
      "puntos": [
        "Sudut diukur dari kanan, berlawanan arah jarum jam; 360° = 2π radian.",
        "Sinus = tinggi titik, kosinus = jarak ke samping; selalu sin² + cos² = 1.",
        "Jika tingginya dibentangkan saat berputar, muncul gelombang sinus: bentuk bunyi dan cahaya."
      ],
      "prueba": [
        "Cari sudut-sudut saat sinus bernilai 0,5.",
        "Di kuadran mana kosinus bernilai negatif?"
      ],
      "vida": "Gelombang bunyi, arus bolak-balik, pasang surut, posisi kabin bianglala."
    },
    "sistemaSolar": {
      "nombre": "Tata surya",
      "resumen": "Delapan planet mengelilingi Matahari dengan waktu aslinya. Pilih satu untuk melihat seberapa jauh, berapa lama satu tahunnya, dan berapa beratmu di sana.",
      "puntos": [
        "Gravitasi Matahari menjaga mereka tetap di orbit: tanpanya mereka akan melesat lurus.",
        "Makin jauh, makin lambat: Merkurius mengelilingi Matahari dalam 88 hari, Neptunus 165 tahun.",
        "Hukum ketiga Kepler: tahun kuadrat dibagi jarak pangkat tiga hasilnya sama untuk semua (dalam tahun dan SA, hampir 1)."
      ],
      "prueba": [
        "Naikkan hari per detik dan hitung berapa putaran Merkurius selagi Bumi berputar sekali.",
        "Bandingkan gravitasi Jupiter dengan Bumi: berapa beratmu di sana?"
      ],
      "vida": "Kalender (satu tahun = satu putaran mengelilingi Matahari), planet yang terlihat saat senja, misi NASA ke Mars."
    },
    "estaciones": {
      "nombre": "Musim",
      "resumen": "Bumi mengelilingi Matahari dengan sumbu miring. Kemiringan itu, bukan jarak ke Matahari, yang menyebabkan musim panas dan dingin.",
      "puntos": [
        "Sumbu selalu menunjuk ke titik yang sama di langit: di pertengahan tahun belahan utara menghadap Matahari, di akhir tahun belahan selatan.",
        "Saat Matahari lebih tinggi, sinarnya datang lebih tegak dan siang lebih panjang: musim panas.",
        "Karena itu saat musim panas di utara, di selatan musim dingin, dan di khatulistiwa hampir tidak berubah."
      ],
      "prueba": [
        "Setel kemiringan ke 0°: apakah masih ada musim?",
        "Cari lintangmu dan bandingkan jam siang tanggal 21 Juni (hari 172) dan 21 Desember (hari 355)."
      ],
      "vida": "Siang panjang di musim panas, matahari tengah malam di Norwegia, Natal di musim panas di Argentina."
    },
    "fasesLuna": {
      "nombre": "Fase Bulan",
      "resumen": "Separuh Bulan selalu disinari Matahari; tergantung posisinya di orbit, dari Bumi kita melihat lebih banyak atau lebih sedikit dari separuh itu.",
      "puntos": [
        "Bulan tidak punya cahaya sendiri: ia memantulkan cahaya Matahari.",
        "Saat bulan baru ia berada di antara Bumi dan Matahari (kita melihat sisi gelapnya); saat purnama, di sisi lain.",
        "Satu siklus penuh sekitar 29,5 hari: dari situlah gagasan «bulan» dalam kalender."
      ],
      "prueba": [
        "Temukan hari ketika separuh kanan terang (kuartal pertama).",
        "Cari tahu berapa hari antara satu purnama dan purnama berikutnya."
      ],
      "vida": "Pasang surut, kalender bulan (Ramadan, Imlek), Paskah, gerhana."
    },
    "placas": {
      "nombre": "Tektonik lempeng",
      "resumen": "Kerak Bumi terpecah menjadi lempeng yang mengapung di atas mantel dan bergeser beberapa sentimeter per tahun. Di tempat mereka bertemu lahir gunung, gunung api, dan gempa.",
      "puntos": [
        "Divergen: lempeng saling menjauh dan magma naik membentuk dasar baru.",
        "Konvergen: saling bertabrakan; yang lebih padat menunjam ke bawah yang lain, lalu muncul gunung dan gunung api.",
        "Transform: bergeser berdampingan; tegangan menumpuk lalu lepas sekaligus dalam gempa."
      ],
      "prueba": [
        "Berapa juta tahun yang dibutuhkan untuk membuka samudra selebar 3.000 km dengan 5 cm per tahun?",
        "Bandingkan kecepatan lempeng dengan kecepatan tumbuh kukumu."
      ],
      "vida": "Gempa di Meksiko, Jepang, dan Indonesia, Himalaya, gunung api Cincin Api, Islandia yang terbelah dua."
    }
  },
  "opciones": {
    "tierra": "Bumi",
    "luna": "Bulan",
    "marte": "Mars",
    "jupiter": "Jupiter",
    "animal": "Hewan",
    "vegetal": "Tumbuhan",
    "paraboloide": "Paraboloid",
    "silla": "Pelana",
    "onda": "Gelombang",
    "campana": "Lonceng",
    "cubo": "Kubus",
    "cilindro": "Tabung",
    "cono": "Kerucut",
    "esfera": "Bola",
    "piramide": "Limas",
    "lineal": "Linear",
    "angular": "Bengkok",
    "tetraedrica": "Tetrahedral",
    "piramidal": "Limas segitiga",
    "plana": "Datar",
    "mercurio": "Merkurius",
    "venus": "Venus",
    "saturno": "Saturnus",
    "urano": "Uranus",
    "neptuno": "Neptunus",
    "primavera": "Musim semi",
    "verano": "Musim panas",
    "otono": "Musim gugur",
    "invierno": "Musim dingin",
    "nueva": "Bulan baru",
    "creciente": "Sabit awal",
    "cuartoCreciente": "Kuartal pertama",
    "gibosaCreciente": "Cembung awal",
    "llena": "Bulan purnama",
    "gibosaMenguante": "Cembung akhir",
    "cuartoMenguante": "Kuartal ketiga",
    "menguante": "Sabit akhir",
    "divergente": "Divergen",
    "convergente": "Konvergen",
    "transformante": "Transform",
    "formaDivergente": "Punggung samudra dan dasar laut baru",
    "formaConvergente": "Gunung, gunung api, dan palung",
    "formaTransformante": "Sesar dan gempa",
    "ejDivergente": "Punggung Atlantik Tengah",
    "ejConvergente": "Andes · Himalaya",
    "ejTransformante": "Sesar San Andreas"
  },
  "elementos": [
    "Hidrogen",
    "Helium",
    "Litium",
    "Berilium",
    "Boron",
    "Karbon",
    "Nitrogen",
    "Oksigen",
    "Fluorin",
    "Neon",
    "Natrium",
    "Magnesium",
    "Aluminium",
    "Silikon",
    "Fosfor",
    "Belerang",
    "Klorin",
    "Argon",
    "Kalium",
    "Kalsium"
  ],
  "moleculas": {
    "agua": "Air",
    "co2": "Karbon dioksida",
    "metano": "Metana",
    "amoniaco": "Amonia",
    "oxigeno": "Oksigen",
    "etileno": "Etilena"
  },
  "organelos": {
    "membrana": [
      "Membran sel",
      "Kulit sel: menentukan apa yang masuk dan apa yang keluar."
    ],
    "pared": [
      "Dinding sel",
      "Kotak kaku dari selulosa di luar membran: memberi bentuk dan penopang bagi tumbuhan."
    ],
    "citoplasma": [
      "Sitoplasma",
      "Cairan seperti agar tempat organel mengapung dan banyak reaksi terjadi."
    ],
    "nucleo": [
      "Inti sel",
      "Menyimpan DNA dan mengatur sel: perintah untuk membuat protein berasal dari sini."
    ],
    "mitocondria": [
      "Mitokondria",
      "Pembangkit energi: membakar gula dengan oksigen dan menghasilkan ATP, «baterai» sel."
    ],
    "ribosomas": [
      "Ribosom",
      "Membaca petunjuk DNA (yang disalin ke RNA) dan merakit protein."
    ],
    "reticulo": [
      "Retikulum endoplasma",
      "Jaringan lorong tempat protein dilipat dan lemak dibuat."
    ],
    "golgi": [
      "Badan Golgi",
      "Kantor pos: mengemas protein ke dalam vesikel dan mengirimnya ke tujuan."
    ],
    "lisosoma": [
      "Lisosom",
      "Daur ulang: kantong berisi enzim yang mencerna bagian lama atau yang masuk dari luar."
    ],
    "vacuola": [
      "Vakuola",
      "Tangki air besar: menjaga tumbuhan tetap tegak. Jika kosong, tumbuhan layu."
    ],
    "cloroplasto": [
      "Kloroplas",
      "Menangkap cahaya matahari dengan klorofil dan membuat gula dari air dan CO₂: fotosintesis."
    ]
  }
}
