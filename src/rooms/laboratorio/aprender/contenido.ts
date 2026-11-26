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
      ],
    },
  },
}
