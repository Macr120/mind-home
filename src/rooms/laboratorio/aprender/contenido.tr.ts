import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'Madde',
    movimiento: 'Hareket ve enerji',
    vida: 'Yaşam',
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
      ],
    },
  },
}
