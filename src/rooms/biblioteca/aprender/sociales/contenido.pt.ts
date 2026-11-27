import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    sociedad: 'Sociedade e cultura',
    economia: 'Economia',
    politica: 'Política e cidadania',
  },
  lecciones: {
    'soc-sociedad': {
      titulo: 'Viver em sociedade',
      teoria: [
        'A sociologia estuda como as pessoas se organizam em grupos e sociedades. Desde que nascemos, aprendemos as normas, os valores e os costumes do nosso meio: é a socialização, e seus primeiros agentes são a família, a escola, os amigos e a mídia.',
        'Cada pessoa ocupa posições ou status (filha, estudante, trabalhadora) e, em cada uma, espera-se dela um papel, um comportamento. As instituições (a família, a escola, o Estado, o mercado ou as religiões) são formas estáveis de organizar a vida em comum.',
        'As sociedades são estratificadas: os recursos, o poder e o prestígio não são distribuídos por igual, e isso forma classes ou camadas sociais. A mobilidade social é a possibilidade de mudar de posição; os sociólogos estudam o que a facilita ou a freia, como a educação ou a origem familiar.',
      ],
      ejemplo: {
        enunciado: 'Uma criança aprende a cumprimentar com um aperto de mão porque vê isso em casa e na escola. Que processo é esse?',
        pasos: [{ texto: 'Ela está aprendendo uma norma do seu meio por meio da família e da escola.' }, { texto: 'É socialização: é assim que os costumes passam de geração em geração.' }],
      },
      preguntas: [
        { p: 'O que a sociologia estuda?', o: ['Como as pessoas se organizam em grupos e sociedades', 'Os astros', 'As rochas', 'O corpo humano'], c: 0 },
        { p: 'O que é socialização?', o: ['Aprender as normas e os valores do seu meio', 'Usar redes sociais', 'Ir a festas', 'Mudar de país'], c: 0 },
        { p: 'Qual costuma ser o primeiro agente de socialização?', o: ['A família', 'O governo', 'A empresa', 'O exército'], c: 0 },
        { p: 'O que é um papel social?', o: ['O comportamento esperado de uma posição', 'Apenas um papel numa peça de teatro', 'Um tipo de imposto', 'Uma rede social'], c: 0 },
        { p: 'Qual destas é uma instituição social?', o: ['A escola', 'Uma nuvem', 'Um rio', 'Um vulcão'], c: 0 },
        { p: 'O que é estratificação social?', o: ['A distribuição desigual de recursos, poder e prestígio em camadas', 'A divisão do solo em estratos', 'A organização de um prédio', 'Um tipo de eleição'], c: 0 },
        { p: 'O que é mobilidade social?', o: ['A possibilidade de mudar de posição social', 'Mudar de casa', 'O trânsito de uma cidade', 'Viajar para o exterior'], c: 0 },
        { p: 'Que fator costuma facilitar a mobilidade social?', o: ['A educação', 'O clima', 'A altura', 'O signo do zodíaco'], c: 0 },
      ],
    },
    'soc-cultura': {
      titulo: 'Cultura e diversidade',
      teoria: [
        'Nas ciências sociais, cultura é tudo o que um grupo aprende e compartilha: língua, crenças, costumes, comida, arte, técnicas e valores. Ela não é herdada nos genes, é transmitida, e muda com o tempo e com o contato entre os povos.',
        'A antropologia estuda a diversidade das culturas humanas. Seu método clássico é o trabalho de campo: conviver durante meses com uma comunidade e observar participando. Bronisław Malinowski o popularizou no início do século XX, nas ilhas Trobriand.',
        'Etnocentrismo é julgar outras culturas pelos critérios da própria, como se ela fosse a «normal». O relativismo cultural propõe entender cada prática dentro do seu contexto. As identidades se expressam com símbolos e rituais: bandeiras, festas, ritos de passagem como um casamento ou uma formatura.',
      ],
      ejemplo: {
        enunciado: 'Um viajante diz que a comida de outro país é «estranha» porque não se parece com a dele. Que atitude ele mostra?',
        pasos: [{ texto: 'Ele julga outra cultura tomando a sua como medida do que é normal.' }, { texto: 'É etnocentrismo; o relativismo cultural o convidaria a entender essa comida no seu contexto.' }],
      },
      preguntas: [
        { p: 'O que é cultura nas ciências sociais?', o: ['Tudo o que um grupo aprende e compartilha', 'Só a arte dos museus', 'O que se herda nos genes', 'Só a música clássica'], c: 0 },
        { p: 'Como a cultura é transmitida?', o: ['É aprendida e transmitida', 'É herdada nos genes', 'É comprada', 'Não é transmitida'], c: 0 },
        { p: 'O que a antropologia estuda?', o: ['A diversidade das culturas humanas', 'Os minerais', 'O clima', 'Os planetas'], c: 0 },
        { p: 'Em que consiste o trabalho de campo?', o: ['Conviver com uma comunidade e observar participando', 'Cultivar um campo', 'Fazer apenas pesquisas por telefone', 'Ler livros numa biblioteca'], c: 0 },
        { p: 'O que é etnocentrismo?', o: ['Julgar outras culturas pelos critérios da própria', 'Estudar a fundo outras culturas', 'Falar vários idiomas', 'Morar no centro de uma cidade'], c: 0 },
        { p: 'O que o relativismo cultural propõe?', o: ['Entender cada prática dentro do seu contexto', 'Que uma cultura é superior', 'Que todas as culturas são iguais em tudo', 'Proibir os costumes'], c: 0 },
        { p: 'Um casamento ou uma formatura são exemplos de…', o: ['Ritos de passagem', 'Instituições econômicas', 'Leis', 'Censos'], c: 0 },
        { p: 'Quem popularizou o trabalho de campo nas ilhas Trobriand?', o: ['Bronisław Malinowski', 'Karl Marx', 'Adam Smith', 'Platão'], c: 0 },
      ],
    },
    'soc-poblacion': {
      titulo: 'População, migração e cidades',
      teoria: [
        'A demografia estuda a população com números. A taxa de natalidade conta os nascimentos a cada 1000 habitantes em um ano (‰), e a de mortalidade, os óbitos. A diferença entre elas é o crescimento vegetativo; somando as migrações, obtém-se o crescimento real.',
        'A humanidade passou dos 8 bilhões de pessoas em 2022. Muitos países passaram pela «transição demográfica»: primeiro cai a mortalidade graças à medicina e à higiene, a população cresce rápido, e depois cai também a natalidade. Hoje vários países estão envelhecendo e têm poucos nascimentos.',
        'As migrações deslocam pessoas por trabalho, estudo, família ou para fugir de conflitos e desastres. Desde 2007, mais da metade da humanidade vive em cidades. A densidade demográfica (habitantes por km²) ajuda a comparar territórios muito diferentes.',
      ],
      formula: 'natalidade (‰) = nascimentos / população · 1000 · densidade = habitantes / km²',
      ejemplo: {
        enunciado: 'Uma cidade de 200 000 habitantes tem 3000 nascimentos e 1600 óbitos em um ano. Qual é o seu crescimento vegetativo?',
        pasos: [{ texto: 'Natalidade: $3000 / 200 000 · 1000 = 15$ ‰. Mortalidade: $1600 / 200 000 · 1000 = 8$ ‰.' }, { texto: 'Crescimento vegetativo: $15 − 8 = 7$ ‰, ou seja, $0,7$ %.' }],
      },
      preguntas: [
        { p: 'O que a demografia estuda?', o: ['A população', 'Os vulcões', 'As leis', 'Os preços'], c: 0 },
        { p: 'Como se expressa a taxa de natalidade?', o: ['Nascimentos a cada 1000 habitantes', 'Nascimentos por país', 'Habitantes por km²', 'Porcentagem de idosos'], c: 0 },
        { p: 'O que é crescimento vegetativo?', o: ['Natalidade menos mortalidade', 'Natalidade mais migração', 'O número total de habitantes', 'A área de um país'], c: 0 },
        { p: 'Quando a humanidade passou dos 8 bilhões de pessoas?', o: ['Em 2022', 'Em 1900', 'Em 1950', 'Ainda não passou'], c: 0 },
        { p: 'O que cai primeiro na transição demográfica?', o: ['A mortalidade', 'A natalidade', 'A migração', 'A área'], c: 0 },
        { p: 'Como se calcula a densidade demográfica?', o: ['Habitantes divididos por km²', 'Km² divididos por habitantes', 'Nascimentos divididos por óbitos', 'Habitantes por família'], c: 0 },
        { p: 'Desde quando mais da metade da humanidade vive em cidades?', o: ['Desde por volta de 2007', 'Desde a Idade Média', 'Desde 1800', 'Isso nunca aconteceu'], c: 0 },
        { p: 'Qual é um motivo frequente de migração?', o: ['Procurar trabalho', 'Mudar de signo', 'Aprender a nadar', 'Ver um eclipse'], c: 0 },
      ],
    },
    'soc-mercado': {
      titulo: 'Oferta, demanda e decisões',
      teoria: [
        'A economia estuda como usamos recursos escassos para satisfazer necessidades. Como não dá para ter tudo, escolher implica abrir mão: o custo de oportunidade é o valor da melhor alternativa da qual você abre mão. Uma hora de estudo custa a hora de jogo que você não teve.',
        'Num mercado, a demanda é quanto os consumidores querem comprar a cada preço: quanto mais caro, menos se compra. A oferta é quanto os produtores querem vender: quanto mais caro, mais se oferece. Onde as duas se cruzam está o preço de equilíbrio.',
        'Se o preço está acima do equilíbrio, sobra produto (excesso de oferta); se está abaixo, falta (escassez). Um preço máximo fixado por lei abaixo do equilíbrio provoca escassez. Quando a demanda por algo aumenta, por exemplo por causa de uma moda, seu preço tende a subir.',
      ],
      formula: 'equilíbrio: Qd = Qs',
      ejemplo: {
        enunciado: 'A demanda é Qd = 100 − 2·P e a oferta Qs = 20 + 2·P. Qual é o preço de equilíbrio?',
        pasos: [{ texto: 'Iguale: $100 − 2·P = 20 + 2·P$, então $80 = 4·P$.' }, { texto: '$P = 20$, e são trocadas $Q = 20 + 2 · 20 = 60$ unidades.' }],
      },
      preguntas: [
        { p: 'O que é custo de oportunidade?', o: ['O valor da melhor alternativa da qual você abre mão', 'O preço de um produto em promoção', 'Um imposto', 'O salário mínimo'], c: 0 },
        { p: 'Se o preço de um produto sobe, normalmente a quantidade demandada…', o: ['Cai', 'Sobe', 'Não muda', 'Desaparece por completo'], c: 0 },
        { p: 'Se o preço sobe, normalmente a quantidade ofertada…', o: ['Sobe', 'Cai', 'Não muda', 'Vira zero'], c: 0 },
        { p: 'O que é o preço de equilíbrio?', o: ['Onde a quantidade demandada iguala a ofertada', 'O preço mais alto possível', 'O preço que o governo sempre fixa', 'O preço de custo'], c: 0 },
        { p: 'Se o preço está abaixo do equilíbrio, há…', o: ['Escassez', 'Excesso de oferta', 'Equilíbrio', 'Inflação com certeza'], c: 0 },
        { p: 'O que provoca um preço máximo fixado abaixo do equilíbrio?', o: ['Escassez', 'Sobra de produto', 'Mais oferta', 'Nada'], c: 0 },
        { p: 'Se um produto vira moda e sua demanda sobe, seu preço tende a…', o: ['Subir', 'Cair', 'Ficar sempre igual', 'Virar zero'], c: 0 },
        { p: 'O que a economia estuda?', o: ['Como usar recursos escassos para satisfazer necessidades', 'Só o dinheiro dos bancos', 'Só a bolsa de valores', 'As rochas e os minerais'], c: 0 },
      ],
    },
    'soc-macro': {
      titulo: 'PIB, inflação e emprego',
      teoria: [
        'A macroeconomia olha para a economia de um país inteiro. O produto interno bruto (PIB) é o valor de todos os bens e serviços finais produzidos em um ano; dividido pela população, dá o PIB per capita, útil para comparar países, embora não meça como a riqueza é distribuída nem o bem-estar.',
        'A inflação é a alta geral dos preços: com o mesmo dinheiro se compram menos coisas. Ela é medida com o índice de preços de uma cesta de produtos. Uma inflação baixa e estável é considerada saudável; uma muito alta empobrece, sobretudo quem vive de um salário fixo.',
        'O desemprego conta as pessoas que procuram trabalho e não encontram. Os governos usam a política fiscal (impostos e gastos públicos) e os bancos centrais, a política monetária (taxas de juros): subir os juros encarece o crédito e costuma frear a inflação.',
      ],
      formula: 'inflação (%) = (preço novo − preço antigo) / preço antigo · 100',
      ejemplo: {
        enunciado: 'Uma cesta custava 500 e, um ano depois, custa 530. Qual foi a inflação?',
        pasos: [{ texto: 'Subiu $530 − 500 = 30$.' }, { texto: '$30 / 500 · 100 = 6$ %.' }],
      },
      preguntas: [
        { p: 'O que o PIB mede?', o: ['O valor dos bens e serviços finais produzidos em um ano', 'O número de habitantes', 'A dívida das famílias', 'O preço do petróleo'], c: 0 },
        { p: 'O que é o PIB per capita?', o: ['O PIB dividido pela população', 'O PIB de uma cidade', 'O salário mínimo', 'Os impostos por pessoa'], c: 0 },
        { p: 'O que o PIB per capita não mede bem?', o: ['Como a riqueza é distribuída', 'A produção total', 'O tamanho da economia', 'O valor do que é produzido'], c: 0 },
        { p: 'O que é inflação?', o: ['A alta geral dos preços', 'A queda dos salários', 'O aumento da população', 'Um tipo de imposto'], c: 0 },
        { p: 'Quem é mais prejudicado por uma inflação alta?', o: ['Quem vive de um salário fixo', 'Ninguém', 'Só os bancos', 'Só os turistas'], c: 0 },
        { p: 'O que é política fiscal?', o: ['Os impostos e os gastos públicos', 'As decisões da polícia', 'As leis de trânsito', 'O controle das fronteiras'], c: 0 },
        { p: 'O que um banco central costuma fazer para frear a inflação?', o: ['Subir as taxas de juros', 'Imprimir mais dinheiro', 'Baixar todos os impostos', 'Fechar o comércio'], c: 0 },
        { p: 'Quem conta como desempregado?', o: ['Quem procura trabalho e não encontra', 'Qualquer pessoa sem salário', 'Os estudantes', 'Os aposentados'], c: 0 },
      ],
    },
    'soc-comercio': {
      titulo: 'Comércio e globalização',
      teoria: [
        'Os países fazem comércio porque ninguém produz bem tudo. Adam Smith defendeu a especialização e David Ricardo explicou a vantagem comparativa: vale a pena produzir aquilo em que seu custo de oportunidade é menor e trocar o resto, mesmo que outro seja melhor em tudo.',
        'As exportações são o que um país vende para fora, e as importações, o que ele compra. As tarifas de importação são impostos sobre as importações: encarecem o que vem de fora e protegem os produtores locais, mas aumentam os preços para os consumidores. A balança comercial compara exportações e importações.',
        'A globalização é a conexão crescente entre as economias do mundo. Um celular é projetado em um país, suas peças são fabricadas em outros e ele é montado em mais outro: é uma cadeia global de valor. Ela traz produtos mais baratos e crescimento, mas também dependência entre países e desafios para alguns setores.',
      ],
      ejemplo: {
        enunciado: 'Um país impõe uma tarifa de 20 % sobre os carros importados. Que efeitos você espera?',
        pasos: [{ texto: 'Os carros estrangeiros ficam mais caros, o que favorece os fabricantes locais.' }, { texto: 'Os consumidores pagam mais e têm menos opções baratas para escolher.' }],
      },
      preguntas: [
        { p: 'Por que os países fazem comércio?', o: ['Porque ninguém produz bem tudo', 'Por obrigação da ONU', 'Só pelo turismo', 'Eles não fazem comércio'], c: 0 },
        { p: 'Quem explicou a vantagem comparativa?', o: ['David Ricardo', 'Karl Marx', 'Aristóteles', 'Newton'], c: 0 },
        { p: 'O que são exportações?', o: ['O que um país vende para o exterior', 'O que um país compra de fora', 'Os impostos internos', 'Os turistas que chegam'], c: 0 },
        { p: 'O que é uma tarifa de importação?', o: ['Um imposto sobre as importações', 'Um subsídio às exportações', 'Um tipo de moeda', 'Um tratado de paz'], c: 0 },
        { p: 'Quem normalmente é prejudicado por uma tarifa?', o: ['Os consumidores, que pagam mais', 'Os produtores locais', 'Ninguém', 'Só o governo'], c: 0 },
        { p: 'O que é a balança comercial?', o: ['A comparação entre exportações e importações', 'Uma balança de feira', 'O orçamento da família', 'O número de empresas'], c: 0 },
        { p: 'O que é uma cadeia global de valor?', o: ['A produção de um bem dividida entre vários países', 'Uma rede de lojas', 'Uma joia', 'Um banco internacional'], c: 0 },
        { p: 'O que Adam Smith defendeu?', o: ['A especialização e a troca', 'Que cada país produza tudo sozinho', 'Proibir o comércio', 'Acabar com o dinheiro'], c: 0 },
      ],
    },
    'soc-estado': {
      titulo: 'O Estado e o governo',
      teoria: [
        'Um Estado tem território, população e um governo com poder soberano: pode fazer leis, cobrar impostos e aplicar a justiça. Max Weber o definiu pelo monopólio do uso legítimo da força em seu território.',
        'Há diferentes formas de governo. Numa democracia, o poder vem dos cidadãos, que elegem seus representantes em eleições livres e periódicas; numa autocracia, o poder se concentra em uma pessoa ou grupo sem controles reais. Uma monarquia pode ser absoluta ou parlamentarista, e uma república tem um chefe de Estado eleito.',
        'Montesquieu propôs separar os poderes para que um controle o outro: o Legislativo faz as leis, o Executivo as aplica e governa, e o Judiciário julga se são cumpridas. A Constituição é a lei suprema que organiza o Estado e reconhece os direitos.',
      ],
      ejemplo: {
        enunciado: 'Um tribunal anula uma lei porque ela contradiz a Constituição. Que princípio está funcionando?',
        pasos: [{ texto: 'O Poder Judiciário controla o que o Legislativo fez.' }, { texto: 'É a separação dos poderes, com a Constituição como lei suprema.' }],
      },
      preguntas: [
        { p: 'Que elementos um Estado tem?', o: ['Território, população e um governo soberano', 'Só uma bandeira', 'Só um exército', 'Só uma capital'], c: 0 },
        { p: 'Como Weber definiu o Estado?', o: ['Pelo monopólio do uso legítimo da força', 'Pela sua riqueza', 'Pelo seu idioma', 'Pela sua religião'], c: 0 },
        { p: 'Numa democracia, de onde vem o poder?', o: ['Dos cidadãos', 'De uma única família', 'Do exército', 'Dos bancos'], c: 0 },
        { p: 'Quem propôs a separação dos poderes?', o: ['Montesquieu', 'Adam Smith', 'Malinowski', 'Wegener'], c: 0 },
        { p: 'O que faz o Poder Legislativo?', o: ['Faz as leis', 'Julga os crimes', 'Comanda o exército sozinho', 'Cobra as multas de trânsito'], c: 0 },
        { p: 'O que faz o Poder Judiciário?', o: ['Julga se as leis são cumpridas', 'Faz as leis', 'Governa o dia a dia', 'Organiza sempre as eleições'], c: 0 },
        { p: 'O que é a Constituição?', o: ['A lei suprema que organiza o Estado', 'Um regulamento escolar', 'Um contrato de trabalho', 'O hino nacional'], c: 0 },
        { p: 'O que distingue uma república?', o: ['Seu chefe de Estado é eleito', 'Sempre tem um rei', 'Não tem leis', 'Não tem governo'], c: 0 },
      ],
    },
    'soc-derechos': {
      titulo: 'Direitos humanos e cidadania',
      teoria: [
        'Os direitos humanos são aqueles que toda pessoa tem pelo simples fato de ser pessoa, sem distinção de origem, sexo, religião ou opinião. São universais, inalienáveis (não podem ser tirados nem vendidos) e indivisíveis. A Declaração Universal dos Direitos Humanos foi aprovada pela ONU em 1948.',
        'Costumam ser agrupados em civis e políticos (vida, liberdade de expressão, voto, julgamento justo) e econômicos, sociais e culturais (educação, saúde, trabalho, moradia). Mais recentemente, fala-se também de direitos coletivos, como o direito a um meio ambiente saudável.',
        'A cidadania é o pertencimento a uma comunidade política com direitos e deveres: votar, pagar impostos, cumprir as leis, participar. Os direitos são protegidos por tribunais, defensorias públicas e organismos internacionais, e se ampliam com a participação da sociedade.',
      ],
      ejemplo: {
        enunciado: 'Uma pessoa é presa e condenada sem julgamento nem advogado. Que direito é violado?',
        pasos: [{ texto: 'Toda pessoa acusada tem o direito de se defender diante de um tribunal independente.' }, { texto: 'É violado o direito a um julgamento justo, um direito civil reconhecido na Declaração Universal.' }],
      },
      preguntas: [
        { p: 'Quem tem direitos humanos?', o: ['Toda pessoa, pelo simples fato de ser pessoa', 'Só os cidadãos de um país', 'Só os adultos', 'Só quem paga impostos'], c: 0 },
        { p: 'Quando foi aprovada a Declaração Universal dos Direitos Humanos?', o: ['Em 1948', 'Em 1789', 'Em 1918', 'Em 2000'], c: 0 },
        { p: 'O que significa dizer que os direitos são inalienáveis?', o: ['Que não podem ser tirados nem vendidos', 'Que são só para estrangeiros', 'Que mudam todo ano', 'Que podem ser comprados'], c: 0 },
        { p: 'Qual é um direito civil e político?', o: ['A liberdade de expressão', 'A moradia', 'A saúde', 'As férias remuneradas'], c: 0 },
        { p: 'Qual é um direito econômico, social ou cultural?', o: ['A educação', 'O voto', 'O julgamento justo', 'A liberdade de reunião'], c: 0 },
        { p: 'O que é cidadania?', o: ['Pertencer a uma comunidade política com direitos e deveres', 'Morar numa cidade', 'Ter passaporte para viajar', 'Pagar o transporte público'], c: 0 },
        { p: 'Qual é um dever do cidadão?', o: ['Cumprir as leis', 'Ter carro', 'Viajar para o exterior', 'Usar redes sociais'], c: 0 },
        { p: 'Quem protege os direitos quando eles são violados?', o: ['Tribunais, defensorias e organismos internacionais', 'Ninguém', 'Só a mídia', 'As empresas'], c: 0 },
      ],
    },
    'soc-mundo': {
      titulo: 'Relações internacionais',
      teoria: [
        'As relações internacionais estudam como os Estados e outros atores se relacionam: organismos internacionais, empresas e organizações da sociedade civil. A Paz de Vestfália, de 1648, costuma ser tomada como a origem do sistema de Estados soberanos que se reconhecem como iguais.',
        'A diplomacia resolve diferenças por meio da negociação, com embaixadas e tratados. Depois da Segunda Guerra Mundial, em 1945, foi fundada a Organização das Nações Unidas (ONU) para manter a paz e promover a cooperação; seu Conselho de Segurança tem cinco membros permanentes com direito a veto.',
        'Há também organismos regionais e temáticos: a União Europeia, a União Africana, a Organização Mundial do Comércio ou a Organização Mundial da Saúde. Os grandes desafios (o clima, as pandemias, as migrações) não cabem numa fronteira e exigem cooperação, como o Acordo de Paris sobre o clima.',
      ],
      ejemplo: {
        enunciado: 'Dois países disputam uma fronteira e aceitam que um tribunal internacional decida. Que caminho eles escolhem?',
        pasos: [{ texto: 'Eles abrem mão da força e buscam uma solução de acordo com o direito internacional.' }, { texto: 'É um caminho pacífico, como o que oferece a Corte Internacional de Justiça da ONU.' }],
      },
      preguntas: [
        { p: 'Que tratado é tomado como origem do sistema de Estados soberanos?', o: ['A Paz de Vestfália', 'O Acordo de Paris', 'A Magna Carta', 'O Tratado de Maastricht'], c: 0 },
        { p: 'Quando a ONU foi fundada?', o: ['Em 1945', 'Em 1918', 'Em 1648', 'Em 1989'], c: 0 },
        { p: 'Para que a ONU foi fundada?', o: ['Para manter a paz e promover a cooperação', 'Para governar todos os países', 'Para organizar os Jogos Olímpicos', 'Para emitir uma moeda mundial'], c: 0 },
        { p: 'Quantos membros permanentes tem o Conselho de Segurança?', o: ['Cinco', 'Dez', 'Um', 'Todos os países'], c: 0 },
        { p: 'O que é diplomacia?', o: ['Resolver diferenças negociando', 'Declarar guerra', 'Fechar fronteiras', 'Aumentar tarifas'], c: 0 },
        { p: 'Que organismo cuida do comércio mundial?', o: ['A Organização Mundial do Comércio', 'A Organização Mundial da Saúde', 'A UNESCO', 'A FIFA'], c: 0 },
        { p: 'Por que os desafios globais exigem cooperação?', o: ['Porque não cabem numa única fronteira', 'Porque está na moda', 'Porque são pequenos', 'Eles não exigem'], c: 0 },
        { p: 'Do que trata o Acordo de Paris?', o: ['Da mudança climática', 'Do comércio de vinho', 'Da Revolução Francesa', 'Do futebol'], c: 0 },
      ],
      fechas: [
        { t: 'Paz de Vestfália', a: 1648 },
        { t: 'Constituição dos Estados Unidos', a: 1787 },
        { t: 'Declaração dos Direitos do Homem e do Cidadão', a: 1789 },
        { t: 'Fundação da ONU', a: 1945 },
        { t: 'Declaração Universal dos Direitos Humanos', a: 1948 },
        { t: 'Tratado de Maastricht (União Europeia)', a: 1992 },
        { t: 'Criação da Organização Mundial do Comércio', a: 1995 },
        { t: 'Acordo de Paris sobre o clima', a: 2015 },
      ],
    },
  },
  guias: {
    sociedad: {
      intro: 'Como nos organizamos em sociedade, o que é cultura e como mudam a população, as migrações e as cidades.',
      errores: [
        'Achar que a cultura é herdada nos genes: ela é aprendida.',
        'Julgar outros costumes como «estranhos» sem entender o contexto.',
        'Confundir crescimento vegetativo (nascimentos menos óbitos) com crescimento total, que soma as migrações.',
      ],
      consejo: 'Pense em três papéis que você tem hoje e no que se espera de você em cada um.',
    },
    economia: {
      intro: 'Como decidimos com recursos escassos, como os preços se formam e o que medem o PIB, a inflação e o comércio entre países.',
      errores: [
        'Esquecer o custo de oportunidade: escolher algo é sempre abrir mão de outra coisa.',
        'Confundir a alta de UM preço com a inflação, que é a alta geral.',
        'Tomar o PIB per capita como medida do bem-estar de todos: ele não diz como a riqueza é distribuída.',
      ],
      consejo: 'Para achar o equilíbrio, iguale a demanda e a oferta e isole P.',
    },
    politica: {
      intro: 'O que é o Estado, como o poder é dividido, que direitos temos e como os países se relacionam.',
      errores: [
        'Confundir Estado com governo: o governo muda, o Estado permanece.',
        'Pensar que os direitos humanos são só para os cidadãos de um país: são de toda pessoa.',
        'Achar que a ONU é um governo mundial: ela coordena Estados soberanos.',
      ],
      consejo: 'Procure a Constituição do seu país e veja como ela divide os três poderes.',
    },
  },
}
