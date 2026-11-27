import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'Zihin: dikkat ve bellek',
    desarrollo: 'Gelişim ve kişilik',
    bienestar: 'Duygular ve ruh sağlığı',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Algı ve dikkat',
      teoria: [
        'Algılamak, gerçekliği bir kamera gibi kaydetmek değildir: beyin, duyulara ulaşanı zaten bildikleriyle yorumlar. Optik yanılsamaların olmasının ve iki kişinin aynı şeyi farklı görebilmesinin nedeni budur.',
        'Dikkat sınırlıdır: neyi işleyeceğimizi seçer, geri kalan neredeyse her şeyi dışarıda bırakırız. Ünlü görünmez goril deneyinde, top paslarını sayanların yarısı goril kostümlü birinin sahneden geçtiğini görmedi (dikkatsizlik körlüğü).',
        'Aynı anda birkaç iş yapmak («çoklu görev») aslında birinden ötekine atlamaktır ve her atlayış zaman ve hata demektir. Odaklanmak için dikkat dağıtıcıları azalt ve tek bir işe ayrılmış bloklar hâlinde çalış.',
      ],
      ejemplo: {
        enunciado: 'Araba kullanırken mesaj yazmak, «yalnızca birkaç saniye» bile olsa neden tehlikelidir?',
        pasos: [{ texto: 'Dikkat sınırlıdır: okurken ya da yazarken yolda olanların büyük kısmını işlemeyi bırakırsın.' }, { texto: 'Yeniden sürüşe dönmek, tam da fren yapman gerekebilecekken ek tepki süresi ister.' }],
      },
      preguntas: [
        { p: 'Bir optik yanılsama neyi gösterir?', o: ['Beynin gördüğümüzü yorumladığını', 'Gözlerimizin bozuk olduğunu', 'Işığın renkli olduğunu', 'Belleğin kusursuz olduğunu'], c: 0 },
        { p: '«Görünmez goril» deneyi neyi gösterdi?', o: ['Dikkatimiz başka yerdeyken apaçık bir şeyi görmeyebiliriz', 'Gorilleri görmek zordur', 'Görme alıştırmayla gelişir', 'Herkes aynı şeyi görür'], c: 0 },
        { p: '«Çoklu görev» yaparken gerçekte ne olur?', o: ['Görevler arasında atlarız; zaman kaybeder, hata yaparız', 'İki şeyi bedelsiz aynı anda yaparız', 'Odaklanma artar', 'Bellek ikiye katlanır'], c: 0 },
        { p: 'Dikkat…', o: ['Sınırlı bir kaynaktır', 'Sonsuzdur', 'Her an aynıdır', 'Bellekle aynı şeydir'], c: 0 },
        { p: 'Odaklanmaya ne yardım eder?', o: ['Dikkat dağıtıcıları azaltmak ve tek seferde bir iş yapmak', 'Çok sekme açık tutmak', 'Her dakika telefona bakmak', 'Daha az uyumak'], c: 0 },
        { p: 'Algılamak…', o: ['Duyulardan gelen bilgiyi yorumlamaktır', 'Gerçekliği aynen kaydetmektir', 'Geçmişi hatırlamaktır', 'Geleceği hayal etmektir'], c: 0 },
        { p: 'Dikkat başka yerdeyken görünen bir şeyi fark etmemeye ne denir?', o: ['Dikkatsizlik körlüğü', 'Renk körlüğü', 'Miyopi', 'Amnezi'], c: 0 },
        { p: 'İki kişi aynı sahneyi neden farklı algılayabilir?', o: ['Her beyin onu kendi deneyimiyle yorumladığı için', 'Biri yalan söylediği için', 'Işık renk değiştirdiği için', 'Yalnızca birinin gözü iyi gördüğü için'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Bellek nasıl çalışır',
      teoria: [
        'Belleğin üç adımı vardır: kodlama (bilgiyi içeri almak), depolama (saklamak) ve geri getirme (gerektiğinde çıkarmak). Üçünden herhangi birinde aksama «unutmak» olarak yaşanır.',
        'Çalışma belleği aynı anda çok az şey tutar, yaklaşık 4 ila 7 öğeyi birkaç saniye: uzun bir telefon numarasını hatırlamanın zor olması ve onu bloklara ayırmanın yardımcı olması bu yüzdendir. Uzun süreli bellek ise devasadır ve yıllarca sürer.',
        'Hermann Ebbinghaus unutma eğrisini tanımladı: yeni öğrenilen şey tekrar edilmezse başta çok hızlı kaybolur. Hatırlamak bir kaydı oynatmak değildir: yeniden kurarız, bu yüzden anılar değişebilir, hatta sahte olabilir.',
      ],
      ejemplo: {
        enunciado: '55 123 4567’yi hatırlamak neden 551234567’den kolaydır?',
        pasos: [{ texto: 'Çalışma belleği aynı anda az öğe tutar.' }, { texto: 'Gruplamak dokuz rakamı üç «paket» hâline getirir; bunlar daha rahat sığar.' }],
      },
      preguntas: [
        { p: 'Belleğin üç adımı nedir?', o: ['Kodlama, depolama ve geri getirme', 'Görme, işitme ve dokunma', 'Okuma, yazma ve sayma', 'Uyuma, rüya görme ve uyanma'], c: 0 },
        { p: 'Çalışma belleği yaklaşık kaç öğe tutar?', o: ['Yaklaşık 4 ila 7', 'Yaklaşık 100', 'Yalnızca bir', 'Sonsuz sayıda'], c: 0 },
        { p: 'Ebbinghaus’un unutma eğrisi neyi anlatır?', o: ['Yeni şeyleri tekrar etmezsek çok hızlı unuturuz', 'Hiçbir şeyi unutmayız', 'Yıllar geçtikçe daha iyi hatırlarız', 'Unutma doğrusaldır'], c: 0 },
        { p: 'Bir numarayı bloklara ayırmak neden işe yarar?', o: ['Tutulması gereken öğe sayısını azaltır', 'Numarayı uzatır', 'Rakamları değiştirir', 'Görmeyi harekete geçirir'], c: 0 },
        { p: 'Bir şeyi hatırlamak…', o: ['Onu yeniden kurmaktır ve değişebilir', 'Kusursuz bir kaydı oynatmaktır', 'Bir yıl sonra imkânsızdır', 'Algılamakla aynıdır'], c: 0 },
        { p: 'Yıllarca süren ve devasa kapasiteli belleğe ne denir?', o: ['Uzun süreli bellek', 'Çalışma belleği', 'Duyusal bellek', 'RAM'], c: 0 },
        { p: 'Sahte anılar olabilir mi?', o: ['Evet, çünkü bellek yeniden kurar', 'Hayır, bellek kusursuzdur', 'Yalnızca rüyalarda', 'Yalnızca çocuklarda'], c: 0 },
        { p: 'Bildiğin bir ismi hatırlayamıyorsan hangi adım aksıyordur?', o: ['Geri getirme', 'Kodlama', 'Algı', 'Dikkat'], c: 0, x: 'Bilgi depolanmıştır ama dışarı çıkaramazsın: tipik «dilimin ucunda».' },
      ],
    },
    'psi-aprender': {
      titulo: 'Daha iyi öğrenmek',
      teoria: [
        'Yeniden okumak ve altını çizmek hâkimiyet hissi verir ama az işe yarar. En iyi işleyen şey geri getirme alıştırmasıdır: kitabı kapatıp hatırlamaya çalışmak ya da bu turlardaki gibi soruları yanıtlamak.',
        'Aralıklı tekrar unutma eğrisinden yararlanır: tam unutmaya başlarken, giderek uzayan aralıklarla (1 gün, 2, 4, 8…) tekrar etmek, öğrendiğini toplamda daha az çabayla kalıcı hâle getirir. Bu uygulamadaki «Bugünün tekrarı» tam olarak bunu yapar.',
        'Tek bir konuyu art arda çalışmak yerine konuları karıştırmak, öğrendiğini kendi sözlerinle anlatmak ve iyi uyumak da yardımcı olur: bellek uykuda pekişir. Alıştırma yaparken yanılmak başarısızlık değildir: öğrenmenin bir parçasıdır.',
      ],
      formula: 'n. tekrar = 1 + 2 + 4 + … (n aralık)',
      ejemplo: {
        enunciado: 'Bugün çalışıyor ve ikiye katlanan aralıklarla tekrar ediyorsun: 1, 2, 4 gün. Üçüncü tekrar hangi güne denk gelir?',
        pasos: [{ texto: 'Aralıkları topla: $1 + 2 + 4$.' }, { texto: 'Üçüncü tekrar, çalıştıktan $7$ gün sonra gelir.' }],
      },
      preguntas: [
        { p: 'Hangi çalışma tekniğinin en iyi işe yaradığı gösterilmiştir?', o: ['Geri getirme alıştırması', 'Birçok kez yeniden okumak', 'Her şeyin altını çizmek', 'Metni kopyalamak'], c: 0 },
        { p: 'Aralıklı tekrar nedir?', o: ['Giderek uzayan aralıklarla tekrar etmek', 'Her şeyi bir önceki gece çalışmak', 'Her saat tekrar etmek', 'Hiç tekrar etmemek'], c: 0 },
        { p: 'Yeniden okumak neden sahte bir hâkimiyet hissi verir?', o: ['Çünkü tanımak hatırlamakla aynı değildir', 'Çünkü gözleri yorar', 'Çünkü metin değişir', 'Çünkü çok yavaştır'], c: 0 },
        { p: 'İyi uyku öğrenmeye ne katar?', o: ['Belleği pekiştirir', 'Öğrenileni siler', 'Hiçbir şey', 'Yalnızca bedensel dinlenme'], c: 0 },
        { p: 'Çalışırken karıştırmak nedir?', o: ['Konuları ya da problem türlerini karıştırmak', 'Haftada tek bir konu çalışmak', 'Müzikle çalışmak', 'Elle not almak'], c: 0 },
        { p: 'Alıştırma yaparken hataların rolü nedir?', o: ['Öğrenmenin bir parçasıdır', 'Yeteneksiz olduğunu kanıtlar', 'Her zaman kaçınılmalıdır', 'Hiç önemi yoktur'], c: 0 },
        { p: '1, 2 ve 4 günlük aralıklarla üçüncü tekrar ne zaman olur?', o: ['7 gün sonra', '4 gün sonra', '3 gün sonra', '8 gün sonra'], c: 0 },
        { p: 'Bir konuyu anlamaya ve akılda tutmaya ne yardım eder?', o: ['Onu kendi sözlerinle anlatmak', 'Anlamadan ezberlemek', 'Bir kez sessizce okumak', 'Göz ucuyla bakmak'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'Çocuklukta gelişim',
      teoria: [
        'Jean Piaget, çocukların düşüncelerini evrelerle kurduğunu öne sürdü: duyusal-motor (0–2 yaş, duyular ve hareketle öğrenme), işlem öncesi (2–7, dil ve sembolik oyun), somut işlemler (7–11, gerçek nesnelerle mantık) ve soyut işlemler (12 yaştan itibaren, soyut düşünce).',
        'İlk evrenin bir dönüm noktası nesne sürekliliğidir: bir şeyin görünmese de var olmaya devam ettiğini anlamak. Lev Vygotsky başkalarının rolünü vurguladı: doğru yardımla çocuk, henüz tek başına yapamayacağı şeyi başarır (yakınsal gelişim alanı).',
        'Bağlanma, yani çocuğa bakanlarla kurulan bağ, ona keşfe çıkabileceği güvenli bir üs sağlar. Oyun zaman kaybı değildir: çocuklar bedensel, sosyal ve dil becerilerini böyle prova eder.',
      ],
      ejemplo: {
        enunciado: '5 aylık bir bebek, oyuncağı battaniyeyle örttüğünde onu aramayı bırakıyor. Bu neyi gösterir?',
        pasos: [{ texto: 'Henüz nesne sürekliliğini geliştirmemiştir.' }, { texto: 'İlk yılın sonlarına doğru onu bulmak için battaniyeyi kaldırmaya başlayacaktır.' }],
      },
      preguntas: [
        { p: 'Bilişsel gelişim evrelerini kim öne sürdü?', o: ['Jean Piaget', 'Sigmund Freud', 'İvan Pavlov', 'Carl Rogers'], c: 0 },
        { p: 'Nesne sürekliliği nedir?', o: ['Bir şeyin görünmese de var olduğunu anlamak', 'Bütün oyuncakları hatırlamak', 'Nesneleri hiç bırakmamak', 'Nesneleri sayabilmek'], c: 0 },
        { p: 'Piaget’ye göre soyut düşünce hangi evrede ortaya çıkar?', o: ['Soyut işlemler', 'Duyusal-motor', 'İşlem öncesi', 'Somut işlemler'], c: 0 },
        { p: 'Vygotsky’nin yakınsal gelişim alanı nedir?', o: ['Çocuğun yardımla yapabildiği ama henüz tek başına yapamadığı şeyler', 'Beynin büyüyen kısmı', 'Okula başlama yaşı', 'Oynadığı yer'], c: 0 },
        { p: 'Güvenli bağlanma ne sağlar?', o: ['Keşfetmek için güvenli bir üs', 'Ömür boyu bağımlılık', 'Yabancı korkusu', 'Önemli hiçbir şey'], c: 0 },
        { p: 'Çocuklukta oyun ne işe yarar?', o: ['Bedensel, sosyal ve dil becerilerini prova etmeye', 'Yalnızca eğlenmeye', 'Zaman öldürmeye', 'Uykunun yerini tutmaya'], c: 0 },
        { p: 'Duyusal-motor evreyi (0–2 yaş) ne belirler?', o: ['Duyular ve hareketle öğrenmek', 'Hipotezlerle akıl yürütmek', 'Okuyup yazmak', 'Hesap yapmak'], c: 0 },
        { p: 'Vygotsky gelişimde neyi vurguladı?', o: ['Başkalarının ve kültürün rolünü', 'Yalnızca genetiği', 'Yalnızca beslenmeyi', 'Doğum sırasını'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'Kişilik',
      teoria: [
        'Kişilik, bir insanın düşünme, hissetme ve davranma biçiminin görece istikrarlı örüntüsüdür. Araştırmalarda en çok kullanılan model «Beş Büyük Faktör»dür: deneyime açıklık, sorumluluk, dışadönüklük, uyumluluk ve nevrotiklik (duygusal dengesizlik).',
        'Her özellik bir kutu değil, bir yelpazedir: neredeyse hepimiz ortalarda bir yerdeyiz. Kişilik, genetik ve deneyimin karışımından doğar; oldukça istikrarlı olsa da yaşam boyunca yavaş yavaş değişir.',
        'Seni kapalı «tiplere» yerleştiren popüler testlerin bilimsel dayanağı zayıftır. Bağlam da önemlidir: bir partide çekingen biri arkadaşlarıyla çok konuşkan olabilir.',
      ],
      ejemplo: {
        enunciado: 'Biri yeni yemekler denemeyi, seyahati ve sanatı çok seviyor. Hangi özellikte puanı yüksektir?',
        pasos: [{ texto: 'Yeni ve farklı olana ilgi duyuyor.' }, { texto: 'Bu, Beş Büyük Faktör’den biri olan deneyime açıklıktır.' }],
      },
      preguntas: [
        { p: 'Araştırmalarda en çok kullanılan kişilik modeli hangisidir?', o: ['Beş Büyük Faktör', 'Burçlar', 'Dört mizaç', 'Kan grupları'], c: 0 },
        { p: 'Bunlardan hangisi Beş Büyük Faktör’den biri DEĞİLDİR?', o: ['Zekâ', 'Dışadönüklük', 'Uyumluluk', 'Sorumluluk'], c: 0 },
        { p: 'Nevrotiklik neyi ölçer?', o: ['Duygusal dengesizliğe eğilimi', 'Zekâyı', 'Fiziksel gücü', 'Yaratıcılığı'], c: 0 },
        { p: 'Kişilik özellikleri…', o: ['Süreklidir: neredeyse hepimiz ortadayız', 'Kapalı kutulardır', 'Herkeste aynıdır', 'Ölçülemez'], c: 0 },
        { p: 'Kişilik nereden gelir?', o: ['Genetik ve deneyimin karışımından', 'Yalnızca genetikten', 'Yalnızca eğitimden', 'Doğum ayından'], c: 0 },
        { p: 'Kişilik yıllar içinde değişir mi?', o: ['Evet, yavaş yavaş', 'Asla', 'Her hafta', 'Yalnızca çocuklukta'], c: 0 },
        { p: 'Düzenli, dakik ve kararlı biri şu özellikte yüksek puan alır…', o: ['Sorumluluk', 'Nevrotiklik', 'Dışadönüklük', 'Açıklık'], c: 0 },
        { p: 'İnsanları kapalı «tiplere» ayıran testlerin bilimsel dayanağı nasıldır?', o: ['Zayıftır', 'Tamdır', 'Bir kan tahlili kadardır', 'Beş Büyük Faktör’den farksızdır'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'Grup içinde zihin',
      teoria: [
        'Sosyal psikoloji, başkalarının ne düşündüğümüzü ve ne yaptığımızı nasıl etkilediğini inceler. Solomon Asch’ın deneylerinde pek çok kişi, yalnızca grup öyle dediği için bazı çizgilerin uzunluğu hakkında açıkça yanlış bir cevap verdi (uyma).',
        '1960’larda Stanley Milgram, birçok insanın başkasına zarar verdiğine inanırken bile bir otoritenin emirlerine uyduğunu gösterdi. Seyirci etkisi şunu açıklar: bir acil duruma ne kadar çok kişi tanık olursa, birinin yardım etme olasılığı o kadar düşer; herkes bir başkasının harekete geçmesini bekler.',
        'Düşüncemizin önyargılı kestirmeleri vardır: doğrulama yanlılığı zaten inandığımızı doğrulayanı aramamıza yol açar, yükleme hatası da başkalarında karakteri, kendimizde koşulları suçlamamıza neden olur. Bunları bilmek düzeltmeye yardım eder.',
      ],
      ejemplo: {
        enunciado: 'Kalabalık bir sokakta biri bayılıyor ve kimse yaklaşmıyor. Bunu ne açıklar ve ne yapmalı?',
        pasos: [{ texto: 'Bu seyirci etkisidir: sorumluluk birçok kişi arasında dağılır.' }, { texto: 'Kırmak için harekete geç ve belirli birinden yardım iste: «Siz, mavi gömlekli olan, acil servisi arayın».' }],
      },
      preguntas: [
        { p: 'Asch’ın deneyleri neyi gösterdi?', o: ['Grup baskısı bize yanlış bir cevap verdirebilir', 'Grupta görme zayıflar', 'Çizgiler yanıltır', 'İnsanlar her zaman doğruyu söyler'], c: 0 },
        { p: 'Milgram neyi inceledi?', o: ['Otoriteye itaati', 'Çocukların belleğini', 'Rüyaları', 'Renk algısını'], c: 0 },
        { p: 'Seyirci etkisi nedir?', o: ['Tanık sayısı arttıkça birinin yardım etme olasılığının düşmesi', 'Grupta daha iyi görmek', 'Tiyatroda alkışlamak', 'Oyuncuları taklit etmek'], c: 0 },
        { p: 'Doğrulama yanlılığı nedir?', o: ['Zaten inandığımızı doğrulayanı aramak', 'Bir doktor randevusunu onaylamak', 'Her şeyden şüphe etmek', 'Her şeyi tam olarak hatırlamak'], c: 0 },
        { p: 'Uyma nedir?', o: ['Yaptığımızı ya da söylediğimizi gruba göre ayarlamak', 'Keyifli olmak', 'Hep karşı çıkmak', 'Sözleşme imzalamak'], c: 0 },
        { p: 'Acil bir durumda seyirci etkisi nasıl kırılır?', o: ['Belirli bir kişiye talimat vererek', 'Başkasının harekete geçmesini bekleyerek', 'Telefonla kaydederek', 'Hızla uzaklaşarak'], c: 0 },
        { p: 'Yükleme hatası bize şunu yaptırır…', o: ['Başkalarında karakteri, kendimizde koşulları suçlamak', 'Hep kendimizi suçlamak', 'Asla yargılamamak', 'Tarihleri yanlış hatırlamak'], c: 0 },
        { p: 'Önyargıları bilmek ne işe yarar?', o: ['Onları fark edip düzeltmeye', 'Onları tamamen yok etmeye', 'Hiçbir şeye', 'Herkesi manipüle etmeye'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Duygular',
      teoria: [
        'Duygular, bedeni harekete hazırlayan hızlı tepkilerdir: korku kaçmak ya da korunmak için, öfke sınırları savunmak için, üzüntü destek aramak ve bir kaybı kabullenmek için, sevinç bize iyi gelene yaklaşmak için. Hepsinin bir işlevi vardır.',
        'Paul Ekman, yüz ifadeleri çok farklı kültürlerde tanınan temel duygular buldu: sevinç, üzüntü, korku, öfke, tiksinti ve şaşkınlık. Bir duygu; bedende değişiklikleri (nabız, nefes), bir düşünme biçimini ve bir şey yapma dürtüsünü içerir.',
        'Bir duyguyu düzenlemek onu bastırmak değildir: ona ad vermek, onu neyin tetiklediğini anlamak ve onunla ne yapacağını seçmektir. Yavaş nefes almak, duruma başka bir açıdan bakmak (yeniden değerlendirme) ve biriyle konuşmak işe yarayan stratejilerdir.',
      ],
      ejemplo: {
        enunciado: 'Bir arkadaşın geç kaldığı için çok öfkeleniyorsun. Bu öfkeyi nasıl düzenleyebilirsin?',
        pasos: [{ texto: 'Ona ad ver ve yavaş nefes al: uyarılmışlığı azaltmak düşünmeye yardım eder.' }, { texto: 'Yeniden değerlendir (ya bir aksilik olduysa?) ve sonra ona sakince nasıl hissettiğini söyle.' }],
      },
      preguntas: [
        { p: 'Duygular ne işe yarar?', o: ['Bedeni ve zihni harekete hazırlar', 'Hiçbir şeye', 'Yalnızca rahatsız etmeye', 'Daha iyi uyumaya'], c: 0 },
        { p: 'Ekman’a göre bunlardan hangisi temel bir duygudur?', o: ['Tiksinti', 'Nostalji', 'Ulusal gurur', 'Can sıkıntısı'], c: 0 },
        { p: 'Ekman yüz ifadeleri hakkında ne buldu?', o: ['Bazıları çok farklı kültürlerde tanınır', 'Her ülkenin yüzleri farklıdır', 'Kimse başkasının duygusunu tanımaz', 'Yalnızca yetişkinler tanır'], c: 0 },
        { p: 'Bir duyguyu düzenlemek…', o: ['Ona ad vermek, onu anlamak ve ne yapacağını seçmektir', 'Onu hep bastırmaktır', 'Senin yerine onun karar vermesine izin vermektir', 'Yokmuş gibi davranmaktır'], c: 0 },
        { p: 'Üzüntünün işlevi nedir?', o: ['Destek aramak ve bir kaybı kabullenmek', 'Hiçbiri', 'Başkalarına saldırmak', 'Tehlikeden kaçmak'], c: 0 },
        { p: 'Bir durumu yeniden değerlendirmek nedir?', o: ['Nasıl hissettiğini değiştirmek için ona başka bir açıdan bakmak', 'Onu unutmak', 'Herkese anlatmak', 'Abartmak'], c: 0 },
        { p: 'Çok yoğun bir duyguyu yatıştırmaya ne yardım eder?', o: ['Yavaş nefes almak', 'Daha yüksek sesle bağırmak', 'Hızlı kararlar vermek', 'Nefesini tutmak'], c: 0 },
        { p: 'Bir duygu neleri içerir?', o: ['Bedende ve düşüncede değişiklikleri ve harekete geçme dürtüsünü', 'Yalnızca bir düşünceyi', 'Yalnızca bir jesti', 'Yalnızca bir anıyı'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Stres ve kaygı',
      teoria: [
        'Stres, bedenin bir talebe verdiği yanıttır: adrenalin ve kortizol yükselir, kalp hızlanır, zihin tetikte olur. Kısa dozlarda performansa yardım eder; yoğun ve uzun sürdüğünde uykuyu, ruh hâlini, sindirimi ve bağışıklığı yıpratır.',
        'Kaygı, olabilecek bir şey karşısındaki endişe ya da önceden duyulan korkudur. Ara sıra hissetmek normaldir; orantısız olduğunda, haftalarca sürdüğünde ve günlük yaşamı engellediğinde soruna dönüşür.',
        'En çok yardımcı olanlar: iyi uyumak, egzersiz yapmak, yavaş nefes almak, sorunları küçük adımlara bölmek, güvendiğin biriyle konuşmak ve kahveyle ekranları sınırlamak. Korkutan şeyden hep kaçmak anlık rahatlama sağlar ama uzun vadede kaygıyı büyütür.',
      ],
      ejemplo: {
        enunciado: 'Bir hafta sonra sınavın var ve onu düşünmekten uyuyamıyorsun. Ne yapabilirsin?',
        pasos: [{ texto: 'Endişeyi bir plana dönüştür: konuları bölümlere ayır ve her güne birini ver.' }, { texto: 'Uykuna ve hareketine dikkat et, yatmadan önce yavaş nefes alıştırması yap.' }],
      },
      preguntas: [
        { p: 'Stresle hangi hormonlar yükselir?', o: ['Adrenalin ve kortizol', 'İnsülin ve melatonin', 'D vitamini', 'Hiçbiri'], c: 0 },
        { p: 'Stres her zaman kötü müdür?', o: ['Hayır: kısa dozlarda performansa yardım eder', 'Evet, her zaman', 'Yalnızca sabahları', 'Yalnızca çocuklarda'], c: 0 },
        { p: 'Kaygı nedir?', o: ['Olabilecek bir şey karşısında endişe ya da önceden duyulan korku', 'Bir tür alerji', 'Vitamin eksikliği', 'Bir sevinç duygusu'], c: 0 },
        { p: 'Kaygı ne zaman soruna dönüşür?', o: ['Orantısız olduğunda, sürdüğünde ve yaşamı engellediğinde', 'Bir kez ortaya çıktığında', 'Asla', 'Hava soğuk olduğunda'], c: 0 },
        { p: 'Korkutan şeyden hep kaçmanın etkisi nedir?', o: ['Anlık rahatlama ama uzun vadede daha çok kaygı', 'Kaygıyı iyileştirir', 'Hiçbir etkisi yoktur', 'Uykuyu iyileştirir'], c: 0 },
        { p: 'Stresle başa çıkmaya ne yardım eder?', o: ['İyi uyumak, egzersiz ve sorunları bölmek', 'Daha çok kahve içmek', 'Herkesten uzaklaşmak', 'Mola vermeden çalışmak'], c: 0 },
        { p: 'Süreğen stres neleri yıpratabilir?', o: ['Uykuyu, ruh hâlini ve bağışıklığı', 'Yalnızca saçları', 'Hiçbir şeyi', 'Yalnızca görmeyi'], c: 0 },
        { p: 'Bir endişe nasıl işe yarar bir şeye dönüştürülür?', o: ['Küçük adımlardan oluşan bir plana çevirerek', 'Bütün gece kafada döndürerek', 'Sorunu görmezden gelerek', 'Kendiliğinden çözülmesini bekleyerek'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Ruh sağlığı ve yardım istemek',
      teoria: [
        'Ruh sağlığı sağlığın bir parçasıdır: yalnızca bir bozukluğun olmaması değil, stresle başa çıkabilmek, çalışabilmek, ilişki kurabilmek ve hayattan keyif alabilmektir. Hayat boyunca her dört kişiden biri bir ruh sağlığı sorunu yaşar; en yaygınları depresyon ve kaygı bozukluklarıdır.',
        'Depresyon «bir gün üzgün olmak» değildir: haftalarca süren çökkün ruh hâli ya da ilgi kaybıdır; uyku, iştah ve enerjide değişikliklerle gelir. Tedavi edilebilir: psikoterapiyle (örneğin bilişsel davranışçı terapi) ve bazı durumlarda bir uzmanın yazdığı ilaçlarla.',
        'Yardım istemek zayıflık değil, güç göstergesidir. Biri kendine zarar vermekten ya da yaşamak istememekten söz ediyorsa ciddiye al: yargılamadan dinle, onu yalnız bırakma ve profesyonel yardım ara ya da ülkenin acil durum numarasını ara. Böyle hisseden sensen, bugün güvendiğin birine anlat.',
      ],
      ejemplo: {
        enunciado: 'Bir arkadaşın haftalardır hiçbir şey yapmak istemiyor, kötü uyuyor ve hobilerini bırakmış. Ne yapabilirsin?',
        pasos: [{ texto: 'Fark ettiğin şeyi ona şefkatle söyle ve yargılamadan, nutuk çekmeden dinle.' }, { texto: 'Bir uzmanla konuşması için onu cesaretlendir ve yardım ararken ona eşlik etmeyi teklif et.' }],
      },
      preguntas: [
        { p: 'Ruh sağlığı nedir?', o: ['Yalnızca bozukluğun olmaması değil, stresle başa çıkabilmek, ilişki kurabilmek ve hayattan keyif alabilmek', 'Hiç ağlamamak', 'Her zaman mutlu olmak', 'Güçlü bir belleğe sahip olmak'], c: 0 },
        { p: 'En yaygın ruh sağlığı sorunları hangileridir?', o: ['Depresyon ve kaygı bozuklukları', 'Tam amnezi', 'Renk fobileri', 'Hiçbiri yaygın değildir'], c: 0 },
        { p: 'Depresyonu üzgün bir günden ayıran nedir?', o: ['Haftalarca sürer ve uykuyu, iştahı ve enerjiyi etkiler', 'Hiçbir şey, aynı şeydir', 'Yalnızca bir saat sürer', 'Her zaman yüzden anlaşılır'], c: 0 },
        { p: 'Depresyon tedavi edilebilir mi?', o: ['Evet: psikoterapi ve bazen ilaçla', 'Hayır, asla', 'Yalnızca iradeyle', 'Yalnızca tatille'], c: 0 },
        { p: 'Biri kendine zarar vermek istediğini söylerse ne yapmalı?', o: ['Ciddiye almalı, yalnız bırakmamalı ve profesyonel yardım aramalı', 'Konuyu değiştirmeli', 'Abarttığını düşünmeli', 'Sır olarak saklamalı'], c: 0 },
        { p: 'Psikolojik yardım istemek…', o: ['Bir güç ve kendine özen göstergesidir', 'Bir zayıflık işaretidir', 'Yalnızca aşırı durumlar içindir', 'İşe yaramaz'], c: 0 },
        { p: 'Zor zaman geçiren birine nasıl eşlik edilir?', o: ['Yargılamadan dinleyip yardım aramaya teşvik ederek', 'Bunun abartıldığını söyleyerek', 'Dinlemeden bir sürü öğüt vererek', 'Ondan kaçarak'], c: 0 },
        { p: 'İnsanların yaklaşık ne kadarı hayatı boyunca bir ruh sağlığı sorunu yaşar?', o: ['Dörtte biri', 'Binde biri', 'Hiç kimse', 'Herkes, her zaman'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Nasıl algıladığımız, dikkat ettiğimiz ve hatırladığımız ve bunu daha iyi öğrenmek için nasıl kullanacağımız: ders çalışmak için en kullanışlı psikoloji.',
      errores: [
        'Gerçekliği olduğu gibi gördüğümüzü sanmak: beyin algıladığını yorumlar.',
        'Yeniden okumaya ve altını çizmeye güvenmek: hatırlama alıştırması çok daha iyi işler.',
        'Belleğin kamera gibi kaydettiğini düşünmek: yeniden kurar ve yanılabilir.',
      ],
      consejo: 'Bir dersi bitirince teoriyi kapat ve yüksek sesle anlatmayı dene: bu, geri getirme alıştırmasıdır.',
    },
    desarrollo: {
      intro: 'Çocuklukta düşüncenin nasıl kurulduğu, kişiliğin ne olduğu ve başkalarının bizi nasıl etkilediği.',
      errores: [
        'Kişilik özelliklerini kutular gibi görmek: süreklidir ve yavaş yavaş değişir.',
        'Gruptan etkilenmeyeceğine inanmak: deneyler bunun tersini gösterir.',
        'Çocuk oyununun zaman kaybı olduğunu düşünmek: çocuklar böyle öğrenir.',
      ],
      consejo: 'Bir dahaki sefere birini yargıladığında, yaptığını hangi koşulların açıklayabileceğini kendine sor.',
    },
    bienestar: {
      intro: 'Duyguların, stresin ve kaygının ne olduğu, onlarla nasıl başa çıkılacağı ve ne zaman yardım isteneceği. Bunlar genel bilgilerdir: bir uzmanın desteğinin yerini tutmaz.',
      errores: [
        'Bir duyguyu düzenlemeyi onu bastırmakla karıştırmak.',
        'Korkutan şeyden hep kaçmak: bir süre rahatlatır ama kaygı büyür.',
        'Yardım istemenin zayıflara göre olduğunu düşünmek: kendine özen göstermenin bir yoludur.',
      ],
      consejo: 'Sen ya da yakınındaki biri zor bir dönemden geçiyorsa, ilk adım bugün güvendiğin biriyle ya da bir uzmanla konuşmaktır.',
    },
  },
}
