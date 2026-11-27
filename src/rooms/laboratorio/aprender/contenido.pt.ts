import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'A matéria',
    movimiento: 'Movimento e energia',
    vida: 'A vida',
    quimica: 'Reações químicas',
    ondas: 'Calor, ondas e luz',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Estados da matéria e densidade',
      teoria: [
        'Tudo o que ocupa espaço e tem massa é matéria. Seus estados mais comuns são sólido (forma e volume fixos), líquido (volume fixo, toma a forma do recipiente) e gasoso (nem forma nem volume fixos). O plasma é um quarto estado, o das estrelas.',
        'As mudanças de estado dependem da temperatura e da pressão: fusão (sólido para líquido), evaporação (líquido para gás), condensação (gás para líquido), solidificação e sublimação (sólido para gás sem passar pelo líquido).',
        'A densidade diz quanta massa cabe em um volume: $ρ = m / V$. A água tem 1 g/cm³; o que é menos denso que ela flutua.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Um bloco de 54 g ocupa 20 cm³. Qual é sua densidade?',
        pasos: [{ texto: 'Divida a massa pelo volume: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: é alumínio, e afunda na água.' }],
      },
      preguntas: [
        { p: 'Como se chama a passagem de sólido para gás sem passar pelo líquido?', o: ['Sublimação', 'Fusão', 'Condensação', 'Evaporação'], c: 0, x: 'O gelo seco (CO₂ sólido) sublima à temperatura ambiente.' },
        { p: 'Qual estado tem volume fixo mas toma a forma do recipiente?', o: ['Líquido', 'Sólido', 'Gasoso', 'Plasma'], c: 0 },
        { p: 'Um objeto com densidade 0.8 g/cm³ colocado na água…', o: ['Flutua', 'Afunda', 'Fica a meia altura', 'Dissolve'], c: 0, x: 'Flutua porque é menos denso que a água (1 g/cm³).' },
        { p: 'Como se chama a passagem de gás para líquido?', o: ['Condensação', 'Sublimação', 'Fusão', 'Solidificação'], c: 0, x: 'É o que forma gotas num copo gelado.' },
        { p: 'A que temperatura a água ferve ao nível do mar?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 é em graus Fahrenheit, não Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: 'O átomo',
      teoria: [
        'O átomo tem um núcleo minúsculo com prótons (carga positiva) e nêutrons (sem carga), e ao redor uma nuvem de elétrons (carga negativa), muito mais leves.',
        'O número de prótons é o número atômico (Z) e decide qual elemento é: todo átomo com 6 prótons é carbono. Se muda o número de nêutrons, é um isótopo do mesmo elemento; se ganha ou perde elétrons, é um íon.',
        'O número de massa (A) é prótons mais nêutrons: $nêutrons = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'O carbono-14 tem Z = 6. Quantos nêutrons ele tem?',
        pasos: [{ texto: 'O número de massa é 14.' }, { texto: '$N = 14 − 6 = 8$ nêutrons.' }],
      },
      preguntas: [
        { p: 'Qual partícula decide de qual elemento é um átomo?', o: ['O próton', 'O nêutron', 'O elétron', 'O fóton'], c: 0, x: 'Sua quantidade é o número atômico Z.' },
        { p: 'Que carga tem o elétron?', o: ['Negativa', 'Positiva', 'Nenhuma', 'Depende do elemento'], c: 0 },
        { p: 'Dois átomos com os mesmos prótons mas nêutrons diferentes são…', o: ['Isótopos', 'Íons', 'Moléculas', 'Elementos diferentes'], c: 0 },
        { p: 'Um átomo com A = 23 e Z = 11 tem… nêutrons', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. É sódio.' },
        { p: 'Um átomo que perdeu um elétron fica…', o: ['Com carga positiva (cátion)', 'Com carga negativa (ânion)', 'Neutro', 'Transformado em outro elemento'], c: 0 },
        { p: 'Onde está quase toda a massa do átomo?', o: ['No núcleo', 'Nos elétrons', 'No espaço vazio', 'Distribuída por igual'], c: 0 },
        { p: 'Que carga tem o nêutron?', o: ['Nenhuma', 'Positiva', 'Negativa', 'Dupla positiva'], c: 0 },
        { p: 'O carbono tem Z = 6. Se o átomo é neutro, quantos elétrons ele tem?', o: ['6', '12', '3', '0'], c: 0, x: 'Um átomo neutro tem tantos elétrons quanto prótons.' },
      ],
    },
    'lab-tabla': {
      titulo: 'A tabela periódica e as ligações',
      teoria: [
        'A tabela periódica ordena os elementos pelo número atômico. As linhas são períodos e as colunas, grupos: os de um mesmo grupo se comportam de modo parecido porque têm os mesmos elétrons na camada externa.',
        'À esquerda estão os metais (brilham, conduzem), à direita os não metais e na última coluna os gases nobres, que quase não reagem.',
        'Os átomos se unem para completar a camada externa: na ligação iônica um cede elétrons ao outro (sal: NaCl); na covalente eles os compartilham (água: H₂O); na metálica formam um mar de elétrons.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: 'Que ligação há na molécula de água, H₂O?',
        pasos: [{ texto: 'Hidrogênio e oxigênio são não metais: nenhum cede, eles compartilham.' }, { texto: 'É ligação covalente.' }],
      },
      preguntas: [
        { p: 'O que os elementos de um mesmo grupo têm em comum?', o: ['Os elétrons da camada externa', 'A mesma massa', 'O mesmo número de nêutrons', 'O mesmo ano de descoberta'], c: 0 },
        { p: 'Qual é um gás nobre?', o: ['Neônio', 'Oxigênio', 'Nitrogênio', 'Cloro'], c: 0 },
        { p: 'Qual é o símbolo do ferro?', o: ['Fe', 'F', 'Ir', 'Fr'], c: 0, x: 'Vem do latim ferrum.' },
        { p: 'No sal de cozinha (NaCl) a ligação é…', o: ['Iônica', 'Covalente', 'Metálica', 'Por pontes de hidrogênio'], c: 0, x: 'O sódio cede um elétron ao cloro.' },
        { p: 'Onde ficam os metais na tabela periódica?', o: ['Sobretudo à esquerda e no centro', 'Só na última coluna', 'Só no alto à direita', 'Espalhados sem ordem'], c: 0 },
        { p: 'Que elemento é O na tabela periódica?', o: ['Oxigênio', 'Ouro', 'Ósmio', 'Ozônio'], c: 0 },
        { p: 'Como estão ligados os átomos na água ($H₂O$)?', o: ['Compartilham elétrons (ligação covalente)', 'Cedem elétrons por completo', 'Não estão ligados', 'Por uma ligação metálica'], c: 0 },
        { p: 'Quem organizou a primeira tabela periódica moderna?', o: ['Mendeleiev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Velocidade e aceleração',
      teoria: [
        'A velocidade média é a distância percorrida dividida pelo tempo gasto: $v = d / t$. No Sistema Internacional mede-se em metros por segundo (m/s); 1 m/s são 3.6 km/h.',
        'A aceleração é quanto a velocidade muda a cada segundo: $a = Δv / t$, em m/s². Frear também é acelerar, só que com sinal negativo.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Um corredor faz 100 m em 12.5 s. Qual é sua velocidade média?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, que são $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: 'Quantos km/h são 10 m/s?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'Multiplica-se por 3.6.' },
        { p: 'Um carro vai de 0 a 20 m/s em 4 s. Sua aceleração?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: 'Em que unidade se mede a aceleração?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'Se a velocidade não muda, a aceleração é…', o: ['Zero', 'Igual à velocidade', 'Negativa', 'Infinita'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Forças e leis de Newton',
      teoria: [
        'Primeira lei (inércia): um corpo continua parado ou em linha reta com velocidade constante se nada o empurra.',
        'Segunda lei: a força resultante é massa vezes aceleração, $F = m · a$, e se mede em newtons (N). Com a mesma força, o mais pesado acelera menos.',
        'Terceira lei: a toda ação corresponde uma reação igual e oposta. O peso é a força com que a Terra te atrai: $P = m · g$, com $g ≈ 9.8$ m/s².',
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: 'Que força é necessária para acelerar 50 kg a 2 m/s²?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Ao pular de um barco para o cais, o barco se afasta. Que lei é essa?', o: ['A terceira (ação e reação)', 'A primeira (inércia)', 'A segunda (F = m · a)', 'A da gravitação'], c: 0 },
        { p: 'Quando o ônibus freia e você vai para a frente, é por causa…', o: ['Da inércia', 'Da reação do assento', 'Da gravidade', 'Do atrito do ar'], c: 0 },
        { p: 'Quanto pesa, em newtons, uma massa de 10 kg na Terra?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'P = 10 · 9.8 = 98 N.' },
        { p: 'Com a mesma força, se você dobra a massa, a aceleração…', o: ['Cai pela metade', 'Dobra', 'Não muda', 'Quadruplica'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Energia e sua conservação',
      teoria: [
        'A energia é a capacidade de realizar trabalho e se mede em joules (J). A cinética é a do movimento, $Ec = ½ · m · v²$; a potencial gravitacional é a da altura, $Ep = m · g · h$.',
        'A energia não se cria nem se destrói: se transforma. Uma bola que cai troca energia potencial por cinética; ao parar, parte vira calor pelo atrito.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: 'Quanta energia cinética tem uma bola de 2 kg a 3 m/s?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'Se a velocidade dobra, a energia cinética…', o: ['Quadruplica', 'Dobra', 'Não muda', 'Cai pela metade'], c: 0, x: 'Vai com o quadrado da velocidade: 2² = 4.' },
        { p: 'No ponto mais alto do salto, uma bola tem sobretudo energia…', o: ['Potencial', 'Cinética', 'Química', 'Nuclear'], c: 0 },
        { p: 'Em que unidade se mede a energia?', o: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], c: 0, x: 'O watt é energia por segundo: potência.' },
        { p: 'Um painel solar transforma energia…', o: ['Luminosa em elétrica', 'Elétrica em luminosa', 'Química em térmica', 'Cinética em potencial'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'A célula',
      teoria: [
        'A célula é a menor unidade da vida. As procariontes (bactérias) não têm núcleo; as eucariontes (animais, plantas, fungos) guardam seu DNA dentro de um núcleo.',
        'Partes-chave: a membrana controla o que entra e sai; as mitocôndrias produzem energia com a respiração celular; os ribossomos fabricam proteínas. As células vegetais têm ainda parede celular e cloroplastos, onde ocorre a fotossíntese.',
      ],
      formula: '6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: 'Que organela distingue uma célula de folha de uma de músculo?',
        pasos: [{ texto: 'A folha faz fotossíntese e o músculo não.' }, { texto: 'São os cloroplastos (e também a parede celular).' }],
      },
      preguntas: [
        { p: 'Que organela produz a maior parte da energia da célula?', o: ['A mitocôndria', 'O ribossomo', 'O núcleo', 'O vacúolo'], c: 0 },
        { p: 'Quais células NÃO têm núcleo?', o: ['As procariontes (bactérias)', 'As das plantas', 'As dos fungos', 'Os neurônios'], c: 0 },
        { p: 'Onde ocorre a fotossíntese?', o: ['Nos cloroplastos', 'Nas mitocôndrias', 'No núcleo', 'Na membrana'], c: 0 },
        { p: 'O que os ribossomos fabricam?', o: ['Proteínas', 'Açúcares', 'DNA', 'Gorduras'], c: 0 },
        { p: 'Que gás as plantas liberam na fotossíntese?', o: ['Oxigênio', 'Dióxido de carbono', 'Nitrogênio', 'Metano'], c: 0 },
        { p: 'Que estrutura controla o que entra e sai da célula?', o: ['A membrana', 'O núcleo', 'O ribossomo', 'A mitocôndria'], c: 0 },
        { p: 'O que as células vegetais têm que as animais não têm?', o: ['Parede celular e cloroplastos', 'Núcleo', 'Membrana', 'Mitocôndrias'], c: 0 },
        { p: 'Onde uma célula eucariota guarda seu DNA?', o: ['No núcleo', 'Na parede celular', 'Nos ribossomos', 'Fora da célula'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'DNA, genes e herança',
      teoria: [
        'O DNA é uma dupla hélice cujas «letras» são quatro bases: adenina (A), timina (T), citosina (C) e guanina (G). A sempre se emparelha com T, e C com G.',
        'Um gene é um trecho de DNA com a receita de uma proteína. Cada pessoa herda duas cópias (alelos) de cada gene, uma de cada progenitor; um alelo dominante aparece mesmo com uma só cópia, um recessivo só com duas.',
        'As mutações mudam o DNA; a seleção natural favorece as que ajudam a sobreviver e se reproduzir, e assim as espécies evoluem.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: 'Qual fita complementa ATGC?',
        pasos: [{ texto: 'A com T, T com A, G com C, C com G.' }, { texto: 'A complementar é TACG.' }],
      },
      preguntas: [
        { p: 'Com que base se emparelha a adenina (A)?', o: ['Timina (T)', 'Guanina (G)', 'Citosina (C)', 'Adenina (A)'], c: 0 },
        { p: 'O que é um gene?', o: ['Um trecho de DNA com a receita de uma proteína', 'Um tipo de célula', 'Uma organela', 'Uma doença hereditária'], c: 0 },
        { p: 'Se os dois pais são Aa, qual a probabilidade de um filho aa?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'Das quatro combinações (AA, Aa, aA, aa) só uma é aa.' },
        { p: 'Quem propôs a evolução por seleção natural?', o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: 'Mendel descobriu as leis da herança.' },
        { p: 'Que forma tem a molécula de DNA?', o: ['Dupla hélice', 'Esfera', 'Cadeia simples reta', 'Anel'], c: 0 },
        { p: 'Quantas bases diferentes formam o «alfabeto» do DNA?', o: ['4', '2', '20', '46'], c: 0 },
        { p: 'O que é uma mutação?', o: ['Uma mudança no DNA', 'Um tipo de célula', 'Uma proteína', 'Um órgão'], c: 0 },
        { p: 'Um alelo dominante…', o: ['Se manifesta com uma só cópia', 'Precisa de duas cópias para se manifestar', 'Nunca se manifesta', 'Só aparece nos avós'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reações e equações químicas',
      teoria: [
        'Numa reação química, umas substâncias (reagentes) se transformam em outras (produtos) com propriedades diferentes: ligações se rompem e outras se formam. Os sinais são mudança de cor, bolhas de gás, calor, luz ou um sólido que aparece (precipitado).',
        'A lei de conservação da massa (Lavoisier) diz que os átomos não se criam nem se destroem, só se rearranjam. Por isso uma equação química é balanceada: o mesmo número de átomos de cada elemento dos dois lados, como em $2H₂ + O₂ → 2H₂O$.',
        'Tipos comuns: síntese ($A + B → AB$), decomposição ($AB → A + B$), combustão (com oxigênio, libera energia) e substituição. As reações exotérmicas liberam calor; as endotérmicas absorvem.',
      ],
      formula: 'massa dos reagentes = massa dos produtos',
      ejemplo: {
        enunciado: 'Balanceie a combustão do metano: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Carbono: 1 de cada lado, já está.' }, { texto: 'Hidrogênio: 4 à esquerda; ponha um 2 na frente da água: $2H₂O$.' }, { texto: 'Oxigênio: agora há 4 à direita; ponha um 2 na frente do $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: 'O que diz a lei de conservação da massa?', o: ['A massa dos reagentes é igual à dos produtos', 'A massa aumenta ao aquecer', 'Os átomos se destroem ao reagir', 'Os gases não têm massa'], c: 0 },
        { p: 'Qual destes é uma mudança química?', o: ['Queimar papel', 'Derreter gelo', 'Quebrar um copo', 'Dissolver açúcar na água'], c: 0, x: 'Ao queimar se formam substâncias novas: dióxido de carbono, água e cinzas.' },
        { p: 'Em $2H₂ + O₂ → 2H₂O$, quantos átomos de hidrogênio há de cada lado?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Uma reação que libera calor é…', o: ['Exotérmica', 'Endotérmica', 'Neutra', 'Reversível'], c: 0 },
        { p: '$AB → A + B$ é uma reação de…', o: ['Decomposição', 'Síntese', 'Combustão', 'Neutralização'], c: 0 },
        { p: 'Do que toda combustão precisa?', o: ['De oxigênio', 'De água', 'De luz', 'De ferro'], c: 0 },
        { p: 'Que sinal indica que houve uma reação química?', o: ['Surge um gás que não estava lá', 'A água congela', 'Um objeto muda de lugar', 'O açúcar se dissolve'], c: 0 },
        { p: 'Quem formulou a lei de conservação da massa?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendeleiev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'O mol e a massa molar',
      teoria: [
        'Os átomos são tão pequenos que se contam em pacotes: um mol são $6.022 × 10²³$ partículas (o número de Avogadro), assim como uma dúzia são 12.',
        'A massa molar (M) é quanto pesa um mol, em g/mol, e se obtém somando as massas atômicas da tabela: H = 1, C = 12, O = 16; então $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Para passar de gramas a mols, divide-se pela massa molar: $n = m / M$. Assim se calcula quanto reagente uma «receita» química pede.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: 'Quantos mols há em 88 g de $CO₂$?',
        pasos: [{ texto: 'Massa molar: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: 'Quantas partículas há em um mol?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: 'Qual é a massa molar da água ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (hidrogênio) + 16 (oxigênio) = 18.' },
        { p: 'Qual é a massa molar do $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: 'Com que fórmula se passa de gramas a mols?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: 'Qual é a massa atômica aproximada do carbono?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Um mol de qualquer substância contém…', o: ['O mesmo número de partículas', 'A mesma massa', 'Sempre o mesmo volume', 'Um grama'], c: 0 },
        { p: 'Quanto pesa um mol de gás oxigênio ($O₂$)?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: 'Como se chama o número 6.022 × 10²³?', o: ['Número de Avogadro', 'Constante de Planck', 'Número áureo', 'Número atômico'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Ácidos, bases e pH',
      teoria: [
        'Os ácidos (limão, vinagre, suco gástrico) liberam íons $H⁺$ na água e têm sabor azedo; as bases (sabão, bicarbonato, água sanitária) os captam, são escorregadias ao tato e amargas.',
        'O pH mede a acidez de 0 a 14: abaixo de 7 é ácido, 7 é neutro (água pura) e acima de 7 é básico. A escala é logarítmica: cada unidade a menos é 10 vezes mais ácido.',
        'Um ácido e uma base se neutralizam e dão sal e água: $HCl + NaOH → NaCl + H₂O$. Os indicadores, como o papel de tornassol ou a água de repolho roxo, mudam de cor conforme o pH.',
      ],
      formula: 'vezes mais ácida = 10^(diferença de pH)',
      ejemplo: {
        enunciado: 'Quantas vezes mais ácida é uma solução de pH 3 que uma de pH 6?',
        pasos: [{ texto: 'Diferença: $6 − 3 = 3$ unidades.' }, { texto: '$10³ = 1000$ vezes mais ácida.' }],
      },
      preguntas: [
        { p: 'Que pH tem uma substância neutra?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Uma substância de pH 2 é…', o: ['Muito ácida', 'Neutra', 'Muito básica', 'Levemente básica'], c: 0 },
        { p: 'Qual destas é uma base?', o: ['Bicarbonato de sódio', 'Suco de limão', 'Vinagre', 'Refrigerante de cola'], c: 0 },
        { p: 'Um pH 4 é quantas vezes mais ácido que um pH 5?', o: ['10', '1', '2', '100'], c: 0, x: 'Cada unidade de pH é um fator de 10.' },
        { p: 'Ácido mais base produz…', o: ['Sal e água', 'Só gás', 'Um metal', 'Açúcar'], c: 0 },
        { p: 'Que íons os ácidos liberam na água?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: 'Para que serve o papel de tornassol?', o: ['Para saber se algo é ácido ou básico', 'Para medir a temperatura', 'Para filtrar água', 'Para pesar substâncias'], c: 0 },
        { p: 'Que pH tem aproximadamente o suco gástrico?', o: ['1 a 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Temperatura e calor',
      teoria: [
        'A temperatura mede o quanto as partículas de um corpo se agitam; o calor é a energia que passa do corpo quente para o frio até que fiquem iguais (equilíbrio térmico). É medido em joules (J) ou calorias.',
        'O calor viaja de três formas: condução (por contato, como uma colher na sopa), convecção (correntes em líquidos e gases, como a água fervendo) e radiação (sem contato, como o calor do Sol).',
        'Para aquecer algo são necessários $Q = m · c · ΔT$, onde c é o calor específico. O da água é altíssimo (4,18 J/g·°C): ela demora a esquentar e a esfriar, e por isso suaviza o clima das costas.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: 'Quanta energia é preciso para aquecer 200 g de água de 20 °C a 70 °C?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: 'O que a temperatura mede?', o: ['O quanto as partículas se agitam', 'A energia total de um corpo', 'O peso de um corpo', 'O volume de um gás'], c: 0 },
        { p: 'Em que sentido o calor passa?', o: ['Do corpo quente para o frio', 'Do frio para o quente', 'Sempre para cima', 'Não passa'], c: 0 },
        { p: 'Como o calor do Sol chega à Terra?', o: ['Por radiação', 'Por condução', 'Por convecção', 'Pelo ar'], c: 0, x: 'Entre o Sol e a Terra há vácuo: só a radiação consegue atravessá-lo.' },
        { p: 'Uma colher de metal esquenta na sopa por…', o: ['Condução', 'Radiação', 'Convecção', 'Evaporação'], c: 0 },
        { p: 'As correntes na água fervendo são um exemplo de…', o: ['Convecção', 'Condução', 'Radiação', 'Fusão'], c: 0 },
        { p: 'Em que unidade do SI se mede a energia?', o: ['Joule', 'Grau Celsius', 'Watt', 'Newton'], c: 0 },
        { p: 'Por que a água demora a esquentar?', o: ['Porque tem um calor específico muito alto', 'Porque é transparente', 'Porque pesa pouco', 'Porque não conduz calor'], c: 0 },
        { p: 'Dois corpos em contato chegam à mesma temperatura. Como se chama isso?', o: ['Equilíbrio térmico', 'Ponto de ebulição', 'Calor latente', 'Radiação'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Ondas e som',
      teoria: [
        'Uma onda leva energia de um lugar a outro sem levar matéria. Seu comprimento de onda (λ) é a distância entre duas cristas; sua frequência (f), quantas passam por segundo, em hertz (Hz); e sua velocidade obedece a $v = f · λ$.',
        'O som é uma onda mecânica: precisa de um meio (ar, água, um sólido) e não se propaga no vácuo. No ar viaja a cerca de 340 m/s, e mais rápido na água e nos sólidos.',
        'A frequência dá o tom: grave se é baixa, agudo se é alta. O ouvido humano ouve de cerca de 20 a 20.000 Hz; abaixo ficam os infrassons e acima os ultrassons, usados pelos morcegos e nas ecografias.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: 'Qual é o comprimento de onda de um som de 680 Hz no ar?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: 'O que uma onda transporta?', o: ['Energia, sem transportar matéria', 'Matéria de um lugar a outro', 'Só luz', 'Só som'], c: 0 },
        { p: 'Em que unidade se mede a frequência?', o: ['Hertz (Hz)', 'Metros', 'Decibéis', 'Joules'], c: 0 },
        { p: 'Por que não se ouve som no espaço?', o: ['Porque no vácuo não há meio que vibre', 'Porque faz muito frio', 'Porque a luz o bloqueia', 'Porque ele vai rápido demais'], c: 0 },
        { p: 'A que velocidade aproximada o som viaja no ar?', o: ['340 m/s', '3 m/s', '300.000 km/s', '34.000 m/s'], c: 0 },
        { p: 'Um som agudo tem…', o: ['Frequência alta', 'Frequência baixa', 'Amplitude zero', 'Comprimento de onda infinito'], c: 0 },
        { p: 'O que os morcegos usam para se orientar?', o: ['Ultrassom', 'Infrassom', 'Luz infravermelha', 'Ondas de rádio'], c: 0 },
        { p: 'Qual é a faixa aproximada da audição humana?', o: ['De 20 a 20.000 Hz', 'De 1 a 10 Hz', 'De 20.000 a 100.000 Hz', 'Só 440 Hz'], c: 0 },
        { p: 'Se a frequência sobe e a velocidade não muda, o comprimento de onda…', o: ['Diminui', 'Aumenta', 'Fica igual', 'Vira zero'], c: 0, x: 'Em $v = f · λ$, com v fixo, f e λ vão em sentidos opostos.' },
      ],
    },
    'lab-luz': {
      titulo: 'A luz',
      teoria: [
        'A luz é uma onda eletromagnética: não precisa de meio e no vácuo viaja a cerca de 300.000 km/s, a coisa mais rápida que existe. A luz do Sol leva uns 8 minutos para chegar à Terra.',
        'Ao bater numa superfície ela se reflete (num espelho, o ângulo de saída é igual ao de entrada); ao passar de um meio a outro ela se refrata e muda de direção, por isso um lápis parece quebrado na água. As lentes funcionam por refração.',
        'A luz branca mistura todas as cores: um prisma ou as gotas de chuva a separam no arco-íris. Vemos um objeto vermelho porque ele reflete o vermelho e absorve as outras cores. Além do visível estão o infravermelho e o ultravioleta.',
      ],
      ejemplo: {
        enunciado: 'Por que uma camiseta preta esquenta mais ao sol do que uma branca?',
        pasos: [{ texto: 'A preta absorve quase todas as cores da luz, e essa energia vira calor.' }, { texto: 'A branca reflete quase toda a luz, então absorve menos energia.' }],
      },
      preguntas: [
        { p: 'A que velocidade aproximada a luz viaja no vácuo?', o: ['300.000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: 'Quanto tempo a luz do Sol leva para chegar à Terra?', o: ['Uns 8 minutos', 'Um instante', 'Um dia', 'Um ano'], c: 0 },
        { p: 'Por que um lápis parece quebrado num copo de água?', o: ['Pela refração', 'Pela reflexão', 'Pelo eco', 'Porque a água o entorta'], c: 0 },
        { p: 'Num espelho plano, o ângulo de reflexão é…', o: ['Igual ao ângulo de incidência', 'O dobro do ângulo de incidência', 'Sempre 90°', 'Zero'], c: 0 },
        { p: 'O que separa a luz branca em cores?', o: ['Um prisma', 'Um espelho plano', 'Uma folha de papel', 'Um ímã'], c: 0 },
        { p: 'Um objeto parece vermelho porque…', o: ['Reflete o vermelho e absorve as outras cores', 'Absorve o vermelho', 'Sempre emite luz vermelha', 'Está quente'], c: 0 },
        { p: 'Que radiação invisível causa queimaduras de sol?', o: ['O ultravioleta', 'O infravermelho', 'A luz verde', 'O som'], c: 0 },
        { p: 'A luz precisa de um meio para se propagar?', o: ['Não, ela também viaja no vácuo', 'Sim, precisa de ar', 'Sim, precisa de água', 'Só viaja em sólidos'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Tudo o que você toca é matéria. Aqui você vê do que ela é feita (átomos), como os elementos se organizam e como ela muda de estado: é a base de toda a química.',
      errores: [
        'Confundir massa com volume: a densidade os relaciona, $ρ = m / V$.',
        'Achar que os nêutrons decidem o elemento: quem decide é o número de prótons (Z).',
        'Pensar que os gases nobres reagem fácil: a camada externa deles está completa.',
      ],
      consejo: 'Tenha uma tabela periódica à vista enquanto estuda e localize cada elemento que aparecer.',
    },
    movimiento: {
      intro: 'Velocidade, força e energia explicam tudo, do carro que freia à bola que cai. São poucas fórmulas, mas é preciso saber qual usar.',
      errores: [
        'Misturar unidades (km/h com m/s, gramas com quilogramas): passe tudo para o Sistema Internacional antes de calcular.',
        'Esquecer que em $Ec = ½ · m · v²$ a velocidade está ao quadrado: o dobro da velocidade é quatro vezes a energia.',
        'Confundir massa (kg) com peso (N): o peso é $m · g$.',
      ],
      consejo: 'Antes de calcular, escreva os dados com suas unidades e o que você procura; depois escolha a fórmula que os une.',
    },
    vida: {
      intro: 'Da célula ao DNA: como um ser vivo funciona por dentro e como as características passam de pais para filhos.',
      errores: [
        'Achar que as plantas não respiram: elas também têm mitocôndrias.',
        'Pensar que uma característica dominante é a mais comum na população.',
        'Confundir gene, alelo e cromossomo: um cromossomo tem muitos genes, e cada gene pode ter vários alelos.',
      ],
      consejo: 'Desenhe um quadro de Punnett no papel para cada cruzamento: ver evita quase todos os erros.',
    },
    quimica: {
      intro: 'Numa reação os átomos se rearranjam para formar substâncias novas. Aqui você aprende a balancear equações, a contar átomos em mols e a medir a acidez com o pH.',
      errores: [
        'Balancear mudando os índices ($H₂O$ para $H₂O₂$): só mudam os números da frente.',
        'Esquecer que o pH é logarítmico: de pH 3 a pH 5 não é o dobro, são 100 vezes.',
        'Usar a massa atômica de um elemento em vez da massa molar do composto inteiro.',
      ],
      consejo: 'Ao balancear, comece pelo elemento que aparece em menos substâncias e deixe o oxigênio e o hidrogênio para o fim.',
    },
    ondas: {
      intro: 'Calor, som e luz são energia em movimento. Aqui você vê como o calor passa de um corpo para outro, como as ondas viajam e por que vemos as cores.',
      errores: [
        'Confundir calor com temperatura: o calor é energia que passa; a temperatura diz o quanto as partículas se agitam.',
        'Achar que o som viaja no vácuo: ele precisa de um meio; a luz, não.',
        'Esquecer que em $v = f · λ$, com a velocidade constante, mais frequência significa comprimento de onda menor.',
      ],
      consejo: 'Procure cada ideia em casa: a colher na sopa, o eco num corredor, o arco-íris num copo de água ao sol.',
    },
  },
}
