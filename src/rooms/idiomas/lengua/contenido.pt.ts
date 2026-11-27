import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    palabras: 'As palavras e a oração',
    literatura: 'Literatura',
    comunicacion: 'Comunicação e argumentação',
  },
  lecciones: {
    'len-categorias': {
      titulo: 'As classes de palavras',
      teoria: [
        'As palavras se agrupam em classes conforme o que fazem na oração. O substantivo nomeia seres, coisas ou ideias (cachorro, cidade, alegria); o verbo expressa ações, estados ou processos (correr, ser, crescer); o adjetivo diz como é um substantivo (alto, vermelho, gentil).',
        'O advérbio modifica um verbo, um adjetivo ou outro advérbio e costuma indicar modo, tempo, lugar ou intensidade (rápido, ontem, aqui, muito). O pronome substitui um substantivo para não repeti-lo (ela, nós, isto).',
        'As preposições (em, com, de) e as conjunções (e, mas, porque) ligam palavras e orações. Uma mesma palavra pode mudar de classe conforme o uso: em “o cantar dos pássaros”, um verbo funciona como substantivo.',
      ],
      ejemplo: {
        enunciado: 'Em “A menina curiosa leu rapidamente um livro”, qual é a classe de cada palavra?',
        pasos: [
          { texto: '“menina” e “livro” são substantivos; “curiosa” é um adjetivo que diz como é a menina.' },
          { texto: '“leu” é o verbo e “rapidamente”, um advérbio de modo; “a” e “um” são artigos.' },
        ],
      },
      preguntas: [
        { p: 'Que classe de palavra nomeia seres, coisas ou ideias?', o: ['O substantivo', 'O verbo', 'O advérbio', 'A preposição'], c: 0 },
        { p: 'O que o verbo expressa?', o: ['Ações, estados ou processos', 'Como é um objeto', 'Um lugar exato', 'A ligação entre duas orações'], c: 0 },
        { p: 'Em “uma casa enorme”, o que é “enorme”?', o: ['Um adjetivo', 'Um verbo', 'Um pronome', 'Uma conjunção'], c: 0 },
        { p: 'O que faz um pronome?', o: ['Substitui um substantivo', 'Descreve uma ação', 'Liga duas orações', 'Indica uma quantidade exata'], c: 0 },
        { p: 'Em “corre muito depressa”, o que é “muito”?', o: ['Um advérbio', 'Um substantivo', 'Um adjetivo', 'Um verbo'], c: 0, x: '“muito” modifica outro advérbio (“depressa”): só um advérbio faz isso.' },
        { p: 'Para que servem conjunções como “e”, “mas” ou “porque”?', o: ['Para ligar palavras ou orações', 'Para nomear objetos', 'Para expressar ações', 'Para indicar um lugar'], c: 0 },
        { p: 'Qual destas palavras é um substantivo abstrato?', o: ['Alegria', 'Mesa', 'Correr', 'Azul'], c: 0, x: 'Nomeia uma ideia ou um sentimento, algo que não se pode tocar.' },
        { p: 'Uma palavra pode mudar de classe conforme o uso?', o: ['Sim, por exemplo um verbo que funciona como substantivo', 'Não, nunca', 'Só na poesia', 'Só os números'], c: 0 },
      ],
    },
    'len-oracion': {
      titulo: 'A oração: sujeito e predicado',
      teoria: [
        'A oração é a unidade mínima com sentido completo. Na maioria das vezes tem duas partes: o sujeito, de quem se diz algo, e o predicado, o que se diz dele. O núcleo do predicado é o verbo, e o sujeito concorda com ele em número e pessoa.',
        'O predicado se completa com complementos e adjuntos: o objeto direto recebe a ação (“comprei pão”), o objeto indireto indica a quem ou para quem ela se dirige (“dei um livro à Ana”) e os adjuntos adverbiais dizem quando, onde, como ou por quê (“ontem”, “em casa”).',
        'O período simples tem um só verbo; o composto, dois ou mais, ligados por conjunções ou sinais de pontuação. O português permite omitir o sujeito quando ele se entende pela terminação do verbo — é o sujeito oculto: “Chegamos tarde”.',
      ],
      ejemplo: {
        enunciado: 'Analise: “Meu irmão enviou uma carta à avó na segunda-feira”.',
        pasos: [
          { texto: 'Sujeito: “Meu irmão”. Predicado: todo o resto, com o verbo “enviou” como núcleo.' },
          { texto: 'Objeto direto: “uma carta”; objeto indireto: “à avó”; adjunto adverbial de tempo: “na segunda-feira”.' },
        ],
      },
      preguntas: [
        { p: 'O que é o sujeito de uma oração?', o: ['De quem ou de que se diz algo', 'O que se diz do sujeito', 'O lugar da ação', 'O tempo verbal'], c: 0 },
        { p: 'Qual é o núcleo do predicado?', o: ['O verbo', 'O substantivo', 'O adjetivo', 'O artigo'], c: 0 },
        { p: 'Em “Comprei pão”, que função tem “pão”?', o: ['Objeto direto', 'Sujeito', 'Objeto indireto', 'Adjunto adverbial de lugar'], c: 0 },
        { p: 'O que os adjuntos adverbiais indicam?', o: ['Quando, onde, como ou por quê', 'Quem realiza a ação', 'Que objeto recebe a ação', 'O gênero da palavra'], c: 0 },
        { p: 'Em “Dei um presente ao Luís”, o que é “ao Luís”?', o: ['Objeto indireto', 'Objeto direto', 'Sujeito', 'Predicativo do sujeito'], c: 0 },
        { p: 'Quantos verbos tem um período simples?', o: ['Um', 'Nenhum', 'Dois', 'Três ou mais'], c: 0 },
        { p: 'Em “Chegamos tarde”, onde está o sujeito?', o: ['Está oculto e se entende pelo verbo: “nós”', 'É “tarde”', 'Não há oração', 'É “chegamos”'], c: 0 },
        { p: 'O sujeito e o verbo concordam em…', o: ['Número e pessoa', 'Cor e tamanho', 'Tempo e lugar', 'Comprimento'], c: 0 },
      ],
    },
    'len-significado': {
      titulo: 'O significado das palavras',
      teoria: [
        'A semântica estuda o significado. Os sinônimos significam o mesmo ou quase (começar, iniciar); os antônimos, o contrário (frio, quente). Uma palavra polissêmica tem vários significados relacionados (“banco” para sentar e para guardar dinheiro), e duas homônimas soam igual sem ter relação entre si.',
        'A denotação é o significado objetivo de uma palavra; a conotação, o que ela sugere ou evoca. “Casa” e “lar” denotam quase o mesmo, mas “lar” conota aconchego e família.',
        'A pragmática estuda o significado no contexto. “Você tem horas?” não pergunta se você possui um relógio: pede as horas. A ironia diz o contrário do que se pensa, e só se entende pelo contexto e pelo tom.',
      ],
      ejemplo: {
        enunciado: 'Alguém chega encharcado e diz: “Que dia lindo!”. O que isso significa?',
        pasos: [
          { texto: 'Ao pé da letra, elogia o dia, mas o contexto (está encharcado) o contradiz.' },
          { texto: 'É ironia: quer dizer que o dia está ruim. Quem explica isso é a pragmática, não o dicionário.' },
        ],
      },
      preguntas: [
        { p: 'O que são sinônimos?', o: ['Palavras de significado igual ou parecido', 'Palavras de significado oposto', 'Palavras que soam igual', 'Palavras de outro idioma'], c: 0 },
        { p: 'Qual é um antônimo de “abrir”?', o: ['Fechar', 'Destampar', 'Iniciar', 'Quebrar'], c: 0 },
        { p: 'Uma palavra com vários significados relacionados é…', o: ['Polissêmica', 'Sinônima', 'Antônima', 'Estrangeira'], c: 0 },
        { p: 'O que é a conotação?', o: ['O que uma palavra sugere ou evoca', 'Seu significado de dicionário', 'Seu número de letras', 'Sua origem histórica'], c: 0 },
        { p: 'O que a pragmática estuda?', o: ['O significado no contexto', 'Os sons da língua', 'A ordem das palavras', 'A ortografia'], c: 0 },
        { p: 'Diante de “Me passa o sal?”, o que se espera?', o: ['Que você passe o sal, não que responda “sim, posso”', 'Que você explique o que é o sal', 'Que diga se gosta de sal', 'Nada'], c: 0, x: 'É um pedido em forma de pergunta: o sentido vem do contexto.' },
        { p: 'Dizer o contrário do que se pensa, para que se entenda, é…', o: ['Ironia', 'Sinonímia', 'Definição', 'Tradução'], c: 0 },
        { p: '“Casa” e “lar” se diferenciam sobretudo na…', o: ['Conotação', 'Denotação', 'Classe gramatical', 'Número'], c: 0 },
      ],
    },
    'len-generos': {
      titulo: 'Os gêneros literários',
      teoria: [
        'Tradicionalmente, a literatura se divide em três grandes gêneros. O narrativo conta uma história por meio de um narrador (romance, conto, epopeia); o lírico expressa sentimentos e emoções, quase sempre em verso (poema, ode, soneto); o dramático, ou teatro, apresenta a história pelo diálogo dos personagens para ser encenada.',
        'Hoje é comum acrescentar o ensaio: um texto em prosa em que o autor reflete sobre um tema com estilo pessoal. O verso se organiza em linhas com ritmo e às vezes rima; a prosa ocupa a linha inteira.',
        'Toda narrativa tem um narrador, que não é o autor. Ele pode contar em primeira pessoa, como protagonista ou testemunha, ou em terceira pessoa; o narrador onisciente sabe tudo, até o que os personagens pensam. A ordem dos fatos pode ser alterada com saltos para trás (analepse, ou flashback) ou para a frente.',
      ],
      ejemplo: {
        enunciado: 'Um texto começa assim: “Naquela manhã eu não sabia que minha vida ia mudar”. Qual é o gênero e qual é o narrador?',
        pasos: [
          { texto: 'Conta uma história: é narrativo.' },
          { texto: 'Usa “eu”, e quem conta vive os fatos: narrador em primeira pessoa, protagonista.' },
        ],
      },
      preguntas: [
        { p: 'Que gênero expressa sobretudo sentimentos, muitas vezes em verso?', o: ['O lírico', 'O narrativo', 'O dramático', 'O jornalístico'], c: 0 },
        { p: 'Que gênero é pensado para ser encenado?', o: ['O dramático, ou teatro', 'O lírico', 'O ensaio', 'O romance'], c: 0 },
        { p: 'O romance e o conto pertencem ao gênero…', o: ['Narrativo', 'Lírico', 'Dramático', 'Oratório'], c: 0 },
        { p: 'O que é um ensaio?', o: ['Um texto em prosa que reflete sobre um tema', 'Um poema de catorze versos', 'Uma peça de teatro curta', 'Uma notícia'], c: 0 },
        { p: 'O narrador é o mesmo que o autor?', o: ['Não, é uma voz criada pelo autor', 'Sim, sempre', 'Só nos romances', 'Só em primeira pessoa'], c: 0 },
        { p: 'O que o narrador onisciente sabe?', o: ['Tudo, até o que os personagens pensam', 'Só o que vê', 'Nada sobre o final', 'Só a própria vida'], c: 0 },
        { p: 'O que é uma analepse?', o: ['Um salto para trás no tempo da história', 'Uma rima', 'Um tipo de teatro', 'O final de um conto'], c: 0 },
        { p: 'O que distingue o verso da prosa?', o: ['Organiza-se em linhas com ritmo', 'É sempre mais longo', 'Não tem palavras', 'Só é usado em notícias'], c: 0 },
      ],
    },
    'len-figuras': {
      titulo: 'Figuras de linguagem',
      teoria: [
        'As figuras de linguagem usam a língua de forma especial para embelezá-la ou torná-la mais expressiva. A comparação, ou símile, relaciona duas coisas com um conectivo (“seus olhos são como o mar”); a metáfora as identifica sem conectivo (“seus olhos são o mar”).',
        'A personificação atribui qualidades humanas a coisas ou animais (“o vento sussurrava”); a hipérbole exagera (“já te falei mil vezes”); a anáfora repete palavras no início de vários versos ou frases para dar ritmo e ênfase.',
        'A aliteração repete sons; a antítese contrapõe ideias opostas (“é tão curto o amor e tão longo o esquecimento”). Elas não são só da poesia: aparecem na publicidade, nos discursos e na conversa do dia a dia.',
      ],
      ejemplo: {
        enunciado: 'Que figura há em “A cidade dormia sob a chuva”?',
        pasos: [
          { texto: 'Dormir é algo que os seres vivos fazem, não as cidades.' },
          { texto: 'Atribui-se uma ação humana a uma coisa: é uma personificação.' },
        ],
      },
      preguntas: [
        { p: '“Seus dentes são pérolas” é…', o: ['Uma metáfora', 'Uma comparação', 'Uma hipérbole', 'Uma anáfora'], c: 0 },
        { p: '“Rápido como um raio” é…', o: ['Uma comparação ou símile', 'Uma metáfora', 'Uma personificação', 'Uma antítese'], c: 0, x: 'Tem o conectivo “como”: compara sem identificar.' },
        { p: '“O sol sorria para nós” é…', o: ['Uma personificação', 'Uma hipérbole', 'Uma aliteração', 'Uma comparação'], c: 0 },
        { p: '“Estou morrendo de fome” é…', o: ['Uma hipérbole', 'Uma metáfora', 'Uma anáfora', 'Uma antítese'], c: 0 },
        { p: 'Repetir palavras no início de vários versos é…', o: ['Anáfora', 'Hipérbole', 'Símile', 'Ironia'], c: 0 },
        { p: 'O que é a antítese?', o: ['Contrapor ideias opostas', 'Exagerar', 'Repetir sons', 'Comparar com “como”'], c: 0 },
        { p: 'A repetição de sons para criar efeito se chama…', o: ['Aliteração', 'Metáfora', 'Personificação', 'Analepse'], c: 0 },
        { p: 'Onde aparecem as figuras de linguagem?', o: ['Na poesia, na publicidade e na fala do dia a dia', 'Só na poesia antiga', 'Só nos dicionários', 'Só no teatro'], c: 0 },
      ],
    },
    'len-clasicos': {
      titulo: 'Grandes obras da literatura',
      teoria: [
        'A literatura escrita mais antiga que conservamos é a Epopeia de Gilgamesh, da Mesopotâmia. Na Grécia antiga, a Ilíada e a Odisseia, atribuídas a Homero, fixaram os modelos da épica. No Japão, Murasaki Shikibu escreveu por volta do ano 1000 O Conto de Genji, muitas vezes considerado o primeiro romance.',
        'Na Idade Média, Dante compôs a Divina Comédia, uma viagem pelo inferno, pelo purgatório e pelo paraíso. No início do século XVII, Cervantes publicou Dom Quixote, base do romance moderno, e Shakespeare escreveu tragédias como Hamlet.',
        'O século XIX trouxe o grande romance realista (Jane Austen, Tolstói, Dostoiévski), e o século XX o renovou com novas técnicas: o monólogo interior ou o realismo mágico de Cem Anos de Solidão, de Gabriel García Márquez. Ler traduções abre as literaturas do mundo inteiro.',
      ],
      ejemplo: {
        enunciado: 'Por que se diz que Dom Quixote inaugura o romance moderno?',
        pasos: [
          { texto: 'Mistura a paródia dos romances de cavalaria com personagens complexos que mudam ao longo da obra.' },
          { texto: 'Brinca com o próprio ato de narrar e com diferentes pontos de vista, algo que os romances posteriores retomariam.' },
        ],
      },
      preguntas: [
        { p: 'Qual é a obra literária mais antiga que conservamos?', o: ['A Epopeia de Gilgamesh', 'A Ilíada', 'Dom Quixote', 'Hamlet'], c: 0 },
        { p: 'A quem se atribuem a Ilíada e a Odisseia?', o: ['A Homero', 'A Dante', 'A Cervantes', 'A Tolstói'], c: 0 },
        { p: 'Quem escreveu O Conto de Genji?', o: ['Murasaki Shikibu', 'Confúcio', 'Shakespeare', 'Jane Austen'], c: 0 },
        { p: 'Sobre o que é a Divina Comédia?', o: ['Uma viagem pelo inferno, pelo purgatório e pelo paraíso', 'As aventuras de um cavaleiro louco', 'A Guerra de Troia', 'Um príncipe que vinga o pai'], c: 0 },
        { p: 'Quem escreveu Dom Quixote?', o: ['Miguel de Cervantes', 'William Shakespeare', 'Dante Alighieri', 'Gabriel García Márquez'], c: 0 },
        { p: 'Hamlet é uma tragédia de…', o: ['William Shakespeare', 'Homero', 'Murasaki Shikibu', 'Fiódor Dostoiévski'], c: 0 },
        { p: 'Que corrente se associa a Cem Anos de Solidão?', o: ['O realismo mágico', 'O romantismo', 'A épica grega', 'O teatro do absurdo'], c: 0 },
        { p: 'Que tipo de romance dominou o século XIX?', o: ['O romance realista', 'O romance de cavalaria', 'A epopeia', 'A graphic novel'], c: 0 },
      ],
      fechas: [
        { t: 'Versão babilônica da Epopeia de Gilgamesh', a: -1800 },
        { t: 'A Ilíada', a: -750 },
        { t: 'O Conto de Genji', a: 1008 },
        { t: 'Divina Comédia', a: 1320 },
        { t: 'Hamlet', a: 1601 },
        { t: 'Dom Quixote (primeira parte)', a: 1605 },
        { t: 'Orgulho e Preconceito', a: 1813 },
        { t: 'Guerra e Paz', a: 1869 },
        { t: 'Cem Anos de Solidão', a: 1967 },
      ],
    },
    'len-textos': {
      titulo: 'Tipos de texto e registro',
      teoria: [
        'Conforme a intenção, os textos podem ser narrativos (contam fatos), descritivos (dizem como algo é), expositivos (informam ou explicam, como um livro didático), argumentativos (defendem uma opinião) e instrucionais (indicam passos, como uma receita).',
        'Um bom texto tem coerência, porque todas as suas partes giram em torno de um tema com sentido, e coesão, porque suas frases estão bem ligadas por conectivos (“além disso”, “no entanto”, “portanto”) e por pronomes que evitam repetições.',
        'O registro é o grau de formalidade: não escrevemos para um amigo do mesmo jeito que numa carta de candidatura a emprego. Adequar-se ao destinatário, ao propósito e à situação é tão importante quanto a ortografia.',
      ],
      ejemplo: {
        enunciado: 'Um texto diz: “Primeiro, preaqueça o forno; depois, misture a farinha com os ovos”. De que tipo ele é?',
        pasos: [
          { texto: 'Dá passos ordenados para fazer algo.' },
          { texto: 'É um texto instrucional; “primeiro” e “depois” são conectivos de ordem que lhe dão coesão.' },
        ],
      },
      preguntas: [
        { p: 'Um manual de instruções é um texto…', o: ['Instrucional', 'Narrativo', 'Lírico', 'Argumentativo'], c: 0 },
        { p: 'O que faz um texto argumentativo?', o: ['Defende uma opinião com razões', 'Conta um conto', 'Descreve uma paisagem', 'Dá os passos de uma receita'], c: 0 },
        { p: 'Um verbete de enciclopédia que explica a fotossíntese é…', o: ['Expositivo', 'Narrativo', 'Instrucional', 'Dramático'], c: 0 },
        { p: 'O que é a coesão de um texto?', o: ['Suas frases estarem bem ligadas', 'Ser muito longo', 'Ter título', 'Usar palavras difíceis'], c: 0 },
        { p: 'O que é a coerência?', o: ['Tudo girar em torno de um tema com sentido', 'Rimar', 'Não ter conectivos', 'Usar só frases curtas'], c: 0 },
        { p: 'Qual destes é um conectivo de oposição?', o: ['No entanto', 'Além disso', 'Primeiro', 'Por exemplo'], c: 0 },
        { p: 'O que é o registro?', o: ['O grau de formalidade da linguagem', 'Uma lista de palavras', 'O tamanho da letra', 'O idioma do texto'], c: 0 },
        { p: 'Que registro convém numa candidatura a emprego?', o: ['Formal', 'Informal e cheio de piadas', 'Com abreviações de chat', 'Tanto faz'], c: 0 },
      ],
    },
    'len-argumentar': {
      titulo: 'Argumentar e identificar falácias',
      teoria: [
        'Argumentar é defender uma ideia, a tese, com razões ou argumentos: dados, exemplos, a opinião de especialistas ou relações de causa e efeito. Um bom texto argumentativo apresenta a tese, sustenta-a, responde às objeções e termina com uma conclusão.',
        'Uma falácia é um raciocínio que parece válido, mas não é. O ataque pessoal (ad hominem) critica a pessoa em vez do argumento dela; o espantalho distorce a posição do outro para refutá-la com facilidade; o falso dilema apresenta só duas opções quando existem mais.',
        'Outras falácias frequentes: apelar para a maioria (“todo mundo faz”), para uma autoridade que não é especialista no assunto, ou a ladeira escorregadia, que dá como certa uma cadeia de consequências catastróficas sem provas. Reconhecê-las ajuda a debater e a não se deixar manipular.',
      ],
      ejemplo: {
        enunciado: '“Não ligue para a proposta de transporte dele: ele nem sabe se vestir.” Que falácia é essa?',
        pasos: [
          { texto: 'Não discute a proposta, e sim uma característica de quem a faz.' },
          { texto: 'É um ataque pessoal (ad hominem): o jeito de se vestir não diz nada sobre se a proposta é boa.' },
        ],
      },
      preguntas: [
        { p: 'O que é a tese de um texto argumentativo?', o: ['A ideia que se defende', 'O título', 'Sempre a primeira frase', 'Um dado numérico'], c: 0 },
        { p: 'O que é uma falácia?', o: ['Um raciocínio que parece válido, mas não é', 'Um dado falso', 'Uma figura de linguagem', 'Uma pergunta retórica'], c: 0 },
        { p: 'Criticar a pessoa em vez do argumento dela é…', o: ['Ad hominem', 'Espantalho', 'Falso dilema', 'Ladeira escorregadia'], c: 0 },
        { p: '“Ou você está comigo ou está contra mim” é…', o: ['Um falso dilema', 'Um ad hominem', 'Um apelo à autoridade', 'Um argumento válido'], c: 0 },
        { p: 'Distorcer a posição do outro para refutá-la facilmente é…', o: ['O espantalho', 'A ladeira escorregadia', 'A ironia', 'A anáfora'], c: 0 },
        { p: '“Se permitirmos isso, logo tudo vai virar um caos”, sem provas, é…', o: ['Ladeira escorregadia', 'Ad hominem', 'Espantalho', 'Comparação'], c: 0 },
        { p: '“Deve ser verdade porque muita gente acredita” apela para…', o: ['A maioria', 'A lógica', 'Os dados', 'A experiência própria'], c: 0 },
        { p: 'O que um bom argumentador faz com as objeções?', o: ['Responde a elas', 'Ignora', 'Ataca quem as faz', 'Muda de assunto'], c: 0 },
      ],
    },
    'len-noticias': {
      titulo: 'A notícia e o jornalismo',
      teoria: [
        'Uma notícia informa sobre um fato atual e relevante. Responde a seis perguntas básicas: o quê, quem, quando, onde, como e por quê. Tem uma manchete, um lide (o primeiro parágrafo, com o essencial) e um corpo com os detalhes.',
        'Segue a estrutura da pirâmide invertida: o mais importante vem primeiro e os detalhes depois, para que o leitor saiba o essencial mesmo que pare de ler. É preciso distinguir a informação (fatos verificáveis) da opinião (editoriais, colunas).',
        'O bom jornalismo confronta fontes e checa os dados. Diante de uma notícia duvidosa, vale ver quem a publica, a data, se outros veículos a confirmam e se a manchete corresponde ao conteúdo: manchetes sensacionalistas buscam cliques mais do que informar.',
      ],
      ejemplo: {
        enunciado: 'Você recebe uma mensagem alarmante, sem fonte, que pede “compartilhe já!”. O que você faz?',
        pasos: [
          { texto: 'Desconfie da urgência e da falta de fonte: são sinais típicos de desinformação.' },
          { texto: 'Procure o assunto em veículos confiáveis ou em agências de checagem antes de compartilhar.' },
        ],
      },
      preguntas: [
        { p: 'Que perguntas uma notícia responde?', o: ['O quê, quem, quando, onde, como e por quê', 'Só o quê e quando', 'Só a opinião do autor', 'Nenhuma em particular'], c: 0 },
        { p: 'O que é a pirâmide invertida?', o: ['Colocar o mais importante no início', 'Colocar a conclusão no início e o título no fim', 'Escrever em verso', 'Organizar em ordem alfabética'], c: 0 },
        { p: 'O que é o lide?', o: ['O primeiro parágrafo, com o essencial', 'A foto de capa', 'O nome do jornal', 'A última linha'], c: 0 },
        { p: 'Uma coluna assinada com a visão do autor é…', o: ['Um texto de opinião', 'Uma notícia', 'Um anúncio', 'Uma entrevista'], c: 0 },
        { p: 'O que um bom jornalista faz com os dados?', o: ['Checa e confronta as fontes', 'Inventa se faltarem', 'Copia o primeiro que vê', 'Exagera'], c: 0 },
        { p: 'O que é um sinal de possível desinformação?', o: ['Urgência para compartilhar e nenhuma fonte', 'Várias fontes que coincidem', 'Data e autor claros', 'Um tom sereno'], c: 0 },
        { p: 'O que as manchetes sensacionalistas buscam?', o: ['Cliques mais do que informar', 'Informar com precisão', 'Resumir bem o texto', 'Citar as fontes'], c: 0 },
        { p: 'Por que a pirâmide invertida ajuda o leitor?', o: ['Ele sabe o essencial mesmo que pare de ler', 'Ela o obriga a ler até o fim', 'Ela esconde o assunto', 'Ela conta o final por último'], c: 0 },
      ],
    },
  },
  guias: {
    palabras: {
      intro: 'As peças com que se constrói qualquer mensagem: classes de palavras, como se monta uma oração e como o significado muda conforme o contexto.',
      errores: [
        'Confundir o adjetivo (diz como algo é) com o advérbio (modifica um verbo ou um adjetivo).',
        'Procurar o sujeito sempre no início: ele pode vir depois do verbo ou estar oculto.',
        'Ler só o sentido literal: o contexto e o tom podem mudar o que se quer dizer.',
      ],
      consejo: 'Para achar o sujeito, mude o número do verbo: a palavra que muda junto com ele é o sujeito.',
    },
    literatura: {
      intro: 'Os gêneros, as figuras com que se escreve a literatura e algumas obras que vale a pena conhecer, de Gilgamesh ao século XX.',
      errores: [
        'Achar que o narrador é o autor: é uma voz que o autor inventa.',
        'Confundir a metáfora com a comparação: a comparação tem um conectivo como “como”.',
        'Acreditar que as figuras de linguagem só estão nos poemas: estão também em anúncios e discursos.',
      ],
      consejo: 'Quando ler, sublinhe uma figura de linguagem por página e pense em que efeito ela busca.',
    },
    comunicacion: {
      intro: 'Como escrever com um propósito claro, defender uma ideia sem truques e ler as notícias com olhar crítico.',
      errores: [
        'Escrever do mesmo jeito em qualquer situação: o registro deve se adaptar ao destinatário.',
        'Atacar a pessoa em vez de responder ao argumento dela.',
        'Compartilhar uma notícia pela manchete sem lê-la nem checar a fonte.',
      ],
      consejo: 'Antes de compartilhar algo, pergunte-se: quem diz, quando, e outra fonte confirma?',
    },
  },
}
