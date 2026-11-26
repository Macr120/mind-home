import type { ContenidoRuta } from './contenido'

export const CONTENIDO: ContenidoRuta = {
  unidades: {
    mental: 'Kopfrechnen',
    aritmetica: 'Arithmetik',
    fracciones: 'Brüche und Proportionen',
    algebra: 'Algebra',
    funciones: 'Funktionen',
    geometria: 'Geometrie',
    probabilidad: 'Wahrscheinlichkeit und Statistik',
    calculo: 'Analysis',
    lineal: 'Lineare Algebra',
    logica: 'Logik und diskrete Mathematik',
  },
  lecciones: {
    'men-sumas': {
      titulo: 'Addieren und Subtrahieren im Kopf',
      teoria: [
        'Im Kopf rechnet man nicht schriftlich untereinander: Man zerlegt die zweite Zahl in Hunderter, Zehner und Einer und addiert Stück für Stück, vom Großen zum Kleinen.',
        'Ein weiterer Trick ist Runden: Um 49 zu addieren, addiere 50 und zieh 1 ab. Wichtig ist, nie mehr als eine Zahl gleichzeitig im Kopf zu behalten.',
      ],
      formula: '47 + 38 = 47 + 30 + 8',
      ejemplo: {
        enunciado: 'Rechne $67 + 25$ im Kopf.',
        pasos: [{ texto: 'Zerlege 25: $20 + 5$.' }, { texto: '$67 + 20 = 87$.' }, { texto: '$87 + 5 = 92$.' }],
      },
    },
    'men-tablas': {
      titulo: 'Einmaleins',
      teoria: [
        'Das Einmaleins ist die Grundlage des Kopfrechnens. Fällt dir eine Reihe nicht ein, bau sie aus einer leichten auf: Die Fünfer- und die Zehnerreihe sitzen fast immer.',
        'Zerlege den Faktor: $7 \\times 8$ ist $7 \\times 5 + 7 \\times 3$. Und bei 11 bis 15 ist $13 \\times 6$ gleich $10 \\times 6 + 3 \\times 6$.',
      ],
      formula: 'a \\times b = a \\times 5 + a \\times (b - 5)',
      ejemplo: {
        enunciado: 'Rechne $7 \\times 8$.',
        pasos: [{ texto: '$7 \\times 5 = 35$ und $7 \\times 3 = 21$.' }, { texto: '$35 + 21 = 56$.' }],
      },
    },
    'men-trucos': {
      titulo: 'Tricks beim Multiplizieren',
      teoria: [
        'Manche Zahlen verstecken Abkürzungen. Mal 5 ist mal 10 und die Hälfte; mal 9 ist mal 10 minus einmal die Zahl; mal 25 ist mal 100 durch 4; mal 99 ist mal 100 minus einmal die Zahl.',
        'Mal 11 bei einer zweistelligen Zahl: Man addiert ihre Ziffern und setzt das Ergebnis in die Mitte. $36 \\times 11$: $3 + 6 = 9$, also 396. Ist die Summe größer als 9, kommt 1 zur ersten Ziffer dazu.',
      ],
      formula: 'n \\times 9 = n \\times 10 - n',
      ejemplo: {
        enunciado: 'Rechne $48 \\times 25$.',
        pasos: [{ texto: 'Mal 100: $4800$.' }, { texto: 'Durch 4: $1200$.' }],
      },
    },
    'men-porcentajes': {
      titulo: 'Prozente im Kopf',
      teoria: [
        '10 % heißt, das Komma um eine Stelle nach links zu verschieben, und 50 % ist die Hälfte. Fast jeden Prozentsatz kann man aus diesen zwei Bausteinen zusammensetzen.',
        '5 % ist die Hälfte von 10 %; 20 % das Doppelte von 10 %; 15 % sind 10 % + 5 %; 25 % ein Viertel; 75 % sind 50 % + 25 %.',
      ],
      formula: '15\\,\\% = 10\\,\\% + 5\\,\\%',
      ejemplo: {
        enunciado: 'Wie viel sind 15 % Trinkgeld auf 240?',
        pasos: [{ texto: '10 %: $24$. 5 %: $12$.' }, { texto: '$24 + 12 = 36$.' }],
      },
    },
    'ari-jerarquia': {
      titulo: 'Rechenreihenfolge',
      teoria: [
        'Wenn ein Ausdruck mehrere Rechenarten mischt, rechnet man nicht einfach von links nach rechts: Es gibt eine vereinbarte Reihenfolge, damit alle zum selben Ergebnis kommen.',
        'Zuerst Klammern, dann Potenzen und Wurzeln, danach Punktrechnung (mal und geteilt) und zum Schluss Strichrechnung (plus und minus). Innerhalb derselben Stufe geht man von links nach rechts.',
      ],
      formula: '(\\,)\\;\\rightarrow\\; a^n \\;\\rightarrow\\; \\times\\,\\div \\;\\rightarrow\\; +\\,-',
      ejemplo: {
        enunciado: 'Berechne $3 + 4 \\times 2^2$.',
        pasos: [{ texto: 'Potenz: $2^2 = 4$.' }, { texto: 'Multiplikation: $4 \\times 4 = 16$.' }, { texto: 'Addition: $3 + 16 = 19$.' }],
      },
    },
    'ari-divisibilidad': {
      titulo: 'Teilbarkeit und Primzahlen',
      teoria: [
        'Eine Primzahl ist nur durch 1 und durch sich selbst teilbar: 2, 3, 5, 7, 11… Jede ganze Zahl größer als 1 lässt sich auf genau eine Weise als Produkt von Primzahlen schreiben.',
        'Aus dieser Zerlegung erhält man den größten gemeinsamen Teiler (gemeinsame Primfaktoren mit dem kleinsten Exponenten) und das kleinste gemeinsame Vielfache (alle Primfaktoren mit dem größten Exponenten).',
      ],
      formula: '\\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = a \\cdot b',
      ejemplo: {
        enunciado: 'Finde $\\gcd(12, 18)$ und $\\operatorname{lcm}(12, 18)$.',
        pasos: [
          { texto: 'Zerlege: $12 = 2^2 \\cdot 3$ und $18 = 2 \\cdot 3^2$.' },
          { texto: 'Gemeinsame mit kleinstem Exponenten: $\\gcd = 2 \\cdot 3 = 6$.' },
          { texto: 'Alle mit größtem Exponenten: $\\operatorname{lcm} = 2^2 \\cdot 3^2 = 36$.' },
        ],
      },
    },
    'ari-potencias': {
      titulo: 'Potenzen und Wurzeln',
      teoria: [
        'Eine Potenz ist eine wiederholte Multiplikation: $a^n$ multipliziert die Basis $a$ $n$-mal mit sich selbst. Die Quadratwurzel macht das Gegenteil: Sie sucht die Zahl, die quadriert den Radikanden ergibt.',
        'Bei gleicher Basis werden beim Multiplizieren die Exponenten addiert und beim Dividieren subtrahiert. Potenziert man eine Potenz, werden die Exponenten multipliziert.',
      ],
      formula: 'a^m \\cdot a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn}',
      ejemplo: {
        enunciado: 'Vereinfache $\\frac{x^5 \\cdot x^3}{x^2}$.',
        pasos: [{ texto: 'Multiplizieren addiert: $x^{5+3} = x^8$.' }, { texto: 'Dividieren subtrahiert: $x^{8-2} = x^6$.' }],
      },
    },
    'ari-cientifica': {
      titulo: 'Wissenschaftliche Schreibweise',
      teoria: [
        'Damit schreibt man sehr große oder sehr kleine Zahlen ohne eine Reihe von Nullen: eine Zahl zwischen 1 und 10 mal eine Zehnerpotenz.',
        'Der Exponent zählt, um wie viele Stellen das Komma gewandert ist: positiv bei großen Zahlen, negativ bei Zahlen kleiner als 1. Beim Multiplizieren multipliziert man die Zahlen und addiert die Exponenten.',
      ],
      formula: 'N = m \\times 10^{n}, \\quad 1 \\le m < 10',
      ejemplo: {
        enunciado: 'Schreibe $0.00052$ in wissenschaftlicher Schreibweise.',
        pasos: [{ texto: 'Das Komma wandert 4 Stellen nach rechts bis $5.2$.' }, { texto: 'Negativer Exponent: $5.2 \\times 10^{-4}$.' }],
      },
    },
    'fra-fracciones': {
      titulo: 'Rechnen mit Brüchen',
      teoria: [
        'Ein Bruch $\\frac{a}{b}$ sind $a$ Teile eines Ganzen, das in $b$ Teile geteilt ist. Man kürzt ihn, indem man Zähler und Nenner durch dieselbe Zahl teilt.',
        'Zum Addieren oder Subtrahieren braucht man einen gemeinsamen Nenner. Beim Multiplizieren rechnet man Zähler mal Zähler und Nenner mal Nenner. Beim Dividieren multipliziert man mit dem Kehrwert.',
      ],
      formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
      ejemplo: {
        enunciado: 'Berechne $\\frac{1}{4} + \\frac{2}{3}$.',
        pasos: [{ texto: 'Gemeinsamer Nenner 12: $\\frac{3}{12} + \\frac{8}{12}$.' }, { texto: 'Addiere die Zähler: $\\frac{11}{12}$.' }],
      },
    },
    'fra-decimales': {
      titulo: 'Dezimalzahlen',
      teoria: [
        'Eine Dezimalzahl ist eine andere Schreibweise für einen Bruch: $\\frac{3}{4}$ ist $3 \\div 4 = 0.75$. Brüche, deren Nenner nur die Primfaktoren 2 und 5 hat, ergeben abbrechende Dezimalzahlen.',
        'Beim Multiplizieren von Dezimalzahlen rechnet man wie mit ganzen Zahlen und setzt dann so viele Nachkommastellen, wie beide Faktoren zusammen haben.',
      ],
      ejemplo: {
        enunciado: 'Berechne $1.2 \\times 0.3$.',
        pasos: [{ texto: '$12 \\times 3 = 36$.' }, { texto: 'Insgesamt zwei Nachkommastellen: $0.36$.' }],
      },
    },
    'fra-porcentajes': {
      titulo: 'Prozentrechnung',
      teoria: [
        'Ein Prozentsatz ist ein Bruch mit dem Nenner 100: 25 % sind $\\frac{25}{100} = 0.25$. $p$ % einer Größe berechnet man, indem man sie mit $\\frac{p}{100}$ multipliziert.',
        'Für eine Erhöhung um $p$ % multipliziert man mit $1 + \\frac{p}{100}$, für einen Rabatt mit $1 - \\frac{p}{100}$. So geht es in einem Schritt.',
      ],
      formula: 'p\\,\\% \\text{ von } N = \\frac{p}{100} \\cdot N',
      ejemplo: {
        enunciado: 'Ein Mantel für 800 ist um 15 % reduziert. Wie viel zahlt man?',
        pasos: [{ texto: 'Faktor: $1 - 0.15 = 0.85$.' }, { texto: '$800 \\times 0.85 = 680$.' }],
      },
    },
    'fra-regla3': {
      titulo: 'Dreisatz',
      teoria: [
        'Zwei Größen sind proportional, wenn sich die eine verdoppelt, sobald sich die andere verdoppelt (mehr Hefte, mehr Geld). Dann sind ihre Quotienten gleich, und man löst über Kreuz.',
        'Sie sind antiproportional, wenn sich die eine halbiert, sobald sich die andere verdoppelt (mehr Personen, weniger Tage). Dann bleibt das Produkt gleich.',
      ],
      formula: '\\text{proportional: } \\frac{a}{b} = \\frac{c}{x} \\qquad \\text{antiproportional: } a \\cdot b = c \\cdot x',
      ejemplo: {
        enunciado: 'Wenn 3 kg 45 kosten, wie viel kosten 5 kg?',
        pasos: [{ texto: 'Proportional: $x = \\frac{45 \\times 5}{3}$.' }, { texto: '$x = 75$.' }],
      },
    },
    'alg-expresiones': {
      titulo: 'Algebraische Terme',
      teoria: [
        'In der Algebra stehen Buchstaben für Zahlen, die sich ändern können. Ein Term wie $3x^2 - 2x + 1$ besteht aus Summanden; solche mit derselben Variablen ($5x$ und $-2x$) sind gleichartig und lassen sich zusammenfassen.',
        'Faktorisieren heißt, einen Term als Produkt zu schreiben. Ein Trinom $x^2 + bx + c$ faktorisiert man, indem man zwei Zahlen mit der Summe $b$ und dem Produkt $c$ sucht.',
      ],
      formula: 'x^2 + (a+b)x + ab = (x + a)(x + b)',
      ejemplo: {
        enunciado: 'Faktorisiere $x^2 - 5x + 6$.',
        pasos: [{ texto: 'Zwei Zahlen mit Summe $-5$ und Produkt $6$: $-2$ und $-3$.' }, { texto: '$x^2 - 5x + 6 = (x - 2)(x - 3)$.' }],
      },
    },
    'alg-lineales': {
      titulo: 'Lineare Gleichungen',
      teoria: [
        'Eine Gleichung ist eine Gleichheit mit einer Unbekannten. Sie zu lösen heißt, den Wert zu finden, der sie wahr macht. Die goldene Regel: Was du auf einer Seite tust, tust du auch auf der anderen.',
        'Man löst die Klammern auf, bringt die $x$ auf eine Seite und die Zahlen auf die andere und teilt zum Schluss durch den Koeffizienten von $x$. Durch Einsetzen kannst du immer prüfen.',
      ],
      formula: 'ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a}',
      ejemplo: {
        enunciado: 'Löse $2(x + 3) = 5x - 9$.',
        pasos: [{ texto: 'Ausmultiplizieren: $2x + 6 = 5x - 9$.' }, { texto: 'Umstellen: $6 + 9 = 5x - 2x$, also $15 = 3x$.' }, { texto: '$x = 5$.' }],
      },
    },
    'alg-cuadraticas': {
      titulo: 'Quadratische Gleichungen',
      teoria: [
        'Eine quadratische Gleichung hat die Form $ax^2 + bx + c = 0$ und kann zwei, eine oder keine reelle Lösung haben: Das sind die Stellen, an denen die Parabel die x-Achse schneidet.',
        'Lässt sie sich leicht faktorisieren, liefert jeder Faktor gleich null eine Lösung. Sonst hilft immer die Lösungsformel; die Diskriminante $\\Delta = b^2 - 4ac$ zeigt, wie viele Lösungen es gibt.',
      ],
      formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      ejemplo: {
        enunciado: 'Löse $x^2 - x - 6 = 0$.',
        pasos: [{ texto: 'Faktorisieren: $(x - 3)(x + 2) = 0$.' }, { texto: 'Lösungen: $x = 3$ und $x = -2$.' }],
      },
    },
    'alg-sistemas': {
      titulo: 'Gleichungssysteme',
      teoria: [
        'Ein 2×2-System sind zwei Gleichungen mit zwei Unbekannten; die Lösung ist das Paar $(x, y)$, das beide gleichzeitig erfüllt: der Schnittpunkt zweier Geraden.',
        'Beim Additionsverfahren multipliziert man die Gleichungen so, dass sich eine Unbekannte beim Addieren aufhebt. Beim Einsetzungsverfahren löst man nach einer Unbekannten auf und setzt sie in die andere Gleichung ein.',
      ],
      ejemplo: {
        enunciado: 'Löse $x + y = 7$ und $x - y = 1$.',
        pasos: [{ texto: 'Addiere beide: $2x = 8$, also $x = 4$.' }, { texto: 'Einsetzen: $4 + y = 7$, also $y = 3$.' }],
      },
    },
    'alg-desigualdades': {
      titulo: 'Ungleichungen',
      teoria: [
        'Eine Ungleichung vergleicht mit $<$, $>$, $\\le$ oder $\\ge$, und ihre Lösung ist keine einzelne Zahl, sondern ein Intervall: alle Werte, die sie erfüllen.',
        'Man löst sie wie eine Gleichung, mit einem wichtigen Unterschied: Beim Multiplizieren oder Dividieren mit einer negativen Zahl dreht sich das Ungleichheitszeichen um.',
      ],
      formula: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      ejemplo: {
        enunciado: 'Löse $-3x + 4 \\ge 10$.',
        pasos: [{ texto: 'Subtrahiere 4: $-3x \\ge 6$.' }, { texto: 'Teile durch $-3$ und dreh das Zeichen um: $x \\le -2$.' }],
      },
    },
    'fun-concepto': {
      titulo: 'Was eine Funktion ist',
      teoria: [
        'Eine Funktion ist eine Regel, die jeder Eingabe $x$ genau eine Ausgabe $f(x)$ zuordnet. Sie auszuwerten heißt, für $x$ eine Zahl einzusetzen.',
        'Der Definitionsbereich sind die erlaubten Eingaben: nicht durch null teilen, keine Wurzel aus negativen Zahlen, und der Logarithmus nimmt nur positive Zahlen. Verketten, $f(g(x))$, heißt, die Ausgabe der einen als Eingabe der anderen zu verwenden.',
      ],
      formula: 'f(g(x)): \\; x \\to g \\to f',
      ejemplo: {
        enunciado: 'Wenn $f(x) = 2x + 1$, berechne $f(3)$.',
        pasos: [{ texto: 'Einsetzen: $2(3) + 1$.' }, { texto: '$f(3) = 7$.' }],
      },
    },
    'fun-lineales': {
      titulo: 'Lineare Funktionen und Steigung',
      teoria: [
        'Eine lineare Funktion $y = mx + b$ ist eine Gerade. Die Steigung $m$ sagt, um wie viel $y$ steigt, wenn $x$ um eins wächst; der y-Achsenabschnitt $b$ ist, wo sie die y-Achse schneidet.',
        'Mit zwei Punkten erhält man die Steigung, indem man die Änderung von $y$ durch die Änderung von $x$ teilt. Dann setzt man einen Punkt ein, um $b$ zu bestimmen.',
      ],
      formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      ejemplo: {
        enunciado: 'Gerade durch $(1, 3)$ und $(3, 7)$.',
        pasos: [{ texto: '$m = \\frac{7 - 3}{3 - 1} = 2$.' }, { texto: '$b = 3 - 2 \\cdot 1 = 1$, also $y = 2x + 1$.' }],
      },
    },
    'fun-cuadraticas': {
      titulo: 'Quadratische Funktionen',
      teoria: [
        'Der Graph von $y = ax^2 + bx + c$ ist eine Parabel: nach oben geöffnet, wenn $a > 0$, nach unten, wenn $a < 0$. Ihr Extrempunkt ist der Scheitelpunkt.',
        'Das $x$ des Scheitelpunkts ist $-\\frac{b}{2a}$; das $y$ erhält man durch Einsetzen. Die Diskriminante sagt, wie oft die Parabel die x-Achse schneidet: zweimal, wenn sie positiv ist, einmal bei null, gar nicht, wenn sie negativ ist.',
      ],
      formula: 'h = -\\frac{b}{2a}, \\quad k = f(h)',
      ejemplo: {
        enunciado: 'Scheitelpunkt von $y = x^2 - 4x + 1$.',
        pasos: [{ texto: '$h = \\frac{4}{2} = 2$.' }, { texto: '$k = 4 - 8 + 1 = -3$: Scheitelpunkt $(2, -3)$.' }],
      },
    },
    'fun-exponenciales': {
      titulo: 'Exponentialfunktionen und Logarithmen',
      teoria: [
        'Bei einer Exponentialfunktion $b^x$ steht die Variable im Exponenten: Sie wächst durch Multiplizieren, nicht durch Addieren. So wachsen Zinseszinsen und Populationen.',
        'Der Logarithmus ist die Umkehrung: $\\log_b y$ fragt, mit welchem Exponenten man $b$ potenzieren muss, um $y$ zu erhalten. Der Logarithmus eines Produkts ist die Summe der Logarithmen.',
      ],
      formula: '\\log_b(xy) = \\log_b x + \\log_b y',
      ejemplo: {
        enunciado: 'Löse $2^x = 32$.',
        pasos: [{ texto: '$32 = 2^5$.' }, { texto: 'Also $x = 5$.' }],
      },
    },
    'fun-trigonometricas': {
      titulo: 'Trigonometrische Funktionen',
      teoria: [
        'Sinus und Kosinus beschreiben, was sich wiederholt: Wellen, Pendel, Jahreszeiten. Die Winkel 30°, 45° und 60° haben exakte Werte, die man kennen sollte.',
        'In der Mathematik misst man Winkel oft im Bogenmaß: 180° sind $\\pi$. Die Periode von $\\sin(bx)$ ist $\\frac{2\\pi}{b}$: Je größer $b$, desto schneller wiederholt sie sich.',
      ],
      formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\cos 60^\\circ = \\tfrac{1}{2}, \\quad 180^\\circ = \\pi',
      ejemplo: {
        enunciado: 'Rechne $60^\\circ$ ins Bogenmaß um.',
        pasos: [{ texto: '$60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3}$.' }],
      },
    },
    'geo-angulos': {
      titulo: 'Winkel',
      teoria: [
        'Zwei Winkel sind Komplementwinkel, wenn sie zusammen 90° ergeben, und Nebenwinkel, wenn sie 180° ergeben. Die drei Winkel eines Dreiecks ergeben immer 180°.',
        'Ein Vieleck mit $n$ Seiten lässt sich in $n - 2$ Dreiecke zerlegen, also ergeben seine Winkel $180° (n - 2)$. Ist es regelmäßig, ist jeder Winkel diese Summe geteilt durch $n$.',
      ],
      formula: '\\text{Summe} = 180^\\circ (n - 2)',
      ejemplo: {
        enunciado: 'Innenwinkel eines regelmäßigen Sechsecks.',
        pasos: [{ texto: 'Summe: $180 \\cdot 4 = 720$.' }, { texto: '$720 \\div 6 = 120^\\circ$.' }],
      },
    },
    'geo-areas': {
      titulo: 'Flächen und Umfang',
      teoria: [
        'Der Umfang ist die Länge des Randes einer Figur, der Flächeninhalt die Fläche, die sie einschließt. Ein Rechteck hat Grundseite mal Höhe, ein Dreieck die Hälfte davon.',
        'Der Kreis hat die Fläche $\\pi r^2$ und den Umfang $2\\pi r$. $\\pi$ ist ungefähr 3,1416.',
      ],
      formula: 'A_{\\triangle} = \\frac{g \\cdot h}{2} \\qquad A_{\\circ} = \\pi r^2',
      ejemplo: {
        enunciado: 'Fläche eines Kreises mit Radius 3.',
        pasos: [{ texto: '$\\pi \\cdot 3^2 = 9\\pi \\approx 28.27$.' }],
      },
    },
    'geo-pitagoras': {
      titulo: 'Satz des Pythagoras',
      teoria: [
        'In einem rechtwinkligen Dreieck ist das Quadrat der Hypotenuse (der längsten Seite) gleich der Summe der Quadrate der Katheten.',
        'Damit findet man jede Seite aus den beiden anderen und misst Abstände: Der Abstand zweier Punkte in der Ebene ist eine Hypotenuse.',
      ],
      formula: 'c^2 = a^2 + b^2',
      ejemplo: {
        enunciado: 'Katheten 6 und 8.',
        pasos: [{ texto: '$c = \\sqrt{36 + 64} = \\sqrt{100}$.' }, { texto: '$c = 10$.' }],
      },
    },
    'geo-volumenes': {
      titulo: 'Volumen',
      teoria: [
        'Das Volumen misst den Raum, den ein Körper einnimmt. Ein Prisma oder ein Zylinder hat Grundfläche mal Höhe.',
        'Ein Kegel hat ein Drittel des Volumens des Zylinders mit gleicher Grundfläche und Höhe, und eine Kugel nimmt $\\frac{4}{3}\\pi r^3$ ein.',
      ],
      formula: 'V_{\\text{Zyl}} = \\pi r^2 h \\qquad V_{\\text{Kugel}} = \\tfrac{4}{3}\\pi r^3',
      ejemplo: {
        enunciado: 'Zylinder mit Radius 2 und Höhe 5.',
        pasos: [{ texto: '$\\pi \\cdot 4 \\cdot 5 = 20\\pi \\approx 62.83$.' }],
      },
    },
    'geo-trigonometria': {
      titulo: 'Trigonometrie im rechtwinkligen Dreieck',
      teoria: [
        'In einem rechtwinkligen Dreieck verbindet jeder spitze Winkel zwei Seiten: Sinus ist Gegenkathete durch Hypotenuse, Kosinus Ankathete durch Hypotenuse und Tangens Gegenkathete durch Ankathete.',
        'Mit einer Seite und einem Winkel erhält man die anderen Seiten, ohne sie zu messen: So berechnet man die Höhe eines Gebäudes aus seinem Schatten.',
      ],
      formula: '\\sin\\theta = \\frac{\\text{GK}}{\\text{Hyp}} \\quad \\cos\\theta = \\frac{\\text{AK}}{\\text{Hyp}} \\quad \\tan\\theta = \\frac{\\text{GK}}{\\text{AK}}',
      ejemplo: {
        enunciado: 'Hypotenuse 10 und Winkel 30°: Gegenkathete.',
        pasos: [{ texto: '$10 \\cdot \\sin 30^\\circ = 10 \\cdot 0.5 = 5$.' }],
      },
    },
    'pro-centrales': {
      titulo: 'Mittelwert, Median und Modalwert',
      teoria: [
        'Sie fassen eine Datenreihe in einer Zahl zusammen. Der Mittelwert ist die Summe geteilt durch die Anzahl. Der Modalwert ist der häufigste Wert.',
        'Der Median ist der mittlere Wert der sortierten Daten; bei gerader Anzahl der Durchschnitt der beiden mittleren. Er ist unempfindlicher gegen Ausreißer als der Mittelwert.',
      ],
      formula: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}',
      ejemplo: {
        enunciado: 'Median von $3, 9, 4, 7$.',
        pasos: [{ texto: 'Sortieren: $3, 4, 7, 9$.' }, { texto: '$\\frac{4 + 7}{2} = 5.5$.' }],
      },
    },
    'pro-simple': {
      titulo: 'Wahrscheinlichkeit',
      teoria: [
        'Die Wahrscheinlichkeit misst, wie möglich ein Ereignis ist, von 0 (unmöglich) bis 1 (sicher). Sind alle Ergebnisse gleich wahrscheinlich, ist sie günstige durch mögliche Fälle.',
        'Bei zwei Ereignissen nacheinander multipliziert man die Wahrscheinlichkeiten. Ohne Zurücklegen ändert sich die zweite Zählung: Es gibt ein Element weniger.',
      ],
      formula: 'P(A) = \\frac{\\text{günstig}}{\\text{möglich}}',
      ejemplo: {
        enunciado: 'Wahrscheinlichkeit, mit einem Würfel eine 6 zu werfen.',
        pasos: [{ texto: 'Ein günstiger Fall von sechs: $\\frac{1}{6}$.' }],
      },
    },
    'pro-combinatoria': {
      titulo: 'Kombinatorik',
      teoria: [
        'Zählen, ohne aufzulisten. $n$ verschiedene Dinge lassen sich auf $n!$ Arten anordnen ($n$ Fakultät). Wählt man nur $k$ aus und zählt die Reihenfolge, sind es $n(n-1)\\cdots$ mit $k$ Faktoren.',
        'Zählt die Reihenfolge nicht (ein Team, kein Podest), teilt man durch die $k!$ Anordnungen der Gewählten: Das sind die Kombinationen.',
      ],
      formula: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
      ejemplo: {
        enunciado: 'Zweierteams aus 4 Personen.',
        pasos: [{ texto: '$\\binom{4}{2} = \\frac{24}{2 \\cdot 2} = 6$.' }],
      },
    },
    'pro-normal': {
      titulo: 'Normalverteilung',
      teoria: [
        'Viele Messwerte (Körpergrößen, Fehler, Noten) verteilen sich glockenförmig um den Mittelwert $\\mu$; die Standardabweichung $\\sigma$ gibt an, wie breit die Glocke ist.',
        '68-95-99,7-Regel: Etwa 68 % der Daten liegen innerhalb einer Standardabweichung vom Mittelwert, 95 % innerhalb von zwei und 99,7 % innerhalb von drei. Der z-Wert sagt, wie viele Standardabweichungen ein Wert entfernt ist.',
      ],
      formula: 'z = \\frac{x - \\mu}{\\sigma}',
      ejemplo: {
        enunciado: 'Mittelwert 100, Standardabweichung 15: z-Wert von 130.',
        pasos: [{ texto: '$z = \\frac{130 - 100}{15} = 2$.' }],
      },
    },
    'cal-limites': {
      titulo: 'Grenzwerte',
      teoria: [
        'Der Grenzwert sagt, welchem Wert sich $f(x)$ nähert, wenn sich $x$ einer Zahl nähert, auch wenn die Funktion diesen Wert dort nicht annimmt. Ist die Funktion stetig, wie ein Polynom, setzt man einfach ein.',
        'Kommt beim Einsetzen $\\frac{0}{0}$ heraus, gibt es noch keine Antwort: Das ist ein unbestimmter Ausdruck. Man faktorisiert, kürzt den Faktor, der null wird, und setzt erneut ein. Im Unendlichen bestimmen die Terme höchsten Grades.',
      ],
      formula: '\\lim_{x \\to a} f(x) = L',
      ejemplo: {
        enunciado: 'Berechne $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
        pasos: [{ texto: 'Einsetzen ergibt $\\frac{0}{0}$: Faktorisiere $x^2 - 9 = (x - 3)(x + 3)$.' }, { texto: 'Kürzen: Es bleibt $x + 3$.' }, { texto: 'Einsetzen: $3 + 3 = 6$.' }],
      },
    },
    'cal-derivadas': {
      titulo: 'Ableitungen',
      teoria: [
        'Die Ableitung misst, wie schnell sich eine Funktion ändert: Sie ist die Steigung der Tangente in jedem Punkt. Ist die Position $f(t)$, so ist ihre Ableitung die Geschwindigkeit.',
        'Für Polynome genügt die Potenzregel: Man zieht den Exponenten als Faktor nach vorn und verringert ihn um eins. Die Ableitung einer Summe ist die Summe der Ableitungen, die einer Konstanten ist null.',
      ],
      formula: '\\frac{d}{dx}\\,x^{n} = n\\,x^{n-1}',
      ejemplo: {
        enunciado: 'Leite $f(x) = 4x^3 - 2x + 7$ ab.',
        pasos: [{ texto: '$4x^3 \\to 12x^2$, $\\;-2x \\to -2$, $\\;7 \\to 0$.' }, { texto: '$f\'(x) = 12x^2 - 2$.' }],
      },
    },
    'cal-reglas': {
      titulo: 'Ableitungsregeln',
      teoria: [
        'Einige Ableitungen sollte man auswendig kennen: $(e^x)\' = e^x$, $(\\sin x)\' = \\cos x$ und $(\\cos x)\' = -\\sin x$.',
        'Für ein Produkt nimmt man die Produktregel, für eine Funktion in einer anderen die Kettenregel: Man leitet die äußere ab, lässt das Innere stehen und multipliziert mit der Ableitung des Inneren.',
      ],
      formula: '(uv)\' = u\'v + uv\' \\qquad (f(g(x)))\' = f\'(g(x))\\,g\'(x)',
      ejemplo: {
        enunciado: 'Leite $f(x) = (2x + 1)^3$ ab.',
        pasos: [{ texto: 'Außen: $3(2x + 1)^2$.' }, { texto: 'Innen: $(2x + 1)\' = 2$.' }, { texto: '$f\'(x) = 6(2x + 1)^2$.' }],
      },
    },
    'cal-integrales': {
      titulo: 'Integrale',
      teoria: [
        'Integrieren ist der Rückweg des Ableitens: Man sucht eine Funktion $F$, deren Ableitung die gegebene ist. Da Konstanten beim Ableiten verschwinden, addiert man ein $C$.',
        'Das bestimmte Integral zwischen $a$ und $b$ misst die (vorzeichenbehaftete) Fläche unter der Kurve. Man berechnet es mit einer Stammfunktion: $F(b) - F(a)$. Zur Probe leitet man das Ergebnis ab.',
      ],
      formula: '\\int x^{n}\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
      ejemplo: {
        enunciado: 'Berechne $\\int_0^2 3x^2\\,dx$.',
        pasos: [{ texto: 'Eine Stammfunktion ist $F(x) = x^3$.' }, { texto: '$F(2) - F(0) = 8 - 0 = 8$.' }],
      },
    },
    'cal-aplicaciones': {
      titulo: 'Anwendungen der Analysis',
      teoria: [
        'In einem Maximum oder Minimum ist die Tangente waagerecht, also ist die Ableitung null. Diese Punkte heißen kritische Punkte, und so optimiert man: die Schachtel mit dem größten Volumen, die niedrigsten Kosten.',
        'Das bestimmte Integral berechnet Flächen, zurückgelegte Wege aus der Geschwindigkeit oder über die Zeit angesammelte Mengen.',
      ],
      formula: 'f\'(x) = 0 \\;\\Rightarrow\\; \\text{Max. oder Min.}',
      ejemplo: {
        enunciado: 'Wo hat $f(x) = x^2 - 6x + 2$ ihr Minimum?',
        pasos: [{ texto: '$f\'(x) = 2x - 6 = 0$.' }, { texto: '$x = 3$.' }],
      },
    },
    'lin-vectores': {
      titulo: 'Vektoren',
      teoria: [
        'Ein Vektor hat Betrag und Richtung; in der Ebene schreibt man ihn mit zwei Komponenten. Vektoren werden komponentenweise addiert und mit einer Zahl multipliziert.',
        'Das Skalarprodukt multipliziert komponentenweise und addiert: Ist es null, stehen die Vektoren senkrecht aufeinander. Der Betrag ist die Länge des Vektors und wird mit Pythagoras berechnet.',
      ],
      formula: 'u \\cdot v = u_1 v_1 + u_2 v_2 \\qquad \\lVert u \\rVert = \\sqrt{u_1^2 + u_2^2}',
      ejemplo: {
        enunciado: 'Skalarprodukt von $(2, 3)$ und $(4, -1)$.',
        pasos: [{ texto: '$2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.' }],
      },
    },
    'lin-matrices': {
      titulo: 'Matrizen',
      teoria: [
        'Eine Matrix ist eine Tabelle von Zahlen in Zeilen und Spalten. Zwei gleich große Matrizen werden Eintrag für Eintrag addiert.',
        'Beim Multiplizieren ist jeder Eintrag des Ergebnisses eine Zeile der ersten mal eine Spalte der zweiten: der Reihe nach multiplizieren und addieren. Die Reihenfolge zählt: $AB$ ist fast nie gleich $BA$.',
      ],
      formula: '(AB)_{ij} = \\sum_k a_{ik}\\,b_{kj}',
      ejemplo: {
        enunciado: 'Eintrag (1,1) von $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
        pasos: [{ texto: 'Zeile 1 mal Spalte 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$.' }],
      },
    },
    'lin-determinantes': {
      titulo: 'Determinanten',
      teoria: [
        'Die Determinante ist eine Zahl, die aus einer quadratischen Matrix berechnet wird. Ist sie null, hat die Matrix keine Inverse und das zugehörige System keine eindeutige Lösung.',
        'Bei einer 2×2-Matrix ist sie Hauptdiagonale minus Nebendiagonale. Bei einer 3×3-Matrix entwickelt man nach einer Zeile: jeder Eintrag mal die Determinante dessen, was nach Streichen seiner Zeile und Spalte bleibt, mit wechselnden Vorzeichen.',
      ],
      formula: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      ejemplo: {
        enunciado: 'Determinante von $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$.',
        pasos: [{ texto: '$3 \\cdot 2 - 1 \\cdot 4 = 2$.' }],
      },
    },
    'lin-sistemas': {
      titulo: 'Gleichungssysteme mit Matrizen',
      teoria: [
        'Ein Gleichungssystem schreibt man als $Ax = b$: die Koeffizientenmatrix mal den Vektor der Unbekannten. Ist $\\det A \\neq 0$, gibt es genau eine Lösung.',
        'Die Cramersche Regel liefert sie mit Determinanten: Für jede Unbekannte ersetzt man ihre Spalte durch $b$ und teilt durch $\\det A$. Man kann auch die Inverse nutzen: $x = A^{-1}b$.',
      ],
      formula: 'x = \\frac{\\det A_x}{\\det A} \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
      ejemplo: {
        enunciado: 'Löse $x + y = 5$, $x - y = 1$.',
        pasos: [{ texto: '$\\det A = -1 - 1 = -2$.' }, { texto: '$x = \\frac{5 \\cdot (-1) - 1 \\cdot 1}{-2} = 3$, also $y = 2$.' }],
      },
    },
    'log-proposiciones': {
      titulo: 'Aussagen und Wahrheitstabellen',
      teoria: [
        'Eine Aussage ist entweder wahr (1) oder falsch (0). Aussagen werden mit Junktoren verknüpft: nicht ($\\lnot$), und ($\\land$), oder ($\\lor$), wenn… dann ($\\rightarrow$) und genau dann, wenn ($\\leftrightarrow$).',
        'Die Implikation $p \\rightarrow q$ ist nur falsch, wenn $p$ wahr und $q$ falsch ist. Eine Wahrheitstabelle probiert alle Kombinationen; ist sie überall wahr, ist es eine Tautologie.',
      ],
      formula: 'p \\rightarrow q \\;\\equiv\\; \\lnot p \\lor q',
      ejemplo: {
        enunciado: 'Mit $p = 1$ und $q = 0$: Welchen Wert hat $p \\rightarrow q$?',
        pasos: [{ texto: 'Aus Wahrem folgt Falsches: Die Implikation ist falsch, sie hat den Wert $0$.' }],
      },
    },
    'log-conjuntos': {
      titulo: 'Mengen',
      teoria: [
        'Eine Menge ist eine Sammlung von Elementen ohne Wiederholungen. Die Vereinigung $A \\cup B$ nimmt die Elemente beider; der Schnitt $A \\cap B$ behält die gemeinsamen.',
        'Beim Zählen einer Vereinigung würden die gemeinsamen doppelt gezählt: Darum zieht man sie ab (Inklusion-Exklusion). Eine Menge mit $n$ Elementen hat $2^n$ Teilmengen.',
      ],
      formula: '|A \\cup B| = |A| + |B| - |A \\cap B|',
      ejemplo: {
        enunciado: '20 spielen Fußball, 15 Basketball und 5 beides. Wie viele spielen etwas?',
        pasos: [{ texto: '$20 + 15 - 5 = 30$.' }],
      },
    },
    'log-bases': {
      titulo: 'Zahlensysteme',
      teoria: [
        'Wir zählen im Zehnersystem, Computer aber im Zweiersystem (binär): nur mit den Ziffern 0 und 1. Jede Stelle ist eine Potenz der Basis wert: 1, 2, 4, 8, 16…',
        'Ins Dezimalsystem addiert man die Werte der Stellen. Ins Binärsystem teilt man immer wieder durch 2 und liest die Reste von unten nach oben. Das Hexadezimalsystem (Basis 16) nutzt A bis F für 10 bis 15.',
      ],
      formula: '1011_2 = 8 + 0 + 2 + 1 = 11_{10}',
      ejemplo: {
        enunciado: 'Wandle $13$ ins Binärsystem um.',
        pasos: [{ texto: '$13 \\to 1$, $6 \\to 0$, $3 \\to 1$, $1 \\to 1$.' }, { texto: 'Von unten nach oben: $1101_2$.' }],
      },
    },
    'log-induccion': {
      titulo: 'Folgen und Induktion',
      teoria: [
        'Die Induktion beweist, dass etwas für alle natürlichen Zahlen gilt: Man prüft es für die erste und zeigt, dass es, wenn es für $n$ gilt, auch für $n + 1$ gilt. Wie eine Reihe Dominosteine.',
        'So beweist man Formeln wie die Gaußsche Summe oder die Summe der ungeraden Zahlen. Eine rekursive Folge legt jedes Glied über das vorige fest.',
      ],
      formula: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}',
      ejemplo: {
        enunciado: 'Summe von 1 bis 10.',
        pasos: [{ texto: '$\\frac{10 \\cdot 11}{2} = 55$.' }],
      },
    },
  },
  guias: {
    mental: {
      intro: 'Kopfrechnen trainiert das Arbeitsgedächtnis und sagt dir sofort, ob ein Ergebnis Sinn ergibt. Es geht nicht um reine Geschwindigkeit, sondern darum, Zahlen in leichte Stücke zu zerlegen.',
      errores: [
        'Im Kopf schriftlich addieren: Dabei gehen die Überträge verloren. Geh vom Großen zum Kleinen.',
        'Vergessen, nach dem Runden auszugleichen: Hast du 50 statt 49 addiert, zieh 1 ab.',
        '10 % mit „durch 100 teilen“ verwechseln: Es ist durch 10 teilen.',
      ],
      consejo: 'Wenig, aber oft: Eine Runde am Tag bringt mehr als zehn am Sonntag. Schätze das Ergebnis im Kopf, bevor du den Rechner nimmst.',
    },
    aritmetica: {
      intro: 'Die Arithmetik ist die Grundlage für alles Weitere: Rechenreihenfolge, Primzahlen und Potenzen tauchen in jeder folgenden Einheit auf.',
      errores: [
        'Von links nach rechts rechnen, ohne die Rangfolge zu beachten: zuerst Klammern, dann Potenzen, danach Punktrechnung.',
        'Glauben, $(-3)^2$ und $-3^2$ seien dasselbe: Das erste ergibt 9, das zweite −9.',
        'Beim Addieren von Potenzen die Exponenten addieren: $2^3 + 2^2$ ist nicht $2^5$.',
      ],
      consejo: 'Schreib jeden Schritt in eine neue Zeile. Wenn du falsch liegst, öffne „Schritte zeigen“ und such die genaue Zeile, an der du abgebogen bist.',
    },
    fracciones: {
      intro: 'Brüche, Dezimalzahlen und Prozente sind drei Schreibweisen für dasselbe: einen Teil eines Ganzen. Verhältnisse braucht man für Rezepte, Karten, Rabatte und Umrechnungen.',
      errores: [
        'Zähler und Nenner addieren: $\\frac{1}{2} + \\frac{1}{3}$ ist nicht $\\frac{2}{5}$. Such den gemeinsamen Nenner.',
        'Zwei Rabatte nacheinander addieren: 20 % und dann 10 % sind nicht 30 %.',
        'Den geraden Dreisatz bei einem umgekehrten Verhältnis nutzen: Mehr Arbeiter brauchen weniger Tage.',
      ],
      consejo: 'Wechsle in die Form, die dir passt: Prozent in Dezimalzahl zum Multiplizieren, Bruch zum Kürzen. Und frag dich vorher, ob das Ergebnis größer oder kleiner sein muss.',
    },
    algebra: {
      intro: 'Die Algebra benutzt Buchstaben für Zahlen, die man noch nicht kennt. Auflösen heißt, auf beiden Seiten der Gleichung dasselbe zu tun, bis die Unbekannte allein steht.',
      errores: [
        'Einen Term auf die andere Seite bringen, ohne sein Vorzeichen zu ändern.',
        'Vergessen, das Ungleichheitszeichen umzudrehen, wenn man mit einer negativen Zahl multipliziert oder teilt.',
        'In einem Bruch Summanden kürzen: In $\\frac{x + 2}{2}$ kürzt sich die 2 nicht.',
      ],
      consejo: 'Prüfe jede Lösung, indem du sie in die ursprüngliche Gleichung einsetzt: Stimmt sie nicht, steckt in einem Schritt ein Fehler.',
    },
    funciones: {
      intro: 'Eine Funktion beschreibt, wie eine Größe von einer anderen abhängt. Ihren Graphen zu lesen (wo sie steigt, wo sie die Achsen schneidet, wie schnell sie wächst) ist genauso wichtig, wie sie zu berechnen.',
      errores: [
        '$f(x + 1)$ mit $f(x) + 1$ verwechseln.',
        'Den Definitionsbereich vergessen: Wurzeln aus negativen Zahlen, Division durch null und Logarithmen nicht positiver Zahlen.',
        'Grad und Bogenmaß bei trigonometrischen Funktionen vermischen.',
      ],
      consejo: 'Zeichne jede Funktion mit „Im Werkzeug ausprobieren“ und ändere jeweils nur eine Zahl, um zu sehen, was sie mit der Kurve macht.',
    },
    geometria: {
      intro: 'Die Geometrie misst Formen und Räume: Winkel, Flächen, Volumen und Abstände. Pythagoras und Trigonometrie verbinden Längen mit Winkeln.',
      errores: [
        'Umfang (den Rand) mit Fläche (dem Inhalt) verwechseln.',
        'In $\\pi r^2$ den Durchmesser statt des Radius nehmen.',
        'Quadrat- und Kubikeinheiten vergessen: m² für Flächen, m³ für Volumen.',
      ],
      consejo: 'Mach immer eine Skizze, auch freihändig, und trag die gegebenen Werte und das Gesuchte ein.',
    },
    probabilidad: {
      intro: 'Die Statistik fasst Daten zusammen, und die Wahrscheinlichkeit misst Unsicherheit. Zusammen helfen sie, mit unvollständigen Informationen zu entscheiden.',
      errores: [
        'Die Wahrscheinlichkeiten von Ereignissen addieren, die gleichzeitig eintreten können.',
        'Vergessen, dass sich ohne Zurücklegen beim zweiten Ziehen die Gesamtzahl ändert.',
        'Permutationen verwenden, wenn die Reihenfolge egal ist, oder Kombinationen, wenn sie zählt.',
      ],
      consejo: 'Zähl vor dem Rechnen, wie viele Ergebnisse möglich sind, und entscheide, ob die Reihenfolge zählt. Eine schnelle Schätzung verhindert unmögliche Antworten wie eine Wahrscheinlichkeit über 1.',
    },
    calculo: {
      intro: 'Die Analysis untersucht Veränderung: Die Ableitung misst, wie schnell sich etwas ändert, und das Integral, wie viel sich ansammelt. Sie ist die Sprache von Physik, Wirtschaft und Technik.',
      errores: [
        'Einen Grenzwert, der $\\frac{0}{0}$ ergibt, für erledigt halten: Das ist ein unbestimmter Ausdruck, man muss vereinfachen.',
        'Ein Produkt ableiten, indem man die Ableitungen multipliziert: Man braucht die Produktregel.',
        'Bei der Kettenregel vergessen, mit der inneren Ableitung zu multiplizieren.',
      ],
      consejo: 'Prüfe deine Integrale, indem du das Ergebnis ableitest, und deine Ableitungen, indem du die Steigung im Graphen ansiehst.',
    },
    lineal: {
      intro: 'Die lineare Algebra arbeitet mit vielen Zahlen auf einmal in Vektoren und Matrizen. Sie steckt hinter 3D-Grafik, künstlicher Intelligenz und großen Gleichungssystemen.',
      errores: [
        'Matrizen Eintrag für Eintrag multiplizieren: Das Produkt ist Zeile mal Spalte.',
        'Annehmen, dass $AB = BA$ gilt: Das stimmt fast nie.',
        'Beim Entwickeln einer 3×3-Determinante vergessen, die Vorzeichen zu wechseln.',
      ],
      consejo: 'Schreib Matrizen sauber ausgerichtet und in Ruhe, und prüfe die Lösung eines Systems, indem du sie in alle Gleichungen einsetzt.',
    },
    logica: {
      intro: 'Die Logik untersucht, was woraus folgt, und die diskrete Mathematik zählt und ordnet getrennte Objekte. Sie sind die Grundlage von Programmierung und Beweisen.',
      errores: [
        'Glauben, eine Implikation mit falscher Prämisse sei falsch: Sie ist nur falsch, wenn die Prämisse wahr und die Folgerung falsch ist.',
        'Beim Vereinigen von Mengen die gemeinsamen Elemente doppelt zählen.',
        'Beim Umrechnen ins Binärsystem die Reste von oben nach unten lesen: Sie werden von unten nach oben gelesen.',
      ],
      consejo: 'Im Zweifel die ganze Tabelle aufstellen oder alle Fälle aufschreiben: In der diskreten Mathematik ist Aufzählen eine gültige Art zu prüfen.',
    },
  },
}
