import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Cálculo mental',
    aritmetica: 'Aritmética',
    fracciones: 'Frações e proporções',
    algebra: 'Álgebra',
    funciones: 'Funções',
    geometria: 'Geometria',
    probabilidad: 'Probabilidade e estatística',
    calculo: 'Cálculo',
    lineal: 'Álgebra linear',
    logica: 'Lógica e matemática discreta',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Somas e subtrações de cabeça',
      teoria: [
        'De cabeça não se soma em coluna: divide-se o segundo número em centenas, dezenas e unidades e vai-se somando por partes, do maior para o menor.',
        'Outro truque é arredondar: para somar 49, some 50 e tire 1. O importante é não guardar mais de um número de cada vez na memória.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Calcule $67 + 25$ de cabeça.',
        pasos: [{ texto: 'Divida o 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Tabuada',
      teoria: [
        'A tabuada é a base de todo o cálculo mental. Se alguma não vem de memória, reconstrua-a a partir de uma fácil: a do 5 e a do 10 quase nunca falham.',
        'Divida o fator: $7 \\times 8$ é $7 \\times 5 + 7 \\times 3$. E para as do 11 ao 15, $13 \\times 6$ é $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Calcule $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ e $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Truques para multiplicar',
      teoria: [
        'Alguns números escondem atalhos. Vezes 5 é vezes 10 e a metade; vezes 9 é vezes 10 menos uma vez o número; vezes 25 é vezes 100 dividido por 4; vezes 99 é vezes 100 menos uma vez o número.',
        'Vezes 11, com um número de dois algarismos: somam-se os algarismos e o resultado vai no meio. $36 \\times 11$: $3 + 6 = 9$, então é 396. Se a soma passar de 9, vai 1 para o primeiro algarismo.',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Calcule $48 \\times 25$.',
        pasos: [{ texto: 'Vezes 100: $4800$.' }, { texto: 'Dividido por 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Porcentagens de cabeça',
      teoria: [
        '10% é mover a vírgula uma casa para a esquerda, e 50% é a metade. Quase qualquer porcentagem se monta com essas duas peças.',
        '5% é a metade de 10%; 20% é o dobro de 10%; 15% é 10% + 5%; 25% é a quarta parte; 75% é 50% + 25%.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'Quanto é a gorjeta de 15% sobre 240?',
        pasos: [{ texto: '10%: $24$. 5%: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Ordem das operações',
      teoria: [
        'Quando uma expressão mistura operações, não se resolve simplesmente da esquerda para a direita: existe uma ordem combinada para que todos cheguem ao mesmo resultado.',
        'Primeiro os parênteses, depois potências e raízes, em seguida multiplicações e divisões, e por último somas e subtrações. Entre operações do mesmo nível, avance da esquerda para a direita.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Calcule $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Potência: $2^2 = 4$.' }, { texto: 'Multiplicação: $4 \\times 4 = 16$.' }, { texto: 'Soma: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Divisibilidade e números primos',
      teoria: [
        'Um número primo só é divisível exatamente por 1 e por ele mesmo: 2, 3, 5, 7, 11… Todo número inteiro maior que 1 pode ser escrito, de uma única maneira, como produto de primos.',
        'Com essa decomposição obtêm-se o máximo divisor comum (os primos comuns com o menor expoente) e o mínimo múltiplo comum (todos os primos com o maior expoente).',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Encontre $\\gcd(12, 18)$ e $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Decomponha: $12 = 2^2 \\cdot 3$ e $18 = 2 \\cdot 3^2$.' },
          { texto: 'Comuns com o menor expoente: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Todos com o maior expoente: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Potências e raízes',
      teoria: [
        'Uma potência é uma multiplicação repetida: $a^n$ multiplica a base $a$ por ela mesma $n$ vezes. A raiz quadrada faz o contrário: procura o número que, ao quadrado, dá o radicando.',
        'Com a mesma base, multiplicar soma os expoentes e dividir os subtrai. Elevar uma potência a outra multiplica os expoentes.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Simplifique $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Multiplicar soma: $x^{5+3} = x^8$.' }, { texto: 'Dividir subtrai: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Notação científica',
      teoria: [
        'Serve para escrever números muito grandes ou muito pequenos sem uma fila de zeros: um número entre 1 e 10 multiplicado por uma potência de 10.',
        'O expoente conta quantas casas a vírgula se moveu: positivo se o número é grande, negativo se é menor que 1. Ao multiplicar, multiplicam-se os números e somam-se os expoentes.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Escreva $0.00052$ em notação científica.',
        pasos: [{ texto: 'A vírgula se move 4 casas para a direita até $5.2$.' }, { texto: 'Expoente negativo: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Operações com frações',
      teoria: [
        'Uma fração $\\frac{a}{b}$ são $a$ partes de um todo dividido em $b$. Ela é simplificada dividindo em cima e embaixo pelo mesmo número.',
        'Para somar ou subtrair é preciso um denominador comum. Para multiplicar, numerador vezes numerador e denominador vezes denominador. Para dividir, multiplica-se pela fração invertida.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Calcule $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Denominador comum 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Some os numeradores: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Decimais',
      teoria: [
        'Um decimal é outra forma de escrever uma fração: $\\frac{3}{4}$ é $3 \\div 4 = 0.75$. As frações cujo denominador só tem os primos 2 e 5 dão decimais exatos.',
        'Para multiplicar decimais, multiplica-se como se fossem inteiros e depois colocam-se tantas casas decimais quanto somam os dois fatores.',
      ],
      ejemplo: {
        enunciado: 'Calcule $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'São duas casas decimais no total: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Porcentagens',
      teoria: [
        'Uma porcentagem é uma fração com denominador 100: 25% é $\\frac{25}{100} = 0.25$. Calcular $p$% de uma quantidade é multiplicá-la por $\\frac{p}{100}$.',
        'Para aumentar $p$% multiplica-se por $1 + \\frac{p}{100}$; para descontar, por $1 - \\frac{p}{100}$. Assim o cálculo sai em um passo.',
      ],
      formula: 'p\\,\\% \\text{ de } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Um casaco de 800 tem 15% de desconto. Quanto se paga?',
        pasos: [{ texto: 'Fator: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Regra de três',
      teoria: [
        'Duas grandezas são diretamente proporcionais se, ao dobrar uma, a outra também dobra (mais cadernos, mais dinheiro). Então suas razões são iguais e resolve-se multiplicando em cruz.',
        'São inversamente proporcionais se, ao dobrar uma, a outra cai pela metade (mais pessoas, menos dias). Nesse caso o que se mantém é o produto.',
      ],
      formula: '\\text{direta: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{inversa: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Se 3 kg custam 45, quanto custam 5 kg?',
        pasos: [{ texto: 'Direta: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Expressões algébricas',
      teoria: [
        'Na álgebra as letras representam números que podem variar. Uma expressão como $3x^2 - 2x + 1$ tem termos; os que compartilham a mesma parte literal ($5x$ e $-2x$) são semelhantes e podem ser somados.',
        'Fatorar é escrever uma expressão como produto. Um trinômio $x^2 + bx + c$ é fatorado procurando dois números que somem $b$ e cujo produto seja $c$.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Fatore $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Dois números que somem $-5$ e cujo produto seja $6$: $-2$ e $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Equações do primeiro grau',
      teoria: [
        'Uma equação é uma igualdade com uma incógnita. Resolvê-la é encontrar o valor que a torna verdadeira. A regra de ouro: o que fizer de um lado, faça do outro.',
        'Distribuem-se os parênteses, agrupam-se os $x$ de um lado e os números do outro, e no fim divide-se pelo coeficiente de $x$. Sempre dá para conferir substituindo.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Resolva $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Distribua: $2x + 6 = 5x - 9$.' }, { texto: 'Agrupe: $6 + 9 = 5x - 2x$, ou seja, $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Equações do segundo grau',
      teoria: [
        'Uma equação do segundo grau tem a forma $ax^2 + bx + c = 0$ e pode ter duas, uma ou nenhuma solução real: são os pontos onde a parábola cruza o eixo x.',
        'Se fatora com facilidade, cada fator igualado a zero dá uma solução. Se não, a fórmula geral sempre funciona; o discriminante $\\Delta = b^2 - 4ac$ diz quantas soluções há.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Resolva $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Fatore: $(x - 3)(x + 2) = 0$.' }, { texto: 'Soluções: $x = 3$ e $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Sistemas de equações',
      teoria: [
        'Um sistema 2×2 são duas equações com duas incógnitas; a solução é o par $(x, y)$ que cumpre as duas ao mesmo tempo: o ponto onde duas retas se cruzam.',
        'Por adição, multiplicam-se as equações para que uma incógnita se cancele ao somá-las. Por substituição, isola-se uma incógnita e substitui-se na outra equação.',
      ],
      ejemplo: {
        enunciado: 'Resolva $x + y = 7$ e $x - y = 1$.',
        pasos: [{ texto: 'Some as duas: $2x = 8$, então $x = 4$.' }, { texto: 'Substitua: $4 + y = 7$, então $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Inequações',
      teoria: [
        'Uma inequação compara com $<$, $>$, $\\le$ ou $\\ge$, e sua solução não é um número, mas um intervalo: todos os valores que a cumprem.',
        'Resolve-se como uma equação, com uma diferença importante: ao multiplicar ou dividir por um número negativo, o sentido da desigualdade se inverte.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Resolva $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Subtraia 4: $-3x \\ge 6$.' }, { texto: 'Divida por $-3$ e inverta: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'O que é uma função',
      teoria: [
        'Uma função é uma regra que a cada entrada $x$ associa exatamente uma saída $f(x)$. Avaliá-la é substituir o $x$ por um número.',
        'O domínio são as entradas permitidas: não se divide por zero, não há raiz quadrada de negativos e o logaritmo só aceita positivos. Compor, $f(g(x))$, é usar a saída de uma como entrada da outra.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Se $f(x) = 2x + 1$, calcule $f(3)$.',
        pasos: [{ texto: 'Substitua: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Funções afins e inclinação',
      teoria: [
        'Uma função $y = mx + b$ tem como gráfico uma reta. A inclinação $m$ diz quanto $y$ sobe para cada unidade que $x$ avança; o coeficiente $b$ é onde ela corta o eixo y.',
        'Com dois pontos obtém-se a inclinação dividindo a variação de $y$ pela variação de $x$. Depois substitui-se um ponto para isolar $b$.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Reta por $(1, 3)$ e $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, então $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Funções quadráticas',
      teoria: [
        'O gráfico de $y = ax^2 + bx + c$ é uma parábola: abre para cima se $a > 0$ e para baixo se $a < 0$. Seu ponto extremo é o vértice.',
        'O $x$ do vértice é $-\\frac{b}{2a}$; o $y$ se obtém substituindo. O discriminante diz quantas vezes ela corta o eixo x: duas se for positivo, uma se for zero, nenhuma se for negativo.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Vértice de $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: vértice $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Exponenciais e logaritmos',
      teoria: [
        'Numa função exponencial $b^x$ a variável está no expoente: cresce multiplicando, não somando. Assim crescem os juros compostos e as populações.',
        'O logaritmo é a operação inversa: $\\log_b y$ pergunta a que expoente é preciso elevar $b$ para obter $y$. O logaritmo de um produto é a soma dos logaritmos.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Resolva $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Então $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Funções trigonométricas',
      teoria: [
        'Seno e cosseno descrevem coisas que se repetem: ondas, pêndulos, estações. Os ângulos de 30°, 45° e 60° têm valores exatos que vale a pena conhecer.',
        'Em matemática os ângulos costumam ser medidos em radianos: 180° são $\\pi$. O período de $\\sin(bx)$ é $\\frac{2\\pi}{b}$: quanto maior o $b$, mais rápido se repete.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Converta $60^\\circ$ para radianos.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Ângulos',
      teoria: [
        'Dois ângulos são complementares se somam 90° e suplementares se somam 180°. Os três ângulos de qualquer triângulo somam sempre 180°.',
        'Um polígono de $n$ lados pode ser dividido em $n - 2$ triângulos, então seus ângulos somam $180° (n - 2)$. Se for regular, cada ângulo é essa soma dividida por $n$.',
      ],
      formula: '\\text{soma} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Ângulo interno de um hexágono regular.',
        pasos: [{ texto: 'Soma: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Áreas e perímetros',
      teoria: [
        'O perímetro é a medida do contorno de uma figura; a área, a superfície que ela ocupa. Um retângulo tem área base vezes altura, e um triângulo, a metade disso.',
        'O círculo tem área $\\pi r^2$ e perímetro (circunferência) $2\\pi r$. $\\pi$ vale aproximadamente 3,1416.',
      ],
      formula: 'A_{\\triangle} = \\frac{b \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Área de um círculo de raio 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Teorema de Pitágoras',
      teoria: [
        'Num triângulo retângulo, o quadrado da hipotenusa (o lado maior) é igual à soma dos quadrados dos catetos.',
        'Serve para encontrar qualquer lado conhecendo os outros dois e para medir distâncias: a distância entre dois pontos do plano é uma hipotenusa.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Catetos de 6 e 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Volumes',
      teoria: [
        'O volume mede o espaço que um sólido ocupa. Um prisma ou um cilindro têm área da base vezes altura.',
        'Um cone tem um terço do volume do cilindro de mesma base e altura, e uma esfera ocupa $\\frac{4}{3}\\pi r^3$.',
      ],
      formula: 'V_{\\text{cil}} = \\pi r^2 h \\qquad V_{\\text{esf}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Cilindro de raio 2 e altura 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Trigonometria no triângulo',
      teoria: [
        'Num triângulo retângulo, cada ângulo agudo relaciona dois lados: o seno é oposto sobre hipotenusa, o cosseno é adjacente sobre hipotenusa e a tangente é oposto sobre adjacente.',
        'Com um lado e um ângulo obtêm-se os outros lados sem medi-los: assim se calcula a altura de um prédio pela sua sombra.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{op}}{\\text{hip}} \\quad \\cos\\theta = \\frac{\\text{adj}}{\\text{hip}} \\quad \\tan\\theta = \\frac{\\text{op}}{\\text{adj}}',
      ejemplo: {
        enunciado: 'Hipotenusa 10 e ângulo de 30°: cateto oposto.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Média, mediana e moda',
      teoria: [
        'Resumem um conjunto de dados num só número. A média é a soma dividida pela quantidade de dados. A moda é o valor que mais se repete.',
        'A mediana é o dado do meio depois de ordenar; se a quantidade for par, é a média dos dois centrais. Ela resiste melhor que a média aos valores extremos.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Mediana de $3, 9, 4, 7$.',
        pasos: [{ texto: 'Ordene: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Probabilidade',
      teoria: [
        'A probabilidade mede quão possível é um evento, de 0 (impossível) a 1 (certo). Se todos os resultados são igualmente prováveis, é casos favoráveis sobre casos possíveis.',
        'Para dois eventos seguidos, multiplicam-se as probabilidades. Se o que foi tirado não é devolvido, a segunda conta muda: há um elemento a menos.',
      ],
      formula: 'P(A) = \\frac{\\text{favoráveis}}{\\text{possíveis}}',
      ejemplo: {
        enunciado: 'Probabilidade de tirar 6 num dado.',
        pasos: [{ texto: 'Um caso favorável em seis: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Análise combinatória',
      teoria: [
        'Contar sem listar. $n$ objetos diferentes podem ser ordenados de $n!$ formas ($n$ fatorial). Se só se escolhem $k$ e a ordem importa, são $n(n-1)\\cdots$ com $k$ fatores.',
        'Se a ordem não importa (uma equipe, não um pódio), divide-se pelas $k!$ formas de ordenar os escolhidos: são as combinações.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Equipes de 2 entre 4 pessoas.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Distribuição normal',
      teoria: [
        'Muitas medidas (alturas, erros, notas) se distribuem em forma de sino em torno da média $\\mu$; o desvio padrão $\\sigma$ diz quão larga ela é.',
        'Regra 68-95-99,7: cerca de 68% dos dados ficam a um desvio da média, 95% a dois e 99,7% a três. O escore z diz a quantos desvios um dado está.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Média 100, desvio 15: escore z de 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Limites',
      teoria: [
        'O limite diz de que valor $f(x)$ se aproxima quando $x$ se aproxima de um número, mesmo que a função não chegue a valer isso ali. Se a função é contínua, como um polinômio, basta substituir.',
        'Se ao substituir dá $\\frac{0}{0}$, ainda não há resposta: é uma indeterminação. Fatora-se, simplifica-se o fator que dá zero e substitui-se de novo. No infinito mandam os termos de maior grau.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Calcule $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Substituir dá $\\frac{0}{0}$: fatore $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Simplifique: fica $x + 3$.' }, { texto: 'Substitua: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Derivadas',
      teoria: [
        'A derivada mede quão rápido uma função muda: é a inclinação da reta tangente em cada ponto. Se a posição é $f(t)$, sua derivada é a velocidade.',
        'Para polinômios basta a regra da potência: desce-se o expoente multiplicando e tira-se um dele. A derivada de uma soma é a soma das derivadas, e a de uma constante é zero.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Derive $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Regras de derivação',
      teoria: [
        'Há derivadas que vale a pena saber de cor: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ e $(\\cos x)\' = -\\sin x$.',
        'Para um produto usa-se a regra do produto, e para uma função dentro de outra, a regra da cadeia: deriva-se a de fora deixando a de dentro igual e multiplica-se pela derivada da de dentro.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Derive $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Fora: $3(2x + 1)^2$.' }, { texto: 'Dentro: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Integrais',
      teoria: [
        'Integrar é o caminho de volta de derivar: procura-se uma função $F$ cuja derivada seja a que se tem. Como as constantes somem ao derivar, soma-se um $C$.',
        'A integral definida entre $a$ e $b$ mede a área (com sinal) sob a curva. Calcula-se com uma primitiva: $F(b) - F(a)$. Para conferir uma integral, derive o resultado.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Calcule $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Uma primitiva é $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Aplicações do cálculo',
      teoria: [
        'Num máximo ou mínimo a tangente é horizontal, então a derivada vale zero. Esses pontos se chamam críticos, e é assim que se otimiza: a caixa de maior volume, o menor custo.',
        'A integral definida calcula áreas, distâncias percorridas a partir da velocidade ou quantidades acumuladas no tempo.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{máximo ou mínimo}',
      ejemplo: {
        enunciado: 'Onde $f(x) = x^2 - 6x + 2$ tem seu mínimo?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vetores',
      teoria: [
        'Um vetor tem módulo e direção; no plano se escreve com duas componentes. Somam-se e multiplicam-se por um número componente por componente.',
        'O produto escalar multiplica componente por componente e soma: se der zero, os vetores são perpendiculares. O módulo é o comprimento do vetor e se calcula com Pitágoras.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Produto escalar de $(2, 3)$ e $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrizes',
      teoria: [
        'Uma matriz é uma tabela de números em linhas e colunas. Duas matrizes do mesmo tamanho se somam entrada por entrada.',
        'Para multiplicar, cada entrada do resultado é uma linha da primeira vezes uma coluna da segunda: multiplica-se em ordem e soma-se. A ordem importa: $AB$ quase nunca é igual a $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Entrada (1,1) de $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Linha 1 vezes coluna 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinantes',
      teoria: [
        'O determinante é um número calculado a partir de uma matriz quadrada. Se vale zero, a matriz não tem inversa e o sistema associado não tem solução única.',
        'Numa 2×2 é a diagonal principal menos a secundária. Numa 3×3 desenvolve-se por uma linha: cada entrada vezes o determinante do que sobra ao riscar sua linha e sua coluna, alternando sinais.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Determinante de $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Sistemas com matrizes',
      teoria: [
        'Um sistema de equações se escreve como $Ax = b$: a matriz dos coeficientes vezes o vetor das incógnitas. Se $\\det A \\neq 0$ há uma solução única.',
        'A regra de Cramer a dá com determinantes: para cada incógnita troca-se sua coluna por $b$ e divide-se por $\\det A$. Também dá para usar a inversa: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Resolva $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, e portanto $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Proposições e tabelas-verdade',
      teoria: [
        'Uma proposição é uma afirmação verdadeira (1) ou falsa (0). Combinam-se com conectivos: não ($\\lnot$), e ($\\land$), ou ($\\lor$), se… então ($\\rightarrow$) e se e somente se ($\\leftrightarrow$).',
        'A implicação $p \\rightarrow q$ só é falsa quando $p$ é verdadeira e $q$ falsa. Uma tabela-verdade testa todas as combinações; se dá verdadeira em todas, é uma tautologia.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Com $p = 1$ e $q = 0$, quanto vale $p \\rightarrow q$?',
        pasos: [{ texto: 'De algo verdadeiro sai algo falso: a implicação é falsa, vale $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Conjuntos',
      teoria: [
        'Um conjunto é uma coleção de elementos sem repetir. A união $A \\cup B$ junta os dos dois; a interseção $A \\cap B$ fica com os comuns.',
        'Ao contar uma união, os comuns seriam contados duas vezes: por isso são subtraídos (princípio da inclusão-exclusão). Um conjunto de $n$ elementos tem $2^n$ subconjuntos.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 jogam futebol, 15 basquete e 5 os dois. Quantos jogam algo?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Bases numéricas',
      teoria: [
        'Contamos na base 10, mas os computadores usam a base 2 (binário): só os dígitos 0 e 1. Cada posição vale uma potência da base: 1, 2, 4, 8, 16…',
        'Para passar para decimal, somam-se os valores das posições. Para passar para binário, divide-se por 2 várias vezes e leem-se os restos de baixo para cima. O hexadecimal (base 16) usa de A a F para 10 a 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Passe $13$ para binário.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'De baixo para cima: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Sequências e indução',
      teoria: [
        'A indução demonstra que algo vale para todos os naturais: prova-se para o primeiro e mostra-se que, se vale para $n$, também vale para $n + 1$. É como uma fileira de peças de dominó.',
        'Assim se provam fórmulas como a soma de Gauss ou a dos ímpares. Uma sequência recorrente define cada termo a partir do anterior.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Soma de 1 a 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'O cálculo mental treina a memória de trabalho e diz na hora se um resultado faz sentido. Não se trata de pura velocidade, e sim de quebrar os números em pedaços fáceis.',
      errores: [
        'Somar em coluna de cabeça: os "vai um" se perdem. Vá do maior para o menor.',
        'Esquecer de compensar ao arredondar: se você somou 50 em vez de 49, tire 1.',
        'Confundir 10 % com dividir por 100: é dividir por 10.',
      ],
      consejo: 'Pouco e sempre: uma rodada por dia vale mais que dez no domingo. Antes de usar a calculadora, estime o resultado de cabeça.',
    },
    aritmetica: {
      intro: 'A aritmética é a base de todo o resto: a ordem das operações, os números primos e as potências aparecem em cada unidade seguinte.',
      errores: [
        'Fazer as contas da esquerda para a direita sem respeitar a ordem: primeiro parênteses, depois potências, depois multiplicações e divisões.',
        'Achar que $(-3)^2$ e $-3^2$ são iguais: o primeiro dá 9 e o segundo −9.',
        'Somar expoentes ao somar potências: $2^3 + 2^2$ não é $2^5$.',
      ],
      consejo: 'Escreva cada passo numa linha nova. Quando errar, abra «Ver passos» e procure a linha exata onde você se desviou.',
    },
    fracciones: {
      intro: 'Frações, decimais e porcentagens são três jeitos de escrever a mesma coisa: uma parte de um todo. As proporções servem para receitas, mapas, descontos e conversões.',
      errores: [
        'Somar numeradores e denominadores: $\\frac{1}{2} + \\frac{1}{3}$ não é $\\frac{2}{5}$. Procure o denominador comum.',
        'Somar dois descontos seguidos: 20 % e depois 10 % não é 30 %.',
        'Usar a regra de três direta numa proporção inversa: mais trabalhadores levam menos dias.',
      ],
      consejo: 'Passe para a forma que for mais cômoda: a porcentagem para decimal para multiplicar, a fração para simplificar. E pergunte-se antes se o resultado deve sair maior ou menor.',
    },
    algebra: {
      intro: 'A álgebra usa letras para falar de números que você ainda não conhece. Isolar a incógnita é fazer a mesma coisa nos dois lados da equação até ela ficar sozinha.',
      errores: [
        'Passar um termo para o outro lado sem trocar o sinal.',
        'Esquecer de inverter a desigualdade ao multiplicar ou dividir por um negativo.',
        'Cortar parcelas numa fração: em $\\frac{x + 2}{2}$ o 2 não se cancela.',
      ],
      consejo: 'Confira cada solução substituindo-a na equação original: se não bater, há um erro em algum passo.',
    },
    funciones: {
      intro: 'Uma função descreve como uma grandeza depende de outra. Ler o gráfico (onde sobe, onde corta os eixos, quão rápido cresce) importa tanto quanto calculá-la.',
      errores: [
        'Confundir $f(x + 1)$ com $f(x) + 1$.',
        'Esquecer o domínio: raízes de negativos, divisões por zero e logaritmos de números não positivos.',
        'Misturar graus e radianos nas funções trigonométricas.',
      ],
      consejo: 'Faça o gráfico de cada função com «Testar na ferramenta» e mude um número de cada vez para ver o que ele faz com a curva.',
    },
    geometria: {
      intro: 'A geometria mede formas e espaços: ângulos, áreas, volumes e distâncias. Pitágoras e a trigonometria ligam os comprimentos aos ângulos.',
      errores: [
        'Confundir perímetro (a borda) com área (a superfície).',
        'Usar o diâmetro em vez do raio em $\\pi r^2$.',
        'Esquecer as unidades ao quadrado ou ao cubo: m² para áreas, m³ para volumes.',
      ],
      consejo: 'Faça sempre um desenho, mesmo à mão livre, e marque nele os dados e o que você procura.',
    },
    probabilidad: {
      intro: 'A estatística resume dados e a probabilidade mede a incerteza. Juntas, ajudam a decidir com informação incompleta.',
      errores: [
        'Somar probabilidades de eventos que podem acontecer ao mesmo tempo.',
        'Esquecer que, sem reposição, o total muda na segunda retirada.',
        'Usar permutações quando a ordem não importa, ou combinações quando importa.',
      ],
      consejo: 'Antes de calcular, conte quantos resultados são possíveis e decida se a ordem importa. Uma estimativa rápida evita respostas impossíveis, como uma probabilidade maior que 1.',
    },
    calculo: {
      intro: 'O cálculo estuda a mudança: a derivada mede quão rápido algo muda e a integral quanto se acumula. É a língua da física, da economia e da engenharia.',
      errores: [
        'Dar por terminado um limite que dá $\\frac{0}{0}$: é uma indeterminação e é preciso simplificar.',
        'Derivar um produto multiplicando as derivadas: use a regra do produto.',
        'Esquecer de multiplicar pela derivada de dentro na regra da cadeia.',
      ],
      consejo: 'Confira suas integrais derivando o resultado, e suas derivadas olhando a inclinação no gráfico.',
    },
    lineal: {
      intro: 'A álgebra linear trabalha com muitos números ao mesmo tempo em vetores e matrizes. Está por trás dos gráficos 3D, da inteligência artificial e dos grandes sistemas de equações.',
      errores: [
        'Multiplicar matrizes entrada por entrada: o produto é linha vezes coluna.',
        'Supor que $AB = BA$: quase nunca vale.',
        'Esquecer de alternar os sinais ao desenvolver um determinante 3×3.',
      ],
      consejo: 'Escreva as matrizes bem alinhadas e com calma, e confira a solução de um sistema substituindo-a em todas as equações.',
    },
    logica: {
      intro: 'A lógica estuda o que decorre de quê, e a matemática discreta conta e organiza objetos separados. São a base da programação e das demonstrações.',
      errores: [
        'Achar que uma implicação com premissa falsa é falsa: ela só é falsa quando a premissa é verdadeira e a conclusão falsa.',
        'Contar duas vezes os elementos comuns ao unir conjuntos.',
        'Ler os restos de cima para baixo ao passar para binário: eles vão de baixo para cima.',
      ],
      consejo: 'Na dúvida, faça a tabela completa ou escreva todos os casos: na matemática discreta, enumerar é uma forma válida de conferir.',
    },
  },
}
