import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Kaldıraç',
      resumen: 'Bir destek noktası etrafında dönen sert bir çubuk. Kuvveti yolla takas eder: daha az itersin ama daha uzun yol alırsın.',
      puntos: [
        'Önemli olan kollardır: destekten eline ve destekten yüke olan uzaklık.',
        'Kuvvet × kuvvet kolu = yük × yük kolu. Senin kolun iki kat uzunsa yarı kuvvet yeter.',
        '1. tür: destek ortada (tahterevalli). 2. tür: yük ortada (el arabası). 3. tür: kuvvet ortada (cımbız): kuvvet kaybeder ama hız kazanır.',
        'Hiçbir şey bedava değil: kuvvetten kazandığını yolla ödersin.',
      ],
      ejemplos: 'Tahterevalli, makas, el arabası, fındıkkıran, şişe açacağı, cımbız, ön kolun.',
    },
    plano: {
      nombre: 'Eğik düzlem',
      resumen: 'Bir rampa: bir şeyi yokuş yukarı itmek dümdüz kaldırmaktan daha az kuvvet ister, karşılığında yol uzar.',
      puntos: [
        'Sürtünme olmadan gereken kuvvet, ağırlık çarpı açının sinüsüdür: eğim azaldıkça kuvvet azalır.',
        'Rampa yükseklikten uzundur: mekanik avantaj uzunluk ÷ yüksekliktir.',
        'İş (kuvvet × yol) rampalı da rampasız da aynıdır: sadece daha çok metreye yayarsın.',
      ],
      ejemplos: 'Tekerlekli sandalye rampaları, dağlardaki zikzak yollar, taşınma kamyonunun rampası.',
    },
    poleas: {
      nombre: 'Makaralar',
      resumen: 'İpli tekerlekler. Sabit makara yalnızca kuvvetin yönünü değiştirir; hareketli makaralar onu birkaç ip koluna böler.',
      puntos: [
        'Yükü taşıyan ip kollarını say: kuvvet aralarında bölünür.',
        '4 kolla 80 kg’ı 20 kg’lık kuvvetle kaldırırsın.',
        'Bedeli: yükü 1 m kaldırmak için kol sayısı kadar metre ip çekersin.',
      ],
      ejemplos: 'İnşaat vinçleri, asansörler, yelkenli direği, çamaşır ipleri ve kuyular.',
    },
    ruedaEje: {
      nombre: 'Tekerlek ve mil',
      resumen: 'İnce bir mile bağlı, birlikte dönen büyük bir tekerlek. Tekerleği az kuvvetle çevirmek milde büyük kuvvet yaratır.',
      puntos: [
        'Dönen bir kaldıraçtır: tekerleğin yarıçapı kuvvet kolu, milinki yük koludur.',
        'Mekanik avantaj = tekerlek yarıçapı ÷ mil yarıçapı.',
        'Tersi (mili çevirip tekerleği döndürmek) hız kazandırır: araba tekerlekleri böyle çalışır.',
      ],
      ejemplos: 'Direksiyon, kapı topuzu, tornavida, kuyu çıkrığı, değirmen.',
    },
    tornillo: {
      nombre: 'Vida',
      resumen: 'Bir silindire sarılmış eğik düzlem. Her tur onu küçük bir mesafe ilerletir: diş adımı.',
      puntos: [
        'Bir turda elin tam bir çember çizer (2π × kol), vida ise yalnızca bir adım ilerler.',
        'Mekanik avantaj = 2π × kol ÷ adım: 20 cm kol ve 2 mm adımla kuvvet 600 kattan fazla artar.',
        'Gerçek sürtünme bunun önemli kısmını yer; bu yüzden vida kendiliğinden gevşemez.',
      ],
      ejemplos: 'Presler ve mengeneler, araba krikoları, kavanoz kapakları, tirbuşonlar, ağaç vidaları.',
    },
    cuna: {
      nombre: 'Kama',
      resumen: 'Sırt sırta iki eğik düzlem. Aşağı vurulan darbeyi yanlara doğru ayıran ya da kesen kuvvetlere çevirir.',
      puntos: [
        'Ne kadar keskinse (açı küçükse) aynı darbede yanlara o kadar çok kuvvet verir.',
        'Karşılığında aynı miktarı açmak için daha derin girmesi gerekir.',
        'Mekanik avantaj ≈ uzunluk ÷ kamanın kalınlığı.',
      ],
      ejemplos: 'Balta, bıçak, keski, çivi, kapı takozu, gemi pruvası.',
    },
    engranajes: {
      nombre: 'Dişliler',
      resumen: 'Dişleriyle birbirini iten tekerlekler. Dönüşü aktarır; hızını, kuvvetini ve yönünü değiştirir.',
      puntos: [
        'Kavrayan iki dişli zıt yönlerde döner.',
        'Oran = çevrilen dişlinin dişi ÷ çeviren dişlinin dişi: 12’den 36 dişe 3 kat yavaş ve 3 kat kuvvetli (tork) döner.',
        'İki kademede oranlar çarpılır: 3 × 3 = 9 kat yavaş.',
        'Aynı mildeki dişliler birlikte döner: kademeler böyle bağlanır.',
      ],
      ejemplos: 'Saatler, mikserler, vites kutuları, matkaplar, yel değirmenleri.',
    },
    banda: {
      nombre: 'Kayış aktarması',
      resumen: 'Bir kayışla bağlı iki kasnak. Dönüşü uzaktaki bir mile, aynı yönde aktarır.',
      puntos: [
        'Kayış iki kasnakta da aynı hızla ilerler; bu yüzden küçük olan daha çok tur atar.',
        'Oran = çevrilen kasnağın yarıçapı ÷ çeviren kasnağın yarıçapı.',
        'Yük sıkışırsa kayış bir şeyi kırmak yerine kayar.',
      ],
      ejemplos: 'Çamaşır makineleri, araba motorları (alternatör kayışı), sanayi fanları, torna tezgâhları.',
    },
    piston: {
      nombre: 'Biyel ve piston',
      resumen: 'Biyel, dönen krank milini aşağı yukarı giden bir pistona bağlar. Dönüşü ileri geri harekete ya da tersine çevirir.',
      puntos: [
        'Piston her turda krank yarıçapının iki katı yol alır: bu, stroktur.',
        'Motorda patlama pistonu iter, biyel de krank milini döndürür.',
        'Ağır bir volan, ölü noktaları (üst ve alt) geçmek için momentumu saklar.',
      ],
      ejemplos: 'Araba ve motosiklet motorları, kompresörler, dikiş makineleri, buharlı lokomotif.',
    },
    leva: {
      nombre: 'Kam',
      resumen: 'Biçimli bir parça (burada eksantrik bir disk); dönerken bir izleyiciyi yukarı aşağı iter.',
      puntos: [
        'Kamın biçimi hareketi belirler: ne zaman, ne kadar kalktığını ve ne kadar süre yukarıda kaldığını.',
        'Eksantrik diskte izleyici, eksantrikliğin iki katı kadar iner çıkar.',
        'Motorda kamlar supapları tam zamanında açıp kapatır.',
      ],
      ejemplos: 'Motorun eksantrik mili, mekanik oyuncaklar (otomatlar), müzik kutuları, dikiş makineleri.',
    },
    bicicleta: {
      nombre: 'Bisiklet',
      resumen: 'Bacakların pedalları çevirir; büyük aynakol dişlisi dönüşü zincirle arka tekerleğin küçük dişlisine aktarır.',
      puntos: [
        '44 dişli aynakol ve 16 dişli arka dişli: her pedal turu 44 ÷ 16 = 2,75 tekerlek turu verir.',
        'Dakikada 60 pedal turu ve 68 cm tekerleklerle yaklaşık 21 km/sa gidersin.',
        'Vitesler yokuş için daha büyük (daha çok kuvvet), hız için daha küçük dişli takar.',
        'Üçgenlerden oluşan kadro sert ve hafiftir.',
      ],
      ejemplos: 'Kurucuda dene: arka dişlinin dişlerini değiştir ve devirle hızın nasıl değiştiğini izle.',
    },
    moto: {
      nombre: 'Motosiklet',
      resumen: 'Pistonlu bir motor krank milini döndürür; bir zincir bu dönüşü arka tekerleğe taşır.',
      puntos: [
        'Piston iner çıkar; biyel bu ileri geri hareketi krank milinin dönüşüne çevirir.',
        'Motor çok hızlı (burada 1500 dev/dk) ama az kuvvetle döner: 15’ten 45 dişe zincir onu 3 kat yavaşlatır.',
        'Gerçek bir motosikletin motorla zincir arasında vites kutusu ve debriyajı da vardır.',
        'Animasyon ağır çekimdedir: gerçek hızda pistonu göremezdin.',
      ],
      ejemplos: 'Motosikletler, skuterler, ATV’ler ve çim biçme makineleri aynı fikri kullanır.',
    },
  },
  retos: {
    girar: {
      titulo: "İlk dönüş",
      objetivo: "Büyük dişliyi döndür.",
      pista: "«Motor»u seç ve dişliye dokun: aynı mile takılır ve onu döndürür.",
      aprendiste: "Aynı mildeki her şey birlikte, aynı hızda döner. Bu yüzden motorun dişliye dışarıdan dokunması gerekmez.",
    },
    loco: {
      titulo: "Avare dişli",
      objetivo: "Sağdaki dişliyi, sadece dişlilerle, motorla AYNI yönde döndür.",
      pista: "Birbirine geçen iki dişli ters yönde döner. Ya araya bir tane daha koyarsan? 24 dişli bir tane tam oturur.",
      aprendiste: "Her dişli yönü tersine çevirir: arada bir tane (\"avare dişli\") olunca sonuncu ilki gibi döner ve boyutu son hızı değiştirmez.",
    },
    lento: {
      titulo: "Daha yavaş",
      objetivo: "Motor dakikada 60 tur atıyor. Motora dokunmadan 20 devirde dönen bir parça elde et.",
      pista: "Hız diş oranına bölünür: 12 dişten 36 dişe 3 kat yavaştır.",
      aprendiste: "Oran = sürülen dişlinin dişleri ÷ süren dişlinin dişleri. Küçük bir dişlinin çevirdiği büyük dişli daha yavaş döner.",
    },
    fuerza: {
      titulo: "Kuvvet ×5",
      objetivo: "Motorun en az 5 katı kuvvete sahip bir parça elde et.",
      pista: "Hızda kaybettiğini kuvvette kazanırsın: 5'lik bir oran ara (10 dişe karşı 50).",
      aprendiste: "Hız ve kuvvet yer değiştirir: 5 kat yavaş, 5 kat güçlü demektir. Küçük bir motor ağır yükü böyle kaldırır.",
    },
    rapido: {
      titulo: "Tam hız",
      objetivo: "Sadece dakikada 30 tur dönen kolla bir şeyi 240 veya daha hızlı döndür.",
      pista: "Şimdi tersi: büyük dişli küçüğü çevirir. 48 bölü 6, 8 kat hızlıdır.",
      aprendiste: "Küçüğü çeviren büyük dişli hızı çarpar, kuvveti böler: el mikseri ve bisikletin ön dişlisi böyle çalışır.",
    },
    banda: {
      titulo: "Uzaktan aktarma",
      objetivo: "Motorun dönüşünü 60 cm ötedeki büyük kasnağa taşı ve dakikada 30 devirde döndür.",
      pista: "Küçük kasnağa dokun, «Bağla: Kayış», sonra büyüğüne.",
      aprendiste: "Kayış dönüşü yönünü çevirmeden uzağa taşır. Oranı yarıçaplar belirler: 5 cm'den 15 cm'ye 3 kat yavaştır.",
    },
    reloj: {
      titulo: "Saat gibi",
      objetivo: "Motor dakikada 60 turdayken 5 devirde, yani on iki kat yavaş dönen bir parça elde et.",
      pista: "Tek bir çift yetmez (en fazla 60 ÷ 6 = 10). Büyük bir dişlinin miline küçük bir dişli tak ve ikinci kademe yap: 3 × 4 = 12.",
      aprendiste: "Kademeler çarpılır. Bir saatin akrep ve yelkovanı, ortak millerdeki dişli dizileri sayesinde birbirinden 12 kat yavaş döner.",
    },
    montana: {
      titulo: "Dağ bisikleti",
      objetivo: "Bisikleti yokuşa hazırla: tekerlek her pedal turunda BİR tur (ya da daha az) atmalı.",
      pista: "Arka tekerleğin zincir dişlisine dokun ve öndekine eşitlenene kadar diş ekle ya da öndekinden diş azalt.",
      aprendiste: "Arkada büyük dişliyle pedal hafif ama az ilerlersin: bu yüzden yokuş vitesleri en büyük dişlileri kullanır.",
    },
    carreras: {
      titulo: "Yol bisikleti",
      objetivo: "Dakikada 60 turdan hızlı pedal çevirmeden 35 km/s'e ulaş.",
      pista: "Önde daha çok ya da arkada daha az diş. Tekerlek boyutu da önemlidir.",
      aprendiste: "Hız = pedal turu × oran × tekerlek boyutu. Yol bisikletleri önde büyük, arkada küçük dişliler kullanır.",
    },
    helice: {
      titulo: "Elle pervane",
      objetivo: "Kol dakikada 30 turdayken pervaneyi 600 veya daha hızlı döndür.",
      pista: "×20 gerekir, tek bir çiftin verdiğinden fazla. İki ×5 kademe (40'tan 8 dişe) ×25 verir; sonra pervaneyi son mile taşı.",
      aprendiste: "Kademeli çarpma yavaş ve güçlü bir dönüşü hızlı ve zayıf bir dönüşe çevirir; blender bıçakları ya da kollu jeneratör gibi.",
    },
  },
  piezas: {
    motor: ['Motor', 'Dönüşü verir: dakikadaki devri ve yönü sen seçersin.'],
    manivela: ['Kol veya pedal', 'Elle ya da ayakla çevrilen bir kol. O da aktarmayı harekete geçirir.'],
    engranaje: ['Dişli', 'Dişli tekerlek. Kenarları değerse kendi katmanındaki başka bir dişliyle kavrar ve ona zıt döner.'],
    catarina: ['Zincir dişlisi', 'Zincir için dişli tekerlek; bisikletin aynakolu ve arka dişlisi gibi.'],
    polea: ['Kasnak', 'Kayış için oluklu tekerlek.'],
    rueda: ['Tekerlek', 'Lastikli tekerlek. Kayış taşıyabilir ya da başka bir tekerlekle birlikte yere basabilir.'],
    piston: ['Biyel ve piston', 'Milinin dönüşünü aşağı yukarı harekete çevirir.'],
    leva: ['Kam', 'Bir izleyiciyi yukarı aşağı iten eksantrik disk.'],
    helice: ['Pervane', 'Dönerken havayı iten kanatlar.'],
    barra: ['Çubuk', 'Kadro ya da yapı için sabit parça. Dönmez.'],
  },
  enlaces: {
    cadena: ['Zincir', 'İki zincir dişlisini bağlar: aynı yönde dönerler, oran dişlerine göredir.'],
    banda: ['Kayış', 'İki kasnağı ya da tekerleği bağlar: aynı yönde dönerler, oran yarıçaplarına göredir.'],
    suelo: ['Zemin', 'Aynı zemine basan iki tekerlek, bisikletteki gibi birlikte ilerler.'],
  },
}
