import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Materi',
    movimiento: 'Gerak dan energi',
    vida: 'Kehidupan',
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
      ],
    },
  },
}
