import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'Büyük sorular',
    conocer: 'Bilmek ve akıl yürütmek',
    etica: 'Etik ve toplum',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'Felsefe nedir?',
      teoria: [
        'Felsefe “bilgelik sevgisi” demektir. Bazı düşünürler dünyayı mitlerle açıklamak yerine gerekçeler aramaya başladığında doğdu: MÖ 6. yüzyıl civarında Yunan dünyasında Miletli Thales her şeyin sudan geldiğini öne sürdü. Aynı dönemlerde Çin\'de Konfüçyüs ve Hindistan\'da Buda nasıl yaşanması gerektiği üzerine düşünüyordu.',
        'Sokrates hiçbir şey yazmadı ama düşünme biçimini değiştirdi: bildiğimizi sandığımız şeyin aslında açık olmadığını gösterene kadar soru üstüne soru sordu (Sokratik yöntem). “Bildiğim tek şey, hiçbir şey bilmediğimdir” sözü onun çıkış noktasını özetler. Öğrencisi Platon Akademia\'yı, Platon\'un öğrencisi Aristoteles ise Lykeion\'u kurdu.',
        'Felsefe dallara ayrılır: metafizik neyin var olduğunu sorar; epistemoloji (bilgi felsefesi) neyi bilebileceğimizi; mantık nasıl doğru akıl yürüteceğimizi; etik nasıl davranmamız gerektiğini; estetik güzelliğin ne olduğunu; siyaset felsefesi ise toplumun nasıl düzenleneceğini.',
      ],
      ejemplo: {
        enunciado: 'Biri şöyle diyor: “Cesur olmak korkmamaktır.” Sokrates buna nasıl karşılık verirdi?',
        pasos: [
          { texto: 'Bir soruyla: “Peki tehlikeyi görmediği için korkmayan kişi cesur mudur, yoksa düşüncesiz mi?”' },
          { texto: 'Tanımın eksik olduğu ortaya çıkar ve inceltilmesi gerekir: belki de cesur, korkuya RAĞMEN doğru davranandır.' },
        ],
      },
      preguntas: [
        { p: '“Felsefe” ne demektir?', o: ['Bilgelik sevgisi', 'Sayılar bilimi', 'Tanrıların incelenmesi', 'Konuşma sanatı'], c: 0 },
        { p: 'Sokratik yöntemin özelliği nedir?', o: ['Bildiğimizi sandığımız şeyi sorgulamak için soru sormak', 'Uzun incelemeler yazmak', 'Laboratuvar deneyleri yapmak', 'Bilgelerin söylediklerini tekrarlamak'], c: 0 },
        { p: 'Akademia\'yı kim kurdu?', o: ['Platon', 'Sokrates', 'Thales', 'Konfüçyüs'], c: 0 },
        { p: 'Platon\'un öğrencisi olup Lykeion\'u kuran kimdir?', o: ['Aristoteles', 'Sokrates', 'Descartes', 'Kant'], c: 0 },
        { p: 'Felsefenin hangi dalı nasıl davranmamız gerektiğini inceler?', o: ['Etik', 'Mantık', 'Estetik', 'Metafizik'], c: 0 },
        { p: 'Epistemoloji neyi sorar?', o: ['Neyi ve nasıl bilebileceğimizi', 'Güzelin ne olduğunu', 'Bir ülkenin nasıl yönetileceğini', 'Evrenin ne kadar büyük olduğunu'], c: 0 },
        { p: 'Felsefe Yunan dünyasında doğduğunda ne değişti?', o: ['Mitler yerine gerekçeler arandı', 'Doğa üzerine düşünmek bırakıldı', 'Soru sormak yasaklandı', 'Yazı icat edildi'], c: 0 },
        { p: 'MÖ 6. yüzyılda erdem ve toplum üzerine düşünen Çinli düşünür kimdir?', o: ['Konfüçyüs', 'Platon', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Miletli Thales bir tutulmayı önceden bildirir', a: -585 },
        { t: 'Sokrates ölür', a: -399 },
        { t: 'Platon Akademia\'yı kurar', a: -387 },
        { t: 'Aristoteles Lykeion\'u kurar', a: -335 },
        { t: 'Hipponlu Augustinus İtiraflar\'ı yazar', a: 397 },
        { t: 'Descartes Yöntem Üzerine Konuşma\'yı yayımlar', a: 1637 },
        { t: 'Kant Saf Aklın Eleştirisi\'ni yayımlar', a: 1781 },
        { t: 'Simone de Beauvoir İkinci Cins\'i yayımlar', a: 1949 },
        { t: 'Rawls Bir Adalet Teorisi\'ni yayımlar', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'Zihin ve bilinç',
      teoria: [
        'Zihin-beden problemi, düşüncelerin ve duyguların beden ve beyinle nasıl ilişkili olduğunu sorar. René Descartes düalizmi savundu: zihin ve beden iki ayrı tözdür; biri düşünür, öteki uzayda yer kaplar.',
        'Materyalizm (fizikalizm), zihnin beynin yaptığı şey olduğunu savunur: maddeden başka bir şey yoktur. İşlevselcilik ise zihinsel durumları neden yapıldıklarına göre değil, ne yaptıklarına göre tanımlar; bu yüzden bir makinenin düşünebilmesi olasılığına kapı aralar.',
        'Bilincin “zor problemi”, öznel deneyimin neden var olduğunu, kırmızıyı görmenin “nasıl bir şey” olduğunu sorar. Alan Turing, bir makinenin düşünüp düşünmediğine, konuşmasının bir insanınkinden ayırt edilip edilemediğine bakarak karar vermeyi önerdi: bugün yapay zekâ ile yeniden tartışılan Turing testi.',
      ],
      ejemplo: {
        enunciado: 'Bir sohbet botu insan gibi konuşuyor. Turing testine göre düşünüyor mu? Bir eleştirmen ne itiraz ederdi?',
        pasos: [
          { texto: 'Turing\'e göre onu bir insandan ayırt edemiyorsak, düşündüğünü söylemek için aynı gerekçeye sahibiz.' },
          { texto: 'Bir eleştirmen, bir konuşmayı taklit etmenin ne anlamayı ne de öznel deneyimi kanıtladığını söylerdi.' },
        ],
      },
      preguntas: [
        { p: 'Zihin-beden problemi neyi sorar?', o: ['Zihin ile bedenin nasıl ilişkili olduğunu', 'Beynin ne kadar ağır olduğunu', 'Neden rüya gördüğümüzü', 'Bir dilin nasıl öğrenildiğini'], c: 0 },
        { p: 'Descartes neyi savundu?', o: ['Düalizmi: zihin ve beden ayrı tözlerdir', 'Zihnin var olmadığını', 'Her şeyin su olduğunu', 'Makinelerin düşündüğünü'], c: 0 },
        { p: 'Materyalizm zihin hakkında ne der?', o: ['Beynin yaptığı şey olduğunu', 'Ölümsüz bir ruh olduğunu', 'Bedenin dışında olduğunu', 'İncelenemeyeceğini'], c: 0 },
        { p: 'İşlevselcilik zihinsel bir durumu nasıl tanımlar?', o: ['Neden yapıldığına göre değil, ne yaptığına göre', 'Ağırlığına göre', 'Rengine göre', 'Kişinin yaşına göre'], c: 0 },
        { p: 'Bilincin “zor problemi” nedir?', o: ['Öznel deneyimin neden var olduğu sorusu', 'Daha hızlı nasıl ezberleneceği', 'Kaç nöron olduğu', 'Neden unuttuğumuz'], c: 0 },
        { p: 'Turing testi ne önerir?', o: ['Bir makinenin düşünüp düşünmediğini konuşmasının insansı görünüp görünmediğine bakarak değerlendirmeyi', 'Zekâyı sayılarla ölçmeyi', 'Bir makinenin acı duyup duymadığını sınamayı', 'Bir metindeki sözcükleri saymayı'], c: 0 },
        { p: 'Hangi kuram bir makinenin zihni olabileceği olasılığını açık bırakır?', o: ['İşlevselcilik', 'Töz düalizmi', 'Mit', 'Hiçbiri'], c: 0 },
        { p: 'Turing testine yöneltilen eleştiri nedir?', o: ['Bir konuşmayı taklit etmek anlamayı kanıtlamaz', 'Uygulaması çok zordur', 'Yalnızca hayvanlar için geçerlidir', 'Soru kullanmaz'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Özgürlük ve determinizm',
      teoria: [
        'Determinizm, kararlarımız da dâhil olmak üzere olan her şeyin daha önce olanlar ve doğa yasaları tarafından belirlendiğini savunur. Eğer öyleyse, başka türlü davranabilir miydik?',
        'Özgürlükçüler (libertaryenler), gerçekten özgür olduğumuzu ve determinizmin en azından kararlarımız açısından yanlış olduğunu düşünür. David Hume gibi bağdaşırcılar ise özgürlük ile determinizmin çatışmadığını savunur: arzuların nedenleri olsa bile, kendi arzularına göre davranıyor ve kimse seni zorlamıyorsa özgürsün.',
        'Jean-Paul Sartre\'ın varoluşçuluğu özgürlüğü merkeze koydu: “özgür olmaya mahkûmuz”, çünkü seçmemek de bir seçimdir ve kendimizi ne hâle getirdiğimizden sorumluyuz. Bu soru gerçek hayatta da önemlidir: sorumluluğu ve cezayı nasıl anladığımız buna bağlıdır.',
      ],
      ejemplo: {
        enunciado: 'Ayşe canı istediği için kahve yerine çay seçiyor. Seçiminin nedenleri var (zevkleri, alışkanlıkları). Özgür mü?',
        pasos: [
          { texto: 'Bir bağdaşırcı evet derdi: kendi arzusuna göre davranıyor ve kimse onu zorlamıyor.' },
          { texto: 'Katı bir determinist, bu nedenler varken başka bir şey seçemeyeceğini söylerdi; bir özgürlükçü ise seçebileceğini.' },
        ],
      },
      preguntas: [
        { p: 'Determinizm neyi savunur?', o: ['Kararlar da dâhil her şeyin önceden nedenleri olduğunu', 'Her şeyin rastlantıyla olduğunu', 'Tamamen özgür olduğumuzu', 'Geleceğin var olmadığını'], c: 0 },
        { p: 'Bağdaşırcılar ne der?', o: ['Özgürlük ile determinizmin bir arada olabileceğini', 'Kimsenin özgür olmadığını', 'Her şeyin rastlantı olduğunu', 'Doğa yasalarının olmadığını'], c: 0 },
        { p: 'Hangi filozof klasik bir bağdaşırcıdır?', o: ['David Hume', 'Platon', 'Thales', 'Konfüçyüs'], c: 0 },
        { p: 'Özgürlükçüler özgürlük hakkında ne düşünür?', o: ['Gerçekten özgür olduğumuzu ve determinizmin yanlış olduğunu', 'Özgürlüğün var olmadığını', 'Yalnızca kralların özgür olduğunu', 'Paraya bağlı olduğunu'], c: 0 },
        { p: '“Özgür olmaya mahkûmuz” kimin düşüncesidir?', o: ['Sartre\'ın', 'Aristoteles\'in', 'Hume\'un', 'Descartes\'ın'], c: 0 },
        { p: 'Bir bağdaşırcıya göre ne zaman özgürsün?', o: ['Zorlanmadan kendi arzularına göre davrandığında', 'Hiçbir zaman', 'Yalnızca eylemlerinin nedeni yoksa', 'Yalnızca uyurken'], c: 0 },
        { p: 'Özgürlük tartışması neden önemlidir?', o: ['Sorumluluğu nasıl anladığımızı etkiler', 'Hiçbir sonucu yoktur', 'Yalnızca matematikte önemlidir', 'Yalnızca iklimi etkiler'], c: 0 },
        { p: 'Sartre\'a göre seçmemek…', o: ['De bir seçimdir', 'Sorumluluktan kaçmanın bir yoludur', 'İmkânsızdır', 'En özgür davranıştır'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Doğru akıl yürütmek: mantık',
      teoria: [
        'Bir argümanın öncülleri (gerekçeleri) ve bir sonucu vardır. Tümdengelimli bir argümanda öncüller doğruysa sonuç da doğru olmak zorundadır: “Bütün insanlar ölümlüdür; Sokrates bir insandır; öyleyse Sokrates ölümlüdür.” Bu kalıba kıyas (tasım) denir ve onu Aristoteles incelemiştir.',
        'Bir argüman, öncülleri yanlış olsa bile biçimi sonucu güvenceye alıyorsa geçerlidir: “bütün balıklar uçar; Nemo bir balıktır; öyleyse Nemo uçar” geçerlidir ama yanlıştır. Bir argüman, ayrıca öncülleri de doğruysa sağlamdır.',
        'Tümevarım tek tek durumlardan genelleme yapar: “gördüğüm bütün kuğular beyaz, öyleyse bütün kuğular beyazdır.” Yararlıdır ama kesinlik sağlamaz: Avustralya\'da siyah kuğular vardır. Pek çok bilim böyle akıl yürütür ve her zaman düzeltilmeye açıktır.',
      ],
      ejemplo: {
        enunciado: '“Yağmur yağarsa toprak ıslanır. Toprak ıslak. Öyleyse yağmur yağdı.” Bu geçerli mi?',
        pasos: [
          { texto: 'Hayır: toprak başka bir nedenle, örneğin bir fıskiye yüzünden ıslak olabilir.' },
          { texto: 'Bu, sonucu onaylama safsatasıdır. Geçerli olan şudur: “yağmur yağıyor, öyleyse toprak ıslanır.”' },
        ],
      },
      preguntas: [
        { p: 'Bir argümanın öncülleri nedir?', o: ['Sonucu destekleyen gerekçeler', 'Sonuç', 'Başlık', 'Sorular'], c: 0 },
        { p: 'Öncülleri doğru olan geçerli bir tümdengelimli argümanda sonuç…', o: ['Zorunlu olarak doğrudur', 'Muhtemelen yanlıştır', 'Her zaman şüphelidir', 'Önemsizdir'], c: 0 },
        { p: 'Kıyası kim inceledi?', o: ['Aristoteles', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '“Bütün balıklar uçar; Nemo bir balıktır; öyleyse Nemo uçar” argümanı…', o: ['Geçerli ama sağlam değildir', 'Sağlamdır', 'Geçersizdir', 'Tümevarımlıdır'], c: 0, x: 'Biçimi doğrudur (geçerli), ama öncüllerden biri yanlıştır; bu yüzden sağlam değildir.' },
        { p: 'Tümevarım nedir?', o: ['Gözlenen durumlardan genelleme yapmak', 'Mutlak kesinlikle sonuç çıkarmak', 'Öncül uydurmak', 'Sonucu reddetmek'], c: 0 },
        { p: 'Siyah kuğu örneği ne öğretir?', o: ['Tümevarım kesinlik sağlamaz', 'Bütün kuğular beyazdır', 'Tümdengelim her zaman yanılır', 'Kuğular yoktur'], c: 0 },
        { p: '“Yağmur yağarsa toprak ıslanır; ıslak; öyleyse yağmur yağdı” ifadesi…', o: ['Bir safsatadır: sonucu onaylama', 'Geçerli bir argümandır', 'Doğru bir kıyastır', 'Kusursuz bir tümevarımdır'], c: 0 },
        { p: 'Bir argüman ne zaman sağlamdır?', o: ['Geçerli olduğunda ve öncülleri doğru olduğunda', 'Uzun olduğunda', 'Çoğunluğu ikna ettiğinde', 'Teknik terimler kullandığında'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'Neyi bilebiliriz?',
      teoria: [
        'Platon\'dan bu yana bilgi, doğrulanmış doğru inanç olarak tanımlanır: şans eseri doğru bilmek yetmez, sağlam gerekçeler gerekir. Epistemoloji neyin sağlam gerekçe sayılacağını inceler.',
        'Descartes gibi akılcılar akla güvendi: Descartes her şeyden şüphe ederek şüphe götürmez bir şeye ulaştı: “Düşünüyorum, öyleyse varım.” John Locke ve David Hume gibi deneyciler ise bütün bilginin deneyimden geldiğini savundu: zihin başlangıçta boş bir levhadır.',
        'Immanuel Kant iki görüşü birleştirmeye çalıştı: bilgi deneyimle başlar, ama zihin onu uzay, zaman ve nedensellik gibi kendi biçimleriyle düzenler. Şüphecilik ise yanılabileceğimizi ve kesin sandıklarımızı gözden geçirmenin iyi olacağını hatırlatır.',
      ],
      ejemplo: {
        enunciado: 'Durmuş bir saate bakıyorsun ve saat tesadüfen tam doğru zamanı gösteriyor. Saatin kaç olduğunu biliyor musun?',
        pasos: [
          { texto: 'İnancın doğru ve bir saate baktığın için doğrulanmış görünüyor.' },
          { texto: 'Ama şans eseri doğru bildin: pek çok filozof bunun bilgi olmadığını söylerdi. Bu tür durumlar klasik tanımı sınar.' },
        ],
      },
      preguntas: [
        { p: 'Bilgi klasik olarak nasıl tanımlanır?', o: ['Doğrulanmış doğru inanç', 'Herhangi bir görüş', 'Çoğunluğun söylediği', 'Hissedilen şey'], c: 0 },
        { p: '“Düşünüyorum, öyleyse varım” kimin sözüdür?', o: ['Descartes\'ın', 'Hume\'un', 'Locke\'un', 'Kant\'ın'], c: 0 },
        { p: 'Deneyciler neyi savunur?', o: ['Bütün bilginin deneyimden geldiğini', 'Her şeyi bilerek doğduğumuzu', 'Aklın işe yaramadığını', 'Hiçbir şeyin var olmadığını'], c: 0 },
        { p: 'Akılcılar neye güveniyordu?', o: ['Akla', 'Yalnızca duyulara', 'Geleneğe', 'Rastlantıya'], c: 0 },
        { p: 'Akılcılık ile deneyciliği birleştirmeye çalışan filozof kimdir?', o: ['Kant', 'Sokrates', 'Thales', 'Sartre'], c: 0 },
        { p: 'Zihnin “boş levha” olarak tasviri hangi akıma aittir?', o: ['Deneycilik', 'Akılcılık', 'Varoluşçuluk', 'Faydacılık'], c: 0 },
        { p: 'Şüphecilik neye katkı sağlar?', o: ['Yanılabileceğimizi hatırlatır', 'Mutlak kesinlik sağlar', 'Bütün soruları reddeder', 'Duyulan her şeye inandırır'], c: 0 },
        { p: 'Durmuş bir saatle saati doğru bilmek neyi gösterir?', o: ['Doğru bir inancın bilgi olmayabileceğini', 'Saatlerin işe yaramadığını', 'Her şeyin bilgi olduğunu', 'Zamanın var olmadığını'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Bilim felsefesi',
      teoria: [
        'Bilim felsefesi bir kuramı neyin bilimsel kıldığını sorar. Francis Bacon otoriteye güvenmek yerine gözlem ve deney yapmayı savundu: deneysel yöntemin kökeni budur.',
        'Karl Popper yanlışlanabilirlik ölçütünü önerdi: bir kuram, bir gözlemle yanlış olduğu gösterilebilecekse bilimseldir. “Bütün metaller ısınınca genleşir” yanlışlanabilir; “gizemli bir şey kaderimizi yönlendiriyor” ise yanlışlanamaz. Popper\'a göre bilim, kuramlarını sınayarak ve onları çürütmeye çalışarak ilerler.',
        'Thomas Kuhn, bilimin ortak bir çerçeve olan bir paradigma içinde çalıştığını, ta ki anomaliler birikip bir bilimsel devrim gerçekleşene kadar, diye anlattı; Dünya\'yı merkeze koyan Batlamyus modelinden Kopernik modeline geçiş gibi.',
      ],
      ejemplo: {
        enunciado: '“Bu bileklik enerjini hiçbir cihazın ölçemeyeceği biçimlerde artırır.” Bu bilimsel bir iddia mı?',
        pasos: [
          { texto: 'Yanlış olduğunu gösterebilecek hiçbir gözlem yoktur.' },
          { texto: 'Popper\'a göre yanlışlanamaz ve bu yüzden bilimsel değildir, teknik sözcüklerle sunulsa bile.' },
        ],
      },
      preguntas: [
        { p: 'Popper\'a göre yanlışlanabilirlik nedir?', o: ['Bir kuramın bir gözlemle yanlış olduğunun gösterilebilmesi', 'Bir kuramın yanlış olması', 'Kimsenin onu anlamaması', 'Çok eski olması'], c: 0 },
        { p: 'Bu iddialardan hangisi yanlışlanabilir?', o: ['Bütün metaller ısınınca genleşir', 'Görünmez ve saptanamaz bir güç bizi yönlendiriyor', 'Kader yazılmıştır', 'Her şey bir sebeple olur'], c: 0 },
        { p: 'Kuhn\'a göre paradigma nedir?', o: ['Bilimin içinde çalıştığı ortak çerçeve', 'Başarısız bir deney', 'Bir fizik yasası', 'Bir ders kitabı'], c: 0 },
        { p: 'Klasik bir bilimsel devrim örneği hangisidir?', o: ['Batlamyus\'tan Kopernik\'e', 'Tekerlekten arabaya', 'Kâğıttan ekrana', 'Latinceden Türkçeye'], c: 0 },
        { p: 'Francis Bacon neyi savundu?', o: ['Otoriteye güvenmek yerine gözlem ve deneyi', 'Yalnızca eskilere güvenmeyi', 'Deney yapmamayı', 'Bilimin imkânsız olduğunu'], c: 0 },
        { p: 'Popper\'a göre bilim…', o: ['Kuramlarını çürütmeye çalışarak ilerler', 'Hep aynı şeyi doğrulayarak ilerler', 'Verileri görmezden gelerek ilerler', 'Oylamayla ilerler'], c: 0 },
        { p: 'Kuhn\'a göre bilimsel devrime ne yol açar?', o: ['Anomalilerin birikmesi', 'Bir hükümet değişikliği', 'Moda', 'Saf rastlantı'], c: 0 },
        { p: 'Hiçbir gözlemin çürütemeyeceği bir iddia Popper\'a göre…', o: ['Bilimsel değildir', 'En bilimsel olandır', 'Her zaman doğrudur', 'Bir yasadır'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Etik kuramlar',
      teoria: [
        'Jeremy Bentham ve John Stuart Mill\'in faydacılığı eylemleri sonuçlarına göre değerlendirir: doğru olan, en çok sayıda insana en fazla mutluluğu getirendir.',
        'Immanuel Kant\'ın ödev etiği (deontoloji) eylemleri sonuçlarına göre değil, ödeve göre değerlendirir. Kategorik buyruğu, yalnızca herkesin uymasını isteyebileceğin kurallara göre davranmanı ve insanlara her zaman bir amaç olarak, asla yalnızca bir araç olarak davranmamanı ister.',
        'Aristoteles\'in erdem etiği nasıl bir insan olmak istediğini sorar: cesaret ya da cömertlik gibi erdemler iki aşırı uç arasındaki orta yoldur ve dolu dolu bir yaşamı (eudaimonia) arayarak pratikle kazanılır.',
      ],
      ejemplo: {
        enunciado: 'Bir arkadaşının duygularını incitmemek için ona yalan söylemek doğru mu? Her kuram ne derdi?',
        pasos: [
          { texto: 'Bir faydacı sonuçları tartardı: yalan daha büyük bir zararı önlüyorsa haklı görülebilirdi.' },
          { texto: 'Kant hayır derdi: herkesin yalan söylemesini isteyemezsin. Aristoteles acımasızlık ile aldatma arasındaki orta yolu arardı: gerçeği incelikle söylemek.' },
        ],
      },
      preguntas: [
        { p: 'Faydacılık eylemleri nasıl değerlendirir?', o: ['Sonuçlarına göre', 'Yalnızca niyete göre', 'Geleneğe göre', 'Yasaya göre'], c: 0 },
        { p: 'Faydacı düşünürler kimlerdir?', o: ['Bentham ve Mill', 'Platon ve Sokrates', 'Kant ve Descartes', 'Popper ve Kuhn'], c: 0 },
        { p: 'Kant\'ın etiği neye dayanır?', o: ['Ödeve', 'Hazza', 'Sonuca', 'Çoğunluğa'], c: 0 },
        { p: 'İnsanlara her zaman amaç olarak, asla yalnızca araç olarak davranmak kimin düşüncesidir?', o: ['Kant\'ın', 'Bentham\'ın', 'Aristoteles\'in', 'Hume\'un'], c: 0 },
        { p: 'Aristoteles\'e göre erdem…', o: ['İki aşırı uç arasındaki orta yoldur', 'Her zaman yasanın dediğini yapmaktır', 'En fazla hazzı aramaktır', 'Düşünmeden itaat etmektir'], c: 0 },
        { p: 'Aristoteles\'e göre erdemler nasıl kazanılır?', o: ['Pratikle', 'Doğuştan', 'Bir kitap okuyarak', 'Kurayla'], c: 0 },
        { p: 'Cesaret hangi ikisi arasındaki orta yoldur?', o: ['Korkaklık ile gözü karalık', 'Sevinç ile hüzün', 'Zenginlik ile yoksulluk', 'Gündüz ile gece'], c: 0 },
        { p: '“En çok sayıda insana en fazla mutluluk” neyi özetler?', o: ['Faydacılığı', 'Ödev etiğini', 'Erdem etiğini', 'Şüpheciliği'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Adalet ve toplum',
      teoria: [
        'Toplum sözleşmesi kuramları devleti insanlar arasındaki bir anlaşma olarak açıklar. Thomas Hobbes devlet olmadan hayatın “yalnız, yoksul, çirkin, hayvanca ve kısa” olacağını ve güvenlik karşılığında güçlü bir iktidarı kabul ettiğimizi düşünüyordu. John Locke ise hükümetin korumakla yükümlü olduğu yaşam, özgürlük ve mülkiyet gibi doğal hakları savundu.',
        'Jean-Jacques Rousseau “genel irade”den söz etti: meşru yasalar, halkın kendi kendine koyduğu yasalardır. Bu fikirler devrimlere ve modern demokrasilere ilham verdi.',
        '20. yüzyılda John Rawls cehalet peçesini önerdi: bir toplumun kurallarını, o toplumda hangi yeri alacağını (zengin mi yoksul mu, sağlıklı mı hasta mı) bilmeden seçmek. Böylece, diyordu, herkes için adil kurallar seçerdik. Robert Nozick ise adil olanın meşru yollarla edinilmiş mülkiyete saygı göstermek olduğunu savundu.',
      ],
      ejemplo: {
        enunciado: 'Bir ülkenin sağlık sistemini, zengin mi yoksul mu olacağını bilmeden tasarlaman gerekiyor. Ne yapardın?',
        pasos: [
          { texto: 'Bu, Rawls\'un cehalet peçesi düşünce deneyidir.' },
          { texto: 'Yoksul ya da hasta olabileceğin için muhtemelen herkese asgari bir sağlık hizmeti güvencesi verirdin.' },
        ],
      },
      preguntas: [
        { p: 'Toplum sözleşmesi neyi açıklar?', o: ['Devleti insanlar arasındaki bir anlaşma olarak', 'Evrenin kökenini', 'Bir iş sözleşmesinin nasıl yazılacağını', 'Türlerin evrimini'], c: 0 },
        { p: 'Hobbes\'a göre devlet olmasaydı hayat…', o: ['Yalnız, yoksul, çirkin, hayvanca ve kısa olurdu', 'Mutlu ve barışçıl olurdu', 'Şimdiki gibi olurdu', 'Daha adil olurdu'], c: 0 },
        { p: 'Locke hangi doğal hakları savundu?', o: ['Yaşam, özgürlük ve mülkiyet', 'Yiyecek, giyecek ve barınak', 'Yalnızca seçme ve seçilme hakkı', 'Hiçbirini'], c: 0 },
        { p: '“Genel irade” kavramı kiminle ilişkilendirilir?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'Rawls\'un cehalet peçesi nedir?', o: ['Hangi yeri alacağını bilmeden kuralları seçmek', 'Okuma bilmemek', 'Yasaları gizlemek', 'Gizli oy vermek'], c: 0 },
        { p: 'Nozick, Rawls\'a karşı neyi savundu?', o: ['Adil olanın meşru yollarla edinilmiş mülkiyete saygı olduğunu', 'Her şeyin eşit paylaştırılması gerektiğini', 'Ne devlete ne yasaya gerek olduğunu', 'Peçenin zorunlu olduğunu'], c: 0 },
        { p: 'Toplum sözleşmesi kuramları neye ilham verdi?', o: ['Devrimlere ve modern demokrasilere', 'Orta Çağ mutlak monarşilerine', 'Tarıma', 'Yunan felsefesine'], c: 0 },
        { p: 'Hobbes\'a göre güçlü bir iktidarı ne karşılığında kabul ederiz?', o: ['Güvenlik', 'Zenginlik', 'Eğlence', 'Seyahat'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Biyoetik ve uygulamalı etik',
      teoria: [
        'Biyoetik, etiği tıbba, biyolojiye ve teknolojiye uygular. Dört klasik ilkesi şunlardır: özerklik (herkesin kendi bedeni hakkındaki kararlarına saygı), yararlılık (iyilik yapmak), zarar vermeme ve adalet (kaynakları hakkaniyetle paylaştırmak).',
        'Özerklikten aydınlatılmış onam doğar: bir tedaviden ya da bir araştırmaya katılmadan önce kişi riskleri anlamalı ve özgürce kabul etmelidir. Pek çok ikilem ilkeler çatıştığında ortaya çıkar; örneğin birinin istediği şey ona zarar verebilecekse.',
        'Uygulamalı etik yeni teknolojileri de inceler: gen düzenleme, veri gizliliği ya da yapay zekâ, bir makinenin kararlarından kimin sorumlu olduğu ya da ayrımcılık yapmasının nasıl önleneceği gibi sorular doğurur. Hazır cevaplar yoktur: önemli olan iyi gerekçelendirmektir.',
      ],
      ejemplo: {
        enunciado: 'Bir hastane, önce kime bakılacağına bir algoritmanın karar vermesini istiyor. Bu hangi etik soruları doğurur?',
        pasos: [
          { texto: 'Adalet: herkese eşit mi davranıyor, yoksa nasıl eğitildiği yüzünden bazı gruplara ayrımcılık mı yapıyor?' },
          { texto: 'Sorumluluk ve şeffaflık: yanılırsa kim sorumlu olacak ve hastalar kararın neden böyle verildiğini öğrenebilecek mi?' },
        ],
      },
      preguntas: [
        { p: 'Biyoetik neyi inceler?', o: ['Tıbba, biyolojiye ve teknolojiye uygulanan etiği', 'Bitkilerin biyolojisini', 'Tıp tarihini', 'İlaçların kimyasını'], c: 0 },
        { p: 'Özerklik ilkesi ne ister?', o: ['Herkesin kendisi hakkındaki kararlarına saygı gösterilmesini', 'Her zaman doktorun karar vermesini', 'Kimsenin hiçbir şeye karar vermemesini', 'Çoğunluğun dediğinin yapılmasını'], c: 0 },
        { p: '“Zarar vermeme” ne anlama gelir?', o: ['Zarar vermemek', 'Ne pahasına olursa olsun iyilik yapmak', 'Kaynakları paylaştırmak', 'Daha çok araştırmak'], c: 0 },
        { p: 'Aydınlatılmış onam nedir?', o: ['Riskleri anlayarak bir tedaviyi özgürce kabul etmek', 'Okumadan imzalamak', 'Ailenin senin yerine karar vermesi', 'Bir sağlık sigortası'], c: 0 },
        { p: 'Hangi ilke kaynakların hakkaniyetle paylaştırılmasını ister?', o: ['Adalet', 'Özerklik', 'Yararlılık', 'Zarar vermeme'], c: 0 },
        { p: 'Biyoetik ikilemler ne zaman ortaya çıkar?', o: ['İlkeler birbiriyle çatıştığında', 'Hiçbir zaman', 'Yalnızca filmlerde', 'Yalnızca hayvanlarla ilgili'], c: 0 },
        { p: 'Yapay zekâ hangi etik soruyu doğurur?', o: ['Bir makinenin kararlarından kimin sorumlu olduğu', 'Ne renk olduğu', 'Ne kadar ağır olduğu', 'Hangi dili konuştuğu'], c: 0 },
        { p: 'Biyoetiğin kaç klasik ilkesi vardır?', o: ['Dört', 'İki', 'On', 'Bir'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'Felsefenin ne olduğu ve nasıl doğduğu, ayrıca büyük sorularından ikisi: zihin nedir ve özgür müyüz?',
      errores: [
        'Felsefenin yalnızca görüş bildirdiğini sanmak: gerekçe arar ve onları sınar.',
        'Determinizmi kadercilikle karıştırmak: her şeyin boş olduğunu değil, her şeyin bir nedeni olduğunu söyler.',
        'Turing testinin bir makinenin hissettiğini kanıtladığını sanmak: yalnızca nasıl konuştuğuna bakar.',
      ],
      consejo: 'İnançlarından birini al ve Sokrates\'in yapacağı gibi ona art arda üç kez “neden?” diye sor.',
    },
    conocer: {
      intro: 'Nasıl doğru akıl yürütülür, neyin bilgi sayılır ve bilimi yalnızca bilime benzeyenden ne ayırır.',
      errores: [
        'Geçerli bir argümanı doğru bir argümanla karıştırmak: geçerlilik biçimle ilgilidir.',
        'Tümevarımın kesinlik sağladığını sanmak: genelleme yapar ve yanılabilir.',
        'Bir kuramın ne kadar az çürütülebilirse o kadar bilimsel olduğunu sanmak: tam tersidir.',
      ],
      consejo: 'Bir iddiayla karşılaştığında sor: Hangi gözlem bunun yanlış olduğunu gösterebilirdi?',
    },
    etica: {
      intro: 'Büyük etik kuramlar, bir toplumu neyin adil kıldığı ve bütün bunların tıpta ve teknolojide nasıl uygulandığı.',
      errores: [
        'Bütün ikilemleri çözen bir kuram olduğunu sanmak: her biri farklı bir şeyi aydınlatır.',
        'Faydacılığı “amaç araçları meşrulaştırır” sözüne indirgemek: etkilenen herkesin iyiliğini hesaba katar.',
        'Etiği bir yasaklar listesi olarak görmek: neyin daha iyi olduğunu gerekçelendirmeyi öğrenmektir.',
      ],
      consejo: 'Haberlerden bir ikilem seç ve onu üç kuramla incele: sonuçlar, ödev ve erdem.',
    },
  },
}
