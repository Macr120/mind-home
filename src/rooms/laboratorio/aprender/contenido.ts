import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de ciencias en español (la fuente). Cada idioma aporta su
 * `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en español.
 * Lo que va entre `$…$` es notación en texto llano (no LaTeX).
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    materia: 'La materia',
    movimiento: 'Movimiento y energía',
    vida: 'La vida',
    quimica: 'Reacciones químicas',
    ondas: 'Calor, ondas y luz',
  },
  lecciones: {
    'lab-estados': {
      titulo: 'Estados de la materia y densidad',
      teoria: [
        'Todo lo que ocupa espacio y tiene masa es materia. Sus estados más comunes son sólido (forma y volumen fijos), líquido (volumen fijo, toma la forma del recipiente) y gas (ni forma ni volumen fijos). El plasma es un cuarto estado, el de las estrellas.',
        'Los cambios de estado dependen de la temperatura y la presión: fusión (sólido a líquido), evaporación (líquido a gas), condensación (gas a líquido), solidificación y sublimación (sólido a gas sin pasar por líquido).',
        'La densidad dice cuánta masa cabe en un volumen: $ρ = m / V$. El agua tiene 1 g/cm³; lo que tiene menos densidad que ella flota.',
      ],
      formula: 'ρ = m / V',
      ejemplo: {
        enunciado: 'Un bloque de 54 g ocupa 20 cm³. ¿Cuál es su densidad?',
        pasos: [{ texto: 'Divide la masa entre el volumen: $54 / 20$.' }, { texto: '$ρ = 2.7$ g/cm³: es aluminio, y se hunde en el agua.' }],
      },
      preguntas: [
        { p: '¿Cómo se llama el paso de sólido a gas sin pasar por líquido?', o: ['Sublimación', 'Fusión', 'Condensación', 'Evaporación'], c: 0, x: 'El hielo seco (CO₂ sólido) sublima a temperatura ambiente.' },
        { p: '¿Qué estado tiene volumen fijo pero toma la forma del recipiente?', o: ['Líquido', 'Sólido', 'Gas', 'Plasma'], c: 0 },
        { p: 'Un objeto con densidad 0.8 g/cm³ puesto en agua…', o: ['Flota', 'Se hunde', 'Se queda a media altura', 'Se disuelve'], c: 0, x: 'Flota porque es menos denso que el agua (1 g/cm³).' },
        { p: '¿Cómo se llama el paso de gas a líquido?', o: ['Condensación', 'Sublimación', 'Fusión', 'Solidificación'], c: 0, x: 'Es lo que forma gotas en un vaso frío.' },
        { p: '¿A qué temperatura hierve el agua a nivel del mar?', o: ['100 °C', '0 °C', '50 °C', '212 °C'], c: 0, x: '212 es en grados Fahrenheit, no Celsius.' },
      ],
    },
    'lab-atomo': {
      titulo: 'El átomo',
      teoria: [
        'El átomo tiene un núcleo diminuto con protones (carga positiva) y neutrones (sin carga), y alrededor una nube de electrones (carga negativa), mucho más ligeros.',
        'El número de protones es el número atómico (Z) y decide qué elemento es: todo átomo con 6 protones es carbono. Si cambia el número de neutrones es un isótopo del mismo elemento; si gana o pierde electrones es un ion.',
        'El número másico (A) es protones más neutrones: $neutrones = A − Z$.',
      ],
      formula: 'A = Z + N',
      ejemplo: {
        enunciado: 'El carbono-14 tiene Z = 6. ¿Cuántos neutrones tiene?',
        pasos: [{ texto: 'El número másico es 14.' }, { texto: '$N = 14 − 6 = 8$ neutrones.' }],
      },
      preguntas: [
        { p: '¿Qué partícula decide de qué elemento es un átomo?', o: ['El protón', 'El neutrón', 'El electrón', 'El fotón'], c: 0, x: 'Su número es el número atómico Z.' },
        { p: '¿Qué carga tiene el electrón?', o: ['Negativa', 'Positiva', 'Ninguna', 'Depende del elemento'], c: 0 },
        { p: 'Dos átomos con los mismos protones pero distintos neutrones son…', o: ['Isótopos', 'Iones', 'Moléculas', 'Elementos distintos'], c: 0 },
        { p: 'Un átomo con A = 23 y Z = 11 tiene… neutrones', o: ['12', '11', '23', '34'], c: 0, x: '23 − 11 = 12. Es sodio.' },
        { p: 'Un átomo que perdió un electrón queda…', o: ['Con carga positiva (catión)', 'Con carga negativa (anión)', 'Neutro', 'Convertido en otro elemento'], c: 0 },
        { p: '¿Dónde está casi toda la masa del átomo?', o: ['En el núcleo', 'En los electrones', 'En el espacio vacío', 'Repartida por igual'], c: 0 },
        { p: '¿Qué carga tiene el neutrón?', o: ['Ninguna', 'Positiva', 'Negativa', 'Doble positiva'], c: 0 },
        { p: 'El carbono tiene Z = 6. Si el átomo es neutro, ¿cuántos electrones tiene?', o: ['6', '12', '3', '0'], c: 0, x: 'En un átomo neutro hay tantos electrones como protones.' },
      ],
    },
    'lab-tabla': {
      titulo: 'La tabla periódica y los enlaces',
      teoria: [
        'La tabla periódica ordena los elementos por número atómico. Las filas son periodos y las columnas, grupos: los de un mismo grupo se comportan parecido porque tienen los mismos electrones en su capa externa.',
        'A la izquierda están los metales (brillan, conducen), a la derecha los no metales y en la última columna los gases nobles, que casi no reaccionan.',
        'Los átomos se unen para completar su capa externa: en el enlace iónico uno cede electrones a otro (sal: NaCl); en el covalente los comparten (agua: H₂O); en el metálico forman un mar de electrones.',
      ],
      formula: 'Na⁺ + Cl⁻ → NaCl',
      ejemplo: {
        enunciado: '¿Qué enlace hay en la molécula de agua, H₂O?',
        pasos: [{ texto: 'Hidrógeno y oxígeno son no metales: ninguno cede, comparten.' }, { texto: 'Es enlace covalente.' }],
      },
      preguntas: [
        { p: '¿Qué tienen en común los elementos de un mismo grupo?', o: ['Los electrones de la capa externa', 'La misma masa', 'El mismo número de neutrones', 'El mismo año de descubrimiento'], c: 0 },
        { p: '¿Cuál es un gas noble?', o: ['Neón', 'Oxígeno', 'Nitrógeno', 'Cloro'], c: 0 },
        { p: '¿Qué símbolo tiene el hierro?', o: ['Fe', 'Hi', 'Ir', 'H'], c: 0, x: 'Viene del latín ferrum.' },
        { p: 'En la sal de mesa (NaCl) el enlace es…', o: ['Iónico', 'Covalente', 'Metálico', 'Por puentes de hidrógeno'], c: 0, x: 'El sodio cede un electrón al cloro.' },
        { p: '¿Dónde están los metales en la tabla periódica?', o: ['Sobre todo a la izquierda y al centro', 'Solo en la última columna', 'Solo arriba a la derecha', 'Repartidos sin orden'], c: 0 },
        { p: '¿Qué elemento es O en la tabla periódica?', o: ['Oxígeno', 'Oro', 'Osmio', 'Ozono'], c: 0 },
        { p: 'En el agua ($H₂O$) los átomos…', o: ['Comparten electrones (enlace covalente)', 'Se ceden electrones por completo', 'No están unidos', 'Forman un enlace metálico'], c: 0 },
        { p: '¿Quién ordenó la primera tabla periódica moderna?', o: ['Mendeléyev', 'Einstein', 'Marie Curie', 'Dalton'], c: 0 },
      ],
    },
    'lab-velocidad': {
      titulo: 'Velocidad y aceleración',
      teoria: [
        'La velocidad media es la distancia recorrida entre el tiempo que se tarda: $v = d / t$. En el Sistema Internacional se mide en metros por segundo (m/s); 1 m/s son 3.6 km/h.',
        'La aceleración es cuánto cambia la velocidad cada segundo: $a = Δv / t$, en m/s². Frenar también es acelerar, solo que con signo negativo.',
      ],
      formula: 'v = d / t',
      ejemplo: {
        enunciado: 'Un corredor hace 100 m en 12.5 s. ¿Cuál es su velocidad media?',
        pasos: [{ texto: '$v = 100 / 12.5$.' }, { texto: '$v = 8$ m/s, que son $8 · 3.6 = 28.8$ km/h.' }],
      },
      preguntas: [
        { p: '¿Cuántos km/h son 10 m/s?', o: ['36 km/h', '10 km/h', '100 km/h', '3.6 km/h'], c: 0, x: 'Se multiplica por 3.6.' },
        { p: 'Un auto pasa de 0 a 20 m/s en 4 s. ¿Su aceleración?', o: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'], c: 0, x: 'a = 20 / 4 = 5 m/s².' },
        { p: '¿En qué unidad se mide la aceleración?', o: ['m/s²', 'm/s', 'N', 'km'], c: 0 },
        { p: 'Si la velocidad no cambia, la aceleración es…', o: ['Cero', 'Igual a la velocidad', 'Negativa', 'Infinita'], c: 0 },
      ],
    },
    'lab-fuerza': {
      titulo: 'Fuerzas y leyes de Newton',
      teoria: [
        'Primera ley (inercia): un cuerpo sigue quieto o en línea recta a velocidad constante si nada lo empuja.',
        'Segunda ley: la fuerza neta es masa por aceleración, $F = m · a$, y se mide en newtons (N). Con la misma fuerza, lo más pesado acelera menos.',
        'Tercera ley: a toda acción corresponde una reacción igual y opuesta. El peso es la fuerza con que la Tierra te atrae: $P = m · g$, con $g ≈ 9.8$ m/s².',
      ],
      formula: 'F = m · a',
      ejemplo: {
        enunciado: '¿Qué fuerza hace falta para acelerar 50 kg a 2 m/s²?',
        pasos: [{ texto: '$F = 50 · 2$.' }, { texto: '$F = 100$ N.' }],
      },
      preguntas: [
        { p: 'Al saltar de una lancha hacia el muelle, la lancha se aleja. ¿Qué ley es?', o: ['La tercera (acción y reacción)', 'La primera (inercia)', 'La segunda (F = m · a)', 'La de la gravitación'], c: 0 },
        { p: 'Cuando el autobús frena y tú te vas hacia adelante, es por…', o: ['La inercia', 'La reacción del asiento', 'La gravedad', 'La fricción del aire'], c: 0 },
        { p: '¿Cuánto pesa, en newtons, una masa de 10 kg en la Tierra?', o: ['98 N', '10 N', '9.8 N', '980 N'], c: 0, x: 'P = 10 · 9.8 = 98 N.' },
        { p: 'Con la misma fuerza, si duplicas la masa, la aceleración…', o: ['Se reduce a la mitad', 'Se duplica', 'No cambia', 'Se cuadruplica'], c: 0 },
      ],
    },
    'lab-energia': {
      titulo: 'Energía y su conservación',
      teoria: [
        'La energía es la capacidad de hacer un trabajo y se mide en julios (J). La cinética es la del movimiento, $Ec = ½ · m · v²$; la potencial gravitatoria es la de la altura, $Ep = m · g · h$.',
        'La energía no se crea ni se destruye: se transforma. Una pelota que cae cambia potencial por cinética; al frenar, una parte se va en calor por la fricción.',
      ],
      formula: 'Ec = ½ · m · v²',
      ejemplo: {
        enunciado: '¿Cuánta energía cinética tiene una pelota de 2 kg a 3 m/s?',
        pasos: [{ texto: '$Ec = 0.5 · 2 · 3²$.' }, { texto: '$Ec = 0.5 · 2 · 9 = 9$ J.' }],
      },
      preguntas: [
        { p: 'Si la velocidad se duplica, la energía cinética…', o: ['Se cuadruplica', 'Se duplica', 'No cambia', 'Se reduce a la mitad'], c: 0, x: 'Va con el cuadrado de la velocidad: 2² = 4.' },
        { p: 'En lo más alto de su salto, una pelota tiene sobre todo energía…', o: ['Potencial', 'Cinética', 'Química', 'Nuclear'], c: 0 },
        { p: '¿En qué unidad se mide la energía?', o: ['Julio (J)', 'Newton (N)', 'Vatio (W)', 'Pascal (Pa)'], c: 0, x: 'El vatio es energía por segundo: potencia.' },
        { p: 'Un panel solar transforma energía…', o: ['Luminosa en eléctrica', 'Eléctrica en luminosa', 'Química en térmica', 'Cinética en potencial'], c: 0 },
      ],
    },
    'lab-celula': {
      titulo: 'La célula',
      teoria: [
        'La célula es la unidad más pequeña de la vida. Las procariotas (bacterias) no tienen núcleo; las eucariotas (animales, plantas, hongos) guardan su ADN dentro de un núcleo.',
        'Partes clave: la membrana controla qué entra y sale; las mitocondrias producen energía con la respiración celular; los ribosomas fabrican proteínas. Las células vegetales tienen además pared celular y cloroplastos, donde ocurre la fotosíntesis.',
      ],
      formula: '6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂',
      ejemplo: {
        enunciado: '¿Qué orgánulo distingue a una célula de hoja de una de músculo?',
        pasos: [{ texto: 'La hoja hace fotosíntesis y el músculo no.' }, { texto: 'Son los cloroplastos (y también la pared celular).' }],
      },
      preguntas: [
        { p: '¿Qué orgánulo produce la mayor parte de la energía de la célula?', o: ['La mitocondria', 'El ribosoma', 'El núcleo', 'La vacuola'], c: 0 },
        { p: '¿Qué células NO tienen núcleo?', o: ['Las procariotas (bacterias)', 'Las de las plantas', 'Las de los hongos', 'Las neuronas'], c: 0 },
        { p: '¿Dónde ocurre la fotosíntesis?', o: ['En los cloroplastos', 'En las mitocondrias', 'En el núcleo', 'En la membrana'], c: 0 },
        { p: '¿Qué fabrican los ribosomas?', o: ['Proteínas', 'Azúcares', 'ADN', 'Grasas'], c: 0 },
        { p: '¿Qué gas liberan las plantas en la fotosíntesis?', o: ['Oxígeno', 'Dióxido de carbono', 'Nitrógeno', 'Metano'], c: 0 },
        { p: '¿Qué estructura controla lo que entra y sale de la célula?', o: ['La membrana', 'El núcleo', 'El ribosoma', 'La mitocondria'], c: 0 },
        { p: '¿Qué tienen las células vegetales que no tienen las animales?', o: ['Pared celular y cloroplastos', 'Núcleo', 'Membrana', 'Mitocondrias'], c: 0 },
        { p: '¿Dónde guarda su ADN una célula eucariota?', o: ['En el núcleo', 'En la pared celular', 'En los ribosomas', 'Fuera de la célula'], c: 0 },
      ],
    },
    'lab-adn': {
      titulo: 'ADN, genes y herencia',
      teoria: [
        'El ADN es una doble hélice cuyas «letras» son cuatro bases: adenina (A), timina (T), citosina (C) y guanina (G). Siempre se emparejan A con T y C con G.',
        'Un gen es un tramo de ADN con la receta de una proteína. Cada persona hereda dos copias (alelos) de cada gen, una de cada progenitor; un alelo dominante se nota aunque solo haya una copia, uno recesivo solo si hay dos.',
        'Las mutaciones cambian el ADN; la selección natural favorece las que ayudan a sobrevivir y reproducirse, y así evolucionan las especies.',
      ],
      formula: 'A–T · C–G',
      ejemplo: {
        enunciado: '¿Qué hebra complementa a ATGC?',
        pasos: [{ texto: 'A con T, T con A, G con C, C con G.' }, { texto: 'La complementaria es TACG.' }],
      },
      preguntas: [
        { p: '¿Con qué base se empareja la adenina (A)?', o: ['Timina (T)', 'Guanina (G)', 'Citosina (C)', 'Adenina (A)'], c: 0 },
        { p: '¿Qué es un gen?', o: ['Un tramo de ADN con la receta de una proteína', 'Un tipo de célula', 'Un orgánulo', 'Una enfermedad heredada'], c: 0 },
        { p: 'Si los dos padres son Aa, ¿qué probabilidad hay de un hijo aa?', o: ['25 %', '50 %', '75 %', '0 %'], c: 0, x: 'De las cuatro combinaciones (AA, Aa, aA, aa) solo una es aa.' },
        { p: '¿Quién propuso la evolución por selección natural?', o: ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Marie Curie'], c: 0, x: 'Mendel descubrió las leyes de la herencia.' },
        { p: '¿Qué forma tiene la molécula de ADN?', o: ['Doble hélice', 'Esfera', 'Cadena simple recta', 'Anillo'], c: 0 },
        { p: '¿Cuántas bases distintas forman el «alfabeto» del ADN?', o: ['4', '2', '20', '46'], c: 0 },
        { p: '¿Qué es una mutación?', o: ['Un cambio en el ADN', 'Un tipo de célula', 'Una proteína', 'Un órgano'], c: 0 },
        { p: 'Un alelo dominante…', o: ['Se nota con una sola copia', 'Necesita dos copias para notarse', 'Nunca se nota', 'Solo aparece en los abuelos'], c: 0 },
      ],
    },
    'lab-reacciones': {
      titulo: 'Reacciones y ecuaciones químicas',
      teoria: [
        'En una reacción química unas sustancias (reactivos) se transforman en otras (productos) con propiedades distintas: se rompen enlaces y se forman otros. Las señales son un cambio de color, burbujas de gas, calor, luz o un sólido que aparece (precipitado).',
        'La ley de conservación de la masa (Lavoisier) dice que los átomos no se crean ni se destruyen, solo se reacomodan. Por eso una ecuación química se balancea: el mismo número de átomos de cada elemento a cada lado, como en $2H₂ + O₂ → 2H₂O$.',
        'Tipos comunes: síntesis ($A + B → AB$), descomposición ($AB → A + B$), combustión (con oxígeno, libera energía) y sustitución. Las reacciones exotérmicas liberan calor; las endotérmicas lo absorben.',
      ],
      formula: 'masa de reactivos = masa de productos',
      ejemplo: {
        enunciado: 'Balancea la combustión del metano: $CH₄ + O₂ → CO₂ + H₂O$.',
        pasos: [{ texto: 'Carbono: 1 a cada lado, ya está.' }, { texto: 'Hidrógeno: 4 a la izquierda; pon un 2 delante del agua: $2H₂O$.' }, { texto: 'Oxígeno: ahora hay 4 a la derecha; pon un 2 delante del $O₂$: $CH₄ + 2O₂ → CO₂ + 2H₂O$.' }],
      },
      preguntas: [
        { p: '¿Qué dice la ley de conservación de la masa?', o: ['La masa de los reactivos es igual a la de los productos', 'La masa aumenta al calentar', 'Los átomos se destruyen al reaccionar', 'Los gases no tienen masa'], c: 0 },
        { p: '¿Cuál de estos es un cambio químico?', o: ['Quemar papel', 'Derretir hielo', 'Romper un vaso', 'Disolver azúcar en agua'], c: 0, x: 'Al quemarse se forman sustancias nuevas: dióxido de carbono, agua y ceniza.' },
        { p: 'En $2H₂ + O₂ → 2H₂O$, ¿cuántos átomos de hidrógeno hay a cada lado?', o: ['4', '2', '6', '8'], c: 0 },
        { p: 'Una reacción que libera calor es…', o: ['Exotérmica', 'Endotérmica', 'Neutra', 'Reversible'], c: 0 },
        { p: '$AB → A + B$ es una reacción de…', o: ['Descomposición', 'Síntesis', 'Combustión', 'Neutralización'], c: 0 },
        { p: '¿Qué necesita toda combustión?', o: ['Oxígeno', 'Agua', 'Luz', 'Hierro'], c: 0 },
        { p: '¿Qué señal indica que hubo una reacción química?', o: ['Se desprende un gas que no estaba', 'El agua se congela', 'Un objeto cambia de lugar', 'El azúcar se disuelve'], c: 0 },
        { p: '¿Quién formuló la ley de conservación de la masa?', o: ['Lavoisier', 'Newton', 'Darwin', 'Mendeléyev'], c: 0 },
      ],
    },
    'lab-mol': {
      titulo: 'El mol y la masa molar',
      teoria: [
        'Los átomos son tan pequeños que se cuentan por paquetes: un mol son $6.022 × 10²³$ partículas (el número de Avogadro), igual que una docena son 12.',
        'La masa molar (M) es lo que pesa un mol, en g/mol, y se obtiene sumando las masas atómicas de la tabla: H = 1, C = 12, O = 16; así, $H₂O = 2 · 1 + 16 = 18$ g/mol.',
        'Para pasar de gramos a moles se divide entre la masa molar: $n = m / M$. Así se calcula cuánto reactivo hace falta en una «receta» química.',
      ],
      formula: 'n = m / M',
      ejemplo: {
        enunciado: '¿Cuántos moles hay en 88 g de $CO₂$?',
        pasos: [{ texto: 'Masa molar: $12 + 2 · 16 = 44$ g/mol.' }, { texto: '$n = 88 / 44 = 2$ mol.' }],
      },
      preguntas: [
        { p: '¿Cuántas partículas hay en un mol?', o: ['6.022 × 10²³', '1000', '12', '3.14 × 10⁸'], c: 0 },
        { p: '¿Cuál es la masa molar del agua ($H₂O$)?', o: ['18 g/mol', '10 g/mol', '16 g/mol', '34 g/mol'], c: 0, x: '2 · 1 (hidrógeno) + 16 (oxígeno) = 18.' },
        { p: '¿Cuál es la masa molar del $CO₂$?', o: ['44 g/mol', '28 g/mol', '32 g/mol', '60 g/mol'], c: 0 },
        { p: '¿Con qué fórmula se pasa de gramos a moles?', o: ['n = m / M', 'n = m · M', 'n = M / m', 'n = m + M'], c: 0 },
        { p: '¿Cuál es la masa atómica aproximada del carbono?', o: ['12', '6', '16', '1'], c: 0 },
        { p: 'Un mol de cualquier sustancia contiene…', o: ['El mismo número de partículas', 'La misma masa', 'Siempre el mismo volumen', 'Un gramo'], c: 0 },
        { p: '¿Cuánto pesa un mol de oxígeno gaseoso ($O₂$)?', o: ['32 g', '16 g', '8 g', '64 g'], c: 0 },
        { p: '¿Cómo se llama el número 6.022 × 10²³?', o: ['Número de Avogadro', 'Constante de Planck', 'Número áureo', 'Número atómico'], c: 0 },
      ],
    },
    'lab-ph': {
      titulo: 'Ácidos, bases y pH',
      teoria: [
        'Los ácidos (limón, vinagre, jugo gástrico) liberan iones $H⁺$ en el agua y saben agrios; las bases (jabón, bicarbonato, cloro) los captan, se sienten resbalosas y saben amargas.',
        'El pH mide la acidez de 0 a 14: menos de 7 es ácido, 7 es neutro (agua pura) y más de 7 es básico. La escala es logarítmica: cada unidad menos es 10 veces más ácido.',
        'Un ácido y una base se neutralizan y dan sal y agua: $HCl + NaOH → NaCl + H₂O$. Los indicadores, como el papel tornasol o el agua de col morada, cambian de color según el pH.',
      ],
      formula: 'veces más ácida = 10^(diferencia de pH)',
      ejemplo: {
        enunciado: '¿Cuántas veces más ácida es una solución de pH 3 que una de pH 6?',
        pasos: [{ texto: 'Diferencia: $6 − 3 = 3$ unidades.' }, { texto: '$10³ = 1000$ veces más ácida.' }],
      },
      preguntas: [
        { p: '¿Qué pH tiene una sustancia neutra?', o: ['7', '0', '14', '1'], c: 0 },
        { p: 'Una sustancia con pH 2 es…', o: ['Muy ácida', 'Neutra', 'Muy básica', 'Ligeramente básica'], c: 0 },
        { p: '¿Cuál de estas es una base?', o: ['Bicarbonato de sodio', 'Jugo de limón', 'Vinagre', 'Refresco de cola'], c: 0 },
        { p: 'Un pH 4 es ¿cuántas veces más ácido que un pH 5?', o: ['10', '1', '2', '100'], c: 0, x: 'Cada unidad de pH es un factor de 10.' },
        { p: 'Ácido más base produce…', o: ['Sal y agua', 'Solo gas', 'Un metal', 'Azúcar'], c: 0 },
        { p: '¿Qué iones liberan los ácidos en el agua?', o: ['H⁺', 'OH⁻', 'Na⁺', 'Cl⁻'], c: 0 },
        { p: '¿Para qué sirve el papel tornasol?', o: ['Para saber si algo es ácido o básico', 'Para medir la temperatura', 'Para filtrar agua', 'Para pesar sustancias'], c: 0 },
        { p: '¿Qué pH aproximado tiene el jugo gástrico del estómago?', o: ['1 a 2', '7', '10', '14'], c: 0 },
      ],
    },
    'lab-calor': {
      titulo: 'Temperatura y calor',
      teoria: [
        'La temperatura mide cuánto se agitan las partículas de un cuerpo; el calor es la energía que pasa de un cuerpo caliente a uno frío hasta que los dos quedan igual (equilibrio térmico). Se mide en julios (J) o en calorías.',
        'El calor viaja de tres maneras: conducción (por contacto, como una cuchara en la sopa), convección (corrientes en líquidos y gases, como el agua que hierve) y radiación (sin tocar, como el calor del Sol).',
        'Para calentar algo hace falta $Q = m · c · ΔT$, donde c es el calor específico. El del agua es muy alto (4.18 J/g·°C): tarda en calentarse y en enfriarse, y por eso suaviza el clima de las costas.',
      ],
      formula: 'Q = m · c · ΔT',
      ejemplo: {
        enunciado: '¿Cuánta energía hace falta para calentar 200 g de agua de 20 °C a 70 °C?',
        pasos: [{ texto: '$ΔT = 70 − 20 = 50$ °C.' }, { texto: '$Q = 200 · 4.18 · 50 = 41800$ J.' }],
      },
      preguntas: [
        { p: '¿Qué mide la temperatura?', o: ['Cuánto se agitan las partículas', 'La energía total de un cuerpo', 'El peso de un cuerpo', 'El volumen de un gas'], c: 0 },
        { p: '¿Hacia dónde fluye el calor?', o: ['Del cuerpo caliente al frío', 'Del frío al caliente', 'Siempre hacia arriba', 'No fluye'], c: 0 },
        { p: '¿Cómo llega a la Tierra el calor del Sol?', o: ['Por radiación', 'Por conducción', 'Por convección', 'Por el aire'], c: 0, x: 'Entre el Sol y la Tierra hay vacío: solo la radiación puede cruzarlo.' },
        { p: 'Una cuchara de metal se calienta en la sopa por…', o: ['Conducción', 'Radiación', 'Convección', 'Evaporación'], c: 0 },
        { p: 'Las corrientes del agua que hierve son un ejemplo de…', o: ['Convección', 'Conducción', 'Radiación', 'Fusión'], c: 0 },
        { p: '¿En qué unidad se mide la energía en el sistema internacional?', o: ['Julio', 'Grado Celsius', 'Vatio', 'Newton'], c: 0 },
        { p: '¿Por qué el agua tarda en calentarse?', o: ['Porque tiene un calor específico muy alto', 'Porque es transparente', 'Porque pesa poco', 'Porque no conduce el calor'], c: 0 },
        { p: 'Dos cuerpos en contacto acaban a la misma temperatura. ¿Cómo se llama?', o: ['Equilibrio térmico', 'Punto de ebullición', 'Calor latente', 'Radiación'], c: 0 },
      ],
    },
    'lab-ondas': {
      titulo: 'Ondas y sonido',
      teoria: [
        'Una onda lleva energía de un lugar a otro sin llevar materia. Su longitud de onda (λ) es la distancia entre dos crestas; su frecuencia (f), cuántas pasan por segundo, en hercios (Hz); y su velocidad cumple $v = f · λ$.',
        'El sonido es una onda mecánica: necesita un medio (aire, agua, un sólido) y en el vacío no se propaga. En el aire viaja a unos 340 m/s, y más rápido en el agua y en los sólidos.',
        'La frecuencia da el tono: grave si es baja, agudo si es alta. El oído humano oye de unos 20 a 20 000 Hz; por debajo está el infrasonido y por encima el ultrasonido, que usan los murciélagos y las ecografías.',
      ],
      formula: 'v = f · λ',
      ejemplo: {
        enunciado: '¿Qué longitud de onda tiene un sonido de 680 Hz en el aire?',
        pasos: [{ texto: '$λ = v / f = 340 / 680$.' }, { texto: '$λ = 0.5$ m.' }],
      },
      preguntas: [
        { p: '¿Qué transporta una onda?', o: ['Energía, sin llevar materia', 'Materia de un lugar a otro', 'Solo luz', 'Solo sonido'], c: 0 },
        { p: '¿En qué unidad se mide la frecuencia?', o: ['Hercios (Hz)', 'Metros', 'Decibelios', 'Julios'], c: 0 },
        { p: '¿Por qué no se oye el sonido en el espacio?', o: ['Porque en el vacío no hay medio que vibre', 'Porque hace mucho frío', 'Porque la luz lo tapa', 'Porque viaja demasiado rápido'], c: 0 },
        { p: '¿A qué velocidad aproximada viaja el sonido en el aire?', o: ['340 m/s', '3 m/s', '300 000 km/s', '34 000 m/s'], c: 0 },
        { p: 'Un sonido agudo tiene…', o: ['Frecuencia alta', 'Frecuencia baja', 'Amplitud cero', 'Longitud de onda infinita'], c: 0 },
        { p: '¿Qué usan los murciélagos para orientarse?', o: ['Ultrasonido', 'Infrasonido', 'Luz infrarroja', 'Ondas de radio'], c: 0 },
        { p: '¿Cuál es el rango aproximado del oído humano?', o: ['De 20 a 20 000 Hz', 'De 1 a 10 Hz', 'De 20 000 a 100 000 Hz', 'Solo 440 Hz'], c: 0 },
        { p: 'Si la frecuencia sube y la velocidad no cambia, la longitud de onda…', o: ['Disminuye', 'Aumenta', 'No cambia', 'Se vuelve cero'], c: 0, x: 'En $v = f · λ$, si v es fija, f y λ van al revés.' },
      ],
    },
    'lab-luz': {
      titulo: 'La luz',
      teoria: [
        'La luz es una onda electromagnética: no necesita medio y en el vacío viaja a unos 300 000 km/s, lo más rápido que existe. La luz del Sol tarda unos 8 minutos en llegar a la Tierra.',
        'Al chocar con una superficie se refleja (en un espejo, el ángulo de salida es igual al de llegada); al pasar de un medio a otro se refracta y cambia de dirección, por eso un lápiz parece quebrado dentro del agua. Las lentes funcionan por refracción.',
        'La luz blanca mezcla todos los colores: un prisma o las gotas de lluvia la separan en el arcoíris. Vemos rojo un objeto porque refleja el rojo y absorbe los demás colores. Más allá de lo visible están el infrarrojo y el ultravioleta.',
      ],
      ejemplo: {
        enunciado: '¿Por qué una camiseta negra se calienta más al sol que una blanca?',
        pasos: [{ texto: 'La negra absorbe casi todos los colores de la luz, y esa energía se vuelve calor.' }, { texto: 'La blanca refleja casi toda la luz, así que absorbe menos energía.' }],
      },
      preguntas: [
        { p: '¿A qué velocidad aproximada viaja la luz en el vacío?', o: ['300 000 km/s', '340 m/s', '300 km/s', '3000 km/h'], c: 0 },
        { p: '¿Cuánto tarda la luz del Sol en llegar a la Tierra?', o: ['Unos 8 minutos', 'Un instante', 'Un día', 'Un año'], c: 0 },
        { p: '¿Por qué un lápiz parece quebrado dentro de un vaso de agua?', o: ['Por la refracción', 'Por la reflexión', 'Por el eco', 'Porque el agua lo dobla'], c: 0 },
        { p: 'En un espejo plano, el ángulo de reflexión es…', o: ['Igual al de incidencia', 'El doble del de incidencia', 'Siempre 90°', 'Cero'], c: 0 },
        { p: '¿Qué separa la luz blanca en colores?', o: ['Un prisma', 'Un espejo plano', 'Una hoja de papel', 'Un imán'], c: 0 },
        { p: 'Un objeto se ve rojo porque…', o: ['Refleja el rojo y absorbe los demás colores', 'Absorbe el rojo', 'Siempre emite luz roja', 'Está caliente'], c: 0 },
        { p: '¿Qué radiación invisible causa las quemaduras de sol?', o: ['La ultravioleta', 'La infrarroja', 'La luz verde', 'El sonido'], c: 0 },
        { p: '¿La luz necesita un medio para propagarse?', o: ['No, viaja también en el vacío', 'Sí, necesita aire', 'Sí, necesita agua', 'Solo viaja en sólidos'], c: 0 },
      ],
    },
  },
  guias: {
    materia: {
      intro: 'Todo lo que tocas es materia. Aquí ves de qué está hecha (átomos), cómo se ordenan los elementos y cómo cambia de estado: es la base de toda la química.',
      errores: [
        'Confundir masa con volumen: la densidad los relaciona, $ρ = m / V$.',
        'Creer que los neutrones deciden el elemento: lo decide el número de protones (Z).',
        'Pensar que los gases nobles reaccionan fácil: tienen su capa externa completa.',
      ],
      consejo: 'Ten una tabla periódica a la vista mientras estudias y ubica cada elemento que aparezca.',
    },
    movimiento: {
      intro: 'Velocidad, fuerza y energía explican desde un auto que frena hasta una pelota que cae. Son pocas fórmulas, pero hay que saber cuál usar.',
      errores: [
        'Mezclar unidades (km/h con m/s, gramos con kilogramos): pásalo todo al sistema internacional antes de calcular.',
        'Olvidar que en $Ec = ½ · m · v²$ la velocidad va al cuadrado: el doble de rápido es cuatro veces más energía.',
        'Confundir masa (kg) con peso (N): el peso es $m · g$.',
      ],
      consejo: 'Antes de calcular, escribe los datos con sus unidades y lo que buscas; luego elige la fórmula que los une.',
    },
    vida: {
      intro: 'De la célula al ADN: cómo funciona un ser vivo por dentro y cómo se heredan los rasgos de padres a hijos.',
      errores: [
        'Creer que las plantas no respiran: también tienen mitocondrias.',
        'Pensar que un rasgo dominante es el más común en la población.',
        'Confundir gen, alelo y cromosoma: un cromosoma tiene muchos genes, y cada gen puede tener varios alelos.',
      ],
      consejo: 'Dibuja un cuadro de Punnett en papel para cada cruce: verlo evita casi todos los errores.',
    },
    quimica: {
      intro: 'En una reacción los átomos se reacomodan para formar sustancias nuevas. Aquí aprendes a balancear ecuaciones, a contar átomos por moles y a medir la acidez con el pH.',
      errores: [
        'Balancear cambiando los subíndices ($H₂O$ por $H₂O₂$): solo se cambian los números de delante.',
        'Olvidar que el pH es logarítmico: de pH 3 a pH 5 no es el doble, es 100 veces.',
        'Usar la masa atómica de un elemento en vez de la masa molar del compuesto entero.',
      ],
      consejo: 'Al balancear, empieza por el elemento que aparece en menos sustancias y deja el oxígeno y el hidrógeno para el final.',
    },
    ondas: {
      intro: 'Calor, sonido y luz son energía que viaja. Aquí ves cómo pasa el calor de un cuerpo a otro, cómo se propagan las ondas y por qué vemos los colores.',
      errores: [
        'Confundir calor con temperatura: el calor es energía que pasa; la temperatura, qué tan agitadas están las partículas.',
        'Creer que el sonido viaja en el vacío: necesita un medio; la luz no.',
        'Olvidar que en $v = f · λ$, si la velocidad no cambia, más frecuencia es menos longitud de onda.',
      ],
      consejo: 'Busca cada idea en tu casa: la cuchara en la sopa, el eco en un pasillo, el arcoíris en un vaso de agua al sol.',
    },
  },
}
