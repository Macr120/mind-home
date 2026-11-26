import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    materia: 'A matéria',
    movimiento: 'Movimento e energia',
    vida: 'A vida',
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
      ],
    },
  },
}
