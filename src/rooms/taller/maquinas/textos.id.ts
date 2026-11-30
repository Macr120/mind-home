import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Tuas',
      resumen: 'Batang kaku yang berputar pada titik tumpu. Tuas menukar gaya dengan jarak: kamu mendorong lebih ringan, tetapi lebih jauh.',
      puntos: [
        'Yang penting adalah lengannya: jarak dari titik tumpu ke tanganmu dan dari titik tumpu ke beban.',
        'Gaya × lengan kuasa = beban × lengan beban. Jika lenganmu dua kali lebih panjang, gaya yang diperlukan setengahnya.',
        'Jenis 1: titik tumpu di tengah (jungkat-jungkit). Jenis 2: beban di tengah (gerobak dorong). Jenis 3: kuasa di tengah (pinset): kehilangan gaya, tetapi menang kecepatan.',
        'Tidak ada yang gratis: gaya yang kamu hemat dibayar dengan jarak.',
      ],
      ejemplos: 'Jungkat-jungkit, gunting, gerobak dorong, pemecah kemiri, pembuka botol, pinset, lengan bawahmu.',
    },
    plano: {
      nombre: 'Bidang miring',
      resumen: 'Sebuah landaian: mendorong benda menaiki lereng butuh gaya lebih kecil daripada mengangkatnya lurus, tetapi jalannya lebih panjang.',
      puntos: [
        'Tanpa gesekan, gayanya adalah berat dikali sinus sudut: makin landai, makin kecil gayanya.',
        'Landaian lebih panjang dari tingginya: keuntungan mekanisnya panjang ÷ tinggi.',
        'Usaha (gaya × jarak) sama dengan atau tanpa landaian: kamu hanya membaginya ke lebih banyak meter.',
      ],
      ejemplos: 'Landaian kursi roda, jalan berkelok di pegunungan, papan miring truk pindahan.',
    },
    poleas: {
      nombre: 'Katrol',
      resumen: 'Roda dengan tali. Katrol tetap hanya mengubah arah gaya; katrol bergerak membaginya ke beberapa bagian tali.',
      puntos: [
        'Hitung bagian tali yang menahan beban: gayanya terbagi di antara mereka.',
        'Dengan 4 bagian tali, kamu mengangkat 80 kg dengan gaya 20 kg.',
        'Harganya: untuk menaikkan beban 1 m, kamu menarik tali sepanjang jumlah bagiannya dalam meter.',
      ],
      ejemplos: 'Derek bangunan, lift, tiang kapal layar, jemuran, dan sumur timba.',
    },
    ruedaEje: {
      nombre: 'Roda dan poros',
      resumen: 'Roda besar yang menempel pada poros tipis dan berputar bersama. Memutar roda dengan gaya kecil menghasilkan gaya besar di poros.',
      puntos: [
        'Ini tuas yang berputar: jari-jari roda adalah lengan kuasa, jari-jari poros adalah lengan beban.',
        'Keuntungan mekanis = jari-jari roda ÷ jari-jari poros.',
        'Sebaliknya (memutar poros untuk menggerakkan roda) menghasilkan kecepatan: begitulah roda mobil bekerja.',
      ],
      ejemplos: 'Setir mobil, kenop pintu, obeng, kerekan sumur, kincir.',
    },
    tornillo: {
      nombre: 'Sekrup',
      resumen: 'Bidang miring yang dililitkan pada silinder. Setiap putaran memajukannya sedikit: kisar ulir.',
      puntos: [
        'Dalam satu putaran tanganmu menempuh satu lingkaran penuh (2π × lengan), sedangkan sekrup hanya maju satu kisar.',
        'Keuntungan mekanis = 2π × lengan ÷ kisar: dengan lengan 20 cm dan kisar 2 mm, gaya berlipat lebih dari 600 kali.',
        'Gesekan nyata memakan sebagian besar, dan karena itu sekrup tidak lepas sendiri.',
      ],
      ejemplos: 'Mesin pres dan ragum, dongkrak mobil, tutup stoples, pembuka gabus, sekrup kayu.',
    },
    cuna: {
      nombre: 'Baji',
      resumen: 'Dua bidang miring yang saling membelakangi. Baji mengubah pukulan ke bawah menjadi gaya ke samping yang membelah atau memotong.',
      puntos: [
        'Makin tajam (sudut kecil), makin besar gaya ke samping untuk pukulan yang sama.',
        'Sebagai gantinya, baji harus masuk lebih dalam untuk membuka sama lebarnya.',
        'Keuntungan mekanis ≈ panjang ÷ tebal baji.',
      ],
      ejemplos: 'Kapak, pisau, pahat, paku, ganjal pintu, haluan kapal.',
    },
    engranajes: {
      nombre: 'Roda gigi',
      resumen: 'Roda bergerigi yang saling mendorong gigi demi gigi. Meneruskan putaran dan mengubah kecepatan, gaya, dan arahnya.',
      puntos: [
        'Dua roda gigi yang bersinggungan berputar berlawanan arah.',
        'Rasio = gigi roda yang digerakkan ÷ gigi roda penggerak: dari 12 ke 36 gigi, putarannya 3 kali lebih lambat dengan gaya (torsi) 3 kali lebih besar.',
        'Dalam dua tingkat, rasionya dikalikan: 3 × 3 = 9 kali lebih lambat.',
        'Roda gigi pada poros yang sama berputar bersama: begitulah tingkat-tingkat disambung.',
      ],
      ejemplos: 'Jam, mikser, girboks, bor, kincir angin.',
    },
    banda: {
      nombre: 'Transmisi sabuk',
      resumen: 'Dua puli yang dihubungkan sabuk. Meneruskan putaran ke poros yang jauh, ke arah yang sama.',
      puntos: [
        'Sabuk bergerak sama cepat di kedua puli, jadi puli kecil berputar lebih banyak.',
        'Rasio = jari-jari puli yang digerakkan ÷ jari-jari puli penggerak.',
        'Jika beban macet, sabuk selip alih-alih merusak sesuatu.',
      ],
      ejemplos: 'Mesin cuci, mesin mobil (sabuk alternator), kipas industri, mesin bubut.',
    },
    piston: {
      nombre: 'Batang penghubung dan piston',
      resumen: 'Batang penghubung menyambungkan poros engkol yang berputar dengan piston yang naik-turun. Mengubah putaran menjadi gerak bolak-balik, atau sebaliknya.',
      puntos: [
        'Setiap putaran, piston menempuh dua kali jari-jari engkol: itulah langkahnya.',
        'Di mesin, ledakan mendorong piston dan batang penghubung memutar poros engkol.',
        'Roda gila yang berat menyimpan momentum untuk melewati titik mati (atas dan bawah).',
      ],
      ejemplos: 'Mesin mobil dan motor, kompresor, mesin jahit, lokomotif uap.',
    },
    leva: {
      nombre: 'Nok',
      resumen: 'Bagian berbentuk khusus (di sini cakram eksentrik) yang saat berputar mendorong pengikut naik-turun.',
      puntos: [
        'Bentuk nok menentukan gerakan: kapan naik, seberapa tinggi, dan berapa lama bertahan.',
        'Dengan cakram eksentrik, pengikut naik-turun sebesar dua kali eksentrisitasnya.',
        'Di mesin, nok membuka dan menutup katup tepat pada waktunya.',
      ],
      ejemplos: 'Poros nok mesin, mainan mekanis (automata), kotak musik, mesin jahit.',
    },
    bicicleta: {
      nombre: 'Sepeda',
      resumen: 'Kakimu memutar pedal; gir depan yang besar meneruskan putaran lewat rantai ke gir kecil di roda belakang.',
      puntos: [
        'Gir depan 44 dan gir belakang 16: tiap kayuhan memberi 44 ÷ 16 = 2,75 putaran roda.',
        'Dengan 60 kayuhan per menit dan roda 68 cm, kamu melaju sekitar 21 km/jam.',
        'Perpindahan gigi memasang gir lebih besar untuk menanjak (lebih bertenaga) atau lebih kecil untuk melaju cepat.',
        'Rangka segitiga kaku dan ringan.',
      ],
      ejemplos: 'Coba di perakit: ubah gigi gir belakang dan lihat bagaimana putaran dan kecepatan berubah.',
    },
    moto: {
      nombre: 'Sepeda motor',
      resumen: 'Mesin piston memutar poros engkol; rantai membawa putaran itu ke roda belakang.',
      puntos: [
        'Piston naik-turun; batang penghubung mengubah gerakan itu menjadi putaran poros engkol.',
        'Mesin berputar sangat cepat (di sini 1500 rpm) dengan gaya kecil: rantai dari 15 ke 45 gigi menurunkannya 3 kali.',
        'Motor sungguhan juga punya girboks dan kopling di antara mesin dan rantai.',
        'Animasinya gerak lambat: pada kecepatan nyata, piston tidak akan terlihat.',
      ],
      ejemplos: 'Sepeda motor, skuter, ATV, dan mesin pemotong rumput memakai gagasan yang sama.',
    },
  },
  retos: {
    girar: {
      titulo: "Putaran pertama",
      objetivo: "Buat roda gigi besar berputar.",
      pista: "Pilih «Motor» lalu ketuk roda giginya: motor terpasang di poros yang sama dan memutarnya.",
      aprendiste: "Semua yang ada di poros yang sama berputar bersama dengan kecepatan sama. Karena itu motor tidak perlu menyentuh roda gigi dari luar.",
    },
    loco: {
      titulo: "Roda gigi perantara",
      objetivo: "Buat roda gigi kanan berputar ke arah yang SAMA dengan motor, hanya dengan roda gigi.",
      pista: "Dua roda gigi yang bertautan berputar berlawanan. Bagaimana kalau kamu taruh satu lagi di tengah? Yang 24 gigi pas sekali.",
      aprendiste: "Setiap roda gigi membalik arah: dengan satu di tengah (\"perantara\"), yang terakhir berputar seperti yang pertama, dan ukurannya tidak mengubah kecepatan akhir.",
    },
    lento: {
      titulo: "Lebih lambat",
      objetivo: "Motor berputar 60 kali per menit. Buat satu bagian berputar 20, tanpa mengubah motornya.",
      pista: "Kecepatan dibagi rasio gigi: dari 12 ke 36 gigi berarti 3 kali lebih lambat.",
      aprendiste: "Rasio = gigi yang digerakkan ÷ gigi penggerak. Roda gigi besar yang digerakkan roda gigi kecil berputar lebih lambat.",
    },
    fuerza: {
      titulo: "Gaya ×5",
      objetivo: "Buat satu bagian dengan gaya setidaknya 5 kali gaya motor.",
      pista: "Yang hilang dari kecepatan menjadi gaya: cari rasio 5 (10 gigi lawan 50).",
      aprendiste: "Kecepatan dan gaya saling bertukar: 5 kali lebih lambat berarti 5 kali lebih kuat. Begitulah motor kecil mengangkat beban berat.",
    },
    rapido: {
      titulo: "Kecepatan penuh",
      objetivo: "Hanya dengan engkol 30 putaran per menit, buat sesuatu berputar 240 atau lebih.",
      pista: "Sekarang kebalikannya: roda gigi besar memutar yang kecil. 48 dibagi 6 berarti 8 kali lebih cepat.",
      aprendiste: "Roda gigi besar yang memutar yang kecil melipatgandakan kecepatan dan membagi gaya: begitulah pengocok tangan dan gir depan sepeda bekerja.",
    },
    banda: {
      titulo: "Transmisi jarak jauh",
      objetivo: "Bawa putaran motor ke puli besar yang berjarak 60 cm, dan buat berputar 30 kali per menit.",
      pista: "Ketuk puli kecil, «Sambung dengan: Sabuk», lalu puli besar.",
      aprendiste: "Sabuk membawa putaran jauh tanpa membaliknya. Jari-jarinya menentukan rasio: dari 5 ke 15 cm berarti 3 kali lebih lambat.",
    },
    reloj: {
      titulo: "Seperti jam",
      objetivo: "Dengan motor 60 putaran per menit, buat satu bagian berputar 5: dua belas kali lebih lambat.",
      pista: "Satu pasang saja tidak cukup (paling banyak 60 ÷ 6 = 10). Pasang roda gigi kecil di poros roda gigi besar dan buat tingkat kedua: 3 × 4 = 12.",
      aprendiste: "Tingkat-tingkat itu saling dikalikan. Jarum jam bergerak 12 kali lebih lambat satu sama lain berkat rangkaian roda gigi pada poros bersama.",
    },
    montana: {
      titulo: "Sepeda gunung",
      objetivo: "Siapkan sepeda untuk menanjak: roda harus berputar SATU kali (atau kurang) per kayuhan.",
      pista: "Ketuk gir roda belakang dan tambah giginya sampai sama dengan gir depan, atau kurangi gigi gir depan.",
      aprendiste: "Dengan gir belakang besar, mengayuh terasa ringan tetapi majunya sedikit: karena itu gigi tanjakan memakai gir terbesar.",
    },
    carreras: {
      titulo: "Sepeda balap",
      objetivo: "Capai 35 km/jam tanpa mengayuh lebih cepat dari 60 putaran per menit.",
      pista: "Lebih banyak gigi di depan atau lebih sedikit di belakang. Ukuran roda juga berpengaruh.",
      aprendiste: "Kecepatan = putaran pedal × rasio × ukuran roda. Sepeda jalan raya memakai gir depan besar dan gir belakang kecil.",
    },
    helice: {
      titulo: "Baling-baling engkol",
      objetivo: "Dengan engkol 30 putaran per menit, putar baling-baling 600 atau lebih.",
      pista: "Butuh ×20, lebih dari yang bisa diberi satu pasang. Dua tingkat ×5 (40 ke 8 gigi) memberi ×25; lalu pindahkan baling-baling ke poros terakhir.",
      aprendiste: "Melipatgandakan bertingkat mengubah putaran lambat dan kuat menjadi cepat dan lemah, seperti pisau blender atau generator engkol.",
    },
  },
  piezas: {
    motor: ['Motor', 'Memberi putaran: kamu memilih putaran per menit dan arahnya.'],
    manivela: ['Engkol atau pedal', 'Lengan yang diputar dengan tangan atau kaki. Juga menggerakkan rangkaian.'],
    engranaje: ['Roda gigi', 'Roda bergerigi. Bersinggungan dengan roda lain di lapisannya jika tepinya bersentuhan, dan berputar berlawanan.'],
    catarina: ['Gir rantai', 'Roda bergerigi untuk rantai, seperti gir depan dan belakang sepeda.'],
    polea: ['Puli', 'Roda beralur untuk sabuk.'],
    rueda: ['Roda', 'Roda berban. Bisa memakai sabuk atau bertumpu di tanah bersama roda lain.'],
    piston: ['Batang penghubung dan piston', 'Mengubah putaran porosnya menjadi gerak naik-turun.'],
    leva: ['Nok', 'Cakram eksentrik yang mendorong pengikut naik-turun.'],
    helice: ['Baling-baling', 'Bilah yang mendorong udara saat berputar.'],
    barra: ['Batang', 'Bagian tetap untuk rangka atau struktur. Tidak berputar.'],
  },
  enlaces: {
    cadena: ['Rantai', 'Menyambung dua gir: keduanya berputar searah, rasionya menurut jumlah giginya.'],
    banda: ['Sabuk', 'Menyambung dua puli atau roda: keduanya berputar searah, rasionya menurut jari-jarinya.'],
    suelo: ['Tanah', 'Dua roda di tanah yang sama melaju bersama, seperti roda sepeda.'],
  },
}
