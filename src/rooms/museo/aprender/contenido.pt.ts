import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    antigua: 'O mundo antigo',
    moderna: 'Idade moderna e contemporânea',
    patrimonio: 'Patrimônio e memória',
  },
  lecciones: {
    'mus-origenes': {
      titulo: 'As primeiras civilizações',
      teoria: [
        'Há cerca de 11 000 anos, no Crescente Fértil (entre os rios Tigre e Eufrates, o Nilo e o Levante), as pessoas começaram a cultivar e a criar animais: nasceram as aldeias e, com os excedentes, as cidades.',
        'Na Mesopotâmia os sumérios inventaram a escrita cuneiforme por volta de 3200 a.C., em tabuletas de barro. A Babilônia deixou um dos primeiros códigos de leis, o de Hamurábi.',
        'No Egito, o Nilo e suas cheias sustentaram um reino governado por faraós, com escrita hieroglífica e pirâmides como túmulos reais.',
      ],
      ejemplo: {
        enunciado: 'Por que as primeiras civilizações nascem junto a grandes rios?',
        pasos: [{ texto: 'Os rios dão água para irrigar e terra fértil a cada cheia.' }, { texto: 'Mais comida permite mais gente, cidades e ofícios além da agricultura.' }],
      },
      preguntas: [
        { p: 'Que povo inventou a escrita cuneiforme?', o: ['Os sumérios', 'Os egípcios', 'Os gregos', 'Os fenícios'], c: 0 },
        { p: 'Entre quais rios ficava a Mesopotâmia?', o: ['Tigre e Eufrates', 'Nilo e Jordão', 'Indo e Ganges', 'Danúbio e Reno'], c: 0, x: 'Mesopotâmia significa «entre rios».' },
        { p: 'O que foi o Código de Hamurábi?', o: ['Uma das primeiras compilações de leis escritas', 'Um calendário egípcio', 'Um poema épico grego', 'Um mapa da Babilônia'], c: 0 },
        { p: 'Para que foram construídas as pirâmides de Gizé?', o: ['Como túmulos de faraós', 'Como templos gregos', 'Como celeiros', 'Como observatórios romanos'], c: 0 },
        { p: 'Que mudança permitiu o surgimento das primeiras cidades?', o: ['A agricultura', 'A imprensa', 'A roda hidráulica', 'O papel-moeda'], c: 0 },
      ],
      fechas: [
        { t: 'Primeiras aldeias agrícolas no Crescente Fértil', a: -9000 },
        { t: 'Escrita cuneiforme na Suméria', a: -3200 },
        { t: 'Grande Pirâmide de Gizé', a: -2560 },
        { t: 'Código de Hamurábi', a: -1754 },
        { t: 'Reinado de Tutancâmon', a: -1332 },
      ],
    },
    'mus-grecia': {
      titulo: 'A Grécia antiga',
      teoria: [
        'A Grécia não era um país, mas muitas cidades-Estado (pólis) independentes, como Atenas e Esparta, que compartilhavam língua, deuses e os Jogos Olímpicos.',
        'Atenas criou a democracia: os cidadãos homens votavam as leis em assembleia (mulheres, escravos e estrangeiros ficavam de fora). Ali pensaram Sócrates, Platão e Aristóteles, fundadores da filosofia ocidental.',
        'Alexandre, o Grande, rei da Macedônia, conquistou da Grécia até a Índia e espalhou a cultura grega pelo Oriente: a época helenística.',
      ],
      ejemplo: {
        enunciado: 'Em que a democracia ateniense se parece com a atual e em que não?',
        pasos: [{ texto: 'Parece: as leis são votadas.' }, { texto: 'Não parece: votavam diretamente e só uma minoria da população.' }],
      },
      preguntas: [
        { p: 'O que era uma pólis?', o: ['Uma cidade-Estado independente', 'Um templo', 'Um tipo de navio', 'Um exército'], c: 0 },
        { p: 'Que cidade grega é o berço da democracia?', o: ['Atenas', 'Esparta', 'Troia', 'Corinto'], c: 0 },
        { p: 'Quem foi o mestre de Alexandre, o Grande?', o: ['Aristóteles', 'Sócrates', 'Homero', 'Pitágoras'], c: 0 },
        { p: 'Quem NÃO podia votar na Atenas clássica?', o: ['Mulheres, escravos e estrangeiros', 'Só os escravos', 'Os soldados', 'Os maiores de 40 anos'], c: 0 },
        { p: 'A quem se atribuem a Ilíada e a Odisseia?', o: ['Homero', 'Platão', 'Heródoto', 'Sófocles'], c: 0 },
      ],
      fechas: [
        { t: 'Primeiros Jogos Olímpicos', a: -776 },
        { t: 'Reformas democráticas de Clístenes em Atenas', a: -508 },
        { t: 'Batalha de Maratona', a: -490 },
        { t: 'Morte de Sócrates', a: -399 },
        { t: 'Morte de Alexandre, o Grande', a: -323 },
      ],
    },
    'mus-roma': {
      titulo: 'Roma',
      teoria: [
        'Segundo a lenda, Rômulo fundou Roma em 753 a.C. Foi reino, depois república (governada por cônsules e pelo Senado) e, a partir de Augusto, império.',
        'Roma dominou todo o Mediterrâneo e deixou o latim (mãe do português, do espanhol, do francês…), o direito romano, estradas, aquedutos e cidades por toda a Europa.',
        'Em 395 o império se dividiu em dois. O do Ocidente caiu em 476; o do Oriente (Bizâncio) durou até 1453.',
      ],
      ejemplo: {
        enunciado: 'Por que dizemos que o português é uma língua românica?',
        pasos: [{ texto: 'Vem do latim falado pelos romanos na Hispânia.' }, { texto: '«Românico» quer dizer «à maneira de Roma».' }],
      },
      preguntas: [
        { p: 'Quem foi o primeiro imperador romano?', o: ['Augusto', 'Júlio César', 'Nero', 'Constantino'], c: 0, x: 'Júlio César foi ditador, mas nunca imperador.' },
        { p: 'Que língua os romanos falavam?', o: ['Latim', 'Grego', 'Italiano', 'Etrusco'], c: 0 },
        { p: 'Que cidade o Vesúvio soterrou no ano 79?', o: ['Pompeia', 'Roma', 'Cartago', 'Atenas'], c: 0 },
        { p: 'Que órgão tinha muito poder na República romana?', o: ['O Senado', 'O faraó', 'A assembleia de Esparta', 'O parlamento inglês'], c: 0 },
        { p: 'Que parte do império sobreviveu até 1453?', o: ['A do Oriente (Bizâncio)', 'A do Ocidente', 'A Hispânia', 'Nenhuma'], c: 0 },
      ],
      fechas: [
        { t: 'Fundação lendária de Roma', a: -753 },
        { t: 'Nasce a República romana', a: -509 },
        { t: 'Assassinato de Júlio César', a: -44 },
        { t: 'O Vesúvio soterra Pompeia', a: 79 },
        { t: 'Queda do Império Romano do Ocidente', a: 476 },
      ],
    },
    'mus-america': {
      titulo: 'As civilizações da América',
      teoria: [
        'Na Mesoamérica os olmecas foram uma das primeiras culturas complexas. Depois vieram Teotihuacan, os maias —com escrita própria, um calendário muito preciso e o uso do zero— e, já no século XIV, os mexicas, que fundaram Tenochtitlan numa ilhota do lago Texcoco.',
        'Nos Andes, os incas construíram o maior império da América, unido por milhares de quilômetros de caminhos, com Cusco como capital e cidades como Machu Picchu.',
        'A chegada dos europeus a partir de 1492 trouxe a conquista, epidemias que dizimaram a população e um intercâmbio de plantas, animais e culturas entre continentes.',
      ],
      ejemplo: {
        enunciado: 'Que produtos da América mudaram a comida do mundo?',
        pasos: [{ texto: 'O milho, a batata, o tomate, o cacau e a pimenta.' }, { texto: 'Viajaram para a Europa, a África e a Ásia no chamado intercâmbio colombiano.' }],
      },
      preguntas: [
        { p: 'Que cultura usava o zero e um calendário muito preciso?', o: ['A maia', 'A inca', 'A olmeca', 'A guarani'], c: 0 },
        { p: 'Onde os mexicas fundaram Tenochtitlan?', o: ['Numa ilhota do lago Texcoco', 'Na península de Yucatán', 'Nos Andes', 'À beira do Pacífico'], c: 0 },
        { p: 'Qual foi a capital do Império Inca?', o: ['Cusco', 'Lima', 'Quito', 'Machu Picchu'], c: 0 },
        { p: 'Qual destes alimentos é originário da América?', o: ['O cacau', 'O trigo', 'O arroz', 'A cana-de-açúcar'], c: 0 },
        { p: 'O que unia o Império Inca?', o: ['Uma rede de caminhos', 'Um grande rio navegável', 'Um muro de pedra', 'Uma ferrovia'], c: 0 },
      ],
      fechas: [
        { t: 'Florescem os olmecas', a: -1200 },
        { t: 'Começa o período clássico maia', a: 250 },
        { t: 'Fundação de Tenochtitlan', a: 1325 },
        { t: 'Construção de Machu Picchu', a: 1450 },
        { t: 'Queda de Tenochtitlan', a: 1521 },
      ],
    },
    'mus-renacimiento': {
      titulo: 'Renascimento e grandes viagens',
      teoria: [
        'Entre os séculos XV e XVI, na Itália e depois em toda a Europa, voltou-se a olhar para a Grécia e Roma: o humanismo pôs o ser humano no centro. Leonardo da Vinci, Michelangelo e Rafael são seus grandes artistas.',
        'A imprensa de Gutenberg (por volta de 1450) barateou os livros e acelerou a difusão das ideias, também as de Lutero, que em 1517 iniciou a Reforma protestante.',
        'Portugal e Castela buscaram rotas por mar até a Ásia: Colombo chegou à América em 1492 e a expedição de Fernão de Magalhães e Elcano deu a primeira volta ao mundo.',
      ],
      ejemplo: {
        enunciado: 'Por que a imprensa ajudou a Reforma?',
        pasos: [{ texto: 'As ideias de Lutero foram impressas aos milhares em poucas semanas.' }, { texto: 'Antes, copiar um livro à mão levava meses.' }],
      },
      preguntas: [
        { p: 'Quem pintou a Mona Lisa?', o: ['Leonardo da Vinci', 'Michelangelo', 'Rafael', 'Botticelli'], c: 0 },
        { p: 'Que invenção de Gutenberg mudou a difusão do saber?', o: ['A imprensa de tipos móveis', 'O telescópio', 'A bússola', 'O relógio mecânico'], c: 0 },
        { p: 'Quem iniciou a Reforma protestante?', o: ['Martinho Lutero', 'João Calvino', 'Erasmo', 'Henrique VIII'], c: 0 },
        { p: 'Que expedição deu a primeira volta ao mundo?', o: ['A de Magalhães e Elcano', 'A de Colombo', 'A de Vasco da Gama', 'A de Marco Polo'], c: 0 },
        { p: 'O que o humanismo punha no centro?', o: ['O ser humano', 'A Igreja', 'O rei', 'A natureza selvagem'], c: 0 },
      ],
      fechas: [
        { t: 'Gutenberg imprime com tipos móveis', a: 1450 },
        { t: 'Queda de Constantinopla', a: 1453 },
        { t: 'Colombo chega à América', a: 1492 },
        { t: 'Lutero publica suas 95 teses', a: 1517 },
        { t: 'Termina a primeira volta ao mundo', a: 1522 },
        { t: 'Copérnico publica que a Terra gira ao redor do Sol', a: 1543 },
      ],
    },
    'mus-revoluciones': {
      titulo: 'A era das revoluções',
      teoria: [
        'O Iluminismo (século XVIII) defendeu a razão, a liberdade e a divisão de poderes contra a monarquia absoluta. Suas ideias inspiraram a independência dos Estados Unidos (1776) e a Revolução Francesa (1789), com seu lema «liberdade, igualdade, fraternidade».',
        'Entre 1810 e 1825 quase toda a América espanhola se tornou independente da Espanha; o Brasil se separou de Portugal em 1822.',
        'Ao mesmo tempo, a Revolução Industrial começou na Grã-Bretanha: a máquina a vapor, as fábricas e a ferrovia mudaram o trabalho e as cidades.',
      ],
      ejemplo: {
        enunciado: 'O que têm em comum a independência dos EUA e a Revolução Francesa?',
        pasos: [{ texto: 'Ambas se apoiam nas ideias do Iluminismo.' }, { texto: 'Rejeitam o poder absoluto de um rei e proclamam direitos dos cidadãos.' }],
      },
      preguntas: [
        { p: 'Que fato marca o início da Revolução Francesa?', o: ['A tomada da Bastilha', 'A coroação de Napoleão', 'A batalha de Waterloo', 'A morte de Luís XIV'], c: 0 },
        { p: 'Onde começou a Revolução Industrial?', o: ['Na Grã-Bretanha', 'Na França', 'Nos Estados Unidos', 'Na Alemanha'], c: 0 },
        { p: 'Quem propôs a divisão de poderes?', o: ['Montesquieu', 'Rousseau', 'Voltaire', 'Napoleão'], c: 0 },
        { p: 'Que movimento defendia a razão contra a tradição no século XVIII?', o: ['O Iluminismo', 'O Renascimento', 'O Romantismo', 'A Contrarreforma'], c: 0 },
        { p: 'Que invenção moveu as primeiras fábricas?', o: ['A máquina a vapor', 'O motor elétrico', 'O motor a gasolina', 'A energia nuclear'], c: 0 },
      ],
      fechas: [
        { t: 'Watt patenteia sua máquina a vapor', a: 1769 },
        { t: 'Independência dos Estados Unidos', a: 1776 },
        { t: 'Tomada da Bastilha', a: 1789 },
        { t: 'Grito de Dolores: começa a independência do México', a: 1810 },
        { t: 'O Brasil abole a escravidão', a: 1888 },
      ],
    },
    'mus-sigloxx': {
      titulo: 'O século XX',
      teoria: [
        'Duas guerras mundiais (1914–1918 e 1939–1945) marcaram o século. A segunda, com o Holocausto e as bombas atômicas, levou à criação da ONU em 1945.',
        'Depois veio a Guerra Fria entre os Estados Unidos e a União Soviética: corrida armamentista e corrida espacial, que levou o ser humano à Lua em 1969. Terminou com a queda do Muro de Berlim (1989) e o fim da URSS (1991).',
        'Foi também o século da descolonização da África e da Ásia, do voto feminino, dos direitos civis e do nascimento da internet.',
      ],
      ejemplo: {
        enunciado: 'Por que a Guerra Fria foi chamada de «fria»?',
        pasos: [{ texto: 'As duas superpotências nunca se enfrentaram diretamente.' }, { texto: 'Competiram com armas, espionagem, propaganda e guerras em outros países.' }],
      },
      preguntas: [
        { p: 'Que organização foi fundada em 1945 para evitar outra guerra mundial?', o: ['A ONU', 'A OTAN', 'A União Europeia', 'A Liga das Nações'], c: 0, x: 'A Liga das Nações foi a de 1919, que fracassou.' },
        { p: 'Quem foi o primeiro ser humano a pisar na Lua?', o: ['Neil Armstrong', 'Iuri Gagarin', 'Buzz Aldrin', 'John Glenn'], c: 0, x: 'Gagarin foi o primeiro a ir ao espaço (1961).' },
        { p: 'O que simbolizou a queda do Muro de Berlim?', o: ['O fim da Guerra Fria', 'O início da Segunda Guerra Mundial', 'A fundação da ONU', 'A chegada à Lua'], c: 0 },
        { p: 'Que fato desencadeou a Primeira Guerra Mundial?', o: ['O assassinato do arquiduque Francisco Ferdinando', 'A invasão da Polônia', 'O ataque a Pearl Harbor', 'A Revolução Russa'], c: 0, x: 'A invasão da Polônia abriu a Segunda.' },
        { p: 'Entre quais potências foi a Guerra Fria?', o: ['Estados Unidos e União Soviética', 'Alemanha e França', 'China e Japão', 'Reino Unido e Espanha'], c: 0 },
      ],
      fechas: [
        { t: 'Começa a Revolução Mexicana', a: 1910 },
        { t: 'Começa a Primeira Guerra Mundial', a: 1914 },
        { t: 'Revolução Russa', a: 1917 },
        { t: 'Começa a Segunda Guerra Mundial', a: 1939 },
        { t: 'Chegada à Lua', a: 1969 },
        { t: 'Queda do Muro de Berlim', a: 1989 },
      ],
    },
    'mus-fuentes': {
      titulo: 'Como se faz a história',
      teoria: [
        'A história se reconstrói com fontes. As primárias são da época (uma carta, uma moeda, uma foto, um diário); as secundárias são o que se escreveu depois a partir delas (um livro didático, um documentário).',
        'Toda fonte tem um autor com interesses: é preciso perguntar quem a fez, quando, para quem e o que ela cala. Comparar várias fontes é a base do ofício.',
        'A arqueologia estuda os restos materiais e os data com métodos como o carbono 14; os museus os conservam e os explicam ao público.',
      ],
      ejemplo: {
        enunciado: 'Um jornal de 1810 que narra o Grito de Dolores é que tipo de fonte?',
        pasos: [{ texto: 'É da mesma época do fato.' }, { texto: 'É uma fonte primária, embora seja preciso lê-la com seu viés.' }],
      },
      preguntas: [
        { p: 'Qual é uma fonte primária sobre a Revolução Francesa?', o: ['Uma carta escrita em Paris em 1789', 'Um livro didático atual', 'Um filme de 2010', 'Um artigo da Wikipédia'], c: 0 },
        { p: 'Para que serve o carbono 14?', o: ['Para datar restos orgânicos', 'Para limpar pinturas', 'Para traduzir inscrições', 'Para medir a altura de um prédio'], c: 0 },
        { p: 'Confrontar fontes significa…', o: ['Compará-las para ver em que coincidem e em que não', 'Ficar com a mais antiga', 'Copiar a mais longa', 'Descartar as que não agradam'], c: 0 },
        { p: 'Que disciplina estuda o passado por seus restos materiais?', o: ['A arqueologia', 'A astrologia', 'A geologia', 'A filologia'], c: 0 },
        { p: 'Um documentário sobre os maias feito em 2020 é uma fonte…', o: ['Secundária', 'Primária', 'Arqueológica', 'Oral'], c: 0 },
      ],
    },
    'mus-mitos': {
      titulo: 'Mitos e deuses',
      teoria: [
        'Os mitos são relatos que explicam a origem do mundo, dos deuses e dos costumes de um povo. Não pretendem ser história: transmitem valores e uma maneira de ver o mundo.',
        'Cada cultura teve seu panteão: Zeus e os olímpicos na Grécia (Júpiter em Roma), Rá e Osíris no Egito, Odin e Thor entre os nórdicos, Quetzalcóatl e Huitzilopochtli na Mesoamérica.',
        'Muitos mitos compartilham padrões: o dilúvio, o herói que desce ao mundo dos mortos, a criação a partir do caos.',
      ],
      ejemplo: {
        enunciado: 'O que explica o mito de Prometeu?',
        pasos: [{ texto: 'Prometeu rouba o fogo dos deuses para dá-lo aos humanos.' }, { texto: 'Explica a origem da técnica e o castigo por desafiar os deuses.' }],
      },
      preguntas: [
        { p: 'Quem era o rei dos deuses gregos?', o: ['Zeus', 'Apolo', 'Poseidon', 'Hades'], c: 0 },
        { p: 'Por que nome os romanos conheciam Zeus?', o: ['Júpiter', 'Marte', 'Netuno', 'Saturno'], c: 0 },
        { p: 'Que deus mesoamericano era a «serpente emplumada»?', o: ['Quetzalcóatl', 'Tláloc', 'Huitzilopochtli', 'Itzamná'], c: 0, x: 'Os maias o chamavam de Kukulcán.' },
        { p: 'Que deus nórdico carrega um martelo?', o: ['Thor', 'Odin', 'Loki', 'Freyr'], c: 0 },
        { p: 'Para que serviam os mitos?', o: ['Para explicar o mundo e transmitir valores', 'Para registrar datas exatas', 'Para cobrar impostos', 'Para escrever leis'], c: 0 },
      ],
    },
  },
}
