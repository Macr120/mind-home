import type { TextosLab } from './textos'

export const TEXTOS: Partial<TextosLab> = {
  "exps": {
    "pendulo": {
      "nombre": "Pêndulo",
      "resumen": "Um peso pendurado num fio que vai e volta. Seu ritmo depende do comprimento do fio e da gravidade, quase nada do peso ou de onde você o solta.",
      "puntos": [
        "Ao soltá-lo, a gravidade o puxa para baixo e troca altura por velocidade: embaixo ele vai mais rápido.",
        "O período (ida e volta) é 2π·√(comprimento ÷ gravidade): um fio quatro vezes mais longo leva o dobro do tempo.",
        "Com ângulos pequenos o período quase não muda: por isso os pêndulos serviram para medir o tempo."
      ],
      "prueba": [
        "Leve-o à Lua: quanto mais devagar ele oscila?",
        "Ache o comprimento que dá um período de 2 segundos na Terra."
      ],
      "vida": "Relógios de pêndulo, balanços, o metrônomo, um guindaste com sua carga."
    },
    "tiro": {
      "nombre": "Lançamento oblíquo",
      "resumen": "Uma bola lançada com um ângulo desenha uma parábola: avança com velocidade constante enquanto a gravidade a freia na subida e a acelera na descida.",
      "puntos": [
        "A velocidade se divide em duas: a horizontal não muda e a gravidade age sobre a vertical.",
        "Ela sobe até a velocidade vertical chegar a zero e depois cai tão rápido quanto subiu.",
        "Sem ar, o maior alcance é a 45°; ângulos que somam 90° (30° e 60°) chegam ao mesmo lugar."
      ],
      "prueba": [
        "Compare 30° com 60°: mesmo alcance, altura diferente.",
        "Lance-a em Júpiter e na Lua com a mesma força."
      ],
      "vida": "Uma cobrança de falta, o jato de uma mangueira, um salto em distância, os fogos de artifício."
    },
    "resorte": {
      "nombre": "Mola e massa",
      "resumen": "Um peso pendurado numa mola sobe e desce. A lei de Hooke diz que a mola empurra mais quanto mais você a estica.",
      "puntos": [
        "Força = k × deformação: k mede quão dura é a mola.",
        "Com o peso ela fica esticada mg ÷ k; se você puxar mais e soltar, ela oscila em torno desse ponto.",
        "O período é 2π·√(massa ÷ k): não depende de quanto você puxa nem da gravidade."
      ],
      "prueba": [
        "Quadruplique a massa: o período dobra?",
        "Ache uma mola que leve exatamente 1 segundo."
      ],
      "vida": "A suspensão de um carro, um colchão, uma balança de mola, a cama elástica."
    },
    "atomo": {
      "nombre": "O átomo",
      "resumen": "Um núcleo de prótons e nêutrons com elétrons ao redor, organizados em camadas. Do hidrogênio ao cálcio, o número de prótons diz qual é o elemento.",
      "puntos": [
        "O número atômico (Z) é o número de prótons; um átomo neutro tem o mesmo número de elétrons.",
        "Os elétrons preenchem camadas: 2 na primeira e 8 nas seguintes (nestes primeiros elementos).",
        "Os da última camada decidem como ele reage: com a camada cheia (gases nobres) quase não reage."
      ],
      "prueba": [
        "Vá do neônio ao sódio: o que acontece com a última camada?",
        "Encontre os elementos com um só elétron na última camada."
      ],
      "vida": "O carbono da vida, o oxigênio que você respira, o sódio e o cloro do sal, o cálcio dos seus ossos."
    },
    "moleculas": {
      "nombre": "Moléculas em 3D",
      "resumen": "Átomos unidos por ligações formam moléculas com uma forma exata. Essa forma explica muitas das suas propriedades.",
      "puntos": [
        "Cada ligação é um par de elétrons compartilhado; uma ligação dupla compartilha dois pares.",
        "Os pares de elétrons se repelem e se afastam o máximo possível: daí vêm os ângulos.",
        "A água é angular porque o oxigênio tem dois pares livres que empurram os hidrogênios."
      ],
      "prueba": [
        "Compare a água com o CO₂: os dois têm três átomos, por que um é reto?",
        "Gire o metano e encontre sua forma de pirâmide de quatro faces."
      ],
      "vida": "Água, o gás dos refrigerantes (CO₂), o gás natural (metano), limpadores com amônia, o etileno que amadurece as frutas."
    },
    "gases": {
      "nombre": "Gás numa caixa",
      "resumen": "Um gás são partículas se chocando sem parar. A pressão é a força desses choques contra as paredes.",
      "puntos": [
        "Mais calor = partículas mais rápidas = choques mais fortes e mais pressão.",
        "Menos espaço = mais choques por segundo contra cada parede: a pressão sobe.",
        "A lei dos gases ideais resume: P·V = n·R·T."
      ],
      "prueba": [
        "Dobre a temperatura: a pressão também dobra?",
        "Reduza o volume pela metade e veja o que acontece com a pressão."
      ],
      "vida": "Um pneu cheio, uma panela de pressão, um balão ao sol, um spray que esfria quando é usado."
    },
    "celula": {
      "nombre": "A célula",
      "resumen": "A unidade da vida, por dentro. Toque em cada parte para ver o que faz; alterne entre célula animal e vegetal para comparar.",
      "puntos": [
        "O núcleo guarda o DNA: as instruções para fabricar tudo o que a célula precisa.",
        "Ribossomos, retículo e complexo de Golgi formam uma fábrica: fazem proteínas, dobram, embalam e enviam.",
        "As mitocôndrias tiram energia do alimento; as plantas também têm cloroplastos para captar a luz do sol."
      ],
      "prueba": [
        "Encontre as três coisas que só a célula vegetal tem.",
        "Siga o caminho de uma proteína: do núcleo até a membrana."
      ],
      "vida": "Seu corpo tem uns 30 trilhões de células; uma folha de espinafre, milhões de cloroplastos."
    },
    "adn": {
      "nombre": "DNA",
      "resumen": "A dupla hélice que guarda a informação genética: duas fitas enroladas unidas por pares de bases.",
      "puntos": [
        "Há quatro bases: A, T, G e C. A sempre se une a T e G a C.",
        "A–T se une com 2 ligações de hidrogênio e G–C com 3: mais G e C deixam o DNA mais resistente ao calor.",
        "Cada fita é o molde da outra: é assim que o DNA se copia quando uma célula se divide."
      ],
      "prueba": [
        "Suba G e C para 100 % e conte as ligações de hidrogênio.",
        "Leia a fita e escreva você a complementar antes de olhar."
      ],
      "vida": "Testes de paternidade, vacinas de RNA, a perícia forense, o pão e a cerveja (leveduras)."
    },
    "poblacion": {
      "nombre": "Predador e presa",
      "resumen": "Coelhos e raposas num prado. As populações sobem e descem em ciclos: quando há muitos coelhos as raposas prosperam, e depois falta comida.",
      "puntos": [
        "Os coelhos se reproduzem sozinhos; as raposas só crescem se caçarem coelhos.",
        "Muitos coelhos → mais raposas → menos coelhos → as raposas passam fome e diminuem → os coelhos se recuperam.",
        "O ciclo das raposas vem um pouco atrasado em relação ao dos coelhos (modelo de Lotka-Volterra)."
      ],
      "prueba": [
        "Comece exatamente no equilíbrio: há ciclos?",
        "Aumente a natalidade: quem ganha mais, coelhos ou raposas?"
      ],
      "vida": "Linces e lebres no Canadá, pragas e seus predadores no campo, os peixes de um lago."
    },
    "superficies": {
      "nombre": "Funções em 3D",
      "resumen": "Uma função de duas variáveis, z = f(x, y), é uma paisagem: cada ponto do chão ganha uma altura.",
      "puntos": [
        "O paraboloide é uma tigela com um mínimo; a sela sobe num sentido e desce no outro.",
        "Mudar «a» estica a paisagem para cima; mudar «b» a aperta ou afrouxa para os lados.",
        "As cores marcam a altura: é assim que se leem mapas de relevo e de temperatura."
      ],
      "prueba": [
        "Encontre a função que tem um ponto que é mínimo num sentido e máximo no outro.",
        "Aumente «b» na onda e conte os picos."
      ],
      "vida": "Mapas topográficos, antenas parabólicas, o teto de alguns estádios (paraboloide hiperbólico), a curva de Gauss."
    },
    "solidos": {
      "nombre": "Sólidos e volume",
      "resumen": "Cubo, cilindro, cone, esfera e pirâmide: quanto cabe dentro (volume) e quanta pele eles têm (área).",
      "puntos": [
        "O volume de um prisma ou cilindro é a base vezes a altura.",
        "Um cone ou uma pirâmide cabem exatamente três vezes no cilindro ou prisma de mesma base e altura.",
        "Ao dobrar as medidas, a área cresce ×4 e o volume ×8."
      ],
      "prueba": [
        "Com o mesmo raio e altura, compare o cilindro com o cone.",
        "Dobre o lado do cubo e veja quanto cresce o volume."
      ],
      "vida": "Uma lata de refrigerante, uma casquinha de sorvete, uma bola, as pirâmides, quantos litros cabem numa caixa-d'água."
    },
    "trigonometria": {
      "nombre": "Círculo trigonométrico",
      "resumen": "Um ponto girando num círculo de raio 1: sua altura é o seno e sua largura é o cosseno. Ao girar, desenha uma onda.",
      "puntos": [
        "O ângulo é medido a partir da direita, no sentido anti-horário; 360° = 2π radianos.",
        "Seno = altura do ponto, cosseno = distância para o lado; sempre sen² + cos² = 1.",
        "Se você desenrolar a altura enquanto ele gira, sai a onda senoidal: a forma do som e da luz."
      ],
      "prueba": [
        "Encontre os ângulos em que o seno vale 0,5.",
        "Em quais quadrantes o cosseno é negativo?"
      ],
      "vida": "As ondas sonoras, a corrente alternada, as marés, a posição de uma cabine da roda-gigante."
    },
    "sistemaSolar": {
      "nombre": "Sistema solar",
      "resumen": "Os oito planetas girando ao redor do Sol com seus tempos reais. Escolha um para ver a que distância está, quanto dura seu ano e quanto você pesaria lá.",
      "puntos": [
        "A gravidade do Sol os mantém em órbita: sem ela, sairiam em linha reta.",
        "Quanto mais longe, mais devagar: Mercúrio dá a volta em 88 dias e Netuno leva 165 anos.",
        "Terceira lei de Kepler: o ano ao quadrado dividido pela distância ao cubo dá o mesmo para todos (em anos e UA, quase 1)."
      ],
      "prueba": [
        "Aumente os dias por segundo e conte quantas voltas Mercúrio dá enquanto a Terra dá uma.",
        "Compare a gravidade de Júpiter com a da Terra: quanto você pesaria lá?"
      ],
      "vida": "O calendário (um ano = uma volta ao Sol), os planetas que você vê ao anoitecer, as missões da NASA a Marte."
    },
    "estaciones": {
      "nombre": "As estações",
      "resumen": "A Terra dá a volta ao Sol com o eixo inclinado. Essa inclinação, e não a distância ao Sol, é o que causa o verão e o inverno.",
      "puntos": [
        "O eixo sempre aponta para o mesmo lugar do céu: no meio do ano o norte fica voltado para o Sol e, no fim do ano, o sul.",
        "Com o Sol mais alto, os raios chegam mais diretos e o dia dura mais: é verão.",
        "Por isso, quando é verão no norte, é inverno no sul, e no equador quase não muda."
      ],
      "prueba": [
        "Coloque a inclinação em 0°: ainda existem estações?",
        "Procure sua latitude e compare as horas de luz de 21 de junho (dia 172) e de 21 de dezembro (dia 355)."
      ],
      "vida": "Os dias longos de verão, o sol da meia-noite na Noruega, o Natal com calor no Brasil."
    },
    "fasesLuna": {
      "nombre": "Fases da Lua",
      "resumen": "A Lua sempre tem uma metade iluminada pelo Sol; dependendo de onde está na órbita, da Terra vemos mais ou menos dessa metade.",
      "puntos": [
        "A Lua não tem luz própria: reflete a do Sol.",
        "Na lua nova ela está entre a Terra e o Sol (vemos seu lado escuro); na lua cheia, do outro lado.",
        "Um ciclo completo dura uns 29,5 dias: daí vem a ideia de «mês»."
      ],
      "prueba": [
        "Encontre o dia em que a metade direita aparece iluminada (quarto crescente).",
        "Descubra quantos dias há entre uma lua cheia e a seguinte."
      ],
      "vida": "As marés, os calendários lunares (Ramadã, Ano-Novo chinês), a Páscoa, os eclipses."
    },
    "placas": {
      "nombre": "Placas tectônicas",
      "resumen": "A crosta da Terra é dividida em placas que flutuam sobre o manto e se movem alguns centímetros por ano. Onde se encontram nascem montanhas, vulcões e terremotos.",
      "puntos": [
        "Divergentes: as placas se afastam e o magma sobe para formar chão novo.",
        "Convergentes: elas se chocam; a mais densa afunda sob a outra e surgem montanhas e vulcões.",
        "Transformantes: deslizam lado a lado; a tensão se acumula e se solta de uma vez num terremoto."
      ],
      "prueba": [
        "Quantos milhões de anos leva para abrir um oceano de 3.000 km a 5 cm por ano?",
        "Compare a velocidade das placas com a das suas unhas."
      ],
      "vida": "Os terremotos no México e no Japão, o Himalaia, os vulcões do Círculo de Fogo, a Islândia partida em duas."
    },
    "refraccion": {
      "nombre": "Luz que se curva",
      "resumen": "Um raio de luz passa do ar para um material transparente e muda de direção. Escolha água, vidro ou diamante e o ângulo de entrada.",
      "puntos": [
        "A luz fica mais lenta na água ou no vidro; ao frear de lado, o raio se curva em direção à linha perpendicular (a normal).",
        "Lei de Snell: n₁·sen(entrada) = n₂·sen(dentro). Quanto maior o n, mais ele se curva.",
        "Ao sair acontece o contrário; passando do ângulo limite, a luz não sai mais e reflete inteira: reflexão total."
      ],
      "prueba": [
        "Entre com 0°: o raio se curva?",
        "Compare o ângulo limite da água e do diamante: por que o diamante brilha tanto?"
      ],
      "vida": "A colher que parece quebrada no copo, os óculos, a fibra óptica da internet, o arco-íris."
    },
    "circuito": {
      "nombre": "Circuito elétrico",
      "resumen": "Uma pilha e duas lâmpadas iguais, ligadas uma depois da outra (em série) ou cada uma no seu caminho (em paralelo). Veja a corrente e quanto elas brilham.",
      "puntos": [
        "A pilha empurra os elétrons; a resistência de cada lâmpada os freia. Lei de Ohm: corrente = tensão ÷ resistência.",
        "Em série a corrente passa pelas duas lâmpadas: as resistências se somam e elas brilham menos.",
        "Em paralelo cada lâmpada recebe toda a tensão: brilham mais, mas a pilha entrega o dobro de corrente e acaba antes."
      ],
      "prueba": [
        "Mude de série para paralelo: quantas vezes mais potência tem cada lâmpada?",
        "Dobre a tensão: o que acontece com a corrente e a potência?"
      ],
      "vida": "As casas são ligadas em paralelo (apagar uma lâmpada não apaga as outras); os piscas-piscas antigos de Natal eram em série."
    },
    "ph": {
      "nombre": "Ácidos e bases (pH)",
      "resumen": "O pH diz quão ácido ou básico é um líquido, de 0 a 14. O indicador universal muda de cor e cada número vale dez vezes o seguinte.",
      "puntos": [
        "Os ácidos soltam íons H₃O⁺ na água; as bases, íons OH⁻ que os retiram.",
        "O 7 é neutro (água pura). Abaixo é ácido; acima, básico.",
        "A escala é logarítmica: pH 3 tem dez vezes mais H₃O⁺ que pH 4 e cem vezes mais que pH 5."
      ],
      "prueba": [
        "Quantas vezes o limão (pH 2) é mais ácido que o café (pH 5)?",
        "Descubra de que cor o indicador fica com sabão."
      ],
      "vida": "O suco gástrico, o suco de limão, o bicarbonato para azia, a água sanitária, o pH da piscina."
    },
    "estados": {
      "nombre": "Estados da água",
      "resumen": "Esquente ou esfrie a água e veja o que fazem as moléculas: no gelo vibram no lugar, no líquido deslizam e no vapor saem voando.",
      "puntos": [
        "Mais temperatura é mais movimento: as moléculas se agitam mais e se afastam.",
        "Ao nível do mar o gelo derrete a 0 °C e a água ferve a 100 °C.",
        "Enquanto muda de estado a temperatura não sobe: o calor é usado para soltar as moléculas."
      ],
      "prueba": [
        "Encontre a temperatura exata em que o gelo vira líquido.",
        "Compare a rapidez das moléculas a −50 °C e a 150 °C."
      ],
      "vida": "O gelo do refrigerante, a panela de pressão, o vapor do chuveiro; em lugares altos a água ferve abaixo de 100 °C porque há menos pressão."
    },
    "mendel": {
      "nombre": "Herança (Mendel)",
      "resumen": "Cruze duas plantas de ervilha e veja de que cor sairão as flores dos filhos com o quadro de Punnett.",
      "puntos": [
        "Cada planta tem duas cópias do gene da cor e passa uma ao acaso para cada filho.",
        "A cópia roxa (A) é dominante: basta uma para a flor ser roxa. Só «aa» dá flores brancas.",
        "Por isso duas plantas roxas Aa podem ter filhos brancos: um em cada quatro, em média."
      ],
      "prueba": [
        "Cruze Aa × Aa: que proporção de flores roxas e brancas sai?",
        "Encontre um cruzamento em que nenhum filho possa ser branco."
      ],
      "vida": "A cor dos olhos, os tipos sanguíneos, as doenças hereditárias, a criação de plantas e animais."
    },
    "seleccion": {
      "nombre": "Seleção natural",
      "resumen": "Mariposas claras e escuras vivem em troncos de uma cor. Os pássaros caçam mais as que aparecem; geração após geração, muda a cor que domina.",
      "puntos": [
        "As mariposas que se confundem com o tronco sobrevivem mais e têm mais filhotes da sua cor.",
        "Ninguém decide a mudança: basta uma pequena vantagem repetida por muitas gerações.",
        "Se o ambiente muda (a fuligem escurece os troncos ou o ar fica limpo), muda também a cor que vence."
      ],
      "prueba": [
        "Com troncos de fuligem, quantas gerações as escuras levam para passar de 90 %?",
        "Baixe a caça para 5 %: muda o final ou só a velocidade?"
      ],
      "vida": "A mariposa-sarapintada na Inglaterra durante a Revolução Industrial, as bactérias resistentes a antibióticos, os insetos resistentes a pesticidas."
    },
    "probabilidad": {
      "nombre": "Probabilidade com dados",
      "resumen": "Jogue dados centenas de vezes e compare quantas vezes sai cada soma com o que diz a teoria.",
      "puntos": [
        "Com um dado cada face sai uma vez em cada seis; com dois, o 7 é a soma mais comum porque se forma de mais maneiras.",
        "Com poucos lançamentos os resultados oscilam; com muitos ficam cada vez mais parecidos com a teoria (lei dos grandes números).",
        "Com mais dados as barras ganham forma de sino."
      ],
      "prueba": [
        "Com dois dados, de quantas maneiras dá para tirar 7? E 12?",
        "Passe de 20 para 2.000 lançamentos: o que acontece com a diferença entre as barras e as marcas?"
      ],
      "vida": "Os jogos de tabuleiro, as pesquisas eleitorais, os seguros, a previsão do tempo."
    },
    "fractal": {
      "nombre": "Fractais",
      "resumen": "Uma árvore feita repetindo uma só regra: cada galho se divide em dois galhos menores. Cada pedaço parece a árvore inteira.",
      "puntos": [
        "Um fractal se repete em escalas cada vez menores.",
        "Cada nível dobra os galhos: com 9 níveis já são 511.",
        "Se cada galho novo mede metade ou mais, o comprimento total cresce sem parar ao somar níveis, embora a árvore quase não ganhe altura."
      ],
      "prueba": [
        "Mude o ângulo e o comprimento até parecer uma árvore de verdade.",
        "Com 50 % de comprimento, quanto cada nível novo soma ao comprimento total?"
      ],
      "vida": "As árvores, os pulmões, os rios vistos do alto, o brócolis romanesco, os raios, os litorais."
    },
    "eclipses": {
      "nombre": "Eclipses",
      "resumen": "O Sol, a Terra e a Lua em fila. No eclipse solar a Lua cobre o Sol; no lunar a Terra faz sombra na Lua.",
      "puntos": [
        "A órbita da Lua é inclinada uns 5°: quase sempre ela passa por cima ou por baixo da sombra.",
        "Só há eclipse quando a lua nova (solar) ou a cheia (lunar) cai perto de um nodo, onde a órbita cruza o plano da Terra.",
        "A sombra da Lua é pequena e só toca uma faixa da Terra; a da Terra cobre a Lua inteira e é vista de meio planeta."
      ],
      "prueba": [
        "Afaste a Lua do nodo até o eclipse solar deixar de ser total.",
        "Por que um eclipse lunar dura muito mais que um solar?"
      ],
      "vida": "O eclipse de 1919 em Sobral, que confirmou a relatividade de Einstein, a Lua vermelha de um eclipse lunar. Nunca olhe para o Sol sem filtro especial."
    },
    "cicloAgua": {
      "nombre": "Ciclo da água",
      "resumen": "O Sol evapora a água do mar, o vapor sobe, esfria e forma nuvens; chove na montanha e o rio a devolve ao mar.",
      "puntos": [
        "O ar quente guarda mais vapor: cerca de 7 % a mais por grau.",
        "Ao subir o ar esfria; quando chega ao ponto de orvalho o vapor se condensa em gotinhas: nasce a nuvem.",
        "Com mais umidade o ponto de orvalho se aproxima da temperatura e as nuvens nascem mais baixo."
      ],
      "prueba": [
        "Coloque a umidade em 100 %: a que altura nascem as nuvens?",
        "Com a mesma umidade, compare a água no ar a 10 °C e a 35 °C."
      ],
      "vida": "O orvalho na grama, o copo gelado que sua, a neblina da manhã, as chuvas de verão no fim da tarde."
    }
  },
  "opciones": {
    "tierra": "Terra",
    "luna": "Lua",
    "marte": "Marte",
    "jupiter": "Júpiter",
    "animal": "Animal",
    "vegetal": "Vegetal",
    "paraboloide": "Paraboloide",
    "silla": "Sela",
    "onda": "Onda",
    "campana": "Sino",
    "cubo": "Cubo",
    "cilindro": "Cilindro",
    "cono": "Cone",
    "esfera": "Esfera",
    "piramide": "Pirâmide",
    "lineal": "Linear",
    "angular": "Angular",
    "tetraedrica": "Tetraédrica",
    "piramidal": "Pirâmide trigonal",
    "plana": "Plana",
    "mercurio": "Mercúrio",
    "venus": "Vênus",
    "saturno": "Saturno",
    "urano": "Urano",
    "neptuno": "Netuno",
    "primavera": "Primavera",
    "verano": "Verão",
    "otono": "Outono",
    "invierno": "Inverno",
    "nueva": "Lua nova",
    "creciente": "Crescente",
    "cuartoCreciente": "Quarto crescente",
    "gibosaCreciente": "Gibosa crescente",
    "llena": "Lua cheia",
    "gibosaMenguante": "Gibosa minguante",
    "cuartoMenguante": "Quarto minguante",
    "menguante": "Minguante",
    "divergente": "Divergente",
    "convergente": "Convergente",
    "transformante": "Transformante",
    "formaDivergente": "Dorsal oceânica e novo fundo do mar",
    "formaConvergente": "Montanhas, vulcões e fossas",
    "formaTransformante": "Falhas e terremotos",
    "ejDivergente": "Dorsal Mesoatlântica",
    "ejConvergente": "Os Andes · o Himalaia",
    "ejTransformante": "Falha de San Andreas",
    "agua": "Água",
    "vidrio": "Vidro",
    "diamante": "Diamante",
    "serie": "Em série",
    "paralelo": "Em paralelo",
    "acido": "Ácido",
    "neutro": "Neutro",
    "basico": "Básico",
    "phBateria": "Ácido de bateria",
    "phLimon": "Suco de limão",
    "phVinagre": "Vinagre",
    "phCafe": "Café",
    "phLeche": "Leite",
    "phAgua": "Água pura",
    "phBicarbonato": "Bicarbonato na água",
    "phJabon": "Água com sabão",
    "phAmoniaco": "Amoníaco de limpeza",
    "phCloro": "Água sanitária",
    "solido": "Sólido (gelo)",
    "liquido": "Líquido",
    "gas": "Gás (vapor)",
    "troncoClaro": "Claros",
    "troncoHollin": "Com fuligem",
    "solar": "Solar",
    "lunar": "Lunar",
    "total": "Eclipse total",
    "parcial": "Eclipse parcial",
    "ninguno": "Não há eclipse",
    "franja": "Uma faixa estreita da Terra",
    "mitadNoche": "Toda a metade da Terra onde é noite",
    "AA": "AA",
    "Aa": "Aa",
    "aa": "aa"
  },
  "elementos": [
    "Hidrogênio",
    "Hélio",
    "Lítio",
    "Berílio",
    "Boro",
    "Carbono",
    "Nitrogênio",
    "Oxigênio",
    "Flúor",
    "Neônio",
    "Sódio",
    "Magnésio",
    "Alumínio",
    "Silício",
    "Fósforo",
    "Enxofre",
    "Cloro",
    "Argônio",
    "Potássio",
    "Cálcio"
  ],
  "moleculas": {
    "agua": "Água",
    "co2": "Dióxido de carbono",
    "metano": "Metano",
    "amoniaco": "Amônia",
    "oxigeno": "Oxigênio",
    "etileno": "Etileno"
  },
  "organelos": {
    "membrana": [
      "Membrana celular",
      "A pele da célula: decide o que entra e o que sai."
    ],
    "pared": [
      "Parede celular",
      "Uma caixa rígida de celulose por fora da membrana: dá forma e sustentação à planta."
    ],
    "citoplasma": [
      "Citoplasma",
      "O líquido gelatinoso onde flutuam as organelas e acontecem muitas reações."
    ],
    "nucleo": [
      "Núcleo",
      "Guarda o DNA e comanda a célula: dele saem as ordens para fabricar proteínas."
    ],
    "mitocondria": [
      "Mitocôndria",
      "A usina de energia: queima açúcar com oxigênio e produz ATP, a «pilha» da célula."
    ],
    "ribosomas": [
      "Ribossomos",
      "Leem as instruções do DNA (copiadas em RNA) e montam as proteínas."
    ],
    "reticulo": [
      "Retículo endoplasmático",
      "Uma rede de corredores onde as proteínas são dobradas e as gorduras são fabricadas."
    ],
    "golgi": [
      "Complexo de Golgi",
      "O correio: embala as proteínas em vesículas e as envia ao destino."
    ],
    "lisosoma": [
      "Lisossomo",
      "A reciclagem: bolsas com enzimas que digerem o que é velho ou vem de fora."
    ],
    "vacuola": [
      "Vacúolo",
      "Um grande depósito de água: mantém a planta firme. Se esvazia, a planta murcha."
    ],
    "cloroplasto": [
      "Cloroplasto",
      "Capta a luz do sol com clorofila e fabrica açúcar a partir de água e CO₂: a fotossíntese."
    ]
  }
}
