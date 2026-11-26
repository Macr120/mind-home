import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    electricidad: 'Eletricidade em casa',
    obra: 'Medir, cortar e pintar',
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
  },
}
