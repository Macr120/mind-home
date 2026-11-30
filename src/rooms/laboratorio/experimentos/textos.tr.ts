import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Sarkaç",
      "resumen": "Bir ipe asılı, ileri geri sallanan bir ağırlık. Ritmi ipin uzunluğuna ve yerçekimine bağlıdır; ağırlığa ya da ne kadar çektiğine neredeyse hiç bağlı değildir.",
      "puntos": [
        "Bıraktığında yerçekimi onu aşağı çeker ve yüksekliği hıza çevirir: en altta en hızlıdır.",
        "Periyot (gidiş-dönüş) 2π·√(uzunluk ÷ yerçekimi)'dir: dört kat uzun ip iki kat uzun sürer.",
        "Küçük açılarda periyot neredeyse değişmez: bu yüzden sarkaçlar zamanı ölçmek için kullanıldı."
      ],
      "prueba": [
        "Ay'a götür: ne kadar yavaş sallanıyor?",
        "Dünya'da 2 saniyelik periyot veren uzunluğu bul."
      ],
      "vida": "Sarkaçlı saatler, salıncaklar, metronom, yüküyle bir vinç."
    },
    "tiro": {
      "nombre": "Eğik atış",
      "resumen": "Açıyla atılan bir top bir parabol çizer: sabit hızla ilerlerken yerçekimi onu çıkarken yavaşlatır, inerken hızlandırır.",
      "puntos": [
        "Hız ikiye ayrılır: yatay olan değişmez, dikey olana yerçekimi etki eder.",
        "Dikey hızı sıfır olana kadar yükselir, sonra yükseldiği kadar hızlı düşer.",
        "Havasız ortamda en uzak menzil 45°'dedir; toplamı 90° olan açılar (30° ve 60°) aynı yere düşer."
      ],
      "prueba": [
        "30° ile 60°'ı karşılaştır: aynı menzil, farklı yükseklik.",
        "Jüpiter'de ve Ay'da aynı güçle at."
      ],
      "vida": "Bir serbest vuruş, hortumdan çıkan su, uzun atlama, havai fişekler."
    },
    "resorte": {
      "nombre": "Yay ve kütle",
      "resumen": "Bir yaya asılı ağırlık aşağı yukarı sallanır. Hooke yasası, yayı ne kadar gerersen o kadar güçlü ittiğini söyler.",
      "puntos": [
        "Kuvvet = k × uzama: k yayın ne kadar sert olduğunu ölçer.",
        "Ağırlıkla mg ÷ k kadar uzamış kalır; biraz daha çekip bırakırsan o noktanın çevresinde salınır.",
        "Periyot 2π·√(kütle ÷ k)'dir: ne kadar çektiğine de yerçekimine de bağlı değildir."
      ],
      "prueba": [
        "Kütleyi dört katına çıkar: periyot iki katına çıkıyor mu?",
        "Tam 1 saniye süren bir yay bul."
      ],
      "vida": "Bir arabanın süspansiyonu, yatak, yaylı terazi, trambolin."
    },
    "atomo": {
      "nombre": "Atom",
      "resumen": "Proton ve nötronlardan oluşan bir çekirdek ve çevresinde katmanlara dizilmiş elektronlar. Hidrojenden kalsiyuma, proton sayısı hangi element olduğunu söyler.",
      "puntos": [
        "Atom numarası (Z) proton sayısıdır; nötr bir atomda aynı sayıda elektron vardır.",
        "Elektronlar katmanları doldurur: ilkinde 2, sonrakilerde 8 (bu ilk elementlerde).",
        "Son katmandakiler nasıl tepkimeye girdiğini belirler: katman doluysa (soy gazlar) neredeyse hiç tepkime vermez."
      ],
      "prueba": [
        "Neondan sodyuma geç: son katmana ne oluyor?",
        "Son katmanında tek elektronu olan elementleri bul."
      ],
      "vida": "Yaşamın karbonu, soluduğun oksijen, tuzdaki sodyum ve klor, kemiklerindeki kalsiyum."
    },
    "moleculas": {
      "nombre": "3D moleküller",
      "resumen": "Bağlarla birleşen atomlar belirli bir şekli olan molekülleri oluşturur. Bu şekil özelliklerinin çoğunu açıklar.",
      "puntos": [
        "Her bağ ortak bir elektron çiftidir; çift bağ iki çifti paylaşır.",
        "Elektron çiftleri birbirini iter ve mümkün olduğunca uzaklaşır: açılar buradan gelir.",
        "Su kırıktır çünkü oksijenin hidrojenleri iten iki ortaklanmamış çifti vardır."
      ],
      "prueba": [
        "Suyu CO₂ ile karşılaştır: ikisinde de üç atom var, neden biri düz?",
        "Metanı döndür ve dört yüzlü piramit şeklini bul."
      ],
      "vida": "Su, gazlı içeceklerdeki gaz (CO₂), doğal gaz (metan), amonyaklı temizleyiciler, meyveleri olgunlaştıran etilen."
    },
    "gases": {
      "nombre": "Kutuda gaz",
      "resumen": "Gaz, durmadan çarpışan parçacıklardır. Basınç, bu çarpmaların duvarlara uyguladığı kuvvettir.",
      "puntos": [
        "Daha çok ısı = daha hızlı parçacıklar = daha sert çarpmalar ve daha çok basınç.",
        "Daha az yer = her duvara saniyede daha çok çarpma: basınç artar.",
        "İdeal gaz yasası özetler: P·V = n·R·T."
      ],
      "prueba": [
        "Sıcaklığı iki katına çıkar: basınç da iki katına çıkıyor mu?",
        "Hacmi yarıya indir ve basınca ne olduğunu izle."
      ],
      "vida": "Şişirilmiş bir lastik, düdüklü tencere, güneşte bir balon, kullandıkça soğuyan bir sprey."
    },
    "celula": {
      "nombre": "Hücre",
      "resumen": "Yaşamın birimi, içeriden. Ne yaptığını görmek için her parçaya dokun; karşılaştırmak için hayvan ve bitki hücresi arasında geçiş yap.",
      "puntos": [
        "Çekirdek DNA'yı saklar: hücrenin ihtiyaç duyduğu her şeyi yapma talimatlarını.",
        "Ribozomlar, retikulum ve Golgi aygıtı bir fabrikadır: proteinleri yapar, katlar, paketler ve gönderir.",
        "Mitokondriler besinden enerji alır; bitkilerde ayrıca güneş ışığını yakalayan kloroplastlar vardır."
      ],
      "prueba": [
        "Yalnızca bitki hücresinde olan üç şeyi bul.",
        "Bir proteinin yolunu izle: çekirdekten zara."
      ],
      "vida": "Vücudunda yaklaşık 30 trilyon hücre var; bir ıspanak yaprağında milyonlarca kloroplast."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "Genetik bilgiyi saklayan çift sarmal: baz çiftleriyle bağlanmış, birbirine dolanmış iki iplik.",
      "puntos": [
        "Dört baz vardır: A, T, G ve C. A her zaman T ile, G ise C ile eşleşir.",
        "A–T 2, G–C 3 hidrojen bağıyla bağlanır: daha çok G ve C, DNA'yı ısıya karşı daha dayanıklı yapar.",
        "Her iplik diğerinin kalıbıdır: hücre bölünürken DNA böyle kopyalanır."
      ],
      "prueba": [
        "G ve C'yi %100'e çıkar ve hidrojen bağlarını say.",
        "İpliği oku ve bakmadan önce tamamlayıcısını kendin yaz."
      ],
      "vida": "Babalık testleri, RNA aşıları, adli tıp, ekmek ve bira (mayalar)."
    },
    "poblacion": {
      "nombre": "Avcı ve av",
      "resumen": "Bir çayırda tavşanlar ve tilkiler. Sayıları döngüler hâlinde artıp azalır: çok tavşan olunca tilkiler çoğalır, sonra yiyecekleri azalır.",
      "puntos": [
        "Tavşanlar kendi başına ürer; tilkiler ancak tavşan avlarsa çoğalır.",
        "Çok tavşan → daha çok tilki → daha az tavşan → tilkiler aç kalıp azalır → tavşanlar toparlanır.",
        "Tilkilerin döngüsü tavşanlarınkinden biraz geride gelir (Lotka-Volterra modeli)."
      ],
      "prueba": [
        "Tam denge noktasından başla: döngü var mı?",
        "Doğum oranını artır: kim daha çok kazanır, tavşanlar mı tilkiler mi?"
      ],
      "vida": "Kanada'da vaşaklar ve tavşanlar, tarlalarda zararlılar ve düşmanları, bir göldeki balıklar."
    },
    "superficies": {
      "nombre": "3D fonksiyonlar",
      "resumen": "İki değişkenli bir fonksiyon, z = f(x, y), bir manzaradır: zemindeki her noktaya bir yükseklik düşer.",
      "puntos": [
        "Paraboloit, en alt noktası olan bir kâsedir; eyer bir yönde yükselir, diğerinde iner.",
        "«a»yı değiştirmek manzarayı yukarı uzatır; «b»yi değiştirmek yanlara doğru sıkıştırır ya da gevşetir.",
        "Renkler yüksekliği gösterir: yükselti ve sıcaklık haritaları böyle okunur."
      ],
      "prueba": [
        "Bir yönde en küçük, diğer yönde en büyük olan bir noktası olan fonksiyonu bul.",
        "Dalgada «b»yi artır ve tepeleri say."
      ],
      "vida": "Topografik haritalar, çanak antenler, bazı stadyumların çatısı (hiperbolik paraboloit), çan eğrisi."
    },
    "solidos": {
      "nombre": "Cisimler ve hacim",
      "resumen": "Küp, silindir, koni, küre ve piramit: içlerine ne kadar sığar (hacim) ve ne kadar dış yüzeyleri vardır (alan).",
      "puntos": [
        "Bir prizmanın ya da silindirin hacmi taban alanı çarpı yüksekliktir.",
        "Bir koni ya da piramit, aynı taban ve yükseklikteki silindire ya da prizmaya tam üç kez sığar.",
        "Ölçüleri iki katına çıkarınca alan ×4, hacim ×8 olur."
      ],
      "prueba": [
        "Aynı yarıçap ve yükseklikte silindiri koniyle karşılaştır.",
        "Küpün kenarını iki katına çıkar ve hacmin ne kadar büyüdüğüne bak."
      ],
      "vida": "Bir içecek kutusu, dondurma külahı, top, piramitler, bir su deposunun kaç litre aldığı."
    },
    "trigonometria": {
      "nombre": "Birim çember",
      "resumen": "Yarıçapı 1 olan bir çemberde dönen bir nokta: yüksekliği sinüs, genişliği kosinüstür. Dönerken bir dalga çizer.",
      "puntos": [
        "Açı sağdan, saat yönünün tersine ölçülür; 360° = 2π radyan.",
        "Sinüs = noktanın yüksekliği, kosinüs = yana uzaklık; her zaman sin² + cos² = 1.",
        "Dönerken yüksekliği açarsan sinüs dalgası çıkar: sesin ve ışığın şekli."
      ],
      "prueba": [
        "Sinüsün 0,5 olduğu açıları bul.",
        "Kosinüs hangi bölgelerde negatiftir?"
      ],
      "vida": "Ses dalgaları, alternatif akım, gelgitler, dönme dolaptaki bir kabinin konumu."
    },
    "sistemaSolar": {
      "nombre": "Güneş Sistemi",
      "resumen": "Sekiz gezegen gerçek süreleriyle Güneş'in çevresinde dönüyor. Birini seç: ne kadar uzakta, yılı ne kadar sürüyor ve orada kaç kilo gelirdin, gör.",
      "puntos": [
        "Güneş'in çekimi onları yörüngede tutar: o olmasa düz bir çizgide fırlayıp giderlerdi.",
        "Uzaklaştıkça yavaşlar: Merkür turunu 88 günde atar, Neptün 165 yılda.",
        "Kepler'in üçüncü yasası: yılın karesi bölü uzaklığın küpü hepsinde aynıdır (yıl ve AB cinsinden neredeyse 1)."
      ],
      "prueba": [
        "Saniyedeki günü artır ve Dünya bir tur atarken Merkür'ün kaç tur attığını say.",
        "Jüpiter'in çekimini Dünya'nınkiyle karşılaştır: orada kaç kilo gelirdin?"
      ],
      "vida": "Takvim (bir yıl = Güneş çevresinde bir tur), akşam görünen gezegenler, NASA'nın Mars görevleri."
    },
    "estaciones": {
      "nombre": "Mevsimler",
      "resumen": "Dünya eğik bir eksenle Güneş'in çevresinde döner. Yazı ve kışı yapan Güneş'e uzaklık değil, bu eğikliktir.",
      "puntos": [
        "Eksen hep gökyüzünün aynı noktasını gösterir: yıl ortasında kuzey Güneş'e döner, yıl sonunda güney.",
        "Güneş daha yüksekteyken ışınlar daha dik gelir ve gün daha uzun sürer: yazdır.",
        "Bu yüzden kuzeyde yaz olunca güneyde kış olur, ekvatorda ise neredeyse hiçbir şey değişmez."
      ],
      "prueba": [
        "Eğikliği 0° yap: hâlâ mevsim olur mu?",
        "Enlemini bul ve 21 Haziran (172. gün) ile 21 Aralık'ın (355. gün) gün ışığı saatlerini karşılaştır."
      ],
      "vida": "Uzun yaz günleri, Norveç'te gece yarısı güneşi, Arjantin'de sıcak aralık tatili."
    },
    "fasesLuna": {
      "nombre": "Ay'ın evreleri",
      "resumen": "Ay'ın yarısı her zaman Güneş tarafından aydınlatılır; yörüngesinde nerede olduğuna göre Dünya'dan bu yarının daha çoğunu ya da azını görürüz.",
      "puntos": [
        "Ay'ın kendi ışığı yoktur: Güneş'inkini yansıtır.",
        "Yeni ayda Dünya ile Güneş arasındadır (karanlık yüzünü görürüz); dolunayda öbür taraftadır.",
        "Tam bir döngü yaklaşık 29,5 gün sürer: «ay» fikri buradan gelir."
      ],
      "prueba": [
        "Sağ yarının aydınlık olduğu günü bul (ilk dördün).",
        "Bir dolunayla sonraki arasında kaç gün olduğunu bul."
      ],
      "vida": "Gelgitler, ay takvimleri (Ramazan, Çin Yeni Yılı), Paskalya, tutulmalar."
    },
    "placas": {
      "nombre": "Levha tektoniği",
      "resumen": "Yer kabuğu, manto üzerinde yüzen ve yılda birkaç santimetre kayan levhalara bölünmüştür. Birbirine değdikleri yerde dağlar, volkanlar ve depremler doğar.",
      "puntos": [
        "Uzaklaşan: levhalar ayrılır ve magma yükselip yeni zemin oluşturur.",
        "Yakınlaşan: çarpışırlar; daha yoğun olan diğerinin altına dalar, dağlar ve volkanlar yükselir.",
        "Dönüşüm: yan yana kayarlar; gerilim birikir ve bir anda depremle boşalır."
      ],
      "prueba": [
        "Yılda 5 cm ile 3.000 km'lik bir okyanusun açılması kaç milyon yıl sürer?",
        "Levhaların hızını tırnaklarınınkiyle karşılaştır."
      ],
      "vida": "Meksika ve Japonya'daki depremler, Himalayalar, Ateş Çemberi'nin volkanları, ikiye ayrılan İzlanda."
    },
    "refraccion": {
      "nombre": "Kırılan ışık",
      "resumen": "Bir ışık ışını havadan saydam bir malzemeye geçer ve yön değiştirir. Su, cam ya da elmas seç ve giriş açısını belirle.",
      "puntos": [
        "Işık suda ve camda daha yavaş gider; eğik yavaşlarken ışın dik çizgiye (normale) doğru kırılır.",
        "Snell yasası: n₁·sin(giriş) = n₂·sin(içeride). n ne kadar büyükse o kadar çok kırılır.",
        "Çıkarken tersi olur; sınır açısı aşılınca ışık artık dışarı çıkamaz ve tamamen geri yansır: tam iç yansıma."
      ],
      "prueba": [
        "Işını 0° ile gönder: kırılıyor mu?",
        "Suyun ve elmasın sınır açısını karşılaştır: elmas neden bu kadar parlar?"
      ],
      "vida": "Bardakta kırık görünen kaşık, gözlükler, internetin fiber optiği, gökkuşağı."
    },
    "circuito": {
      "nombre": "Elektrik devresi",
      "resumen": "Bir pil ve iki eş ampul, art arda (seri) ya da her biri kendi yolundan (paralel) bağlı. Akıma ve ne kadar parladıklarına bak.",
      "puntos": [
        "Pil elektronları iter; her ampulün direnci onları yavaşlatır. Ohm yasası: akım = gerilim ÷ direnç.",
        "Seride akım iki ampulden de geçer: dirençler toplanır ve ampuller daha sönük yanar.",
        "Paralelde her ampul tüm gerilimi alır: daha parlak yanarlar ama pil iki kat akım verir ve daha çabuk biter."
      ],
      "prueba": [
        "Seriden paralele geç: her ampulün gücü kaç kat artıyor?",
        "Gerilimi iki katına çıkar: akıma ve güce ne olur?"
      ],
      "vida": "Evler paralel bağlıdır (bir lambayı söndürmek diğerlerini söndürmez); eski yılbaşı ışıkları seri bağlıydı."
    },
    "ph": {
      "nombre": "Asitler ve bazlar (pH)",
      "resumen": "pH bir sıvının ne kadar asidik ya da bazik olduğunu 0'dan 14'e kadar söyler. Evrensel indikatör renk değiştirir ve her basamak bir sonrakinin on katıdır.",
      "puntos": [
        "Asitler suya H₃O⁺ iyonu bırakır; bazlar ise onları alan OH⁻ iyonları.",
        "7 nötrdür (saf su). Altı asidik, üstü baziktir.",
        "Ölçek logaritmiktir: pH 3'te pH 4'ün on katı, pH 5'in yüz katı H₃O⁺ vardır."
      ],
      "prueba": [
        "Limon (pH 2) kahveden (pH 5) kaç kat daha asidik?",
        "İndikatörün sabunla hangi renge döndüğünü bul."
      ],
      "vida": "Mide asidi, limon suyu, mide yanmasına karbonat, çamaşır suyu, havuz suyunun pH'ı."
    },
    "estados": {
      "nombre": "Suyun hâlleri",
      "resumen": "Suyu ısıt ya da soğut ve moleküllerin ne yaptığına bak: buzda yerinde titreşir, sıvıda birbirinin üstünden kayar, buharda uçup gider.",
      "puntos": [
        "Daha yüksek sıcaklık daha çok hareket demektir: moleküller daha çok titreşir ve birbirinden uzaklaşır.",
        "Deniz seviyesinde buz 0 °C'de erir, su 100 °C'de kaynar.",
        "Hâl değişirken sıcaklık yükselmez: ısı molekülleri serbest bırakmaya harcanır."
      ],
      "prueba": [
        "Buzun sıvıya dönüştüğü tam sıcaklığı bul.",
        "−50 °C ile 150 °C'de moleküllerin hızını karşılaştır."
      ],
      "vida": "İçecekteki buz, düdüklü tencere, duştaki buhar; yüksek dağlarda basınç düşük olduğundan su 100 °C'nin altında kaynar."
    },
    "mendel": {
      "nombre": "Kalıtım (Mendel)",
      "resumen": "İki bezelye bitkisini çaprazla ve Punnett karesiyle yavrularının çiçeklerinin hangi renkte olacağını gör.",
      "puntos": [
        "Her bitkide renk geninin iki kopyası vardır ve her yavruya rastgele birini aktarır.",
        "Mor kopya (A) baskındır: çiçeğin mor olması için bir tanesi yeter. Yalnızca «aa» beyaz çiçek verir.",
        "Bu yüzden iki mor Aa bitkinin beyaz yavrusu olabilir: ortalama dörtte bir."
      ],
      "prueba": [
        "Aa × Aa çaprazla: mor ve beyaz çiçek oranı ne çıkıyor?",
        "Hiçbir yavrunun beyaz olamayacağı bir çaprazlama bul."
      ],
      "vida": "Göz rengi, kan grupları, kalıtsal hastalıklar, bitki ve hayvan ıslahı."
    },
    "seleccion": {
      "nombre": "Doğal seçilim",
      "resumen": "Açık ve koyu güveler tek renkli ağaç gövdelerinde yaşar. Kuşlar daha çok göze batanları yakalar; nesilden nesile baskın renk değişir.",
      "puntos": [
        "Gövdeyle kaynaşan güveler daha çok hayatta kalır ve kendi renginde daha çok yavru yapar.",
        "Değişimi kimse seçmez: birçok nesil tekrarlanan küçük bir avantaj yeter.",
        "Çevre değişirse (is gövdeleri karartırsa ya da hava temizlenirse) kazanan renk de değişir."
      ],
      "prueba": [
        "İsli gövdelerde koyu güvelerin %90'ı geçmesi kaç nesil sürer?",
        "Avlanmayı %5'e indir: sonuç mu değişir, yoksa yalnızca hız mı?"
      ],
      "vida": "Sanayi Devrimi'nde İngiltere'deki huş güvesi, antibiyotiğe dirençli bakteriler, böcek ilacına dayanıklı böcekler."
    },
    "probabilidad": {
      "nombre": "Zarlarla olasılık",
      "resumen": "Zarları yüzlerce kez at ve her toplamın kaç kez geldiğini teorinin söylediğiyle karşılaştır.",
      "puntos": [
        "Tek zarda her yüz altı atışta bir gelir; iki zarda 7 en sık toplamdır çünkü en çok yolla elde edilir.",
        "Az atışta sonuçlar oynar; çok atışta teoriye gittikçe yaklaşır (büyük sayılar yasası).",
        "Zar sayısı arttıkça çubuklar çan biçimini alır."
      ],
      "prueba": [
        "İki zarla 7 kaç farklı yolla atılır? Ya 12?",
        "20 atıştan 2.000 atışa geç: çubuklarla işaretler arasındaki farka ne oluyor?"
      ],
      "vida": "Masa oyunları, anketler, sigortalar, hava tahmini."
    },
    "fractal": {
      "nombre": "Fraktallar",
      "resumen": "Tek bir kuralı tekrarlayarak oluşan bir ağaç: her dal iki küçük dala ayrılır. Her parça ağacın tamamına benzer.",
      "puntos": [
        "Fraktal kendini gittikçe küçülen ölçeklerde tekrarlar.",
        "Her seviye dal sayısını ikiye katlar: 9 seviyede 511 dal olur.",
        "Her yeni dal öncekinin yarısı ya da daha uzunsa, seviye ekledikçe toplam uzunluk durmadan büyür; ağaç ise neredeyse hiç uzamaz."
      ],
      "prueba": [
        "Açıyı ve uzunluğu gerçek bir ağaca benzeyene kadar değiştir.",
        "%50 uzunlukta her yeni seviye toplam uzunluğa ne kadar ekliyor?"
      ],
      "vida": "Ağaçlar, akciğerler, yukarıdan görülen nehirler, romanesko brokolisi, şimşekler, kıyı çizgileri."
    },
    "eclipses": {
      "nombre": "Tutulmalar",
      "resumen": "Güneş, Dünya ve Ay aynı hizada. Güneş tutulmasında Ay Güneş'i örter; Ay tutulmasında Dünya Ay'a gölge düşürür.",
      "puntos": [
        "Ay'ın yörüngesi yaklaşık 5° eğiktir: neredeyse her zaman gölgenin üstünden ya da altından geçer.",
        "Tutulma ancak yeni ay (Güneş) ya da dolunay (Ay) bir düğüme, yani yörüngenin Dünya düzlemini kestiği yere yakın düşerse olur.",
        "Ay'ın gölgesi küçüktür ve Dünya'nın yalnızca bir şeridine değer; Dünya'nın gölgesi Ay'ın tamamını örter ve gezegenin yarısından görülür."
      ],
      "prueba": [
        "Güneş tutulması tam olmaktan çıkana kadar Ay'ı düğümden uzaklaştır.",
        "Ay tutulması neden Güneş tutulmasından çok daha uzun sürer?"
      ],
      "vida": "29 Mart 2006'da Antalya'dan görülen tam Güneş tutulması, Ay tutulmasında kızaran Ay. Güneş'e asla özel filtre olmadan bakma."
    },
    "cicloAgua": {
      "nombre": "Su döngüsü",
      "resumen": "Güneş denizden suyu buharlaştırır, buhar yükselir, soğur ve bulut olur; dağa yağmur yağar ve nehir suyu denize geri götürür.",
      "puntos": [
        "Sıcak hava daha çok buhar tutar: her derece için yaklaşık %7 daha fazla.",
        "Yükselen hava soğur; çiy noktasına gelince buhar damlacıklara yoğunlaşır: bulut doğar.",
        "Nem arttıkça çiy noktası sıcaklığa yaklaşır ve bulutlar daha alçakta oluşur."
      ],
      "prueba": [
        "Nemi %100'e getir: bulutlar hangi yükseklikte oluşuyor?",
        "Aynı nemde 10 °C ve 35 °C'de havadaki suyu karşılaştır."
      ],
      "vida": "Çimlerdeki çiy, terleyen soğuk bardak, sabah sisi, yaz sağanakları."
    }
  },
  "opciones": {
    "tierra": "Dünya",
    "luna": "Ay",
    "marte": "Mars",
    "jupiter": "Jüpiter",
    "animal": "Hayvan",
    "vegetal": "Bitki",
    "paraboloide": "Paraboloit",
    "silla": "Eyer",
    "onda": "Dalga",
    "campana": "Çan",
    "cubo": "Küp",
    "cilindro": "Silindir",
    "cono": "Koni",
    "esfera": "Küre",
    "piramide": "Piramit",
    "lineal": "Doğrusal",
    "angular": "Kırık",
    "tetraedrica": "Düzgün dörtyüzlü",
    "piramidal": "Üçgen piramit",
    "plana": "Düzlemsel",
    "mercurio": "Merkür",
    "venus": "Venüs",
    "saturno": "Satürn",
    "urano": "Uranüs",
    "neptuno": "Neptün",
    "primavera": "İlkbahar",
    "verano": "Yaz",
    "otono": "Sonbahar",
    "invierno": "Kış",
    "nueva": "Yeni ay",
    "creciente": "Büyüyen hilal",
    "cuartoCreciente": "İlk dördün",
    "gibosaCreciente": "Büyüyen şişkin ay",
    "llena": "Dolunay",
    "gibosaMenguante": "Küçülen şişkin ay",
    "cuartoMenguante": "Son dördün",
    "menguante": "Küçülen hilal",
    "divergente": "Uzaklaşan",
    "convergente": "Yakınlaşan",
    "transformante": "Dönüşüm",
    "formaDivergente": "Okyanus sırtı ve yeni deniz tabanı",
    "formaConvergente": "Dağlar, volkanlar ve çukurlar",
    "formaTransformante": "Faylar ve depremler",
    "ejDivergente": "Orta Atlantik Sırtı",
    "ejConvergente": "And Dağları · Himalayalar",
    "ejTransformante": "San Andreas Fayı",
    "agua": "Su",
    "vidrio": "Cam",
    "diamante": "Elmas",
    "serie": "Seri",
    "paralelo": "Paralel",
    "acido": "Asidik",
    "neutro": "Nötr",
    "basico": "Bazik",
    "phBateria": "Akü asidi",
    "phLimon": "Limon suyu",
    "phVinagre": "Sirke",
    "phCafe": "Kahve",
    "phLeche": "Süt",
    "phAgua": "Saf su",
    "phBicarbonato": "Suda karbonat",
    "phJabon": "Sabunlu su",
    "phAmoniaco": "Temizlik amonyağı",
    "phCloro": "Çamaşır suyu",
    "solido": "Katı (buz)",
    "liquido": "Sıvı",
    "gas": "Gaz (buhar)",
    "troncoClaro": "Açık renkli",
    "troncoHollin": "İsli",
    "solar": "Güneş",
    "lunar": "Ay",
    "total": "Tam tutulma",
    "parcial": "Parçalı tutulma",
    "ninguno": "Tutulma yok",
    "franja": "Dünya'nın dar bir şeridi",
    "mitadNoche": "Dünya'nın gece olan yarısının tamamı",
    "AA": "AA",
    "Aa": "Aa",
    "aa": "aa"
  },
  "elementos": [
    "Hidrojen",
    "Helyum",
    "Lityum",
    "Berilyum",
    "Bor",
    "Karbon",
    "Azot",
    "Oksijen",
    "Flor",
    "Neon",
    "Sodyum",
    "Magnezyum",
    "Alüminyum",
    "Silisyum",
    "Fosfor",
    "Kükürt",
    "Klor",
    "Argon",
    "Potasyum",
    "Kalsiyum"
  ],
  "moleculas": {
    "agua": "Su",
    "co2": "Karbondioksit",
    "metano": "Metan",
    "amoniaco": "Amonyak",
    "oxigeno": "Oksijen",
    "etileno": "Etilen"
  },
  "organelos": {
    "membrana": [
      "Hücre zarı",
      "Hücrenin derisi: neyin girip neyin çıkacağına karar verir."
    ],
    "pared": [
      "Hücre duvarı",
      "Zarın dışında selülozdan sert bir kutu: bitkiye şekil ve destek verir."
    ],
    "citoplasma": [
      "Sitoplazma",
      "Organellerin yüzdüğü ve birçok tepkimenin gerçekleştiği jöle kıvamında sıvı."
    ],
    "nucleo": [
      "Çekirdek",
      "DNA'yı saklar ve hücreyi yönetir: protein yapma emirleri buradan çıkar."
    ],
    "mitocondria": [
      "Mitokondri",
      "Enerji santrali: şekeri oksijenle yakar ve hücrenin «pili» olan ATP'yi üretir."
    ],
    "ribosomas": [
      "Ribozomlar",
      "DNA'nın talimatlarını (RNA'ya kopyalanmış) okur ve proteinleri kurar."
    ],
    "reticulo": [
      "Endoplazmik retikulum",
      "Proteinlerin katlandığı ve yağların üretildiği koridorlar ağı."
    ],
    "golgi": [
      "Golgi aygıtı",
      "Postane: proteinleri keseciklere paketler ve gidecekleri yere yollar."
    ],
    "lisosoma": [
      "Lizozom",
      "Geri dönüşüm: eskiyi ya da dışarıdan geleni sindiren enzim keseleri."
    ],
    "vacuola": [
      "Koful",
      "Büyük bir su deposu: bitkiyi dik tutar. Boşalırsa bitki solar."
    ],
    "cloroplasto": [
      "Kloroplast",
      "Klorofille güneş ışığını yakalar ve sudan ve CO₂'den şeker üretir: fotosentez."
    ]
  }
}
