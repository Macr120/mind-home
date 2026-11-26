import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Evde elektrik',
    obra: 'Ölç, kes ve boya',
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
  },
}
