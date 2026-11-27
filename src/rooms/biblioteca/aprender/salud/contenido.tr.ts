import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'İnsan vücudu',
    nutricion: 'Beslenme',
    prevencion: 'Korunma ve ilk yardım',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Vücudun sistemleri',
      teoria: [
        'Vücut katmanlar hâlinde düzenlenmiştir: hücreler, dokular, organlar ve sistemler. Her sistem birlikte çalışan organları bir araya getirir: sindirim sistemi besinleri işler, solunum sistemi gaz alışverişi yapar, dolaşım sistemi kanı dağıtır, sinir sistemi yönetir, bağışıklık sistemi savunur.',
        'Sistemler tek başına çalışmaz: koşarken sinir sistemi emri verir, kaslar ve kemikler (hareket sistemi) hareket eder, solunum sistemi daha çok oksijen alır, dolaşım sistemi de onu kaslara daha hızlı taşır.',
        'Homeostaz, vücudun içeride koruduğu dengedir: 37 °C civarında bir sıcaklık, su, kan şekeri, tansiyon. Bir şey saptığında vücut tepki verir: sıcakta terlemek ya da soğukta titremek buna örnektir.',
      ],
      ejemplo: {
        enunciado: 'Bir elma yediğinde hangi sistemler devreye girer?',
        pasos: [{ texto: 'Sindirim sistemi onu parçalar, sindirir ve besinlerini bağırsakta emer.' }, { texto: 'Dolaşım sistemi bu besinleri dağıtır, sinir sistemi de çiğnemeyi ve yutmayı yönetir.' }],
      },
      preguntas: [
        { p: 'Vücudun düzenlenişinin doğru sırası hangisidir?', o: ['Hücreler, dokular, organlar, sistemler', 'Organlar, hücreler, sistemler, dokular', 'Dokular, hücreler, sistemler, organlar', 'Sistemler, organlar, hücreler, dokular'], c: 0 },
        { p: 'Oksijen ve karbondioksit alışverişini hangi sistem yapar?', o: ['Solunum sistemi', 'Sindirim sistemi', 'Sinir sistemi', 'Boşaltım sistemi'], c: 0 },
        { p: 'Vücudu mikroplara karşı hangi sistem savunur?', o: ['Bağışıklık sistemi', 'İskelet sistemi', 'Sindirim sistemi', 'Endokrin sistem'], c: 0 },
        { p: 'Homeostaz nedir?', o: ['Vücudun içeride koruduğu denge', 'Bir kan hastalığı', 'Kemiklerin büyümesi', 'Yağların sindirimi'], c: 0 },
        { p: 'Sıcakta neden terleriz?', o: ['Vücut sıcaklığını düşürmek için', 'Su kazanmak için', 'Daha iyi sindirmek için', 'Enerji üretmek için'], c: 0, x: 'Ter buharlaşırken deriden ısı alır.' },
        { p: 'Kanı süzen ve idrar üreten organ hangisidir?', o: ['Böbrek', 'Karaciğer', 'Akciğer', 'Mide'], c: 0 },
        { p: 'Normal vücut sıcaklığı yaklaşık kaç derecedir?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'İnsülin gibi hormonları hangi sistem üretir?', o: ['Endokrin sistem', 'Solunum sistemi', 'Kas sistemi', 'Lenf sistemi'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'Kalp ve dolaşım',
      teoria: [
        'Kalp, dört boşluğu (iki kulakçık ve iki karıncık) olan ve durmadan pompalayan bir kastır. Atardamarlar kanı kalpten uzaklaştırır, toplardamarlar geri getirir; incecik kılcal damarlar her hücreyle alışverişi sağlar.',
        'İki dolaşım vardır: kanı oksijen almak için akciğerlere götüren küçük dolaşım ve onu bütün vücuda dağıtan büyük dolaşım. Dinlenirken bir yetişkinin kalbi genellikle dakikada 60 ile 100 arasında atar.',
        'Nabız bilekten ya da boyundan ölçülür: 15 saniyedeki atımlar sayılıp 4 ile çarpılır. En yüksek kalp atım hızının basit bir tahmini $220 − yaş$ formülüdür; egzersizin şiddetini ayarlamaya yarar.',
      ],
      formula: 'MaksKAH ≈ 220 − yaş',
      ejemplo: {
        enunciado: '15 saniyede 18 atım sayıyorsun. Nabzın kaç?',
        pasos: [{ texto: '15 saniye bir dakikanın dörtte biridir: 4 ile çarp.' }, { texto: '$18 · 4 = 72$ atım/dakika: dinlenirken normal.' }],
      },
      preguntas: [
        { p: 'İnsan kalbinin kaç boşluğu vardır?', o: ['Dört', 'İki', 'Üç', 'Altı'], c: 0 },
        { p: 'Kanı kalpten vücuda hangi damarlar taşır?', o: ['Atardamarlar', 'Toplardamarlar', 'Sinirler', 'Lenf damarları'], c: 0 },
        { p: 'Hücrelerle madde alışverişi nerede olur?', o: ['Kılcal damarlarda', 'Aortta', 'Kulakçıklarda', 'Kapakçıklarda'], c: 0 },
        { p: 'Küçük dolaşım ne işe yarar?', o: ['Kanın oksijen almasına', 'Besinleri sindirmeye', 'İdrarı süzmeye', 'Hormon üretmeye'], c: 0 },
        { p: 'Bir yetişkinin dinlenme nabzı normalde kaçtır?', o: ['Dakikada 60 ile 100 arası', '20 ile 40 arası', '150 ile 200 arası', '220’den fazla'], c: 0 },
        { p: 'Nabız kolayca nereden ölçülür?', o: ['Bilekten ya da boyundan', 'Dizden', 'Kulaktan', 'Dirsekten'], c: 0 },
        { p: '220 − yaş formülüne göre 40 yaşında tahmini en yüksek kalp atım hızı kaçtır?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ atım/dakika.' },
        { p: 'Kalbi sağlıklı tutmaya ne yardım eder?', o: ['Düzenli egzersiz ve sigara içmemek', 'Daha az uyumak', 'Daha çok tuz yemek', 'Bütün gün oturmak'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'Beyin ve sinirler',
      teoria: [
        'Sinir sisteminin merkezî bir bölümü (beyin ve omurilik) ve çevresel bir bölümü (bütün vücuda ulaşan sinirler) vardır. Hücreleri olan nöronlar, sinapslar üzerinden elektriksel ve kimyasal sinyallerle iletişim kurar.',
        'Beynin her bölgesi uzmanlaşmıştır: ön korteks plan yapar ve karar verir, arka kafa lobu görmeyi işler, beyincik hareketi ve dengeyi düzenler, beyin sapı da solunumu ve kalp atışını kontrol eder.',
        'Elini sıcak bir şeyden çekmek gibi refleksler, beyni beklemeden omurilikten geçer: bu yüzden çok hızlıdır. İyi uyku çok önemlidir: uykuda beyin anıları pekiştirir ve atıklardan temizlenir.',
      ],
      ejemplo: {
        enunciado: 'Sıcak bir tencereye dokunuyorsun ve acıyı hissetmeden elini çekiyorsun. Neden?',
        pasos: [{ texto: 'Bu bir reflekstir: sinyal sinirden omuriliğe gider ve kasa geri döner.' }, { texto: 'Acı hissini oluşturan beyne giden haber bir an sonra ulaşır.' }],
      },
      preguntas: [
        { p: 'Merkezî sinir sistemini ne oluşturur?', o: ['Beyin ve omurilik', 'Kol ve bacak sinirleri', 'Kalp ve damarlar', 'Gözler ve kulaklar'], c: 0 },
        { p: 'Sinir uyarılarını ileten hücrelere ne denir?', o: ['Nöron', 'Alyuvar', 'Kemik hücresi', 'Kan pulcuğu'], c: 0 },
        { p: 'İki nöron arasındaki bağlantıya ne denir?', o: ['Sinaps', 'Atardamar', 'Alveol', 'Tendon'], c: 0 },
        { p: 'Beynin hangi bölümü dengeyi düzenler?', o: ['Beyincik', 'Ön lob', 'Hipofiz', 'Talamus'], c: 0 },
        { p: 'Beyin sapı neyi kontrol eder?', o: ['Solunumu ve kalp atışını', 'Yazılı dili', 'Renkli görmeyi', 'Koku almayı'], c: 0 },
        { p: 'Refleksler neden bu kadar hızlıdır?', o: ['Sinyal beyni beklemeden omurilikten geçtiği için', 'İstemli oldukları için', 'Mide onları kontrol ettiği için', 'Kanla taşındıkları için'], c: 0 },
        { p: 'Görmeyi daha çok hangi lob işler?', o: ['Arka kafa lobu', 'Ön lob', 'Şakak lobu', 'Yan kafa lobu'], c: 0 },
        { p: 'Beyin uykuda başka şeylerin yanında ne yapar?', o: ['Anıları pekiştirir', 'Tamamen çalışmayı bırakır', 'Alyuvar üretir', 'Akşam yemeğini sindirir'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Makro besinler',
      teoria: [
        'Makro besinler en çok miktarda yediğimiz ve bize enerji veren besinlerdir: karbonhidratlar (ekmek, pirinç, meyve), proteinler (et, yumurta, baklagiller) ve yağlar (sıvı yağ, kuruyemiş). Enerji kilokalori (kcal) ile ölçülür.',
        'Bir gram karbonhidrat ya da protein yaklaşık 4 kcal, bir gram yağ yaklaşık 9 kcal verir. Bu yüzden yağlı yiyecekler küçük bir hacimde çok enerji taşır. Bir tür karbonhidrat olan lif neredeyse hiç enerji vermez ama sindirime yardım eder.',
        'Proteinler dokuları yapar ve onarır; karbonhidratlar beynin ve kasların en sevdiği yakıttır; yağlar hücre zarlarını oluşturur ve vitamin taşır. Dengeli beslenme üçünü birleştirir; aşırı işlenmiş gıdalardan çok sebze, baklagil ve tam tahıl içerir.',
      ],
      formula: 'kcal = 4 · karbonhidrat + 4 · protein + 9 · yağ',
      ejemplo: {
        enunciado: 'Bir yoğurtta 12 g karbonhidrat, 6 g protein ve 3 g yağ var. Kaç kcal verir?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Bir gram yağ yaklaşık kaç kcal verir?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Bir gram protein yaklaşık kaç kcal verir?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Proteinlerin asıl görevi nedir?', o: ['Dokuları yapmak ve onarmak', 'Deriyi renklendirmek', 'Su depolamak', 'Lif üretmek'], c: 0 },
        { p: 'Bu yiyeceklerden hangisi karbonhidrat bakımından zengindir?', o: ['Pirinç', 'Sıvı yağ', 'Yumurta', 'Tereyağı'], c: 0 },
        { p: 'Lif ne işe yarar?', o: ['Sindirime yardım eder ve neredeyse enerji vermez', 'Çok hızlı enerji verir', 'Kaliteli protein sağlar', 'D vitamini sağlar'], c: 0 },
        { p: 'Bu yiyeceklerden hangisi iyi bir bitkisel protein kaynağıdır?', o: ['Mercimek', 'Şeker', 'Marul', 'Su'], c: 0 },
        { p: 'Kuruyemişler neden bu kadar kaloriliydir?', o: ['Yağ bakımından zengin oldukları için', 'Çok su içerdikleri için', 'Lifli oldukları için', 'Tuzlu oldukları için'], c: 0 },
        { p: 'Beynin en sevdiği yakıt nedir?', o: ['Glikoz (karbonhidrat)', 'Doymuş yağ', 'Protein', 'Tuz'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Kilo, VKİ ve enerji dengesi',
      teoria: [
        'Vücut kitle indeksi kiloyu boyla ilişkilendirir: $VKİ = kilo / boy²$ (kg ve metre). Yetişkinlerde 18,5 ile 24,9 arası normal kilo, 25 ile 29,9 arası fazla kilo, 30 ve üzeri obezite sayılır.',
        'VKİ hızlı bir ölçüttür, tanı değildir: kası yağdan ayırmaz, bu yüzden kaslı bir sporcunun değeri yüksek çıkabilir. Bel çevresi, kalp-damar riskiyle en çok ilişkili olan karın yağı hakkında bilgi verir.',
        'Kilo enerji dengesine göre değişir: harcadığından çok enerji alırsan vücut onu depolar; daha çok harcarsan depoları kullanır. Her gün hareket etmek, iyi uyumak ve az işlenmiş yemek, aşırı diyetlerden daha çok işe yarar.',
      ],
      formula: 'VKİ = kilo (kg) / boy² (m)',
      ejemplo: {
        enunciado: 'Bir kişi 72 kg ve boyu 1,75 m. VKİ’si kaç?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: normal kilo.' }],
      },
      preguntas: [
        { p: 'VKİ neyi ilişkilendirir?', o: ['Kiloyu boyla', 'Yaşı nabızla', 'Yağı suyla', 'Boyu yaşla'], c: 0 },
        { p: 'Yetişkinlerde hangi VKİ normal kilo sayılır?', o: ['18,5 ile 24,9 arası', '10 ile 15 arası', '30 ile 35 arası', '40’ın üstü'], c: 0 },
        { p: 'Bir yetişkinde 27 VKİ neyi gösterir?', o: ['Fazla kiloyu', 'Zayıflığı', 'Normal kiloyu', 'İleri obeziteyi'], c: 0 },
        { p: 'VKİ’nin bir sınırlılığı nedir?', o: ['Kası yağdan ayırmaz', 'Yalnızca çocuklar için geçerlidir', 'Kan tahlili gerektirir', 'Her saat değişir'], c: 0 },
        { p: 'Hangi ölçüm karın yağı hakkında bilgi verir?', o: ['Bel çevresi', 'Ayakkabı numarası', 'Nabız', 'Sıcaklık'], c: 0 },
        { p: 'Haftalarca harcadığından çok enerji alırsan genellikle…', o: ['Kilo alırsın', 'Kilo verirsin', 'Hep aynı kalırsın', 'Boyun uzar'], c: 0 },
        { p: 'Uzun vadede sağlıklı bir kiloya en çok ne yardım eder?', o: ['Her gün hareket ve az işlenmiş yemek', 'Öğün atlamak', 'Tek besinli diyetler', 'Çok az uyumak'], c: 0 },
        { p: '60 kg olan bir kişinin boyu 1,60 m. VKİ’si yaklaşık kaçtır?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitaminler, mineraller ve su',
      teoria: [
        'Mikro besinler az miktarda gerekir ama vazgeçilmezdir. Vitaminler süreçleri düzenler: C bağışıklığa ve demir emilimine, D kalsiyumun kemiğe yerleşmesine, A görmeye, B12 alyuvar yapımına yardım eder.',
        'Mineraller yapı kurar ve işlevleri düzenler: kalsiyum kemikleri; demir, oksijen taşıyan hemoglobini; sodyum ve potasyum sıvı dengesini. Fazla tuz yüksek tansiyonla ilişkilidir.',
        'Su, vücut ağırlığının yarısından fazlasıdır. Nefes alırken, terlerken ve idrar yaparken kaybedilir ve yerine konmalıdır; susuzluk ve koyu idrar eksik olduğunu haber verir. Çeşitli meyve ve sebzeler neredeyse bütün mikro besinleri sağlar.',
      ],
      ejemplo: {
        enunciado: 'Mercimeğin yanında C vitamini bakımından zengin meyve yemek neden iyidir?',
        pasos: [{ texto: 'Mercimek, zor emilen bitkisel demir sağlar.' }, { texto: 'C vitamini bu emilimi artırır.' }],
      },
      preguntas: [
        { p: 'Kalsiyumun kemiklere yerleşmesine hangi vitamin yardım eder?', o: ['D', 'C', 'K', 'B1'], c: 0 },
        { p: 'Hemoglobinin yapısında hangi mineral vardır?', o: ['Demir', 'Sodyum', 'İyot', 'Flor'], c: 0 },
        { p: 'Fazla tuz neyle ilişkilidir?', o: ['Yüksek tansiyonla', 'Miyopla', 'Saç dökülmesiyle', 'Uykusuzlukla'], c: 0 },
        { p: 'Hangi vitamin güneş ışığıyla deride üretilir?', o: ['D', 'A', 'C', 'B12'], c: 0 },
        { p: 'Hangi işaret su eksikliğini gösterir?', o: ['Susuzluk ve koyu idrar', 'Çok açık renkli idrar', 'Daha çok enerji', 'Tatlı isteği'], c: 0 },
        { p: 'Kemikler ve dişler için hangi mineral çok önemlidir?', o: ['Kalsiyum', 'Sodyum', 'Bakır', 'Demir'], c: 0 },
        { p: 'Daha çok hayvansal gıdalarda bulunan ve alyuvar yapan vitamin hangisidir?', o: ['B12', 'C', 'E', 'K'], c: 0 },
        { p: 'Vücut ağırlığının yaklaşık ne kadarı sudur?', o: ['Yarısından fazlası', 'Yaklaşık %10’u', 'Yaklaşık %90’ı', 'Neredeyse hiç'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Sağlıklı alışkanlıklar',
      teoria: [
        'Sağlığın büyük kısmı gündelik hayatta belirlenir. Yetişkinler için genel öneri, haftada en az 150 dakika orta düzeyde hareket (tempolu yürüyüş gibi), haftada iki gün kuvvet egzersizi ve saatlerce oturmak yerine sık sık hareket etmektir.',
        '7 ile 9 saat uyumak vücudun onarılmasını ve zihnin öğrendiklerini pekiştirmesini sağlar. Düzenli saatler, yatmadan önce az ekran ve karanlık, serin bir oda daha iyi uyumaya yardım eder.',
        'Sigara içmemek, alkolü sınırlamak, ruh sağlığına özen göstermek ve düzenli kontroller (tansiyon, tahliller, yaşa göre taramalar) birçok hastalığı önler. Küçük ve sürekli değişiklikler, ani olanlardan daha iyi sonuç verir.',
      ],
      ejemplo: {
        enunciado: 'Haftada 5 gün 30 dakika tempolu yürüyorsun. Hareket önerisini karşılıyor musun?',
        pasos: [{ texto: '$30 · 5 = 150$ dakika orta düzeyde hareket/hafta.' }, { texto: 'Evet: en azını tutturuyorsun. Tamamlamak için iki gün kuvvet egzersizi ekle.' }],
      },
      preguntas: [
        { p: 'Bir yetişkine haftada ne kadar orta düzeyde hareket önerilir?', o: ['En az 150 dakika', '10 dakika', '30 dakika', 'Yalnızca hafta sonu'], c: 0 },
        { p: 'Bir yetişkine kaç saat uyku önerilir?', o: ['7 ile 9', '3 ile 4', '11 ile 12', 'Fark etmez'], c: 0 },
        { p: 'Daha iyi uyumaya ne yardım eder?', o: ['Düzenli saatler ve yatmadan önce az ekran', 'Akşam kahvesi', 'Çok aydınlık bir oda', 'Çok geç ve ağır bir akşam yemeği'], c: 0 },
        { p: 'Kuvvet egzersizi haftada kaç kez önerilir?', o: ['En az iki kez', 'Hiç', 'Ayda bir', 'Günde yedi kez'], c: 0 },
        { p: 'Bu alışkanlıklardan hangisi en çok hastalığı önler?', o: ['Sigara içmemek', 'Kahvaltıyı atlamak', 'Gazlı içecek içmek', 'Televizyon açıkken uyumak'], c: 0 },
        { p: 'Düzenli kontroller ne işe yarar?', o: ['Sorunları erken fark etmeye', 'Uyumaya gerek kalmamasına', 'Hareketin yerini tutmaya', 'Hiçbir şeye'], c: 0 },
        { p: 'Hangi tür alışkanlık değişikliği genellikle daha uzun sürer?', o: ['Küçük ve sürekli olan', 'Ani ve bir günde yapılan', 'Yalnızca tatilde yapılan', 'Hiç takip edilmeyen'], c: 0 },
        { p: 'Saatlerce oturuyorsan ne yapmalısın?', o: ['Sık sık kalkıp hareket etmelisin', 'Daha dik oturup kıpırdamamalısın', 'Daha çok yemelisin', 'Hiçbir şey'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Mikroplar, savunma ve aşılar',
      teoria: [
        'Birçok hastalığa mikroplar yol açar: bakteriler, virüsler, mantarlar ve parazitler. Hava, temas, kirli su ya da yiyecek veya ısırıklarla bulaşırlar. Elleri yıkamak, bulaşmayı kesmenin en etkili yollarından biridir.',
        'Bağışıklık sistemi işgalcileri tanır ve antikor üretir; ayrıca bir hafızası vardır, bu yüzden bazı hastalıklar tekrarlamaz. Antibiyotikler bakterilere karşı etkilidir, nezle virüsü gibi virüslere karşı değil.',
        'Aşı, bağışıklık sistemine hastalığı geçirmeden bir mikrobu tanımayı öğretir. Çoğunluk aşılandığında mikrop daha az yayılır ve aşı olamayanları da korur (toplum bağışıklığı). Aşılama sayesinde çiçek hastalığı 1980’de yok edildi.',
      ],
      ejemplo: {
        enunciado: 'Nezle için antibiyotik almak neden işe yaramaz?',
        pasos: [{ texto: 'Nezleye bir virüs yol açar.' }, { texto: 'Antibiyotikler yalnızca bakterilere etki eder; gereksiz kullanmak ayrıca bakterilerin direnç kazanmasına yol açar.' }],
      },
      preguntas: [
        { p: 'Antibiyotikler neye karşı etkilidir?', o: ['Bakterilere', 'Virüslere', 'Alerjilere', 'Ağrıya'], c: 0 },
        { p: 'Bağışıklık sistemi işgalcileri etkisiz hâle getirmek için ne üretir?', o: ['Antikor', 'Hormon', 'Sindirim enzimi', 'Glikoz'], c: 0 },
        { p: 'Aşı nasıl çalışır?', o: ['Savunmaya bir mikrobu tanımayı öğretir', 'Vücuttaki bütün mikropları öldürür', 'Akyuvarların yerini alır', 'İlerlemiş her hastalığı iyileştirir'], c: 0 },
        { p: 'Toplum bağışıklığı nedir?', o: ['Çoğunluk aşılandığında herkesin korunması', 'Bulaşıcı bir hastalık', 'Bir tür antibiyotik', 'Yalnızca yetişkinleri aşılamak'], c: 0 },
        { p: 'Aşılar sayesinde 1980’de hangi hastalığın yok edildiği ilan edildi?', o: ['Çiçek hastalığı', 'Grip', 'Nezle', 'Su çiçeği'], c: 0 },
        { p: 'Bulaşmayı önlemenin en etkili yollarından biri nedir?', o: ['Elleri yıkamak', 'Her ihtimale karşı antibiyotik almak', 'Pencere kapalı uyumak', 'Acı yemek'], c: 0 },
        { p: 'Sıradan nezleye ne yol açar?', o: ['Bir virüs', 'Bir bakteri', 'Tek başına soğuk', 'Bir mantar'], c: 0 },
        { p: 'Antibiyotiklerin yanlış kullanımı neye yol açar?', o: ['Bakterilerin direnç kazanmasına', 'Virüslerin yok olmasına', 'Kemiklerin büyümesine', 'Hiçbir şeye'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'İlk yardım',
      teoria: [
        'Acil bir durumda sıra şudur: Koru, Bildir, Kurtar. Önce senin ve yaralının tehlikede olmadığından emin ol, ülkenin acil durum numarasını ara, sonra bildiğin kadarıyla yardım et.',
        'Bir kişi tepki vermiyor ve normal nefes almıyorsa kalp-akciğer canlandırması (KPR) başlatılmalıdır: göğsün ortasına güçlü ve hızlı, dakikada 100–120 bası. Eğitimin varsa 30 bası ile 2 soluğu sırayla uygula; yoksa yalnızca bası yap. Otomatik eksternal defibrilatör (OED) varsa talimatlarına uyarak kullan.',
        'Diğer sık durumlar: kanamada yaraya temiz bir bezle bastır; hafif yanıkta yaklaşık 10–20 dakika serin su, buz ya da ev ilacı yok; boğulmada kişi öksürüyorsa öksürmeye teşvik et, nefes alamıyorsa sırta vuruş ve karın basısı uygula.',
      ],
      formula: 'KPR: 30 bası + 2 soluk · dakikada 100–120',
      ejemplo: {
        enunciado: 'Sokakta yerde yatan birini buluyorsun. İlk ne yaparsın?',
        pasos: [{ texto: 'Koru: trafik ya da başka bir tehlike olmadığını kontrol et.' }, { texto: 'Tepki verip vermediğine ve nefes alıp almadığına bak, acil servisi ara ve normal nefes almıyorsa KPR’ye başla.' }],
      },
      preguntas: [
        { p: 'Acil bir durumda temel sıra nedir?', o: ['Koru, bildir, kurtar', 'Kurtar, koru, bildir', 'Bildir ve uzaklaş', 'Birinin gelmesini bekle'], c: 0 },
        { p: 'KPR’de göğüs basısı hangi hızda yapılır?', o: ['Dakikada 100–120', 'Dakikada 20–30', 'Dakikada 200–250', '10 saniyede bir'], c: 0 },
        { p: 'KPR’ye ne zaman başlanır?', o: ['Kişi tepki vermiyor ve normal nefes almıyorsa', 'Başı ağrıyorsa', 'Ateşi varsa', 'Uyuyor ve iyi nefes alıyorsa'], c: 0 },
        { p: 'Yetişkin KPR’sinde bası ve soluk oranı nedir?', o: ['30 ve 2', '5 ve 1', '15 ve 15', '2 ve 30'], c: 0 },
        { p: 'Hafif bir yanıkta ne yapılır?', o: ['Birkaç dakika serin suyla soğutulur', 'Doğrudan buz konur', 'Tereyağı sürülür', 'Su kabarcıkları patlatılır'], c: 0 },
        { p: 'Kanayan bir yarada ne yapılır?', o: ['Temiz bir bezle bastırılır', 'Alkolle temizlenip açık bırakılır', 'Üstüne toprak konur', 'Görmezden gelinir'], c: 0 },
        { p: 'OED ne işe yarar?', o: ['Kalp ritmini geri getirebilecek bir şok vermeye', 'Ateş ölçmeye', 'Kırıkları sabitlemeye', 'Oksijen vermeye'], c: 0 },
        { p: 'Biri boğuluyor ama güçlü öksürüyorsa ne yaparsın?', o: ['Öksürmeye devam etmesi için cesaretlendirirsin', 'Hemen su verirsin', 'Sırtüstü yatırırsın', 'Göğsüne vurursun'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Vücudun nasıl düzenlendiği ve sistemlerinin nasıl birlikte çalıştığı: pompalayan kalpten yöneten beyne.',
      errores: [
        'Organları ayrı ayrı düşünmek: yaptığın neredeyse her şey birkaç sistemi aynı anda çalıştırır.',
        'Atardamarla toplardamarı karıştırmak: atardamarlar kalpten çıkar, toplardamarlar kalbe döner.',
        'Refleksleri beynin belirlediğini sanmak: omurilikten geçerler.',
      ],
      consejo: 'Nabzını dinlenirken ve birkaç kat merdiven çıktıktan sonra ölç: dolaşımın anında uyum sağladığını göreceksin.',
    },
    nutricion: {
      intro: 'Yiyeceklerin nelerden oluştuğu ve vücutta ne yaptığı: enerji, yapı ve düzenleme, ayrıca kiloyla ilişkisi.',
      errores: [
        'Yağın gram başına karbonhidrat ya da proteinin iki katından fazla enerji verdiğini unutmak.',
        'VKİ’yi tanı gibi görmek: kası yağdan ayırmayan bir ölçüttür.',
        'Vitaminlerin enerji verdiğini sanmak: süreçleri düzenlerler ama kalori vermezler.',
      ],
      consejo: 'Sık yediğin bir yiyeceğin etiketini oku ve bu ünitenin formülüyle kcal’sini hesapla.',
    },
    prevencion: {
      intro: 'Sağlığı en çok koruyan şeyler: günlük alışkanlıklar, savunma ve aşılar ve acil bir durumun ilk dakikalarında ne yapılacağı. Bunlar genel bilgilerdir: şüphede kalırsan bir uzmana danış.',
      errores: [
        'Nezle gibi virüslere karşı antibiyotik kullanmak: işe yaramaz ve direnç gelişmesine yol açar.',
        'Yanığa buz ya da ev ilacı koymak: doğrusu serin sudur.',
        'Kendini korumadan ve önce acil servisi aramadan yardıma başlamak.',
      ],
      consejo: 'Yüz yüze bir ilk yardım ve KPR kursu ara: maket üzerinde pratik yapmanın yerini teori tutmaz.',
    },
  },
}
