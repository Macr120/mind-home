import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Evde elektrik',
    obra: 'Ölç, kes ve boya',
    mantenimiento: 'Su, ahşap ve beton',
    energia: 'Evde enerji ve ağlar',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Devreler ve elektrik güvenliği',
      teoria: [
        'Devre, akımın dolaştığı kapalı bir yoldur: bir kaynak (şebeke ya da pil), iletkenler (kablolar), bir yük (ampul, motor) ve yolu açıp kapayan bir anahtar.',
        'Seri bağlamada cihazlar arka arkayadır ve biri bozulursa hepsi söner. Paralel bağlamada her birinin kendi yolu vardır: evdeki prizler böyle bağlıdır.',
        'Bir tesisata dokunmadan önce elektriği panodan kes ve bir kontrol kalemiyle gerilim olmadığını doğrula. Sigorta ya da otomatik sigorta, çok fazla akım geçerse kendiliğinden keser; kaçak akım rölesi, akım toprağa kaçarsa —örneğin bir insanın üzerinden— keser.',
      ],
      ejemplo: {
        enunciado: 'Eski bir yılbaşı ışık zincirinde bir ampul yanar ve tüm zincir söner. Neden?',
        pasos: [{ texto: 'Ampuller seri bağlıdır: tek bir yolu paylaşırlar.' }, { texto: 'Biri kopunca devre hepsi için açık kalır.' }],
      },
      preguntas: [
        { p: 'Bir prizi değiştirmeden önce ilk ne yapılır?', o: ['Panodan elektriği kesip gerilim olmadığını doğrulamak', 'Yün eldiven takmak', 'Yalnızca odanın ışığını kapatmak', 'Tornavidayı ıslatmak'], c: 0 },
        { p: 'Bir evin prizleri nasıl bağlanır?', o: ['Paralel', 'Seri', 'Kablosuz', 'İç içe'], c: 0, x: 'Bu yüzden birini çektiğinde diğerleri sönmez.' },
        { p: 'İnsanları elektrik çarpmasından hangi cihaz korur?', o: ['Kaçak akım rölesi', 'Ampul', 'Fiş', 'Uzatma kablosu'], c: 0, x: 'Toprağa kaçan akımı algılar ve milisaniyeler içinde keser.' },
        { p: 'Topraklama kablosu ne işe yarar?', o: ['Arıza akımını toprağa iletmeye', 'Cihazın daha az tüketmesine', 'Gerilimi artırmaya', 'Tesisatı süslemeye'], c: 0 },
        { p: 'Hangi malzeme iyi bir iletkendir?', o: ['Bakır', 'Plastik', 'Kuru tahta', 'Cam'], c: 0 },
        { p: 'Seri bağlı bir devrede bir ampul yanarsa…', o: ['Hepsi söner', 'Diğerleri daha parlak yanar', 'Hiçbir şey olmaz', 'Başka biri yanar'], c: 0 },
        { p: 'Anahtar bir devrede ne yapar?', o: ['Akımın yolunu açar ya da kapatır', 'Gerilimi artırır', 'Enerji depolar', 'Kabloları soğutur'], c: 0 },
        { p: 'Çalışmadan önce gerilim olmadığını neyle kontrol edersin?', o: ['Kontrol kalemi ya da gerilim test cihazıyla', 'Elinle', 'Çekiçle', 'Su terazisiyle'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Gerilim, akım ve Ohm yasası',
      teoria: [
        'Gerilim (V, volt) elektronları hareket ettiren itiştir; akım (I, amper) saniyede kaç tanesinin geçtiğidir; direnç (R, ohm, Ω) malzemenin geçişe ne kadar karşı koyduğudur.',
        'Ohm yasası onları bağlar: $V = I · R$. İkisini bilirsen üçüncüyü bulursun: $I = V / R$ ve $R = V / I$.',
        'Bir püf noktası üçgendir: V üstte, I ve R altta. Aradığını kapat, işlem kalır.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: '10 Ω’luk bir direnç 9 V’luk bir pile bağlı. Ne kadar akım geçer?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'Direnç hangi birimle ölçülür?', o: ['Ohm (Ω)', 'Volt (V)', 'Amper (A)', 'Watt (W)'], c: 0 },
        { p: 'Gerilim aynıyken direnç iki katına çıkarsa akım…', o: ['Yarıya iner', 'İki katına çıkar', 'Değişmez', 'Dört katına çıkar'], c: 0 },
        { p: 'Gerilim, akım ve direnç hangi aletle ölçülür?', o: ['Multimetre', 'Kumpas', 'Su terazisi', 'Gönye'], c: 0 },
        { p: 'Amper neyi ölçer?', o: ['Akımı', 'Gerilimi', 'Gücü', 'Enerjiyi'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Güç ve tüketim',
      teoria: [
        'Güç (P, watt), bir cihazın her saniye ne kadar enerji kullandığıdır: $P = V · I$. Bir LED ampul yaklaşık 9 W, bir ütü 1000 W’tan fazla kullanır.',
        'Elektrik şirketinin faturaladığı şey enerjidir, kilovatsaat cinsinden: $kWh = W · saat / 1000$. Bir saat açık kalan 1000 W’lık bir cihaz 1 kWh harcar.',
        'Bir cihazın kaç amper çektiğini bilmek ($I = P / V$), bir kablonun ya da uzatmanın onu kaldırıp kaldıramayacağını söyler.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: '1500 W’lık bir fırın 2 saat çalışıyor. Ne kadar enerji harcar?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: '1000’e bölünce: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'Hangisi daha çok enerji harcar?', o: ['Bir saat boyunca 1200 W’lık ütü', 'Bir saat boyunca 9 W’lık LED ampul', 'Bir saat boyunca 5 W’lık şarj aleti', 'Bir saat boyunca 10 W’lık modem'], c: 0 },
        { p: 'Kilovatsaat (kWh) neyi ölçer?', o: ['Tüketilen enerjiyi', 'Anlık gücü', 'Gerilimi', 'Direnci'], c: 0 },
        { p: '60 W’lık ampulü 9 W’lık LED ile değiştirmek yaklaşık … tasarruf sağlar', o: ['%85 enerji', '%10 enerji', 'Hiç', 'İki kat'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Bir cihaz kablonun kaldırabileceğinden fazla amper çekerse…', o: ['Kablo ısınır ve yangın çıkabilir', 'Cihaz daha iyi çalışır', 'Fatura düşer', 'Hiçbir şey olmaz'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Doğru ölçmek: birimler ve inç',
      teoria: [
        'Atölyede metrik sistem (milimetre, santimetre) ile emperyal sistem (inç, ayak) bir arada yaşar. Bir inç tam 25.4 mm’dir, bir ayak 12 inçtir.',
        'Matkap uçları, borular ve anahtarlar genellikle inç kesirleriyle gelir: 1/4", 3/8", 1/2". Milimetreye çevirmek için 25.4 ile çarp.',
        'İki kez ölç, bir kez kes: ince kalemle işaretle, hep aynı uçtan ölç ve testerenin bıçak kalınlığı kadar malzeme yediğini unutma.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: '3/8"’lik bir matkap ucu kaç milimetredir?',
        pasos: [{ texto: '$3/8 = 0.375$ inç.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Bir ayakta kaç inç vardır?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Hangi alet milimetrenin onda biri hassasiyetle ölçer?', o: ['Kumpas', 'Şerit metre', 'Su terazisi', 'Gönye'], c: 0 },
        { p: 'Hangi matkap ucu en büyüktür?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Neden “iki kez ölç, bir kez kes” denir?', o: ['Yanlış bir kesim geri alınamadığı için', 'Metre esnediği için', 'Daha hızlı olduğu için', 'Elektrik yönetmeliği istediği için'], c: 0 },
        { p: 'Su terazisi ne işe yarar?', o: ['Bir şeyin yatay ya da dikey olduğunu kontrol etmeye', 'Uzunluk ölçmeye', '45° açı ölçmeye', 'Gerilim ölçmeye'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Aletler ve güvenli kullanım',
      teoria: [
        'Her aletin bir işi vardır: vidanın türüne ve boyuna uygun tornavida (düz, yıldız/Phillips, Torx), somunun tam ölçüsünde anahtar, çivi çakıp sökmek için pençeli çekiç.',
        'Delmek için: ahşap ucu (merkezleme sivrili), metal ucu (yüksek hız çeliği, HSS) ya da beton ucu (karbür uçlu, darbeli). Parçayı işkenceyle sabitle, asla elle tutma.',
        'Koruma: bir şey sıçrayabilecekse koruyucu gözlük, gürültülü makinelerde kulak koruyucu, tozda maske ve dönen parçaların yanında eldiven yok.',
      ],
      ejemplo: {
        enunciado: 'Beton bir duvara raf asacaksın. Neye ihtiyacın var?',
        pasos: [{ texto: 'Darbeli matkap ve beton ucu.' }, { texto: 'Uç çapında dübeller ve uygun vidalar; ve koruyucu gözlük.' }],
      },
      preguntas: [
        { p: 'Beton duvar için hangi ucu kullanırsın?', o: ['Karbür uçlu, darbeli', 'Ahşap ucu', 'Darbesiz HSS ucu', 'Fark etmez'], c: 0 },
        { p: 'Sütunlu matkabın yanında neden eldiven TAKILMAZ?', o: ['Dönen parça onları yakalayabilir', 'Ucu kirletir', 'Ölçü hassasiyeti kaybolur', 'Her atölyede eldiven yasaktır'], c: 0 },
        { p: 'Avuç taşlama kullanırken hangi koruma zorunludur?', o: ['Koruyucu gözlük', 'Şapka', 'Bez ayakkabı', 'Hiçbiri'], c: 0 },
        { p: 'Dübel ne işe yarar?', o: ['Vidanın duvarda tutunmasına', 'Ahşap kesmeye', 'Açı ölçmeye', 'Kablo soymaya'], c: 0 },
        { p: 'Küçük bir parça delmek için nasıl tutulur?', o: ['İşkence ya da mengeneyle', 'Elle', 'Ayakla', 'Hiç tutmadan'], c: 0 },
        { p: 'Yıldız başlı vidaya hangi tornavida uyar?', o: ['Phillips (yıldız)', 'Düz', 'Torx', 'Alyan'], c: 0 },
        { p: 'Metal için hangi matkap ucu kullanılır?', o: ['Yüksek hız çeliği (HSS)', 'Elmas uçlu beton ucu', 'Ahşap için yassı uç', 'Hiçbiri: metal delinmez'], c: 0 },
        { p: 'Neden somuna tam uyan anahtar kullanılır?', o: ['Somunun köşelerini yalamamak için', 'Daha hızlı sıkmak için', 'Daha ucuz olduğu için', 'Kirletmemek için'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Malzeme hesabı: boya ve yüzeyler',
      teoria: [
        'Ne kadar boya alacağını bilmek için: duvar alanını hesapla ($genişlik · yükseklik$), büyük kapı ve pencereleri çıkar, sürülecek kat sayısıyla çarp ve kutudaki verime (litre başına m²) böl.',
        'Boyamadan önce hazırlık yap: temizle, çatlakları doldur, zımparala ve yeni duvarlara astar sür. İyi hazırlık boyadan tasarruf ettirir.',
        'Rötuşlar ve tüm partinin aynı tonda olması için her zaman biraz fazla (yaklaşık %10) al.',
      ],
      formula: 'litre = alan · kat / verim',
      ejemplo: {
        enunciado: '4 × 2.5 m bir duvar, iki kat, verimi 10 m²/L olan boya.',
        pasos: [{ texto: 'Alan: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ litre.' }],
      },
      preguntas: [
        { p: 'Yeni bir alçı duvarı boyamadan önce ne yapılır?', o: ['Astar sürülür', 'Suyla ıslatılır', 'Hazırlıksız doğrudan boyanır', 'Metal zımparasıyla zımparalanır'], c: 0 },
        { p: 'Bir yerine iki kat sürersen gereken boya…', o: ['İki katına çıkar', 'Aynı kalır', 'Yarıya iner', 'Üç katına çıkar'], c: 0 },
        { p: '“Litre başına 10 m² verim” ne demektir?', o: ['Bir litre tek katta 10 m² kaplar', 'm² başına 10 litre gerekir', '10 dakikada kurur', '10 yıl dayanır'], c: 0 },
        { p: '3 m genişliğinde, 2.5 m yüksekliğinde bir duvarın alanı nedir?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Neden biraz fazla boya alınır?', o: ['Rötuş için ve hepsi aynı partiden olsun diye', 'Boya kutuda buharlaştığı için', 'Mağaza istediği için', 'Suyla inceltmek için'], c: 0 },
      ],
    },
    'tal-plomeria': {
      titulo: 'Temel tesisat',
      teoria: [
        'Bir eve iki şebeke gelir: basınçlı içme suyu (bakır, CPVC ya da PEX borular) ve yerçekimiyle akan atık su (eğimli döşenmiş, daha kalın PVC borular). Bir boruya dokunmadan önce ana vanayı kapat.',
        'Her lavabo ve duşun altında biraz su tutan ve gider kokusunun yukarı çıkmasını önleyen bir sifon (U ya da P biçimli) vardır. Pek çok tıkanıklık sifonu sökünce açılır.',
        'En sık sızıntılar musluklardaki aşınmış contalar ve klozetteki sifon klapesidir (boşaltma valfi). Dişleri sızdırmaz yapmak için diş yönünde sarılan teflon bant kullanılır.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: '1100 L’lik bir depo, 20 L/dk veren bir muslukla doluyor. Ne kadar sürer?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ dakika.' }],
      },
      preguntas: [
        { p: 'Bir boruyu tamir etmeden önce ne yapılmalı?', o: ['Ana vana kapatılmalı', 'Bütün musluklar açılmalı', 'Boru ısıtılmalı', 'Elektrik kesilmeli'], c: 0 },
        { p: 'Lavabonun altındaki sifon ne işe yarar?', o: ['Gider kokusunun yukarı çıkmasını önler', 'Basıncı artırır', 'Suyu ısıtır', 'İçme suyunu süzer'], c: 0 },
        { p: 'Su gidere nasıl akar?', o: ['Yerçekimiyle, eğim sayesinde', 'Pompayla', 'Şebeke basıncıyla', 'Emişle'], c: 0 },
        { p: 'Teflon bant ne için kullanılır?', o: ['Dişleri sızdırmaz yapmak için', 'Kabloları yalıtmak için', 'Fayans yapıştırmak için', 'Ahşap zımparalamak için'], c: 0 },
        { p: 'Teflon bant hangi yöne sarılır?', o: ['Diş yönünde', 'Dişin tersine', 'Fark etmez', 'Boru boyunca'], c: 0 },
        { p: 'Damlatan bir muslukta genellikle…', o: ['Conta aşınmıştır', 'Fazla elektrik vardır', 'Depo boştur', 'Gider kırıktır'], c: 0 },
        { p: 'Bir evin giderinde tipik malzeme hangisidir?', o: ['PVC', 'İnce bakır', 'Cam', 'Alüminyum'], c: 0 },
        { p: 'Klozetin hangi parçası suyun durmadan akmasına sık sık yol açar?', o: ['Sifon klapesi (boşaltma valfi)', 'Kapak', 'Oturak', 'Zemin cıvataları'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Ahşap ve birleştirmeler',
      teoria: [
        'Masif ahşabın lifleri vardır: lif boyunca daha dayanıklıdır ve bu yönde kolayca yarılır. Levhalar (kontrplak, MDF, sunta) daha kararlı ve ucuzdur ama MDF nemden etkilenir.',
        'Parçaları birleştirmek için vidalar (ahşap çatlamasın diye kılavuz delikle), çiviler, ahşap tutkalı (kuruyana kadar işkence ister) ve zıvana ya da kavela gibi birleştirmeler vardır. En sağlam birleştirme genellikle tutkalı mekanik bir bağlantıyla birleştirir.',
        'Testere malzeme yer: her kesik (testere izi) 2-3 mm’dir. Kesimleri planlarken bunu hesaba kat ve bir kez kesmeden önce iki kez ölç.',
      ],
      formula: 'parça = (uzunluk + kesik) / (parça + kesik), ondalıksız',
      ejemplo: {
        enunciado: 'Testere her kesimde 3 mm götürüyorsa 244 cm’lik bir tahtadan kaç tane 30 cm’lik parça çıkar?',
        pasos: [{ texto: 'Her parça $30 + 0.3 = 30.3$ cm kullanır; son parçanın kesime ihtiyacı olmadığı için uzunluğa bir kesik eklenir.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → 8 parça çıkar.' }],
      },
      preguntas: [
        { p: 'Masif ahşap hangi yönde en dayanıklıdır?', o: ['Lif boyunca', 'Liflere dik', 'Her yönde aynı', 'Çapraz'], c: 0 },
        { p: 'Vidalamadan önce neden kılavuz delik açılır?', o: ['Ahşap çatlamasın diye', 'Vida parlasın diye', 'Tutkaldan tasarruf için', 'Parçayı ölçmek için'], c: 0 },
        { p: 'Hangi levha nemden en çok etkilenir?', o: ['MDF', 'Denizcilik kontrplağı', 'Sedir ahşabı', 'Çelik sac'], c: 0 },
        { p: 'Ahşap tutkalının iyi bir birleşim için neye ihtiyacı vardır?', o: ['Kuruyana kadar işkenceye', 'Şalümo ısısına', 'Üstüne suya', 'Sürer sürmez zımparaya'], c: 0 },
        { p: 'Testere izi nedir?', o: ['Kesimin götürdüğü malzemenin genişliği', 'Bıçağın uzunluğu', 'Motorun hızı', 'Sap'], c: 0 },
        { p: '«İki kez ölç, bir kez kes» neye yarar?', o: ['Telafisi olmayan hatalardan kaçınmaya', 'Daha hızlı kesmeye', 'Testereyi bilemeye', 'Zımparadan tasarrufa'], c: 0 },
        { p: 'Zıvanalı birleştirme nedir?', o: ['Bir parçanın diğerinin deliğine geçmesi', 'Açılı çakılmış iki parça', 'Metal bir menteşe', 'Bir zımpara türü'], c: 0 },
        { p: 'Tutkal ve vida neden birlikte kullanılır?', o: ['Birlikte daha sağlam bir birleşim verirler', 'Tutkal vidaları gevşetir', 'Mobilya daha hafif olsun diye', 'Kolayca sökülsün diye'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Beton ve karışımlar',
      teoria: [
        'Beton; çimento, kum, çakıl ve sudur. Çimento suyla tepkimeye girer (priz alır) ve her şeyi bağlar; kum boşlukları doldurur, çakıl gövde verir. Harçta çakıl yoktur; blok ya da tuğla örmek ve sıva yapmak için kullanılır.',
        'Karışımlar aynı kova ile hacimce ölçülür: bir şap için tipik oran 1:2:3’tür (çimento : kum : çakıl). Fazla su işlemeyi kolaylaştırır ama betonu çok zayıflatır.',
        'Beton kurumaz: priz alır ve sertleşir. Kür yapılmalı, yani çatlamaması için birkaç gün nemli tutulmalıdır; dayanımının neredeyse tamamına 28 günde ulaşır. Döşeme ve kolonlarda çelik donatı bulunur.',
      ],
      formula: 'çimento : kum : çakıl = 1 : 2 : 3',
      ejemplo: {
        enunciado: '1:2:3 oranında 4 kova çimentoya kaç kova kum ve çakıl gerekir?',
        pasos: [{ texto: 'Kum: $4 · 2 = 8$ kova.' }, { texto: 'Çakıl: $4 · 3 = 12$ kova.' }],
      },
      preguntas: [
        { p: 'Betonun hangi bileşeni suyla tepkimeye girip her şeyi bağlar?', o: ['Çimento', 'Çakıl', 'Kum', 'Çelik'], c: 0 },
        { p: 'Harcı betondan ayıran nedir?', o: ['Harçta çakıl yoktur', 'Harçta çimento yoktur', 'Harçta çelik vardır', 'Fark yoktur'], c: 0 },
        { p: '1:2:3 oranında 3 neyi gösterir?', o: ['Çakılı', 'Çimentoyu', 'Kumu', 'Suyu'], c: 0 },
        { p: 'Karışıma fazla su koyarsan ne olur?', o: ['Çok daha zayıf olur', 'Daha hızlı sertleşir', 'Su geçirmez olur', 'Hiçbir şey değişmez'], c: 0 },
        { p: 'Betona kür yapmak ne demektir?', o: ['Çatlamasın diye birkaç gün nemli tutmak', 'Boyamak', 'Zımparalamak', 'Şalümoyla ısıtmak'], c: 0 },
        { p: 'Dayanımının neredeyse tamamına kaç günde ulaşır?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Bir döşemede neden çelik donatı vardır?', o: ['Çekmeye dayanıp kırılmasın diye', 'Daha hafif olsun diye', 'Daha çabuk kurusun diye', 'Su geçirmesin diye'], c: 0 },
        { p: 'Harç ne için kullanılır?', o: ['Duvar örmek ve sıva yapmak için', 'Donatısız kolon dökmek için', 'Boyamak için', 'Boruları sızdırmaz yapmak için'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Güneş enerjisi',
      teoria: [
        'Fotovoltaik panel güneş ışığını doğru akım elektriğe çevirir; evirici (inverter) onu evde kullanmak için alternatif akıma dönüştürür. Panelin gücü (örneğin 450 W), tam güneşte verdiği güçtür.',
        'Bir günde ne kadar ürettiği, bulunduğun yerdeki tepe güneş saatlerine bağlıdır: $enerji = güç · saat$. 5 saat güneş alan 450 W’lık bir panel $450 · 5 = 2250$ Wh, yani günde 2,25 kWh verir.',
        'Panelleri gölgesiz, ekvatora dönük (kuzey yarımkürede güneye) ve aşağı yukarı bulunduğun enlem kadar eğik kur. Aküler enerjiyi gece için depolar; akü yoksa şebekeye bağlı sistem fazlayı şebekeye verir.',
      ],
      formula: 'enerji (kWh) = güç (W) · saat / 1000',
      ejemplo: {
        enunciado: 'Evin günde 9 kWh harcıyor ve her 450 W’lık panel 5 saat güneş alıyor. Kaç panele ihtiyacın var?',
        pasos: [{ texto: 'Her panel: $450 · 5 / 1000 = 2.25$ kWh/gün.' }, { texto: '$9 / 2.25 = 4$ panel.' }],
      },
      preguntas: [
        { p: 'Fotovoltaik panel ne yapar?', o: ['Güneş ışığını elektriğe çevirir', 'Suyu güneşle ısıtır', 'Enerjiyi gece için depolar', 'Rüzgârı elektriğe çevirir'], c: 0 },
        { p: 'Evirici ne işe yarar?', o: ['Doğru akımı alternatif akıma çevirmeye', 'Enerji depolamaya', 'Panelleri temizlemeye', 'Güneşi ölçmeye'], c: 0 },
        { p: '5 saat güneş alan 400 W’lık bir panel günde kaç kWh verir?', o: ['2', '20', '0,4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, yani 2 kWh.' },
        { p: 'Kuzey yarımkürede paneller nereye bakmalı?', o: ['Güneye', 'Kuzeye', 'Yere', 'Fark etmez'], c: 0 },
        { p: 'Bir panelin verimini en çok ne düşürür?', o: ['Gölge', 'Soğuk', 'Rüzgâr', 'Çisenti'], c: 0 },
        { p: 'Güneş sisteminde aküler ne işe yarar?', o: ['Enerjiyi gece için depolamaya', 'Panelin gücünü artırmaya', 'Eviriciyi soğutmaya', 'Panelleri yönlendirmeye'], c: 0 },
        { p: '“Tepe güneş saatleri” nedir?', o: ['Tam güçte eşdeğer güneş saatleri', 'Gün ışığının bütün saatleri', 'Yalnızca öğle vakti', 'En sıcak saatler'], c: 0 },
        { p: 'Güneş paneli ne tür akım üretir?', o: ['Doğru akım', 'Alternatif akım', 'Üç fazlı akım', 'Hiçbiri'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Evde enerji tasarrufu',
      teoria: [
        'En ucuz enerji, harcamadığın enerjidir. Bir LED ampul, akkor ampulle aynı ışığı gücün yaklaşık sekizde biriyle verir ve kat kat uzun ömürlüdür.',
        'Bir evin büyük tüketicileri genellikle su ısıtma, buzdolabı, ısıtma ve klima, ütü ya da kurutma makinesidir. Kumandayla kapatmak da yetmez: bekleme modundaki birçok cihaz bütün gün elektrik çeker (“hayalet tüketim”).',
        'Pencereleri, kapıları ve çatıları iyi yalıtmak sıcağın ya da soğuğun kaçmasını önler. Karşılaştırmak için hesapla: $tasarruf = (önceki güç − sonraki güç) · saat$.',
      ],
      formula: 'tasarruf (kWh) = (önceki W − sonraki W) · saat / 1000',
      ejemplo: {
        enunciado: '60 W’lık bir ampulü 9 W’lık LED’le değiştiriyor ve günde 5 saat kullanıyorsun. 30 günde ne kadar tasarruf edersin?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh/gün.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh/ay.' }],
      },
      preguntas: [
        { p: 'Aynı ışığı veren akkor ampule göre bir LED yaklaşık ne kadar harcar?', o: ['Yaklaşık sekizde biri kadar', 'İki katı', 'Aynı', 'Tam yarısı'], c: 0 },
        { p: '“Hayalet tüketim” nedir?', o: ['Cihazların bekleme modunda harcadığı enerji', 'Sayaç hatası', 'Panellerin gece enerjisi', 'Bir ampul türü'], c: 0 },
        { p: 'Bir evde genellikle en çok enerjiyi ne harcar?', o: ['Su ısıtma ve ısıtma/klima', 'Telefon şarj aleti', 'LED ampul', 'Duvar saati'], c: 0 },
        { p: 'Pencereleri ve çatıları yalıtmak ne işe yarar?', o: ['Sıcağın ya da soğuğun kaçmaması için', 'Daha çok ışık girmesi için', 'Su basıncını düşürmek için', 'Wi-Fi’yi iyileştirmek için'], c: 0 },
        { p: '100 W’lık bir ampulü 14 W’lık LED’le değiştiriyorsun. Yanarken ne kadar tasarruf edersin?', o: ['86 W', '14 W', '114 W', 'Hiç'], c: 0 },
        { p: 'Kullanmadığın cihazlarla ne yapmak iyi olur?', o: ['Fişten çekmek ya da tamamen kapatmak', 'Bekleme modunda bırakmak', 'Üstlerini örtmek', 'Güneşe koymak'], c: 0 },
        { p: 'Faturada elektrik hangi birimle ücretlendirilir?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: '2 saat açık kalan 1000 W’lık bir cihaz şu kadar harcar…', o: ['2 kWh', '2000 kWh', '0,5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'Evindeki ağ',
      teoria: [
        'Modem evini internete bağlar; yönlendirici (router) bu bağlantıyı kabloyla (Ethernet) ya da Wi-Fi ile cihazlarına dağıtır. Her cihaz ev ağı içinde bir IP adresi alır.',
        '2,4 GHz Wi-Fi daha uzağa ulaşır ve duvarları daha iyi geçer; 5 GHz daha hızlıdır ama menzili daha kısadır. Yönlendiriciyi yüksek ve merkezî bir yere, mikrodalgadan ve kalın duvarlardan uzağa koy.',
        'Ağı koru: yönlendiricinin varsayılan şifresini değiştir, WPA2 ya da WPA3 şifreleme kullan ve yazılımını güncelle. Yerinden oynamayan şeyler için (televizyon, oyun konsolu, masaüstü bilgisayar) kablo hâlâ en kararlı bağlantıdır.',
      ],
      ejemplo: {
        enunciado: 'Arkadaki bir odada Wi-Fi zayıf. Ne yaparsın?',
        pasos: [{ texto: 'Yönlendiriciyi yüksek ve merkezî bir yere taşı, duvarları daha iyi geçen 2,4 GHz bandını dene.' }, { texto: 'Yetmezse yolun ortasına bir tekrarlayıcı ya da mesh sistemi ekle.' }],
      },
      preguntas: [
        { p: 'Evdeki cihazlara bağlantıyı ne dağıtır?', o: ['Yönlendirici', 'Elektrik sayacı', 'Anten kablosu', 'Komşunun modemi'], c: 0 },
        { p: 'Hangi Wi-Fi bandı daha uzağa ulaşır ve duvarları daha iyi geçer?', o: ['2,4 GHz', '5 GHz', '60 GHz', 'Hepsi aynı'], c: 0 },
        { p: 'Hangi bant genellikle daha hızlıdır ama menzili daha kısadır?', o: ['5 GHz', '2,4 GHz', '900 MHz', 'Hiçbiri'], c: 0 },
        { p: 'Yönlendiriciyi koymak için en iyi yer neresidir?', o: ['Yüksek ve merkezî bir yer', 'Metal bir dolabın içi', 'Mikrodalganın yanı', 'Bodrumun zemini'], c: 0 },
        { p: 'Yönlendiriciyi korumanın ilk adımı nedir?', o: ['Varsayılan şifreyi değiştirmek', 'Onu boyamak', 'Geceleri kapatmak', 'Üstüne kılıf geçirmek'], c: 0 },
        { p: 'Bugün hangi Wi-Fi şifrelemesi öneriliyor?', o: ['WPA2 ya da WPA3', 'Hiçbiri', 'WEP', 'Açık ağ'], c: 0 },
        { p: 'IP adresi nedir?', o: ['Ağdaki bir cihazı tanımlayan numara', 'Wi-Fi şifresi', 'İnternet hızı', 'Yönlendiricinin adı'], c: 0 },
        { p: 'Sabit bir televizyon ya da konsol için en kararlı bağlantı hangisidir?', o: ['Ethernet kablosu', 'En uzaktaki Wi-Fi', 'Bluetooth', 'Mobil veri'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Evdeki elektriği anlamak, bir prizi değiştirmeni, kablo seçmeni ya da bir cihazın ne kadar tükettiğini bilmeni güvenle sağlar.',
      errores: [
        'Elektrik açıkken çalışmak: sigorta panosundan kes ve test cihazıyla kontrol et.',
        'Watt’ı (güç) kWh ile (zamanla tüketilen enerji) karıştırmak.',
        'Akımın gerektirdiğinden ince kablo kullanmak: ısınır.',
      ],
      consejo: '$V = I · R$ ve $P = V · I$ formüllerini el altında tut: evdeki elektrik hesaplarının neredeyse hepsi bunlardan çıkar.',
    },
    obra: {
      intro: 'İyi ölçmek, doğru aleti seçmek ve malzemeyi hesaplamak, profesyonel bir işi doğaçlama bir işten ayırır.',
      errores: [
        'İki kez ölçmeden kesmek.',
        'Aynı çizimde inç ile milimetreyi karıştırmak.',
        'Boyayı tam tamına almak: ikinci kat ve rötuşlar için biraz fazla al.',
      ],
      consejo: 'Hırdavatçıya gitmeden önce ölçüler, hesaplar ve alışveriş listesi olan bir iş defteri tut.',
    },
    mantenimiento: {
      intro: 'Su, ahşap ve beton: bir sızıntıyı onarmak, bir mobilya yapmak ya da küçük bir şap dökmek için gerekenler.',
      errores: [
        'Ana vanayı kapatmadan boru tamir etmek.',
        'İşlemesi kolay olsun diye karışıma fazla su koymak: dayanımını kaybeder.',
        'Kesimleri planlarken testere izini unutmak.',
      ],
      consejo: 'Her işten önce listeyi yap: malzeme, aletler, koruma ve suyun ya da elektriğin nereden kesileceği.',
    },
    energia: {
      intro: 'Kendi enerjini üretmek, daha az harcamak ve hızlı, güvenli bir ev ağına sahip olmak: bugün modern bir evden beklediğimiz budur.',
      errores: [
        'Panelleri bulunduğun yerin güneş saatlerini hesaba katmadan hesaplamak.',
        'Kumandayla kapatmanın yettiğini sanmak: bekleme modundaki cihazlar harcamaya devam eder.',
        'Yönlendiriciyi varsayılan şifresiyle bırakmak.',
      ],
      consejo: 'Elektrik faturanı al: ayın kWh’i ve bu formüllerle kaç panel ya da ne kadar tasarruf bekleyebileceğini bileceksin.',
    },
  },
}
