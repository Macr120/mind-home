import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Materi',
    movimiento: 'Gerak dan energi',
    vida: 'Kehidupan',
    quimica: 'Reaksi kimia',
    ondas: 'Kalor, gelombang, dan cahaya',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Wujud zat dan massa jenis',
      teoria: [
        'Segala sesuatu yang menempati ruang dan bermassa adalah materi. Wujudnya yang paling umum adalah padat (bentuk dan volume tetap), cair (volume tetap, mengikuti bentuk wadah) dan gas (bentuk dan volume tidak tetap). Plasma adalah wujud keempat, wujud bintang.',
        'Perubahan wujud bergantung pada suhu dan tekanan: mencair (padat ke cair), menguap (cair ke gas), mengembun (gas ke cair), membeku dan menyublim (padat langsung ke gas).',
        'Massa jenis menyatakan berapa banyak massa dalam suatu volume: $ρ = m / V$. Air bermassa jenis 1 g/cm³; benda yang massa jenisnya lebih kecil akan mengapung.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Sebuah balok 54 g menempati 20 cm³. Berapa massa jenisnya?',
        pasos: [{ texto: 'Bagi massa dengan volume: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: itu aluminium, dan tenggelam di air.' }],
      },
      preguntas: [
        { p: 'Apa nama perubahan dari padat ke gas tanpa menjadi cair?', o: ['Menyublim', 'Mencair', 'Mengembun', 'Menguap'], c: 0, x: 'Es kering (CO₂ padat) menyublim pada suhu ruang.' },
        { p: 'Wujud mana yang volumenya tetap tetapi mengikuti bentuk wadah?', o: ['Cair', 'Padat', 'Gas', 'Plasma'], c: 0 },
        { p: 'Benda bermassa jenis 0.8 g/cm³ dimasukkan ke air…', o: ['Mengapung', 'Tenggelam', 'Melayang di tengah', 'Larut'], c: 0, x: 'Mengapung karena massa jenisnya lebih kecil dari air (1 g/cm³).' },
        { p: 'Apa nama perubahan dari gas ke cair?', o: ['Mengembun', 'Menyublim', 'Mencair', 'Membeku'], c: 0, x: 'Itulah yang membuat titik air di gelas dingin.' },
        { p: 'Pada suhu berapa air mendidih di permukaan laut?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 adalah derajat Fahrenheit, bukan Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: 'Atom',
      teoria: [
        'Atom memiliki inti yang sangat kecil berisi proton (bermuatan positif) dan neutron (tak bermuatan), dikelilingi awan elektron (bermuatan negatif) yang jauh lebih ringan.',
        'Jumlah proton adalah nomor atom (Z) dan menentukan unsurnya: setiap atom dengan 6 proton adalah karbon. Jika jumlah neutron berubah, itu isotop dari unsur yang sama; jika menerima atau melepas elektron, itu ion.',
        'Nomor massa (A) adalah proton ditambah neutron: $neutron = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Karbon-14 memiliki Z = 6. Berapa neutronnya?',
        pasos: [{ texto: 'Nomor massanya 14.' }, { texto: '$N = 14 − 6 = 8$ neutron.' }],
      },
      preguntas: [
        { p: 'Partikel apa yang menentukan unsur sebuah atom?', o: ['Proton', 'Neutron', 'Elektron', 'Foton'], c: 0, x: 'Jumlahnya adalah nomor atom Z.' },
        { p: 'Apa muatan elektron?', o: ['Negatif', 'Positif', 'Netral', 'Tergantung unsurnya'], c: 0 },
        { p: 'Dua atom dengan proton sama tetapi neutron berbeda disebut…', o: ['Isotop', 'Ion', 'Molekul', 'Unsur berbeda'], c: 0 },
        { p: 'Atom dengan A = 23 dan Z = 11 memiliki… neutron', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. Itu natrium.' },
        { p: 'Atom yang kehilangan satu elektron menjadi…', o: ['Bermuatan positif (kation)', 'Bermuatan negatif (anion)', 'Netral', 'Unsur lain'], c: 0 },
        { p: 'Di mana hampir seluruh massa atom berada?', o: ['Di inti', 'Di elektron', 'Di ruang kosong', 'Tersebar merata'], c: 0 },
        { p: 'Apa muatan neutron?', o: ['Tidak bermuatan', 'Positif', 'Negatif', 'Positif ganda'], c: 0 },
        { p: 'Karbon memiliki Z = 6. Jika atomnya netral, berapa elektronnya?', o: ['6', '12', '3', '0'], c: 0, x: 'Atom netral punya elektron sebanyak protonnya.' },
      ],
    },
    'lab-tabla': {
      titulo: 'Tabel periodik dan ikatan kimia',
      teoria: [
        'Tabel periodik menyusun unsur menurut nomor atom. Baris disebut periode dan kolom disebut golongan: unsur segolongan berperilaku mirip karena jumlah elektron di kulit terluarnya sama.',
        'Di kiri ada logam (mengilap, menghantarkan listrik), di kanan nonlogam, dan di kolom terakhir gas mulia yang hampir tidak bereaksi.',
        'Atom berikatan untuk melengkapi kulit terluarnya: pada ikatan ion satu atom memberi elektron ke atom lain (garam: NaCl); pada ikatan kovalen keduanya berbagi (air: H₂O); pada ikatan logam terbentuk lautan elektron.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: 'Ikatan apa yang ada dalam molekul air, H₂O?',
        pasos: [{ texto: 'Hidrogen dan oksigen adalah nonlogam: tidak ada yang memberi, mereka berbagi.' }, { texto: 'Itu ikatan kovalen.' }],
      },
      preguntas: [
        { p: 'Apa kesamaan unsur-unsur dalam satu golongan?', o: ['Elektron di kulit terluar', 'Massa yang sama', 'Jumlah neutron yang sama', 'Tahun penemuan yang sama'], c: 0 },
        { p: 'Manakah yang merupakan gas mulia?', o: ['Neon', 'Oksigen', 'Nitrogen', 'Klorin'], c: 0 },
        { p: 'Apa lambang besi?', o: ['Fe', 'Be', 'Ir', 'B'], c: 0, x: 'Berasal dari bahasa Latin ferrum.' },
        { p: 'Pada garam dapur (NaCl) ikatannya…', o: ['Ion', 'Kovalen', 'Logam', 'Hidrogen'], c: 0, x: 'Natrium memberi satu elektron kepada klorin.' },
        { p: 'Di mana letak logam pada tabel periodik?', o: ['Sebagian besar di kiri dan tengah', 'Hanya di kolom terakhir', 'Hanya di kanan atas', 'Tersebar tanpa urutan'], c: 0 },
        { p: 'Unsur apakah O dalam tabel periodik?', o: ['Oksigen', 'Emas', 'Osmium', 'Ozon'], c: 0 },
        { p: 'Bagaimana atom-atom dalam air ($H₂O$) terikat?', o: ['Berbagi elektron (ikatan kovalen)', 'Saling menyerahkan elektron sepenuhnya', 'Tidak terikat', 'Dengan ikatan logam'], c: 0 },
        { p: 'Siapa yang menyusun tabel periodik modern pertama?', o: ['Mendeleev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Kecepatan dan percepatan',
      teoria: [
        'Kecepatan rata-rata adalah jarak tempuh dibagi waktu: $v = d / t$. Dalam satuan SI diukur dalam meter per detik (m/s); 1 m/s sama dengan 3.6 km/jam.',
        'Percepatan adalah besarnya perubahan kecepatan setiap detik: $a = Δv / t$, dalam m/s². Mengerem juga percepatan, hanya bertanda negatif.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Seorang pelari menempuh 100 m dalam 12.5 s. Berapa kecepatan rata-ratanya?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, yaitu $8 · 3.6 = 28.8$ km/jam.' }],
      },
      preguntas: [
        { p: 'Berapa km/jam 10 m/s itu?', o: ['36 km/jam', '10 km/jam', '100 km/jam', '3.6 km/jam'], c: 0, x: 'Dikalikan 3.6.' },
        { p: 'Mobil melaju dari 0 ke 20 m/s dalam 4 s. Percepatannya?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: 'Dalam satuan apa percepatan diukur?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'Jika kecepatan tidak berubah, percepatannya…', o: ['Nol', 'Sama dengan kecepatan', 'Negatif', 'Tak hingga'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Gaya dan hukum Newton',
      teoria: [
        'Hukum pertama (kelembaman): benda tetap diam atau bergerak lurus dengan kecepatan tetap jika tidak ada yang mendorongnya.',
        'Hukum kedua: gaya total sama dengan massa kali percepatan, $F = m · a$, diukur dalam newton (N). Dengan gaya yang sama, benda yang lebih berat berakselerasi lebih kecil.',
        'Hukum ketiga: setiap aksi menimbulkan reaksi yang sama besar dan berlawanan. Berat adalah gaya tarik Bumi padamu: $W = m · g$, dengan $g ≈ 9.8$ m/s².',
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'Berapa gaya yang dibutuhkan untuk mempercepat 50 kg sebesar 2 m/s²?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Saat kamu melompat dari perahu ke dermaga, perahu menjauh. Hukum apa itu?', o: ['Ketiga (aksi-reaksi)', 'Pertama (kelembaman)', 'Kedua (F = m · a)', 'Hukum gravitasi'], c: 0 },
        { p: 'Saat bus mengerem dan tubuhmu terdorong ke depan, itu karena…', o: ['Kelembaman', 'Reaksi kursi', 'Gravitasi', 'Gesekan udara'], c: 0 },
        { p: 'Berapa berat massa 10 kg di Bumi dalam newton?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'W = 10 · 9.8 = 98 N.' },
        { p: 'Dengan gaya sama, jika massa dilipatduakan, percepatannya…', o: ['Menjadi setengah', 'Menjadi dua kali', 'Tetap', 'Menjadi empat kali'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Energi dan kekekalannya',
      teoria: [
        'Energi adalah kemampuan untuk melakukan usaha dan diukur dalam joule (J). Energi kinetik adalah energi gerak, $Ec = ½ · m · v²$; energi potensial gravitasi adalah energi ketinggian, $Ep = m · g · h$.',
        'Energi tidak dapat diciptakan atau dimusnahkan: hanya berubah bentuk. Bola yang jatuh menukar energi potensial menjadi kinetik; saat berhenti, sebagian menjadi panas karena gesekan.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: 'Berapa energi kinetik bola 2 kg yang bergerak 3 m/s?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'Jika kecepatan menjadi dua kali, energi kinetiknya…', o: ['Menjadi empat kali', 'Menjadi dua kali', 'Tetap', 'Menjadi setengah'], c: 0, x: 'Bergantung pada kuadrat kecepatan: 2² = 4.' },
        { p: 'Di titik tertinggi pantulannya, bola terutama memiliki energi…', o: ['Potensial', 'Kinetik', 'Kimia', 'Nuklir'], c: 0 },
        { p: 'Dalam satuan apa energi diukur?', o: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: 'Watt adalah energi per detik: daya.' },
        { p: 'Panel surya mengubah energi…', o: ['Cahaya menjadi listrik', 'Listrik menjadi cahaya', 'Kimia menjadi panas', 'Kinetik menjadi potensial'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'Sel',
      teoria: [
        'Sel adalah satuan terkecil kehidupan. Prokariota (bakteri) tidak memiliki inti; eukariota (hewan, tumbuhan, jamur) menyimpan DNA-nya di dalam inti.',
        'Bagian penting: membran mengatur apa yang masuk dan keluar; mitokondria menghasilkan energi lewat respirasi sel; ribosom membuat protein. Sel tumbuhan juga memiliki dinding sel dan kloroplas, tempat fotosintesis berlangsung.',
      ],
      formula: '6CO₂ + 6H₂O + cahaya → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Organel apa yang membedakan sel daun dari sel otot?',
        pasos: [{ texto: 'Daun berfotosintesis, otot tidak.' }, { texto: 'Kloroplas (dan juga dinding sel).' }],
      },
      preguntas: [
        { p: 'Organel apa yang menghasilkan sebagian besar energi sel?', o: ['Mitokondria', 'Ribosom', 'Inti sel', 'Vakuola'], c: 0 },
        { p: 'Sel mana yang TIDAK memiliki inti?', o: ['Prokariota (bakteri)', 'Sel tumbuhan', 'Sel jamur', 'Neuron'], c: 0 },
        { p: 'Di mana fotosintesis terjadi?', o: ['Di kloroplas', 'Di mitokondria', 'Di inti sel', 'Di membran'], c: 0 },
        { p: 'Apa yang dibuat ribosom?', o: ['Protein', 'Gula', 'DNA', 'Lemak'], c: 0 },
        { p: 'Gas apa yang dilepaskan tumbuhan saat fotosintesis?', o: ['Oksigen', 'Karbon dioksida', 'Nitrogen', 'Metana'], c: 0 },
        { p: 'Struktur apa yang mengatur apa yang masuk dan keluar sel?', o: ['Membran', 'Inti sel', 'Ribosom', 'Mitokondria'], c: 0 },
        { p: 'Apa yang dimiliki sel tumbuhan tetapi tidak dimiliki sel hewan?', o: ['Dinding sel dan kloroplas', 'Inti sel', 'Membran', 'Mitokondria'], c: 0 },
        { p: 'Di mana sel eukariota menyimpan DNA-nya?', o: ['Di inti sel', 'Di dinding sel', 'Di ribosom', 'Di luar sel'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, gen, dan pewarisan sifat',
      teoria: [
        'DNA adalah heliks ganda yang “hurufnya” empat basa: adenin (A), timin (T), sitosin (C), dan guanin (G). A selalu berpasangan dengan T, dan C dengan G.',
        'Gen adalah potongan DNA berisi resep sebuah protein. Setiap orang mewarisi dua salinan (alel) setiap gen, satu dari tiap orang tua; alel dominan sudah tampak dengan satu salinan, alel resesif hanya dengan dua.',
        'Mutasi mengubah DNA; seleksi alam menguntungkan mutasi yang membantu bertahan hidup dan berkembang biak, dan begitulah spesies berevolusi.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Untai mana yang menjadi pasangan ATGC?',
        pasos: [{ texto: 'A dengan T, T dengan A, G dengan C, C dengan G.' }, { texto: 'Untai pasangannya TACG.' }],
      },
      preguntas: [
        { p: 'Adenin (A) berpasangan dengan basa apa?', o: ['Timin (T)', 'Guanin (G)', 'Sitosin (C)', 'Adenin (A)'], c: 0 },
        { p: 'Apa itu gen?', o: ['Potongan DNA berisi resep sebuah protein', 'Jenis sel', 'Organel', 'Penyakit keturunan'], c: 0 },
        { p: 'Jika kedua orang tua Aa, berapa peluang anak aa?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Dari empat kombinasi (AA, Aa, aA, aa) hanya satu yang aa.' },
        { p: 'Siapa yang mengusulkan evolusi melalui seleksi alam?', o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: 'Mendel menemukan hukum pewarisan sifat.' },
        { p: 'Apa bentuk molekul DNA?', o: ['Heliks ganda', 'Bola', 'Rantai tunggal lurus', 'Cincin'], c: 0 },
        { p: 'Berapa basa berbeda yang membentuk «abjad» DNA?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'Apa itu mutasi?', o: ['Perubahan pada DNA', 'Jenis sel', 'Protein', 'Organ'], c: 0 },
        { p: 'Alel dominan…', o: ['Sudah tampak dengan satu salinan', 'Butuh dua salinan agar tampak', 'Tidak pernah tampak', 'Hanya muncul pada kakek-nenek'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reaksi dan persamaan kimia',
      teoria: [
        'Dalam reaksi kimia, sejumlah zat (pereaksi) berubah menjadi zat lain (hasil reaksi) dengan sifat yang berbeda: ikatan putus dan ikatan baru terbentuk. Tandanya adalah perubahan warna, gelembung gas, panas, cahaya, atau padatan yang muncul (endapan).',
        'Hukum kekekalan massa (Lavoisier) menyatakan bahwa atom tidak tercipta dan tidak musnah, hanya tersusun ulang. Karena itu persamaan kimia disetarakan: jumlah atom tiap unsur sama di kedua ruas, seperti pada $2H₂ + O₂ → 2H₂O$.',
        'Jenis yang umum: sintesis ($A + B → AB$), penguraian ($AB → A + B$), pembakaran (dengan oksigen, melepaskan energi), dan pergantian. Reaksi eksoterm melepaskan panas; reaksi endoterm menyerapnya.',
      ],
      formula: 'massa pereaksi = massa hasil reaksi',
      ejemplo: {
        enunciado: 'Setarakan pembakaran metana: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Karbon: 1 di tiap ruas, sudah setara.' }, { texto: 'Hidrogen: 4 di kiri; taruh angka 2 di depan air: $2H₂O$.' }, { texto: 'Oksigen: sekarang ada 4 di kanan; taruh angka 2 di depan $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'Apa isi hukum kekekalan massa?', o: ['Massa pereaksi sama dengan massa hasil reaksi', 'Massa bertambah saat dipanaskan', 'Atom musnah saat bereaksi', 'Gas tidak punya massa'], c: 0 },
        { p: 'Manakah yang merupakan perubahan kimia?', o: ['Membakar kertas', 'Mencairkan es', 'Memecahkan gelas', 'Melarutkan gula dalam air'], c: 0, x: 'Saat terbakar terbentuk zat baru: karbon dioksida, air, dan abu.' },
        { p: 'Pada $2H₂ + O₂ → 2H₂O$, berapa atom hidrogen di tiap ruas?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Reaksi yang melepaskan panas disebut…', o: ['Eksoterm', 'Endoterm', 'Netral', 'Dapat balik'], c: 0 },
        { p: '$AB → A + B$ adalah reaksi…', o: ['Penguraian', 'Sintesis', 'Pembakaran', 'Penetralan'], c: 0 },
        { p: 'Apa yang dibutuhkan setiap pembakaran?', o: ['Oksigen', 'Air', 'Cahaya', 'Besi'], c: 0 },
        { p: 'Tanda apa yang menunjukkan terjadinya reaksi kimia?', o: ['Muncul gas yang sebelumnya tidak ada', 'Air membeku', 'Benda berpindah tempat', 'Gula larut'], c: 0 },
        { p: 'Siapa yang merumuskan hukum kekekalan massa?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendeleev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'Mol dan massa molar',
      teoria: [
        'Atom begitu kecil sehingga dihitung per paket: satu mol adalah $6.022 × 10²³$ partikel (bilangan Avogadro), seperti satu lusin adalah 12.',
        'Massa molar (M) adalah massa satu mol dalam g/mol, didapat dengan menjumlahkan massa atom dari tabel: H = 1, C = 12, O = 16; jadi $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Untuk mengubah gram ke mol, bagi dengan massa molar: $n = m / M$. Begitulah cara menghitung berapa pereaksi yang dibutuhkan sebuah «resep» kimia.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'Berapa mol yang ada dalam 88 g $CO₂$?',
        pasos: [{ texto: 'Massa molar: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Ada berapa partikel dalam satu mol?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Berapa massa molar air ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (hidrogen) + 16 (oksigen) = 18.' },
        { p: 'Berapa massa molar $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Dengan rumus apa gram diubah ke mol?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Berapa kira-kira massa atom karbon?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Satu mol zat apa pun mengandung…', o: ['Jumlah partikel yang sama', 'Massa yang sama', 'Selalu volume yang sama', 'Satu gram'], c: 0 },
        { p: 'Berapa massa satu mol gas oksigen ($O₂$)?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'Apa nama bilangan 6.022 × 10²³?', o: ['Bilangan Avogadro', 'Tetapan Planck', 'Rasio emas', 'Nomor atom'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Asam, basa, dan pH',
      teoria: [
        'Asam (lemon, cuka, asam lambung) melepaskan ion $H⁺$ dalam air dan rasanya masam; basa (sabun, soda kue, pemutih) menangkapnya, terasa licin, dan pahit.',
        'pH mengukur keasaman dari 0 sampai 14: di bawah 7 asam, 7 netral (air murni), dan di atas 7 basa. Skalanya logaritmik: setiap turun satu angka berarti 10 kali lebih asam.',
        'Asam dan basa saling menetralkan menghasilkan garam dan air: $HCl + NaOH → NaCl + H₂O$. Indikator seperti kertas lakmus atau air kubis ungu berubah warna sesuai pH.',
      ],
      formula: 'kali lebih asam = 10^(selisih pH)',
      ejemplo: {
        enunciado: 'Berapa kali lebih asam larutan pH 3 dibanding larutan pH 6?',
        pasos: [{ texto: 'Selisih: $6 − 3 = 3$ satuan.' }, { texto: '$10³ = 1000$ kali lebih asam.' }],
      },
      preguntas: [
        { p: 'Berapa pH zat yang netral?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Zat dengan pH 2 bersifat…', o: ['Sangat asam', 'Netral', 'Sangat basa', 'Sedikit basa'], c: 0 },
        { p: 'Manakah yang termasuk basa?', o: ['Soda kue', 'Air jeruk lemon', 'Cuka', 'Minuman kola'], c: 0 },
        { p: 'pH 4 berapa kali lebih asam daripada pH 5?', o: ['10', '1', '2', '100'], c: 0, x: 'Setiap satuan pH adalah faktor 10.' },
        { p: 'Asam ditambah basa menghasilkan…', o: ['Garam dan air', 'Hanya gas', 'Logam', 'Gula'], c: 0 },
        { p: 'Ion apa yang dilepaskan asam dalam air?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'Untuk apa kertas lakmus?', o: ['Untuk mengetahui apakah sesuatu asam atau basa', 'Untuk mengukur suhu', 'Untuk menyaring air', 'Untuk menimbang zat'], c: 0 },
        { p: 'Kira-kira berapa pH asam lambung?', o: ['1 sampai 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Suhu dan kalor',
      teoria: [
        'Suhu mengukur seberapa kuat partikel suatu benda bergerak; kalor adalah energi yang mengalir dari benda panas ke benda dingin sampai keduanya sama (kesetimbangan termal). Kalor diukur dalam joule (J) atau kalori.',
        'Kalor berpindah dengan tiga cara: konduksi (lewat sentuhan, seperti sendok di dalam sup), konveksi (arus di zat cair dan gas, seperti air mendidih) dan radiasi (tanpa sentuhan, seperti panas Matahari).',
        'Untuk memanaskan sesuatu diperlukan $Q = m · c · ΔT$, dengan c kalor jenis. Kalor jenis air sangat tinggi (4,18 J/g·°C): air lambat panas dan lambat dingin, karena itu air membuat iklim pesisir lebih sejuk.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'Berapa energi yang diperlukan untuk memanaskan 200 g air dari 20 °C ke 70 °C?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'Apa yang diukur oleh suhu?', o: ['Seberapa kuat partikel bergerak', 'Energi total suatu benda', 'Berat suatu benda', 'Volume suatu gas'], c: 0 },
        { p: 'Ke arah mana kalor mengalir?', o: ['Dari benda panas ke benda dingin', 'Dari dingin ke panas', 'Selalu ke atas', 'Tidak mengalir'], c: 0 },
        { p: 'Bagaimana panas Matahari sampai ke Bumi?', o: ['Lewat radiasi', 'Lewat konduksi', 'Lewat konveksi', 'Lewat udara'], c: 0, x: 'Di antara Matahari dan Bumi ada ruang hampa: hanya radiasi yang bisa melintasinya.' },
        { p: 'Sendok logam menjadi panas di dalam sup karena…', o: ['Konduksi', 'Radiasi', 'Konveksi', 'Penguapan'], c: 0 },
        { p: 'Arus di dalam air mendidih adalah contoh…', o: ['Konveksi', 'Konduksi', 'Radiasi', 'Peleburan'], c: 0 },
        { p: 'Dalam satuan SI apa energi diukur?', o: ['Joule', 'Derajat Celsius', 'Watt', 'Newton'], c: 0 },
        { p: 'Mengapa air lambat panas?', o: ['Karena kalor jenisnya sangat tinggi', 'Karena bening', 'Karena ringan', 'Karena tidak menghantarkan kalor'], c: 0 },
        { p: 'Dua benda yang bersentuhan mencapai suhu yang sama. Apa namanya?', o: ['Kesetimbangan termal', 'Titik didih', 'Kalor laten', 'Radiasi'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Gelombang dan bunyi',
      teoria: [
        'Gelombang membawa energi dari satu tempat ke tempat lain tanpa membawa materi. Panjang gelombangnya (λ) adalah jarak antara dua puncak; frekuensinya (f) adalah berapa puncak yang lewat tiap detik, dalam hertz (Hz); dan cepat rambatnya mengikuti $v = f · λ$.',
        'Bunyi adalah gelombang mekanik: perlu medium (udara, air, benda padat) dan tidak merambat di ruang hampa. Di udara kecepatannya sekitar 340 m/s, dan lebih cepat di air dan benda padat.',
        'Frekuensi menentukan tinggi nada: rendah jika frekuensinya kecil, tinggi jika besar. Telinga manusia mendengar kira-kira dari 20 sampai 20.000 Hz; di bawahnya infrasonik dan di atasnya ultrasonik, yang dipakai kelelawar dan alat USG.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Berapa panjang gelombang bunyi 680 Hz di udara?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'Apa yang dibawa oleh gelombang?', o: ['Energi, tanpa membawa materi', 'Materi dari satu tempat ke tempat lain', 'Hanya cahaya', 'Hanya bunyi'], c: 0 },
        { p: 'Dalam satuan apa frekuensi diukur?', o: ['Hertz (Hz)', 'Meter', 'Desibel', 'Joule'], c: 0 },
        { p: 'Mengapa bunyi tidak terdengar di luar angkasa?', o: ['Karena di ruang hampa tidak ada medium yang bergetar', 'Karena sangat dingin', 'Karena cahaya menghalanginya', 'Karena terlalu cepat'], c: 0 },
        { p: 'Kira-kira berapa cepat rambat bunyi di udara?', o: ['340 m/s', '3 m/s', '300.000 km/s', '34.000 m/s'], c: 0 },
        { p: 'Bunyi bernada tinggi memiliki…', o: ['Frekuensi tinggi', 'Frekuensi rendah', 'Amplitudo nol', 'Panjang gelombang tak terhingga'], c: 0 },
        { p: 'Apa yang dipakai kelelawar untuk menentukan arah?', o: ['Ultrasonik', 'Infrasonik', 'Cahaya inframerah', 'Gelombang radio'], c: 0 },
        { p: 'Kira-kira berapa rentang pendengaran manusia?', o: ['Dari 20 sampai 20.000 Hz', 'Dari 1 sampai 10 Hz', 'Dari 20.000 sampai 100.000 Hz', 'Hanya 440 Hz'], c: 0 },
        { p: 'Jika frekuensi naik dan kecepatan tetap, panjang gelombang…', o: ['Berkurang', 'Bertambah', 'Tetap', 'Menjadi nol'], c: 0, x: 'Dalam $v = f · λ$, jika v tetap, f dan λ bergerak berlawanan arah.' },
      ],
    },
    'lab-luz': {
      titulo: 'Cahaya',
      teoria: [
        'Cahaya adalah gelombang elektromagnetik: tidak perlu medium dan di ruang hampa merambat sekitar 300.000 km/s, paling cepat dari apa pun. Cahaya Matahari butuh kira-kira 8 menit untuk sampai ke Bumi.',
        'Saat mengenai permukaan, cahaya dipantulkan (pada cermin, sudut pantul sama dengan sudut datang); saat berpindah dari satu medium ke medium lain, cahaya dibiaskan dan berubah arah, karena itu pensil di dalam air tampak patah. Lensa bekerja berdasarkan pembiasan.',
        'Cahaya putih mengandung semua warna: prisma atau tetes hujan menguraikannya menjadi pelangi. Kita melihat benda berwarna merah karena benda itu memantulkan merah dan menyerap warna lainnya. Di luar cahaya tampak ada inframerah dan ultraviolet.',
      ],
      ejemplo: {
        enunciado: 'Mengapa kaus hitam lebih panas di bawah matahari daripada kaus putih?',
        pasos: [{ texto: 'Kaus hitam menyerap hampir semua warna cahaya, dan energi itu berubah menjadi panas.' }, { texto: 'Kaus putih memantulkan hampir semua cahaya, jadi menyerap lebih sedikit energi.' }],
      },
      preguntas: [
        { p: 'Kira-kira berapa cepat rambat cahaya di ruang hampa?', o: ['300.000 km/s', '340 m/s', '300 km/s', '3000 km/jam'], c: 0 },
        { p: 'Berapa lama cahaya Matahari sampai ke Bumi?', o: ['Sekitar 8 menit', 'Seketika', 'Satu hari', 'Satu tahun'], c: 0 },
        { p: 'Mengapa pensil di dalam gelas air tampak patah?', o: ['Karena pembiasan', 'Karena pemantulan', 'Karena gema', 'Karena air membengkokkannya'], c: 0 },
        { p: 'Pada cermin datar, sudut pantul…', o: ['Sama dengan sudut datang', 'Dua kali sudut datang', 'Selalu 90°', 'Nol'], c: 0 },
        { p: 'Apa yang menguraikan cahaya putih menjadi warna-warna?', o: ['Prisma', 'Cermin datar', 'Selembar kertas', 'Magnet'], c: 0 },
        { p: 'Sebuah benda tampak merah karena…', o: ['Memantulkan merah dan menyerap warna lainnya', 'Menyerap merah', 'Selalu memancarkan cahaya merah', 'Benda itu panas'], c: 0 },
        { p: 'Radiasi tak terlihat apa yang menyebabkan kulit terbakar matahari?', o: ['Ultraviolet', 'Inframerah', 'Cahaya hijau', 'Bunyi'], c: 0 },
        { p: 'Apakah cahaya perlu medium untuk merambat?', o: ['Tidak, cahaya juga merambat di ruang hampa', 'Ya, perlu udara', 'Ya, perlu air', 'Hanya merambat di benda padat'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Semua yang kamu sentuh adalah materi. Di sini kamu melihat tersusun dari apa (atom), bagaimana unsur diurutkan, dan bagaimana wujudnya berubah: dasar dari seluruh kimia.',
      errores: [
        'Mencampuradukkan massa dan volume: keduanya dihubungkan oleh massa jenis, $ρ = m / V$.',
        'Mengira neutron yang menentukan unsur: yang menentukan adalah jumlah proton (Z).',
        'Mengira gas mulia mudah bereaksi: kulit terluarnya sudah penuh.',
      ],
      consejo: 'Letakkan tabel periodik di depanmu saat belajar dan cari setiap unsur yang muncul.',
    },
    movimiento: {
      intro: 'Kecepatan, gaya, dan energi menjelaskan segalanya, dari mobil yang mengerem sampai bola yang jatuh. Rumusnya sedikit, tetapi kamu harus tahu mana yang dipakai.',
      errores: [
        'Mencampur satuan (km/jam dengan m/s, gram dengan kilogram): ubah semuanya ke satuan SI sebelum menghitung.',
        'Lupa bahwa dalam $Ec = ½ · m · v²$ kecepatan dikuadratkan: dua kali lebih cepat berarti empat kali energi.',
        'Mencampuradukkan massa (kg) dengan berat (N): berat adalah $m · g$.',
      ],
      consejo: 'Sebelum menghitung, tulis data beserta satuannya dan yang dicari; lalu pilih rumus yang menghubungkannya.',
    },
    vida: {
      intro: 'Dari sel sampai DNA: bagaimana makhluk hidup bekerja dari dalam dan bagaimana sifat diturunkan dari orang tua ke anak.',
      errores: [
        'Mengira tumbuhan tidak bernapas: tumbuhan juga punya mitokondria.',
        'Mengira sifat dominan adalah yang paling umum di populasi.',
        'Mencampuradukkan gen, alel, dan kromosom: satu kromosom memuat banyak gen, dan tiap gen bisa punya beberapa alel.',
      ],
      consejo: 'Gambar papan Punnett di kertas untuk setiap persilangan: dengan melihatnya, hampir semua kesalahan terhindar.',
    },
    quimica: {
      intro: 'Dalam reaksi, atom-atom tersusun ulang menjadi zat baru. Di sini kamu belajar menyetarakan persamaan, menghitung atom dalam mol, dan mengukur keasaman dengan pH.',
      errores: [
        'Menyetarakan dengan mengubah angka indeks ($H₂O$ menjadi $H₂O₂$): yang boleh diubah hanya angka di depan.',
        'Lupa bahwa pH itu logaritmik: dari pH 3 ke pH 5 bukan dua kali, tetapi 100 kali.',
        'Memakai massa atom satu unsur alih-alih massa molar seluruh senyawa.',
      ],
      consejo: 'Saat menyetarakan, mulai dari unsur yang muncul di paling sedikit zat, dan sisakan oksigen dan hidrogen untuk terakhir.',
    },
    ondas: {
      intro: 'Kalor, bunyi, dan cahaya adalah energi yang bergerak. Di sini kamu melihat bagaimana kalor berpindah dari satu benda ke benda lain, bagaimana gelombang merambat, dan mengapa kita melihat warna.',
      errores: [
        'Menyamakan kalor dengan suhu: kalor adalah energi yang mengalir; suhu menunjukkan seberapa kuat partikel bergerak.',
        'Mengira bunyi merambat di ruang hampa: bunyi perlu medium; cahaya tidak.',
        'Lupa bahwa dalam $v = f · λ$, jika kecepatan tetap, frekuensi lebih tinggi berarti panjang gelombang lebih pendek.',
      ],
      consejo: 'Cari setiap gagasan di rumah: sendok di dalam sup, gema di lorong, pelangi di segelas air di bawah matahari.',
    },
  },
}
