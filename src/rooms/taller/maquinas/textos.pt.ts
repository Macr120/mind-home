import type { TextosTaller } from './textos'

export const TEXTOS: Partial<TextosTaller> = {
  maquinas: {
    palanca: {
      nombre: 'Alavanca',
      resumen: 'Uma barra rígida que gira sobre um ponto de apoio (o fulcro). Troca força por distância: você empurra menos, mas percorre mais.',
      puntos: [
        'O que importa são os braços: a distância do fulcro à sua mão e do fulcro à carga.',
        'Força × braço do esforço = carga × braço da carga. Se o seu braço é o dobro, precisa da metade da força.',
        'Classe 1: fulcro no meio (gangorra). Classe 2: carga no meio (carrinho de mão). Classe 3: esforço no meio (pinça): perde força, mas ganha rapidez.',
        'Nada é de graça: o que você economiza em força, paga em percurso.',
      ],
      ejemplos: 'Gangorra, tesoura, carrinho de mão, quebra-nozes, abridor de garrafas, pinça, seu antebraço.',
    },
    plano: {
      nombre: 'Plano inclinado',
      resumen: 'Uma rampa: subir algo por uma inclinação exige menos força do que levantar reto, em troca de um caminho mais longo.',
      puntos: [
        'Sem atrito, a força é o peso vezes o seno do ângulo: quanto menos inclinado, menos força.',
        'A rampa é mais longa que a altura: a vantagem mecânica é comprimento ÷ altura.',
        'O trabalho (força × distância) é o mesmo com ou sem rampa: você só o espalha por mais metros.',
      ],
      ejemplos: 'Rampas para cadeiras de rodas, estradas em zigue-zague na serra, a rampa de um caminhão de mudança.',
    },
    poleas: {
      nombre: 'Roldanas',
      resumen: 'Rodas com uma corda. Uma roldana fixa só muda a direção da força; as móveis a dividem entre vários trechos de corda.',
      puntos: [
        'Conte os trechos de corda que sustentam a carga: a força se divide entre eles.',
        'Com 4 trechos, você levanta 80 kg fazendo a força de 20 kg.',
        'O preço: para subir a carga 1 m, você puxa tantos metros de corda quantos forem os trechos.',
      ],
      ejemplos: 'Guindastes de obra, elevadores, o mastro de um veleiro, varais e poços.',
    },
    ruedaEje: {
      nombre: 'Roda e eixo',
      resumen: 'Uma roda grande presa a um eixo fino, que giram juntos. Girar a roda com pouca força faz muita força no eixo.',
      puntos: [
        'É uma alavanca que dá voltas: o raio da roda é o braço do esforço e o do eixo, o da carga.',
        'Vantagem mecânica = raio da roda ÷ raio do eixo.',
        'Ao contrário (girar o eixo para mover a roda), ganha-se velocidade: é assim que funcionam as rodas de um carro.',
      ],
      ejemplos: 'Volante do carro, maçaneta, chave de fenda, sarilho de poço, moinho.',
    },
    tornillo: {
      nombre: 'Parafuso',
      resumen: 'Um plano inclinado enrolado num cilindro. Cada volta o faz avançar uma distância pequena: o passo da rosca.',
      puntos: [
        'Numa volta, sua mão percorre uma circunferência inteira (2π × braço) e o parafuso só avança um passo.',
        'Vantagem mecânica = 2π × braço ÷ passo: com braço de 20 cm e passo de 2 mm, multiplica a força mais de 600 vezes.',
        'O atrito real come boa parte, e por isso um parafuso não se solta sozinho.',
      ],
      ejemplos: 'Prensas e tornos de bancada, macacos de carro, tampas de pote, saca-rolhas, parafusos de madeira.',
    },
    cuna: {
      nombre: 'Cunha',
      resumen: 'Dois planos inclinados de costas um para o outro. Transforma uma pancada para baixo em forças para os lados que separam ou cortam.',
      puntos: [
        'Quanto mais afiada (ângulo menor), mais força para os lados com a mesma pancada.',
        'Em troca, precisa entrar mais para abrir o mesmo tanto.',
        'Vantagem mecânica ≈ comprimento ÷ espessura da cunha.',
      ],
      ejemplos: 'Machado, faca, formão, prego, calço de porta, a proa de um barco.',
    },
    engranajes: {
      nombre: 'Engrenagens',
      resumen: 'Rodas dentadas que se empurram dente a dente. Transmitem o giro e mudam sua velocidade, força e sentido.',
      puntos: [
        'Duas engrenagens engatadas giram em sentidos opostos.',
        'Relação = dentes da movida ÷ dentes da motora: de 12 para 36 dentes, gira 3 vezes mais devagar e com 3 vezes mais força (torque).',
        'Em duas etapas as relações se multiplicam: 3 × 3 = 9 vezes mais devagar.',
        'Engrenagens no mesmo eixo giram juntas: assim se encadeiam as etapas.',
      ],
      ejemplos: 'Relógios, batedeiras, câmbios, furadeiras, moinhos de vento.',
    },
    banda: {
      nombre: 'Transmissão por correia',
      resumen: 'Duas polias unidas por uma correia. Leva o giro a um eixo distante, no mesmo sentido.',
      puntos: [
        'A correia se move na mesma velocidade nas duas polias, então a pequena dá mais voltas.',
        'Relação = raio da polia movida ÷ raio da motora.',
        'Se a carga trava, a correia patina em vez de quebrar algo.',
      ],
      ejemplos: 'Máquinas de lavar, motores de carro (correia do alternador), ventiladores industriais, tornos.',
    },
    piston: {
      nombre: 'Biela e pistão',
      resumen: 'A biela une um virabrequim que gira a um pistão que sobe e desce. Transforma giro em vaivém, ou vaivém em giro.',
      puntos: [
        'A cada volta, o pistão percorre o dobro do raio do virabrequim: esse é o curso.',
        'Num motor, a explosão empurra o pistão e a biela faz o virabrequim girar.',
        'Um volante pesado guarda o impulso para passar os pontos mortos (em cima e embaixo).',
      ],
      ejemplos: 'Motores de carro e moto, compressores, máquinas de costura, a locomotiva a vapor.',
    },
    leva: {
      nombre: 'Came',
      resumen: 'Uma peça com formato (aqui, um disco descentrado) que, ao girar, empurra um seguidor para cima e para baixo.',
      puntos: [
        'O formato do came decide o movimento: quando sobe, quanto e por quanto tempo fica em cima.',
        'Com um disco descentrado, o seguidor sobe e desce o dobro da excentricidade.',
        'Num motor, os cames abrem e fecham as válvulas no momento certo.',
      ],
      ejemplos: 'Comando de válvulas de um motor, brinquedos mecânicos (autômatos), caixinhas de música, máquinas de costura.',
    },
    bicicleta: {
      nombre: 'Bicicleta',
      resumen: 'Suas pernas giram os pedais; a coroa grande passa o giro pela corrente ao pinhão pequeno da roda traseira.',
      puntos: [
        'Coroa de 44 e pinhão de 16: cada pedalada dá 44 ÷ 16 = 2,75 voltas da roda.',
        'A 60 pedaladas por minuto e com rodas de 68 cm, você anda a uns 21 km/h.',
        'As marchas põem pinhões maiores para subir (mais força) ou menores para correr (mais velocidade).',
        'O quadro em triângulos é rígido e leve.',
      ],
      ejemplos: 'Teste no construtor: mude os dentes do pinhão e veja como mudam as rpm e a velocidade.',
    },
    moto: {
      nombre: 'Motocicleta',
      resumen: 'Um motor a pistão gira o virabrequim; uma corrente leva esse giro à roda traseira.',
      puntos: [
        'O pistão sobe e desce; a biela transforma esse vaivém em giro do virabrequim.',
        'O motor gira muito rápido (aqui 1500 rpm) e com pouca força: a corrente de 15 para 45 dentes reduz 3 vezes.',
        'Uma moto real também tem câmbio e embreagem entre o motor e a corrente.',
        'A animação está em câmera lenta: na velocidade real não daria para ver o pistão.',
      ],
      ejemplos: 'Motos, scooters, quadriciclos e cortadores de grama usam a mesma ideia.',
    },
  },
  retos: {
    girar: {
      titulo: "Primeiro giro",
      objetivo: "Faça a engrenagem grande girar.",
      pista: "Escolha «Motor» e toque na engrenagem: ele fica montado no mesmo eixo e a faz girar.",
      aprendiste: "Tudo o que está no mesmo eixo gira junto, na mesma velocidade. Por isso o motor não precisa tocar a engrenagem por fora.",
    },
    loco: {
      titulo: "A engrenagem intermediária",
      objetivo: "Faça a engrenagem da direita girar no MESMO sentido do motor, só com engrenagens.",
      pista: "Duas engrenagens que se engrenam giram ao contrário. E se você colocar mais uma no meio? Uma de 24 dentes cabe certinho.",
      aprendiste: "Cada engrenagem inverte o sentido: com uma no meio (a «intermediária»), a última gira como a primeira, e o tamanho dela não muda a velocidade final.",
    },
    lento: {
      titulo: "Mais devagar",
      objetivo: "O motor dá 60 voltas por minuto. Consiga uma peça que gire a 20, sem mexer no motor.",
      pista: "A velocidade se divide pela relação de dentes: de 12 para 36 dentes é 3 vezes mais devagar.",
      aprendiste: "Relação = dentes da movida ÷ dentes da motora. Uma engrenagem grande movida por uma pequena gira mais devagar.",
    },
    fuerza: {
      titulo: "Força ×5",
      objetivo: "Consiga uma peça com pelo menos 5 vezes a força do motor.",
      pista: "O que você perde em velocidade ganha em força: procure uma relação de 5 (10 dentes contra 50).",
      aprendiste: "Velocidade e força se trocam: 5 vezes mais devagar é 5 vezes mais forte. É assim que um motor pequeno levanta muito peso.",
    },
    rapido: {
      titulo: "A toda velocidade",
      objetivo: "Só com a manivela a 30 voltas por minuto, faça algo girar a 240 ou mais.",
      pista: "Agora ao contrário: a engrenagem grande move uma pequena. 48 dividido por 6 é 8 vezes mais rápido.",
      aprendiste: "Uma engrenagem grande que move uma pequena multiplica a velocidade e divide a força: assim funcionam um batedor manual e a coroa de uma bicicleta.",
    },
    banda: {
      titulo: "Transmissão a distância",
      objetivo: "Leve o giro do motor até a polia grande, a 60 cm, e faça-a girar a 30 voltas por minuto.",
      pista: "Toque na polia pequena, «Ligar com: Correia» e depois na grande.",
      aprendiste: "Uma correia leva o giro para longe sem invertê-lo. Os raios definem a relação: de 5 para 15 cm é 3 vezes mais devagar.",
    },
    reloj: {
      titulo: "Como um relógio",
      objetivo: "Com o motor a 60 voltas por minuto, consiga uma peça que gire a 5: doze vezes mais devagar.",
      pista: "Um só par não chega (60 ÷ 6 = 10 no máximo). Monte uma engrenagem pequena no eixo de uma grande e faça um segundo estágio: 3 × 4 = 12.",
      aprendiste: "Os estágios se multiplicam. Os ponteiros de um relógio andam 12 vezes mais devagar um que o outro graças a trens de engrenagens em eixos compartilhados.",
    },
    montana: {
      titulo: "Mountain bike",
      objetivo: "Prepare a bicicleta para subir uma ladeira: a roda deve dar UMA volta (ou menos) por pedalada.",
      pista: "Toque na coroa da roda traseira e aumente os dentes até igualar a da frente, ou diminua os da frente.",
      aprendiste: "Com uma coroa traseira grande você pedala leve, mas avança pouco: por isso as marchas de subida usam as coroas maiores.",
    },
    carreras: {
      titulo: "Bicicleta de corrida",
      objetivo: "Chegue a 35 km/h sem pedalar mais rápido que 60 voltas por minuto.",
      pista: "Mais dentes na coroa da frente ou menos na de trás. O tamanho da roda também conta.",
      aprendiste: "Velocidade = voltas do pedal × relação × tamanho da roda. As bicicletas de estrada usam coroas grandes na frente e pequenas atrás.",
    },
    helice: {
      titulo: "Hélice na mão",
      objetivo: "Com a manivela a 30 voltas por minuto, faça a hélice girar a 600 ou mais.",
      pista: "É preciso ×20, mais do que um par dá. Dois estágios de ×5 (de 40 para 8 dentes) dão ×25; depois leve a hélice para o último eixo.",
      aprendiste: "Multiplicar em estágios transforma um giro lento e forte num rápido e fraco, como as lâminas de um liquidificador ou um gerador de manivela.",
    },
  },
  piezas: {
    motor: ['Motor', 'Dá o giro: você escolhe as voltas por minuto e o sentido.'],
    manivela: ['Manivela ou pedal', 'Um braço que se gira com a mão ou o pé. Também põe o trem em movimento.'],
    engranaje: ['Engrenagem', 'Roda dentada. Engata em outra da mesma camada se as bordas se tocam, e gira ao contrário dela.'],
    catarina: ['Coroa (pinhão)', 'Roda dentada para corrente, como a coroa e o pinhão de uma bicicleta.'],
    polea: ['Polia', 'Roda com canal para uma correia.'],
    rueda: ['Roda', 'Roda com pneu. Pode levar correia ou apoiar-se no chão junto com outra roda.'],
    piston: ['Biela e pistão', 'Transforma o giro do seu eixo num sobe e desce.'],
    leva: ['Came', 'Disco descentrado que empurra um seguidor para cima e para baixo.'],
    helice: ['Hélice', 'Pás que empurram o ar ao girar.'],
    barra: ['Barra', 'Peça fixa para fazer o quadro ou a estrutura. Não gira.'],
  },
  enlaces: {
    cadena: ['Corrente', 'Une duas coroas: giram no mesmo sentido e a relação é a dos seus dentes.'],
    banda: ['Correia', 'Une duas polias ou rodas: giram no mesmo sentido e a relação é a dos seus raios.'],
    suelo: ['Chão', 'Duas rodas apoiadas no mesmo chão avançam juntas, como as de uma bicicleta.'],
  },
}
