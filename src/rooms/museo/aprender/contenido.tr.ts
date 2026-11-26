import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'Antik dünya',
    moderna: 'Yeni ve yakın çağ',
    patrimonio: 'Miras ve bellek',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'İlk uygarlıklar',
      teoria: [
        'Yaklaşık 11.000 yıl önce Bereketli Hilal’de (Dicle ile Fırat, Nil ve Levant arasında) insanlar tarım yapmaya ve hayvan beslemeye başladı: köyler, artı ürünle de şehirler doğdu.',
        'Mezopotamya’da Sümerler MÖ 3200 civarında kil tabletler üzerine çivi yazısını icat etti. Babil, ilk yasa derlemelerinden birini, Hammurabi Kanunları’nı bıraktı.',
        'Mısır’da Nil ve taşkınları, firavunların yönettiği, hiyeroglif yazısı olan ve piramitleri kraliyet mezarı olarak kullanan bir krallığı besledi.',
      ],
      ejemplo: {
        enunciado: 'İlk uygarlıklar neden büyük nehirlerin yanında doğdu?',
        pasos: [{ texto: 'Nehirler sulama için su ve her taşkında verimli toprak sağlar.' }, { texto: 'Daha fazla yiyecek, daha çok insan, şehirler ve tarım dışı meslekler demektir.' }],
      },
      preguntas: [
        { p: 'Çivi yazısını hangi halk icat etti?', o: ['Sümerler', 'Mısırlılar', 'Yunanlar', 'Fenikeliler'], c: 0 },
        { p: 'Mezopotamya hangi nehirlerin arasındaydı?', o: ['Dicle ve Fırat', 'Nil ve Şeria', 'İndus ve Ganj', 'Tuna ve Ren'], c: 0, x: 'Mezopotamya “nehirlerin arası” demektir.' },
        { p: 'Hammurabi Kanunları neydi?', o: ['İlk yazılı yasa derlemelerinden biri', 'Bir Mısır takvimi', 'Bir Yunan destanı', 'Bir Babil haritası'], c: 0 },
        { p: 'Gize piramitleri ne için yapıldı?', o: ['Firavunların mezarı olarak', 'Yunan tapınağı olarak', 'Tahıl ambarı olarak', 'Roma gözlemevi olarak'], c: 0 },
        { p: 'İlk şehirlerin ortaya çıkmasını hangi değişim sağladı?', o: ['Tarım', 'Matbaa', 'Su çarkı', 'Kâğıt para'], c: 0 },
      ],
      fechas: [
        { t: 'Bereketli Hilal’de ilk tarım köyleri', a: -9000 },
        { t: 'Sümer’de çivi yazısı', a: -3200 },
        { t: 'Gize’deki Büyük Piramit', a: -2560 },
        { t: 'Hammurabi Kanunları', a: -1754 },
        { t: 'Tutankamon’un saltanatı', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'Antik Yunan',
      teoria: [
        'Yunanistan tek bir ülke değil; Atina ve Sparta gibi dil, tanrılar ve Olimpiyat Oyunları’nı paylaşan pek çok bağımsız şehir devletiydi (polis).',
        'Atina demokrasiyi yarattı: erkek yurttaşlar mecliste yasaları oyluyordu (kadınlar, köleler ve yabancılar dışarıda kalıyordu). Batı felsefesinin kurucuları Sokrates, Platon ve Aristoteles orada düşündü.',
        'Makedonya kralı Büyük İskender, Yunanistan’dan Hindistan’a kadar fethetti ve Yunan kültürünü Doğu’ya yaydı: Helenistik çağ.',
      ],
      ejemplo: {
        enunciado: 'Atina demokrasisi bugünkü demokrasiye nerede benzer, nerede benzemez?',
        pasos: [{ texto: 'Benzer: yasalar oylanır.' }, { texto: 'Benzemez: doğrudan oy verilirdi ve yalnızca nüfusun bir azınlığı verebilirdi.' }],
      },
      preguntas: [
        { p: 'Polis neydi?', o: ['Bağımsız bir şehir devleti', 'Bir tapınak', 'Bir gemi türü', 'Bir ordu'], c: 0 },
        { p: 'Demokrasinin beşiği hangi Yunan şehridir?', o: ['Atina', 'Sparta', 'Truva', 'Korint'], c: 0 },
        { p: 'Büyük İskender’in öğretmeni kimdi?', o: ['Aristoteles', 'Sokrates', 'Homeros', 'Pisagor'], c: 0 },
        { p: 'Klasik Atina’da kimler oy KULLANAMAZDI?', o: ['Kadınlar, köleler ve yabancılar', 'Yalnızca köleler', 'Askerler', '40 yaş üstü olanlar'], c: 0 },
        { p: 'İlyada ve Odysseia kime atfedilir?', o: ['Homeros', 'Platon', 'Herodot', 'Sofokles'], c: 0 },
      ],
      fechas: [
        { t: 'İlk Olimpiyat Oyunları', a: -776 },
        { t: 'Kleisthenes’in Atina’daki demokratik reformları', a: -508 },
        { t: 'Maraton Savaşı', a: -490 },
        { t: 'Sokrates’in ölümü', a: -399 },
        { t: 'Büyük İskender’in ölümü', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Roma',
      teoria: [
        'Efsaneye göre Romulus, Roma’yı MÖ 753’te kurdu. Roma önce krallık, sonra cumhuriyet (konsüller ve Senato tarafından yönetilen) ve Augustus’tan itibaren imparatorluk oldu.',
        'Roma tüm Akdeniz’e hâkim oldu; Latinceyi (İspanyolca, Fransızca, İtalyancanın anası), Roma hukukunu, yolları, su kemerlerini ve Avrupa’nın her yerinde şehirleri bıraktı.',
        '395’te imparatorluk ikiye ayrıldı. Batı 476’da çöktü; Doğu (Bizans) 1453’e kadar sürdü.',
      ],
      ejemplo: {
        enunciado: 'İspanyolcaya neden Roman dili deriz?',
        pasos: [{ texto: 'Romalıların Hispania’da konuştuğu Latinceden gelir.' }, { texto: '“Roman” “Roma usulü” demektir.' }],
      },
      preguntas: [
        { p: 'İlk Roma imparatoru kimdi?', o: ['Augustus', 'Jül Sezar', 'Neron', 'Konstantin'], c: 0, x: 'Jül Sezar diktatördü ama hiç imparator olmadı.' },
        { p: 'Romalılar hangi dili konuşurdu?', o: ['Latince', 'Yunanca', 'İtalyanca', 'Etrüskçe'], c: 0 },
        { p: 'Vezüv 79 yılında hangi şehri gömdü?', o: ['Pompeii', 'Roma', 'Kartaca', 'Atina'], c: 0 },
        { p: 'Roma Cumhuriyeti’nde hangi kurum çok güçlüydü?', o: ['Senato', 'Firavun', 'Sparta meclisi', 'İngiliz parlamentosu'], c: 0 },
        { p: 'İmparatorluğun hangi kısmı 1453’e kadar yaşadı?', o: ['Doğu (Bizans)', 'Batı', 'Hispania', 'Hiçbiri'], c: 0 },
      ],
      fechas: [
        { t: 'Roma’nın efsanevi kuruluşu', a: -753 },
        { t: 'Roma Cumhuriyeti doğar', a: -509 },
        { t: 'Jül Sezar’ın öldürülmesi', a: -44 },
        { t: 'Vezüv Pompeii’yi gömer', a: 79 },
        { t: 'Batı Roma İmparatorluğu’nun çöküşü', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'Amerika uygarlıkları',
      teoria: [
        'Mezoamerika’da Olmekler ilk karmaşık kültürlerden biriydi. Ardından Teotihuacan, kendi yazısı, çok kesin bir takvimi ve sıfırı kullanan Mayalar ve 14. yüzyılda Texcoco Gölü’ndeki bir adacıkta Tenochtitlan’ı kuran Meksikalar geldi.',
        'And Dağları’nda İnkalar, binlerce kilometrelik yollarla birbirine bağlı, başkenti Cusco olan ve Machu Picchu gibi şehirleri barındıran Amerika’nın en büyük imparatorluğunu kurdu.',
        '1492’den itibaren Avrupalıların gelişi fetihleri, nüfusu kıran salgınları ve kıtalar arasında bitki, hayvan ve kültür alışverişini getirdi.',
      ],
      ejemplo: {
        enunciado: 'Amerika’dan hangi ürünler dünyanın yemeklerini değiştirdi?',
        pasos: [{ texto: 'Mısır, patates, domates, kakao ve acı biber.' }, { texto: 'Kolomb Değişimi denen süreçte Avrupa, Afrika ve Asya’ya ulaştılar.' }],
      },
      preguntas: [
        { p: 'Sıfırı ve çok kesin bir takvimi hangi kültür kullanırdı?', o: ['Mayalar', 'İnkalar', 'Olmekler', 'Guaraniler'], c: 0 },
        { p: 'Meksikalar Tenochtitlan’ı nerede kurdu?', o: ['Texcoco Gölü’ndeki bir adacıkta', 'Yucatán Yarımadası’nda', 'And Dağları’nda', 'Pasifik kıyısında'], c: 0 },
        { p: 'İnka İmparatorluğu’nun başkenti neresiydi?', o: ['Cusco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Bu besinlerden hangisi Amerika kökenlidir?', o: ['Kakao', 'Buğday', 'Pirinç', 'Şeker kamışı'], c: 0 },
        { p: 'İnka İmparatorluğu’nu ne birbirine bağlıyordu?', o: ['Bir yol ağı', 'Büyük, gemi işleyen bir nehir', 'Taş bir duvar', 'Bir demiryolu'], c: 0 },
      ],
      fechas: [
        { t: 'Olmekler gelişir', a: -1200 },
        { t: 'Maya klasik dönemi başlar', a: 250 },
        { t: 'Tenochtitlan’ın kuruluşu', a: 1325 },
        { t: 'Machu Picchu’nun inşası', a: 1450 },
        { t: 'Tenochtitlan’ın düşüşü', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Rönesans ve büyük keşifler',
      teoria: [
        '15. ve 16. yüzyıllarda, önce İtalya’da sonra tüm Avrupa’da yeniden Yunan ve Roma’ya bakıldı: hümanizm insanı merkeze koydu. Leonardo da Vinci, Michelangelo ve Raffaello büyük sanatçılarıdır.',
        'Gutenberg’in matbaası (1450 civarı) kitapları ucuzlattı ve fikirlerin yayılmasını hızlandırdı; 1517’de Reform’u başlatan Luther’in fikirleri de böyle yayıldı.',
        'Portekiz ve Kastilya Asya’ya deniz yolları aradı: Kolomb 1492’de Amerika’ya ulaştı, Macellan ve Elcano seferi de dünyanın çevresini ilk kez dolaştı.',
      ],
      ejemplo: {
        enunciado: 'Matbaa Reform’a neden yardım etti?',
        pasos: [{ texto: 'Luther’in fikirleri birkaç haftada binlerce kez basıldı.' }, { texto: 'Önceden bir kitabı elle kopyalamak aylar sürüyordu.' }],
      },
      preguntas: [
        { p: 'Mona Lisa’yı kim yaptı?', o: ['Leonardo da Vinci', 'Michelangelo', 'Raffaello', 'Botticelli'], c: 0 },
        { p: 'Gutenberg’in hangi buluşu bilginin yayılmasını değiştirdi?', o: ['Hareketli harfli matbaa', 'Teleskop', 'Pusula', 'Mekanik saat'], c: 0 },
        { p: 'Protestan Reformu’nu kim başlattı?', o: ['Martin Luther', 'Jean Calvin', 'Erasmus', 'VIII. Henry'], c: 0 },
        { p: 'Dünyanın çevresini ilk dolaşan sefer hangisidir?', o: ['Macellan ve Elcano’nunki', 'Kolomb’unki', 'Vasco da Gama’nınki', 'Marco Polo’nunki'], c: 0 },
        { p: 'Hümanizm neyi merkeze koydu?', o: ['İnsanı', 'Kiliseyi', 'Kralı', 'Vahşi doğayı'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg hareketli harflerle basar', a: 1450 },
        { t: 'İstanbul’un fethi (Konstantinopolis’in düşüşü)', a: 1453 },
        { t: 'Kolomb Amerika’ya ulaşır', a: 1492 },
        { t: 'Luther 95 tezini yayımlar', a: 1517 },
        { t: 'İlk dünya turu tamamlanır', a: 1522 },
        { t: 'Kopernik, Dünya’nın Güneş’in çevresinde döndüğünü yayımlar', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'Devrimler çağı',
      teoria: [
        'Aydınlanma (18. yüzyıl), mutlak monarşiye karşı aklı, özgürlüğü ve kuvvetler ayrılığını savundu. Fikirleri ABD’nin bağımsızlığına (1776) ve “özgürlük, eşitlik, kardeşlik” sloganıyla Fransız Devrimi’ne (1789) ilham verdi.',
        '1810 ile 1825 arasında İspanyol Amerika’sının neredeyse tamamı İspanya’dan bağımsızlığını kazandı.',
        'Aynı dönemde Sanayi Devrimi Britanya’da başladı: buhar makinesi, fabrikalar ve demiryolu çalışmayı ve şehirleri değiştirdi.',
      ],
      ejemplo: {
        enunciado: 'ABD’nin bağımsızlığı ile Fransız Devrimi’nin ortak noktası nedir?',
        pasos: [{ texto: 'İkisi de Aydınlanma fikirlerine dayanır.' }, { texto: 'Bir kralın mutlak gücünü reddeder ve yurttaş haklarını ilan ederler.' }],
      },
      preguntas: [
        { p: 'Fransız Devrimi’nin başlangıcı olarak hangi olay kabul edilir?', o: ['Bastille’in basılması', 'Napolyon’un taç giymesi', 'Waterloo Savaşı', 'XIV. Louis’nin ölümü'], c: 0 },
        { p: 'Sanayi Devrimi nerede başladı?', o: ['Britanya’da', 'Fransa’da', 'ABD’de', 'Almanya’da'], c: 0 },
        { p: 'Kuvvetler ayrılığını kim önerdi?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napolyon'], c: 0 },
        { p: '18. yüzyılda geleneğe karşı aklı savunan akım hangisidir?', o: ['Aydınlanma', 'Rönesans', 'Romantizm', 'Karşı Reform'], c: 0 },
        { p: 'İlk fabrikaları hangi buluş çalıştırdı?', o: ['Buhar makinesi', 'Elektrik motoru', 'Benzinli motor', 'Nükleer enerji'], c: 0 },
      ],
      fechas: [
        { t: 'Watt buhar makinesinin patentini alır', a: 1769 },
        { t: 'ABD’nin bağımsızlığı', a: 1776 },
        { t: 'Bastille’in basılması', a: 1789 },
        { t: 'Dolores Çağrısı: Meksika bağımsızlığı başlar', a: 1810 },
        { t: 'Brezilya köleliği kaldırır', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: '20. yüzyıl',
      teoria: [
        'İki dünya savaşı (1914–1918 ve 1939–1945) yüzyıla damgasını vurdu. Holokost ve atom bombalarıyla ikincisi, 1945’te BM’nin kurulmasına yol açtı.',
        'Ardından ABD ile Sovyetler Birliği arasında Soğuk Savaş geldi: silahlanma yarışı ve 1969’da insanı Ay’a götüren uzay yarışı. Berlin Duvarı’nın yıkılması (1989) ve SSCB’nin sonu (1991) ile bitti.',
        'Aynı zamanda Afrika ve Asya’nın sömürgecilikten kurtuluşunun, kadınlara oy hakkının, sivil hakların ve internetin doğuşunun yüzyılıydı.',
      ],
      ejemplo: {
        enunciado: 'Soğuk Savaş neden “soğuk” diye anıldı?',
        pasos: [{ texto: 'İki süper güç hiçbir zaman doğrudan çatışmadı.' }, { texto: 'Silahlar, casusluk, propaganda ve başka ülkelerdeki savaşlarla rekabet ettiler.' }],
      },
      preguntas: [
        { p: 'Yeni bir dünya savaşını önlemek için 1945’te hangi örgüt kuruldu?', o: ['BM', 'NATO', 'Avrupa Birliği', 'Milletler Cemiyeti'], c: 0, x: 'Milletler Cemiyeti 1919’da kurulmuş ve başarısız olmuştu.' },
        { p: 'Ay’a ilk ayak basan insan kimdi?', o: ['Neil Armstrong', 'Yuri Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin uzaya ilk giden kişiydi (1961).' },
        { p: 'Berlin Duvarı’nın yıkılması neyi simgeledi?', o: ['Soğuk Savaş’ın sonunu', 'İkinci Dünya Savaşı’nın başlangıcını', 'BM’nin kuruluşunu', 'Ay’a inişi'], c: 0 },
        { p: 'Birinci Dünya Savaşı’nı hangi olay başlattı?', o: ['Arşidük Franz Ferdinand’ın öldürülmesi', 'Polonya’nın işgali', 'Pearl Harbor saldırısı', 'Rus Devrimi'], c: 0, x: 'Polonya’nın işgali İkinci’yi başlattı.' },
        { p: 'Soğuk Savaş hangi güçler arasındaydı?', o: ['ABD ve Sovyetler Birliği', 'Almanya ve Fransa', 'Çin ve Japonya', 'Birleşik Krallık ve İspanya'], c: 0 },
      ],
      fechas: [
        { t: 'Meksika Devrimi başlar', a: 1910 },
        { t: 'Birinci Dünya Savaşı başlar', a: 1914 },
        { t: 'Rus Devrimi', a: 1917 },
        { t: 'İkinci Dünya Savaşı başlar', a: 1939 },
        { t: 'Ay’a iniş', a: 1969 },
        { t: 'Berlin Duvarı’nın yıkılması', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Tarih nasıl yazılır',
      teoria: [
        'Tarih kaynaklardan yeniden kurulur. Birincil kaynaklar dönemin kendisinden gelir (bir mektup, bir sikke, bir fotoğraf, bir günlük); ikincil kaynaklar ise sonradan onlara dayanılarak yazılanlardır (bir ders kitabı, bir belgesel).',
        'Her kaynağın çıkarları olan bir yazarı vardır: kimin, ne zaman, kimin için yaptığını ve neyi söylemediğini sormak gerekir. Birden çok kaynağı karşılaştırmak mesleğin temelidir.',
        'Arkeoloji maddi kalıntıları inceler ve karbon-14 gibi yöntemlerle tarihlendirir; müzeler onları korur ve halka anlatır.',
      ],
      ejemplo: {
        enunciado: 'Dolores Çağrısı’nı anlatan 1810 tarihli bir gazete nasıl bir kaynaktır?',
        pasos: [{ texto: 'Olayla aynı döneme aittir.' }, { texto: 'Birincil kaynaktır; yine de bakış açısı göz önünde tutularak okunmalıdır.' }],
      },
      preguntas: [
        { p: 'Fransız Devrimi hakkında birincil kaynak hangisidir?', o: ['1789’da Paris’te yazılmış bir mektup', 'Güncel bir ders kitabı', '2010 yapımı bir film', 'Bir Vikipedi makalesi'], c: 0 },
        { p: 'Karbon-14 ne işe yarar?', o: ['Organik kalıntıları tarihlendirmeye', 'Tabloları temizlemeye', 'Yazıtları çevirmeye', 'Bir binanın yüksekliğini ölçmeye'], c: 0 },
        { p: 'Kaynakları karşılaştırmak…', o: ['Nerede uyuşup nerede ayrıldıklarına bakmaktır', 'En eskisini tutmaktır', 'En uzununu kopyalamaktır', 'Beğenilmeyenleri atmaktır'], c: 0 },
        { p: 'Geçmişi maddi kalıntılar üzerinden inceleyen bilim hangisidir?', o: ['Arkeoloji', 'Astroloji', 'Jeoloji', 'Filoloji'], c: 0 },
        { p: '2020’de çekilmiş Mayalar hakkındaki bir belgesel … kaynaktır', o: ['İkincil', 'Birincil', 'Arkeolojik', 'Sözlü'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mitler ve tanrılar',
      teoria: [
        'Mitler, dünyanın, tanrıların ve bir halkın geleneklerinin kökenini anlatan öykülerdir. Tarih olma iddiaları yoktur: değerleri ve dünyaya bakış biçimini aktarırlar.',
        'Her kültürün kendi panteonu vardı: Yunanistan’da Zeus ve Olimposlular (Roma’da Jüpiter), Mısır’da Ra ve Osiris, İskandinavlarda Odin ve Thor, Mezoamerika’da Quetzalcoatl ve Huitzilopochtli.',
        'Birçok mit ortak kalıplar taşır: tufan, yeraltı dünyasına inen kahraman, kaostan yaratılış.',
      ],
      ejemplo: {
        enunciado: 'Prometheus miti neyi açıklar?',
        pasos: [{ texto: 'Prometheus ateşi tanrılardan çalıp insanlara verir.' }, { texto: 'Tekniğin kökenini ve tanrılara meydan okumanın cezasını açıklar.' }],
      },
      preguntas: [
        { p: 'Yunan tanrılarının kralı kimdi?', o: ['Zeus', 'Apollon', 'Poseidon', 'Hades'], c: 0 },
        { p: 'Romalılar Zeus’u hangi adla tanırdı?', o: ['Jüpiter', 'Mars', 'Neptün', 'Satürn'], c: 0 },
        { p: 'Mezoamerika’nın “tüylü yılan” tanrısı hangisidir?', o: ['Quetzalcoatl', 'Tlaloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'Mayalar ona Kukulkan derdi.' },
        { p: 'Hangi İskandinav tanrısı çekiç taşır?', o: ['Thor', 'Odin', 'Loki', 'Freyr'], c: 0 },
        { p: 'Mitler ne işe yarardı?', o: ['Dünyayı açıklamaya ve değerleri aktarmaya', 'Kesin tarihleri kaydetmeye', 'Vergi toplamaya', 'Yasa yazmaya'], c: 0 },
      ],
    },
  },
}
