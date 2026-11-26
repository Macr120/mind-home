import type { ContenidoLeccion, GuiaUnidad } from '../../_shared/aprendizaje/tipos'

/**
 * Texto de la ruta de matemáticas en español (la fuente). Cada idioma aporta
 * su `contenido.<xx>.ts` con la MISMA forma (ver `contenidoI18n.ts`); lo que
 * falte se queda en español. Lo que va entre `$…$` es LaTeX.
 */
export interface ContenidoRuta {
  unidades: Record<string, string>
  lecciones: Record<string, ContenidoLeccion>
  /** Una por unidad (ver `GuiaUnidad`). */
  guias: Record<string, GuiaUnidad>
}

export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    mental: 'Cálculo mental',
    aritmetica: 'Aritmética',
    fracciones: 'Fracciones y proporciones',
    algebra: 'Álgebra',
    funciones: 'Funciones',
    geometria: 'Geometría',
    probabilidad: 'Probabilidad y estadística',
    calculo: 'Cálculo',
    lineal: 'Álgebra lineal',
    logica: 'Lógica y matemática discreta',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Sumas y restas de cabeza',
      teoria: [
        'De cabeza no se suma en columna: se parte el segundo número en centenas, decenas y unidades y se va sumando por partes, de lo grande a lo pequeño.',
        'Otro truco es redondear: para sumar 49 suma 50 y quita 1. Lo importante es no cargar más de un número a la vez en la memoria.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Calcula $67 + 25$ de cabeza.',
        pasos: [{ texto: 'Parte el 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Tablas de multiplicar',
      teoria: [
        'Las tablas son la base de todo el cálculo mental. Si una no sale de memoria, se reconstruye desde una fácil: la del 5 y la del 10 casi nunca fallan.',
        'Parte el factor: $7 \\times 8$ es $7 \\times 5 + 7 \\times 3$. Y para las del 11 al 15, $13 \\times 6$ es $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Calcula $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ y $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Trucos para multiplicar',
      teoria: [
        'Algunos números esconden atajos. Por 5 es por 10 y la mitad; por 9 es por 10 menos una vez el número; por 25 es por 100 y entre 4; por 99 es por 100 menos una vez el número.',
        'Por 11, con un número de dos cifras: se suman sus cifras y el resultado va en medio. $36 \\times 11$: $3 + 6 = 9$, así que es 396. Si la suma pasa de 9, se lleva 1 a la primera cifra.',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Calcula $48 \\times 25$.',
        pasos: [{ texto: 'Por 100: $4800$.' }, { texto: 'Entre 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Porcentajes de cabeza',
      teoria: [
        'El 10 % es correr el punto decimal un lugar a la izquierda, y el 50 % es la mitad. Casi cualquier porcentaje se arma con esas dos piezas.',
        'El 5 % es la mitad del 10 %; el 20 % es el doble del 10 %; el 15 % es 10 % + 5 %; el 25 % es la cuarta parte; el 75 % es 50 % + 25 %.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: '¿Cuánto es la propina del 15 % de 240?',
        pasos: [{ texto: '10 %: $24$. 5 %: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Jerarquía de operaciones',
      teoria: [
        'Cuando una expresión mezcla operaciones, no se resuelve de izquierda a derecha sin más: hay un orden acordado para que todos lleguemos al mismo resultado.',
        'Primero los paréntesis, luego las potencias y raíces, después multiplicaciones y divisiones, y al final sumas y restas. Entre operaciones del mismo nivel, se avanza de izquierda a derecha.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Calcula $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Potencia: $2^2 = 4$.' }, { texto: 'Multiplicación: $4 \\times 4 = 16$.' }, { texto: 'Suma: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Divisibilidad y números primos',
      teoria: [
        'Un número primo solo se divide exactamente entre 1 y él mismo: 2, 3, 5, 7, 11… Todo número entero mayor que 1 se puede escribir, de una sola manera, como producto de primos.',
        'Con esa descomposición se obtienen el máximo común divisor (los primos comunes con su menor exponente) y el mínimo común múltiplo (todos los primos con su mayor exponente).',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Encuentra $\\gcd(12, 18)$ y $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Descompón: $12 = 2^2 \\cdot 3$ y $18 = 2 \\cdot 3^2$.' },
          { texto: 'Comunes con menor exponente: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Todos con mayor exponente: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Potencias y raíces',
      teoria: [
        'Una potencia es una multiplicación repetida: $a^n$ multiplica la base $a$ por sí misma $n$ veces. La raíz cuadrada hace lo contrario: busca el número que, al cuadrado, da el radicando.',
        'Con la misma base, multiplicar suma los exponentes y dividir los resta. Elevar una potencia a otra multiplica los exponentes.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Simplifica $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Multiplicar suma: $x^{5+3} = x^8$.' }, { texto: 'Dividir resta: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Notación científica',
      teoria: [
        'Sirve para escribir números muy grandes o muy pequeños sin una fila de ceros: un número entre 1 y 10 multiplicado por una potencia de 10.',
        'El exponente cuenta cuántos lugares se movió el punto decimal: positivo si el número es grande, negativo si es menor que 1. Al multiplicar, se multiplican los números y se suman los exponentes.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Escribe $0.00052$ en notación científica.',
        pasos: [{ texto: 'El punto se mueve 4 lugares a la derecha hasta $5.2$.' }, { texto: 'Exponente negativo: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Operaciones con fracciones',
      teoria: [
        'Una fracción $\\frac{a}{b}$ son $a$ partes de un todo dividido en $b$. Se simplifica dividiendo arriba y abajo entre el mismo número.',
        'Para sumar o restar hace falta un denominador común. Para multiplicar, numerador por numerador y denominador por denominador. Para dividir, se multiplica por la fracción invertida.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Calcula $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Denominador común 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Suma los numeradores: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Decimales',
      teoria: [
        'Un decimal es otra forma de escribir una fracción: $\\frac{3}{4}$ es $3 \\div 4 = 0.75$. Las fracciones cuyo denominador solo tiene los primos 2 y 5 dan decimales exactos.',
        'Para multiplicar decimales se multiplica como si fueran enteros y luego se colocan tantas cifras decimales como sumen los dos factores.',
      ],
      ejemplo: {
        enunciado: 'Calcula $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'Hay dos cifras decimales en total: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Porcentajes',
      teoria: [
        'Un porcentaje es una fracción con denominador 100: el 25 % es $\\frac{25}{100} = 0.25$. Calcular el $p$ % de una cantidad es multiplicarla por $\\frac{p}{100}$.',
        'Para aumentar un $p$ % se multiplica por $1 + \\frac{p}{100}$; para descontarlo, por $1 - \\frac{p}{100}$. Así se calcula en un paso.',
      ],
      formula: 'p\\,\\% \\text{ de } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Un abrigo de 800 tiene 15 % de descuento. ¿Cuánto se paga?',
        pasos: [{ texto: 'Factor: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Regla de tres',
      teoria: [
        'Dos cantidades son directamente proporcionales si al duplicar una se duplica la otra (más cuadernos, más dinero). Entonces sus cocientes son iguales y se resuelve multiplicando en cruz.',
        'Son inversamente proporcionales si al duplicar una la otra se reduce a la mitad (más personas, menos días). En ese caso lo que se mantiene es el producto.',
      ],
      formula: '\\text{directa: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{inversa: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Si 3 kg cuestan 45, ¿cuánto cuestan 5 kg?',
        pasos: [{ texto: 'Directa: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Expresiones algebraicas',
      teoria: [
        'En álgebra las letras representan números que pueden variar. Una expresión como $3x^2 - 2x + 1$ tiene términos; los que comparten la misma parte literal ($5x$ y $-2x$) son semejantes y se pueden sumar.',
        'Factorizar es escribir una expresión como producto. Un trinomio $x^2 + bx + c$ se factoriza buscando dos números que sumen $b$ y multiplicados den $c$.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Factoriza $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Dos números que sumen $-5$ y multiplicados den $6$: $-2$ y $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Ecuaciones lineales',
      teoria: [
        'Una ecuación es una igualdad con una incógnita. Resolverla es encontrar el valor que la hace verdadera. La regla de oro: lo que hagas de un lado, hazlo del otro.',
        'Se reparten los paréntesis, se agrupan las $x$ de un lado y los números del otro, y al final se divide entre el coeficiente de $x$. Siempre puedes comprobar sustituyendo.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Resuelve $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Reparte: $2x + 6 = 5x - 9$.' }, { texto: 'Agrupa: $6 + 9 = 5x - 2x$, o sea $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Ecuaciones cuadráticas',
      teoria: [
        'Una ecuación cuadrática tiene la forma $ax^2 + bx + c = 0$ y puede tener dos, una o ninguna solución real: son los puntos donde la parábola cruza el eje x.',
        'Si se factoriza fácilmente, cada factor igualado a cero da una solución. Si no, la fórmula general funciona siempre; el discriminante $\\Delta = b^2 - 4ac$ dice cuántas soluciones hay.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Resuelve $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Factoriza: $(x - 3)(x + 2) = 0$.' }, { texto: 'Soluciones: $x = 3$ y $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Sistemas de ecuaciones',
      teoria: [
        'Un sistema 2×2 son dos ecuaciones con dos incógnitas; la solución es el par $(x, y)$ que cumple las dos a la vez: el punto donde se cruzan dos rectas.',
        'Por eliminación, se multiplican las ecuaciones para que una incógnita se cancele al sumarlas. Por sustitución, se despeja una incógnita y se reemplaza en la otra ecuación.',
      ],
      ejemplo: {
        enunciado: 'Resuelve $x + y = 7$ y $x - y = 1$.',
        pasos: [{ texto: 'Suma las dos: $2x = 8$, así que $x = 4$.' }, { texto: 'Sustituye: $4 + y = 7$, así que $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Desigualdades',
      teoria: [
        'Una desigualdad compara con $<$, $>$, $\\le$ o $\\ge$, y su solución no es un número sino un intervalo: todos los valores que la cumplen.',
        'Se resuelve como una ecuación, con una diferencia importante: al multiplicar o dividir entre un número negativo, el sentido de la desigualdad se invierte.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Resuelve $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Resta 4: $-3x \\ge 6$.' }, { texto: 'Divide entre $-3$ e invierte: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'Qué es una función',
      teoria: [
        'Una función es una regla que a cada entrada $x$ le asigna exactamente una salida $f(x)$. Evaluarla es sustituir la $x$ por un número.',
        'El dominio son las entradas permitidas: no se divide entre cero, no hay raíces cuadradas de negativos y el logaritmo solo acepta positivos. Componer, $f(g(x))$, es usar la salida de una como entrada de la otra.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Si $f(x) = 2x + 1$, calcula $f(3)$.',
        pasos: [{ texto: 'Sustituye: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Funciones lineales y pendiente',
      teoria: [
        'Una función lineal $y = mx + b$ se grafica como una recta. La pendiente $m$ dice cuánto sube $y$ por cada unidad que avanza $x$; la ordenada $b$ es donde cruza el eje y.',
        'Con dos puntos se obtiene la pendiente dividiendo el cambio en $y$ entre el cambio en $x$. Luego se sustituye un punto para despejar $b$.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Recta por $(1, 3)$ y $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, así que $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Funciones cuadráticas',
      teoria: [
        'La gráfica de $y = ax^2 + bx + c$ es una parábola: abre hacia arriba si $a > 0$ y hacia abajo si $a < 0$. Su punto extremo es el vértice.',
        'La $x$ del vértice es $-\\frac{b}{2a}$; la $y$ se obtiene sustituyendo. El discriminante dice cuántas veces corta al eje x: dos si es positivo, una si es cero, ninguna si es negativo.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Vértice de $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: vértice $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Exponenciales y logaritmos',
      teoria: [
        'En una función exponencial $b^x$ la variable está en el exponente: crece multiplicando, no sumando. Así crecen el interés compuesto y las poblaciones.',
        'El logaritmo es la operación inversa: $\\log_b y$ pregunta a qué exponente hay que elevar $b$ para obtener $y$. El logaritmo de un producto es la suma de los logaritmos.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Resuelve $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Así que $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Funciones trigonométricas',
      teoria: [
        'Seno y coseno describen cosas que se repiten: ondas, péndulos, estaciones. Los ángulos de 30°, 45° y 60° tienen valores exactos que conviene conocer.',
        'En matemáticas los ángulos suelen medirse en radianes: 180° son $\\pi$. El periodo de $\\sin(bx)$ es $\\frac{2\\pi}{b}$: cuanto mayor es $b$, más rápido se repite.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Convierte $60^\\circ$ a radianes.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Ángulos',
      teoria: [
        'Dos ángulos son complementarios si suman 90° y suplementarios si suman 180°. Los tres ángulos de cualquier triángulo suman siempre 180°.',
        'Un polígono de $n$ lados se puede partir en $n - 2$ triángulos, así que sus ángulos suman $180° (n - 2)$. Si es regular, cada ángulo es esa suma entre $n$.',
      ],
      formula: '\\text{suma} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Ángulo interior de un hexágono regular.',
        pasos: [{ texto: 'Suma: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Áreas y perímetros',
      teoria: [
        'El perímetro es lo que mide el borde de una figura; el área, la superficie que encierra. Un rectángulo tiene área base por altura, y un triángulo, la mitad de eso.',
        'El círculo tiene área $\\pi r^2$ y perímetro (circunferencia) $2\\pi r$. $\\pi$ vale aproximadamente 3.1416.',
      ],
      formula: 'A_{\\triangle} = \\frac{b \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Área de un círculo de radio 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Teorema de Pitágoras',
      teoria: [
        'En un triángulo rectángulo, el cuadrado de la hipotenusa (el lado más largo) es igual a la suma de los cuadrados de los catetos.',
        'Sirve para encontrar cualquier lado conociendo los otros dos, y para medir distancias: la distancia entre dos puntos del plano es una hipotenusa.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Catetos de 6 y 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Volúmenes',
      teoria: [
        'El volumen mide el espacio que ocupa un cuerpo. Un prisma o un cilindro tienen área de la base por altura.',
        'Un cono tiene un tercio del volumen del cilindro de igual base y altura, y una esfera ocupa $\\frac{4}{3}\\pi r^3$.',
      ],
      formula: 'V_{\\text{cil}} = \\pi r^2 h \\qquad V_{\\text{esf}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Cilindro de radio 2 y altura 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Trigonometría del triángulo',
      teoria: [
        'En un triángulo rectángulo, cada ángulo agudo relaciona dos lados: el seno es opuesto entre hipotenusa, el coseno es adyacente entre hipotenusa y la tangente es opuesto entre adyacente.',
        'Con un lado y un ángulo se obtienen los demás lados sin medirlos: así se calcula la altura de un edificio desde su sombra.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{op}}{\\text{hip}} \\quad \\cos\\theta = \\frac{\\text{ady}}{\\text{hip}} \\quad \\tan\\theta = \\frac{\\text{op}}{\\text{ady}}',
      ejemplo: {
        enunciado: 'Hipotenusa 10 y ángulo de 30°: cateto opuesto.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Media, mediana y moda',
      teoria: [
        'Resumen un conjunto de datos en un solo número. La media es el promedio: la suma entre la cantidad de datos. La moda es el valor que más se repite.',
        'La mediana es el dato del centro una vez ordenados; si hay una cantidad par, es el promedio de los dos centrales. Resiste mejor que la media a los valores extremos.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Mediana de $3, 9, 4, 7$.',
        pasos: [{ texto: 'Ordena: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Probabilidad',
      teoria: [
        'La probabilidad mide qué tan posible es un suceso, de 0 (imposible) a 1 (seguro). Si todos los resultados son igual de probables, es casos favorables entre casos posibles.',
        'Para dos sucesos seguidos se multiplican las probabilidades. Si no se devuelve lo que se sacó, la segunda cuenta cambia: hay un elemento menos.',
      ],
      formula: 'P(A) = \\frac{\\text{favorables}}{\\text{posibles}}',
      ejemplo: {
        enunciado: 'Probabilidad de sacar un 6 con un dado.',
        pasos: [{ texto: 'Un caso favorable de seis: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Combinatoria',
      teoria: [
        'Contar sin enumerar. Ordenar $n$ objetos distintos se puede hacer de $n!$ formas ($n$ factorial). Si solo se eligen $k$ y el orden importa, son $n(n-1)\\cdots$ con $k$ factores.',
        'Si el orden no importa (un equipo, no un podio), se divide entre las $k!$ formas de ordenar a los elegidos: son las combinaciones.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Equipos de 2 entre 4 personas.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Distribución normal',
      teoria: [
        'Muchas medidas (estaturas, errores, notas) se reparten en forma de campana alrededor de la media $\\mu$; la desviación estándar $\\sigma$ dice qué tan ancha es.',
        'Regla 68-95-99.7: cerca del 68 % de los datos cae a una desviación de la media, el 95 % a dos y el 99.7 % a tres. El puntaje z dice a cuántas desviaciones está un dato.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Media 100, desviación 15: puntaje z de 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Límites',
      teoria: [
        'El límite dice a qué valor se acerca $f(x)$ cuando $x$ se acerca a un número, aunque la función no llegue a valer eso ahí. Si la función es continua, como un polinomio, basta sustituir.',
        'Si al sustituir sale $\\frac{0}{0}$ no hay respuesta todavía: es una indeterminación. Se factoriza, se simplifica el factor que da cero y se vuelve a sustituir. Al infinito mandan los términos de mayor grado.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Calcula $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Sustituir da $\\frac{0}{0}$: factoriza $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Simplifica: queda $x + 3$.' }, { texto: 'Sustituye: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Derivadas',
      teoria: [
        'La derivada mide qué tan rápido cambia una función: es la pendiente de la recta tangente en cada punto. Si la posición es $f(t)$, su derivada es la velocidad.',
        'Para los polinomios basta la regla de la potencia: se baja el exponente multiplicando y se le resta uno. La derivada de una suma es la suma de las derivadas, y la de una constante es cero.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Deriva $f(x) = 4x^3 - 2x + 7$.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Reglas de derivación',
      teoria: [
        'Hay derivadas que conviene saber de memoria: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ y $(\\cos x)\' = -\\sin x$.',
        'Para un producto se usa la regla del producto, y para una función dentro de otra, la regla de la cadena: se deriva la de afuera dejando adentro igual y se multiplica por la derivada de lo de adentro.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Deriva $f(x) = (2x + 1)^3$.',
        pasos: [{ texto: 'Afuera: $3(2x + 1)^2$.' }, { texto: 'Adentro: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Integrales',
      teoria: [
        'Integrar es el camino de vuelta de derivar: se busca una función $F$ cuya derivada sea la que se tiene. Como las constantes desaparecen al derivar, se suma una $C$.',
        'La integral definida entre $a$ y $b$ mide el área bajo la curva (con signo). Se calcula con una primitiva: $F(b) - F(a)$. Para comprobar una integral, deriva el resultado.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Calcula $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Una primitiva es $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Aplicaciones del cálculo',
      teoria: [
        'En un máximo o un mínimo la tangente es horizontal, así que la derivada vale cero. Esos puntos se llaman críticos, y así se optimiza: la caja de mayor volumen, el costo más bajo.',
        'La integral definida calcula áreas, distancias recorridas a partir de la velocidad o cantidades acumuladas en el tiempo.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{máximo o mínimo}',
      ejemplo: {
        enunciado: '¿Dónde tiene su mínimo $f(x) = x^2 - 6x + 2$?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vectores',
      teoria: [
        'Un vector tiene magnitud y dirección; en el plano se escribe con dos componentes. Se suman y se multiplican por un número componente por componente.',
        'El producto punto multiplica componente con componente y suma: si da cero, los vectores son perpendiculares. La magnitud es la longitud del vector, y se calcula con Pitágoras.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Producto punto de $(2, 3)$ y $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrices',
      teoria: [
        'Una matriz es una tabla de números en filas y columnas. Dos matrices del mismo tamaño se suman entrada por entrada.',
        'Para multiplicar, cada entrada del resultado es una fila de la primera por una columna de la segunda: se multiplican en orden y se suman. El orden importa: $AB$ casi nunca es igual a $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Entrada (1,1) de $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Fila 1 por columna 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinantes',
      teoria: [
        'El determinante es un número que se calcula a partir de una matriz cuadrada. Si vale cero, la matriz no tiene inversa y el sistema asociado no tiene solución única.',
        'En una 2×2 es la diagonal principal menos la secundaria. En una 3×3 se desarrolla por una fila: cada entrada por el determinante de lo que queda al tachar su fila y su columna, alternando signos.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Determinante de $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Sistemas con matrices',
      teoria: [
        'Un sistema de ecuaciones se escribe como $Ax = b$: la matriz de coeficientes por el vector de incógnitas. Si $\\det A \\neq 0$ hay una solución única.',
        'La regla de Cramer la da con determinantes: para cada incógnita se cambia su columna por $b$ y se divide entre $\\det A$. También se puede usar la inversa: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Resuelve $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, y por tanto $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Proposiciones y tablas de verdad',
      teoria: [
        'Una proposición es una afirmación que es verdadera (1) o falsa (0). Se combinan con conectivos: no ($\\lnot$), y ($\\land$), o ($\\lor$), si… entonces ($\\rightarrow$) y si y solo si ($\\leftrightarrow$).',
        'La implicación $p \\rightarrow q$ solo es falsa cuando $p$ es verdadera y $q$ falsa. Una tabla de verdad prueba todas las combinaciones; si sale verdadera en todas, es una tautología.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Con $p = 1$ y $q = 0$, ¿cuánto vale $p \\rightarrow q$?',
        pasos: [{ texto: 'De algo verdadero sale algo falso: la implicación es falsa, vale $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Conjuntos',
      teoria: [
        'Un conjunto es una colección de elementos sin repetir. La unión $A \\cup B$ junta los de ambos; la intersección $A \\cap B$ se queda con los comunes.',
        'Al contar una unión, los comunes se contarían dos veces: por eso se restan (principio de inclusión-exclusión). Un conjunto de $n$ elementos tiene $2^n$ subconjuntos.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 juegan fútbol, 15 básquet y 5 ambos. ¿Cuántos juegan algo?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Bases numéricas',
      teoria: [
        'Contamos en base 10, pero las computadoras usan base 2 (binario): solo los dígitos 0 y 1. Cada posición vale una potencia de la base: 1, 2, 4, 8, 16…',
        'Para pasar a decimal se suman los valores de las posiciones. Para pasar a binario se divide entre 2 una y otra vez y se leen los restos de abajo arriba. El hexadecimal (base 16) usa A a F para 10 a 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Pasa $13$ a binario.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'De abajo arriba: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Sucesiones e inducción',
      teoria: [
        'La inducción demuestra que algo vale para todos los naturales: se prueba para el primero y se demuestra que, si vale para $n$, también vale para $n + 1$. Es como una fila de fichas de dominó.',
        'Así se prueban fórmulas como la suma de Gauss o la de los impares. Una sucesión recurrente define cada término a partir del anterior.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Suma de 1 a 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'El cálculo mental entrena la memoria de trabajo y te dice al momento si un resultado tiene sentido. No se trata de velocidad pura, sino de partir los números en piezas fáciles.',
      errores: [
        'Sumar en columna de cabeza: se pierden las llevadas. Ve de lo grande a lo pequeño.',
        'Olvidar compensar al redondear: si sumaste 50 en vez de 49, quita 1.',
        'Confundir el 10 % con dividir entre 100: es dividir entre 10.',
      ],
      consejo: 'Poco y seguido: una ronda al día vale más que diez el domingo. Antes de usar la calculadora, estima el resultado de cabeza.',
    },
    aritmetica: {
      intro: 'La aritmética es la base de todo lo demás: el orden de las operaciones, los números primos y las potencias aparecen en cada unidad que sigue.',
      errores: [
        'Operar de izquierda a derecha sin respetar la jerarquía: primero paréntesis, luego potencias, después multiplicaciones y divisiones.',
        'Creer que $(-3)^2$ y $-3^2$ son lo mismo: el primero da 9 y el segundo −9.',
        'Sumar exponentes al sumar potencias: $2^3 + 2^2$ no es $2^5$.',
      ],
      consejo: 'Escribe cada paso en una línea nueva. Cuando falles, abre «Ver pasos» y busca la línea exacta donde te desviaste.',
    },
    fracciones: {
      intro: 'Fracciones, decimales y porcentajes son tres formas de escribir lo mismo: una parte de un todo. Las proporciones sirven para recetas, mapas, descuentos y conversiones.',
      errores: [
        'Sumar numeradores y denominadores: $\\frac{1}{2} + \\frac{1}{3}$ no es $\\frac{2}{5}$. Busca el común denominador.',
        'Sumar dos descuentos seguidos: un 20 % y luego un 10 % no es un 30 %.',
        'Usar la regla de tres directa en una proporción inversa: más trabajadores tardan menos días.',
      ],
      consejo: 'Pasa a la forma que te convenga: el porcentaje a decimal para multiplicar, la fracción para simplificar. Y pregúntate antes si el resultado debe salir mayor o menor.',
    },
    algebra: {
      intro: 'El álgebra usa letras para hablar de números que aún no conoces. Despejar es hacer lo mismo en los dos lados de la ecuación hasta dejar sola a la incógnita.',
      errores: [
        'Pasar un término al otro lado sin cambiarle el signo.',
        'Olvidar invertir la desigualdad al multiplicar o dividir entre un negativo.',
        'Tachar sumandos en una fracción: en $\\frac{x + 2}{2}$ el 2 no se cancela.',
      ],
      consejo: 'Comprueba cada solución sustituyéndola en la ecuación original: si no se cumple, hay un error en algún paso.',
    },
    funciones: {
      intro: 'Una función describe cómo una cantidad depende de otra. Leer su gráfica (dónde sube, dónde corta los ejes, qué tan rápido crece) importa tanto como calcularla.',
      errores: [
        'Confundir $f(x + 1)$ con $f(x) + 1$.',
        'Olvidar el dominio: raíces de negativos, divisiones entre cero y logaritmos de números no positivos.',
        'Mezclar grados y radianes en las funciones trigonométricas.',
      ],
      consejo: 'Grafica cada función con «Probar en la herramienta» y cambia un solo número a la vez para ver qué hace con la curva.',
    },
    geometria: {
      intro: 'La geometría mide formas y espacios: ángulos, áreas, volúmenes y distancias. Pitágoras y la trigonometría conectan las longitudes con los ángulos.',
      errores: [
        'Confundir el perímetro (el borde) con el área (la superficie).',
        'Usar el diámetro en vez del radio en $\\pi r^2$.',
        'Olvidar las unidades al cuadrado o al cubo: m² para áreas, m³ para volúmenes.',
      ],
      consejo: 'Haz siempre un dibujo, aunque sea a mano alzada, y marca en él los datos y lo que buscas.',
    },
    probabilidad: {
      intro: 'La estadística resume datos y la probabilidad mide la incertidumbre. Juntas sirven para decidir con información incompleta.',
      errores: [
        'Sumar probabilidades de sucesos que pueden ocurrir a la vez.',
        'Olvidar que, sin reemplazo, el total cambia en la segunda extracción.',
        'Usar permutaciones cuando el orden no importa, o combinaciones cuando sí.',
      ],
      consejo: 'Antes de calcular, cuenta cuántos resultados posibles hay y decide si el orden importa. Una estimación rápida evita respuestas imposibles, como una probabilidad mayor que 1.',
    },
    calculo: {
      intro: 'El cálculo estudia el cambio: la derivada mide qué tan rápido cambia algo y la integral cuánto se acumula. Es el idioma de la física, la economía y la ingeniería.',
      errores: [
        'Dar por terminado un límite que sale $\\frac{0}{0}$: es una indeterminación y hay que simplificar.',
        'Derivar un producto multiplicando las derivadas: se usa la regla del producto.',
        'Olvidar multiplicar por la derivada de lo de adentro en la regla de la cadena.',
      ],
      consejo: 'Comprueba tus integrales derivando el resultado, y tus derivadas mirando la pendiente en la gráfica.',
    },
    lineal: {
      intro: 'El álgebra lineal trabaja con muchos números a la vez en vectores y matrices. Está detrás de los gráficos 3D, la inteligencia artificial y los grandes sistemas de ecuaciones.',
      errores: [
        'Multiplicar matrices entrada por entrada: el producto es fila por columna.',
        'Suponer que $AB = BA$: casi nunca se cumple.',
        'Olvidar alternar los signos al desarrollar un determinante 3×3.',
      ],
      consejo: 'Escribe las matrices alineadas y con calma, y verifica la solución de un sistema sustituyéndola en todas las ecuaciones.',
    },
    logica: {
      intro: 'La lógica estudia qué se sigue de qué, y la matemática discreta cuenta y organiza objetos separados. Son la base de la programación y de las demostraciones.',
      errores: [
        'Creer que una implicación con premisa falsa es falsa: solo es falsa cuando la premisa es verdadera y la conclusión falsa.',
        'Contar dos veces los elementos comunes al unir conjuntos.',
        'Leer los restos de arriba abajo al pasar a binario: van de abajo arriba.',
      ],
      consejo: 'Cuando dudes, haz la tabla completa o escribe todos los casos: en lo discreto, enumerar es una forma válida de comprobar.',
    },
  },
}
