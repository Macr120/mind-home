import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: '心算',
    aritmetica: '算术',
    fracciones: '分数与比例',
    algebra: '代数',
    funciones: '函数',
    geometria: '几何',
    probabilidad: '概率与统计',
    calculo: '微积分',
    lineal: '线性代数',
    logica: '逻辑与离散数学',
  },
  lecciones: {
    'men-sumas': {
      titulo: '加减法心算',
      teoria: [
        '心算时不列竖式：把第二个数拆成百位、十位和个位，从大到小一部分一部分地加。',
        '另一个技巧是凑整：加 49 就先加 50 再减 1。关键是脑子里一次只记一个数。',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: '心算 $67 + 25$。',
        pasos: [{ texto: '把 25 拆开：$20 + 5$。' }, { texto: '$67 + 20 = 87$。' }, { texto: '$87 + 5 = 92$。' }],
      },
    },
    'men-tablas': {
      titulo: '乘法口诀',
      teoria: [
        '乘法口诀是所有心算的基础。哪一句想不起来，就从简单的推出来：5 和 10 的乘法几乎不会错。',
        '拆开因数：$7 \\times 8$ 就是 $7 \\times 5 + 7 \\times 3$。11 到 15 的乘法也一样，$13 \\times 6$ 就是 $10 \\times 6 + 3 \\times 6$。',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: '计算 $7 \\times 8$。',
        pasos: [{ texto: '$7 \\times 5 = 35$，$7 \\times 3 = 21$。' }, { texto: '$35 + 21 = 56$。' }],
      },
    },
    'men-trucos': {
      titulo: '乘法速算技巧',
      teoria: [
        '有些数藏着捷径。乘 5 是乘 10 再取一半；乘 9 是乘 10 再减去这个数；乘 25 是乘 100 再除以 4；乘 99 是乘 100 再减去这个数。',
        '两位数乘 11：把两位数字相加，结果放在中间。$36 \\times 11$：$3 + 6 = 9$，所以是 396。如果和超过 9，就向第一位进 1。',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: '计算 $48 \\times 25$。',
        pasos: [{ texto: '乘 100：$4800$。' }, { texto: '除以 4：$1200$。' }],
      },
    },
    'men-porcentajes': {
      titulo: '百分数心算',
      teoria: [
        '10% 就是把小数点向左移一位，50% 就是一半。几乎所有百分数都能用这两块拼出来。',
        '5% 是 10% 的一半；20% 是 10% 的两倍；15% 是 10% + 5%；25% 是四分之一；75% 是 50% + 25%。',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: '240 的 15% 小费是多少？',
        pasos: [{ texto: '10%：$24$。5%：$12$。' }, { texto: '$24 + 12 = 36$。' }],
      },
    },
    'ari-jerarquia': {
      titulo: '运算顺序',
      teoria: [
        '当一个式子里有多种运算时，不能简单地从左往右算：有一个约定好的顺序，保证每个人都得到同样的结果。',
        '先算括号，再算乘方和开方，然后算乘除，最后算加减。同一级的运算从左往右依次进行。',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: '计算 $3 + 4 \\times 2^2$。',
        pasos: [{ texto: '乘方：$2^2 = 4$。' }, { texto: '乘法：$4 \\times 4 = 16$。' }, { texto: '加法：$3 + 16 = 19$。' }],
      },
    },
    'ari-divisibilidad': {
      titulo: '整除与质数',
      teoria: [
        '质数只能被 1 和它本身整除：2、3、5、7、11…… 每个大于 1 的整数都能以唯一的方式写成质数的乘积。',
        '由这个分解可以求出最大公约数（公共质因数取最低次幂）和最小公倍数（所有质因数取最高次幂）。',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: '求 $\\gcd(12, 18)$ 和 $\\operatorname{lcm}(12, 18)$。',
        pasos: [
          { texto: '分解：$12 = 2^2 \\cdot 3$，$18 = 2 \\cdot 3^2$。' },
          { texto: '公共的取最低次幂：$\\gcd = 2 \\cdot 3 = 6$。' },
          { texto: '全部取最高次幂：$\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$。' },
        ],
      },
    },
    'ari-potencias': {
      titulo: '乘方与开方',
      teoria: [
        '乘方就是重复相乘：$a^n$ 表示把底数 $a$ 自乘 $n$ 次。平方根正好相反：找一个数，使它的平方等于被开方数。',
        '底数相同时，相乘指数相加，相除指数相减。幂的乘方，指数相乘。',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: '化简 $\\frac{x^5 \\cdot x^3}{x^2}$。',
        pasos: [{ texto: '相乘指数相加：$x^{5+3} = x^8$。' }, { texto: '相除指数相减：$x^{8-2} = x^6$。' }],
      },
    },
    'ari-cientifica': {
      titulo: '科学记数法',
      teoria: [
        '它用来书写非常大或非常小的数，而不必写一长串零：一个 1 到 10 之间的数乘以 10 的幂。',
        '指数表示小数点移动了几位：数很大时为正，小于 1 时为负。相乘时，数字相乘、指数相加。',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: '用科学记数法表示 $0.00052$。',
        pasos: [{ texto: '小数点向右移动 4 位，得到 $5.2$。' }, { texto: '指数为负：$5.2 \\times 10^{-4}$。' }],
      },
    },
    'fra-fracciones': {
      titulo: '分数运算',
      teoria: [
        '分数 $\\frac{a}{b}$ 表示把整体平均分成 $b$ 份，取其中的 $a$ 份。分子分母同时除以同一个数就能约分。',
        '加减要先通分。乘法是分子乘分子、分母乘分母。除法是乘以除数的倒数。',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: '计算 $\\frac{1}{4} + \\frac{2}{3}$。',
        pasos: [{ texto: '通分为 12：$\\frac{3}{12} + \\frac{8}{12}$。' }, { texto: '分子相加：$\\frac{11}{12}$。' }],
      },
    },
    'fra-decimales': {
      titulo: '小数',
      teoria: [
        '小数是分数的另一种写法：$\\frac{3}{4}$ 就是 $3 \\div 4 = 0.75$。分母只含质因数 2 和 5 的分数，能化成有限小数。',
        '小数相乘时，先按整数相乘，再看两个因数一共有几位小数，就从积的右边数出几位点上小数点。',
      ],
      ejemplo: {
        enunciado: '计算 $1.2 \\times 0.3$。',
        pasos: [{ texto: '$12 \\times 3 = 36$。' }, { texto: '一共两位小数：$0.36$。' }],
      },
    },
    'fra-porcentajes': {
      titulo: '百分数',
      teoria: [
        '百分数是分母为 100 的分数：25% 就是 $\\frac{25}{100} = 0.25$。求一个量的 $p$%，就是把它乘以 $\\frac{p}{100}$。',
        '增加 $p$% 就乘以 $1 + \\frac{p}{100}$；打折减少 $p$% 就乘以 $1 - \\frac{p}{100}$。这样一步就能算出结果。',
      ],
      formula: 'N \\text{ 的 } p\\,\\% = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: '一件 800 的外套优惠 15%。要付多少？',
        pasos: [{ texto: '系数：$1 - 0.15 = 0.85$。' }, { texto: '$800 \\times 0.85 = 680$。' }],
      },
    },
    'fra-regla3': {
      titulo: '比例',
      teoria: [
        '如果一个量扩大到 2 倍，另一个量也扩大到 2 倍（本子越多，钱越多），这两个量成正比例。这时它们的比相等，可以交叉相乘求解。',
        '如果一个量扩大到 2 倍，另一个量缩小到一半（人越多，天数越少），它们成反比例。这时保持不变的是乘积。',
      ],
      formula: '\\text{正比例: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{反比例: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: '3 kg 卖 45，5 kg 卖多少？',
        pasos: [{ texto: '正比例：$x = \\frac{45 \\times 5}{3}$。' }, { texto: '$x = 75$。' }],
      },
    },
    'alg-expresiones': {
      titulo: '代数式',
      teoria: [
        '在代数里，字母代表可以变化的数。像 $3x^2 - 2x + 1$ 这样的式子由若干项组成；字母部分相同的项（$5x$ 和 $-2x$）是同类项，可以合并。',
        '因式分解就是把式子写成乘积的形式。二次三项式 $x^2 + bx + c$ 可以通过找两个和为 $b$、积为 $c$ 的数来分解。',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: '因式分解 $x^2 - 5x + 6$。',
        pasos: [{ texto: '和为 $-5$、积为 $6$ 的两个数：$-2$ 和 $-3$。' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$。' }],
      },
    },
    'alg-lineales': {
      titulo: '一元一次方程',
      teoria: [
        '方程是含有未知数的等式。解方程就是找出使等式成立的值。黄金法则：等号一边怎么做，另一边也怎么做。',
        '先去括号，把含 $x$ 的项移到一边、数移到另一边，最后除以 $x$ 的系数。随时可以代入检验。',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: '解 $2(x + 3) = 5x - 9$。',
        pasos: [{ texto: '去括号：$2x + 6 = 5x - 9$。' }, { texto: '移项：$6 + 9 = 5x - 2x$，即 $15 = 3x$。' }, { texto: '$x = 5$。' }],
      },
    },
    'alg-cuadraticas': {
      titulo: '一元二次方程',
      teoria: [
        '一元二次方程的形式是 $ax^2 + bx + c = 0$，可能有两个、一个或没有实数解：它们就是抛物线与 x 轴的交点。',
        '如果容易因式分解，令每个因式等于零就得到解。否则求根公式总能用；判别式 $\\Delta = b^2 - 4ac$ 告诉你有几个解。',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: '解 $x^2 - x - 6 = 0$。',
        pasos: [{ texto: '因式分解：$(x - 3)(x + 2) = 0$。' }, { texto: '解：$x = 3$ 和 $x = -2$。' }],
      },
    },
    'alg-sistemas': {
      titulo: '方程组',
      teoria: [
        '二元一次方程组由两个含两个未知数的方程组成；它的解是同时满足两个方程的一对数 $(x, y)$，也就是两条直线的交点。',
        '加减消元法：给方程乘上适当的数，使相加时消去一个未知数。代入消元法：用一个未知数表示另一个，再代入另一个方程。',
      ],
      ejemplo: {
        enunciado: '解 $x + y = 7$ 和 $x - y = 1$。',
        pasos: [{ texto: '两式相加：$2x = 8$，所以 $x = 4$。' }, { texto: '代入：$4 + y = 7$，所以 $y = 3$。' }],
      },
    },
    'alg-desigualdades': {
      titulo: '不等式',
      teoria: [
        '不等式用 $<$、$>$、$\\le$ 或 $\\ge$ 比较大小，它的解不是一个数，而是一个区间：所有使它成立的值。',
        '解法和方程一样，但有一个重要区别：两边同乘或同除以一个负数时，不等号方向要改变。',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: '解 $-3x + 4 \\ge 10$。',
        pasos: [{ texto: '两边减 4：$-3x \\ge 6$。' }, { texto: '除以 $-3$ 并改变方向：$x \\le -2$。' }],
      },
    },
    'fun-concepto': {
      titulo: '什么是函数',
      teoria: [
        '函数是一种对应规则：每个输入 $x$ 都对应唯一一个输出 $f(x)$。求函数值就是把 $x$ 换成一个数。',
        '定义域是允许的输入：不能除以零，负数不能开平方，对数只接受正数。复合函数 $f(g(x))$ 就是把一个函数的输出作为另一个函数的输入。',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: '已知 $f(x) = 2x + 1$，求 $f(3)$。',
        pasos: [{ texto: '代入：$2(3) + 1$。' }, { texto: '$f(3) = 7$。' }],
      },
    },
    'fun-lineales': {
      titulo: '一次函数与斜率',
      teoria: [
        '一次函数 $y = mx + b$ 的图像是一条直线。斜率 $m$ 表示 $x$ 每增加 1，$y$ 增加多少；截距 $b$ 是直线与 y 轴的交点。',
        '已知两点，用 $y$ 的变化量除以 $x$ 的变化量求斜率。再代入一个点求出 $b$。',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: '过 $(1, 3)$ 和 $(3, 7)$ 的直线。',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$。' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$，所以 $y = 2x + 1$。' }],
      },
    },
    'fun-cuadraticas': {
      titulo: '二次函数',
      teoria: [
        '$y = ax^2 + bx + c$ 的图像是抛物线：$a > 0$ 时开口向上，$a < 0$ 时开口向下。它的最高点或最低点就是顶点。',
        '顶点的横坐标是 $-\\frac{b}{2a}$，纵坐标代入求得。判别式告诉你抛物线与 x 轴有几个交点：大于零有两个，等于零有一个，小于零没有。',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: '$y = x^2 - 4x + 1$ 的顶点。',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$。' }, { texto: '$k = 4 - 8 + 1 = -3$：顶点 $(2, -3)$。' }],
      },
    },
    'fun-exponenciales': {
      titulo: '指数与对数',
      teoria: [
        '在指数函数 $b^x$ 中，变量在指数上：它靠相乘而不是相加增长。复利和人口就是这样增长的。',
        '对数是它的逆运算：$\\log_b y$ 问的是 $b$ 要乘几次方才能得到 $y$。乘积的对数等于对数之和。',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: '解 $2^x = 32$。',
        pasos: [{ texto: '$32 = 2^5$。' }, { texto: '所以 $x = 5$。' }],
      },
    },
    'fun-trigonometricas': {
      titulo: '三角函数',
      teoria: [
        '正弦和余弦描述会重复的事物：波、钟摆、季节。30°、45° 和 60° 有值得记住的精确值。',
        '数学里常用弧度来量角：180° 等于 $\\pi$。$\\sin(bx)$ 的周期是 $\\frac{2\\pi}{b}$：$b$ 越大，重复得越快。',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: '把 $60^\\circ$ 化成弧度。',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$。' }],
      },
    },
    'geo-angulos': {
      titulo: '角',
      teoria: [
        '两个角相加等于 90° 叫互余，等于 180° 叫互补。任何三角形的三个内角之和总是 180°。',
        '$n$ 边形可以分成 $n - 2$ 个三角形，所以内角和是 $180° (n - 2)$。如果是正多边形，每个角就是这个和除以 $n$。',
      ],
      formula: '\\text{内角和} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: '正六边形的一个内角。',
        pasos: [{ texto: '内角和：$180 \\cdot 4 = 720$。' }, { texto: '$720 \\div 6 = 120^\\circ$。' }],
      },
    },
    'geo-areas': {
      titulo: '面积与周长',
      teoria: [
        '周长是图形边界的长度，面积是它围成的大小。长方形面积是长乘宽，三角形面积是底乘高的一半。',
        '圆的面积是 $\\pi r^2$，周长是 $2\\pi r$。$\\pi$ 约等于 3.1416。',
      ],
      formula: 'S_{\\triangle} = \\frac{a \\cdot h}{2} \\qquad S_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: '半径为 3 的圆的面积。',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$。' }],
      },
    },
    'geo-pitagoras': {
      titulo: '勾股定理',
      teoria: [
        '在直角三角形中，斜边（最长的边）的平方等于两条直角边的平方和。',
        '已知两条边就能求第三条边，也能用来量距离：平面上两点之间的距离就是一条斜边。',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: '直角边为 6 和 8。',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$。' }, { texto: '$c = 10$。' }],
      },
    },
    'geo-volumenes': {
      titulo: '体积',
      teoria: [
        '体积衡量一个立体占多大空间。棱柱和圆柱的体积是底面积乘高。',
        '圆锥的体积是等底等高圆柱的三分之一，球的体积是 $\\frac{4}{3}\\pi r^3$。',
      ],
      formula: 'V_{\\text{圆柱}} = \\pi r^2 h \\qquad V_{\\text{球}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: '半径 2、高 5 的圆柱。',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$。' }],
      },
    },
    'geo-trigonometria': {
      titulo: '解直角三角形',
      teoria: [
        '在直角三角形中，每个锐角都联系着两条边：正弦是对边比斜边，余弦是邻边比斜边，正切是对边比邻边。',
        '知道一条边和一个角，不用测量就能求出其他边：利用影子算楼高就是这样做的。',
      ],
      formula: '\\sin\\theta = \\frac{\\text{对边}}{\\text{斜边}} \\quad \\cos\\theta = \\frac{\\text{邻边}}{\\text{斜边}} \\quad \\tan\\theta = \\frac{\\text{对边}}{\\text{邻边}}',
      ejemplo: {
        enunciado: '斜边 10，角 30°，求对边。',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$。' }],
      },
    },
    'pro-centrales': {
      titulo: '平均数、中位数与众数',
      teoria: [
        '它们用一个数来概括一组数据。平均数是总和除以个数，众数是出现次数最多的值。',
        '中位数是排序后位于中间的数；个数为偶数时，取中间两个数的平均数。它比平均数更不容易受极端值影响。',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: '$3, 9, 4, 7$ 的中位数。',
        pasos: [{ texto: '排序：$3, 4, 7, 9$。' }, { texto: '$\\frac{4 + 7}{2} = 5.5$。' }],
      },
    },
    'pro-simple': {
      titulo: '概率',
      teoria: [
        '概率衡量一个事件发生的可能性，从 0（不可能）到 1（必然）。如果每种结果可能性相同，概率就是有利情况数除以所有可能情况数。',
        '两个事件接连发生时，概率相乘。如果取出后不放回，第二次的计数会变：少了一个。',
      ],
      formula: 'P(A) = \\frac{\\text{有利}}{\\text{全部}}',
      ejemplo: {
        enunciado: '掷一个骰子得到 6 的概率。',
        pasos: [{ texto: '六种中有一种：$\\frac{1}{6}$。' }],
      },
    },
    'pro-combinatoria': {
      titulo: '排列组合',
      teoria: [
        '不用一一列举就能计数。$n$ 个不同的物体有 $n!$ 种排法（$n$ 的阶乘）。如果只选 $k$ 个且顺序有关，就是 $n(n-1)\\cdots$，共 $k$ 个因数。',
        '如果顺序无关（选队伍，不是排名次），就再除以选中者的 $k!$ 种排法：这就是组合。',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: '从 4 人中选 2 人组队。',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$。' }],
      },
    },
    'pro-normal': {
      titulo: '正态分布',
      teoria: [
        '很多测量值（身高、误差、成绩）都以平均数 $\\mu$ 为中心呈钟形分布；标准差 $\\sigma$ 表示钟形有多宽。',
        '68-95-99.7 法则：约 68% 的数据在平均数上下 1 个标准差以内，95% 在 2 个以内，99.7% 在 3 个以内。z 分数表示一个值离平均数有几个标准差。',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: '平均数 100，标准差 15：130 的 z 分数。',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$。' }],
      },
    },
    'cal-limites': {
      titulo: '极限',
      teoria: [
        '极限描述当 $x$ 趋近某个数时 $f(x)$ 趋近哪个值，即使函数在那一点并不取这个值。如果函数是连续的，比如多项式，直接代入即可。',
        '如果代入得到 $\\frac{0}{0}$，还没有答案：这是未定式。先因式分解，约去为零的因子，再代入。趋于无穷时由最高次项决定。',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: '求 $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$。',
        pasos: [{ texto: '代入得 $\\frac{0}{0}$：因式分解 $x^2 - 9 = (x - 3)(x + 3)$。' }, { texto: '约分：剩下 $x + 3$。' }, { texto: '代入：$3 + 3 = 6$。' }],
      },
    },
    'cal-derivadas': {
      titulo: '导数',
      teoria: [
        '导数衡量函数变化有多快：它是每一点处切线的斜率。如果位置是 $f(t)$，它的导数就是速度。',
        '对多项式来说，幂法则就够了：把指数作为系数移到前面，再把指数减一。和的导数等于导数的和，常数的导数为零。',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: '求 $f(x) = 4x^3 - 2x + 7$ 的导数。',
        pasos: [{ texto: '$4x^3 \\to 12x^2$，$\\;-2x \\to -2$，$\\;7 \\to 0$。' }, { texto: '$f\'(x) = 12x^2 - 2$。' }],
      },
    },
    'cal-reglas': {
      titulo: '求导法则',
      teoria: [
        '有些导数值得记住：$(e^x)\' = e^x$，$(\\sin x)\' = \\cos x$，$(\\cos x)\' = -\\sin x$。',
        '乘积用乘积法则；函数套函数用链式法则：保持内层不变对外层求导，再乘以内层的导数。',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: '求 $f(x) = (2x + 1)^3$ 的导数。',
        pasos: [{ texto: '外层：$3(2x + 1)^2$。' }, { texto: '内层：$(2x + 1)\' = 2$。' }, { texto: '$f\'(x) = 6(2x + 1)^2$。' }],
      },
    },
    'cal-integrales': {
      titulo: '积分',
      teoria: [
        '积分是求导的逆过程：寻找一个函数 $F$，使它的导数等于已知函数。因为求导时常数会消失，所以要加上 $C$。',
        '从 $a$ 到 $b$ 的定积分衡量曲线下方的（带符号）面积。用原函数计算：$F(b) - F(a)$。要检验积分，就对结果求导。',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: '求 $\\int_0^2 3x^2\\,dx$。',
        pasos: [{ texto: '一个原函数是 $F(x) = x^3$。' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$。' }],
      },
    },
    'cal-aplicaciones': {
      titulo: '微积分的应用',
      teoria: [
        '在最大值或最小值处切线是水平的，所以导数为零。这些点叫临界点，优化问题就这样解决：体积最大的盒子、最低的成本。',
        '定积分可以计算面积、由速度求出的路程，或随时间累积的量。',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{最大值或最小值}',
      ejemplo: {
        enunciado: '$f(x) = x^2 - 6x + 2$ 在哪里取得最小值？',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$。' }, { texto: '$x = 3$。' }],
      },
    },
    'lin-vectores': {
      titulo: '向量',
      teoria: [
        '向量有大小和方向；在平面上用两个分量表示。向量的加法和数乘都是逐个分量进行的。',
        '点积是对应分量相乘再相加：如果为零，两个向量垂直。向量的模就是它的长度，用勾股定理计算。',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: '$(2, 3)$ 与 $(4, -1)$ 的点积。',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$。' }],
      },
    },
    'lin-matrices': {
      titulo: '矩阵',
      teoria: [
        '矩阵是按行和列排列的数表。两个大小相同的矩阵逐个元素相加。',
        '相乘时，结果的每个元素是第一个矩阵的一行乘第二个矩阵的一列：按顺序相乘再相加。顺序很重要：$AB$ 几乎从不等于 $BA$。',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: '$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$ 的 (1,1) 元素。',
        pasos: [{ texto: '第 1 行乘第 1 列：$1 \\cdot 5 + 2 \\cdot 7 = 19$。' }],
      },
    },
    'lin-determinantes': {
      titulo: '行列式',
      teoria: [
        '行列式是由方阵算出的一个数。如果它为零，矩阵没有逆矩阵，对应的方程组也没有唯一解。',
        '2×2 矩阵的行列式是主对角线减去副对角线。3×3 则按一行展开：每个元素乘以划去它所在行和列后剩下部分的行列式，符号交替。',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: '$\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$ 的行列式。',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$。' }],
      },
    },
    'lin-sistemas': {
      titulo: '用矩阵解方程组',
      teoria: [
        '方程组可以写成 $Ax = b$：系数矩阵乘以未知数向量。如果 $\\det A \\neq 0$，就有唯一解。',
        '克拉默法则用行列式给出解：对每个未知数，把它所在的列换成 $b$，再除以 $\\det A$。也可以用逆矩阵：$x = A^{-1}b$。',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: '解 $x + y = 5$，$x - y = 1$。',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$。' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$，所以 $y = 2$。' }],
      },
    },
    'log-proposiciones': {
      titulo: '命题与真值表',
      teoria: [
        '命题是一个要么真（1）要么假（0）的陈述。用联结词组合：非（$\\lnot$）、且（$\\land$）、或（$\\lor$）、如果…那么（$\\rightarrow$）以及当且仅当（$\\leftrightarrow$）。',
        '蕴含 $p \\rightarrow q$ 只有在 $p$ 真而 $q$ 假时才为假。真值表会尝试所有组合；如果全部为真，就是重言式。',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: '当 $p = 1$、$q = 0$ 时，$p \\rightarrow q$ 等于多少？',
        pasos: [{ texto: '由真推出假：蕴含为假，值为 $0$。' }],
      },
    },
    'log-conjuntos': {
      titulo: '集合',
      teoria: [
        '集合是不重复元素的汇集。并集 $A \\cup B$ 把两者的元素合在一起；交集 $A \\cap B$ 只保留共有的元素。',
        '计算并集时，共有的元素会被数两次：所以要减去它们（容斥原理）。有 $n$ 个元素的集合有 $2^n$ 个子集。',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 人踢足球，15 人打篮球，5 人两样都玩。有多少人至少玩一样？',
        pasos: [{ texto: '$20 + 15 - 5 = 30$。' }],
      },
    },
    'log-bases': {
      titulo: '进制',
      teoria: [
        '我们用十进制计数，而计算机用二进制：只有数字 0 和 1。每一位代表基数的一个幂：1、2、4、8、16…',
        '转换成十进制，就把各位的值相加。转换成二进制，就反复除以 2，从下往上读余数。十六进制（基数 16）用 A 到 F 表示 10 到 15。',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: '把 $13$ 转换成二进制。',
        pasos: [{ texto: '$13 \\to 1$，$6 \\to 0$，$3 \\to 1$，$1 \\to 1$。' }, { texto: '从下往上：$1101_2$。' }],
      },
    },
    'log-induccion': {
      titulo: '数列与归纳法',
      teoria: [
        '数学归纳法证明某个结论对所有自然数成立：先验证第一个数成立，再证明如果对 $n$ 成立，那么对 $n + 1$ 也成立。就像一排多米诺骨牌。',
        '高斯求和公式和奇数和公式都是这样证明的。递推数列用前一项来确定每一项。',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: '从 1 加到 10。',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$。' }],
      },
    },
  },
  guias: {
    mental: {
      intro: '心算能锻炼工作记忆，并让你马上知道一个结果是否合理。关键不在于速度本身，而在于把数字拆成容易算的小块。',
      errores: [
        '在脑子里列竖式：容易丢掉进位。从大的位往小的位算。',
        '凑整后忘了补回：如果加的是 50 而不是 49，就要减去 1。',
        '把 10 % 当成除以 100：其实是除以 10。',
      ],
      consejo: '少量多次：每天一轮胜过周日十轮。用计算器之前，先在心里估算结果。',
    },
    aritmetica: {
      intro: '算术是其他一切的基础：运算顺序、质数和乘方会出现在后面的每个单元里。',
      errores: [
        '不按运算顺序从左到右算：先括号，再乘方，然后乘除。',
        '以为 $(-3)^2$ 和 $-3^2$ 一样：前者是 9，后者是 −9。',
        '乘方相加时把指数相加：$2^3 + 2^2$ 不等于 $2^5$。',
      ],
      consejo: '每一步写一行。出错时打开“查看步骤”，找到你偏离的那一行。',
    },
    fracciones: {
      intro: '分数、小数和百分数是同一件事的三种写法：整体的一部分。比例用于食谱、地图、折扣和单位换算。',
      errores: [
        '分子加分子、分母加分母：$\\frac{1}{2} + \\frac{1}{3}$ 不等于 $\\frac{2}{5}$。要先通分。',
        '把连续两次折扣直接相加：先打八折再打九折不等于打七折。',
        '在反比例里用正比例的算法：人越多，用的天数越少。',
      ],
      consejo: '换成最方便的形式：乘法时把百分数化成小数，约分时用分数。并且先想一想结果应该变大还是变小。',
    },
    algebra: {
      intro: '代数用字母表示还不知道的数。解方程就是在两边做同样的事，直到只剩下未知数。',
      errores: [
        '移项时忘了变号。',
        '乘或除以负数时忘了改变不等号的方向。',
        '在分数里约掉加数：$\\frac{x + 2}{2}$ 里的 2 不能约掉。',
      ],
      consejo: '把每个解代回原方程检验：如果不成立，某一步一定有错。',
    },
    funciones: {
      intro: '函数描述一个量如何依赖另一个量。读懂它的图像（哪里上升、与坐标轴交在哪里、增长有多快）和计算函数值一样重要。',
      errores: [
        '把 $f(x + 1)$ 和 $f(x) + 1$ 混为一谈。',
        '忘了定义域：负数开平方、除以零，以及非正数的对数。',
        '在三角函数里混用角度和弧度。',
      ],
      consejo: '用“在工具中试试”画出每个函数，每次只改一个数，看看它对曲线有什么影响。',
    },
    geometria: {
      intro: '几何测量形状和空间：角、面积、体积和距离。勾股定理和三角函数把长度和角度联系起来。',
      errores: [
        '把周长（边）和面积（面）混淆。',
        '在 $\\pi r^2$ 中用直径代替半径。',
        '忘了平方或立方单位：面积用 m²，体积用 m³。',
      ],
      consejo: '一定要画图，哪怕是随手画，并在图上标出已知条件和要求的量。',
    },
    probabilidad: {
      intro: '统计用来概括数据，概率用来衡量不确定性。两者结合，能帮助你在信息不完整时做出决定。',
      errores: [
        '把可能同时发生的事件的概率直接相加。',
        '忘了不放回抽取时，第二次的总数会改变。',
        '顺序无关时用排列，顺序有关时却用组合。',
      ],
      consejo: '计算之前，先数一数可能的结果有多少，并判断顺序是否重要。快速估算能避免不可能的答案，比如大于 1 的概率。',
    },
    calculo: {
      intro: '微积分研究变化：导数衡量变化有多快，积分衡量累积了多少。它是物理、经济和工程的语言。',
      errores: [
        '算出 $\\frac{0}{0}$ 就以为极限算完了：这是未定式，需要化简。',
        '求乘积的导数时把两个导数相乘：要用乘积法则。',
        '用链式法则时忘了乘以内层的导数。',
      ],
      consejo: '用对结果求导来检验积分，用观察图像上的斜率来检验导数。',
    },
    lineal: {
      intro: '线性代数用向量和矩阵同时处理许多数。3D 图形、人工智能和大型方程组的背后都是它。',
      errores: [
        '逐个元素地相乘矩阵：矩阵乘法是行乘列。',
        '以为 $AB = BA$：几乎从不成立。',
        '展开 3×3 行列式时忘了交替符号。',
      ],
      consejo: '把矩阵写得整齐对齐、不慌不忙，并把方程组的解代入每一个方程检验。',
    },
    logica: {
      intro: '逻辑研究什么能推出什么，离散数学研究如何计数和组织彼此分开的对象。它们是编程和证明的基础。',
      errores: [
        '以为前提为假的蕴含就是假的：只有前提为真而结论为假时才是假的。',
        '合并集合时把共同元素数了两次。',
        '转换成二进制时从上往下读余数：应该从下往上读。',
      ],
      consejo: '拿不准时，就把真值表做完整，或者写出所有情况：在离散数学里，逐一列举是一种正当的检验方法。',
    },
  },
}
