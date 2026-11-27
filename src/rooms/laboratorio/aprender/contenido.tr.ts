import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Madde',
    movimiento: 'Hareket ve enerji',
    vida: 'Yaşam',
    quimica: 'Kimyasal tepkimeler',
    ondas: 'Isı, dalgalar ve ışık',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Maddenin halleri ve yoğunluk',
      teoria: [
        'Yer kaplayan ve kütlesi olan her şey maddedir. En yaygın halleri katı (belirli şekil ve hacim), sıvı (belirli hacim, kabın şeklini alır) ve gazdır (ne şekli ne hacmi belirli). Plazma dördüncü haldir; yıldızlar plazmadır.',
        'Hal değişimleri sıcaklık ve basınca bağlıdır: erime (katıdan sıvıya), buharlaşma (sıvıdan gaza), yoğuşma (gazdan sıvıya), donma ve süblimleşme (sıvıya uğramadan katıdan gaza).',
        'Yoğunluk bir hacme ne kadar kütle sığdığını söyler: $ρ = m / V$. Suyun yoğunluğu 1 g/cm³’tür; sudan az yoğun olan yüzer.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: '54 g’lık bir blok 20 cm³ yer kaplıyor. Yoğunluğu nedir?',
        pasos: [{ texto: 'Kütleyi hacme böl: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: bu alüminyumdur ve suda batar.' }],
      },
      preguntas: [
        { p: 'Katının sıvıya uğramadan gaza dönüşmesine ne denir?', o: ['Süblimleşme', 'Erime', 'Yoğuşma', 'Buharlaşma'], c: 0, x: 'Kuru buz (katı CO₂) oda sıcaklığında süblimleşir.' },
        { p: 'Hangi halin hacmi belirlidir ama kabın şeklini alır?', o: ['Sıvı', 'Katı', 'Gaz', 'Plazma'], c: 0 },
        { p: 'Yoğunluğu 0.8 g/cm³ olan bir cisim suya konursa…', o: ['Yüzer', 'Batar', 'Ortada kalır', 'Çözünür'], c: 0, x: 'Sudan (1 g/cm³) az yoğun olduğu için yüzer.' },
        { p: 'Gazın sıvıya dönüşmesine ne denir?', o: ['Yoğuşma', 'Süblimleşme', 'Erime', 'Donma'], c: 0, x: 'Soğuk bardağın üzerindeki damlalar böyle oluşur.' },
        { p: 'Deniz seviyesinde su kaç derecede kaynar?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 Fahrenheit derecesidir, Celsius değil.' },
      ],
    },
    'lab-atomo': {
      titulo: 'Atom',
      teoria: [
        'Atomun minicik bir çekirdeği vardır; içinde protonlar (pozitif yük) ve nötronlar (yüksüz) bulunur, çevresinde ise çok daha hafif elektronlardan (negatif yük) bir bulut vardır.',
        'Proton sayısı atom numarasıdır (Z) ve elementi belirler: 6 protonlu her atom karbondur. Nötron sayısı değişirse aynı elementin izotopudur; elektron alır ya da verirse iyondur.',
        'Kütle numarası (A) proton ile nötronun toplamıdır: $nötron = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'Karbon-14’ün Z değeri 6’dır. Kaç nötronu vardır?',
        pasos: [{ texto: 'Kütle numarası 14’tür.' }, { texto: '$N = 14 − 6 = 8$ nötron.' }],
      },
      preguntas: [
        { p: 'Bir atomun hangi element olduğunu hangi parçacık belirler?', o: ['Proton', 'Nötron', 'Elektron', 'Foton'], c: 0, x: 'Sayıları atom numarası Z’dir.' },
        { p: 'Elektronun yükü nedir?', o: ['Negatif', 'Pozitif', 'Yüksüz', 'Elemente göre değişir'], c: 0 },
        { p: 'Proton sayısı aynı, nötron sayısı farklı iki atom…', o: ['İzotoptur', 'İyondur', 'Moleküldür', 'Farklı elementtir'], c: 0 },
        { p: 'A = 23 ve Z = 11 olan bir atomun … nötronu vardır', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. Bu sodyumdur.' },
        { p: 'Bir elektron kaybeden atom…', o: ['Pozitif yüklü olur (katyon)', 'Negatif yüklü olur (anyon)', 'Nötr kalır', 'Başka bir elemente dönüşür'], c: 0 },
        { p: 'Atomun kütlesinin neredeyse tamamı nerededir?', o: ['Çekirdekte', 'Elektronlarda', 'Boşlukta', 'Eşit dağılmış'], c: 0 },
        { p: 'Nötronun yükü nedir?', o: ['Yüksüzdür', 'Pozitif', 'Negatif', 'Çift pozitif'], c: 0 },
        { p: 'Karbonun Z’si 6’dır. Nötr atomun kaç elektronu vardır?', o: ['6', '12', '3', '0'], c: 0, x: 'Nötr bir atomda proton sayısı kadar elektron vardır.' },
      ],
    },
    'lab-tabla': {
      titulo: 'Periyodik tablo ve bağlar',
      teoria: [
        'Periyodik tablo elementleri atom numarasına göre sıralar. Satırlar periyot, sütunlar gruptur: aynı gruptaki elementler dış katmanlarında aynı sayıda elektron taşıdıkları için benzer davranır.',
        'Solda metaller (parlak, iletken), sağda ametaller, son sütunda ise neredeyse hiç tepkimeye girmeyen soy gazlar vardır.',
        'Atomlar dış katmanlarını tamamlamak için bağ kurar: iyonik bağda biri diğerine elektron verir (tuz: NaCl); kovalent bağda elektronları paylaşırlar (su: H₂O); metalik bağda bir elektron denizi oluştururlar.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: 'Su molekülünde (H₂O) hangi bağ vardır?',
        pasos: [{ texto: 'Hidrojen ve oksijen ametaldir: biri vermez, paylaşırlar.' }, { texto: 'Kovalent bağdır.' }],
      },
      preguntas: [
        { p: 'Aynı gruptaki elementlerin ortak noktası nedir?', o: ['Dış katman elektronları', 'Aynı kütle', 'Aynı nötron sayısı', 'Aynı keşif yılı'], c: 0 },
        { p: 'Hangisi bir soy gazdır?', o: ['Neon', 'Oksijen', 'Azot', 'Klor'], c: 0 },
        { p: 'Demirin sembolü nedir?', o: ['Fe', 'D', 'Ir', 'De'], c: 0, x: 'Latince ferrum sözcüğünden gelir.' },
        { p: 'Sofra tuzunda (NaCl) bağ…', o: ['İyoniktir', 'Kovalenttir', 'Metaliktir', 'Hidrojen bağıdır'], c: 0, x: 'Sodyum klora bir elektron verir.' },
        { p: 'Periyodik tabloda metaller nerededir?', o: ['Çoğunlukla solda ve ortada', 'Yalnızca son sütunda', 'Yalnızca sağ üstte', 'Düzensiz dağılmış'], c: 0 },
        { p: 'Periyodik tabloda O hangi elementtir?', o: ['Oksijen', 'Altın', 'Osmiyum', 'Ozon'], c: 0 },
        { p: 'Suda ($H₂O$) atomlar nasıl bağlanır?', o: ['Elektron paylaşarak (kovalent bağ)', 'Elektronlarını tamamen vererek', 'Bağlı değildir', 'Metalik bağla'], c: 0 },
        { p: 'İlk modern periyodik tabloyu kim düzenledi?', o: ['Mendeleyev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Hız ve ivme',
      teoria: [
        'Ortalama hız, alınan yolun geçen süreye bölümüdür: $v = d / t$. SI biriminde saniyede metre (m/s) ile ölçülür; 1 m/s, 3.6 km/sa’tir.',
        'İvme, hızın her saniye ne kadar değiştiğidir: $a = Δv / t$, birimi m/s². Fren yapmak da ivmelenmektir, yalnızca işareti eksidir.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Bir koşucu 100 m’yi 12.5 saniyede koşuyor. Ortalama hızı nedir?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, yani $8 · 3.6 = 28.8$ km/sa.' }],
      },
      preguntas: [
        { p: '10 m/s kaç km/sa eder?', o: ['36 km/sa', '10 km/sa', '100 km/sa', '3.6 km/sa'], c: 0, x: '3.6 ile çarpılır.' },
        { p: 'Bir araba 4 saniyede 0’dan 20 m/s’ye çıkıyor. İvmesi?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: 'İvme hangi birimle ölçülür?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'Hız değişmiyorsa ivme…', o: ['Sıfırdır', 'Hıza eşittir', 'Negatiftir', 'Sonsuzdur'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Kuvvetler ve Newton yasaları',
      teoria: [
        'Birinci yasa (eylemsizlik): Bir cisim, onu itecek bir şey olmadıkça durur ya da sabit hızla düz gider.',
        'İkinci yasa: Net kuvvet kütle çarpı ivmedir, $F = m · a$, birimi newton (N). Aynı kuvvetle daha ağır olan daha az hızlanır.',
        'Üçüncü yasa: Her etkiye eşit ve zıt bir tepki vardır. Ağırlık, Dünya’nın seni çektiği kuvvettir: $G = m · g$, burada $g ≈ 9.8$ m/s².',
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: '50 kg’ı 2 m/s² ile hızlandırmak için ne kadar kuvvet gerekir?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Bir kayıktan iskeleye atladığında kayık uzaklaşır. Bu hangi yasadır?', o: ['Üçüncü (etki-tepki)', 'Birinci (eylemsizlik)', 'İkinci (F = m · a)', 'Kütle çekim yasası'], c: 0 },
        { p: 'Otobüs fren yapınca öne savrulmanın nedeni…', o: ['Eylemsizlik', 'Koltuğun tepkisi', 'Yer çekimi', 'Hava sürtünmesi'], c: 0 },
        { p: '10 kg’lık bir kütle Dünya’da kaç newton gelir?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'G = 10 · 9.8 = 98 N.' },
        { p: 'Aynı kuvvette kütleyi iki katına çıkarırsan ivme…', o: ['Yarıya iner', 'İki katına çıkar', 'Değişmez', 'Dört katına çıkar'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Enerji ve korunumu',
      teoria: [
        'Enerji iş yapabilme yeteneğidir ve jul (J) ile ölçülür. Kinetik enerji hareketin enerjisidir, $Ec = ½ · m · v²$; yer çekimi potansiyel enerjisi yüksekliğin enerjisidir, $Ep = m · g · h$.',
        'Enerji yoktan var edilmez, var olan yok edilemez: dönüşür. Düşen bir top potansiyel enerjiyi kinetiğe çevirir; durduğunda bir kısmı sürtünmeyle ısıya dönüşür.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: '3 m/s hızla giden 2 kg’lık bir topun kinetik enerjisi nedir?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'Hız iki katına çıkarsa kinetik enerji…', o: ['Dört katına çıkar', 'İki katına çıkar', 'Değişmez', 'Yarıya iner'], c: 0, x: 'Hızın karesiyle değişir: 2² = 4.' },
        { p: 'Sıçramasının en yüksek noktasında bir top en çok … enerjiye sahiptir', o: ['Potansiyel', 'Kinetik', 'Kimyasal', 'Nükleer'], c: 0 },
        { p: 'Enerji hangi birimle ölçülür?', o: ['Jul (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: 'Watt saniye başına enerjidir: güç.' },
        { p: 'Bir güneş paneli enerjiyi…', o: ['Işıktan elektriğe çevirir', 'Elektrikten ışığa çevirir', 'Kimyasaldan ısıya çevirir', 'Kinetikten potansiyele çevirir'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'Hücre',
      teoria: [
        'Hücre, yaşamın en küçük birimidir. Prokaryotların (bakteriler) çekirdeği yoktur; ökaryotlar (hayvanlar, bitkiler, mantarlar) DNA’larını bir çekirdekte saklar.',
        'Temel kısımlar: zar neyin girip çıkacağını denetler; mitokondriler hücresel solunumla enerji üretir; ribozomlar protein yapar. Bitki hücrelerinde ayrıca hücre duvarı ve fotosentezin gerçekleştiği kloroplastlar bulunur.',
      ],
      formula: '6CO₂ + 6H₂O + ışık → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Bir yaprak hücresini kas hücresinden ayıran organel hangisidir?',
        pasos: [{ texto: 'Yaprak fotosentez yapar, kas yapmaz.' }, { texto: 'Kloroplastlar (ve hücre duvarı).' }],
      },
      preguntas: [
        { p: 'Hücrenin enerjisinin çoğunu hangi organel üretir?', o: ['Mitokondri', 'Ribozom', 'Çekirdek', 'Koful'], c: 0 },
        { p: 'Hangi hücrelerin çekirdeği YOKTUR?', o: ['Prokaryotlar (bakteriler)', 'Bitki hücreleri', 'Mantar hücreleri', 'Nöronlar'], c: 0 },
        { p: 'Fotosentez nerede gerçekleşir?', o: ['Kloroplastlarda', 'Mitokondrilerde', 'Çekirdekte', 'Zarda'], c: 0 },
        { p: 'Ribozomlar ne üretir?', o: ['Protein', 'Şeker', 'DNA', 'Yağ'], c: 0 },
        { p: 'Bitkiler fotosentezde hangi gazı salar?', o: ['Oksijen', 'Karbondioksit', 'Azot', 'Metan'], c: 0 },
        { p: 'Hücreye neyin girip çıkacağını hangi yapı denetler?', o: ['Zar', 'Çekirdek', 'Ribozom', 'Mitokondri'], c: 0 },
        { p: 'Bitki hücrelerinde olup hayvan hücrelerinde olmayan nedir?', o: ['Hücre duvarı ve kloroplastlar', 'Çekirdek', 'Zar', 'Mitokondriler'], c: 0 },
        { p: 'Ökaryot bir hücre DNA’sını nerede saklar?', o: ['Çekirdekte', 'Hücre duvarında', 'Ribozomlarda', 'Hücrenin dışında'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, genler ve kalıtım',
      teoria: [
        'DNA, “harfleri” dört baz olan bir çift sarmaldır: adenin (A), timin (T), sitozin (C) ve guanin (G). A her zaman T ile, C de G ile eşleşir.',
        'Gen, bir proteinin tarifini taşıyan DNA parçasıdır. Herkes her genin iki kopyasını (alel) alır, biri anneden biri babadan; baskın alel tek kopyayla bile görünür, çekinik alel ise ancak iki kopyayla.',
        'Mutasyonlar DNA’yı değiştirir; doğal seçilim hayatta kalmaya ve üremeye yardım edenleri kayırır ve türler böyle evrimleşir.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'ATGC’nin tamamlayıcı zinciri hangisidir?',
        pasos: [{ texto: 'A ile T, T ile A, G ile C, C ile G.' }, { texto: 'Tamamlayıcı zincir TACG’dir.' }],
      },
      preguntas: [
        { p: 'Adenin (A) hangi bazla eşleşir?', o: ['Timin (T)', 'Guanin (G)', 'Sitozin (C)', 'Adenin (A)'], c: 0 },
        { p: 'Gen nedir?', o: ['Bir proteinin tarifini taşıyan DNA parçası', 'Bir hücre türü', 'Bir organel', 'Kalıtsal bir hastalık'], c: 0 },
        { p: 'Ebeveynlerin ikisi de Aa ise aa bir çocuk olma olasılığı nedir?', o: ['%25', '%50', '%75', '%0'], c: 0, x: 'Dört olasılıktan (AA, Aa, aA, aa) yalnızca biri aa’dır.' },
        { p: 'Doğal seçilimle evrimi kim önerdi?', o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: 'Mendel kalıtım yasalarını buldu.' },
        { p: 'DNA molekülünün şekli nedir?', o: ['Çift sarmal', 'Küre', 'Tek düz zincir', 'Halka'], c: 0 },
        { p: 'DNA’nın «alfabesini» kaç farklı baz oluşturur?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'Mutasyon nedir?', o: ['DNA’daki bir değişiklik', 'Bir hücre türü', 'Bir protein', 'Bir organ'], c: 0 },
        { p: 'Baskın bir alel…', o: ['Tek bir kopyayla bile kendini gösterir', 'Görünmek için iki kopyaya ihtiyaç duyar', 'Hiç görünmez', 'Yalnızca dedelerde ortaya çıkar'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Tepkimeler ve kimyasal denklemler',
      teoria: [
        'Kimyasal bir tepkimede bazı maddeler (girenler) farklı özellikte başka maddelere (ürünler) dönüşür: bağlar kopar, yenileri oluşur. İşaretleri renk değişimi, gaz kabarcıkları, ısı, ışık ya da ortaya çıkan bir katıdır (çökelti).',
        'Kütlenin korunumu yasası (Lavoisier), atomların yoktan var olmadığını ya da yok olmadığını, yalnızca yeniden düzenlendiğini söyler. Bu yüzden kimyasal denklem denkleştirilir: her iki tarafta her elementten aynı sayıda atom bulunur, $2H₂ + O₂ → 2H₂O$ örneğindeki gibi.',
        'Yaygın türler: sentez ($A + B → AB$), ayrışma ($AB → A + B$), yanma (oksijenle, enerji açığa çıkarır) ve yer değiştirme. Ekzotermik tepkimeler ısı verir; endotermik tepkimeler ısı alır.',
      ],
      formula: 'girenlerin kütlesi = ürünlerin kütlesi',
      ejemplo: {
        enunciado: 'Metanın yanmasını denkleştir: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Karbon: her tarafta 1, tamam.' }, { texto: 'Hidrojen: solda 4; suyun önüne 2 koy: $2H₂O$.' }, { texto: 'Oksijen: şimdi sağda 4 var; $O₂$’nin önüne 2 koy: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'Kütlenin korunumu yasası ne der?', o: ['Girenlerin kütlesi ürünlerinkine eşittir', 'Isıtınca kütle artar', 'Atomlar tepkimede yok olur', 'Gazların kütlesi yoktur'], c: 0 },
        { p: 'Bunlardan hangisi kimyasal bir değişimdir?', o: ['Kâğıt yakmak', 'Buz eritmek', 'Bardak kırmak', 'Şekeri suda çözmek'], c: 0, x: 'Yanmada yeni maddeler oluşur: karbondioksit, su ve kül.' },
        { p: '$2H₂ + O₂ → 2H₂O$ denkleminde her tarafta kaç hidrojen atomu var?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Isı veren bir tepkime…', o: ['Ekzotermiktir', 'Endotermiktir', 'Nötrdür', 'Tersinirdir'], c: 0 },
        { p: '$AB → A + B$ hangi tür tepkimedir?', o: ['Ayrışma', 'Sentez', 'Yanma', 'Nötrleşme'], c: 0 },
        { p: 'Her yanmanın neye ihtiyacı vardır?', o: ['Oksijene', 'Suya', 'Işığa', 'Demire'], c: 0 },
        { p: 'Hangi işaret kimyasal bir tepkime olduğunu gösterir?', o: ['Önceden olmayan bir gaz çıkması', 'Suyun donması', 'Bir cismin yer değiştirmesi', 'Şekerin çözünmesi'], c: 0 },
        { p: 'Kütlenin korunumu yasasını kim ortaya koydu?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendeleyev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'Mol ve mol kütlesi',
      teoria: [
        'Atomlar o kadar küçüktür ki paket paket sayılır: bir mol $6.022 × 10²³$ tanecik demektir (Avogadro sayısı), tıpkı bir düzinenin 12 olması gibi.',
        'Mol kütlesi (M), bir molün g/mol cinsinden kütlesidir; tablodaki atom kütleleri toplanarak bulunur: H = 1, C = 12, O = 16; yani $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Gramdan mole geçmek için mol kütlesine bölünür: $n = m / M$. Kimyasal bir «tarif» için ne kadar madde gerektiği böyle hesaplanır.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: '88 g $CO₂$’de kaç mol vardır?',
        pasos: [{ texto: 'Mol kütlesi: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Bir molde kaç tanecik vardır?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Suyun ($H₂O$) mol kütlesi nedir?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (hidrojen) + 16 (oksijen) = 18.' },
        { p: '$CO₂$’nin mol kütlesi nedir?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Gramdan mole hangi formülle geçilir?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Karbonun yaklaşık atom kütlesi nedir?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Herhangi bir maddenin bir molü…', o: ['Aynı sayıda tanecik içerir', 'Aynı kütleye sahiptir', 'Hep aynı hacimdedir', 'Bir gramdır'], c: 0 },
        { p: 'Bir mol oksijen gazı ($O₂$) kaç gramdır?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: '6.022 × 10²³ sayısının adı nedir?', o: ['Avogadro sayısı', 'Planck sabiti', 'Altın oran', 'Atom numarası'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Asitler, bazlar ve pH',
      teoria: [
        'Asitler (limon, sirke, mide asidi) suda $H⁺$ iyonları verir ve ekşidir; bazlar (sabun, karbonat, çamaşır suyu) bunları tutar, dokununca kaygandır ve acıdır.',
        'pH, asitliği 0’dan 14’e ölçer: 7’nin altı asidik, 7 nötr (saf su), 7’nin üstü baziktir. Ölçek logaritmiktir: her bir birim aşağısı 10 kat daha asidiktir.',
        'Bir asit ile bir baz birbirini nötrleştirir ve tuz ile su oluşur: $HCl + NaOH → NaCl + H₂O$. Turnusol kâğıdı ya da kırmızı lahana suyu gibi göstergeler pH’a göre renk değiştirir.',
      ],
      formula: 'kaç kat daha asidik = 10^(pH farkı)',
      ejemplo: {
        enunciado: 'pH 3 olan bir çözelti, pH 6 olandan kaç kat daha asidiktir?',
        pasos: [{ texto: 'Fark: $6 − 3 = 3$ birim.' }, { texto: '$10³ = 1000$ kat daha asidik.' }],
      },
      preguntas: [
        { p: 'Nötr bir maddenin pH’ı kaçtır?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'pH’ı 2 olan bir madde…', o: ['Çok asidiktir', 'Nötrdür', 'Çok baziktir', 'Hafif baziktir'], c: 0 },
        { p: 'Bunlardan hangisi bir bazdır?', o: ['Karbonat (sodyum bikarbonat)', 'Limon suyu', 'Sirke', 'Kola'], c: 0 },
        { p: 'pH 4, pH 5’ten kaç kat daha asidiktir?', o: ['10', '1', '2', '100'], c: 0, x: 'Her pH birimi 10 katlık bir farktır.' },
        { p: 'Asit ile baz birleşince ne oluşur?', o: ['Tuz ve su', 'Yalnızca gaz', 'Bir metal', 'Şeker'], c: 0 },
        { p: 'Asitler suda hangi iyonları verir?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'Turnusol kâğıdı ne işe yarar?', o: ['Bir şeyin asidik mi bazik mi olduğunu anlamaya', 'Sıcaklık ölçmeye', 'Su süzmeye', 'Madde tartmaya'], c: 0 },
        { p: 'Mide asidinin pH’ı yaklaşık kaçtır?', o: ['1 ile 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Sıcaklık ve ısı',
      teoria: [
        'Sıcaklık, bir cismin taneciklerinin ne kadar hareketli olduğunu ölçer; ısı ise ikisi eşitlenene kadar sıcak cisimden soğuk cisme geçen enerjidir (ısıl denge). Joule (J) ya da kalori ile ölçülür.',
        'Isı üç yolla yayılır: iletim (temasla, çorbadaki kaşık gibi), konveksiyon (sıvı ve gazlardaki akımlar, kaynayan su gibi) ve ışıma (temas olmadan, Güneş’in sıcaklığı gibi).',
        'Bir şeyi ısıtmak için $Q = m · c · ΔT$ gerekir; burada c öz ısıdır. Suyunki çok yüksektir (4,18 J/g·°C): geç ısınır ve geç soğur, bu yüzden kıyıların iklimini yumuşatır.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: '200 g suyu 20 °C’den 70 °C’ye ısıtmak için ne kadar enerji gerekir?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'Sıcaklık neyi ölçer?', o: ['Taneciklerin ne kadar hareketli olduğunu', 'Bir cismin toplam enerjisini', 'Bir cismin ağırlığını', 'Bir gazın hacmini'], c: 0 },
        { p: 'Isı hangi yönde geçer?', o: ['Sıcak cisimden soğuk cisme', 'Soğuktan sıcağa', 'Her zaman yukarı', 'Geçmez'], c: 0 },
        { p: 'Güneş’in ısısı Dünya’ya nasıl ulaşır?', o: ['Işımayla', 'İletimle', 'Konveksiyonla', 'Hava yoluyla'], c: 0, x: 'Güneş ile Dünya arasında boşluk var: onu yalnızca ışıma geçebilir.' },
        { p: 'Metal bir kaşık çorbada şu yolla ısınır…', o: ['İletim', 'Işıma', 'Konveksiyon', 'Buharlaşma'], c: 0 },
        { p: 'Kaynayan sudaki akımlar şunun örneğidir…', o: ['Konveksiyon', 'İletim', 'Işıma', 'Erime'], c: 0 },
        { p: 'Enerji hangi SI biriminde ölçülür?', o: ['Joule', 'Santigrat derece', 'Watt', 'Newton'], c: 0 },
        { p: 'Su neden geç ısınır?', o: ['Öz ısısı çok yüksek olduğu için', 'Saydam olduğu için', 'Hafif olduğu için', 'Isı iletmediği için'], c: 0 },
        { p: 'Temas eden iki cisim aynı sıcaklığa ulaşır. Buna ne denir?', o: ['Isıl denge', 'Kaynama noktası', 'Gizli ısı', 'Işıma'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Dalgalar ve ses',
      teoria: [
        'Bir dalga, madde taşımadan enerjiyi bir yerden başka bir yere taşır. Dalga boyu (λ) iki tepe arasındaki uzaklıktır; frekansı (f) saniyede kaç tepenin geçtiğidir, hertz (Hz) cinsinden; hızı ise $v = f · λ$ bağıntısına uyar.',
        'Ses mekanik bir dalgadır: bir ortama (hava, su, katı) ihtiyaç duyar ve boşlukta yayılmaz. Havada yaklaşık 340 m/s hızla gider; suda ve katılarda daha hızlıdır.',
        'Frekans perdeyi belirler: düşükse kalın, yüksekse ince ses. İnsan kulağı yaklaşık 20 ile 20.000 Hz arasını duyar; altı infrases, üstü ultrasestir; ultrasesi yarasalar ve ultrason cihazları kullanır.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Havada 680 Hz’lik bir sesin dalga boyu nedir?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'Bir dalga neyi taşır?', o: ['Madde taşımadan enerjiyi', 'Maddeyi bir yerden bir yere', 'Yalnızca ışığı', 'Yalnızca sesi'], c: 0 },
        { p: 'Frekans hangi birimle ölçülür?', o: ['Hertz (Hz)', 'Metre', 'Desibel', 'Joule'], c: 0 },
        { p: 'Uzayda neden ses duyulmaz?', o: ['Boşlukta titreşecek bir ortam olmadığı için', 'Çok soğuk olduğu için', 'Işık onu engellediği için', 'Çok hızlı gittiği için'], c: 0 },
        { p: 'Ses havada yaklaşık hangi hızla gider?', o: ['340 m/s', '3 m/s', '300.000 km/s', '34.000 m/s'], c: 0 },
        { p: 'İnce bir sesin…', o: ['Frekansı yüksektir', 'Frekansı düşüktür', 'Genliği sıfırdır', 'Dalga boyu sonsuzdur'], c: 0 },
        { p: 'Yarasalar yön bulmak için ne kullanır?', o: ['Ultrases', 'İnfrases', 'Kızılötesi ışık', 'Radyo dalgaları'], c: 0 },
        { p: 'İnsanın duyma aralığı yaklaşık nedir?', o: ['20 ile 20.000 Hz arası', '1 ile 10 Hz arası', '20.000 ile 100.000 Hz arası', 'Yalnızca 440 Hz'], c: 0 },
        { p: 'Frekans artar ve hız aynı kalırsa dalga boyu…', o: ['Azalır', 'Artar', 'Aynı kalır', 'Sıfır olur'], c: 0, x: '$v = f · λ$ bağıntısında v sabitse f ve λ ters yönde değişir.' },
      ],
    },
    'lab-luz': {
      titulo: 'Işık',
      teoria: [
        'Işık elektromanyetik bir dalgadır: ortama ihtiyaç duymaz ve boşlukta yaklaşık 300.000 km/s hızla gider, var olan en hızlı şeydir. Güneş ışığı Dünya’ya yaklaşık 8 dakikada ulaşır.',
        'Bir yüzeye çarptığında yansır (aynada yansıma açısı gelme açısına eşittir); bir ortamdan diğerine geçerken kırılır ve yön değiştirir, bu yüzden suyun içindeki kalem kırık görünür. Mercekler kırılmayla çalışır.',
        'Beyaz ışık bütün renkleri içerir: bir prizma ya da yağmur damlaları onu gökkuşağına ayırır. Bir cismi kırmızı görürüz çünkü kırmızıyı yansıtır, öteki renkleri soğurur. Görünür ışığın ötesinde kızılötesi ve morötesi vardır.',
      ],
      ejemplo: {
        enunciado: 'Siyah bir tişört güneşte neden beyaz olandan daha çok ısınır?',
        pasos: [{ texto: 'Siyah olan ışığın neredeyse bütün renklerini soğurur ve bu enerji ısıya dönüşür.' }, { texto: 'Beyaz olan ışığın neredeyse tamamını yansıtır, bu yüzden daha az enerji soğurur.' }],
      },
      preguntas: [
        { p: 'Işık boşlukta yaklaşık hangi hızla gider?', o: ['300.000 km/s', '340 m/s', '300 km/s', '3000 km/sa'], c: 0 },
        { p: 'Güneş ışığı Dünya’ya ne kadar sürede ulaşır?', o: ['Yaklaşık 8 dakikada', 'Bir anda', 'Bir günde', 'Bir yılda'], c: 0 },
        { p: 'Bir bardak sudaki kalem neden kırık görünür?', o: ['Kırılma yüzünden', 'Yansıma yüzünden', 'Yankı yüzünden', 'Su onu büktüğü için'], c: 0 },
        { p: 'Düz bir aynada yansıma açısı…', o: ['Gelme açısına eşittir', 'Gelme açısının iki katıdır', 'Her zaman 90°’dir', 'Sıfırdır'], c: 0 },
        { p: 'Beyaz ışığı renklere ne ayırır?', o: ['Prizma', 'Düz ayna', 'Bir kâğıt yaprağı', 'Mıknatıs'], c: 0 },
        { p: 'Bir cisim kırmızı görünür, çünkü…', o: ['Kırmızıyı yansıtır, öteki renkleri soğurur', 'Kırmızıyı soğurur', 'Her zaman kırmızı ışık yayar', 'Sıcaktır'], c: 0 },
        { p: 'Hangi görünmez ışınım güneş yanığına yol açar?', o: ['Morötesi', 'Kızılötesi', 'Yeşil ışık', 'Ses'], c: 0 },
        { p: 'Işığın yayılmak için bir ortama ihtiyacı var mı?', o: ['Hayır, boşlukta da gider', 'Evet, havaya ihtiyacı var', 'Evet, suya ihtiyacı var', 'Yalnızca katılarda gider'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Dokunduğun her şey maddedir. Burada neyden yapıldığını (atomlar), elementlerin nasıl sıralandığını ve halinin nasıl değiştiğini görürsün: tüm kimyanın temeli budur.',
      errores: [
        'Kütleyi hacimle karıştırmak: ikisini yoğunluk bağlar, $ρ = m / V$.',
        'Elementi nötronların belirlediğini sanmak: onu proton sayısı (Z) belirler.',
        'Soy gazların kolay tepkimeye girdiğini düşünmek: dış katmanları doludur.',
      ],
      consejo: 'Çalışırken gözünün önünde bir periyodik tablo olsun ve geçen her elementi bul.',
    },
    movimiento: {
      intro: 'Hız, kuvvet ve enerji, fren yapan bir arabadan düşen bir topa kadar her şeyi açıklar. Formüller az ama hangisini kullanacağını bilmek gerekir.',
      errores: [
        'Birimleri karıştırmak (km/sa ile m/s, gram ile kilogram): hesaplamadan önce her şeyi SI birimlerine çevir.',
        '$Ec = ½ · m · v²$ ifadesinde hızın karesinin alındığını unutmak: iki kat hız, dört kat enerji demektir.',
        'Kütle (kg) ile ağırlığı (N) karıştırmak: ağırlık $m · g$’dir.',
      ],
      consejo: 'Hesaplamadan önce verileri birimleriyle ve aradığını yaz; sonra bunları bağlayan formülü seç.',
    },
    vida: {
      intro: 'Hücreden DNA’ya: bir canlının içinin nasıl işlediği ve özelliklerin anne babadan çocuklara nasıl geçtiği.',
      errores: [
        'Bitkilerin solunum yapmadığını sanmak: onların da mitokondrisi vardır.',
        'Baskın bir özelliğin toplumda en yaygın özellik olduğunu düşünmek.',
        'Gen, alel ve kromozomu karıştırmak: bir kromozom birçok gen taşır ve her genin birkaç aleli olabilir.',
      ],
      consejo: 'Her çaprazlama için kâğıda bir Punnett karesi çiz: görünce hataların neredeyse hepsinden kaçınırsın.',
    },
    quimica: {
      intro: 'Bir tepkimede atomlar yeniden düzenlenip yeni maddeler oluşturur. Burada denklem denkleştirmeyi, atomları mol olarak saymayı ve asitliği pH ile ölçmeyi öğrenirsin.',
      errores: [
        'Alt indisleri değiştirerek denkleştirmek ($H₂O$’yu $H₂O₂$ yapmak): yalnızca öndeki sayılar değişir.',
        'pH’ın logaritmik olduğunu unutmak: pH 3’ten pH 5’e fark iki kat değil, 100 kattır.',
        'Bileşiğin tamamının mol kütlesi yerine tek bir elementin atom kütlesini kullanmak.',
      ],
      consejo: 'Denkleştirmeye en az maddede geçen elementten başla; oksijeni ve hidrojeni sona bırak.',
    },
    ondas: {
      intro: 'Isı, ses ve ışık hareket hâlindeki enerjidir. Burada ısının bir cisimden diğerine nasıl geçtiğini, dalgaların nasıl yayıldığını ve renkleri neden gördüğümüzü göreceksin.',
      errores: [
        'Isıyı sıcaklıkla karıştırmak: ısı akan enerjidir; sıcaklık taneciklerin ne kadar hareketli olduğunu söyler.',
        'Sesin boşlukta yayıldığını sanmak: ses bir ortama ihtiyaç duyar; ışık duymaz.',
        '$v = f · λ$ bağıntısında hız sabitse daha yüksek frekansın daha kısa dalga boyu demek olduğunu unutmak.',
      ],
      consejo: 'Her fikri evde ara: çorbadaki kaşıkta, koridordaki yankıda, güneşteki bir bardak suyun gökkuşağında.',
    },
  },
}
