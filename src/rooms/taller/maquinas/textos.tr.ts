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
