import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Eletricidade em casa',
    obra: 'Medir, cortar e pintar',
    mantenimiento: 'Água, madeira e concreto',
    energia: 'Energia e redes em casa',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Circuitos e segurança elétrica',
      teoria: [
        'Um circuito é um caminho fechado por onde circula a corrente: uma fonte (a rede ou uma pilha), condutores (fios), uma carga (uma lâmpada, um motor) e um interruptor que abre ou fecha a passagem.',
        'Em série, os aparelhos ficam um atrás do outro e, se um falha, todos se apagam. Em paralelo, cada um tem seu próprio caminho: é assim que estão as tomadas de uma casa.',
        'Antes de mexer numa instalação, desligue a energia no quadro e confirme com um testador que não há tensão. O fusível ou disjuntor desliga sozinho se passa corrente demais; o DR (diferencial residual) desliga se a corrente escapa para a terra, por exemplo através de uma pessoa.',
      ],
      ejemplo: {
        enunciado: 'Queima uma lâmpada de um pisca-pisca de Natal antigo e o fio inteiro se apaga. Por quê?',
        pasos: [{ texto: 'As lâmpadas estão em série: compartilham um único caminho.' }, { texto: 'Quando uma se rompe, o circuito fica aberto para todas.' }],
      },
      preguntas: [
        { p: 'O que se faz primeiro antes de trocar uma tomada?', o: ['Desligar a energia no quadro e confirmar que não há tensão', 'Pôr luvas de lã', 'Apagar só a luz do cômodo', 'Molhar a chave de fenda'], c: 0 },
        { p: 'Como estão ligadas as tomadas de uma casa?', o: ['Em paralelo', 'Em série', 'Sem fios', 'Uma dentro da outra'], c: 0, x: 'Por isso você pode desligar uma sem que as outras se apaguem.' },
        { p: 'Que dispositivo protege as pessoas de um choque?', o: ['O DR (diferencial residual)', 'A lâmpada', 'A tomada', 'A extensão'], c: 0, x: 'Detecta a corrente que escapa para a terra e desliga em milissegundos.' },
        { p: 'Para que serve o fio terra?', o: ['Para desviar para a terra a corrente de uma falha', 'Para o aparelho consumir menos', 'Para aumentar a tensão', 'Para decorar a instalação'], c: 0 },
        { p: 'Qual material é bom condutor?', o: ['O cobre', 'O plástico', 'A madeira seca', 'O vidro'], c: 0 },
        { p: 'Num circuito em série, se uma lâmpada queima…', o: ['Todas se apagam', 'As outras brilham mais', 'Nada acontece', 'Outra se acende'], c: 0 },
        { p: 'O que o interruptor faz num circuito?', o: ['Abre ou fecha o caminho da corrente', 'Aumenta a tensão', 'Armazena energia', 'Esfria os fios'], c: 0 },
        { p: 'Com o que você confirma que não há tensão antes de trabalhar?', o: ['Com um testador de tensão', 'Com a mão', 'Com um martelo', 'Com um nível'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Tensão, corrente e a lei de Ohm',
      teoria: [
        'A tensão (V, em volts) é o empurrão que move os elétrons; a corrente (I, em ampères) é quantos passam por segundo; a resistência (R, em ohms, Ω) é quanto o material se opõe à passagem.',
        'A lei de Ohm as une: $V = I · R$. Com duas delas você sabe a terceira: $I = V / R$ e $R = V / I$.',
        'Um truque é o triângulo: V em cima, I e R embaixo. Cubra o que procura e sobra a operação.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Um resistor de 10 Ω é ligado a uma pilha de 9 V. Quanta corrente passa?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: 'Em que unidade se mede a resistência?', o: ['Ohms (Ω)', 'Volts (V)', 'Ampères (A)', 'Watts (W)'], c: 0 },
        { p: 'Com a mesma tensão, se a resistência dobra, a corrente…', o: ['Cai pela metade', 'Dobra', 'Não muda', 'Quadruplica'], c: 0 },
        { p: 'Com que instrumento se medem tensão, corrente e resistência?', o: ['O multímetro', 'O paquímetro', 'O nível', 'O esquadro'], c: 0 },
        { p: 'O que mede o ampère?', o: ['A corrente', 'A tensão', 'A potência', 'A energia'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Potência e consumo',
      teoria: [
        'A potência (P, em watts) é quanta energia um aparelho usa a cada segundo: $P = V · I$. Uma lâmpada LED usa uns 9 W; um ferro de passar, mais de 1000 W.',
        'O que a companhia cobra é a energia, em quilowatts-hora: $kWh = W · horas / 1000$. Um aparelho de 1000 W ligado uma hora gasta 1 kWh.',
        'Saber os ampères que um aparelho puxa ($I = P / V$) diz se um fio ou uma extensão aguenta.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Um forno de 1500 W é usado por 2 h. Quanta energia gasta?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Dividido por 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: 'O que gasta mais energia?', o: ['Um ferro de 1200 W por uma hora', 'Uma lâmpada LED de 9 W por uma hora', 'Um carregador de 5 W por uma hora', 'Um roteador de 10 W por uma hora'], c: 0 },
        { p: 'O que mede o quilowatt-hora (kWh)?', o: ['Energia consumida', 'Potência instantânea', 'Tensão', 'Resistência'], c: 0 },
        { p: 'Trocar uma lâmpada de 60 W por uma LED de 9 W economiza cerca de…', o: ['85 % de energia', '10 % de energia', 'Nada', 'O dobro'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Se um aparelho puxa mais ampères do que o fio aguenta…', o: ['O fio esquenta e pode haver incêndio', 'O aparelho funciona melhor', 'A conta baixa', 'Não acontece nada'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Medir bem: unidades e polegadas',
      teoria: [
        'Na oficina convivem o sistema métrico (milímetros, centímetros) e o imperial (polegadas, pés). Uma polegada são 25.4 mm exatos e um pé são 12 polegadas.',
        'Brocas, canos e chaves costumam vir em frações de polegada: 1/4", 3/8", 1/2". Para passar a milímetros, multiplique por 25.4.',
        'Meça duas vezes e corte uma: marque com lápis fino, meça a partir da mesma ponta e lembre que a serra come a espessura da lâmina.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: 'Quantos milímetros tem uma broca de 3/8"?',
        pasos: [{ texto: '$3/8 = 0.375$ polegadas.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: 'Quantas polegadas tem um pé?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: 'Que instrumento mede com precisão de décimos de milímetro?', o: ['O paquímetro', 'A trena', 'O nível de bolha', 'O esquadro'], c: 0 },
        { p: 'Qual broca é a maior?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: 'Por que se diz «meça duas vezes, corte uma»?', o: ['Porque um corte errado não tem volta', 'Porque a trena estica', 'Porque é mais rápido', 'Porque a norma elétrica exige'], c: 0 },
        { p: 'Para que serve o nível de bolha?', o: ['Para verificar se algo está na horizontal ou na vertical', 'Para medir comprimentos', 'Para medir ângulos de 45°', 'Para medir tensão'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Ferramentas e seu uso seguro',
      teoria: [
        'Cada ferramenta tem seu trabalho: a chave de fenda do tipo e tamanho do parafuso (fenda, Phillips, Torx), a chave do tamanho exato da porca, o martelo de unha para pregar e tirar pregos.',
        'Para furar: broca para madeira (com ponta de centragem), para metal (de aço rápido, HSS) ou para concreto (de ponta de vídia, com impacto). Prenda a peça com um grampo, nunca com a mão.',
        'Proteção: óculos de segurança sempre que algo possa saltar, protetor auricular com máquinas barulhentas, máscara com pó, e nada de luvas perto de peças que giram.',
      ],
      ejemplo: {
        enunciado: 'Você vai pendurar uma prateleira numa parede de concreto. Do que precisa?',
        pasos: [{ texto: 'Furadeira de impacto e broca para concreto.' }, { texto: 'Buchas do diâmetro da broca e parafusos compatíveis; e óculos de segurança.' }],
      },
      preguntas: [
        { p: 'Que broca você usa numa parede de concreto?', o: ['De ponta de vídia, com impacto', 'De madeira', 'De aço rápido (HSS) sem impacto', 'Qualquer uma, tanto faz'], c: 0 },
        { p: 'Por que NÃO se usam luvas perto de uma furadeira de bancada?', o: ['Porque a peça que gira pode prendê-las', 'Porque sujam a broca', 'Porque se perde precisão na medida', 'Porque é proibido usar luvas numa oficina'], c: 0 },
        { p: 'Que proteção é obrigatória ao usar uma esmerilhadeira?', o: ['Óculos de segurança', 'Um boné', 'Sapatos de pano', 'Nenhuma'], c: 0 },
        { p: 'Para que serve uma bucha?', o: ['Para o parafuso firmar na parede', 'Para cortar madeira', 'Para medir ângulos', 'Para descascar fios'], c: 0 },
        { p: 'Como se prende uma peça pequena para furá-la?', o: ['Com um grampo ou uma morsa', 'Com a mão', 'Com o pé', 'Sem prender'], c: 0 },
        { p: 'Que chave de fenda vai num parafuso de cabeça em cruz?', o: ['Phillips (em cruz)', 'Chata', 'Torx', 'Allen'], c: 0 },
        { p: 'Que broca se usa para metal?', o: ['De aço rápido (HSS)', 'De ponta de vídia', 'Uma broca chata para madeira', 'Nenhuma: metal não se fura'], c: 0 },
        { p: 'Por que usar a chave do tamanho exato da porca?', o: ['Para não espanar os cantos da porca', 'Para apertar mais rápido', 'Porque é mais barata', 'Para não sujá-la'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Calcular material: tinta e superfícies',
      teoria: [
        'Para saber quanta tinta comprar: calcule a área das paredes ($largura · altura$), desconte portas e janelas grandes, multiplique pelas demãos que vai dar e divida pelo rendimento indicado na lata (m² por litro).',
        'Prepare antes de pintar: limpe, corrija rachaduras, lixe e aplique selador em paredes novas. Uma boa preparação economiza tinta.',
        'Compre sempre um pouco a mais (uns 10 %) para retoques e para que todo o lote tenha o mesmo tom.',
      ],
      formula: 'litros = área · demãos / rendimento',
      ejemplo: {
        enunciado: 'Uma parede de 4 × 2.5 m, duas demãos, tinta que rende 10 m²/L.',
        pasos: [{ texto: 'Área: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ litros.' }],
      },
      preguntas: [
        { p: 'O que se faz antes de pintar uma parede nova de gesso?', o: ['Aplicar selador', 'Molhá-la com água', 'Pintar direto sem preparar', 'Lixá-la com lixa de metal'], c: 0 },
        { p: 'Se você dá duas demãos em vez de uma, a tinta necessária…', o: ['Dobra', 'É a mesma', 'Cai pela metade', 'Triplica'], c: 0 },
        { p: 'O que significa «rende 10 m² por litro»?', o: ['Um litro cobre 10 m² com uma demão', 'São precisos 10 litros por m²', 'Seca em 10 minutos', 'Dura 10 anos'], c: 0 },
        { p: 'Qual é a área de uma parede de 3 m de largura por 2.5 m de altura?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: 'Por que se compra um pouco de tinta a mais?', o: ['Para retoques e para que tudo seja do mesmo lote', 'Porque a tinta evapora na lata', 'Porque a loja exige', 'Para diluí-la com água'], c: 0 },
      ],
    },
    'tal-plomeria': {
      titulo: 'Encanamento básico',
      teoria: [
        'Chegam duas redes a uma casa: a água potável, sob pressão (canos de cobre, CPVC ou PEX), e o esgoto, que desce por gravidade (canos de PVC mais grossos, com caimento). Antes de mexer em qualquer cano, feche o registro.',
        'Embaixo de cada pia e chuveiro há um sifão (em forma de U ou P) que guarda um pouco de água e impede que o cheiro do esgoto suba. Muitos entupimentos se resolvem desmontando-o.',
        'Os vazamentos mais comuns são vedações gastas nas torneiras e a comporta (válvula de descarga) do vaso sanitário. Para vedar roscas usa-se fita veda-rosca, enrolada no sentido da rosca.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Uma caixa-d’água de 1100 L enche com uma torneira que dá 20 L/min. Quanto tempo leva?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ minutos.' }],
      },
      preguntas: [
        { p: 'O que é preciso fazer antes de consertar um cano?', o: ['Fechar o registro', 'Abrir todas as torneiras', 'Aquecer o cano', 'Desligar a luz'], c: 0 },
        { p: 'Para que serve o sifão embaixo da pia?', o: ['Para impedir que o cheiro do esgoto suba', 'Para aumentar a pressão', 'Para aquecer a água', 'Para filtrar a água potável'], c: 0 },
        { p: 'Como a água desce pelo esgoto?', o: ['Por gravidade, com caimento', 'Com uma bomba', 'Pela pressão da rede', 'Por sucção'], c: 0 },
        { p: 'Para que se usa a fita veda-rosca?', o: ['Para vedar roscas', 'Para isolar fios', 'Para colar azulejos', 'Para lixar madeira'], c: 0 },
        { p: 'Em que sentido se enrola a fita veda-rosca?', o: ['No sentido da rosca', 'Contra a rosca', 'Tanto faz', 'Ao longo do cano'], c: 0 },
        { p: 'Uma torneira que pinga costuma ter…', o: ['A vedação gasta', 'Eletricidade demais', 'A caixa-d’água vazia', 'O esgoto quebrado'], c: 0 },
        { p: 'Que material é típico do esgoto de uma casa?', o: ['PVC', 'Cobre fino', 'Vidro', 'Alumínio'], c: 0 },
        { p: 'Que peça do vaso costuma fazer a água correr sem parar?', o: ['A comporta (válvula de descarga)', 'A tampa', 'O assento', 'Os parafusos do piso'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Madeira e encaixes',
      teoria: [
        'A madeira maciça tem veio: é mais forte ao longo dele e racha com facilidade nessa direção. As chapas (compensado, MDF, aglomerado) são mais estáveis e baratas, mas o MDF sofre com a umidade.',
        'Para unir peças há parafusos (com furo-guia para não rachar), pregos, cola branca (que precisa de grampos até secar) e encaixes como espiga e encaixe ou cavilhas. A união mais forte costuma combinar cola com algo mecânico.',
        'A serra come material: cada corte (o «caminho da serra») tem 2 a 3 mm. Conte isso ao planejar os cortes e meça duas vezes antes de cortar uma.',
      ],
      formula: 'peças = (comprimento + corte) / (peça + corte), sem decimais',
      ejemplo: {
        enunciado: 'Quantas peças de 30 cm saem de uma tábua de 244 cm se a serra leva 3 mm por corte?',
        pasos: [{ texto: 'Cada peça usa $30 + 0.3 = 30.3$ cm; soma-se um corte ao comprimento porque a última peça não precisa de corte.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → saem 8 peças.' }],
      },
      preguntas: [
        { p: 'Em que direção a madeira maciça é mais forte?', o: ['Ao longo do veio', 'Atravessando o veio', 'Igual em todas', 'Na diagonal'], c: 0 },
        { p: 'Para que se faz um furo-guia antes de parafusar?', o: ['Para a madeira não rachar', 'Para o parafuso brilhar', 'Para economizar cola', 'Para medir a peça'], c: 0 },
        { p: 'Que chapa sofre mais com a umidade?', o: ['O MDF', 'O compensado naval', 'A madeira de cedro', 'Uma chapa de aço'], c: 0 },
        { p: 'Do que a cola branca precisa para uma boa união?', o: ['De grampos até secar', 'Do calor de um maçarico', 'De água por cima', 'De lixa logo depois de passar'], c: 0 },
        { p: 'O que é o «caminho da serra»?', o: ['A largura de material que o corte leva', 'O comprimento da lâmina', 'A velocidade do motor', 'O cabo'], c: 0 },
        { p: '«Meça duas vezes, corte uma» serve para…', o: ['Evitar erros que não têm conserto', 'Cortar mais rápido', 'Afiar a serra', 'Economizar lixa'], c: 0 },
        { p: 'O que é um encaixe de espiga?', o: ['Uma peça que entra num furo da outra', 'Duas peças pregadas em ângulo', 'Uma dobradiça de metal', 'Um tipo de lixa'], c: 0 },
        { p: 'Por que vale combinar cola e parafusos?', o: ['Juntos dão uma união mais forte', 'A cola afrouxa os parafusos', 'Para o móvel pesar menos', 'Para desmontar fácil'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Concreto e misturas',
      teoria: [
        'O concreto é cimento, areia, brita e água. O cimento reage com a água (dá pega) e une tudo; a areia preenche os vazios e a brita dá corpo. A argamassa não leva brita e serve para assentar blocos ou tijolos e rebocar paredes.',
        'As misturas são medidas por volume, com a mesma lata ou balde: uma proporção típica para um contrapiso é 1:2:3 (cimento : areia : brita). Mais água a deixa fácil de trabalhar, mas muito mais fraca.',
        'O concreto não seca: ele dá pega e endurece. É preciso fazer a cura, mantendo-o úmido por vários dias para não rachar; ele atinge quase toda a resistência aos 28 dias. Lajes e pilares levam vergalhões de aço.',
      ],
      formula: 'cimento : areia : brita = 1 : 2 : 3',
      ejemplo: {
        enunciado: 'Quantas latas de areia e de brita vão com 4 latas de cimento na proporção 1:2:3?',
        pasos: [{ texto: 'Areia: $4 · 2 = 8$ latas.' }, { texto: 'Brita: $4 · 3 = 12$ latas.' }],
      },
      preguntas: [
        { p: 'Que componente do concreto reage com a água e une tudo?', o: ['O cimento', 'A brita', 'A areia', 'O aço'], c: 0 },
        { p: 'O que diferencia a argamassa do concreto?', o: ['A argamassa não leva brita', 'A argamassa não leva cimento', 'A argamassa leva aço', 'Não há diferença'], c: 0 },
        { p: 'Na proporção 1:2:3, o que representa o 3?', o: ['A brita', 'O cimento', 'A areia', 'A água'], c: 0 },
        { p: 'O que acontece se você puser água demais na mistura?', o: ['Fica muito mais fraca', 'Endurece mais rápido', 'Fica impermeável', 'Nada muda'], c: 0 },
        { p: 'O que é fazer a cura do concreto?', o: ['Mantê-lo úmido por vários dias para não rachar', 'Pintá-lo', 'Lixá-lo', 'Aquecê-lo com maçarico'], c: 0 },
        { p: 'Com quantos dias ele atinge quase toda a resistência?', o: ['28', '1', '3', '365'], c: 0 },
        { p: 'Por que uma laje leva vergalhões de aço?', o: ['Para resistir à tração e não quebrar', 'Para pesar menos', 'Para secar antes', 'Para ser impermeável'], c: 0 },
        { p: 'Para que se usa a argamassa?', o: ['Para assentar blocos e rebocar paredes', 'Para concretar pilares sem ferro', 'Para pintar', 'Para vedar canos'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Energia solar',
      teoria: [
        'Um painel fotovoltaico transforma a luz do sol em eletricidade de corrente contínua; um inversor a converte em alternada para usar em casa. A potência do painel (por exemplo, 450 W) é o que ele dá em pleno sol.',
        'O que ele produz num dia depende das horas de sol pleno do lugar: $energia = potência · horas$. Um painel de 450 W com 5 horas de sol dá $450 · 5 = 2250$ Wh, ou seja, 2,25 kWh por dia.',
        'Instale-os sem sombras, voltados para o equador (para o sul no hemisfério norte) e inclinados mais ou menos como a sua latitude. As baterias guardam energia para a noite; sem elas, um sistema ligado à rede envia o excedente para a rede.',
      ],
      formula: 'energia (kWh) = potência (W) · horas / 1000',
      ejemplo: {
        enunciado: 'Sua casa gasta 9 kWh por dia e cada painel de 450 W recebe 5 horas de sol. Quantos painéis você precisa?',
        pasos: [{ texto: 'Cada painel: $450 · 5 / 1000 = 2.25$ kWh por dia.' }, { texto: '$9 / 2.25 = 4$ painéis.' }],
      },
      preguntas: [
        { p: 'O que faz um painel fotovoltaico?', o: ['Transforma a luz do sol em eletricidade', 'Aquece água com o sol', 'Guarda energia para a noite', 'Transforma o vento em eletricidade'], c: 0 },
        { p: 'Para que serve o inversor?', o: ['Para transformar corrente contínua em alternada', 'Para guardar energia', 'Para limpar os painéis', 'Para medir o sol'], c: 0 },
        { p: 'Quantos kWh por dia dá um painel de 400 W com 5 horas de sol?', o: ['2', '20', '0,4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, ou seja, 2 kWh.' },
        { p: 'Para onde os painéis devem ficar voltados no hemisfério norte?', o: ['Para o sul', 'Para o norte', 'Para o chão', 'Tanto faz'], c: 0 },
        { p: 'O que mais reduz o rendimento de um painel?', o: ['A sombra', 'O frio', 'O vento', 'A garoa'], c: 0 },
        { p: 'Para que servem as baterias num sistema solar?', o: ['Para guardar energia para a noite', 'Para aumentar a potência do painel', 'Para esfriar o inversor', 'Para orientar os painéis'], c: 0 },
        { p: 'O que são as «horas de sol pleno»?', o: ['As horas equivalentes de sol a plena potência', 'Todas as horas de luz', 'Só o meio-dia', 'As horas mais quentes'], c: 0 },
        { p: 'Que tipo de corrente um painel solar produz?', o: ['Contínua', 'Alternada', 'Trifásica', 'Nenhuma'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Economizar energia em casa',
      teoria: [
        'A energia mais barata é a que não se gasta. Uma lâmpada LED dá a mesma luz que uma incandescente com cerca de um oitavo da potência e dura muitas vezes mais.',
        'Os grandes consumos de uma casa costumam ser o aquecimento de água, a geladeira, o aquecimento e o ar-condicionado, e o ferro ou a secadora. E desligar no controle remoto não basta: muitos aparelhos em espera gastam o dia todo («consumo fantasma»).',
        'Isolar bem janelas, portas e telhados evita que o calor ou o frio escapem. Para comparar, faça a conta: $economia = (potência antes − potência depois) · horas$.',
      ],
      formula: 'economia (kWh) = (W antes − W depois) · horas / 1000',
      ejemplo: {
        enunciado: 'Você troca uma lâmpada de 60 W por um LED de 9 W e a usa 5 horas por dia. Quanto economiza em 30 dias?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh por dia.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh por mês.' }],
      },
      preguntas: [
        { p: 'Quanto um LED gasta, aproximadamente, comparado a uma lâmpada incandescente com a mesma luz?', o: ['Cerca de um oitavo', 'O dobro', 'O mesmo', 'Exatamente a metade'], c: 0 },
        { p: 'O que é o «consumo fantasma»?', o: ['O que os aparelhos gastam em modo de espera', 'Um erro do medidor', 'A energia dos painéis à noite', 'Um tipo de lâmpada'], c: 0 },
        { p: 'O que costuma gastar mais energia numa casa?', o: ['O aquecimento de água e o aquecimento/ar-condicionado', 'Um carregador de celular', 'Uma lâmpada LED', 'Um relógio de parede'], c: 0 },
        { p: 'Para que serve isolar janelas e telhados?', o: ['Para que o calor ou o frio não escapem', 'Para entrar mais luz', 'Para baixar a pressão da água', 'Para melhorar o Wi-Fi'], c: 0 },
        { p: 'Você troca uma lâmpada de 100 W por um LED de 14 W. Quanto economiza enquanto ela está acesa?', o: ['86 W', '14 W', '114 W', 'Nada'], c: 0 },
        { p: 'O que convém fazer com os aparelhos que você não usa?', o: ['Desligá-los da tomada ou desligá-los por completo', 'Deixá-los em espera', 'Cobri-los', 'Colocá-los no sol'], c: 0 },
        { p: 'Em que unidade a eletricidade é cobrada na conta?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Um aparelho de 1000 W ligado por 2 horas gasta…', o: ['2 kWh', '2000 kWh', '0,5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'A rede da sua casa',
      teoria: [
        'O modem conecta a sua casa à internet; o roteador reparte essa conexão entre os seus aparelhos, por cabo (Ethernet) ou Wi-Fi. Cada aparelho recebe um endereço IP dentro da rede de casa.',
        'O Wi-Fi de 2,4 GHz alcança mais longe e atravessa melhor as paredes; o de 5 GHz é mais rápido, mas tem menos alcance. Coloque o roteador no alto e no centro, longe do micro-ondas e de paredes grossas.',
        'Proteja a rede: troque a senha padrão do roteador, use criptografia WPA2 ou WPA3 e atualize o firmware. Para o que não se move (TV, console, computador de mesa), o cabo continua sendo o mais estável.',
      ],
      ejemplo: {
        enunciado: 'O Wi-Fi chega fraco num quarto do fundo. O que você faz?',
        pasos: [{ texto: 'Leve o roteador para um lugar alto e central, e teste a banda de 2,4 GHz, que atravessa melhor as paredes.' }, { texto: 'Se não bastar, coloque um repetidor ou um sistema mesh no meio do caminho.' }],
      },
      preguntas: [
        { p: 'O que reparte a conexão entre os aparelhos da casa?', o: ['O roteador', 'O medidor de luz', 'O cabo da antena', 'O modem do vizinho'], c: 0 },
        { p: 'Que banda de Wi-Fi alcança mais longe e atravessa melhor as paredes?', o: ['2,4 GHz', '5 GHz', '60 GHz', 'Todas iguais'], c: 0 },
        { p: 'Que banda costuma ser mais rápida, mas com menos alcance?', o: ['5 GHz', '2,4 GHz', '900 MHz', 'Nenhuma'], c: 0 },
        { p: 'Onde é melhor colocar o roteador?', o: ['No alto e no centro', 'Dentro de um móvel de metal', 'Ao lado do micro-ondas', 'No chão do porão'], c: 0 },
        { p: 'Qual é o primeiro passo para proteger o roteador?', o: ['Trocar a senha padrão', 'Pintá-lo', 'Desligá-lo à noite', 'Pôr uma capa nele'], c: 0 },
        { p: 'Que criptografia de Wi-Fi é recomendada hoje?', o: ['WPA2 ou WPA3', 'Nenhuma', 'WEP', 'Uma rede aberta'], c: 0 },
        { p: 'O que é um endereço IP?', o: ['O número que identifica um aparelho na rede', 'A senha do Wi-Fi', 'A velocidade da internet', 'O nome do roteador'], c: 0 },
        { p: 'Que conexão é a mais estável para uma TV ou console fixo?', o: ['Um cabo Ethernet', 'O Wi-Fi mais distante', 'Bluetooth', 'Os dados do celular'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Entender a eletricidade da casa permite trocar uma tomada, escolher um fio ou saber quanto um aparelho gasta, sem riscos.',
      errores: [
        'Trabalhar com a energia ligada: desligue no quadro e confira com um testador.',
        'Confundir watts (potência) com kWh (energia gasta ao longo do tempo).',
        'Usar um fio mais fino do que a corrente pede: ele esquenta.',
      ],
      consejo: 'Tenha à mão $V = I · R$ e $P = V · I$: quase todo cálculo elétrico da casa sai daí.',
    },
    obra: {
      intro: 'Medir bem, escolher a ferramenta certa e calcular o material é o que separa um trabalho profissional de um improvisado.',
      errores: [
        'Cortar sem medir duas vezes.',
        'Misturar polegadas e milímetros no mesmo desenho.',
        'Comprar a tinta na conta: compre um pouco mais para a segunda demão e os retoques.',
      ],
      consejo: 'Tenha um caderno de obra com medidas, cálculos e a lista de compras antes de ir à loja de materiais.',
    },
    mantenimiento: {
      intro: 'Água, madeira e concreto: o necessário para consertar um vazamento, montar um móvel ou concretar um contrapiso pequeno.',
      errores: [
        'Consertar um cano sem fechar o registro.',
        'Pôr água demais na mistura para facilitar o trabalho: ela perde resistência.',
        'Esquecer o caminho da serra ao planejar os cortes.',
      ],
      consejo: 'Antes de cada trabalho, faça a lista: material, ferramentas, proteção e onde se corta a água ou a luz.',
    },
    energia: {
      intro: 'Gerar a própria energia, gastar menos e ter uma rede de casa rápida e segura: é o que hoje pedimos a uma casa moderna.',
      errores: [
        'Calcular painéis sem levar em conta as horas de sol do seu lugar.',
        'Achar que desligar no controle remoto basta: os aparelhos em espera continuam gastando.',
        'Deixar o roteador com a senha padrão.',
      ],
      consejo: 'Pegue a sua conta de luz: com os kWh do mês e estas fórmulas você vai saber quantos painéis ou quanta economia pode esperar.',
    },
  },
}
