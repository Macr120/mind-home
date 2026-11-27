import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'Gezegenin içi',
    atmosfera: 'Hava ve iklim',
    mapas: 'Okyanuslar, yeryüzü şekilleri ve haritalar',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'Dünya\'nın katmanları ve kayaçlar',
      teoria: [
        'Dünya, bir soğan gibi katmanlardan oluşur. Yer kabuğu en ince katmandır (okyanusların altında yaklaşık 5 km, dağların altında yaklaşık 70 km); altında, çok yavaş akan sıcak kayadan oluşan manto bulunur; merkezde ise demir ve nikelden oluşan çekirdek vardır: dış çekirdek sıvı, iç çekirdek katıdır ve sıcaklığı 5000 °C\'yi aşar.',
        'Kayaçlar oluşum biçimlerine göre sınıflandırılır. Magmatik kayaçlar magmanın soğumasıyla oluşur (granit, bazalt); tortul kayaçlar sıkışan tortu katmanlarından oluşur (kumtaşı, kireçtaşı) ve fosilleri saklayanlar bunlardır; başkalaşım kayaçları ise ısı ve basınçla dönüşen başka kayaçlardan oluşur (mermer, arduvaz).',
        'Kayaç döngüsü bu üç türü birbirine bağlar: aşınma her kayacı tortuya çevirir, ısı onu eritip magmaya dönüştürür, basınç ise onu başkalaştırır. Kayaçlar minerallerden oluşur; mineraller, kuvars ya da feldispat gibi belirli bir bileşime ve kristal yapıya sahip doğal katılardır.',
      ],
      ejemplo: {
        enunciado: 'Katmanlardan oluşan ve içinde fosil bir deniz kabuğu olan bir kaya buluyorsun. Bu hangi tür kayaç?',
        pasos: [
          { texto: 'Katmanlar, kayacın tortuların birikmesiyle oluştuğunu gösterir.' },
          { texto: 'Bu bir tortul kayaçtır: fosilleri genellikle koruyan tek türdür, çünkü diğerlerinde ısı fosilleri yok eder.' },
        ],
      },
      preguntas: [
        { p: 'Dünya\'nın en ince katmanı hangisidir?', o: ['Yer kabuğu', 'Manto', 'Dış çekirdek', 'İç çekirdek'], c: 0 },
        { p: 'Çekirdek esas olarak neden oluşur?', o: ['Demir ve nikel', 'Granit', 'Su', 'Kum ve kil'], c: 0 },
        { p: 'Dış çekirdek nasıldır?', o: ['Sıvı', 'Katı', 'Gaz', 'İçi boş'], c: 0 },
        { p: 'Magmanın soğumasıyla oluşan kayaçlar…', o: ['Magmatik kayaçlardır', 'Tortul kayaçlardır', 'Başkalaşım kayaçlarıdır', 'Fosil kayaçlardır'], c: 0 },
        { p: 'Hangi tür kayaç genellikle fosil içerir?', o: ['Tortul', 'Magmatik', 'Başkalaşım', 'Volkanik'], c: 0 },
        { p: 'Mermer hangi tür kayaçtır?', o: ['Başkalaşım', 'Magmatik', 'Tortul', 'Ay kayacı'], c: 0, x: 'Kireçtaşının ısı ve basınçla dönüşmesiyle oluşur.' },
        { p: 'Mineral nedir?', o: ['Belirli bir bileşime ve kristal yapıya sahip doğal bir katı', 'Herhangi bir güzel taş', 'Bir fosil', 'Bir toprak türü'], c: 0 },
        { p: 'Kayaç döngüsünde aşınma ne yapar?', o: ['Kayaçları tortuya çevirir', 'Kayaçları eritir', 'Çekirdekte yeni mineraller oluşturur', 'Döngüyü durdurur'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Levhalar, depremler ve volkanlar',
      teoria: [
        'Yer kabuğu, mantonun ısısıyla sürüklenen ve yılda birkaç santimetre (aşağı yukarı tırnaklarının uzama hızı kadar) hareket eden büyük tektonik levhalara bölünmüştür. Alfred Wegener 1912 yılında kıtaların yer değiştirdiğini öne sürdü; yaklaşık 250 milyon yıl önce kıtalar Pangea adlı tek bir kara kütlesinde birleşikti.',
        'Levhaların birbirinden uzaklaştığı yerlerde yeni kabuk oluşur (okyanus ortası sırtları); çarpıştıkları yerlerde biri diğerinin altına dalar (dalma-batma) ya da Himalayalar gibi sıradağlar yükselir; yan yana kaydıkları yerlerde San Andreas Fayı gibi faylar oluşur. Depremlerin ve volkanların neredeyse tamamı, Pasifik Ateş Çemberi gibi bu sınırlarda bulunur.',
        'Bir deprem enerjisini dalgalar hâlinde açığa çıkarır: daha hızlı olan P dalgaları önce, S dalgaları ise sonra gelir. S dalgaları P dalgalarından ne kadar geç gelirse deprem o kadar uzaktadır (her saniyelik fark için yaklaşık 8 km). Büyüklük ölçeğinde her birim, yaklaşık 32 kat daha fazla enerji demektir. Deprem sırasında: pencerelerden uzakta çök, kapan, tutun.',
      ],
      formula: 'uzaklık ≈ 8 km · (P ile S arasındaki saniye)',
      ejemplo: {
        enunciado: 'S dalgaları P dalgalarından 12 s sonra geliyor. Deprem ne kadar uzakta?',
        pasos: [{ texto: 'Her saniyelik fark yaklaşık 8 km eder: $12 · 8 = 96$ km.' }, { texto: 'Deprem yaklaşık 96 km uzakta.' }],
      },
      preguntas: [
        { p: 'Tektonik levhaları ne hareket ettirir?', o: ['Mantonun ısısı', 'Rüzgâr', 'Gelgitler', 'Ay'], c: 0 },
        { p: 'Kıtaların kayması fikrini kim ortaya attı?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileo Galilei'], c: 0 },
        { p: 'Yaklaşık 250 milyon yıl önceki süper kıtanın adı neydi?', o: ['Pangea', 'Atlantis', 'Güney Gondvana', 'Avrasya'], c: 0 },
        { p: 'Bir dalma-batma bölgesinde ne olur?', o: ['Bir levha diğerinin altına dalar', 'Levhalar birbirinden ayrılır', 'Bir çöl oluşur', 'Deprem olmaz'], c: 0 },
        { p: 'Himalayalar nasıl oluştu?', o: ['İki levhanın çarpışmasıyla', 'Bir nehrin aşındırmasıyla', 'Bir göktaşı çarpmasıyla', 'Bir volkan patlamasıyla'], c: 0 },
        { p: 'Hangi deprem dalgaları önce gelir?', o: ['P dalgaları', 'S dalgaları', 'Yüzey dalgaları', 'Hepsi aynı anda'], c: 0 },
        { p: 'Depremler ve volkanlar nerede yoğunlaşır?', o: ['Levha sınırlarında', 'Kıtaların ortasında', 'Kutuplarda', 'Rastgele yerlerde'], c: 0 },
        { p: 'Evdeyken deprem olursa ne yapmalı?', o: ['Pencerelerden uzakta çökmek, kapanmak ve tutunmak', 'Asansöre binmek', 'Pencerelere koşmak', 'Merdivenlerden koşarak inmek'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fosiller ve jeolojik zaman',
      teoria: [
        'Dünya yaklaşık 4540 milyon yaşındadır. Bu kadar uzun bir zamanı kavramak için zaman eonlara, zamanlara ve dönemlere ayrılır. Yaşam 3500 milyon yıldan daha önce ortaya çıktı, ancak büyük ve çeşitli hayvanlar ancak yaklaşık 540 milyon yıl önce belirdi («Kambriyen patlaması»).',
        'Fosil, bir canlının kayaçta, neredeyse her zaman tortul bir kayaçta korunmuş kalıntısı ya da izidir. Üst üste gelme ilkesine göre bozulmamış katmanlarda alttakiler daha yaşlıdır. Dinozorlar, 66 milyon yıl önce bir asteroit kitlesel bir yok oluşa yol açana kadar egemendi.',
        'Yaş tayininde sabit bir hızla bozunan radyoaktif elementler kullanılır: yarı ömür, elementin yarısının bozunduğu süredir. Yarı ömrü 5730 yıl olan karbon 14, yaklaşık 50 000 yıla kadar eski kalıntılar için işe yarar; eski kayaçlar için uranyum gibi başka elementler kullanılır.',
      ],
      formula: 'yaş = yarı ömür sayısı · 5730 yıl (karbon 14)',
      ejemplo: {
        enunciado: 'Bir tahta parçasında karbon 14\'ün %25\'i kalmış. Kaç yaşındadır?',
        pasos: [{ texto: '$100 → 50 → 25$: 2 yarı ömür geçmiş.' }, { texto: '$2 · 5730 = 11 460$ yıl.' }],
      },
      preguntas: [
        { p: 'Dünya yaklaşık kaç yaşındadır?', o: ['Yaklaşık 4540 milyon yaşında', 'Yaklaşık 6000 yaşında', 'Yaklaşık 10 milyon yaşında', 'Yaklaşık 100 milyar yaşında'], c: 0 },
        { p: 'Fosil nedir?', o: ['Bir canlının kayaçta korunmuş kalıntısı ya da izi', 'Parlak bir mineral', 'Bir volkan türü', 'Magmatik bir kayaç'], c: 0 },
        { p: 'Üst üste gelme ilkesine göre bozulmamış katmanlarda…', o: ['Alttakiler daha yaşlıdır', 'Üsttekiler daha yaşlıdır', 'Hepsi aynı yaştadır', 'Hiçbir şey anlaşılamaz'], c: 0 },
        { p: 'Kuş olmayan dinozorlar ne zaman yok oldu?', o: ['Yaklaşık 66 milyon yıl önce', '10 000 yıl önce', '1 milyar yıl önce', '2000 yıl önce'], c: 0 },
        { p: 'Radyoaktif bir elementin yarı ömrü nedir?', o: ['Yarısının bozunduğu süre', 'Tamamının bozunduğu süre', 'Elementin yaşı', 'Elementin ağırlığı'], c: 0 },
        { p: 'Karbon 14 hangi kalıntılar için işe yarar?', o: ['Yaklaşık 50 000 yıla kadar eski kalıntılar', 'Milyonlarca yıllık kayaçlar', 'Göktaşları', 'Her türlü volkanik kayaç'], c: 0 },
        { p: 'Kambriyen patlaması neydi?', o: ['Yaklaşık 540 milyon yıl önce çeşitli hayvanların hızla ortaya çıkması', 'Dev bir volkan patlaması', 'Bir asteroit çarpması', 'Ay\'ın oluşumu'], c: 0 },
        { p: '3 yarı ömürden sonra geriye ne kadarı kalır?', o: ['Sekizde biri', 'Üçte biri', 'Yarısı', 'Altıda biri'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'Atmosfer',
      teoria: [
        'Atmosfer, Dünya\'yı saran gaz katmanıdır: %78 azot, %21 oksijen ve biraz argon, karbondioksit ve su buharı. Bize soluyacak hava sağlar, ısıyı tutar ve bizi Güneş\'in ışınımından korur.',
        'Atmosfer katmanlara ayrılır. En alttaki troposferde (yaklaşık 12 km) hava olayları yaşanır ve sıcaklık her kilometrede yaklaşık 6,5 °C düşer: dağlarda bu yüzden soğuktur. Üstünde, morötesi ışınları süzen ozon tabakasını barındıran stratosfer; ardından mezosfer ve termosfer gelir.',
        'Havanın ağırlığı vardır: deniz seviyesinde atmosfer basıncı yaklaşık 1013 hektopaskaldır ve yükseldikçe azalır. Rüzgâr, sıcaklık farklarının etkisiyle yüksek basınç alanlarından alçak basınç alanlarına doğru hareket eden havadır.',
      ],
      formula: 'T(yükseklik) ≈ T(yer) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Deniz seviyesinde sıcaklık 20 °C. 3 km yükseklikteki bir zirvede sıcaklık kaç derece olur?',
        pasos: [{ texto: '$6,5 · 3 = 19,5$ °C düşer.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Havada en bol bulunan gaz hangisidir?', o: ['Azot', 'Oksijen', 'Karbondioksit', 'Hidrojen'], c: 0 },
        { p: 'Havanın yüzde kaçı oksijendir?', o: ['Yaklaşık %21', 'Yaklaşık %78', 'Yaklaşık %50', '%1\'den az'], c: 0 },
        { p: 'Hava olayları hangi katmanda yaşanır?', o: ['Troposfer', 'Stratosfer', 'Mezosfer', 'Termosfer'], c: 0 },
        { p: 'Ozon tabakası nerededir?', o: ['Stratosferde', 'Troposferde', 'Çekirdekte', 'Okyanuslarda'], c: 0 },
        { p: 'Ozon tabakası neyi süzer?', o: ['Morötesi ışınları', 'Yağmuru', 'Rüzgârı', 'Sesi'], c: 0 },
        { p: 'Troposferde sıcaklık her kilometrede ne kadar düşer?', o: ['Yaklaşık 6,5 °C', 'Yaklaşık 50 °C', 'Hiç düşmez', '10 °C artar'], c: 0 },
        { p: 'Rüzgâr hangi yöne eser?', o: ['Yüksek basınçtan alçak basınca', 'Alçak basınçtan yüksek basınca', 'Her zaman kuzeye', 'Yalnızca yukarı'], c: 0 },
        { p: 'Bir dağa tırmanırken hava basıncına ne olur?', o: ['Azalır', 'Artar', 'Değişmez', 'İki katına çıkar'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'Hava durumu: bulutlar ve yağmur',
      teoria: [
        'Hava durumu, atmosferin belirli bir an ve yerdeki hâlidir: sıcaklık, nem, rüzgâr, bulutluluk ve yağış. İklim ise bu hava durumunun en az 30 yıllık ortalamasıdır.',
        'Her şeyi su döngüsü harekete geçirir: Güneş denizlerden ve nehirlerden suyu buharlaştırır; yükselen buhar soğur ve bulutları oluşturan damlacıklara yoğunlaşır; damlalar büyüyünce yağmur, kar ya da dolu olarak düşer (yağış) ve su nehirlere, toprağa ve denizlere geri döner.',
        'Bulutlar biçimlerine göre adlandırılır: kümülüsler pamuk gibidir ve güzel havaya işarettir; stratuslar gökyüzünü örten gri katmanlardır; sirüsler ince, yüksek ve buzdan oluşur; kümülonimbuslar ise fırtına getiren dev kulelerdir. Cephe, iki farklı hava kütlesinin karşılaşmasıdır ve genellikle hava değişimi getirir.',
      ],
      ejemplo: {
        enunciado: 'Öğleden sonra altı koyu, kule biçiminde dev bir bulutun büyüdüğünü görüyorsun. Ne beklersin?',
        pasos: [{ texto: 'Bu bir kümülonimbus, yani fırtına bulutu.' }, { texto: 'Yakında sağanak, şimşek, hatta dolu olabilir: bir yere sığınmak iyi olur.' }],
      },
      preguntas: [
        { p: 'Hava durumu ile iklim arasındaki fark nedir?', o: ['İklim, uzun yılların hava durumu ortalamasıdır', 'İkisi aynı şeydir', 'Hava durumu 30 yıl sürer', 'İklim yalnızca yağmuru ölçer'], c: 0 },
        { p: 'Bulutlar nasıl oluşur?', o: ['Su buharı soğur ve yoğunlaşır', 'Rüzgâr toz taşır', 'Duman gökyüzüne yükselir', 'Okyanus sıçrar'], c: 0 },
        { p: 'Su döngüsünü ne harekete geçirir?', o: ['Güneş', 'Ay', 'Volkanlar', 'Dünya\'nın çekirdeği'], c: 0 },
        { p: 'Hangi bulut fırtına getirir?', o: ['Kümülonimbus', 'Sirüs', 'Güzel hava kümülüsü', 'Hiçbiri'], c: 0 },
        { p: 'İnce, yüksek ve buzdan oluşan bulutlar…', o: ['Sirüslerdir', 'Stratuslardır', 'Kümülonimbuslardır', 'Sislerdir'], c: 0 },
        { p: 'Cephe nedir?', o: ['İki farklı hava kütlesinin karşılaşması', 'Bir dağ', 'Bir bulut türü', 'Bir kum fırtınasının ön kısmı'], c: 0 },
        { p: 'Yağış nedir?', o: ['Düşen su: yağmur, kar ya da dolu', 'Yükselen buhar', 'Sis', 'Kuvvetli rüzgâr'], c: 0 },
        { p: 'İklimi tanımlamak için en az kaç yıl kullanılır?', o: ['Yaklaşık 30', 'Bir', 'Beş', 'Bin'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'İklim ve iklim değişikliği',
      teoria: [
        'İklim her şeyden önce enleme bağlıdır: ekvatora yakın yerlerde Güneş ışınları daha dik gelir ve yıl boyu sıcaktır; kutuplara doğru ışınlar eğik gelir ve soğuktur. Yükselti, denize yakınlık ve okyanus akıntıları da etkilidir. Tropikal, çöl, ılıman ve kutup iklimleri böyle ortaya çıkar.',
        'Sera etkisi doğal ve gereklidir: karbondioksit ve metan gibi gazlar, Dünya\'nın yaydığı ısının bir kısmını tutar. O olmasaydı ortalama sıcaklık yaklaşık 15 °C yerine yaklaşık −18 °C olurdu.',
        'Kömür, petrol ve doğal gaz yakarak ve ormanları keserek havadaki karbondioksiti çok artırdık; gezegen sanayi öncesi döneme göre 1 °C\'den fazla ısındı. Sonuçları: buzulların erimesi, deniz seviyesinin yükselmesi ve daha sık aşırı hava olayları. Buna karşı emisyonları azaltarak, temiz enerji kullanarak ve enerjiyi verimli kullanarak mücadele edilir.',
      ],
      ejemplo: {
        enunciado: 'İki şehir aynı enlemde; biri kıyıda, diğeri iç kesimde. Hangisinin kışları daha ılıman olur?',
        pasos: [{ texto: 'Deniz yavaş ısınır ve yavaş soğur; bu da kıyıdaki sıcaklıkları yumuşatır.' }, { texto: 'Kıyı şehrinin kışları daha ılıman, yazları daha serin olur.' }],
      },
      preguntas: [
        { p: 'Bir yerin iklimini en çok hangi etken belirler?', o: ['Enlem', 'Nüfus', 'Günün saati', 'Konuşulan dil'], c: 0 },
        { p: 'Kutuplar neden daha soğuktur?', o: ['Güneş ışınları çok eğik gelir', 'Güneş\'e daha uzaktırlar', 'Orada hava yoktur', 'Daha çok volkan vardır'], c: 0 },
        { p: 'Sera etkisi tek başına kötü müdür?', o: ['Hayır: o olmasaydı Dünya çok daha soğuk olurdu', 'Evet, her zaman', 'Böyle bir şey yoktur', 'Yalnızca seralarda görülür'], c: 0 },
        { p: 'Fosil yakıtlar yakıldığında en çok hangi gaz artar?', o: ['Karbondioksit', 'Oksijen', 'Azot', 'Helyum'], c: 0 },
        { p: 'Gezegen sanayi öncesi döneme göre ne kadar ısındı?', o: ['1 °C\'den fazla', 'Hiç ısınmadı', 'Yaklaşık 20 °C', 'Soğudu'], c: 0 },
        { p: 'Küresel ısınmanın sonuçlarından biri hangisidir?', o: ['Deniz seviyesinin yükselmesi', 'Kutuplarda daha fazla buz', 'Daha uzun günler', 'Tüm dünyada eşit oranda daha az yağış'], c: 0 },
        { p: 'Deniz, kıyının iklimini nasıl etkiler?', o: ['Sıcaklıkları yumuşatır', 'Sıcaklıkları daha uç hâle getirir', 'Etkilemez', 'Yalnızca sis getirir'], c: 0 },
        { p: 'İklim değişikliğini yavaşlatmaya ne yardımcı olur?', o: ['Emisyonları azaltmak ve temiz enerji kullanmak', 'Daha fazla orman kesmek', 'Daha fazla kömür yakmak', 'Yapılabilecek hiçbir şey yok'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Okyanuslar',
      teoria: [
        'Okyanuslar yeryüzünün yaklaşık %71\'ini kaplar ve gezegendeki suyun %97\'sini barındırır; bu su tuzludur. En büyük ve en derin okyanus Büyük Okyanus\'tur (Pasifik): Mariana Çukuru\'nda derinlik 10 900 m\'yi aşar.',
        'Okyanus akıntıları, ısıyı gezegene dağıtan deniz içindeki nehirlerdir. Golf Akıntısı, Karayipler\'den Avrupa\'ya ılık su taşır ve Avrupa\'nın iklimini yumuşatır. Sıcaklık ve tuzluluk farklarıyla hareket eden derin akıntılar küresel bir «taşıma bandı» oluşturur.',
        'Gelgitler, deniz seviyesinin yükselip alçalmasıdır ve esas olarak Ay\'ın, daha az ölçüde de Güneş\'in çekiminden kaynaklanır: genellikle günde iki kabarma ve iki çekilme olur. Okyanuslar çok miktarda karbondioksit ve ısı soğurur; bu yüzden iklim için kilit öneme sahiptir.',
      ],
      ejemplo: {
        enunciado: 'Londra\'nın kışları neden aynı enlemdeki Kanada şehirlerinden daha ılımandır?',
        pasos: [{ texto: 'Golf Akıntısı, Karayipler\'den Avrupa kıyılarına kadar ılık su taşır.' }, { texto: 'Denizin bu ısısı havayı ılıtır ve Avrupa\'nın kışlarını yumuşatır.' }],
      },
      preguntas: [
        { p: 'Okyanuslar yeryüzünün ne kadarını kaplar?', o: ['Yaklaşık %71\'ini', 'Yaklaşık %30\'unu', 'Tam yarısını', '%95\'ini'], c: 0 },
        { p: 'En büyük okyanus hangisidir?', o: ['Büyük Okyanus (Pasifik)', 'Atlas Okyanusu', 'Hint Okyanusu', 'Arktik Okyanusu'], c: 0 },
        { p: 'Okyanusun en derin noktası nerededir?', o: ['Mariana Çukuru\'nda', 'Akdeniz\'de', 'Güney Kutbu\'nda', 'Lut Gölü\'nde'], c: 0 },
        { p: 'Okyanus akıntıları ne yapar?', o: ['Isıyı gezegene dağıtır', 'Depremlere yol açar', 'Bulutları oluşturur', 'Gelgitleri durdurur'], c: 0 },
        { p: 'Gelgitlere esas olarak ne yol açar?', o: ['Ay\'ın çekimi', 'Rüzgâr', 'Depremler', 'Gemiler'], c: 0 },
        { p: 'Günde genellikle kaç kabarma olur?', o: ['İki', 'Haftada bir', 'Hiç', 'On'], c: 0 },
        { p: 'Batı Avrupa\'nın iklimini hangi akıntı yumuşatır?', o: ['Golf Akıntısı', 'Humboldt Akıntısı', 'Kaliforniya Akıntısı', 'Hiçbiri'], c: 0 },
        { p: 'Gezegendeki suyun yüzde kaçı tuzludur?', o: ['Yaklaşık %97', 'Yaklaşık %50', 'Yaklaşık %10', '%100'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Haritalar, koordinatlar ve saat dilimleri',
      teoria: [
        'Harita, Dünya\'yı ölçekli olarak gösterir. 1:100 000 ölçekli bir haritada 1 cm, gerçekte 100 000 cm\'ye, yani 1 km\'ye karşılık gelir. İki noktadan sonraki sayı büyüdükçe haritaya daha fazla alan sığar ve daha az ayrıntı görünür.',
        'Her yer iki koordinatla belirlenir. Enlem, ekvatorun kuzeyine ya da güneyine doğru derecedir (0°\'den 90°\'ye); boylam ise Greenwich meridyeninin doğusuna ya da batısına doğru derecedir (0°\'den 180°\'ye). Düz haritalar her zaman bir şeyleri bozar: Mercator projeksiyonunda Grönland, Afrika kadar büyük görünür; oysa yaklaşık 14 kat daha küçüktür.',
        'Dünya 24 saatte 360°, yani saatte 15° döner. Bu yüzden dünya saat dilimlerine ayrılır: doğuya gidildikçe saat ileri, batıya gidildikçe geri olur. Bugün dijital haritalar ve GPS, konumumuzu uydular yardımıyla hesaplar.',
      ],
      formula: 'gerçek = harita · E (ölçek 1:E) · saat = derece / 15',
      ejemplo: {
        enunciado: '1:50 000 ölçekli bir haritada iki köy arası 6 cm. Gerçekte aralarında kaç km var?',
        pasos: [{ texto: '$6 · 50 000 = 300 000$ cm gerçek uzaklık.' }, { texto: '$300 000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: '1:100 000 ölçekli bir haritada 1 cm neye eşittir?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'Enlem neyi ölçer?', o: ['Ekvatorun kuzeyine ya da güneyine doğru dereceyi', 'Greenwich\'in doğusuna ya da batısına doğru dereceyi', 'Deniz seviyesinden yüksekliği', 'Güneş\'e uzaklığı'], c: 0 },
        { p: 'Boylam hangi meridyenden itibaren ölçülür?', o: ['Greenwich', 'Ekvator', 'Yengeç Dönencesi', 'Kuzey Kutbu'], c: 0 },
        { p: 'Dünya saatte kaç derece döner?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Doğuya doğru yolculuk edersen yerel saat…', o: ['İleridedir', 'Geridedir', 'Aynıdır', 'Hep gece yarısıdır'], c: 0 },
        { p: 'Mercator projeksiyonu neyi bozar?', o: ['Kutuplara yakın bölgeleri büyütür', 'Ekvatoru yarı yarıya küçültür', 'Adları değiştirir', 'Hiçbir şeyi bozmaz'], c: 0 },
        { p: 'Hangi harita bir şehri daha ayrıntılı gösterir?', o: ['1:10 000 ölçekli olan', '1:1 000 000 ölçekli olan', '1:50 000 000 ölçekli olan', 'Hepsi aynı'], c: 0, x: 'İki noktadan sonraki sayı küçüldükçe arazi daha büyük çizilir.' },
        { p: 'Ekvatorun enlemi kaçtır?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'Yeryüzü şekilleri ve aşınma',
      teoria: [
        'Yeryüzü şekilleri, yüzeyin biçimleridir: dağlar, ovalar, platolar, vadiler. Levhaların çarpışması ve volkanlar gibi iç kuvvetler onları yükseltir; su, rüzgâr ve buz gibi dış kuvvetler ise aşındırır. Bu mücadeleyi jeomorfoloji inceler.',
        'Aşınma malzemeyi koparır; taşınma onu götürür, birikme ise bırakır. Nehirler V biçimli vadiler oyar ve ağızlarında delta oluşturur; buzullar U biçimli vadiler yontar; rüzgâr çöllerde kum tepeleri biçimlendirir; dalgalar ise falezler ve kumsallar oluşturur.',
        'Bunlar yavaş ama durdurulamaz süreçlerdir: Colorado Nehri, Büyük Kanyon\'u milyonlarca yılda oydu. İnsanlar da yeryüzü şekillerini değiştirir: ormanların kesilmesi, oluşması yüzyıllar süren toprağın aşınmasını hızlandırır; barajlar ise kumsalları besleyen tortuları tutar.',
      ],
      ejemplo: {
        enunciado: 'Bir dağ vadisinin tabanı geniş ve düz, yamaçları ise çok dik; vadi U biçiminde. Onu ne oydu?',
        pasos: [{ texto: 'Nehirler, tabanı dar olan V biçimli vadiler bırakır.' }, { texto: 'U biçimi, vadinin tamamını dolduran bir buzulun izidir.' }],
      },
      preguntas: [
        { p: 'Yeryüzü şekillerini hangi kuvvetler yükseltir?', o: ['Levhaların çarpışması gibi iç kuvvetler', 'Yalnızca yağmur', 'Rüzgâr', 'Ay'], c: 0 },
        { p: 'Nehirlerin oyduğu vadiler hangi biçimdedir?', o: ['V biçiminde', 'U biçiminde', 'Yuvarlak', 'Kare'], c: 0 },
        { p: 'Buzul vadileri hangi biçimdedir?', o: ['U biçiminde', 'V biçiminde', 'Zikzak', 'Yıldız biçiminde'], c: 0 },
        { p: 'Birikme nedir?', o: ['Taşınan malzemenin bırakılması', 'Kayaçların koparılması', 'Bir patlama', 'Bulutların oluşumu'], c: 0 },
        { p: 'Bir nehir, tortu bırakarak ağzında ne oluşturur?', o: ['Delta', 'Buzul', 'Volkan', 'Kum tepesi'], c: 0 },
        { p: 'Kum tepelerini ne biçimlendirir?', o: ['Rüzgâr', 'Buzullar', 'Depremler', 'Gelgitler'], c: 0 },
        { p: 'Büyük Kanyon\'u ne oydu?', o: ['Milyonlarca yıl boyunca Colorado Nehri', 'Bir günde bir deprem', 'Bir göktaşı', 'İnsanlar'], c: 0 },
        { p: 'Ormanların kesilmesi toprağı nasıl etkiler?', o: ['Aşınmasını hızlandırır', 'Onu korur', 'Etkisi yoktur', 'Onu volkanik yapar'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'Dünya\'nın nelerden oluştuğu, kıtaların neden hareket ettiği ve uzun tarihini kayaçlardan ve fosillerden nasıl okuduğumuz.',
      errores: [
        'Mantonun sıvı lav olduğunu sanmak: çok yavaş akan katı bir kayaçtır.',
        'Kıtaların yerinde durduğunu düşünmek: yılda birkaç santimetre hareket ederler.',
        'Yarı ömrü toplam ömürle karıştırmak: YARISININ bozunduğu süredir.',
      ],
      consejo: 'Depremin uzaklığı için hatırla: P ile S arasındaki saniye çarpı 8 km.',
    },
    atmosfera: {
      intro: 'Bizi saran hava, bulutların ve yağmurun nasıl oluştuğu, her yerin iklimini neyin belirlediği ve iklimin neden değiştiği.',
      errores: [
        'Hava durumunu (bugün olanı) iklimle (onlarca yılın ortalaması) karıştırmak.',
        'Sera etkisinin tek başına kötü olduğunu sanmak: sorun onu güçlendirmektir.',
        'Dağın tepesi Güneş\'e daha yakın olduğu için daha sıcak olduğunu düşünmek: tam tersine soğuktur.',
      ],
      consejo: 'Bugün gökyüzüne bak ve gördüğün bulutları adlandır: kümülüs, stratus, sirüs ya da kümülonimbus.',
    },
    mapas: {
      intro: 'Okyanuslar ve akıntıları, bir haritanın ve ölçeğinin nasıl okunduğu ve suyun, rüzgârın ve buzun manzarayı nasıl yonttuğu.',
      errores: [
        'Enlemi (kuzey-güney) boylamla (doğu-batı) karıştırmak.',
        'Sayısı büyük olan ölçeğin daha fazla ayrıntı gösterdiğini sanmak: tam tersidir.',
        'Mercator haritasındaki Grönland\'ın büyüklüğünü gerçek sanmak.',
      ],
      consejo: 'Evinin koordinatlarını dijital bir haritada bul ve hangi yarım kürelerde olduğunu kontrol et.',
    },
  },
}
