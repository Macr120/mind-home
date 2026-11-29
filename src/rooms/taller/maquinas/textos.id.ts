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
