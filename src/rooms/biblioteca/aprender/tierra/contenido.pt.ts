import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    planeta: 'O planeta por dentro',
    atmosfera: 'Tempo e clima',
    mapas: 'Oceanos, relevo e mapas',
  },
  lecciones: {
    'tie-capas': {
      titulo: 'As camadas da Terra e as rochas',
      teoria: [
        'A Terra tem camadas, como uma cebola. A crosta é a mais fina (de uns 5 km sob os oceanos a uns 70 km sob as montanhas); abaixo dela fica o manto, de rocha quente que flui bem devagar; e no centro está o núcleo de ferro e níquel: o externo é líquido e o interno é sólido, a mais de 5000 °C.',
        'As rochas são classificadas pela forma como se formam. As ígneas nascem do magma ao esfriar (granito, basalto); as sedimentares, de camadas de sedimentos que se compactam (arenito, calcário), e são as que guardam fósseis; as metamórficas, de outras rochas transformadas por calor e pressão (mármore, ardósia).',
        'O ciclo das rochas une os três tipos: a erosão transforma qualquer rocha em sedimento, o calor a derrete em magma e a pressão a transforma. As rochas são feitas de minerais, sólidos naturais com composição e estrutura cristalina definidas, como o quartzo ou o feldspato.',
      ],
      ejemplo: {
        enunciado: 'Você encontra uma rocha formada por camadas com uma concha fóssil dentro. De que tipo ela é?',
        pasos: [
          { texto: 'As camadas indicam que ela se formou pelo acúmulo de sedimentos.' },
          { texto: 'É sedimentar: o único tipo que costuma conservar fósseis, porque o calor dos outros os destrói.' },
        ],
      },
      preguntas: [
        { p: 'Qual é a camada mais fina da Terra?', o: ['A crosta', 'O manto', 'O núcleo externo', 'O núcleo interno'], c: 0 },
        { p: 'Do que o núcleo é feito principalmente?', o: ['Ferro e níquel', 'Granito', 'Água', 'Areia e argila'], c: 0 },
        { p: 'Como é o núcleo externo?', o: ['Líquido', 'Sólido', 'Gasoso', 'Oco'], c: 0 },
        { p: 'As rochas que se formam quando o magma esfria são…', o: ['Ígneas', 'Sedimentares', 'Metamórficas', 'Fósseis'], c: 0 },
        { p: 'Que tipo de rocha costuma conter fósseis?', o: ['Sedimentar', 'Ígnea', 'Metamórfica', 'Vulcânica'], c: 0 },
        { p: 'O mármore é uma rocha…', o: ['Metamórfica', 'Ígnea', 'Sedimentar', 'Lunar'], c: 0, x: 'Ele se forma quando o calcário é transformado por calor e pressão.' },
        { p: 'O que é um mineral?', o: ['Um sólido natural com composição e estrutura cristalina definidas', 'Qualquer pedra bonita', 'Um fóssil', 'Um tipo de solo'], c: 0 },
        { p: 'O que a erosão faz no ciclo das rochas?', o: ['Transforma as rochas em sedimentos', 'Derrete as rochas', 'Cria minerais novos no núcleo', 'Interrompe o ciclo'], c: 0 },
      ],
    },
    'tie-sismos': {
      titulo: 'Placas, terremotos e vulcões',
      teoria: [
        'A crosta é dividida em grandes placas tectônicas que se movem alguns centímetros por ano, mais ou menos o quanto suas unhas crescem, arrastadas pelo calor do manto. Alfred Wegener propôs em 1912 que os continentes se deslocam; há cerca de 250 milhões de anos, eles estavam unidos na Pangeia.',
        'Onde as placas se afastam nasce crosta nova (dorsais oceânicas); onde colidem, uma afunda sob a outra (subducção) ou se erguem cordilheiras como o Himalaia; onde deslizam lado a lado se formam falhas como a de San Andreas. Quase todos os terremotos e vulcões ficam nessas bordas, como o Círculo de Fogo do Pacífico.',
        'Um terremoto libera energia em ondas: as P, mais rápidas, chegam primeiro, e as S depois. Quanto maior o atraso das S em relação às P, mais longe está o terremoto (cerca de 8 km por segundo de diferença). Na escala de magnitude, cada grau libera cerca de 32 vezes mais energia. Durante um terremoto: abaixe-se, proteja-se e segure-se, longe das janelas.',
      ],
      formula: 'distância ≈ 8 km · (segundos entre P e S)',
      ejemplo: {
        enunciado: 'As ondas S chegam 12 s depois das P. A que distância está o terremoto?',
        pasos: [{ texto: 'Cada segundo de diferença equivale a cerca de 8 km: $12 · 8 = 96$ km.' }, { texto: 'O terremoto está a cerca de 96 km.' }],
      },
      preguntas: [
        { p: 'O que move as placas tectônicas?', o: ['O calor do manto', 'O vento', 'As marés', 'A Lua'], c: 0 },
        { p: 'Quem propôs a deriva continental?', o: ['Alfred Wegener', 'Charles Darwin', 'Isaac Newton', 'Galileu Galilei'], c: 0 },
        { p: 'Como se chamava o supercontinente de cerca de 250 milhões de anos atrás?', o: ['Pangeia', 'Atlântida', 'Gondwana do Sul', 'Eurásia'], c: 0 },
        { p: 'O que acontece em uma zona de subducção?', o: ['Uma placa afunda sob outra', 'As placas se afastam', 'Forma-se um deserto', 'Não há terremotos'], c: 0 },
        { p: 'Como o Himalaia se formou?', o: ['Pela colisão de duas placas', 'Pela erosão de um rio', 'Por um meteorito', 'Por um vulcão'], c: 0 },
        { p: 'Quais ondas sísmicas chegam primeiro?', o: ['As P', 'As S', 'As superficiais', 'Todas ao mesmo tempo'], c: 0 },
        { p: 'Onde se concentram os terremotos e vulcões?', o: ['Nas bordas das placas', 'No centro dos continentes', 'Nos polos', 'Ao acaso'], c: 0 },
        { p: 'O que fazer durante um terremoto dentro de casa?', o: ['Abaixar-se, proteger-se e segurar-se, longe das janelas', 'Usar o elevador', 'Correr para as janelas', 'Descer a escada correndo'], c: 0 },
      ],
    },
    'tie-fosiles': {
      titulo: 'Fósseis e tempo profundo',
      teoria: [
        'A Terra tem cerca de 4,54 bilhões de anos. Para lidar com tanto tempo, ele é dividido em éons, eras e períodos. A vida surgiu há mais de 3,5 bilhões de anos, mas os animais grandes e variados só apareceram há cerca de 540 milhões (a «explosão cambriana»).',
        'Um fóssil é um resto ou vestígio de um ser vivo preservado na rocha, quase sempre sedimentar. Pela lei da superposição, em camadas não perturbadas as de baixo são as mais antigas. Os dinossauros dominaram até 66 milhões de anos atrás, quando um asteroide provocou uma extinção em massa.',
        'Para datar, usam-se elementos radioativos, que se desintegram a um ritmo fixo: a meia-vida é o tempo em que metade se desintegra. O carbono-14, com meia-vida de 5730 anos, serve para restos de até uns 50 mil anos; para rochas antigas usam-se outros, como o urânio.',
      ],
      formula: 'idade = meias-vidas · 5730 anos (carbono-14)',
      ejemplo: {
        enunciado: 'Um pedaço de madeira ainda tem 25 % do seu carbono-14. Qual é a idade dele?',
        pasos: [{ texto: '$100 → 50 → 25$: passaram 2 meias-vidas.' }, { texto: '$2 · 5730 = 11.460$ anos.' }],
      },
      preguntas: [
        { p: 'Qual é a idade aproximada da Terra?', o: ['Cerca de 4,54 bilhões de anos', 'Cerca de 6000 anos', 'Cerca de 10 milhões de anos', 'Cerca de 100 bilhões de anos'], c: 0 },
        { p: 'O que é um fóssil?', o: ['Um resto ou vestígio de um ser vivo preservado na rocha', 'Um mineral brilhante', 'Um tipo de vulcão', 'Uma rocha ígnea'], c: 0 },
        { p: 'Segundo a lei da superposição, em camadas não perturbadas…', o: ['As de baixo são mais antigas', 'As de cima são mais antigas', 'Todas têm a mesma idade', 'Não dá para saber nada'], c: 0 },
        { p: 'Quando os dinossauros não avianos foram extintos?', o: ['Há cerca de 66 milhões de anos', 'Há 10 mil anos', 'Há 1 bilhão de anos', 'Há 2000 anos'], c: 0 },
        { p: 'O que é a meia-vida de um elemento radioativo?', o: ['O tempo em que metade dele se desintegra', 'O tempo para ele se desintegrar por completo', 'A idade do elemento', 'O peso dele'], c: 0 },
        { p: 'Para que restos o carbono-14 serve?', o: ['Restos de até uns 50 mil anos', 'Rochas de milhões de anos', 'Meteoritos', 'Qualquer rocha vulcânica'], c: 0 },
        { p: 'O que foi a explosão cambriana?', o: ['O surgimento rápido de animais variados há cerca de 540 milhões de anos', 'Uma erupção gigante', 'O impacto de um asteroide', 'A origem da Lua'], c: 0 },
        { p: 'Depois de 3 meias-vidas, que fração resta?', o: ['Um oitavo', 'Um terço', 'A metade', 'Um sexto'], c: 0, x: '$1/2 · 1/2 · 1/2 = 1/8$.' },
      ],
    },
    'tie-aire': {
      titulo: 'A atmosfera',
      teoria: [
        'A atmosfera é a camada de gases que envolve a Terra: 78 % de nitrogênio, 21 % de oxigênio e um pouco de argônio, dióxido de carbono e vapor d’água. Ela nos dá ar para respirar, retém o calor e nos protege da radiação do Sol.',
        'Ela se divide em camadas. Na troposfera, a mais baixa (uns 12 km), acontece o tempo meteorológico, e a temperatura cai cerca de 6,5 °C a cada km de altitude: por isso faz frio nas montanhas. Acima fica a estratosfera, com a camada de ozônio que filtra os raios ultravioleta; depois vêm a mesosfera e a termosfera.',
        'O ar tem peso: a pressão atmosférica ao nível do mar é de cerca de 1013 hectopascais e diminui com a altitude. O vento é o ar se movendo das zonas de alta pressão para as de baixa pressão, impulsionado pelas diferenças de temperatura.',
      ],
      formula: 'T(altitude) ≈ T(solo) − 6,5 °C · km',
      ejemplo: {
        enunciado: 'Ao nível do mar faz 20 °C. Qual será a temperatura em um pico a 3 km?',
        pasos: [{ texto: 'Cai $6,5 · 3 = 19,5$ °C.' }, { texto: '$20 − 19,5 = 0,5$ °C.' }],
      },
      preguntas: [
        { p: 'Qual é o gás mais abundante no ar?', o: ['Nitrogênio', 'Oxigênio', 'Dióxido de carbono', 'Hidrogênio'], c: 0 },
        { p: 'Que porcentagem do ar é oxigênio?', o: ['Cerca de 21 %', 'Cerca de 78 %', 'Cerca de 50 %', 'Menos de 1 %'], c: 0 },
        { p: 'Em que camada acontece o tempo meteorológico?', o: ['Troposfera', 'Estratosfera', 'Mesosfera', 'Termosfera'], c: 0 },
        { p: 'Onde fica a camada de ozônio?', o: ['Na estratosfera', 'Na troposfera', 'No núcleo', 'Nos oceanos'], c: 0 },
        { p: 'O que a camada de ozônio filtra?', o: ['Raios ultravioleta', 'A chuva', 'O vento', 'O som'], c: 0 },
        { p: 'Quanto a temperatura cai por km na troposfera?', o: ['Cerca de 6,5 °C', 'Cerca de 50 °C', 'Nada', 'Sobe 10 °C'], c: 0 },
        { p: 'Para onde o vento se move?', o: ['Da alta para a baixa pressão', 'Da baixa para a alta pressão', 'Sempre para o norte', 'Só para cima'], c: 0 },
        { p: 'O que acontece com a pressão do ar ao subir uma montanha?', o: ['Diminui', 'Aumenta', 'Não muda', 'Dobra'], c: 0 },
      ],
    },
    'tie-tiempo': {
      titulo: 'O tempo: nuvens e chuva',
      teoria: [
        'O tempo meteorológico é o estado da atmosfera em um momento e lugar: temperatura, umidade, vento, nuvens e precipitação. Já o clima é a média desse tempo ao longo de pelo menos 30 anos.',
        'O ciclo da água move tudo: o Sol evapora a água dos mares e rios; ao subir, o vapor esfria e se condensa em gotículas que formam as nuvens; quando as gotas crescem, caem como chuva, neve ou granizo (precipitação), e a água volta aos rios, solos e mares.',
        'As nuvens recebem nomes pela forma: os cúmulos parecem algodão e indicam tempo bom; os estratos são camadas cinzentas que cobrem o céu; os cirros, finos e altos, são de gelo; e os cumulonimbos, enormes torres que trazem tempestades. Uma frente é o encontro de duas massas de ar diferentes e costuma trazer mudanças no tempo.',
      ],
      ejemplo: {
        enunciado: 'À tarde, você vê crescer uma nuvem enorme em forma de torre, escura por baixo. O que você espera?',
        pasos: [{ texto: 'É um cumulonimbo, a nuvem das tempestades.' }, { texto: 'Logo pode vir chuva forte, raios e até granizo: é melhor procurar abrigo.' }],
      },
      preguntas: [
        { p: 'Qual é a diferença entre tempo e clima?', o: ['O clima é a média do tempo ao longo de muitos anos', 'São a mesma coisa', 'O tempo dura 30 anos', 'O clima só mede a chuva'], c: 0 },
        { p: 'Como as nuvens se formam?', o: ['O vapor d’água esfria e se condensa', 'O vento arrasta poeira', 'A fumaça sobe ao céu', 'O oceano pula'], c: 0 },
        { p: 'O que impulsiona o ciclo da água?', o: ['O Sol', 'A Lua', 'Os vulcões', 'O núcleo da Terra'], c: 0 },
        { p: 'Que nuvem traz tempestades?', o: ['O cumulonimbo', 'O cirro', 'O cúmulo de tempo bom', 'Nenhuma'], c: 0 },
        { p: 'As nuvens finas e altas, feitas de gelo, são…', o: ['Cirros', 'Estratos', 'Cumulonimbos', 'Neblinas'], c: 0 },
        { p: 'O que é uma frente?', o: ['O encontro de duas massas de ar diferentes', 'Uma montanha', 'Um tipo de nuvem', 'A parte da frente de uma tempestade de areia'], c: 0 },
        { p: 'O que é a precipitação?', o: ['A água que cai: chuva, neve ou granizo', 'O vapor que sobe', 'A neblina', 'O vento forte'], c: 0 },
        { p: 'Quantos anos, no mínimo, são usados para definir o clima?', o: ['Cerca de 30', 'Um', 'Cinco', 'Mil'], c: 0 },
      ],
    },
    'tie-clima': {
      titulo: 'Clima e mudanças climáticas',
      teoria: [
        'O clima depende sobretudo da latitude: perto do equador, o Sol chega mais direto e faz calor o ano todo; em direção aos polos, chega inclinado e faz frio. Também influenciam a altitude, a proximidade do mar e as correntes oceânicas. Assim surgem os climas tropicais, desérticos, temperados e polares.',
        'O efeito estufa é natural e necessário: gases como o dióxido de carbono e o metano retêm parte do calor que a Terra emite. Sem ele, a temperatura média seria de cerca de −18 °C, em vez de uns 15 °C.',
        'Ao queimar carvão, petróleo e gás, e ao derrubar florestas, aumentamos muito o dióxido de carbono no ar, e o planeta já esquentou mais de 1 °C desde a era pré-industrial. Consequências: derretimento das geleiras, elevação do nível do mar e eventos extremos mais frequentes. O combate passa por reduzir as emissões, com energia limpa e eficiência.',
      ],
      ejemplo: {
        enunciado: 'Duas cidades estão na mesma latitude, uma no litoral e outra no interior. Qual terá invernos mais amenos?',
        pasos: [{ texto: 'O mar esquenta e esfria devagar e suaviza as temperaturas do litoral.' }, { texto: 'A cidade litorânea terá invernos mais amenos e verões mais frescos.' }],
      },
      preguntas: [
        { p: 'Que fator mais influencia o clima de um lugar?', o: ['A latitude', 'O número de habitantes', 'A hora do dia', 'O idioma'], c: 0 },
        { p: 'Por que faz mais frio nos polos?', o: ['O Sol chega muito inclinado', 'Eles estão mais longe do Sol', 'Não há ar', 'Há mais vulcões'], c: 0 },
        { p: 'O efeito estufa é ruim em si?', o: ['Não: sem ele a Terra seria muito mais fria', 'Sim, sempre', 'Ele não existe', 'Só existe nas estufas'], c: 0 },
        { p: 'Que gás aumenta principalmente ao queimar combustíveis fósseis?', o: ['Dióxido de carbono', 'Oxigênio', 'Nitrogênio', 'Hélio'], c: 0 },
        { p: 'Quanto o planeta esquentou desde a era pré-industrial?', o: ['Mais de 1 °C', 'Nada', 'Cerca de 20 °C', 'Ele esfriou'], c: 0 },
        { p: 'Qual é uma consequência do aquecimento global?', o: ['Elevação do nível do mar', 'Mais gelo nos polos', 'Dias mais longos', 'Menos chuva igualmente no mundo todo'], c: 0 },
        { p: 'Como o mar influencia o clima do litoral?', o: ['Suaviza as temperaturas', 'Deixa-as mais extremas', 'Não influencia', 'Só traz neblina'], c: 0 },
        { p: 'O que ajuda a frear as mudanças climáticas?', o: ['Reduzir emissões e usar energia limpa', 'Derrubar mais florestas', 'Queimar mais carvão', 'Não há nada a fazer'], c: 0 },
      ],
    },
    'tie-oceanos': {
      titulo: 'Os oceanos',
      teoria: [
        'Os oceanos cobrem cerca de 71 % da superfície terrestre e guardam 97 % da água do planeta, que é salgada. O maior e mais profundo é o Pacífico: na Fossa das Marianas passa de 10.900 m de profundidade.',
        'As correntes oceânicas são rios dentro do mar que distribuem o calor pelo planeta. A Corrente do Golfo leva água quente do Caribe para a Europa e suaviza seu clima. As correntes profundas, movidas por diferenças de temperatura e salinidade, formam uma «esteira transportadora» global.',
        'As marés são subidas e descidas do nível do mar causadas principalmente pela atração da Lua e, em menor grau, do Sol: costuma haver duas marés altas e duas marés baixas por dia. Os oceanos absorvem muito dióxido de carbono e calor, por isso são fundamentais para o clima.',
      ],
      ejemplo: {
        enunciado: 'Por que Londres tem invernos mais amenos que cidades do Canadá na mesma latitude?',
        pasos: [{ texto: 'A Corrente do Golfo leva água quente do Caribe até a costa da Europa.' }, { texto: 'Esse calor do mar aquece o ar e suaviza os invernos europeus.' }],
      },
      preguntas: [
        { p: 'Que parte da superfície terrestre os oceanos cobrem?', o: ['Cerca de 71 %', 'Cerca de 30 %', 'Exatamente a metade', '95 %'], c: 0 },
        { p: 'Qual é o maior oceano?', o: ['O Pacífico', 'O Atlântico', 'O Índico', 'O Ártico'], c: 0 },
        { p: 'Onde fica o ponto mais profundo do oceano?', o: ['Na Fossa das Marianas', 'No mar Mediterrâneo', 'No polo sul', 'No mar Morto'], c: 0 },
        { p: 'O que as correntes oceânicas fazem?', o: ['Distribuem o calor pelo planeta', 'Causam os terremotos', 'Formam as nuvens', 'Interrompem as marés'], c: 0 },
        { p: 'O que causa principalmente as marés?', o: ['A atração da Lua', 'O vento', 'Os terremotos', 'Os navios'], c: 0 },
        { p: 'Quantas marés altas costuma haver por dia?', o: ['Duas', 'Uma por semana', 'Nenhuma', 'Dez'], c: 0 },
        { p: 'Que corrente suaviza o clima da Europa Ocidental?', o: ['A Corrente do Golfo', 'A Corrente de Humboldt', 'A Corrente da Califórnia', 'Nenhuma'], c: 0 },
        { p: 'Que porcentagem da água do planeta é salgada?', o: ['Cerca de 97 %', 'Cerca de 50 %', 'Cerca de 10 %', '100 %'], c: 0 },
      ],
    },
    'tie-mapas': {
      titulo: 'Mapas, coordenadas e fusos',
      teoria: [
        'Um mapa representa a Terra em escala. Numa escala 1:100.000, 1 cm no mapa equivale a 100.000 cm reais, ou seja, 1 km. Quanto maior o número depois dos dois-pontos, mais terreno cabe e menos detalhe se vê.',
        'Qualquer lugar é localizado com duas coordenadas. A latitude mede os graus ao norte ou ao sul do equador (de 0° a 90°); a longitude, os graus a leste ou a oeste do meridiano de Greenwich (de 0° a 180°). Mapas planos sempre distorcem algo: na projeção de Mercator, a Groenlândia parece tão grande quanto a África, embora seja cerca de 14 vezes menor.',
        'A Terra gira 360° em 24 horas, ou seja, 15° por hora. Por isso o mundo é dividido em fusos horários: a leste é mais tarde e a oeste, mais cedo. Hoje os mapas digitais e o GPS calculam nossa posição com satélites.',
      ],
      formula: 'real = mapa · E (escala 1:E) · horas = graus / 15',
      ejemplo: {
        enunciado: 'Num mapa em escala 1:50.000, duas cidadezinhas estão a 6 cm. A quantos km elas estão?',
        pasos: [{ texto: '$6 · 50.000 = 300.000$ cm reais.' }, { texto: '$300.000$ cm $= 3$ km.' }],
      },
      preguntas: [
        { p: 'Numa escala 1:100.000, quanto vale 1 cm no mapa?', o: ['1 km', '100 m', '10 km', '1 m'], c: 0 },
        { p: 'O que a latitude mede?', o: ['Os graus ao norte ou ao sul do equador', 'Os graus a leste ou oeste de Greenwich', 'A altura acima do mar', 'A distância até o Sol'], c: 0 },
        { p: 'A partir de que meridiano se mede a longitude?', o: ['Greenwich', 'O equador', 'O trópico de Câncer', 'O polo norte'], c: 0 },
        { p: 'Quantos graus a Terra gira por hora?', o: ['15°', '1°', '30°', '360°'], c: 0 },
        { p: 'Se você viaja para o leste, a hora local é…', o: ['Mais tarde', 'Mais cedo', 'A mesma', 'Sempre meia-noite'], c: 0 },
        { p: 'O que a projeção de Mercator distorce?', o: ['Aumenta as regiões próximas aos polos', 'Encolhe o equador pela metade', 'Muda os nomes', 'Não distorce nada'], c: 0 },
        { p: 'Que mapa mostra mais detalhes de uma cidade?', o: ['Um em escala 1:10.000', 'Um em escala 1:1.000.000', 'Um em escala 1:50.000.000', 'Todos igualmente'], c: 0, x: 'Quanto menor o número depois dos dois-pontos, maior o terreno é desenhado.' },
        { p: 'Qual é a latitude do equador?', o: ['0°', '90°', '180°', '45°'], c: 0 },
      ],
    },
    'tie-relieve': {
      titulo: 'O relevo e a erosão',
      teoria: [
        'O relevo são as formas da superfície: montanhas, planícies, planaltos, vales. As forças internas, como a colisão de placas e os vulcões, o elevam; as externas, como a água, o vento e o gelo, o desgastam. A geomorfologia estuda essa disputa.',
        'A erosão arranca materiais; o transporte os leva e a sedimentação os deposita. Os rios escavam vales em forma de V e formam deltas na foz; as geleiras esculpem vales em forma de U; o vento molda dunas nos desertos, e as ondas, falésias e praias.',
        'São processos lentos, mas imparáveis: o rio Colorado levou milhões de anos para escavar o Grand Canyon. As pessoas também mudam o relevo: o desmatamento acelera a erosão do solo, que leva séculos para se formar, e as barragens retêm os sedimentos que alimentavam as praias.',
      ],
      ejemplo: {
        enunciado: 'Um vale de montanha tem o fundo largo e plano e as encostas muito íngremes, em forma de U. O que o escavou?',
        pasos: [{ texto: 'Os rios deixam vales em forma de V, estreitos no fundo.' }, { texto: 'A forma de U é a marca de uma geleira que ocupou o vale inteiro.' }],
      },
      preguntas: [
        { p: 'Que forças elevam o relevo?', o: ['Internas, como a colisão de placas', 'Só a chuva', 'O vento', 'A Lua'], c: 0 },
        { p: 'Que forma têm os vales escavados por rios?', o: ['De V', 'De U', 'Circular', 'Quadrada'], c: 0 },
        { p: 'Que forma têm os vales glaciais?', o: ['De U', 'De V', 'De zigue-zague', 'De estrela'], c: 0 },
        { p: 'O que é a sedimentação?', o: ['O depósito dos materiais transportados', 'O arranque de rochas', 'Uma erupção', 'A formação de nuvens'], c: 0 },
        { p: 'O que um rio forma na foz ao deixar sedimentos?', o: ['Um delta', 'Uma geleira', 'Um vulcão', 'Uma duna'], c: 0 },
        { p: 'O que molda as dunas?', o: ['O vento', 'As geleiras', 'Os terremotos', 'As marés'], c: 0 },
        { p: 'O que escavou o Grand Canyon?', o: ['O rio Colorado, ao longo de milhões de anos', 'Um terremoto em um dia', 'Um meteorito', 'As pessoas'], c: 0 },
        { p: 'Que efeito o desmatamento tem no solo?', o: ['Acelera sua erosão', 'Protege o solo', 'Não tem efeito', 'Torna-o vulcânico'], c: 0 },
      ],
    },
  },
  guias: {
    planeta: {
      intro: 'Do que a Terra é feita, por que os continentes se movem e como lemos sua longa história nas rochas e nos fósseis.',
      errores: [
        'Achar que o manto é lava líquida: é rocha sólida que flui bem devagar.',
        'Acreditar que os continentes estão parados: eles se movem alguns centímetros por ano.',
        'Confundir a meia-vida com a vida total: é o tempo em que METADE se desintegra.',
      ],
      consejo: 'Para a distância de um terremoto, lembre: segundos entre P e S vezes 8 km.',
    },
    atmosfera: {
      intro: 'O ar ao nosso redor, como se formam as nuvens e a chuva, e o que define o clima de cada lugar e por que ele está mudando.',
      errores: [
        'Confundir tempo (o de hoje) com clima (a média de décadas).',
        'Acreditar que o efeito estufa é ruim em si: o problema é intensificá-lo.',
        'Achar que no alto de uma montanha faz mais calor por estar mais perto do Sol: faz frio.',
      ],
      consejo: 'Olhe o céu hoje e dê nome às nuvens que você vê: cúmulos, estratos, cirros ou cumulonimbos.',
    },
    mapas: {
      intro: 'Os oceanos e suas correntes, como ler um mapa e sua escala, e como a água, o vento e o gelo esculpem a paisagem.',
      errores: [
        'Confundir latitude (norte-sul) com longitude (leste-oeste).',
        'Acreditar que uma escala com número maior mostra mais detalhes: é o contrário.',
        'Tomar como real o tamanho da Groenlândia num mapa de Mercator.',
      ],
      consejo: 'Procure as coordenadas da sua casa num mapa digital e confira em que hemisférios você está.',
    },
  },
}
