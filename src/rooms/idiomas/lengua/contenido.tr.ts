import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'Sözcükler ve cümle',
    literatura: 'Edebiyat',
    comunicacion: 'İletişim ve tartışma',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'Sözcük türleri',
      teoria: [
        'Sözcükler cümlede üstlendikleri göreve göre türlere ayrılır. İsim (ad) varlıkları, nesneleri ya da kavramları karşılar (köpek, şehir, sevinç); fiil iş, oluş veya durum bildirir (koşmak, olmak, büyümek); sıfat bir ismin nasıl olduğunu söyler (uzun, kırmızı, nazik).',
        'Zarf (belirteç) bir fiili, sıfatı ya da başka bir zarfı niteler; genellikle durum, zaman, yer veya miktar bildirir (hızlı, dün, burada, çok). Zamir (adıl) tekrara düşmemek için ismin yerini tutar (o, biz, bu).',
        'Edatlar (ile, için, gibi) ve bağlaçlar (ve, ama, çünkü) sözcükleri ve cümleleri birbirine bağlar. Türkçede edatlar ismin önünde değil arkasında yer alır. Aynı sözcük kullanıma göre tür değiştirebilir: “güzel ev”de “güzel” sıfattır, “güzel konuştu”da ise zarftır.',
      ],
      ejemplo: {
        enunciado: '“Meraklı kız kitabı hızla okudu” cümlesindeki sözcüklerin türü nedir?',
        pasos: [
          { texto: '“kız” ve “kitabı” isimdir; “meraklı” kızın nasıl olduğunu söyleyen bir sıfattır.' },
          { texto: '“okudu” fiil, “hızla” durum zarfıdır. Türkçede tanımlık (artikel) yoktur: “kitabı”daki -ı belirtme hâli eki, sözü edilen kitabın belli bir kitap olduğunu gösterir.' },
        ],
      },
      preguntas: [
        { p: 'Varlıkları, nesneleri ya da kavramları karşılayan sözcük türü hangisidir?', o: ['İsim', 'Fiil', 'Zarf', 'Edat'], c: 0 },
        { p: 'Fiil ne bildirir?', o: ['İş, oluş veya durum', 'Bir nesnenin nasıl olduğunu', 'Kesin bir yeri', 'İki cümlenin bağlantısını'], c: 0 },
        { p: '“Kocaman bir ev” sözünde “kocaman” nedir?', o: ['Sıfat', 'Fiil', 'Zamir', 'Bağlaç'], c: 0 },
        { p: 'Zamir ne yapar?', o: ['İsmin yerini tutar', 'Bir eylemi anlatır', 'İki cümleyi bağlar', 'Kesin miktar bildirir'], c: 0 },
        { p: '“Çok hızlı koşuyor” cümlesinde “çok” nedir?', o: ['Zarf', 'İsim', 'Sıfat', 'Fiil'], c: 0, x: '“çok” başka bir zarfı (“hızlı”) niteliyor: bunu yalnızca zarf yapar.' },
        { p: '“ve”, “ama” ya da “çünkü” gibi bağlaçlar ne işe yarar?', o: ['Sözcükleri ya da cümleleri bağlamaya', 'Nesneleri adlandırmaya', 'Eylem bildirmeye', 'Yer göstermeye'], c: 0 },
        { p: 'Bunlardan hangisi soyut bir isimdir?', o: ['Sevinç', 'Masa', 'Koşmak', 'Mavi'], c: 0, x: 'Bir duyguyu ya da kavramı karşılar; dokunulamayan bir şeydir.' },
        { p: 'Bir sözcük kullanıma göre tür değiştirebilir mi?', o: ['Evet, örneğin bir sıfat zarf olarak kullanılabilir', 'Hayır, asla', 'Yalnızca şiirde', 'Yalnızca sayılar'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'Cümle: özne ve yüklem',
      teoria: [
        'Cümle, tam bir anlam taşıyan en küçük birimdir. Temel öğesi yüklemdir: cümlede bildirilen iş, oluş ya da durum. Özne ise yüklemin bildirdiği işi yapan ya da hakkında bir şey söylenen öğedir. Yüklem çoğunlukla çekimli bir fiildir ama isim de olabilir (“Hava soğuk.”); Türkçede genellikle cümlenin sonunda yer alır ve özneyle kişi ve sayı bakımından uyuşur.',
        'Cümleyi diğer öğeler tamamlar: nesne, yüklemdeki işten etkilenen öğedir (“Ekmek aldım.”); dolaylı tümleç, işin yöneldiği yeri ya da kişiyi bildirir ve -e, -de, -den hâl eklerini alır (“Ali\'ye bir kitap verdim.”); zarf tümleci ise ne zaman, nerede, nasıl ya da niçin sorularına cevap verir (“dün”, “evde”).',
        'Basit cümlede tek yüklem vardır; birleşik ve bağlı cümlelerde ise iki ya da daha fazla yargı bulunur. Türkçede özne çoğu zaman söylenmez, çünkü fiilin kişi eki özneyi zaten gösterir: “Geç kaldık.” cümlesinin gizli öznesi “biz”dir.',
      ],
      ejemplo: {
        enunciado: 'Öğelerine ayır: “Ağabeyim pazartesi babaanneme bir mektup gönderdi.”',
        pasos: [
          { texto: 'Yüklem: “gönderdi”. Özne: “Ağabeyim”.' },
          { texto: 'Nesne: “bir mektup”; dolaylı tümleç: “babaanneme”; zaman bildiren zarf tümleci: “pazartesi”.' },
        ],
      },
      preguntas: [
        { p: 'Cümlenin öznesi nedir?', o: ['İşi yapan ya da hakkında bir şey söylenen öğe', 'Özne hakkında söylenen yargı', 'Eylemin yeri', 'Fiilin zamanı'], c: 0 },
        { p: 'Türkçede cümlenin temel öğesi hangisidir?', o: ['Yüklem', 'Özne', 'Nesne', 'Zarf tümleci'], c: 0 },
        { p: '“Ekmek aldım” cümlesinde “ekmek” hangi öğedir?', o: ['Nesne', 'Özne', 'Dolaylı tümleç', 'Yer bildiren zarf tümleci'], c: 0 },
        { p: 'Zarf tümleçleri neyi bildirir?', o: ['Ne zaman, nerede, nasıl ya da niçin', 'İşi kimin yaptığını', 'İşten hangi nesnenin etkilendiğini', 'Sözcüğün türünü'], c: 0 },
        { p: '“Can\'a bir hediye verdim” cümlesinde “Can\'a” nedir?', o: ['Dolaylı tümleç', 'Nesne', 'Özne', 'Yüklem'], c: 0 },
        { p: 'Basit bir cümlede kaç yüklem bulunur?', o: ['Bir', 'Hiç', 'İki', 'Üç ya da daha fazla'], c: 0 },
        { p: '“Geç kaldık” cümlesinin öznesi nerede?', o: ['Fiilin kişi ekinden anlaşılır: “biz”', '“geç” sözcüğüdür', 'Bu bir cümle değildir', '“kaldık” sözcüğüdür'], c: 0 },
        { p: 'Özne ve yüklem neyi bakımından uyuşur?', o: ['Kişi ve sayı', 'Renk ve boyut', 'Zaman ve yer', 'Uzunluk'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'Sözcüklerin anlamı',
      teoria: [
        'Anlam bilimi (semantik) anlamı inceler. Eş anlamlı sözcükler aynı ya da hemen hemen aynı anlama gelir (başlamak, koyulmak); zıt anlamlılar karşıt anlam taşır (soğuk, sıcak). Çok anlamlı bir sözcüğün birbiriyle ilişkili birkaç anlamı vardır (insanın “kol”u ve bir kuruluşun “kol”u); eş sesli sözcükler ise aynı söylenir ama anlamları arasında bağ yoktur (sayı olan “yüz” ve yüzümüz).',
        'Düz anlam (denotasyon) sözcüğün nesnel anlamıdır; yan anlam (konotasyon) ise sözcüğün çağrıştırdıklarıdır. “Ev” ve “yuva” hemen hemen aynı şeyi anlatır, ama “yuva” sıcaklık ve aile duygusu çağrıştırır.',
        'Edim bilimi (pragmatik) anlamı bağlam içinde inceler. “Saatin var mı?” diye soran kişi saatin olup olmadığını merak etmez: saati sorar. İroni, düşünülenin tersini söylemektir ve ancak bağlam ve ses tonuyla anlaşılır.',
      ],
      ejemplo: {
        enunciado: 'Biri sırılsıklam içeri girip “Ne güzel bir gün!” diyor. Ne demek istiyor?',
        pasos: [
          { texto: 'Sözcük anlamıyla günü övüyor, ama bağlam (sırılsıklam olması) bunu yalanlıyor.' },
          { texto: 'Bu bir ironi: günün berbat olduğunu söylemek istiyor. Bunu sözlük değil, edim bilimi açıklar.' },
        ],
      },
      preguntas: [
        { p: 'Eş anlamlı sözcükler nedir?', o: ['Aynı ya da yakın anlamlı sözcükler', 'Karşıt anlamlı sözcükler', 'Aynı söylenen sözcükler', 'Başka dilden gelen sözcükler'], c: 0 },
        { p: '“Açmak” sözcüğünün zıt anlamlısı hangisidir?', o: ['Kapamak', 'Aralamak', 'Başlamak', 'Kırmak'], c: 0 },
        { p: 'Birbiriyle ilişkili birden çok anlamı olan sözcük…', o: ['Çok anlamlıdır', 'Eş anlamlıdır', 'Zıt anlamlıdır', 'Yabancıdır'], c: 0 },
        { p: 'Yan anlam nedir?', o: ['Bir sözcüğün çağrıştırdıkları', 'Sözlükteki anlamı', 'Harf sayısı', 'Tarihsel kökeni'], c: 0 },
        { p: 'Edim bilimi neyi inceler?', o: ['Bağlam içindeki anlamı', 'Dilin seslerini', 'Sözcüklerin dizilişini', 'Yazım kurallarını'], c: 0 },
        { p: '“Tuzu uzatır mısın?” diyen biri ne bekler?', o: ['Tuzu uzatmanı, “uzatabilirim” demeni değil', 'Tuzun ne olduğunu açıklamanı', 'Tuzu sevip sevmediğini söylemeni', 'Hiçbir şey'], c: 0, x: 'Soru biçiminde bir ricadır: anlamını bağlam verir.' },
        { p: 'Anlaşılsın diye düşündüğünün tersini söylemek…', o: ['İronidir', 'Eş anlamlılıktır', 'Tanımdır', 'Çeviridir'], c: 0 },
        { p: '“Ev” ile “yuva” en çok neyle ayrılır?', o: ['Yan anlamıyla', 'Düz anlamıyla', 'Sözcük türüyle', 'Sayısıyla'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Edebî türler',
      teoria: [
        'Edebiyat geleneksel olarak üç büyük türe ayrılır. Anlatı (epik) bir hikâyeyi anlatıcı aracılığıyla aktarır (roman, öykü, destan); lirik tür duyguları ve coşkuları dile getirir, çoğunlukla şiir biçimindedir (şiir, kaside, sone); dram ya da tiyatro ise hikâyeyi karakterlerin diyaloglarıyla sunar ve sahnelenmek için yazılır.',
        'Bugün bunlara genellikle deneme de eklenir: yazarın bir konu üzerine kişisel bir üslupla düşündüğü düzyazı metin. Şiir, ritmi ve bazen uyağı olan dizelerden oluşur; düzyazı ise satırın tamamını kaplar.',
        'Her anlatının bir anlatıcısı vardır ve anlatıcı yazar değildir. Birinci tekil kişi ağzından kahraman ya da tanık olarak anlatabilir veya üçüncü kişi ağzından anlatabilir; ilahi bakış açısına sahip anlatıcı her şeyi, karakterlerin düşündüklerini bile bilir. Olayların sırası geriye dönüşlerle (flashback) ya da ileriye sıçramalarla değiştirilebilir.',
      ],
      ejemplo: {
        enunciado: 'Bir metin şöyle başlıyor: “O sabah hayatımın değişeceğini henüz bilmiyordum.” Hangi tür ve nasıl bir anlatıcı?',
        pasos: [
          { texto: 'Bir hikâye anlatıyor: anlatı türüdür.' },
          { texto: '“Ben” diliyle konuşuyor ve anlatan olayları kendisi yaşıyor: birinci tekil kişi anlatıcı, yani kahraman anlatıcı.' },
        ],
      },
      preguntas: [
        { p: 'Hangi tür çoğunlukla şiir biçiminde ve özellikle duyguları dile getirir?', o: ['Lirik tür', 'Anlatı', 'Dram', 'Gazetecilik'], c: 0 },
        { p: 'Hangi tür sahnelenmek için yazılır?', o: ['Dram ya da tiyatro', 'Lirik tür', 'Deneme', 'Roman'], c: 0 },
        { p: 'Roman ve öykü hangi türe girer?', o: ['Anlatı', 'Lirik tür', 'Dram', 'Hitabet'], c: 0 },
        { p: 'Deneme nedir?', o: ['Bir konu üzerine düşünen düzyazı metin', 'On dört dizelik bir şiir', 'Kısa bir tiyatro oyunu', 'Bir haber'], c: 0 },
        { p: 'Anlatıcı ile yazar aynı kişi midir?', o: ['Hayır, anlatıcı yazarın yarattığı bir sestir', 'Evet, her zaman', 'Yalnızca romanlarda', 'Yalnızca birinci kişi anlatımda'], c: 0 },
        { p: 'İlahi bakış açısına sahip anlatıcı ne bilir?', o: ['Her şeyi, karakterlerin düşündüklerini bile', 'Yalnızca gördüklerini', 'Sonla ilgili hiçbir şeyi', 'Yalnızca kendi hayatını'], c: 0 },
        { p: 'Geriye dönüş (flashback) nedir?', o: ['Hikâyenin zamanında geçmişe sıçrama', 'Bir uyak', 'Bir tiyatro türü', 'Bir öykünün sonu'], c: 0 },
        { p: 'Şiiri düzyazıdan ayıran nedir?', o: ['Ritimli dizelerden oluşması', 'Her zaman daha uzun olması', 'Sözcük içermemesi', 'Yalnızca haberlerde kullanılması'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Söz sanatları',
      teoria: [
        'Söz sanatları dili güzelleştirmek ya da daha etkili kılmak için onu özel bir biçimde kullanır. Benzetme (teşbih) iki şeyi bir edatla karşılaştırır (“gözlerin deniz gibi”); istiare (metafor) ise edat kullanmadan birini öteki yerine koyar (“gözlerin bir deniz”).',
        'Kişileştirme (teşhis) eşyaya ya da hayvanlara insan özellikleri verir (“rüzgâr fısıldıyordu”); abartma (mübalağa) bir şeyi olduğundan büyük gösterir (“sana bin kere söyledim”); söz yinelemesi (anafor) ritim ve vurgu için birkaç dizenin ya da cümlenin başında aynı sözcükleri tekrarlar.',
        'Aliterasyon aynı sesleri tekrarlar; tezat (karşıtlık) zıt düşünceleri bir arada kullanır (“aşk öyle kısa, unutmak öyle uzun ki”). Bunlar yalnızca şiire ait değildir: reklamlarda, konuşmalarda ve gündelik sohbetlerde de karşımıza çıkar.',
      ],
      ejemplo: {
        enunciado: '“Şehir yağmurun altında uyuyordu” cümlesinde hangi söz sanatı var?',
        pasos: [
          { texto: 'Uyumak canlıların yaptığı bir şeydir, şehirlerin değil.' },
          { texto: 'Bir nesneye insana özgü bir eylem yükleniyor: bu kişileştirmedir.' },
        ],
      },
      preguntas: [
        { p: '“Dişlerin inci” sözü…', o: ['İstiare (metafor)', 'Benzetme', 'Abartma', 'Anafor'], c: 0 },
        { p: '“Şimşek gibi hızlı” sözü…', o: ['Benzetme', 'İstiare (metafor)', 'Kişileştirme', 'Tezat'], c: 0, x: '“gibi” edatını içerir: özdeşleştirmeden karşılaştırır.' },
        { p: '“Güneş bize gülümsüyordu” sözü…', o: ['Kişileştirme', 'Abartma', 'Aliterasyon', 'Benzetme'], c: 0 },
        { p: '“Açlıktan ölüyorum” sözü…', o: ['Abartma', 'İstiare (metafor)', 'Anafor', 'Tezat'], c: 0 },
        { p: 'Birkaç dizenin başında aynı sözcükleri tekrarlamak…', o: ['Anafordur', 'Abartmadır', 'Benzetmedir', 'İronidir'], c: 0 },
        { p: 'Tezat nedir?', o: ['Zıt düşünceleri bir arada kullanmak', 'Abartmak', 'Sesleri tekrarlamak', '“gibi” ile karşılaştırmak'], c: 0 },
        { p: 'Etki yaratmak için aynı seslerin tekrarlanmasına ne denir?', o: ['Aliterasyon', 'İstiare', 'Kişileştirme', 'Geriye dönüş'], c: 0 },
        { p: 'Söz sanatları nerelerde görülür?', o: ['Şiirde, reklamda ve gündelik konuşmada', 'Yalnızca eski şiirde', 'Yalnızca sözlüklerde', 'Yalnızca tiyatroda'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Edebiyatın büyük eserleri',
      teoria: [
        'Günümüze ulaşan en eski yazılı edebî eser Mezopotamya\'dan Gılgamış Destanı\'dır. Antik Yunan\'da Homeros\'a atfedilen İlyada ve Odysseia destan türünün örneklerini belirledi. Japonya\'da Murasaki Şikibu 1000 yılı civarında, çoğu zaman ilk roman sayılan Genji\'nin Hikâyesi\'ni yazdı.',
        'Orta Çağ\'da Dante cehennem, araf ve cennette geçen bir yolculuğu anlatan İlahi Komedya\'yı yazdı. 17. yüzyılın başında Cervantes modern romanın temeli olan Don Kişot\'u yayımladı, Shakespeare ise Hamlet gibi trajediler yazdı.',
        '19. yüzyıl büyük gerçekçi romanı getirdi (Jane Austen, Tolstoy, Dostoyevski); 20. yüzyıl ise onu bilinç akışı ya da Gabriel García Márquez\'in Yüzyıllık Yalnızlık\'ındaki büyülü gerçekçilik gibi yeni tekniklerle yeniledi. Çeviri okumak dünyanın bütün edebiyatlarına kapı açar.',
      ],
      ejemplo: {
        enunciado: 'Don Kişot için neden modern romanı başlattığı söylenir?',
        pasos: [
          { texto: 'Şövalye romanlarının parodisini, eser boyunca değişen karmaşık karakterlerle birleştirir.' },
          { texto: 'Anlatma eyleminin kendisiyle ve farklı bakış açılarıyla oynar; sonraki romanlar bunu sürdürecektir.' },
        ],
      },
      preguntas: [
        { p: 'Günümüze ulaşan en eski edebî eser hangisidir?', o: ['Gılgamış Destanı', 'İlyada', 'Don Kişot', 'Hamlet'], c: 0 },
        { p: 'İlyada ve Odysseia kime atfedilir?', o: ['Homeros\'a', 'Dante\'ye', 'Cervantes\'e', 'Tolstoy\'a'], c: 0 },
        { p: 'Genji\'nin Hikâyesi\'ni kim yazdı?', o: ['Murasaki Şikibu', 'Konfüçyüs', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'İlahi Komedya neyi anlatır?', o: ['Cehennem, araf ve cennette bir yolculuğu', 'Deli bir şövalyenin maceralarını', 'Truva Savaşı\'nı', 'Babasının intikamını alan bir prensi'], c: 0 },
        { p: 'Don Kişot\'u kim yazdı?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet kimin trajedisidir?', o: ['William Shakespeare\'in', 'Homeros\'un', 'Murasaki Şikibu\'nun', 'Fyodor Dostoyevski\'nin'], c: 0 },
        { p: 'Yüzyıllık Yalnızlık hangi akımla ilişkilendirilir?', o: ['Büyülü gerçekçilik', 'Romantizm', 'Yunan destanı', 'Absürt tiyatro'], c: 0 },
        { p: '19. yüzyıla hangi roman türü egemendi?', o: ['Gerçekçi roman', 'Şövalye romanı', 'Destan', 'Çizgi roman'], c: 0 },
      ],
      fechas: [
        { t: 'Gılgamış Destanı\'nın Babil versiyonu', a: -1800 },
        { t: 'İlyada', a: -750 },
        { t: 'Genji\'nin Hikâyesi', a: 1008 },
        { t: 'İlahi Komedya', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Don Kişot (birinci kitap)', a: 1605 },
        { t: 'Gurur ve Önyargı', a: 1813 },
        { t: 'Savaş ve Barış', a: 1869 },
        { t: 'Yüzyıllık Yalnızlık', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Metin türleri ve üslup',
      teoria: [
        'Amacına göre metinler öyküleyici (olayları anlatır), betimleyici (bir şeyin nasıl olduğunu anlatır), bilgilendirici (ders kitabı gibi bilgi verir ya da açıklar), tartışmacı (bir görüşü savunur) ve yönergeli (yemek tarifi gibi adımları sıralar) olabilir.',
        'İyi bir metinde tutarlılık vardır, çünkü bütün bölümleri anlamlı biçimde tek bir konu etrafında döner; bağdaşıklık da vardır, çünkü cümleleri “ayrıca”, “ancak”, “bu yüzden” gibi bağlayıcılarla ve tekrarı önleyen zamirlerle birbirine iyi bağlanmıştır.',
        'Üslup (dil düzeyi) resmîlik derecesidir: bir arkadaşa yazdığımız gibi iş başvurusu mektubu yazmayız. Okura, amaca ve duruma uymak yazım kuralları kadar önemlidir.',
      ],
      ejemplo: {
        enunciado: 'Bir metinde şöyle yazıyor: “Önce fırını ısıt, sonra unu yumurtayla karıştır.” Bu hangi tür metindir?',
        pasos: [
          { texto: 'Bir şeyi yapmak için sıralı adımlar veriyor.' },
          { texto: 'Yönergeli bir metindir; “önce” ve “sonra” metne bağdaşıklık kazandıran sıralama bağlayıcılarıdır.' },
        ],
      },
      preguntas: [
        { p: 'Kullanım kılavuzu hangi tür metindir?', o: ['Yönergeli', 'Öyküleyici', 'Lirik', 'Tartışmacı'], c: 0 },
        { p: 'Tartışmacı metin ne yapar?', o: ['Bir görüşü gerekçelerle savunur', 'Bir masal anlatır', 'Bir manzarayı betimler', 'Bir tarifin adımlarını verir'], c: 0 },
        { p: 'Fotosentezi açıklayan bir ansiklopedi maddesi hangi türdendir?', o: ['Bilgilendirici', 'Öyküleyici', 'Yönergeli', 'Dramatik'], c: 0 },
        { p: 'Bir metnin bağdaşıklığı nedir?', o: ['Cümlelerinin birbirine iyi bağlanması', 'Çok uzun olması', 'Başlığının olması', 'Zor sözcükler kullanması'], c: 0 },
        { p: 'Tutarlılık nedir?', o: ['Her şeyin anlamlı biçimde tek bir konu etrafında dönmesi', 'Uyaklı olması', 'Bağlayıcı içermemesi', 'Yalnızca kısa cümleler kullanması'], c: 0 },
        { p: 'Bunlardan hangisi karşıtlık bildiren bir bağlayıcıdır?', o: ['Ancak', 'Ayrıca', 'Önce', 'Örneğin'], c: 0 },
        { p: 'Üslup (dil düzeyi) nedir?', o: ['Dilin resmîlik derecesi', 'Bir sözcük listesi', 'Yazı boyutu', 'Metnin dili'], c: 0 },
        { p: 'İş başvurusu mektubuna hangi üslup uygundur?', o: ['Resmî', 'Şakalı, gündelik', 'Sohbet kısaltmalı', 'Hiç fark etmez'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Tartışmak ve safsataları fark etmek',
      teoria: [
        'Tartışmak bir düşünceyi, yani tezi, gerekçelerle ya da argümanlarla savunmaktır: verilerle, örneklerle, uzman görüşleriyle ya da neden-sonuç ilişkileriyle. İyi bir tartışmacı metin tezi ortaya koyar, onu destekler, itirazlara cevap verir ve bir sonuçla biter.',
        'Safsata, geçerli gibi görünen ama geçerli olmayan bir akıl yürütmedir. Kişiye saldırı (ad hominem) argüman yerine kişiyi eleştirir; korkuluk safsatası karşı tarafın görüşünü kolayca çürütmek için çarpıtır; yanlış ikilem daha fazla seçenek varken yalnızca ikisini sunar.',
        'Diğer yaygın safsatalar: çoğunluğa başvurmak (“herkes böyle yapıyor”), konunun uzmanı olmayan bir otoriteye dayanmak ya da kanıt olmadan bir dizi felaket sonucu kesinmiş gibi gösteren kaygan zemin. Bunları tanımak tartışmaya yardım eder ve manipülasyona karşı korur.',
      ],
      ejemplo: {
        enunciado: '“Onun ulaşım önerisini dinleme: giyinmeyi bile bilmiyor.” Bu hangi safsatadır?',
        pasos: [
          { texto: 'Öneriyi değil, öneriyi yapan kişinin bir özelliğini tartışıyor.' },
          { texto: 'Bu kişiye saldırıdır (ad hominem): giyim tarzı önerinin iyi olup olmadığı hakkında hiçbir şey söylemez.' },
        ],
      },
      preguntas: [
        { p: 'Tartışmacı bir metnin tezi nedir?', o: ['Savunulan düşünce', 'Başlık', 'Her zaman ilk cümle', 'Sayısal bir veri'], c: 0 },
        { p: 'Safsata nedir?', o: ['Geçerli görünen ama geçerli olmayan bir akıl yürütme', 'Yanlış bir veri', 'Bir söz sanatı', 'Bir retorik soru'], c: 0 },
        { p: 'Argüman yerine kişiyi eleştirmek…', o: ['Ad hominem', 'Korkuluk safsatası', 'Yanlış ikilem', 'Kaygan zemin'], c: 0 },
        { p: '“Ya benimlesin ya bana karşı” sözü…', o: ['Yanlış ikilemdir', 'Ad hominemdir', 'Otoriteye başvurmadır', 'Geçerli bir argümandır'], c: 0 },
        { p: 'Karşı tarafın görüşünü kolayca çürütmek için çarpıtmak…', o: ['Korkuluk safsatasıdır', 'Kaygan zemindir', 'İronidir', 'Anafordur'], c: 0 },
        { p: 'Kanıtsız söylenen “Buna izin verirsek yakında her şey kaosa döner” sözü…', o: ['Kaygan zemindir', 'Ad hominemdir', 'Korkuluk safsatasıdır', 'Benzetmedir'], c: 0 },
        { p: '“Doğru olmalı, çünkü pek çok insan buna inanıyor” neye başvurur?', o: ['Çoğunluğa', 'Mantığa', 'Verilere', 'Kişisel deneyime'], c: 0 },
        { p: 'İyi bir tartışmacı itirazlara ne yapar?', o: ['Cevap verir', 'Görmezden gelir', 'İtiraz edene saldırır', 'Konuyu değiştirir'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'Haber ve gazetecilik',
      teoria: [
        'Haber, güncel ve önemli bir olayı bildirir. Altı temel soruya cevap verir: ne, kim, ne zaman, nerede, nasıl ve neden (5N1K). Bir başlığı, olayın özünü veren bir girişi (spot) ve ayrıntıların yer aldığı bir gövdesi vardır.',
        'Ters piramit yapısını izler: en önemli bilgi başta, ayrıntılar sonra gelir; böylece okur okumayı bıraksa bile özü öğrenmiş olur. Haberi (doğrulanabilir olgular) yorumdan (başyazılar, köşe yazıları) ayırmak gerekir.',
        'İyi gazetecilik kaynakları karşılaştırır ve verileri doğrular. Şüpheli bir haber karşısında onu kimin yayımladığına, tarihine, başka medya kuruluşlarının doğrulayıp doğrulamadığına ve başlığın içerikle örtüşüp örtüşmediğine bakmak gerekir: sansasyonel başlıklar bilgilendirmekten çok tıklanmak ister.',
      ],
      ejemplo: {
        enunciado: 'Kaynağı belli olmayan, “Hemen paylaş!” diyen ürkütücü bir mesaj aldın. Ne yaparsın?',
        pasos: [
          { texto: 'Aceleye ve kaynak eksikliğine kuşkuyla yaklaş: bunlar dezenformasyonun tipik işaretleridir.' },
          { texto: 'Paylaşmadan önce güvenilir haber kaynaklarında ya da doğrulama sitelerinde ara.' },
        ],
      },
      preguntas: [
        { p: 'Bir haber hangi sorulara cevap verir?', o: ['Ne, kim, ne zaman, nerede, nasıl ve neden', 'Yalnızca ne ve ne zaman', 'Yalnızca yazarın görüşüne', 'Belirli hiçbir soruya'], c: 0 },
        { p: 'Ters piramit nedir?', o: ['En önemli bilgiyi başa koymak', 'Sonucu başa, başlığı sona koymak', 'Şiir biçiminde yazmak', 'Alfabetik sıraya dizmek'], c: 0 },
        { p: 'Spot nedir?', o: ['Olayın özünü veren ilk paragraf', 'Ön sayfa fotoğrafı', 'Gazetenin adı', 'Son satır'], c: 0 },
        { p: 'Yazarın kendi bakışını yansıtan imzalı bir köşe yazısı…', o: ['Yorum yazısıdır', 'Haberdir', 'Reklamdır', 'Röportajdır'], c: 0 },
        { p: 'İyi bir gazeteci verilerle ne yapar?', o: ['Doğrular ve kaynakları karşılaştırır', 'Eksikse uydurur', 'İlk gördüğünü kopyalar', 'Abartır'], c: 0 },
        { p: 'Olası dezenformasyonun işareti nedir?', o: ['Paylaşma aceleciliği ve kaynak olmaması', 'Birbirini doğrulayan birkaç kaynak', 'Açık bir tarih ve yazar', 'Sakin bir ton'], c: 0 },
        { p: 'Sansasyonel başlıklar neyin peşindedir?', o: ['Bilgilendirmekten çok tıklanmanın', 'Doğru bilgilendirmenin', 'Metni iyi özetlemenin', 'Kaynak göstermenin'], c: 0 },
        { p: 'Ters piramit okura neden yardımcı olur?', o: ['Okumayı bıraksa bile özü öğrenir', 'Sonuna kadar okumaya zorlar', 'Konuyu ondan gizler', 'En önemlisini sona bırakır'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'Her iletinin yapı taşları: sözcük türleri, cümlenin nasıl kurulduğu ve anlamın bağlama göre nasıl değiştiği.',
      errores: [
        'Sıfatı (bir şeyin nasıl olduğunu söyler) zarfla (fiili ya da sıfatı niteler) karıştırmak.',
        'Özneyi hep cümlenin başında aramak: özne söylenmemiş, gizli de olabilir.',
        'Yalnızca sözcük anlamını okumak: bağlam ve ses tonu söylenmek isteneni değiştirebilir.',
      ],
      consejo: 'Yüklemi bulduktan sonra ona “kim?” ya da “ne?” diye sor: aldığın cevap öznedir.',
    },
    literatura: {
      intro: 'Edebî türler, edebiyatın yazıldığı söz sanatları ve Gılgamış\'tan 20. yüzyıla bilinmeye değer birkaç eser.',
      errores: [
        'Anlatıcıyı yazar sanmak: anlatıcı, yazarın yarattığı bir sestir.',
        'İstiareyi benzetmeyle karıştırmak: benzetmede “gibi” türünden bir edat bulunur.',
        'Söz sanatlarının yalnızca şiirde olduğunu sanmak: reklamlarda ve konuşmalarda da vardır.',
      ],
      consejo: 'Okurken her sayfada bir söz sanatının altını çiz ve nasıl bir etki amaçladığını düşün.',
    },
    comunicacion: {
      intro: 'Açık bir amaçla yazmak, bir düşünceyi hile yapmadan savunmak ve haberleri eleştirel gözle okumak.',
      errores: [
        'Her durumda aynı biçimde yazmak: üslup okura göre ayarlanmalıdır.',
        'Kişinin argümanına cevap vermek yerine kişiye saldırmak.',
        'Bir haberi okumadan ve kaynağını kontrol etmeden yalnızca başlığına bakıp paylaşmak.',
      ],
      consejo: 'Bir şeyi paylaşmadan önce kendine sor: Bunu kim söylüyor, ne zaman söylemiş ve başka bir kaynak doğruluyor mu?',
    },
  },
}
