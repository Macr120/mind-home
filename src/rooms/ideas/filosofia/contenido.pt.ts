import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    preguntas: 'As grandes perguntas',
    conocer: 'Conhecer e raciocinar',
    etica: 'Ética e sociedade',
  },
  lecciones: {
    'fil-que-es': {
      titulo: 'O que é a filosofia?',
      teoria: [
        'Filosofia significa “amor à sabedoria”. Ela nasceu quando, em vez de explicar o mundo com mitos, alguns pensadores começaram a buscar razões: na Grécia, por volta do século VI a.C., Tales de Mileto propôs que tudo vinha da água. Na mesma época, Confúcio na China e o Buda na Índia refletiam sobre como viver.',
        'Sócrates não escreveu nada, mas mudou a forma de pensar: perguntava e voltava a perguntar até mostrar que aquilo que achávamos saber não estava claro (método socrático). “Só sei que nada sei” resume seu ponto de partida. Seu discípulo Platão fundou a Academia, e Aristóteles, aluno de Platão, o Liceu.',
        'A filosofia se divide em áreas: a metafísica pergunta o que existe; a epistemologia, o que podemos conhecer; a lógica, como raciocinar bem; a ética, como devemos agir; a estética, o que é a beleza; e a filosofia política, como organizar a sociedade.',
      ],
      ejemplo: {
        enunciado: 'Alguém diz: “Ser corajoso é não ter medo”. Como Sócrates responderia?',
        pasos: [
          { texto: 'Com uma pergunta: “E quem não sente medo porque não vê o perigo é corajoso ou imprudente?”.' },
          { texto: 'A definição se mostra incompleta e precisa ser refinada: talvez corajoso seja quem age bem APESAR do medo.' },
        ],
      },
      preguntas: [
        { p: 'O que significa “filosofia”?', o: ['Amor à sabedoria', 'Ciência dos números', 'Estudo dos deuses', 'Arte de falar'], c: 0 },
        { p: 'O que caracteriza o método socrático?', o: ['Perguntar para examinar o que achamos saber', 'Escrever tratados longos', 'Fazer experimentos de laboratório', 'Repetir o que dizem os sábios'], c: 0 },
        { p: 'Quem fundou a Academia?', o: ['Platão', 'Sócrates', 'Tales', 'Confúcio'], c: 0 },
        { p: 'Quem foi aluno de Platão e fundou o Liceu?', o: ['Aristóteles', 'Sócrates', 'Descartes', 'Kant'], c: 0 },
        { p: 'Que área da filosofia estuda como devemos agir?', o: ['A ética', 'A lógica', 'A estética', 'A metafísica'], c: 0 },
        { p: 'O que a epistemologia pergunta?', o: ['O que podemos conhecer e como', 'O que é o belo', 'Como se governa um país', 'Qual é o tamanho do universo'], c: 0 },
        { p: 'O que mudou quando a filosofia nasceu na Grécia?', o: ['Passou-se a buscar razões em vez de mitos', 'Deixou-se de pensar na natureza', 'As perguntas foram proibidas', 'A escrita foi inventada'], c: 0 },
        { p: 'Que pensador chinês refletiu sobre a virtude e a sociedade no século VI a.C.?', o: ['Confúcio', 'Platão', 'Kant', 'Descartes'], c: 0 },
      ],
      fechas: [
        { t: 'Tales de Mileto prevê um eclipse', a: -585 },
        { t: 'Morre Sócrates', a: -399 },
        { t: 'Platão funda a Academia', a: -387 },
        { t: 'Aristóteles funda o Liceu', a: -335 },
        { t: 'Agostinho de Hipona escreve as Confissões', a: 397 },
        { t: 'Descartes publica o Discurso do método', a: 1637 },
        { t: 'Kant publica a Crítica da razão pura', a: 1781 },
        { t: 'Simone de Beauvoir publica O segundo sexo', a: 1949 },
        { t: 'Rawls publica Uma teoria da justiça', a: 1971 },
      ],
    },
    'fil-mente': {
      titulo: 'A mente e a consciência',
      teoria: [
        'O problema mente-corpo pergunta como os pensamentos e sentimentos se relacionam com o corpo e o cérebro. René Descartes defendeu o dualismo: a mente e o corpo seriam duas substâncias distintas, uma que pensa e outra que ocupa espaço.',
        'O materialismo (ou fisicalismo) sustenta que a mente é o que o cérebro faz: não há nada além da matéria. O funcionalismo define os estados mentais pelo que fazem, não pelo que são feitos, e por isso deixa aberta a possibilidade de uma máquina pensar.',
        'O “problema difícil” da consciência pergunta por que existe a experiência subjetiva, “como é” ver a cor vermelha. Alan Turing propôs julgar se uma máquina pensa pela possibilidade de sua conversa ser indistinguível da de uma pessoa: o teste de Turing, que hoje volta ao debate com a inteligência artificial.',
      ],
      ejemplo: {
        enunciado: 'Um chatbot conversa como uma pessoa. Segundo o teste de Turing, ele pensa? O que um crítico objetaria?',
        pasos: [
          { texto: 'Para Turing, se não conseguimos distingui-lo de uma pessoa, temos o mesmo motivo para dizer que ele pensa.' },
          { texto: 'Um crítico responderia que imitar uma conversa não prova que haja compreensão nem experiência subjetiva.' },
        ],
      },
      preguntas: [
        { p: 'O que pergunta o problema mente-corpo?', o: ['Como a mente e o corpo se relacionam', 'Quanto pesa o cérebro', 'Por que sonhamos', 'Como se aprende um idioma'], c: 0 },
        { p: 'O que Descartes defendeu?', o: ['O dualismo: mente e corpo são substâncias distintas', 'Que a mente não existe', 'Que tudo é água', 'Que as máquinas pensam'], c: 0 },
        { p: 'O que o materialismo sustenta sobre a mente?', o: ['Que ela é o que o cérebro faz', 'Que é uma alma imortal', 'Que está fora do corpo', 'Que não pode ser estudada'], c: 0 },
        { p: 'Como o funcionalismo define um estado mental?', o: ['Pelo que ele faz, não pelo que é feito', 'Pelo peso', 'Pela cor', 'Pela idade da pessoa'], c: 0 },
        { p: 'O que é o “problema difícil” da consciência?', o: ['Por que existe a experiência subjetiva', 'Como memorizar mais rápido', 'Quantos neurônios existem', 'Por que esquecemos'], c: 0 },
        { p: 'O que propõe o teste de Turing?', o: ['Julgar se uma máquina pensa por sua conversa parecer humana', 'Medir a inteligência com números', 'Verificar se uma máquina sente dor', 'Contar as palavras de um texto'], c: 0 },
        { p: 'Que teoria deixa aberta a possibilidade de uma máquina ter mente?', o: ['O funcionalismo', 'O dualismo de substâncias', 'O mito', 'Nenhuma'], c: 0 },
        { p: 'Que crítica se faz ao teste de Turing?', o: ['Imitar uma conversa não prova compreensão', 'É difícil demais de aplicar', 'Só vale para animais', 'Não usa perguntas'], c: 0 },
      ],
    },
    'fil-libertad': {
      titulo: 'Liberdade e determinismo',
      teoria: [
        'O determinismo sustenta que tudo o que acontece, inclusive nossas decisões, é causado pelo que aconteceu antes e pelas leis da natureza. Se for assim, poderíamos ter agido de outra forma?',
        'Os libertaristas acreditam que somos realmente livres e que o determinismo é falso, pelo menos em nossas decisões. Os compatibilistas, como David Hume, sustentam que liberdade e determinismo não se chocam: você é livre se age de acordo com seus próprios desejos e ninguém o obriga, mesmo que esses desejos tenham causas.',
        'O existencialismo, com Jean-Paul Sartre, colocou a liberdade no centro: “estamos condenados a ser livres”, porque até não escolher é escolher, e somos responsáveis pelo que fazemos de nós mesmos. A questão importa na vida real: dela depende como entendemos a responsabilidade e a punição.',
      ],
      ejemplo: {
        enunciado: 'Ana escolhe chá em vez de café porque está com vontade. Sua escolha tem causas (gostos, hábitos). Ela é livre?',
        pasos: [
          { texto: 'Um compatibilista diria que sim: ela age de acordo com seu próprio desejo e ninguém a obriga.' },
          { texto: 'Um determinista estrito responderia que, dadas as causas, ela não poderia escolher outra coisa; um libertarista, que poderia.' },
        ],
      },
      preguntas: [
        { p: 'O que o determinismo sustenta?', o: ['Que tudo, inclusive as decisões, tem causas anteriores', 'Que tudo acontece por acaso', 'Que somos totalmente livres', 'Que o futuro não existe'], c: 0 },
        { p: 'O que os compatibilistas afirmam?', o: ['Que liberdade e determinismo podem conviver', 'Que ninguém é livre', 'Que tudo é acaso', 'Que as leis da natureza não existem'], c: 0 },
        { p: 'Que filósofo é um compatibilista clássico?', o: ['David Hume', 'Platão', 'Tales', 'Confúcio'], c: 0 },
        { p: 'O que os libertaristas acreditam sobre a liberdade?', o: ['Que somos realmente livres e o determinismo é falso', 'Que ela não existe', 'Que só os reis são livres', 'Que depende do dinheiro'], c: 0 },
        { p: '“Estamos condenados a ser livres” é uma ideia de…', o: ['Sartre', 'Aristóteles', 'Hume', 'Descartes'], c: 0 },
        { p: 'Para um compatibilista, quando você é livre?', o: ['Quando age de acordo com seus desejos sem ser obrigado', 'Nunca', 'Só se seus atos não tiverem causa', 'Só quando dorme'], c: 0 },
        { p: 'Por que o debate sobre a liberdade importa?', o: ['Afeta como entendemos a responsabilidade', 'Não tem nenhuma consequência', 'Só importa na matemática', 'Só afeta o clima'], c: 0 },
        { p: 'Segundo Sartre, não escolher é…', o: ['Também uma escolha', 'Uma forma de não ser responsável', 'Impossível', 'O mais livre'], c: 0 },
      ],
    },
    'fil-logica': {
      titulo: 'Raciocinar bem: lógica',
      teoria: [
        'Um argumento tem premissas (as razões) e uma conclusão. Num argumento dedutivo, se as premissas são verdadeiras, a conclusão também tem de ser: “Todos os humanos são mortais; Sócrates é humano; logo, Sócrates é mortal”. Esse esquema se chama silogismo e foi estudado por Aristóteles.',
        'Um argumento é válido se sua forma garante a conclusão, mesmo que as premissas sejam falsas: “todos os peixes voam; Nemo é um peixe; logo, Nemo voa” é válido, mas falso. Ele é sólido quando, além disso, as premissas são verdadeiras.',
        'A indução generaliza a partir de casos: “todos os cisnes que vi são brancos, logo todos são”. É útil, mas não dá certeza: na Austrália há cisnes negros. Muitas ciências raciocinam assim, sempre abertas a se corrigir.',
      ],
      ejemplo: {
        enunciado: '“Se chove, o chão fica molhado. O chão está molhado. Logo, choveu.” É válido?',
        pasos: [
          { texto: 'Não: o chão pode estar molhado por outra causa, como um irrigador.' },
          { texto: 'É a falácia da afirmação do consequente. O válido seria: “chove, logo o chão fica molhado”.' },
        ],
      },
      preguntas: [
        { p: 'O que são as premissas de um argumento?', o: ['As razões que apoiam a conclusão', 'A conclusão', 'O título', 'As perguntas'], c: 0 },
        { p: 'Num argumento dedutivo válido com premissas verdadeiras, a conclusão é…', o: ['Necessariamente verdadeira', 'Provavelmente falsa', 'Sempre duvidosa', 'Irrelevante'], c: 0 },
        { p: 'Quem estudou o silogismo?', o: ['Aristóteles', 'Sartre', 'Hume', 'Rawls'], c: 0 },
        { p: '“Todos os peixes voam; Nemo é um peixe; logo, Nemo voa” é…', o: ['Válido, mas não sólido', 'Sólido', 'Inválido', 'Indutivo'], c: 0, x: 'A forma é correta (válido), mas uma premissa é falsa, então não é sólido.' },
        { p: 'O que é a indução?', o: ['Generalizar a partir de casos observados', 'Deduzir com certeza absoluta', 'Inventar premissas', 'Negar a conclusão'], c: 0 },
        { p: 'O que ensina o exemplo dos cisnes negros?', o: ['A indução não dá certeza', 'Todos os cisnes são brancos', 'A dedução sempre falha', 'Os cisnes não existem'], c: 0 },
        { p: '“Se chove, o chão fica molhado; está molhado; logo, choveu” é…', o: ['Uma falácia: afirmação do consequente', 'Um argumento válido', 'Um silogismo correto', 'Uma indução perfeita'], c: 0 },
        { p: 'Um argumento é sólido quando…', o: ['É válido e suas premissas são verdadeiras', 'É longo', 'Convence a maioria', 'Usa palavras técnicas'], c: 0 },
      ],
    },
    'fil-saber': {
      titulo: 'O que podemos saber?',
      teoria: [
        'Desde Platão, o conhecimento tem sido definido como crença verdadeira e justificada: não basta acertar por sorte, é preciso ter boas razões. A epistemologia estuda o que conta como uma boa razão.',
        'Os racionalistas, como Descartes, confiavam na razão: duvidando de tudo, ele chegou a algo indubitável, “penso, logo existo”. Os empiristas, como John Locke e David Hume, sustentavam que todo conhecimento vem da experiência: a mente começa como uma folha em branco.',
        'Immanuel Kant tentou unir as duas posições: o conhecimento começa com a experiência, mas a mente a organiza com suas próprias formas, como o espaço, o tempo e a causalidade. O ceticismo, por sua vez, nos lembra que podemos errar e que vale a pena rever nossas certezas.',
      ],
      ejemplo: {
        enunciado: 'Você olha para um relógio parado que, por acaso, marca a hora exata. Você sabe que horas são?',
        pasos: [
          { texto: 'Sua crença é verdadeira e parece justificada, porque você olhou um relógio.' },
          { texto: 'Mas você acertou por sorte: muitos filósofos diriam que isso não é conhecimento. Casos assim põem à prova a definição clássica.' },
        ],
      },
      preguntas: [
        { p: 'Como o conhecimento foi definido classicamente?', o: ['Crença verdadeira e justificada', 'Qualquer opinião', 'O que a maioria diz', 'O que se sente'], c: 0 },
        { p: '“Penso, logo existo” é de…', o: ['Descartes', 'Hume', 'Locke', 'Kant'], c: 0 },
        { p: 'O que os empiristas sustentam?', o: ['Que todo conhecimento vem da experiência', 'Que nascemos sabendo tudo', 'Que a razão não serve', 'Que nada existe'], c: 0 },
        { p: 'Em que os racionalistas confiavam?', o: ['Na razão', 'Só nos sentidos', 'Na tradição', 'No acaso'], c: 0 },
        { p: 'Que filósofo tentou unir racionalismo e empirismo?', o: ['Kant', 'Sócrates', 'Tales', 'Sartre'], c: 0 },
        { p: 'A imagem da mente como “folha em branco” é do…', o: ['Empirismo', 'Racionalismo', 'Existencialismo', 'Utilitarismo'], c: 0 },
        { p: 'O que o ceticismo traz?', o: ['Lembrar que podemos errar', 'Certeza absoluta', 'Rejeitar toda pergunta', 'Acreditar em tudo o que se ouve'], c: 0 },
        { p: 'Acertar a hora com um relógio parado mostra que…', o: ['Uma crença verdadeira pode não ser conhecimento', 'Os relógios não servem', 'Tudo é conhecimento', 'O tempo não existe'], c: 0 },
      ],
    },
    'fil-ciencia': {
      titulo: 'Filosofia da ciência',
      teoria: [
        'A filosofia da ciência pergunta o que torna uma teoria científica. Francis Bacon defendeu observar e experimentar em vez de confiar na autoridade: é a origem do método experimental.',
        'Karl Popper propôs o critério de falseabilidade: uma teoria é científica se puder ser demonstrada falsa por alguma observação. “Todos os metais se dilatam com o calor” é falseável; “algo misterioso guia nosso destino” não é. Para Popper, a ciência avança pondo suas teorias à prova e tentando refutá-las.',
        'Thomas Kuhn descreveu que a ciência trabalha dentro de um paradigma, um quadro compartilhado, até que as anomalias se acumulam e acontece uma revolução científica, como a passagem do modelo de Ptolomeu, com a Terra no centro, para o de Copérnico.',
      ],
      ejemplo: {
        enunciado: '“Esta pulseira melhora sua energia de formas que nenhum aparelho consegue medir.” É uma afirmação científica?',
        pasos: [
          { texto: 'Não há nenhuma observação possível que possa demonstrar que ela é falsa.' },
          { texto: 'Segundo Popper, ela não é falseável e, por isso, não é científica, mesmo que venha com palavras técnicas.' },
        ],
      },
      preguntas: [
        { p: 'O que é a falseabilidade segundo Popper?', o: ['Uma teoria poder ser demonstrada falsa por alguma observação', 'Uma teoria ser falsa', 'Ninguém entendê-la', 'Ser muito antiga'], c: 0 },
        { p: 'Qual destas afirmações é falseável?', o: ['Todos os metais se dilatam com o calor', 'Uma força invisível e indetectável nos guia', 'O destino está escrito', 'Tudo acontece por um motivo'], c: 0 },
        { p: 'O que é um paradigma para Kuhn?', o: ['Um quadro compartilhado dentro do qual a ciência trabalha', 'Um experimento fracassado', 'Uma lei física', 'Um livro didático'], c: 0 },
        { p: 'Que exemplo de revolução científica é clássico?', o: ['De Ptolomeu a Copérnico', 'Da roda à carroça', 'Do papel à tela', 'Do latim ao português'], c: 0 },
        { p: 'O que Francis Bacon defendeu?', o: ['Observar e experimentar em vez de confiar na autoridade', 'Confiar só nos antigos', 'Não fazer experimentos', 'Que a ciência é impossível'], c: 0 },
        { p: 'Para Popper, a ciência avança…', o: ['Tentando refutar suas teorias', 'Confirmando sempre o mesmo', 'Ignorando os dados', 'Por votação'], c: 0 },
        { p: 'O que provoca uma revolução científica segundo Kuhn?', o: ['O acúmulo de anomalias', 'Uma mudança de governo', 'A moda', 'O puro acaso'], c: 0 },
        { p: 'Uma afirmação que nenhuma observação poderia refutar é, segundo Popper…', o: ['Não científica', 'A mais científica', 'Sempre verdadeira', 'Uma lei'], c: 0 },
      ],
    },
    'fil-moral': {
      titulo: 'Teorias éticas',
      teoria: [
        'O utilitarismo, de Jeremy Bentham e John Stuart Mill, julga as ações por suas consequências: o correto é o que produz o maior bem-estar para o maior número de pessoas.',
        'A ética deontológica de Immanuel Kant julga as ações pelo dever, não pelos resultados. Seu imperativo categórico pede que você aja apenas segundo regras que poderia querer que todos seguissem, e que trate as pessoas sempre como fins, nunca apenas como meios.',
        'A ética das virtudes, de Aristóteles, pergunta que tipo de pessoa você quer ser: virtudes como a coragem ou a generosidade são um meio-termo entre dois extremos e se adquirem com a prática, em busca de uma vida plena (eudaimonia).',
      ],
      ejemplo: {
        enunciado: 'É certo mentir para um amigo para não magoá-lo? O que cada teoria diria?',
        pasos: [
          { texto: 'Um utilitarista pesaria as consequências: se a mentira evita um dano maior, poderia ser justificada.' },
          { texto: 'Kant diria que não: você não poderia querer que todos mentissem. Aristóteles buscaria o meio-termo entre a crueldade e o engano: dizer a verdade com tato.' },
        ],
      },
      preguntas: [
        { p: 'Como o utilitarismo julga as ações?', o: ['Por suas consequências', 'Só pela intenção', 'Pela tradição', 'Pela lei'], c: 0 },
        { p: 'Quem são autores utilitaristas?', o: ['Bentham e Mill', 'Platão e Sócrates', 'Kant e Descartes', 'Popper e Kuhn'], c: 0 },
        { p: 'Em que se baseia a ética de Kant?', o: ['No dever', 'No prazer', 'No resultado', 'Na maioria'], c: 0 },
        { p: 'Tratar as pessoas como fins e nunca apenas como meios é uma ideia de…', o: ['Kant', 'Bentham', 'Aristóteles', 'Hume'], c: 0 },
        { p: 'Para Aristóteles, a virtude é…', o: ['Um meio-termo entre dois extremos', 'Fazer sempre o que a lei diz', 'Buscar o máximo de prazer', 'Obedecer sem pensar'], c: 0 },
        { p: 'Como as virtudes se adquirem segundo Aristóteles?', o: ['Com a prática', 'Ao nascer', 'Lendo um livro', 'Por sorteio'], c: 0 },
        { p: 'A coragem é o meio-termo entre…', o: ['A covardia e a temeridade', 'A alegria e a tristeza', 'A riqueza e a pobreza', 'O dia e a noite'], c: 0 },
        { p: '“O maior bem-estar para o maior número” resume…', o: ['O utilitarismo', 'A deontologia', 'A ética das virtudes', 'O ceticismo'], c: 0 },
      ],
    },
    'fil-justicia': {
      titulo: 'Justiça e sociedade',
      teoria: [
        'As teorias do contrato social explicam o Estado como um acordo entre pessoas. Thomas Hobbes pensava que, sem Estado, a vida seria “solitária, pobre, brutal e curta”, e que aceitamos um poder forte em troca de segurança. John Locke defendeu direitos naturais à vida, à liberdade e à propriedade, que o governo deve proteger.',
        'Jean-Jacques Rousseau falou da “vontade geral”: as leis legítimas são as que o povo dá a si mesmo. Essas ideias inspiraram as revoluções e as democracias modernas.',
        'No século XX, John Rawls propôs o véu da ignorância: escolher as regras de uma sociedade sem saber que lugar você ocuparia nela (rico ou pobre, saudável ou doente). Assim, dizia ele, escolheríamos regras justas para todos. Robert Nozick, por outro lado, defendeu que o justo é respeitar a propriedade adquirida legitimamente.',
      ],
      ejemplo: {
        enunciado: 'Você precisa desenhar o sistema de saúde de um país sem saber se será rico ou pobre. O que faria?',
        pasos: [
          { texto: 'É o experimento do véu da ignorância de Rawls.' },
          { texto: 'Como você poderia ser pobre ou estar doente, provavelmente garantiria um atendimento mínimo para todos.' },
        ],
      },
      preguntas: [
        { p: 'O que o contrato social explica?', o: ['O Estado como um acordo entre pessoas', 'A origem do universo', 'Como se escreve um contrato de trabalho', 'A evolução das espécies'], c: 0 },
        { p: 'Segundo Hobbes, sem Estado a vida seria…', o: ['Solitária, pobre, brutal e curta', 'Feliz e pacífica', 'Igual à de agora', 'Mais justa'], c: 0 },
        { p: 'Que direitos naturais Locke defendeu?', o: ['Vida, liberdade e propriedade', 'Comida, roupa e casa', 'Apenas votar e ser votado', 'Nenhum'], c: 0 },
        { p: 'A quem se associa a “vontade geral”?', o: ['Rousseau', 'Hobbes', 'Kant', 'Popper'], c: 0 },
        { p: 'O que é o véu da ignorância de Rawls?', o: ['Escolher regras sem saber que lugar você ocupará', 'Não saber ler', 'Esconder as leis', 'Votar em segredo'], c: 0 },
        { p: 'O que Nozick defendeu em resposta a Rawls?', o: ['Que o justo é respeitar a propriedade adquirida legitimamente', 'Que tudo deve ser dividido igualmente', 'Que não é preciso Estado nem leis', 'Que o véu é obrigatório'], c: 0 },
        { p: 'O que as teorias do contrato social inspiraram?', o: ['As revoluções e democracias modernas', 'As monarquias absolutas medievais', 'A agricultura', 'A filosofia grega'], c: 0 },
        { p: 'Para Hobbes, aceitamos um poder forte em troca de…', o: ['Segurança', 'Riqueza', 'Diversão', 'Viagens'], c: 0 },
      ],
    },
    'fil-bioetica': {
      titulo: 'Bioética e ética aplicada',
      teoria: [
        'A bioética aplica a ética à medicina, à biologia e à tecnologia. Seus quatro princípios clássicos são: autonomia (respeitar as decisões de cada pessoa sobre o próprio corpo), beneficência (fazer o bem), não maleficência (não causar dano) e justiça (distribuir os recursos de forma equitativa).',
        'Da autonomia nasce o consentimento informado: antes de um tratamento ou de participar de uma pesquisa, a pessoa deve entender os riscos e aceitar livremente. Muitos dilemas surgem quando os princípios se chocam, por exemplo, quando o que alguém quer pode prejudicá-lo.',
        'A ética aplicada também estuda as novas tecnologias: a edição genética, a privacidade dos dados ou a inteligência artificial levantam perguntas como quem é responsável pelas decisões de uma máquina ou como evitar que ela discrimine. Não há respostas automáticas: trata-se de argumentar bem.',
      ],
      ejemplo: {
        enunciado: 'Um hospital quer usar um algoritmo para decidir quem atender primeiro. Que perguntas éticas isso levanta?',
        pasos: [
          { texto: 'Justiça: ele trata todos igualmente ou discrimina alguns grupos por causa de como foi treinado?' },
          { texto: 'Responsabilidade e transparência: quem responde se ele errar, e os pacientes podem saber por que se decidiu assim?' },
        ],
      },
      preguntas: [
        { p: 'O que a bioética estuda?', o: ['A ética aplicada à medicina, à biologia e à tecnologia', 'A biologia das plantas', 'A história da medicina', 'A química dos remédios'], c: 0 },
        { p: 'O que o princípio da autonomia pede?', o: ['Respeitar as decisões de cada pessoa sobre si mesma', 'Que o médico decida sempre', 'Que ninguém decida nada', 'Fazer o que a maioria disser'], c: 0 },
        { p: 'O que significa “não maleficência”?', o: ['Não causar dano', 'Fazer o bem a qualquer custo', 'Distribuir recursos', 'Pesquisar mais'], c: 0 },
        { p: 'O que é o consentimento informado?', o: ['Aceitar livremente um tratamento entendendo seus riscos', 'Assinar sem ler', 'Deixar a família decidir por você', 'Um plano de saúde'], c: 0 },
        { p: 'Que princípio pede distribuir os recursos de forma equitativa?', o: ['Justiça', 'Autonomia', 'Beneficência', 'Não maleficência'], c: 0 },
        { p: 'Quando surgem os dilemas bioéticos?', o: ['Quando os princípios se chocam entre si', 'Nunca', 'Só nos filmes', 'Só com animais'], c: 0 },
        { p: 'Que pergunta ética a inteligência artificial levanta?', o: ['Quem responde pelas decisões de uma máquina', 'De que cor ela é', 'Quanto pesa', 'Que idioma fala'], c: 0 },
        { p: 'Quantos princípios clássicos a bioética tem?', o: ['Quatro', 'Dois', 'Dez', 'Um'], c: 0 },
      ],
    },
  },
  guias: {
    preguntas: {
      intro: 'O que é a filosofia e como ela nasceu, e duas de suas grandes perguntas: o que é a mente e se somos livres.',
      errores: [
        'Achar que a filosofia só dá opiniões: ela busca razões e as põe à prova.',
        'Confundir determinismo com fatalismo: ele não diz que tanto faz, e sim que tudo tem causas.',
        'Pensar que o teste de Turing demonstra que uma máquina sente: ele só observa como ela conversa.',
      ],
      consejo: 'Pegue uma crença sua e faça três “por quê?” seguidos, como faria Sócrates.',
    },
    conocer: {
      intro: 'Como raciocinar bem, o que conta como saber algo e o que distingue a ciência daquilo que só parece ciência.',
      errores: [
        'Confundir um argumento válido com um verdadeiro: a validade é da forma.',
        'Acreditar que a indução dá certeza: ela generaliza e pode falhar.',
        'Pensar que uma teoria é mais científica quanto menos pode ser refutada: é o contrário.',
      ],
      consejo: 'Diante de uma afirmação, pergunte: que observação poderia demonstrar que ela é falsa?',
    },
    etica: {
      intro: 'As grandes teorias éticas, o que torna uma sociedade justa e como tudo isso se aplica à medicina e à tecnologia.',
      errores: [
        'Pensar que existe uma teoria que resolve todos os dilemas: cada uma ilumina algo diferente.',
        'Reduzir o utilitarismo a “os fins justificam os meios”: conta o bem-estar de todos os afetados.',
        'Ver a ética como uma lista de proibições: é aprender a argumentar sobre o que é melhor fazer.',
      ],
      consejo: 'Pegue um dilema do noticiário e analise-o com as três teorias: consequências, dever e virtude.',
    },
  },
}
