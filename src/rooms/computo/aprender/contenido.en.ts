import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Mental math',
    aritmetica: 'Arithmetic',
    fracciones: 'Fractions and proportions',
    algebra: 'Algebra',
    funciones: 'Functions',
    geometria: 'Geometry',
    probabilidad: 'Probability and statistics',
    calculo: 'Calculus',
    lineal: 'Linear algebra',
    logica: 'Logic and discrete math',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Adding and subtracting in your head',
      teoria: [
        "In your head you don't add in columns: split the second number into hundreds, tens and ones and add piece by piece, from big to small.",
        'Another trick is rounding: to add 49, add 50 and take away 1. The key is never holding more than one number in memory at a time.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Work out $67 + 25$ in your head.',
        pasos: [{ texto: 'Split 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Times tables',
      teoria: [
        "Times tables are the base of all mental math. If one doesn't come from memory, rebuild it from an easy one: the 5 and 10 tables almost never fail.",
        'Split the factor: $7 \\times 8$ is $7 \\times 5 + 7 \\times 3$. And for 11 to 15, $13 \\times 6$ is $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Work out $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ and $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Multiplication tricks',
      teoria: [
        'Some numbers hide shortcuts. Times 5 is times 10 and half; times 9 is times 10 minus the number once; times 25 is times 100 divided by 4; times 99 is times 100 minus the number once.',
        "Times 11, with a two-digit number: add its digits and put the result in the middle. $36 \\times 11$: $3 + 6 = 9$, so it's 396. If the sum is over 9, carry 1 to the first digit.",
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Work out $48 \\times 25$.',
        pasos: [{ texto: 'Times 100: $4800$.' }, { texto: 'Divided by 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Percentages in your head',
      teoria: [
        '10% means moving the decimal point one place to the left, and 50% is half. Almost any percentage can be built from those two pieces.',
        '5% is half of 10%; 20% is double 10%; 15% is 10% + 5%; 25% is a quarter; 75% is 50% + 25%.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'What is a 15% tip on 240?',
        pasos: [{ texto: '10%: $24$. 5%: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Order of operations',
      teoria: [
        "When an expression mixes operations, you don't just go left to right: there is an agreed order so everyone reaches the same result.",
        'First parentheses, then powers and roots, then multiplication and division, and finally addition and subtraction. Among operations of the same level, go from left to right.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Calculate $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Power: $2^2 = 4$.' }, { texto: 'Multiplication: $4 \\times 4 = 16$.' }, { texto: 'Addition: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Divisibility and prime numbers',
      teoria: [
        'A prime number divides exactly only by 1 and itself: 2, 3, 5, 7, 11… Every whole number greater than 1 can be written, in exactly one way, as a product of primes.',
        'From that factorization you get the greatest common divisor (common primes with their lowest exponent) and the least common multiple (all primes with their highest exponent).',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Find $\\gcd(12, 18)$ and $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Factor: $12 = 2^2 \\cdot 3$ and $18 = 2 \\cdot 3^2$.' },
          { texto: 'Common primes, lowest exponent: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'All primes, highest exponent: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Powers and roots',
      teoria: [
        'A power is repeated multiplication: $a^n$ multiplies the base $a$ by itself $n$ times. The square root does the opposite: it looks for the number that, squared, gives the radicand.',
        'With the same base, multiplying adds the exponents and dividing subtracts them. Raising a power to another power multiplies the exponents.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Simplify $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Multiplying adds: $x^{5+3} = x^8$.' }, { texto: 'Dividing subtracts: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Scientific notation',
      teoria: [
        'It lets you write very large or very small numbers without a row of zeros: a number between 1 and 10 multiplied by a power of 10.',
        'The exponent counts how many places the decimal point moved: positive if the number is large, negative if it is less than 1. When multiplying, multiply the numbers and add the exponents.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Write $0.00052$ in scientific notation.',
        pasos: [{ texto: 'The point moves 4 places to the right, to $5.2$.' }, { texto: 'Negative exponent: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Operations with fractions',
      teoria: [
        'A fraction $\\frac{a}{b}$ is $a$ parts of a whole split into $b$. You simplify it by dividing top and bottom by the same number.',
        'To add or subtract you need a common denominator. To multiply, numerator times numerator and denominator times denominator. To divide, multiply by the flipped fraction.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Calculate $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Common denominator 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Add the numerators: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Decimals',
      teoria: [
        'A decimal is another way to write a fraction: $\\frac{3}{4}$ is $3 \\div 4 = 0.75$. Fractions whose denominator only has the primes 2 and 5 give terminating decimals.',
        'To multiply decimals, multiply as if they were whole numbers and then place as many decimal digits as both factors have together.',
      ],
      ejemplo: {
        enunciado: 'Calculate $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'There are two decimal digits in total: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Percentages',
      teoria: [
        'A percentage is a fraction with denominator 100: 25% is $\\frac{25}{100} = 0.25$. Finding $p$% of an amount means multiplying it by $\\frac{p}{100}$.',
        'To increase by $p$% multiply by $1 + \\frac{p}{100}$; to discount it, by $1 - \\frac{p}{100}$. That way it takes one step.',
      ],
      formula: 'p\\,\\% \\text{ of } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'A coat costing 800 is 15% off. How much do you pay?',
        pasos: [{ texto: 'Factor: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Rule of three',
      teoria: [
        'Two quantities are directly proportional if doubling one doubles the other (more notebooks, more money). Then their ratios are equal, and you solve by cross-multiplying.',
        'They are inversely proportional if doubling one halves the other (more people, fewer days). In that case what stays the same is the product.',
      ],
      formula: '\\text{direct: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{inverse: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'If 3 kg cost 45, how much do 5 kg cost?',
        pasos: [{ texto: 'Direct: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Algebraic expressions',
      teoria: [
        'In algebra, letters stand for numbers that can vary. An expression like $3x^2 - 2x + 1$ has terms; those sharing the same variable part ($5x$ and $-2x$) are like terms and can be added.',
        'Factoring means writing an expression as a product. A trinomial $x^2 + bx + c$ is factored by finding two numbers that add up to $b$ and multiply to $c$.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Factor $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Two numbers that add up to $-5$ and multiply to $6$: $-2$ and $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Linear equations',
      teoria: [
        'An equation is an equality with an unknown. Solving it means finding the value that makes it true. The golden rule: whatever you do to one side, do to the other.',
        'Expand the parentheses, group the $x$ terms on one side and the numbers on the other, and finally divide by the coefficient of $x$. You can always check by substituting.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Solve $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Expand: $2x + 6 = 5x - 9$.' }, { texto: 'Group: $6 + 9 = 5x - 2x$, that is $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Quadratic equations',
      teoria: [
        'A quadratic equation has the form $ax^2 + bx + c = 0$ and can have two, one or no real solutions: they are the points where the parabola crosses the x-axis.',
        'If it factors easily, setting each factor to zero gives a solution. If not, the quadratic formula always works; the discriminant $\\Delta = b^2 - 4ac$ tells you how many solutions there are.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Solve $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Factor: $(x - 3)(x + 2) = 0$.' }, { texto: 'Solutions: $x = 3$ and $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Systems of equations',
      teoria: [
        'A 2×2 system is two equations with two unknowns; the solution is the pair $(x, y)$ that satisfies both at once: the point where two lines cross.',
        'With elimination, you multiply the equations so one unknown cancels when you add them. With substitution, you solve for one unknown and replace it in the other equation.',
      ],
      ejemplo: {
        enunciado: 'Solve $x + y = 7$ and $x - y = 1$.',
        pasos: [{ texto: 'Add both: $2x = 8$, so $x = 4$.' }, { texto: 'Substitute: $4 + y = 7$, so $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Inequalities',
      teoria: [
        'An inequality compares with $<$, $>$, $\\le$ or $\\ge$, and its solution is not a single number but an interval: all the values that satisfy it.',
        'You solve it like an equation, with one important difference: when you multiply or divide by a negative number, the direction of the inequality flips.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Solve $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Subtract 4: $-3x \\ge 6$.' }, { texto: 'Divide by $-3$ and flip: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'What a function is',
      teoria: [
        'A function is a rule that assigns each input $x$ exactly one output $f(x)$. Evaluating it means replacing $x$ with a number.',
        'The domain is the set of allowed inputs: no dividing by zero, no square roots of negatives, and the logarithm only takes positives. Composing, $f(g(x))$, means using the output of one as the input of the other.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'If $f(x) = 2x + 1$, find $f(3)$.',
        pasos: [{ texto: 'Substitute: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Linear functions and slope',
      teoria: [
        'A linear function $y = mx + b$ graphs as a straight line. The slope $m$ says how much $y$ rises for each unit $x$ moves; the intercept $b$ is where it crosses the y-axis.',
        'With two points you get the slope by dividing the change in $y$ by the change in $x$. Then plug in a point to solve for $b$.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Line through $(1, 3)$ and $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, so $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Quadratic functions',
      teoria: [
        'The graph of $y = ax^2 + bx + c$ is a parabola: it opens upward if $a > 0$ and downward if $a < 0$. Its turning point is the vertex.',
        'The $x$ of the vertex is $-\\frac{b}{2a}$; the $y$ comes from substituting. The discriminant tells how many times it crosses the x-axis: twice if positive, once if zero, never if negative.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Vertex of $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: vertex $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Exponentials and logarithms',
      teoria: [
        'In an exponential function $b^x$ the variable is in the exponent: it grows by multiplying, not adding. Compound interest and populations grow this way.',
        'The logarithm is the inverse operation: $\\log_b y$ asks what exponent $b$ must be raised to in order to get $y$. The logarithm of a product is the sum of the logarithms.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Solve $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'So $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Trigonometric functions',
      teoria: [
        'Sine and cosine describe things that repeat: waves, pendulums, seasons. The angles 30°, 45° and 60° have exact values worth knowing.',
        'In math, angles are often measured in radians: 180° is $\\pi$. The period of $\\sin(bx)$ is $\\frac{2\\pi}{b}$: the bigger $b$, the faster it repeats.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Convert $60^\\circ$ to radians.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Angles',
      teoria: [
        'Two angles are complementary if they add up to 90° and supplementary if they add up to 180°. The three angles of any triangle always add up to 180°.',
        'A polygon with $n$ sides can be split into $n - 2$ triangles, so its angles add up to $180° (n - 2)$. If it is regular, each angle is that sum divided by $n$.',
      ],
      formula: '\\text{sum} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Interior angle of a regular hexagon.',
        pasos: [{ texto: 'Sum: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Areas and perimeters',
      teoria: [
        'The perimeter is the length of a shape’s edge; the area, the surface it encloses. A rectangle’s area is base times height, and a triangle’s is half of that.',
        'A circle has area $\\pi r^2$ and perimeter (circumference) $2\\pi r$. $\\pi$ is about 3.1416.',
      ],
      formula: 'A_{\\triangle} = \\frac{b \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Area of a circle with radius 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Pythagorean theorem',
      teoria: [
        'In a right triangle, the square of the hypotenuse (the longest side) equals the sum of the squares of the legs.',
        'It lets you find any side from the other two, and measure distances: the distance between two points on the plane is a hypotenuse.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Legs of 6 and 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Volumes',
      teoria: [
        'Volume measures the space a solid takes up. A prism or a cylinder has base area times height.',
        'A cone has one third of the volume of the cylinder with the same base and height, and a sphere takes up $\\frac{4}{3}\\pi r^3$.',
      ],
      formula: 'V_{\\text{cyl}} = \\pi r^2 h \\qquad V_{\\text{sph}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Cylinder with radius 2 and height 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Right-triangle trigonometry',
      teoria: [
        'In a right triangle, each acute angle links two sides: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent.',
        'With one side and one angle you get the other sides without measuring them: that is how you find a building’s height from its shadow.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}} \\quad \\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}} \\quad \\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}',
      ejemplo: {
        enunciado: 'Hypotenuse 10 and a 30° angle: opposite leg.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Mean, median and mode',
      teoria: [
        'They sum up a data set in a single number. The mean is the average: the sum divided by the number of values. The mode is the value that repeats most.',
        'The median is the middle value once sorted; with an even count, it is the average of the two middle ones. It resists extreme values better than the mean.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Median of $3, 9, 4, 7$.',
        pasos: [{ texto: 'Sort: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Probability',
      teoria: [
        'Probability measures how likely an event is, from 0 (impossible) to 1 (certain). If all outcomes are equally likely, it is favorable outcomes over possible outcomes.',
        'For two events in a row, multiply the probabilities. If what you drew is not put back, the second count changes: there is one item fewer.',
      ],
      formula: 'P(A) = \\frac{\\text{favorable}}{\\text{possible}}',
      ejemplo: {
        enunciado: 'Probability of rolling a 6 with one die.',
        pasos: [{ texto: 'One favorable outcome out of six: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Combinatorics',
      teoria: [
        'Counting without listing. $n$ different objects can be arranged in $n!$ ways ($n$ factorial). If only $k$ are chosen and order matters, it is $n(n-1)\\cdots$ with $k$ factors.',
        'If order does not matter (a team, not a podium), divide by the $k!$ ways of arranging those chosen: these are combinations.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Teams of 2 out of 4 people.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Normal distribution',
      teoria: [
        'Many measurements (heights, errors, grades) spread out in a bell shape around the mean $\\mu$; the standard deviation $\\sigma$ tells how wide it is.',
        '68-95-99.7 rule: about 68% of the data lies within one standard deviation of the mean, 95% within two and 99.7% within three. The z-score says how many deviations away a value is.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Mean 100, deviation 15: z-score of 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Limits',
      teoria: [
        'The limit tells you what value $f(x)$ approaches as $x$ approaches a number, even if the function doesn\'t take that value there. If the function is continuous, like a polynomial, you just substitute.',
        'If substituting gives $\\frac{0}{0}$ there\'s no answer yet: it\'s an indeterminate form. Factor, cancel the factor that gives zero and substitute again. At infinity the highest-degree terms rule.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Find $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Substituting gives $\\frac{0}{0}$: factor $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Simplify: you get $x + 3$.' }, { texto: 'Substitute: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Derivatives',
      teoria: [
        'The derivative measures how fast a function changes: it\'s the slope of the tangent line at each point. If the position is $f(t)$, its derivative is the velocity.',
        'For polynomials the power rule is enough: bring the exponent down as a factor and subtract one from it. The derivative of a sum is the sum of the derivatives, and that of a constant is zero.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Differentiate $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Differentiation rules',
      teoria: [
        'Some derivatives are worth knowing by heart: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ and $(\\cos x)\' = -\\sin x$.',
        'For a product you use the product rule, and for a function inside another, the chain rule: differentiate the outer one leaving the inside as is and multiply by the derivative of the inside.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Differentiate $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Outside: $3(2x + 1)^2$.' }, { texto: 'Inside: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Integrals',
      teoria: [
        'Integrating is the way back from differentiating: you look for a function $F$ whose derivative is the one you have. Since constants vanish when you differentiate, you add a $C$.',
        'The definite integral between $a$ and $b$ measures the (signed) area under the curve. You compute it with an antiderivative: $F(b) - F(a)$. To check an integral, differentiate the result.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Find $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'An antiderivative is $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Applications of calculus',
      teoria: [
        'At a maximum or a minimum the tangent is horizontal, so the derivative is zero. Those are called critical points, and that\'s how you optimize: the box with the largest volume, the lowest cost.',
        'The definite integral computes areas, distances traveled from the velocity, or quantities accumulated over time.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{max or min}',
      ejemplo: {
        enunciado: 'Where does $f(x) = x^2 - 6x + 2$ have its minimum?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vectors',
      teoria: [
        'A vector has magnitude and direction; in the plane it\'s written with two components. Vectors are added and multiplied by a number component by component.',
        'The dot product multiplies component by component and adds: if it\'s zero, the vectors are perpendicular. The magnitude is the length of the vector, and you get it with Pythagoras.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Dot product of $(2, 3)$ and $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrices',
      teoria: [
        'A matrix is a table of numbers in rows and columns. Two matrices of the same size are added entry by entry.',
        'To multiply, each entry of the result is a row of the first times a column of the second: multiply in order and add. Order matters: $AB$ is almost never equal to $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Entry (1,1) of $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Row 1 times column 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinants',
      teoria: [
        'The determinant is a number computed from a square matrix. If it\'s zero, the matrix has no inverse and the related system has no unique solution.',
        'For a 2×2 it\'s the main diagonal minus the other one. For a 3×3 you expand along a row: each entry times the determinant of what remains after crossing out its row and column, alternating signs.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Determinant of $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Systems with matrices',
      teoria: [
        'A system of equations is written as $Ax = b$: the coefficient matrix times the vector of unknowns. If $\\det A \\neq 0$ there is a unique solution.',
        'Cramer\'s rule gives it with determinants: for each unknown, replace its column with $b$ and divide by $\\det A$. You can also use the inverse: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Solve $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, so $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Propositions and truth tables',
      teoria: [
        'A proposition is a statement that is either true (1) or false (0). They are combined with connectives: not ($\\lnot$), and ($\\land$), or ($\\lor$), if… then ($\\rightarrow$) and if and only if ($\\leftrightarrow$).',
        'The implication $p \\rightarrow q$ is only false when $p$ is true and $q$ is false. A truth table tries every combination; if it comes out true in all of them, it\'s a tautology.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'With $p = 1$ and $q = 0$, what is $p \\rightarrow q$?',
        pasos: [{ texto: 'Something true leads to something false: the implication is false, it\'s $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Sets',
      teoria: [
        'A set is a collection of elements without repeats. The union $A \\cup B$ puts together those of both; the intersection $A \\cap B$ keeps the common ones.',
        'When counting a union, the common ones would be counted twice: that\'s why you subtract them (inclusion-exclusion principle). A set with $n$ elements has $2^n$ subsets.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 play soccer, 15 play basketball and 5 play both. How many play something?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Number bases',
      teoria: [
        'We count in base 10, but computers use base 2 (binary): only the digits 0 and 1. Each position is worth a power of the base: 1, 2, 4, 8, 16…',
        'To convert to decimal, add the values of the positions. To convert to binary, divide by 2 again and again and read the remainders from bottom to top. Hexadecimal (base 16) uses A to F for 10 to 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Convert $13$ to binary.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'From bottom to top: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Sequences and induction',
      teoria: [
        'Induction proves that something holds for every natural number: you check it for the first one and show that, if it holds for $n$, it also holds for $n + 1$. It\'s like a row of dominoes.',
        'That\'s how formulas like Gauss\'s sum or the sum of odd numbers are proved. A recursive sequence defines each term from the previous one.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Sum from 1 to 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Mental math trains your working memory and tells you right away whether a result makes sense. It\'s not about pure speed, but about breaking numbers into easy pieces.',
      errores: [
        'Adding in columns in your head: you lose the carries. Go from big to small.',
        'Forgetting to compensate after rounding: if you added 50 instead of 49, take away 1.',
        'Mixing up 10 % with dividing by 100: it\'s dividing by 10.',
      ],
      consejo: 'Little and often: one round a day is worth more than ten on Sunday. Before using the calculator, estimate the result in your head.',
    },
    aritmetica: {
      intro: 'Arithmetic is the base of everything else: the order of operations, prime numbers and powers show up in every unit that follows.',
      errores: [
        'Working left to right without the order of operations: first parentheses, then powers, then multiplication and division.',
        'Thinking $(-3)^2$ and $-3^2$ are the same: the first is 9 and the second is −9.',
        'Adding exponents when adding powers: $2^3 + 2^2$ is not $2^5$.',
      ],
      consejo: 'Write each step on a new line. When you get one wrong, open "Show steps" and find the exact line where you went off track.',
    },
    fracciones: {
      intro: 'Fractions, decimals and percentages are three ways of writing the same thing: a part of a whole. Proportions are used for recipes, maps, discounts and conversions.',
      errores: [
        'Adding numerators and denominators: $\\frac{1}{2} + \\frac{1}{3}$ is not $\\frac{2}{5}$. Find a common denominator.',
        'Adding two discounts in a row: 20 % and then 10 % is not 30 %.',
        'Using a direct rule of three for an inverse proportion: more workers take fewer days.',
      ],
      consejo: 'Switch to whichever form suits you: a percentage to a decimal to multiply, a fraction to simplify. And ask yourself first whether the result should be bigger or smaller.',
    },
    algebra: {
      intro: 'Algebra uses letters to talk about numbers you don\'t know yet. Solving means doing the same thing to both sides of the equation until the unknown is on its own.',
      errores: [
        'Moving a term to the other side without changing its sign.',
        'Forgetting to flip the inequality when multiplying or dividing by a negative.',
        'Crossing out terms in a fraction: in $\\frac{x + 2}{2}$ the 2 does not cancel.',
      ],
      consejo: 'Check every solution by plugging it into the original equation: if it doesn\'t hold, there\'s a mistake in some step.',
    },
    funciones: {
      intro: 'A function describes how one quantity depends on another. Reading its graph (where it rises, where it crosses the axes, how fast it grows) matters as much as computing it.',
      errores: [
        'Confusing $f(x + 1)$ with $f(x) + 1$.',
        'Forgetting the domain: square roots of negatives, division by zero and logarithms of non-positive numbers.',
        'Mixing degrees and radians in trigonometric functions.',
      ],
      consejo: 'Graph every function with "Try it in the tool" and change one number at a time to see what it does to the curve.',
    },
    geometria: {
      intro: 'Geometry measures shapes and spaces: angles, areas, volumes and distances. Pythagoras and trigonometry connect lengths with angles.',
      errores: [
        'Confusing perimeter (the edge) with area (the surface).',
        'Using the diameter instead of the radius in $\\pi r^2$.',
        'Forgetting squared or cubed units: m² for areas, m³ for volumes.',
      ],
      consejo: 'Always draw a sketch, even freehand, and mark the data and what you\'re looking for on it.',
    },
    probabilidad: {
      intro: 'Statistics summarizes data and probability measures uncertainty. Together they help you decide with incomplete information.',
      errores: [
        'Adding the probabilities of events that can happen at the same time.',
        'Forgetting that, without replacement, the total changes on the second draw.',
        'Using permutations when order doesn\'t matter, or combinations when it does.',
      ],
      consejo: 'Before calculating, count how many outcomes are possible and decide whether order matters. A quick estimate avoids impossible answers, like a probability greater than 1.',
    },
    calculo: {
      intro: 'Calculus studies change: the derivative measures how fast something changes and the integral how much builds up. It\'s the language of physics, economics and engineering.',
      errores: [
        'Treating a limit that comes out $\\frac{0}{0}$ as finished: it\'s an indeterminate form and you have to simplify.',
        'Differentiating a product by multiplying the derivatives: use the product rule.',
        'Forgetting to multiply by the derivative of the inside in the chain rule.',
      ],
      consejo: 'Check your integrals by differentiating the result, and your derivatives by looking at the slope on the graph.',
    },
    lineal: {
      intro: 'Linear algebra works with many numbers at once in vectors and matrices. It\'s behind 3D graphics, artificial intelligence and large systems of equations.',
      errores: [
        'Multiplying matrices entry by entry: the product is row times column.',
        'Assuming $AB = BA$: it almost never holds.',
        'Forgetting to alternate signs when expanding a 3×3 determinant.',
      ],
      consejo: 'Write matrices neatly aligned and take your time, and check the solution of a system by plugging it into every equation.',
    },
    logica: {
      intro: 'Logic studies what follows from what, and discrete math counts and organizes separate objects. They are the foundation of programming and of proofs.',
      errores: [
        'Thinking an implication with a false premise is false: it\'s only false when the premise is true and the conclusion false.',
        'Counting the shared elements twice when joining sets.',
        'Reading the remainders top to bottom when converting to binary: they go bottom to top.',
      ],
      consejo: 'When in doubt, build the full table or write out every case: in discrete math, listing everything is a valid way to check.',
    },
  },
}
