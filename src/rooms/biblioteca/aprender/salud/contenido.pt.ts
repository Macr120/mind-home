import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    cuerpo: 'O corpo humano',
    nutricion: 'Nutrição',
    prevencion: 'Prevenção e primeiros socorros',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Os sistemas do corpo',
      teoria: [
        'O corpo é organizado em níveis: células, tecidos, órgãos e sistemas. Cada sistema reúne órgãos que trabalham juntos: o digestório transforma os alimentos, o respiratório troca gases, o circulatório distribui o sangue, o nervoso coordena e o imunológico defende.',
        'Os sistemas não trabalham sozinhos: para correr, o sistema nervoso dá a ordem, músculos e ossos (o aparelho locomotor) se movem, o respiratório capta mais oxigênio e o circulatório o leva mais rápido aos músculos.',
        'A homeostase é o equilíbrio interno que o corpo mantém: temperatura perto de 37 °C, água, açúcar no sangue, pressão. Quando algo se desvia, o corpo reage: suar no calor ou tremer no frio são exemplos.',
      ],
      ejemplo: {
        enunciado: 'Que sistemas participam quando você come uma maçã?',
        pasos: [{ texto: 'O digestório a tritura, digere e absorve seus nutrientes no intestino.' }, { texto: 'O circulatório distribui esses nutrientes, e o nervoso coordena mastigar e engolir.' }],
      },
      preguntas: [
        { p: 'Qual é a ordem correta de organização do corpo?', o: ['Células, tecidos, órgãos, sistemas', 'Órgãos, células, sistemas, tecidos', 'Tecidos, células, sistemas, órgãos', 'Sistemas, órgãos, células, tecidos'], c: 0 },
        { p: 'Que sistema troca oxigênio e gás carbônico?', o: ['O respiratório', 'O digestório', 'O nervoso', 'O excretor'], c: 0 },
        { p: 'Que sistema defende o corpo contra micróbios?', o: ['O imunológico', 'O esquelético', 'O digestório', 'O endócrino'], c: 0 },
        { p: 'O que é homeostase?', o: ['O equilíbrio interno que o corpo mantém', 'Uma doença do sangue', 'O crescimento dos ossos', 'A digestão das gorduras'], c: 0 },
        { p: 'Por que suamos quando faz calor?', o: ['Para baixar a temperatura do corpo', 'Para ganhar água', 'Para digerir melhor', 'Para produzir energia'], c: 0, x: 'Ao evaporar, o suor leva calor da pele.' },
        { p: 'Que órgão filtra o sangue e produz a urina?', o: ['O rim', 'O fígado', 'O pulmão', 'O estômago'], c: 0 },
        { p: 'Qual é a temperatura normal aproximada do corpo?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: 'Que sistema produz hormônios, como a insulina?', o: ['O endócrino', 'O respiratório', 'O muscular', 'O linfático'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'O coração e a circulação',
      teoria: [
        'O coração é um músculo com quatro cavidades (dois átrios e dois ventrículos) que bombeia sem parar. As artérias levam o sangue para longe do coração; as veias o trazem de volta; os capilares, finíssimos, fazem a troca com cada célula.',
        'Há dois circuitos: o pulmonar, que leva o sangue aos pulmões para se carregar de oxigênio, e o sistêmico, que o distribui pelo corpo todo. Em repouso, um adulto costuma ter entre 60 e 100 batimentos por minuto.',
        'O pulso se mede no punho ou no pescoço: contam-se os batimentos em 15 segundos e multiplica-se por 4. Uma estimativa simples da frequência máxima é $220 − idade$, útil para orientar a intensidade do exercício.',
      ],
      formula: 'FCmáx ≈ 220 − idade',
      ejemplo: {
        enunciado: 'Você conta 18 batimentos em 15 segundos. Qual é o seu pulso?',
        pasos: [{ texto: '15 segundos são um quarto de minuto: multiplique por 4.' }, { texto: '$18 · 4 = 72$ batimentos por minuto: normal em repouso.' }],
      },
      preguntas: [
        { p: 'Quantas cavidades tem o coração humano?', o: ['Quatro', 'Duas', 'Três', 'Seis'], c: 0 },
        { p: 'Que vasos levam o sangue do coração para o corpo?', o: ['As artérias', 'As veias', 'Os nervos', 'Os vasos linfáticos'], c: 0 },
        { p: 'Onde ocorre a troca de substâncias com as células?', o: ['Nos capilares', 'Na aorta', 'Nos átrios', 'Nas válvulas'], c: 0 },
        { p: 'Para que serve a circulação pulmonar?', o: ['Para o sangue se carregar de oxigênio', 'Para digerir a comida', 'Para filtrar a urina', 'Para produzir hormônios'], c: 0 },
        { p: 'Qual é o pulso normal de um adulto em repouso?', o: ['Entre 60 e 100 batimentos por minuto', 'Entre 20 e 40', 'Entre 150 e 200', 'Mais de 220'], c: 0 },
        { p: 'Onde se mede o pulso com facilidade?', o: ['No punho ou no pescoço', 'No joelho', 'Na orelha', 'No cotovelo'], c: 0 },
        { p: 'Pela fórmula 220 − idade, qual é a frequência máxima estimada aos 40 anos?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ batimentos por minuto.' },
        { p: 'O que ajuda a manter o coração saudável?', o: ['Exercício regular e não fumar', 'Dormir menos', 'Comer mais sal', 'Ficar sentado o dia todo'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'O cérebro e os nervos',
      teoria: [
        'O sistema nervoso tem uma parte central (encéfalo e medula espinhal) e uma periférica (os nervos que chegam ao corpo todo). Suas células, os neurônios, se comunicam por sinais elétricos e químicos através das sinapses.',
        'Cada área do cérebro se especializa: o córtex frontal planeja e decide, o lobo occipital processa a visão, o cerebelo coordena o movimento e o equilíbrio, e o tronco encefálico controla a respiração e os batimentos.',
        'Os reflexos, como tirar a mão de algo quente, passam pela medula espinhal sem esperar o cérebro: por isso são tão rápidos. Dormir bem é essencial: durante o sono o cérebro consolida a memória e se limpa de resíduos.',
      ],
      ejemplo: {
        enunciado: 'Você toca uma panela quente e tira a mão antes de sentir dor. Por quê?',
        pasos: [{ texto: 'É um reflexo: o sinal vai do nervo à medula espinhal e volta ao músculo.' }, { texto: 'O aviso ao cérebro, que produz a sensação de dor, chega um instante depois.' }],
      },
      preguntas: [
        { p: 'O que forma o sistema nervoso central?', o: ['O encéfalo e a medula espinhal', 'Os nervos dos braços e das pernas', 'O coração e os vasos', 'Os olhos e os ouvidos'], c: 0 },
        { p: 'Como se chamam as células que transmitem os impulsos nervosos?', o: ['Neurônios', 'Glóbulos vermelhos', 'Células ósseas', 'Plaquetas'], c: 0 },
        { p: 'Como se chama a conexão entre dois neurônios?', o: ['Sinapse', 'Artéria', 'Alvéolo', 'Tendão'], c: 0 },
        { p: 'Que parte do encéfalo coordena o equilíbrio?', o: ['O cerebelo', 'O lobo frontal', 'A hipófise', 'O tálamo'], c: 0 },
        { p: 'O que o tronco encefálico controla?', o: ['A respiração e os batimentos', 'A linguagem escrita', 'A visão das cores', 'O olfato'], c: 0 },
        { p: 'Por que os reflexos são tão rápidos?', o: ['Porque o sinal passa pela medula sem esperar o cérebro', 'Porque são voluntários', 'Porque o estômago os controla', 'Porque vão pelo sangue'], c: 0 },
        { p: 'Que lobo processa principalmente a visão?', o: ['O occipital', 'O frontal', 'O temporal', 'O parietal'], c: 0 },
        { p: 'O que o cérebro faz durante o sono, entre outras coisas?', o: ['Consolida a memória', 'Para de funcionar por completo', 'Fabrica glóbulos vermelhos', 'Digere o jantar'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Os macronutrientes',
      teoria: [
        'Os macronutrientes são o que comemos em maior quantidade e nos dão energia: carboidratos (pão, arroz, fruta), proteínas (carne, ovo, leguminosas) e gorduras (azeite, castanhas). A energia se mede em quilocalorias (kcal).',
        'Um grama de carboidrato ou de proteína fornece cerca de 4 kcal; um grama de gordura, cerca de 9. Por isso os alimentos gordurosos concentram muita energia em pouco volume. A fibra, um tipo de carboidrato, quase não dá energia, mas ajuda a digestão.',
        'As proteínas constroem e reparam tecidos; os carboidratos são o combustível preferido do cérebro e dos músculos; as gorduras formam membranas e transportam vitaminas. Uma dieta equilibrada combina os três, com mais vegetais, leguminosas e grãos integrais do que ultraprocessados.',
      ],
      formula: 'kcal = 4 · carboidratos + 4 · proteína + 9 · gordura',
      ejemplo: {
        enunciado: 'Um iogurte tem 12 g de carboidratos, 6 g de proteína e 3 g de gordura. Quantas kcal fornece?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: 'Quantas kcal fornece aproximadamente um grama de gordura?', o: ['9', '4', '7', '1'], c: 0 },
        { p: 'Quantas kcal fornece aproximadamente um grama de proteína?', o: ['4', '9', '2', '12'], c: 0 },
        { p: 'Qual é a função principal das proteínas?', o: ['Construir e reparar tecidos', 'Dar cor à pele', 'Armazenar água', 'Produzir fibra'], c: 0 },
        { p: 'Qual destes alimentos é rico em carboidratos?', o: ['O arroz', 'O azeite', 'O ovo', 'A manteiga'], c: 0 },
        { p: 'O que a fibra faz?', o: ['Ajuda a digestão e quase não dá energia', 'Dá muita energia rápida', 'Fornece proteína de qualidade', 'Fornece vitamina D'], c: 0 },
        { p: 'Qual destes alimentos é uma boa fonte de proteína vegetal?', o: ['A lentilha', 'O açúcar', 'A alface', 'A água'], c: 0 },
        { p: 'Por que as castanhas têm tantas calorias?', o: ['Porque são ricas em gordura', 'Porque têm muita água', 'Porque têm fibra', 'Porque são salgadas'], c: 0 },
        { p: 'Qual é o combustível preferido do cérebro?', o: ['A glicose (carboidratos)', 'A gordura saturada', 'A proteína', 'O sal'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Peso, IMC e balanço de energia',
      teoria: [
        'O índice de massa corporal relaciona o peso com a altura: $IMC = peso / altura²$ (kg e metros). Em adultos, de 18,5 a 24,9 é considerado peso normal; de 25 a 29,9, sobrepeso; 30 ou mais, obesidade.',
        'O IMC é um guia rápido, não um diagnóstico: não distingue músculo de gordura, por isso um atleta musculoso pode dar alto. A circunferência da cintura acrescenta informação sobre a gordura abdominal, a mais ligada ao risco cardiovascular.',
        'O peso muda conforme o balanço de energia: se você ingere mais energia do que gasta, o corpo a guarda; se gasta mais, usa as reservas. Movimentar-se todo dia, dormir bem e comer alimentos pouco processados ajudam mais do que dietas extremas.',
      ],
      formula: 'IMC = peso (kg) / altura² (m)',
      ejemplo: {
        enunciado: 'Uma pessoa pesa 72 kg e mede 1,75 m. Qual é o seu IMC?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: peso normal.' }],
      },
      preguntas: [
        { p: 'O que o IMC relaciona?', o: ['O peso com a altura', 'A idade com o pulso', 'A gordura com a água', 'A altura com a idade'], c: 0 },
        { p: 'Em adultos, que IMC é considerado peso normal?', o: ['De 18,5 a 24,9', 'De 10 a 15', 'De 30 a 35', 'Mais de 40'], c: 0 },
        { p: 'Um IMC de 27 em um adulto indica…', o: ['Sobrepeso', 'Baixo peso', 'Peso normal', 'Obesidade grave'], c: 0 },
        { p: 'Qual é uma limitação do IMC?', o: ['Não distingue músculo de gordura', 'Só serve para crianças', 'Precisa de exame de sangue', 'Muda a cada hora'], c: 0 },
        { p: 'Que medida informa sobre a gordura abdominal?', o: ['A circunferência da cintura', 'O número do sapato', 'O pulso', 'A temperatura'], c: 0 },
        { p: 'Se você ingere mais energia do que gasta durante semanas, o normal é…', o: ['Ganhar peso', 'Perder peso', 'Ficar sempre igual', 'Crescer em altura'], c: 0 },
        { p: 'O que mais ajuda a ter um peso saudável a longo prazo?', o: ['Movimentar-se todo dia e comer pouco processado', 'Pular refeições', 'Dietas de um só alimento', 'Dormir muito pouco'], c: 0 },
        { p: 'Uma pessoa de 60 kg mede 1,60 m. Qual é o seu IMC aproximado?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitaminas, minerais e água',
      teoria: [
        'Os micronutrientes são necessários em pequenas quantidades, mas são imprescindíveis. As vitaminas regulam processos: a C ajuda as defesas e a absorção do ferro, a D a fixar o cálcio, a A a visão, a B12 a formar glóbulos vermelhos.',
        'Os minerais formam estruturas e regulam funções: o cálcio, os ossos; o ferro, a hemoglobina que transporta oxigênio; o sódio e o potássio, o equilíbrio de líquidos. O excesso de sal está ligado à pressão alta.',
        'A água é mais da metade do peso do corpo. Perde-se ao respirar, suar e urinar, e é preciso repô-la; a sede e a urina escura avisam que está faltando. Frutas e verduras variadas fornecem quase todos os micronutrientes.',
      ],
      ejemplo: {
        enunciado: 'Por que vale a pena comer fruta rica em vitamina C com lentilha?',
        pasos: [{ texto: 'A lentilha fornece ferro de origem vegetal, que é absorvido com dificuldade.' }, { texto: 'A vitamina C melhora essa absorção.' }],
      },
      preguntas: [
        { p: 'Que vitamina ajuda a fixar o cálcio nos ossos?', o: ['A D', 'A C', 'A K', 'A B1'], c: 0 },
        { p: 'Que mineral faz parte da hemoglobina?', o: ['O ferro', 'O sódio', 'O iodo', 'O flúor'], c: 0 },
        { p: 'A que está ligado o excesso de sal?', o: ['À pressão arterial alta', 'À miopia', 'À queda de cabelo', 'À falta de sono'], c: 0 },
        { p: 'Que vitamina é produzida na pele com a luz do sol?', o: ['A D', 'A A', 'A C', 'A B12'], c: 0 },
        { p: 'Que sinal indica falta de água?', o: ['Sede e urina escura', 'Urina muito clara', 'Mais energia', 'Vontade de doce'], c: 0 },
        { p: 'Que mineral é essencial para ossos e dentes?', o: ['O cálcio', 'O sódio', 'O cobre', 'O ferro'], c: 0 },
        { p: 'Que vitamina está sobretudo em alimentos de origem animal e forma glóbulos vermelhos?', o: ['A B12', 'A C', 'A E', 'A K'], c: 0 },
        { p: 'Que parte do peso do corpo é água, aproximadamente?', o: ['Mais da metade', 'Cerca de 10 %', 'Cerca de 90 %', 'Quase nada'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Hábitos saudáveis',
      teoria: [
        'Grande parte da saúde se decide no dia a dia. Para adultos, a recomendação geral é de pelo menos 150 minutos de atividade moderada por semana (como caminhar rápido), mais exercícios de força duas vezes por semana, e se mexer com frequência em vez de passar horas sentado.',
        'Dormir de 7 a 9 horas permite ao corpo se recuperar e à mente consolidar o que aprendeu. Horários regulares, pouca tela antes de deitar e um quarto escuro e fresco ajudam a dormir melhor.',
        'Não fumar, limitar o álcool, cuidar da saúde mental e fazer exames periódicos (pressão, exames de sangue, rastreios conforme a idade) previnem muitas doenças. Mudanças pequenas e constantes funcionam melhor que as drásticas.',
      ],
      ejemplo: {
        enunciado: 'Você caminha rápido 30 minutos, 5 dias por semana. Cumpre a recomendação de atividade?',
        pasos: [{ texto: '$30 · 5 = 150$ minutos de atividade moderada por semana.' }, { texto: 'Sim: você chega ao mínimo. Some força em dois dias para completá-la.' }],
      },
      preguntas: [
        { p: 'Quanta atividade moderada por semana se recomenda a um adulto?', o: ['Pelo menos 150 minutos', '10 minutos', '30 minutos', 'Só nos fins de semana'], c: 0 },
        { p: 'Quantas horas de sono se recomendam a um adulto?', o: ['De 7 a 9', 'De 3 a 4', 'De 11 a 12', 'Tanto faz'], c: 0 },
        { p: 'O que ajuda a dormir melhor?', o: ['Horários regulares e pouca tela antes de dormir', 'Café à noite', 'Um quarto muito iluminado', 'Jantar farto e muito tarde'], c: 0 },
        { p: 'Quantas vezes por semana se recomendam exercícios de força?', o: ['Pelo menos duas', 'Nunca', 'Uma por mês', 'Sete por dia'], c: 0 },
        { p: 'Qual destes hábitos previne mais doenças?', o: ['Não fumar', 'Pular o café da manhã', 'Tomar refrigerante', 'Dormir com a TV ligada'], c: 0 },
        { p: 'Para que servem os exames periódicos?', o: ['Para detectar problemas a tempo', 'Para não precisar dormir', 'Para substituir o exercício', 'Para nada'], c: 0 },
        { p: 'Que tipo de mudança de hábitos costuma durar mais?', o: ['Pequena e constante', 'Drástica e de um dia para o outro', 'Só nas férias', 'A que não se mede'], c: 0 },
        { p: 'O que convém fazer se você passa muitas horas sentado?', o: ['Levantar e se mexer com frequência', 'Sentar mais reto e não se mexer', 'Comer mais', 'Nada'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Micróbios, defesas e vacinas',
      teoria: [
        'Muitas doenças são causadas por micróbios: bactérias, vírus, fungos e parasitas. Eles se transmitem pelo ar, pelo contato, por água ou alimentos contaminados, ou por picadas. Lavar as mãos é uma das medidas mais eficazes para cortar o contágio.',
        'O sistema imunológico reconhece os invasores e fabrica anticorpos; além disso, guarda memória, por isso algumas doenças não se repetem. Os antibióticos servem contra bactérias, não contra vírus como o do resfriado.',
        'Uma vacina ensina o sistema imunológico a reconhecer um micróbio sem passar pela doença. Quando a maioria se vacina, o micróbio circula menos e protege também quem não pode se vacinar (imunidade coletiva). Graças à vacinação, a varíola foi erradicada em 1980.',
      ],
      ejemplo: {
        enunciado: 'Por que não adianta tomar antibióticos para um resfriado?',
        pasos: [{ texto: 'O resfriado é causado por um vírus.' }, { texto: 'Os antibióticos só agem contra bactérias; usá-los sem necessidade ainda favorece a resistência das bactérias.' }],
      },
      preguntas: [
        { p: 'Contra o que agem os antibióticos?', o: ['Contra bactérias', 'Contra vírus', 'Contra alergias', 'Contra a dor'], c: 0 },
        { p: 'O que o sistema imunológico fabrica para neutralizar invasores?', o: ['Anticorpos', 'Hormônios', 'Enzimas digestivas', 'Glicose'], c: 0 },
        { p: 'Como funciona uma vacina?', o: ['Ensina as defesas a reconhecer um micróbio', 'Mata todos os micróbios do corpo', 'Substitui os glóbulos brancos', 'Cura qualquer doença avançada'], c: 0 },
        { p: 'O que é imunidade coletiva?', o: ['A proteção de todos quando a maioria se vacina', 'Uma doença contagiosa', 'Um tipo de antibiótico', 'Vacinar só os adultos'], c: 0 },
        { p: 'Que doença foi declarada erradicada em 1980 graças às vacinas?', o: ['A varíola', 'A gripe', 'O resfriado', 'A catapora'], c: 0 },
        { p: 'Qual é uma das medidas mais eficazes para evitar contágios?', o: ['Lavar as mãos', 'Tomar antibióticos por precaução', 'Dormir com a janela fechada', 'Comer pimenta'], c: 0 },
        { p: 'O que causa o resfriado comum?', o: ['Um vírus', 'Uma bactéria', 'O frio por si só', 'Um fungo'], c: 0 },
        { p: 'O que o mau uso de antibióticos favorece?', o: ['Que as bactérias fiquem resistentes', 'Que os vírus desapareçam', 'Que os ossos cresçam', 'Nada'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Primeiros socorros',
      teoria: [
        'Diante de uma emergência, a sequência é Proteger, Alertar e Socorrer: primeiro garanta que não há perigo para você nem para a vítima, ligue para o número de emergência do seu país e depois ajude com o que souber fazer.',
        'Se uma pessoa não responde e não respira normalmente, é preciso iniciar a reanimação cardiopulmonar (RCP): compressões no centro do peito, fortes e rápidas, a 100–120 por minuto. Se você tiver treinamento, alterne 30 compressões e 2 ventilações; se não, só compressões. Se houver um desfibrilador (DEA), use-o seguindo as instruções dele.',
        'Outras situações comuns: diante de um sangramento, pressione o ferimento com um pano limpo; numa queimadura leve, água fresca por cerca de 10 a 20 minutos e nada de gelo nem remédios caseiros; num engasgo com tosse, incentive a tossir, e se a pessoa não conseguir respirar, golpes nas costas e compressões abdominais.',
      ],
      formula: 'RCP: 30 compressões + 2 ventilações · 100–120 por minuto',
      ejemplo: {
        enunciado: 'Você encontra alguém caído na rua. O que faz primeiro?',
        pasos: [{ texto: 'Proteger: veja se não há trânsito ou outro perigo.' }, { texto: 'Verifique se a pessoa responde e respira, chame a emergência e, se ela não respirar normalmente, comece a RCP.' }],
      },
      preguntas: [
        { p: 'Qual é a sequência básica diante de uma emergência?', o: ['Proteger, alertar e socorrer', 'Socorrer, proteger e alertar', 'Alertar e ir embora', 'Esperar alguém chegar'], c: 0 },
        { p: 'Em que ritmo se fazem as compressões da RCP?', o: ['100–120 por minuto', '20–30 por minuto', '200–250 por minuto', 'Uma a cada 10 segundos'], c: 0 },
        { p: 'Quando se começa a RCP?', o: ['Se a pessoa não responde e não respira normalmente', 'Se ela está com dor de cabeça', 'Se está com febre', 'Se está dormindo e respira bem'], c: 0 },
        { p: 'Que proporção de compressões e ventilações se usa na RCP de adultos?', o: ['30 e 2', '5 e 1', '15 e 15', '2 e 30'], c: 0 },
        { p: 'O que fazer numa queimadura leve?', o: ['Água fresca por alguns minutos', 'Pôr gelo direto', 'Passar manteiga', 'Estourar as bolhas'], c: 0 },
        { p: 'O que fazer num ferimento que sangra?', o: ['Pressioná-lo com um pano limpo', 'Lavá-lo com álcool e deixá-lo ao ar', 'Pôr terra', 'Ignorá-lo'], c: 0 },
        { p: 'Para que serve um DEA?', o: ['Para dar um choque que pode restabelecer o ritmo do coração', 'Para medir a febre', 'Para imobilizar fraturas', 'Para dar oxigênio'], c: 0 },
        { p: 'Se alguém se engasga mas tosse com força, o que você faz?', o: ['Incentiva a continuar tossindo', 'Dá água na hora', 'Deita a pessoa de barriga para cima', 'Bate no peito dela'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Como o corpo é organizado e como seus sistemas trabalham juntos: do coração que bombeia ao cérebro que coordena.',
      errores: [
        'Pensar nos órgãos separadamente: quase tudo o que você faz põe vários sistemas para trabalhar ao mesmo tempo.',
        'Confundir artérias e veias: as artérias saem do coração, as veias voltam a ele.',
        'Achar que os reflexos são decididos pelo cérebro: eles passam pela medula espinhal.',
      ],
      consejo: 'Meça seu pulso em repouso e depois de subir umas escadas: você verá a circulação se adaptar em tempo real.',
    },
    nutricion: {
      intro: 'Do que é feita a comida e o que ela faz no corpo: energia, construção e regulação, e como se relaciona com o peso.',
      errores: [
        'Esquecer que a gordura fornece mais do dobro de energia por grama que os carboidratos ou a proteína.',
        'Tomar o IMC como diagnóstico: é um guia que não distingue músculo de gordura.',
        'Achar que as vitaminas dão energia: elas regulam processos, mas não fornecem calorias.',
      ],
      consejo: 'Leia o rótulo de um alimento que você come com frequência e calcule as kcal com a fórmula desta unidade.',
    },
    prevencion: {
      intro: 'O que mais protege a saúde: hábitos diários, defesas e vacinas, e o que fazer nos primeiros minutos de uma emergência. É informação geral: em caso de dúvida, consulte um profissional.',
      errores: [
        'Usar antibióticos contra vírus como o do resfriado: não funcionam e favorecem resistências.',
        'Pôr gelo ou remédios caseiros numa queimadura: o certo é água fresca.',
        'Começar a socorrer sem se proteger nem chamar a emergência antes.',
      ],
      consejo: 'Procure um curso presencial de primeiros socorros e RCP: praticar num manequim não se substitui com teoria.',
    },
  },
}
