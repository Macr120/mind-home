import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Toplum ve kültür',
    economia: 'Ekonomi',
    politica: 'Siyaset ve vatandaşlık',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Toplum içinde yaşamak',
      teoria: [
        'Sosyoloji, insanların gruplar ve toplumlar hâlinde nasıl örgütlendiğini inceler. Doğduğumuz andan itibaren çevremizin normlarını, değerlerini ve geleneklerini öğreniriz: buna toplumsallaşma denir ve ilk aracıları aile, okul, arkadaşlar ve medyadır.',
        'Herkes çeşitli konumlar ya da statüler (kız evlat, öğrenci, çalışan) üstlenir ve her birinde ondan bir rol, yani belirli bir davranış beklenir. Kurumlar —aile, okul, devlet, piyasa ya da dinler— ortak yaşamı düzenlemenin kalıcı biçimleridir.',
        'Toplumlar tabakalaşmıştır: kaynaklar, güç ve saygınlık eşit dağılmaz ve bu da sınıfları ya da toplumsal katmanları oluşturur. Toplumsal hareketlilik, konum değiştirebilme olanağıdır; sosyologlar eğitim ya da aile kökeni gibi onu neyin kolaylaştırdığını veya engellediğini inceler.',
      ],
      ejemplo: {
        enunciado: 'Bir çocuk, evde ve okulda gördüğü için tokalaşarak selamlaşmayı öğreniyor. Bu hangi süreçtir?',
        pasos: [{ texto: 'Çocuk, çevresinin bir normunu aile ve okul aracılığıyla öğreniyor.' }, { texto: 'Bu toplumsallaşmadır: gelenekler kuşaktan kuşağa böyle aktarılır.' }],
      },
      preguntas: [
        { p: 'Sosyoloji neyi inceler?', o: ['İnsanların gruplar ve toplumlar hâlinde nasıl örgütlendiğini', 'Gök cisimlerini', 'Kayaçları', 'İnsan vücudunu'], c: 0 },
        { p: 'Toplumsallaşma nedir?', o: ['Çevrenin normlarını ve değerlerini öğrenmek', 'Sosyal medya kullanmak', 'Partilere gitmek', 'Başka bir ülkeye taşınmak'], c: 0 },
        { p: 'Toplumsallaşmanın ilk aracısı genellikle hangisidir?', o: ['Aile', 'Hükümet', 'Şirket', 'Ordu'], c: 0 },
        { p: 'Toplumsal rol nedir?', o: ['Bir konumdan beklenen davranış', 'Yalnızca bir tiyatro oyunundaki rol', 'Bir vergi türü', 'Bir sosyal ağ'], c: 0 },
        { p: 'Bunlardan hangisi bir toplumsal kurumdur?', o: ['Okul', 'Bulut', 'Nehir', 'Yanardağ'], c: 0 },
        { p: 'Toplumsal tabakalaşma nedir?', o: ['Kaynakların, gücün ve saygınlığın katmanlara eşitsiz dağılması', 'Toprağın katmanlara ayrılması', 'Bir binanın düzeni', 'Bir seçim türü'], c: 0 },
        { p: 'Toplumsal hareketlilik nedir?', o: ['Toplumsal konum değiştirebilme olanağı', 'Ev taşımak', 'Bir şehrin trafiği', 'Yurt dışına seyahat etmek'], c: 0 },
        { p: 'Toplumsal hareketliliği genellikle hangisi kolaylaştırır?', o: ['Eğitim', 'İklim', 'Boy', 'Burç'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Kültür ve çeşitlilik',
      teoria: [
        'Sosyal bilimlerde kültür, bir grubun öğrendiği ve paylaştığı her şeydir: dil, inançlar, gelenekler, yemekler, sanat, teknikler ve değerler. Genlerle kalıtılmaz, aktarılır; zamanla ve halklar arasındaki temasla değişir.',
        'Antropoloji, insan kültürlerinin çeşitliliğini inceler. Klasik yöntemi saha çalışmasıdır: bir toplulukla aylarca birlikte yaşamak ve katılarak gözlemlemek. Bronisław Malinowski bu yöntemi 20. yüzyılın başında Trobriand Adaları\'nda yaygınlaştırdı.',
        'Etnosentrizm, başka kültürleri kendi kültürünün ölçütleriyle, sanki o «normal»miş gibi yargılamaktır. Kültürel görecelik ise her uygulamayı kendi bağlamında anlamayı önerir. Kimlikler semboller ve ritüellerle ifade edilir: bayraklar, bayramlar, düğün ya da mezuniyet gibi geçiş törenleri.',
      ],
      ejemplo: {
        enunciado: 'Bir gezgin, başka bir ülkenin yemeklerinin kendi yemeklerine benzemediği için «tuhaf» olduğunu söylüyor. Nasıl bir tutum sergiliyor?',
        pasos: [{ texto: 'Kendi kültürünü normalin ölçüsü kabul ederek başka bir kültürü yargılıyor.' }, { texto: 'Bu etnosentrizmdir; kültürel görecelik onu o yemekleri kendi bağlamında anlamaya davet ederdi.' }],
      },
      preguntas: [
        { p: 'Sosyal bilimlerde kültür nedir?', o: ['Bir grubun öğrendiği ve paylaştığı her şey', 'Yalnızca müzelerdeki sanat', 'Genlerle kalıtılan şeyler', 'Yalnızca klasik müzik'], c: 0 },
        { p: 'Kültür nasıl aktarılır?', o: ['Öğrenilerek ve aktarılarak', 'Genlerle kalıtılarak', 'Satın alınarak', 'Aktarılmaz'], c: 0 },
        { p: 'Antropoloji neyi inceler?', o: ['İnsan kültürlerinin çeşitliliğini', 'Mineralleri', 'İklimi', 'Gezegenleri'], c: 0 },
        { p: 'Saha çalışması nedir?', o: ['Bir toplulukla birlikte yaşayıp katılarak gözlemlemek', 'Bir tarlayı ekip biçmek', 'Yalnızca telefonla anket yapmak', 'Kütüphanede kitap okumak'], c: 0 },
        { p: 'Etnosentrizm nedir?', o: ['Başka kültürleri kendi kültürünün ölçütleriyle yargılamak', 'Başka kültürleri derinlemesine incelemek', 'Birkaç dil konuşmak', 'Şehir merkezinde yaşamak'], c: 0 },
        { p: 'Kültürel görecelik ne önerir?', o: ['Her uygulamayı kendi bağlamında anlamayı', 'Bir kültürün üstün olduğunu', 'Tüm kültürlerin her bakımdan aynı olduğunu', 'Gelenekleri yasaklamayı'], c: 0 },
        { p: 'Düğün ya da mezuniyet hangisine örnektir?', o: ['Geçiş törenlerine', 'Ekonomik kurumlara', 'Yasalara', 'Nüfus sayımlarına'], c: 0 },
        { p: 'Trobriand Adaları\'nda saha çalışmasını kim yaygınlaştırdı?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Platon'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'Nüfus, göç ve şehirler',
      teoria: [
        'Demografi, nüfusu sayılarla inceler. Doğum hızı, bir yılda her 1000 kişiye düşen doğum sayısıdır (‰); ölüm hızı da ölümleri sayar. İkisinin farkı doğal nüfus artışıdır; göçler eklendiğinde gerçek nüfus artışı elde edilir.',
        'İnsanlık 2022\'de 8 milyar kişiyi aştı. Pek çok ülke «demografik dönüşüm»den geçti: önce tıp ve hijyen sayesinde ölüm hızı düşer, nüfus hızla artar, ardından doğum hızı da düşer. Bugün bazı ülkeler yaşlanıyor ve az doğum görüyor.',
        'Göçler, insanları iş, eğitim, aile ya da çatışmalardan ve afetlerden kaçmak için yer değiştirmeye iter. 2007\'den beri insanlığın yarısından fazlası şehirlerde yaşıyor. Nüfus yoğunluğu (km² başına kişi), birbirinden çok farklı bölgeleri karşılaştırmaya yardım eder.',
      ],
      formula: 'doğum hızı (‰) = doğum sayısı / nüfus · 1000 · yoğunluk = nüfus / km²',
      ejemplo: {
        enunciado: '200 000 nüfuslu bir şehirde bir yılda 3000 doğum ve 1600 ölüm oluyor. Doğal nüfus artışı nedir?',
        pasos: [{ texto: 'Doğum hızı: $3000 / 200 000 · 1000 = 15$ ‰. Ölüm hızı: $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Doğal artış: $15 − 8 = 7$ ‰, yani yüzde $0,7$.' }],
      },
      preguntas: [
        { p: 'Demografi neyi inceler?', o: ['Nüfusu', 'Yanardağları', 'Yasaları', 'Fiyatları'], c: 0 },
        { p: 'Doğum hızı nasıl ifade edilir?', o: ['Her 1000 kişiye düşen doğum sayısıyla', 'Ülke başına doğum sayısıyla', 'Km² başına kişi sayısıyla', 'Yaşlıların yüzdesiyle'], c: 0 },
        { p: 'Doğal nüfus artışı nedir?', o: ['Doğum hızı eksi ölüm hızı', 'Doğum hızı artı göç', 'Toplam nüfus', 'Bir ülkenin yüzölçümü'], c: 0 },
        { p: 'İnsanlık 8 milyar kişiyi ne zaman aştı?', o: ['2022\'de', '1900\'de', '1950\'de', 'Henüz aşmadı'], c: 0 },
        { p: 'Demografik dönüşümde önce hangisi düşer?', o: ['Ölüm hızı', 'Doğum hızı', 'Göç', 'Yüzölçümü'], c: 0 },
        { p: 'Nüfus yoğunluğu nasıl hesaplanır?', o: ['Nüfus km²\'ye bölünür', 'Km² nüfusa bölünür', 'Doğumlar ölümlere bölünür', 'Aile başına kişi sayılır'], c: 0 },
        { p: 'İnsanlığın yarısından fazlası ne zamandan beri şehirlerde yaşıyor?', o: ['Yaklaşık 2007\'den beri', 'Orta Çağ\'dan beri', '1800\'den beri', 'Hiç olmadı'], c: 0 },
        { p: 'Sık görülen bir göç nedeni hangisidir?', o: ['İş aramak', 'Burç değiştirmek', 'Yüzme öğrenmek', 'Tutulma izlemek'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Arz, talep ve kararlar',
      teoria: [
        'Ekonomi, ihtiyaçları karşılamak için kıt kaynakları nasıl kullandığımızı inceler. Her şeye sahip olamayacağımız için seçim yapmak vazgeçmek demektir: fırsat maliyeti, vazgeçtiğin en iyi seçeneğin değeridir. Bir saatlik ders çalışmak, sana oynayamadığın bir saate mal olur.',
        'Piyasada talep, tüketicilerin her fiyatta ne kadar almak istediğidir: fiyat arttıkça daha az alınır. Arz ise üreticilerin ne kadar satmak istediğidir: fiyat arttıkça daha çok sunulur. İkisinin kesiştiği yerde denge fiyatı bulunur.',
        'Fiyat dengenin üstündeyse ürün artar (arz fazlası); altındaysa yetmez (kıtlık). Yasayla dengenin altında belirlenen bir tavan fiyat kıtlığa yol açar. Bir şeye olan talep, örneğin moda yüzünden arttığında, fiyatı da yükselme eğilimi gösterir.',
      ],
      formula: 'denge: Qd = Qs',
      ejemplo: {
        enunciado: 'Talep Qd = 100 − 2·P, arz ise Qs = 20 + 2·P. Denge fiyatı nedir?',
        pasos: [{ texto: 'Eşitle: $100 − 2·P = 20 + 2·P$, yani $80 = 4·P$.' }, { texto: '$P = 20$ ve el değiştiren miktar $Q = 20 + 2 · 20 = 60$ birimdir.' }],
      },
      preguntas: [
        { p: 'Fırsat maliyeti nedir?', o: ['Vazgeçtiğin en iyi seçeneğin değeri', 'İndirimdeki bir ürünün fiyatı', 'Bir vergi', 'Asgari ücret'], c: 0 },
        { p: 'Bir ürünün fiyatı artarsa talep edilen miktar genellikle…', o: ['Azalır', 'Artar', 'Değişmez', 'Tamamen kaybolur'], c: 0 },
        { p: 'Fiyat artarsa arz edilen miktar genellikle…', o: ['Artar', 'Azalır', 'Değişmez', 'Sıfıra iner'], c: 0 },
        { p: 'Denge fiyatı nedir?', o: ['Talep edilen miktarın arz edilen miktara eşit olduğu fiyat', 'Mümkün olan en yüksek fiyat', 'Her zaman hükümetin belirlediği fiyat', 'Maliyet fiyatı'], c: 0 },
        { p: 'Fiyat dengenin altındaysa ortaya çıkan durum…', o: ['Kıtlıktır', 'Arz fazlasıdır', 'Dengedir', 'Kesinlikle enflasyondur'], c: 0 },
        { p: 'Dengenin altında belirlenen bir tavan fiyat neye yol açar?', o: ['Kıtlığa', 'Ürün fazlasına', 'Daha çok arza', 'Hiçbir şeye'], c: 0 },
        { p: 'Bir ürün moda olur ve talebi artarsa fiyatı genellikle…', o: ['Yükselir', 'Düşer', 'Hep aynı kalır', 'Sıfıra iner'], c: 0 },
        { p: 'Ekonomi neyi inceler?', o: ['İhtiyaçları karşılamak için kıt kaynakların nasıl kullanılacağını', 'Yalnızca bankalardaki parayı', 'Yalnızca borsayı', 'Kayaçları ve mineralleri'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'GSYH, enflasyon ve istihdam',
      teoria: [
        'Makroekonomi, bir ülkenin ekonomisine bütün olarak bakar. Gayrisafi yurt içi hasıla (GSYH), bir yılda üretilen tüm nihai mal ve hizmetlerin değeridir; nüfusa bölündüğünde kişi başına GSYH elde edilir. Ülkeleri karşılaştırmak için kullanışlıdır, ama servetin nasıl dağıldığını da refahı da ölçmez.',
        'Enflasyon, fiyatların genel olarak artmasıdır: aynı parayla daha az şey alınır. Bir ürün sepetinin fiyat endeksiyle ölçülür. Düşük ve istikrarlı enflasyon sağlıklı kabul edilir; çok yüksek enflasyon ise özellikle sabit maaşla geçinenleri yoksullaştırır.',
        'İşsizlik, iş arayıp bulamayan kişileri sayar. Hükümetler maliye politikasını (vergiler ve kamu harcamaları), merkez bankaları ise para politikasını (faiz oranları) kullanır: faizleri artırmak krediyi pahalılaştırır ve genellikle enflasyonu frenler.',
      ],
      formula: 'enflasyon (%) = (yeni fiyat − eski fiyat) / eski fiyat · 100',
      ejemplo: {
        enunciado: 'Bir sepet 500 iken bir yıl sonra 530 oluyor. Enflasyon yüzde kaç oldu?',
        pasos: [{ texto: 'Artış: $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$, yani yüzde 6.' }],
      },
      preguntas: [
        { p: 'GSYH neyi ölçer?', o: ['Bir yılda üretilen nihai mal ve hizmetlerin değerini', 'Nüfusu', 'Hanelerin borcunu', 'Petrol fiyatını'], c: 0 },
        { p: 'Kişi başına GSYH nedir?', o: ['GSYH\'nin nüfusa bölünmesi', 'Bir şehrin GSYH\'si', 'Asgari ücret', 'Kişi başına düşen vergiler'], c: 0 },
        { p: 'Kişi başına GSYH neyi iyi ölçmez?', o: ['Servetin nasıl dağıldığını', 'Toplam üretimi', 'Ekonominin büyüklüğünü', 'Üretilenin değerini'], c: 0 },
        { p: 'Enflasyon nedir?', o: ['Fiyatların genel olarak artması', 'Maaşların düşmesi', 'Nüfusun artması', 'Bir vergi türü'], c: 0 },
        { p: 'Yüksek enflasyon en çok kime zarar verir?', o: ['Sabit maaşla geçinenlere', 'Hiç kimseye', 'Yalnızca bankalara', 'Yalnızca turistlere'], c: 0 },
        { p: 'Maliye politikası nedir?', o: ['Vergiler ve kamu harcamaları', 'Polisin kararları', 'Trafik kuralları', 'Sınır denetimi'], c: 0 },
        { p: 'Merkez bankası enflasyonu frenlemek için genellikle ne yapar?', o: ['Faiz oranlarını artırır', 'Daha çok para basar', 'Tüm vergileri düşürür', 'Dükkânları kapatır'], c: 0 },
        { p: 'Kim işsiz sayılır?', o: ['İş arayıp bulamayan kişi', 'Maaşı olmayan herkes', 'Öğrenciler', 'Emekliler'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Ticaret ve küreselleşme',
      teoria: [
        'Ülkeler ticaret yapar, çünkü hiçbiri her şeyi iyi üretemez. Adam Smith uzmanlaşmayı savundu, David Ricardo ise karşılaştırmalı üstünlüğü açıkladı: başkası her konuda daha iyi olsa bile, fırsat maliyetinin en düşük olduğu şeyi üretip gerisini takas etmek kârlıdır.',
        'İhracat bir ülkenin yurt dışına sattıkları, ithalat ise satın aldıklarıdır. Gümrük vergileri ithalattan alınan vergilerdir: yabancı malları pahalılaştırır ve yerli üreticileri korur, ama tüketiciler için fiyatları yükseltir. Dış ticaret dengesi, ihracatı ve ithalatı karşılaştırır.',
        'Küreselleşme, dünya ekonomilerinin giderek daha çok birbirine bağlanmasıdır. Bir telefon bir ülkede tasarlanır, parçaları başka ülkelerde üretilir ve bir başkasında monte edilir: bu, küresel bir değer zinciridir. Daha ucuz ürünler ve büyüme getirir, ama ülkeler arasında bağımlılık ve bazı sektörler için zorluklar da doğurur.',
      ],
      ejemplo: {
        enunciado: 'Bir ülke ithal otomobillere yüzde 20 gümrük vergisi koyuyor. Ne gibi etkiler beklersin?',
        pasos: [{ texto: 'Yabancı otomobiller pahalanır; bu da yerli üreticilerin işine yarar.' }, { texto: 'Tüketiciler daha çok öder ve daha az ucuz seçenek arasından seçim yapabilir.' }],
      },
      preguntas: [
        { p: 'Ülkeler neden ticaret yapar?', o: ['Hiçbiri her şeyi iyi üretemediği için', 'BM zorunlu kıldığı için', 'Yalnızca turizm için', 'Ticaret yapmazlar'], c: 0 },
        { p: 'Karşılaştırmalı üstünlüğü kim açıkladı?', o: ['David Ricardo', 'Karl Marx', 'Aristoteles', 'Newton'], c: 0 },
        { p: 'İhracat nedir?', o: ['Bir ülkenin yurt dışına sattıkları', 'Bir ülkenin yurt dışından aldıkları', 'İç vergiler', 'Gelen turistler'], c: 0 },
        { p: 'Gümrük vergisi nedir?', o: ['İthalattan alınan bir vergi', 'İhracata verilen bir sübvansiyon', 'Bir para birimi türü', 'Bir barış antlaşması'], c: 0 },
        { p: 'Gümrük vergisi genellikle kime zarar verir?', o: ['Daha çok ödeyen tüketicilere', 'Yerli üreticilere', 'Hiç kimseye', 'Yalnızca hükümete'], c: 0 },
        { p: 'Dış ticaret dengesi nedir?', o: ['İhracat ile ithalatın karşılaştırılması', 'Pazardaki bir terazi', 'Aile bütçesi', 'Şirket sayısı'], c: 0 },
        { p: 'Küresel değer zinciri nedir?', o: ['Bir malın üretiminin birkaç ülkeye dağılması', 'Bir mağaza zinciri', 'Bir mücevher', 'Uluslararası bir banka'], c: 0 },
        { p: 'Adam Smith neyi savundu?', o: ['Uzmanlaşmayı ve takası', 'Her ülkenin her şeyi kendi başına üretmesini', 'Ticaretin yasaklanmasını', 'Paranın kaldırılmasını'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'Devlet ve hükümet',
      teoria: [
        'Bir devletin toprağı, nüfusu ve egemen yetkiye sahip bir hükümeti vardır: yasa yapabilir, vergi toplayabilir ve adaleti uygulayabilir. Max Weber devleti, kendi topraklarında meşru güç kullanma tekeliyle tanımladı.',
        'Farklı yönetim biçimleri vardır. Demokraside iktidar, temsilcilerini özgür ve düzenli seçimlerle belirleyen yurttaşlardan gelir; otokraside ise iktidar, gerçek bir denetime tabi olmayan bir kişide ya da grupta toplanır. Monarşi mutlak ya da parlamenter olabilir; cumhuriyette ise devlet başkanı seçimle belirlenir.',
        'Montesquieu, güçlerin birbirini denetlemesi için kuvvetler ayrılığını önerdi: yasama yasaları yapar, yürütme onları uygular ve ülkeyi yönetir, yargı ise yasalara uyulup uyulmadığına karar verir. Anayasa, devleti düzenleyen ve hakları tanıyan en üstün yasadır.',
      ],
      ejemplo: {
        enunciado: 'Bir mahkeme, anayasaya aykırı olduğu için bir yasayı iptal ediyor. Burada hangi ilke işliyor?',
        pasos: [{ texto: 'Yargı, yasamanın yaptığını denetliyor.' }, { texto: 'Bu kuvvetler ayrılığıdır ve anayasa en üstün yasadır.' }],
      },
      preguntas: [
        { p: 'Bir devletin unsurları nelerdir?', o: ['Toprak, nüfus ve egemen bir hükümet', 'Yalnızca bir bayrak', 'Yalnızca bir ordu', 'Yalnızca bir başkent'], c: 0 },
        { p: 'Weber devleti nasıl tanımladı?', o: ['Meşru güç kullanma tekeliyle', 'Zenginliğiyle', 'Diliyle', 'Diniyle'], c: 0 },
        { p: 'Demokraside iktidar nereden gelir?', o: ['Yurttaşlardan', 'Tek bir aileden', 'Ordudan', 'Bankalardan'], c: 0 },
        { p: 'Kuvvetler ayrılığını kim önerdi?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'Yasama ne yapar?', o: ['Yasaları yapar', 'Suçları yargılar', 'Orduyu tek başına yönetir', 'Trafik cezalarını tahsil eder'], c: 0 },
        { p: 'Yargı ne yapar?', o: ['Yasalara uyulup uyulmadığına karar verir', 'Yasaları yapar', 'Günlük yönetimi yürütür', 'Seçimleri her zaman düzenler'], c: 0 },
        { p: 'Anayasa nedir?', o: ['Devleti düzenleyen en üstün yasa', 'Bir okul yönetmeliği', 'Bir iş sözleşmesi', 'Ulusal marş'], c: 0 },
        { p: 'Cumhuriyeti ayırt eden nedir?', o: ['Devlet başkanının seçimle belirlenmesi', 'Her zaman bir kralının olması', 'Yasalarının olmaması', 'Hükümetinin olmaması'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'İnsan hakları ve vatandaşlık',
      teoria: [
        'İnsan hakları, köken, cinsiyet, din ya da görüş ayrımı olmaksızın, yalnızca insan olduğu için herkesin sahip olduğu haklardır. Evrenseldir, devredilemez (elinden alınamaz ve satılamaz) ve bölünemez. İnsan Hakları Evrensel Beyannamesi 1948\'de BM tarafından kabul edildi.',
        'Genellikle medeni ve siyasi haklar (yaşam, ifade özgürlüğü, oy hakkı, adil yargılanma) ile ekonomik, sosyal ve kültürel haklar (eğitim, sağlık, çalışma, barınma) olarak gruplanır. Daha yakın zamanda sağlıklı bir çevre hakkı gibi kolektif haklardan da söz edilmektedir.',
        'Vatandaşlık, hakları ve ödevleri olan bir siyasi topluluğa aidiyettir: oy vermek, vergi ödemek, yasalara uymak, katılmak. Haklar mahkemeler, kamu denetçileri ve uluslararası kuruluşlarca korunur ve toplumun katılımıyla genişler.',
      ],
      ejemplo: {
        enunciado: 'Bir kişi yargılanmadan ve avukatı olmadan tutuklanıp mahkûm ediliyor. Hangi hak ihlal ediliyor?',
        pasos: [{ texto: 'Suçlanan herkesin bağımsız bir mahkeme önünde kendini savunma hakkı vardır.' }, { texto: 'Evrensel Beyanname\'de tanınan medeni bir hak olan adil yargılanma hakkı ihlal ediliyor.' }],
      },
      preguntas: [
        { p: 'İnsan haklarına kim sahiptir?', o: ['Yalnızca insan olduğu için herkes', 'Yalnızca bir ülkenin vatandaşları', 'Yalnızca yetişkinler', 'Yalnızca vergi ödeyenler'], c: 0 },
        { p: 'İnsan Hakları Evrensel Beyannamesi ne zaman kabul edildi?', o: ['1948\'de', '1789\'da', '1918\'de', '2000\'de'], c: 0 },
        { p: 'Hakların devredilemez olması ne demektir?', o: ['Elinden alınamaz ve satılamaz olmaları', 'Yalnızca yabancılar için olmaları', 'Her yıl değişmeleri', 'Satın alınmaları'], c: 0 },
        { p: 'Hangisi medeni ve siyasi bir haktır?', o: ['İfade özgürlüğü', 'Barınma', 'Sağlık', 'Ücretli izin'], c: 0 },
        { p: 'Hangisi ekonomik, sosyal ya da kültürel bir haktır?', o: ['Eğitim', 'Oy hakkı', 'Adil yargılanma', 'Toplanma özgürlüğü'], c: 0 },
        { p: 'Vatandaşlık nedir?', o: ['Hakları ve ödevleri olan bir siyasi topluluğa ait olmak', 'Bir şehirde yaşamak', 'Seyahat için pasaport sahibi olmak', 'Toplu taşımaya ücret ödemek'], c: 0 },
        { p: 'Hangisi bir vatandaşlık ödevidir?', o: ['Yasalara uymak', 'Araba sahibi olmak', 'Yurt dışına seyahat etmek', 'Sosyal medya kullanmak'], c: 0 },
        { p: 'Haklar ihlal edildiğinde onları kim korur?', o: ['Mahkemeler, kamu denetçileri ve uluslararası kuruluşlar', 'Hiç kimse', 'Yalnızca medya', 'Şirketler'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Uluslararası ilişkiler',
      teoria: [
        'Uluslararası ilişkiler, devletlerin ve diğer aktörlerin —uluslararası kuruluşlar, şirketler ve sivil toplum kuruluşları— birbiriyle nasıl ilişki kurduğunu inceler. 1648 Vestfalya Barışı, birbirini eşit kabul eden egemen devletler sisteminin başlangıcı olarak görülür.',
        'Diplomasi, anlaşmazlıkları elçilikler ve antlaşmalar aracılığıyla müzakere ederek çözer. İkinci Dünya Savaşı\'nın ardından 1945\'te barışı korumak ve iş birliğini geliştirmek için Birleşmiş Milletler (BM) kuruldu; Güvenlik Konseyi\'nin veto hakkına sahip beş daimi üyesi vardır.',
        'Bölgesel ve alana özgü kuruluşlar da vardır: Avrupa Birliği, Afrika Birliği, Dünya Ticaret Örgütü ya da Dünya Sağlık Örgütü. İklim, salgınlar ve göç gibi büyük sorunlar tek bir sınıra sığmaz ve iklim konusundaki Paris Anlaşması gibi iş birliği gerektirir.',
      ],
      ejemplo: {
        enunciado: 'İki ülke bir sınır konusunda anlaşmazlığa düşüyor ve kararı uluslararası bir mahkemeye bırakmayı kabul ediyor. Hangi yolu seçiyorlar?',
        pasos: [{ texto: 'Güç kullanmaktan vazgeçip uluslararası hukuka dayalı bir çözüm arıyorlar.' }, { texto: 'Bu, BM\'nin Uluslararası Adalet Divanı\'nın sunduğu türden barışçıl bir yoldur.' }],
      },
      preguntas: [
        { p: 'Egemen devletler sisteminin başlangıcı olarak hangi antlaşma kabul edilir?', o: ['Vestfalya Barışı', 'Paris Anlaşması', 'Magna Carta', 'Maastricht Antlaşması'], c: 0 },
        { p: 'BM ne zaman kuruldu?', o: ['1945\'te', '1918\'de', '1648\'de', '1989\'da'], c: 0 },
        { p: 'BM ne amaçla kuruldu?', o: ['Barışı korumak ve iş birliğini geliştirmek için', 'Tüm ülkeleri yönetmek için', 'Olimpiyat Oyunları\'nı düzenlemek için', 'Bir dünya parası çıkarmak için'], c: 0 },
        { p: 'Güvenlik Konseyi\'nin kaç daimi üyesi vardır?', o: ['Beş', 'On', 'Bir', 'Tüm ülkeler'], c: 0 },
        { p: 'Diplomasi nedir?', o: ['Anlaşmazlıkları müzakereyle çözmek', 'Savaş ilan etmek', 'Sınırları kapatmak', 'Gümrük vergilerini artırmak'], c: 0 },
        { p: 'Dünya ticaretiyle hangi kuruluş ilgilenir?', o: ['Dünya Ticaret Örgütü', 'Dünya Sağlık Örgütü', 'UNESCO', 'FIFA'], c: 0 },
        { p: 'Küresel sorunlar neden iş birliği gerektirir?', o: ['Tek bir sınıra sığmadıkları için', 'Moda olduğu için', 'Küçük oldukları için', 'Gerektirmez'], c: 0 },
        { p: 'Paris Anlaşması ne hakkındadır?', o: ['İklim değişikliği', 'Şarap ticareti', 'Fransız Devrimi', 'Futbol'], c: 0 },
      ],
      fechas: [
        { t: 'Vestfalya Barışı', a: 1648 },
        { t: 'ABD Anayasası', a: 1787 },
        { t: 'İnsan ve Yurttaş Hakları Bildirgesi', a: 1789 },
        { t: 'BM\'nin kuruluşu', a: 1945 },
        { t: 'İnsan Hakları Evrensel Beyannamesi', a: 1948 },
        { t: 'Maastricht Antlaşması (Avrupa Birliği)', a: 1992 },
        { t: 'Dünya Ticaret Örgütü\'nün kuruluşu', a: 1995 },
        { t: 'İklim konusunda Paris Anlaşması', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Toplum içinde nasıl örgütlendiğimiz, kültürün ne olduğu ve nüfusun, göçlerin ve şehirlerin nasıl değiştiği.',
      errores: [
        'Kültürün genlerle kalıtıldığını sanmak: kültür öğrenilir.',
        'Başka gelenekleri bağlamlarını anlamadan «tuhaf» diye yargılamak.',
        'Doğal nüfus artışını (doğumlar eksi ölümler) göçleri de kapsayan toplam artışla karıştırmak.',
      ],
      consejo: 'Bugün üstlendiğin üç rolü ve her birinde senden ne beklendiğini düşün.',
    },
    economia: {
      intro: 'Kıt kaynaklarla nasıl karar verdiğimiz, fiyatların nasıl oluştuğu ve GSYH\'nin, enflasyonun ve ülkeler arası ticaretin neyi ölçtüğü.',
      errores: [
        'Fırsat maliyetini unutmak: bir şeyi seçmek her zaman başka bir şeyden vazgeçmektir.',
        'TEK bir fiyatın artmasını, fiyatların genel artışı olan enflasyonla karıştırmak.',
        'Kişi başına GSYH\'yi herkesin refahının ölçüsü saymak: servetin nasıl dağıldığını söylemez.',
      ],
      consejo: 'Dengeyi bulmak için talebi arza eşitle ve P\'yi çöz.',
    },
    politica: {
      intro: 'Devletin ne olduğu, iktidarın nasıl paylaşıldığı, hangi haklara sahip olduğumuz ve ülkelerin birbiriyle nasıl ilişki kurduğu.',
      errores: [
        'Devleti hükümetle karıştırmak: hükümet değişir, devlet kalır.',
        'İnsan haklarının yalnızca bir ülkenin vatandaşlarına ait olduğunu sanmak: herkese aittir.',
        'BM\'yi bir dünya hükümeti sanmak: egemen devletler arasında eşgüdüm sağlar.',
      ],
      consejo: 'Ülkenin anayasasını bul ve üç kuvveti nasıl paylaştırdığına bak.',
    },
  },
}
