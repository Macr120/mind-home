import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mente: 'A mente: atenção e memória',
    desarrollo: 'Desenvolvimento e personalidade',
    bienestar: 'Emoções e saúde mental',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Percepção e atenção',
      teoria: [
        'Perceber não é gravar a realidade como uma câmera: o cérebro interpreta o que chega aos sentidos usando o que já sabe. Por isso existem as ilusões de ótica e por isso duas pessoas podem ver a mesma coisa de jeitos diferentes.',
        'A atenção é limitada: escolhemos o que processar e deixamos de fora quase todo o resto. No famoso experimento do gorila invisível, metade de quem contava passes de bola não viu uma pessoa fantasiada de gorila atravessar a cena (cegueira por desatenção).',
        'Fazer várias coisas ao mesmo tempo («multitarefa») na verdade é pular de uma para outra, e cada pulo custa tempo e erros. Para se concentrar, reduza as distrações e trabalhe em blocos de uma única tarefa.',
      ],
      ejemplo: {
        enunciado: 'Por que é perigoso mandar mensagens enquanto dirige, mesmo que sejam «só uns segundos»?',
        pasos: [{ texto: 'A atenção é limitada: enquanto você lê ou escreve, deixa de processar boa parte do que acontece na rua.' }, { texto: 'Voltar a prestar atenção na direção custa um tempo de reação extra, justo quando pode ser preciso frear.' }],
      },
      preguntas: [
        { p: 'O que uma ilusão de ótica mostra?', o: ['Que o cérebro interpreta o que vemos', 'Que os olhos têm defeito', 'Que a luz é colorida', 'Que a memória é perfeita'], c: 0 },
        { p: 'O que o experimento do «gorila invisível» mostrou?', o: ['Podemos não ver algo óbvio se a atenção está em outra coisa', 'Gorilas são difíceis de ver', 'A visão melhora com a prática', 'Todos veem a mesma coisa'], c: 0 },
        { p: 'O que acontece de verdade ao fazer «multitarefa»?', o: ['Pulamos de uma tarefa para outra, pagando em tempo e erros', 'Fazemos duas coisas ao mesmo tempo sem custo', 'A concentração aumenta', 'A memória dobra'], c: 0 },
        { p: 'A atenção é…', o: ['Um recurso limitado', 'Infinita', 'Igual em todos os momentos', 'O mesmo que a memória'], c: 0 },
        { p: 'O que ajuda a se concentrar?', o: ['Reduzir distrações e fazer uma tarefa por vez', 'Ter muitas abas abertas', 'Olhar o celular a cada minuto', 'Dormir menos'], c: 0 },
        { p: 'Perceber é…', o: ['Interpretar a informação dos sentidos', 'Gravar a realidade como ela é', 'Lembrar o passado', 'Imaginar o futuro'], c: 0 },
        { p: 'Como se chama não notar algo visível por estar com a atenção em outro lugar?', o: ['Cegueira por desatenção', 'Daltonismo', 'Miopia', 'Amnésia'], c: 0 },
        { p: 'Por que duas pessoas podem perceber de forma diferente a mesma cena?', o: ['Porque cada cérebro a interpreta com suas experiências', 'Porque uma das duas mente', 'Porque a luz muda de cor', 'Porque só uma enxerga bem'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Como a memória funciona',
      teoria: [
        'A memória tem três passos: codificar (fazer a informação entrar), armazenar (guardá-la) e recuperar (tirá-la quando precisa). Falhar em qualquer um dos três é vivido como «esquecer».',
        'A memória de trabalho segura muito poucas coisas ao mesmo tempo, umas 4 a 7, por segundos: por isso é difícil lembrar um número de telefone longo e ajuda agrupá-lo em blocos. A memória de longo prazo, ao contrário, é enorme e dura anos.',
        'Hermann Ebbinghaus descreveu a curva do esquecimento: o que acabou de ser aprendido se perde muito rápido no começo se não for revisado. Lembrar não é reproduzir uma gravação: reconstruímos, e por isso as lembranças podem mudar ou até ser falsas.',
      ],
      ejemplo: {
        enunciado: 'Por que é mais fácil lembrar 55 123 4567 do que 551234567?',
        pasos: [{ texto: 'A memória de trabalho segura poucos elementos ao mesmo tempo.' }, { texto: 'Agrupar transforma nove dígitos em três «pacotes», que cabem melhor.' }],
      },
      preguntas: [
        { p: 'Quais são os três passos da memória?', o: ['Codificar, armazenar e recuperar', 'Ver, ouvir e tocar', 'Ler, escrever e contar', 'Dormir, sonhar e acordar'], c: 0 },
        { p: 'Quantos elementos a memória de trabalho segura, aproximadamente?', o: ['Uns 4 a 7', 'Uns 100', 'Só um', 'Infinitos'], c: 0 },
        { p: 'O que a curva do esquecimento de Ebbinghaus descreve?', o: ['Esquecemos muito rápido o que é novo se não revisamos', 'Nunca esquecemos nada', 'Lembramos melhor com os anos', 'O esquecimento é linear'], c: 0 },
        { p: 'Por que ajuda agrupar um número em blocos?', o: ['Reduz os elementos que é preciso segurar', 'Deixa o número mais longo', 'Muda os dígitos', 'Ativa a visão'], c: 0 },
        { p: 'Lembrar algo é…', o: ['Reconstruí-lo, e pode mudar', 'Reproduzir uma gravação exata', 'Impossível depois de um ano', 'O mesmo que perceber'], c: 0 },
        { p: 'Como se chama a memória que dura anos e tem capacidade enorme?', o: ['Memória de longo prazo', 'Memória de trabalho', 'Memória sensorial', 'Memória RAM'], c: 0 },
        { p: 'Podem existir memórias falsas?', o: ['Sim, porque a memória reconstrói', 'Não, a memória é exata', 'Só em sonhos', 'Só em crianças'], c: 0 },
        { p: 'Se você não consegue lembrar um nome que sabe, que passo está falhando?', o: ['A recuperação', 'A codificação', 'A percepção', 'A atenção'], c: 0, x: 'A informação está guardada, mas você não consegue tirá-la: o típico «está na ponta da língua».' },
      ],
    },
    'psi-aprender': {
      titulo: 'Como aprender melhor',
      teoria: [
        'Reler e grifar dão sensação de domínio, mas ajudam pouco. O que mais funciona é a prática de recuperação: fechar o livro e tentar lembrar, ou responder perguntas, como nestas rodadas.',
        'A revisão espaçada aproveita a curva do esquecimento: revisar justo quando você começa a esquecer, com intervalos cada vez maiores (1 dia, 2, 4, 8…), fixa o que foi aprendido com menos esforço total. É o que faz a «Revisão de hoje» deste app.',
        'Também ajuda intercalar assuntos em vez de estudar um só seguido, explicar o que aprendeu com suas palavras e dormir bem: durante o sono a memória se consolida. Errar ao praticar não é fracasso: faz parte de aprender.',
      ],
      formula: 'revisão n = 1 + 2 + 4 + … (n intervalos)',
      ejemplo: {
        enunciado: 'Você estuda hoje e revisa com intervalos que dobram: 1, 2, 4 dias. Em que dia cai a terceira revisão?',
        pasos: [{ texto: 'Some os intervalos: $1 + 2 + 4$.' }, { texto: 'A terceira revisão cai $7$ dias depois de estudar.' }],
      },
      preguntas: [
        { p: 'Que técnica de estudo mostrou funcionar melhor?', o: ['A prática de recuperação', 'Reler muitas vezes', 'Grifar tudo', 'Copiar o texto'], c: 0 },
        { p: 'O que é a revisão espaçada?', o: ['Revisar com intervalos cada vez maiores', 'Estudar tudo na véspera', 'Revisar a cada hora', 'Nunca revisar'], c: 0 },
        { p: 'Por que reler dá uma falsa sensação de domínio?', o: ['Porque reconhecer não é o mesmo que lembrar', 'Porque cansa a vista', 'Porque o texto muda', 'Porque é muito lento'], c: 0 },
        { p: 'O que dormir bem traz ao aprendizado?', o: ['Consolida a memória', 'Apaga o que foi aprendido', 'Nada', 'Só descanso físico'], c: 0 },
        { p: 'O que é intercalar ao estudar?', o: ['Misturar assuntos ou tipos de problema', 'Estudar um só assunto por semana', 'Estudar com música', 'Fazer anotações à mão'], c: 0 },
        { p: 'Que papel têm os erros ao praticar?', o: ['Fazem parte do aprendizado', 'Provam que você não serve', 'Devem ser sempre evitados', 'Não importam nada'], c: 0 },
        { p: 'Com intervalos de 1, 2 e 4 dias, quando cai a terceira revisão?', o: ['Depois de 7 dias', 'Depois de 4 dias', 'Depois de 3 dias', 'Depois de 8 dias'], c: 0 },
        { p: 'O que ajuda a entender e reter um assunto?', o: ['Explicá-lo com suas próprias palavras', 'Decorá-lo sem entender', 'Lê-lo baixinho uma vez', 'Dar uma olhada rápida'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'O desenvolvimento na infância',
      teoria: [
        'Jean Piaget propôs que as crianças constroem o pensamento por estágios: sensório-motor (0–2 anos, aprendem com os sentidos e o movimento), pré-operatório (2–7, linguagem e jogo simbólico), operatório concreto (7–11, lógica com objetos reais) e operatório formal (a partir dos 12, pensamento abstrato).',
        'Um marco do primeiro estágio é a permanência do objeto: entender que algo continua existindo mesmo quando não se vê. Lev Vygotsky destacou o papel dos outros: com a ajuda certa, a criança consegue o que ainda não faria sozinha (zona de desenvolvimento proximal).',
        'O apego, o vínculo com quem cuida dela, dá à criança uma base segura para explorar. Brincar não é perder tempo: é o jeito como as crianças ensaiam habilidades físicas, sociais e de linguagem.',
      ],
      ejemplo: {
        enunciado: 'Um bebê de 5 meses para de procurar um brinquedo quando você o cobre com uma manta. O que isso indica?',
        pasos: [{ texto: 'Ele ainda não desenvolveu a permanência do objeto.' }, { texto: 'Perto do fim do primeiro ano, vai começar a levantar a manta para procurá-lo.' }],
      },
      preguntas: [
        { p: 'Quem propôs os estágios do desenvolvimento cognitivo?', o: ['Jean Piaget', 'Sigmund Freud', 'Ivan Pavlov', 'Carl Rogers'], c: 0 },
        { p: 'O que é a permanência do objeto?', o: ['Entender que algo existe mesmo quando não se vê', 'Lembrar todos os brinquedos', 'Nunca soltar os objetos', 'Saber contar objetos'], c: 0 },
        { p: 'Em que estágio aparece o pensamento abstrato, segundo Piaget?', o: ['Operatório formal', 'Sensório-motor', 'Pré-operatório', 'Operatório concreto'], c: 0 },
        { p: 'O que é a zona de desenvolvimento proximal de Vygotsky?', o: ['O que a criança consegue com ajuda e ainda não sozinha', 'A parte do cérebro que cresce', 'A idade de entrar na escola', 'O lugar onde ela brinca'], c: 0 },
        { p: 'O que o apego seguro oferece?', o: ['Uma base segura para explorar', 'Dependência para sempre', 'Medo de estranhos', 'Nada importante'], c: 0 },
        { p: 'Para que serve brincar na infância?', o: ['Para ensaiar habilidades físicas, sociais e de linguagem', 'Só para entreter', 'Para perder tempo', 'Para substituir o sono'], c: 0 },
        { p: 'O que caracteriza o estágio sensório-motor (0–2 anos)?', o: ['Aprender com os sentidos e o movimento', 'Raciocinar com hipóteses', 'Ler e escrever', 'Fazer contas'], c: 0 },
        { p: 'O que Vygotsky destacou no desenvolvimento?', o: ['O papel dos outros e da cultura', 'Só a genética', 'Só a alimentação', 'A ordem de nascimento'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'A personalidade',
      teoria: [
        'A personalidade é o padrão relativamente estável de pensar, sentir e agir de uma pessoa. O modelo mais usado em pesquisa é o dos «Cinco Grandes Fatores»: abertura à experiência, conscienciosidade, extroversão, amabilidade e neuroticismo (instabilidade emocional).',
        'Cada traço é um contínuo, não uma caixa: quase todos estamos em algum ponto intermediário. A personalidade surge da mistura de genética e experiência e, embora seja bastante estável, muda aos poucos ao longo da vida.',
        'Os testes populares que classificam você em «tipos» fechados têm pouca base científica. E o contexto pesa: alguém reservado numa festa pode ser muito falante com os amigos.',
      ],
      ejemplo: {
        enunciado: 'Uma pessoa adora provar comidas novas, viajar e arte. Em que traço ela pontua alto?',
        pasos: [{ texto: 'Ela é atraída pelo novo e pelo diferente.' }, { texto: 'Isso é abertura à experiência, um dos Cinco Grandes.' }],
      },
      preguntas: [
        { p: 'Qual é o modelo de personalidade mais usado em pesquisa?', o: ['Os Cinco Grandes Fatores', 'Os signos do zodíaco', 'Os quatro humores', 'Os tipos sanguíneos'], c: 0 },
        { p: 'Qual destes NÃO é um dos Cinco Grandes?', o: ['Inteligência', 'Extroversão', 'Amabilidade', 'Conscienciosidade'], c: 0 },
        { p: 'O que o neuroticismo mede?', o: ['A tendência à instabilidade emocional', 'A inteligência', 'A força física', 'A criatividade'], c: 0 },
        { p: 'Os traços de personalidade são…', o: ['Contínuos: quase todos estamos no meio', 'Caixas fechadas', 'Iguais em todos', 'Impossíveis de medir'], c: 0 },
        { p: 'De onde vem a personalidade?', o: ['Da mistura de genética e experiência', 'Só da genética', 'Só da educação', 'Do mês de nascimento'], c: 0 },
        { p: 'A personalidade muda com os anos?', o: ['Sim, aos poucos', 'Nunca', 'Toda semana', 'Só na infância'], c: 0 },
        { p: 'Alguém organizado, pontual e constante pontua alto em…', o: ['Conscienciosidade', 'Neuroticismo', 'Extroversão', 'Abertura'], c: 0 },
        { p: 'Que base científica têm os testes que classificam em «tipos» fechados?', o: ['Pouca', 'Total', 'A mesma de um exame de sangue', 'Nenhuma diferença dos Cinco Grandes'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'A mente em grupo',
      teoria: [
        'A psicologia social estuda como os outros influenciam o que pensamos e fazemos. Nos experimentos de Solomon Asch, muitas pessoas davam uma resposta claramente errada sobre o comprimento de umas linhas só porque o grupo a dava (conformidade).',
        'Nos anos 1960, Stanley Milgram mostrou que muita gente obedecia a ordens de uma autoridade mesmo acreditando estar causando dano a outra pessoa. O efeito espectador explica que, quanto mais pessoas presenciam uma emergência, menos provável é que alguém ajude: cada um espera que outro aja.',
        'Nosso pensamento tem atalhos com vieses: o viés de confirmação nos faz buscar o que confirma o que já acreditamos, e o erro de atribuição nos leva a culpar o caráter dos outros e as circunstâncias no nosso caso. Conhecê-los ajuda a corrigi-los.',
      ],
      ejemplo: {
        enunciado: 'Alguém desmaia numa rua cheia de gente e ninguém se aproxima. O que explica isso e o que fazer?',
        pasos: [{ texto: 'É o efeito espectador: a responsabilidade se dilui entre muitos.' }, { texto: 'Para quebrá-lo, aja e peça ajuda a uma pessoa específica: «Você, de camisa azul, ligue para a emergência».' }],
      },
      preguntas: [
        { p: 'O que os experimentos de Asch mostraram?', o: ['A pressão do grupo pode nos fazer dar uma resposta errada', 'A visão piora em grupo', 'As linhas enganam', 'As pessoas sempre dizem a verdade'], c: 0 },
        { p: 'O que Milgram estudou?', o: ['A obediência à autoridade', 'A memória das crianças', 'Os sonhos', 'A percepção das cores'], c: 0 },
        { p: 'O que é o efeito espectador?', o: ['Quanto mais testemunhas, menos provável que alguém ajude', 'Ver melhor em grupo', 'Aplaudir no teatro', 'Imitar os atores'], c: 0 },
        { p: 'O que é o viés de confirmação?', o: ['Buscar o que confirma o que já acreditamos', 'Confirmar uma consulta médica', 'Duvidar de tudo', 'Lembrar tudo com exatidão'], c: 0 },
        { p: 'O que é conformidade?', o: ['Ajustar o que fazemos ou dizemos ao grupo', 'Estar de bom humor', 'Sempre discordar', 'Assinar um contrato'], c: 0 },
        { p: 'Como quebrar o efeito espectador numa emergência?', o: ['Dar instruções a uma pessoa específica', 'Esperar que outro aja', 'Filmar com o celular', 'Ir embora rápido'], c: 0 },
        { p: 'O erro de atribuição nos leva a…', o: ['Culpar o caráter dos outros e as circunstâncias no nosso caso', 'Sempre culpar a nós mesmos', 'Nunca julgar', 'Lembrar mal as datas'], c: 0 },
        { p: 'Para que serve conhecer os vieses?', o: ['Para detectá-los e corrigi-los', 'Para eliminá-los por completo', 'Não serve para nada', 'Para manipular todo mundo'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'As emoções',
      teoria: [
        'As emoções são reações rápidas que preparam o corpo para agir: o medo para fugir ou se proteger, a raiva para defender limites, a tristeza para pedir apoio e aceitar uma perda, a alegria para nos aproximar do que nos faz bem. Todas cumprem uma função.',
        'Paul Ekman encontrou emoções básicas (alegria, tristeza, medo, raiva, nojo e surpresa) cujas expressões faciais são reconhecidas em culturas muito diferentes. A emoção inclui mudanças no corpo (pulso, respiração), um jeito de pensar e um impulso de fazer algo.',
        'Regular uma emoção não é reprimi-la: é dar nome a ela, entender o que a provoca e escolher o que fazer com ela. Respirar devagar, mudar a forma de ver a situação (reavaliação) e conversar com alguém são estratégias que funcionam.',
      ],
      ejemplo: {
        enunciado: 'Você fica com muita raiva porque um amigo chegou atrasado. Como poderia regular essa raiva?',
        pasos: [{ texto: 'Dê nome a ela e respire devagar: baixar a ativação ajuda a pensar.' }, { texto: 'Reavalie (será que ele teve um imprevisto?) e depois diga com calma como você se sentiu.' }],
      },
      preguntas: [
        { p: 'Para que servem as emoções?', o: ['Preparam o corpo e a mente para agir', 'Para nada', 'Só para incomodar', 'Para dormir melhor'], c: 0 },
        { p: 'Qual destas é uma emoção básica segundo Ekman?', o: ['O nojo', 'A saudade', 'O orgulho nacional', 'O tédio'], c: 0 },
        { p: 'O que Ekman encontrou sobre as expressões faciais?', o: ['Algumas são reconhecidas em culturas muito diferentes', 'Cada país tem rostos diferentes', 'Ninguém reconhece emoções alheias', 'Só adultos as reconhecem'], c: 0 },
        { p: 'Regular uma emoção é…', o: ['Dar nome, entender e escolher o que fazer', 'Reprimi-la sempre', 'Deixar que ela decida por você', 'Fingir que não existe'], c: 0 },
        { p: 'Que função cumpre a tristeza?', o: ['Pedir apoio e aceitar uma perda', 'Nenhuma', 'Atacar os outros', 'Fugir do perigo'], c: 0 },
        { p: 'O que é reavaliar uma situação?', o: ['Vê-la de outro ângulo para mudar como você se sente', 'Esquecê-la', 'Contá-la para todos', 'Exagerá-la'], c: 0 },
        { p: 'O que ajuda a acalmar uma emoção muito intensa?', o: ['Respirar devagar', 'Gritar mais alto', 'Tomar decisões rápidas', 'Prender a respiração'], c: 0 },
        { p: 'O que uma emoção inclui?', o: ['Mudanças no corpo, no pensamento e um impulso de agir', 'Só um pensamento', 'Só um gesto', 'Só uma lembrança'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Estresse e ansiedade',
      teoria: [
        'O estresse é a resposta do corpo a uma exigência: sobem a adrenalina e o cortisol, o coração acelera e a mente fica em alerta. Em doses curtas, ajuda a render; quando é intenso e se prolonga, desgasta o sono, o humor, a digestão e as defesas.',
        'A ansiedade é uma preocupação ou um medo antecipado diante de algo que poderia acontecer. Senti-la às vezes é normal; vira problema quando é desproporcional, dura semanas e atrapalha a vida diária.',
        'O que mais ajuda: dormir bem, fazer exercício, respirar devagar, dividir os problemas em passos pequenos, conversar com alguém de confiança e limitar o café e as telas. Evitar sempre o que dá medo alivia na hora, mas faz a ansiedade crescer a longo prazo.',
      ],
      ejemplo: {
        enunciado: 'Você tem uma prova daqui a uma semana e não consegue dormir pensando nela. O que poderia fazer?',
        pasos: [{ texto: 'Transforme a preocupação num plano: divida a matéria em partes e dê uma para cada dia.' }, { texto: 'Cuide do sono e do exercício, e pratique respiração lenta antes de deitar.' }],
      },
      preguntas: [
        { p: 'Que hormônios sobem com o estresse?', o: ['A adrenalina e o cortisol', 'A insulina e a melatonina', 'A vitamina D', 'Nenhum'], c: 0 },
        { p: 'O estresse é sempre ruim?', o: ['Não: em doses curtas ajuda a render', 'Sim, sempre', 'Só de manhã', 'Só em crianças'], c: 0 },
        { p: 'O que é ansiedade?', o: ['Preocupação ou medo antecipado diante de algo que poderia acontecer', 'Um tipo de alergia', 'Falta de vitaminas', 'Uma emoção de alegria'], c: 0 },
        { p: 'Quando a ansiedade vira um problema?', o: ['Quando é desproporcional, dura e atrapalha a vida', 'Quando aparece uma vez', 'Nunca', 'Quando faz frio'], c: 0 },
        { p: 'Que efeito tem evitar sempre o que dá medo?', o: ['Alivia na hora, mas aumenta a ansiedade a longo prazo', 'Cura a ansiedade', 'Não tem efeito', 'Melhora o sono'], c: 0 },
        { p: 'O que ajuda a lidar com o estresse?', o: ['Dormir bem, fazer exercício e dividir os problemas', 'Tomar mais café', 'Isolar-se de todos', 'Trabalhar sem descanso'], c: 0 },
        { p: 'O que o estresse crônico pode desgastar?', o: ['O sono, o humor e as defesas', 'Só o cabelo', 'Nada', 'Só a visão'], c: 0 },
        { p: 'Como transformar uma preocupação em algo útil?', o: ['Transformá-la num plano de passos pequenos', 'Ficar remoendo a noite toda', 'Ignorar o problema', 'Esperar que se resolva sozinho'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Saúde mental e pedir ajuda',
      teoria: [
        'A saúde mental faz parte da saúde: não é só não ter um transtorno, mas poder lidar com o estresse, trabalhar, se relacionar e aproveitar a vida. Ao longo da vida, uma em cada quatro pessoas tem algum problema de saúde mental; a depressão e os transtornos de ansiedade são os mais comuns.',
        'Depressão não é «estar triste um dia»: é um humor baixo ou a perda de interesse que duram semanas, com mudanças no sono, no apetite e na energia. Tem tratamento: a psicoterapia (como a terapia cognitivo-comportamental) e, em alguns casos, medicação indicada por um profissional.',
        'Pedir ajuda é um ato de força, não de fraqueza. Se alguém fala em se machucar ou em não querer viver, leve a sério: escute sem julgar, não deixe a pessoa sozinha e procure ajuda profissional ou o número de emergência do seu país. Se é você quem se sente assim, conte hoje para alguém de confiança.',
      ],
      ejemplo: {
        enunciado: 'Uma amiga está há semanas sem vontade de nada, dorme mal e largou os hobbies. O que você pode fazer?',
        pasos: [{ texto: 'Diga com carinho o que você notou e escute sem julgar nem dar sermão.' }, { texto: 'Incentive-a a falar com um profissional e se ofereça para acompanhá-la na busca por ajuda.' }],
      },
      preguntas: [
        { p: 'O que é saúde mental?', o: ['Poder lidar com o estresse, se relacionar e aproveitar a vida, não só não ter um transtorno', 'Nunca chorar', 'Estar sempre feliz', 'Ter muita memória'], c: 0 },
        { p: 'Quais são os problemas de saúde mental mais comuns?', o: ['A depressão e os transtornos de ansiedade', 'A amnésia total', 'As fobias de cores', 'Nenhum é comum'], c: 0 },
        { p: 'O que diferencia a depressão de um dia triste?', o: ['Dura semanas e afeta o sono, o apetite e a energia', 'Nada, é a mesma coisa', 'Dura só uma hora', 'Sempre aparece no rosto'], c: 0 },
        { p: 'A depressão tem tratamento?', o: ['Sim: psicoterapia e, às vezes, medicação', 'Não, nunca', 'Só com força de vontade', 'Só com férias'], c: 0 },
        { p: 'O que fazer se alguém diz que quer se machucar?', o: ['Levar a sério, não deixar a pessoa sozinha e buscar ajuda profissional', 'Mudar de assunto', 'Achar que está exagerando', 'Guardar segredo'], c: 0 },
        { p: 'Pedir ajuda psicológica é…', o: ['Um ato de força e de cuidado', 'Um sinal de fraqueza', 'Só para casos extremos', 'Inútil'], c: 0 },
        { p: 'Como acompanhar alguém que está passando por um momento difícil?', o: ['Escutar sem julgar e incentivar a buscar ajuda', 'Dizer que não é para tanto', 'Dar muitos conselhos sem escutar', 'Evitar a pessoa'], c: 0 },
        { p: 'Quantas pessoas têm algum problema de saúde mental ao longo da vida, aproximadamente?', o: ['Uma em cada quatro', 'Uma em cada mil', 'Nenhuma', 'Todas, sempre'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Como percebemos, prestamos atenção e lembramos, e como usar isso para aprender melhor: a psicologia mais útil para estudar.',
      errores: [
        'Achar que vemos a realidade como ela é: o cérebro interpreta o que percebe.',
        'Confiar em reler e grifar: praticar a lembrança funciona muito melhor.',
        'Pensar que a memória grava como uma câmera: ela reconstrói, e pode errar.',
      ],
      consejo: 'Ao terminar uma lição, feche a teoria e tente explicá-la em voz alta: isso é prática de recuperação.',
    },
    desarrollo: {
      intro: 'Como o pensamento se constrói na infância, o que é a personalidade e como os outros nos influenciam.',
      errores: [
        'Ver os traços de personalidade como caixas: são contínuos e mudam aos poucos.',
        'Acreditar que você não se deixaria influenciar pelo grupo: os experimentos mostram o contrário.',
        'Achar que brincar é perder tempo: é assim que as crianças aprendem.',
      ],
      consejo: 'Da próxima vez que julgar alguém, pergunte-se que circunstâncias poderiam explicar o que essa pessoa fez.',
    },
    bienestar: {
      intro: 'O que são as emoções, o estresse e a ansiedade, como lidar com eles e quando pedir ajuda. É informação geral: não substitui o cuidado de um profissional.',
      errores: [
        'Confundir regular uma emoção com reprimi-la.',
        'Evitar sempre o que dá medo: alivia um pouco, mas a ansiedade cresce.',
        'Achar que pedir ajuda é coisa de fraco: é uma forma de se cuidar.',
      ],
      consejo: 'Se você ou alguém próximo está passando por um momento difícil, conversar hoje com alguém de confiança ou com um profissional é o primeiro passo.',
    },
  },
}
