import type { ExpId, MolId, OpcionId, OrgId } from './experimentos'

/**
 * Los textos largos del Laboratorio (fichas de los experimentos, elementos,
 * moléculas y organelos) en español. Cada idioma tiene su `textos.<xx>.ts` con
 * la misma forma; se baja solo cuando hace falta (`textosI18n.ts`).
 */
export interface TextoExp {
  nombre: string
  /** Una o dos frases: qué se ve y qué se aprende. */
  resumen: string
  /** Qué pasa, en tres pasos. */
  puntos: string[]
  /** Dos retos con los controles. */
  prueba: string[]
  /** Dónde lo ves en la vida diaria. */
  vida: string
}

export interface TextosLab {
  exps: Record<ExpId, TextoExp>
  opciones: Record<OpcionId, string>
  /** Los 20 primeros elementos, del hidrógeno al calcio. */
  elementos: string[]
  moleculas: Record<MolId, string>
  /** [nombre, qué hace]. */
  organelos: Record<OrgId, [string, string]>
}

export const TEXTOS_ES: TextosLab = {
  exps: {
    pendulo: {
      nombre: 'Péndulo',
      resumen: 'Una masa colgada de un hilo que va y viene. Su ritmo depende del largo del hilo y de la gravedad, casi nada del peso ni de cuánto lo sueltes.',
      puntos: [
        'Al soltarlo, la gravedad lo jala hacia abajo y cambia altura por velocidad: abajo va más rápido.',
        'El periodo (ida y vuelta) es 2π·√(largo ÷ gravedad): un hilo cuatro veces más largo tarda el doble.',
        'Con ángulos chicos el periodo casi no cambia: por eso los péndulos sirvieron para medir el tiempo.',
      ],
      prueba: ['Llévalo a la Luna: ¿cuánto más lento oscila?', 'Busca el largo que da un periodo de 2 segundos en la Tierra.'],
      vida: 'Relojes de péndulo, columpios, el metrónomo, una grúa con su carga.',
    },
    tiro: {
      nombre: 'Tiro parabólico',
      resumen: 'Una pelota lanzada con un ángulo dibuja una parábola: avanza a velocidad constante mientras la gravedad la frena hacia arriba y la acelera hacia abajo.',
      puntos: [
        'La velocidad se parte en dos: la horizontal no cambia y la vertical la va ganando la gravedad.',
        'Sube hasta que su velocidad vertical llega a cero y luego cae igual de rápido que subió.',
        'Sin aire, el mayor alcance sale a 45°; ángulos que suman 90° (30° y 60°) llegan al mismo sitio.',
      ],
      prueba: ['Compara 30° con 60°: mismo alcance, distinta altura.', 'Lánzala en Júpiter y en la Luna con la misma fuerza.'],
      vida: 'Un tiro libre, el chorro de una manguera, un salto de longitud, los fuegos artificiales.',
    },
    resorte: {
      nombre: 'Resorte y masa',
      resumen: 'Un peso colgado de un resorte sube y baja. La ley de Hooke dice que el resorte empuja más cuanto más lo estiras.',
      puntos: [
        'Fuerza = k × estiramiento: k mide qué tan duro es el resorte.',
        'Con el peso se queda estirado mg ÷ k; si lo jalas más y lo sueltas, oscila alrededor de ese punto.',
        'El periodo es 2π·√(masa ÷ k): no depende de cuánto lo jales ni de la gravedad.',
      ],
      prueba: ['Cuadruplica la masa: ¿el periodo se duplica?', 'Busca un resorte que tarde exactamente 1 segundo.'],
      vida: 'La suspensión de un auto, un colchón, una báscula de resorte, el trampolín.',
    },
    atomo: {
      nombre: 'El átomo',
      resumen: 'Un núcleo de protones y neutrones con electrones alrededor, ordenados en capas. Del hidrógeno al calcio, el número de protones dice qué elemento es.',
      puntos: [
        'El número atómico (Z) es el número de protones; en un átomo neutro hay igual número de electrones.',
        'Los electrones llenan capas: 2 en la primera y 8 en las siguientes (en estos primeros elementos).',
        'Los de la última capa deciden cómo reacciona: con la capa llena (gases nobles) casi no reacciona.',
      ],
      prueba: ['Ve del neón al sodio: ¿qué pasa con la última capa?', 'Encuentra los elementos con un solo electrón en la última capa.'],
      vida: 'El carbono de la vida, el oxígeno que respiras, el sodio y el cloro de la sal, el calcio de tus huesos.',
    },
    moleculas: {
      nombre: 'Moléculas en 3D',
      resumen: 'Átomos unidos por enlaces forman moléculas con una forma precisa. Esa forma explica muchas de sus propiedades.',
      puntos: [
        'Cada enlace es un par de electrones compartido; un enlace doble comparte dos pares.',
        'Los pares de electrones se repelen y se alejan lo más posible: de ahí salen los ángulos.',
        'El agua es angular porque el oxígeno tiene dos pares libres que empujan a los hidrógenos.',
      ],
      prueba: ['Compara el agua con el CO₂: los dos tienen tres átomos, ¿por qué uno es recto?', 'Gira el metano y busca su forma de pirámide de cuatro caras.'],
      vida: 'Agua, el gas de los refrescos (CO₂), el gas natural (metano), los limpiadores con amoníaco, el etileno que madura la fruta.',
    },
    gases: {
      nombre: 'Gases en una caja',
      resumen: 'Un gas son partículas chocando sin parar. La presión es la fuerza de esos choques contra las paredes.',
      puntos: [
        'Más calor = partículas más rápidas = choques más fuertes y más presión.',
        'Menos espacio = más choques por segundo contra cada pared: la presión sube.',
        'La ley de los gases ideales lo resume: P·V = n·R·T.',
      ],
      prueba: ['Duplica la temperatura: ¿la presión también se duplica?', 'Reduce el volumen a la mitad y mira qué pasa con la presión.'],
      vida: 'Una llanta inflada, una olla exprés, un globo al sol, un aerosol que se enfría al usarlo.',
    },
    celula: {
      nombre: 'La célula',
      resumen: 'La unidad de la vida, por dentro. Toca cada parte para ver qué hace; cambia entre célula animal y vegetal para comparar.',
      puntos: [
        'El núcleo guarda el ADN: las instrucciones para fabricar todo lo que la célula necesita.',
        'Ribosomas, retículo y aparato de Golgi forman una fábrica: hacen proteínas, las doblan, empacan y envían.',
        'Las mitocondrias sacan energía del alimento; las plantas además tienen cloroplastos para atrapar la luz del sol.',
      ],
      prueba: ['Busca las tres cosas que solo tiene la célula vegetal.', 'Sigue el camino de una proteína: del núcleo a la membrana.'],
      vida: 'Tu cuerpo tiene unos 30 billones de células; una hoja de espinaca, millones de cloroplastos.',
    },
    adn: {
      nombre: 'ADN',
      resumen: 'La doble hélice que guarda la información genética: dos hebras enrolladas unidas por pares de bases.',
      puntos: [
        'Hay cuatro bases: A, T, G y C. La A siempre se une con la T y la G con la C.',
        'A–T se une con 2 puentes de hidrógeno y G–C con 3: más G y C hacen el ADN más resistente al calor.',
        'Cada hebra es el molde de la otra: así se copia el ADN cuando una célula se divide.',
      ],
      prueba: ['Sube la G y la C al 100 % y cuenta los puentes de hidrógeno.', 'Lee la hebra y escribe tú la complementaria antes de mirarla.'],
      vida: 'Pruebas de paternidad, vacunas de ARN, la medicina forense, el pan y la cerveza (levaduras).',
    },
    poblacion: {
      nombre: 'Depredador y presa',
      resumen: 'Conejos y zorros en un prado. Sus poblaciones suben y bajan en ciclos: cuando hay muchos conejos, los zorros prosperan, y luego escasea su comida.',
      puntos: [
        'Los conejos se reproducen solos; los zorros solo crecen si cazan conejos.',
        'Muchos conejos → más zorros → menos conejos → los zorros pasan hambre y bajan → los conejos se recuperan.',
        'El ciclo de los zorros va un poco atrasado respecto al de los conejos (modelo de Lotka-Volterra).',
      ],
      prueba: ['Empieza justo en el equilibrio: ¿hay ciclos?', 'Sube la natalidad: ¿quién se beneficia más, conejos o zorros?'],
      vida: 'Linces y liebres en Canadá, plagas y sus depredadores en el campo, los peces de un lago.',
    },
    superficies: {
      nombre: 'Funciones en 3D',
      resumen: 'Una función de dos variables, z = f(x, y), es un paisaje: a cada punto del suelo le toca una altura.',
      puntos: [
        'El paraboloide es un tazón con un mínimo; la silla de montar sube en un sentido y baja en el otro.',
        'Cambiar «a» estira el paisaje hacia arriba; cambiar «b» lo aprieta o lo afloja de lado.',
        'Los colores marcan la altura: así se leen los mapas de relieve y de temperatura.',
      ],
      prueba: ['Encuentra la función que tiene un punto que es mínimo en un sentido y máximo en el otro.', 'Sube «b» en la onda y cuenta los picos.'],
      vida: 'Mapas topográficos, las antenas parabólicas, el techo de algunos estadios (paraboloide hiperbólico), la curva de Gauss.',
    },
    solidos: {
      nombre: 'Sólidos y volumen',
      resumen: 'Cubo, cilindro, cono, esfera y pirámide: cuánto les cabe (volumen) y cuánta piel tienen (área).',
      puntos: [
        'El volumen de un prisma o cilindro es su base por su altura.',
        'Un cono o una pirámide caben exactamente tres veces en el cilindro o prisma de su misma base y altura.',
        'Al duplicar las medidas, el área crece ×4 y el volumen ×8.',
      ],
      prueba: ['Con el mismo radio y altura, compara el cilindro con el cono.', 'Duplica el lado del cubo y mira cuánto crece el volumen.'],
      vida: 'Una lata de refresco, un cono de helado, una pelota, las pirámides, cuántos litros caben en un tinaco.',
    },
    trigonometria: {
      nombre: 'Círculo trigonométrico',
      resumen: 'Un punto que gira en un círculo de radio 1: su altura es el seno y su ancho es el coseno. Al girar, dibuja una onda.',
      puntos: [
        'El ángulo se mide desde la derecha, contra las manecillas del reloj; 360° = 2π radianes.',
        'Seno = altura del punto, coseno = distancia hacia el lado; siempre sen² + cos² = 1.',
        'Si desenrollas la altura mientras gira, sale la onda senoidal: la forma del sonido y la luz.',
      ],
      prueba: ['Busca los ángulos donde el seno vale 0,5.', '¿En qué cuadrantes el coseno es negativo?'],
      vida: 'Las ondas de sonido, la corriente alterna, las mareas, la posición de una rueda de la fortuna.',
    },
    sistemaSolar: {
      nombre: 'Sistema solar',
      resumen: 'Los ocho planetas girando alrededor del Sol con sus tiempos reales. Elige uno para ver qué tan lejos está, cuánto dura su año y cuánto pesarías ahí.',
      puntos: [
        'La gravedad del Sol los mantiene en órbita: sin ella saldrían disparados en línea recta.',
        'Cuanto más lejos, más lento: Mercurio da la vuelta en 88 días y Neptuno tarda 165 años.',
        'Tercera ley de Kepler: el año al cuadrado entre la distancia al cubo da lo mismo para todos (en años y UA, casi 1).',
      ],
      prueba: ['Sube los días por segundo y cuenta cuántas vueltas da Mercurio mientras la Tierra da una.', 'Compara la gravedad de Júpiter con la de la Tierra: ¿cuánto pesarías ahí?'],
      vida: 'El calendario (un año = una vuelta al Sol), los planetas que ves al anochecer, las misiones de la NASA a Marte.',
    },
    estaciones: {
      nombre: 'Las estaciones',
      resumen: 'La Tierra da la vuelta al Sol con el eje inclinado. Esa inclinación, y no la distancia al Sol, es lo que causa el verano y el invierno.',
      puntos: [
        'El eje siempre apunta al mismo lugar del cielo: a mitad de año el norte mira hacia el Sol y a fin de año, el sur.',
        'Con el Sol más alto, sus rayos llegan más directos y el día dura más: es verano.',
        'Por eso cuando en el norte es verano, en el sur es invierno, y en el ecuador casi no cambia.',
      ],
      prueba: ['Pon la inclinación en 0°: ¿siguen existiendo las estaciones?', 'Busca tu latitud y compara las horas de luz del 21 de junio (día 172) y del 21 de diciembre (día 355).'],
      vida: 'Los días largos de verano, el sol de medianoche en Noruega, las vacaciones de diciembre con calor en Argentina.',
    },
    fasesLuna: {
      nombre: 'Fases de la Luna',
      resumen: 'La Luna siempre tiene una mitad iluminada por el Sol; según dónde esté en su órbita, desde la Tierra vemos más o menos de esa mitad.',
      puntos: [
        'La Luna no tiene luz propia: refleja la del Sol.',
        'En luna nueva está entre la Tierra y el Sol (vemos su lado oscuro); en luna llena, del otro lado.',
        'Un ciclo completo dura unos 29,5 días: de ahí viene la idea de «mes».',
      ],
      prueba: ['Busca el día en que se ve la mitad derecha iluminada (cuarto creciente).', 'Encuentra cuántos días hay entre una luna llena y la siguiente.'],
      vida: 'Las mareas, los calendarios lunares (Ramadán, Año Nuevo chino), la Semana Santa, los eclipses.',
    },
    placas: {
      nombre: 'Placas tectónicas',
      resumen: 'La corteza de la Tierra está partida en placas que flotan sobre el manto y se mueven unos centímetros al año. Donde se tocan nacen montañas, volcanes y sismos.',
      puntos: [
        'Divergentes: las placas se separan y el magma sube a formar suelo nuevo.',
        'Convergentes: chocan; la más densa se hunde debajo de la otra y se levantan montañas y volcanes.',
        'Transformantes: se deslizan de lado; la tensión se acumula y se libera de golpe en un sismo.',
      ],
      prueba: ['¿Cuántos millones de años tarda en abrirse un océano de 3,000 km a 5 cm por año?', 'Compara la velocidad de las placas con la de tus uñas.'],
      vida: 'Los sismos de México y Japón, el Himalaya, los volcanes del Cinturón de Fuego, Islandia partida en dos.',
    },
  },
  opciones: {
    tierra: 'Tierra',
    luna: 'Luna',
    marte: 'Marte',
    jupiter: 'Júpiter',
    animal: 'Animal',
    vegetal: 'Vegetal',
    paraboloide: 'Paraboloide',
    silla: 'Silla de montar',
    onda: 'Onda',
    campana: 'Campana',
    cubo: 'Cubo',
    cilindro: 'Cilindro',
    cono: 'Cono',
    esfera: 'Esfera',
    piramide: 'Pirámide',
    lineal: 'Lineal',
    angular: 'Angular',
    tetraedrica: 'Tetraédrica',
    piramidal: 'Pirámide triangular',
    plana: 'Plana',
    mercurio: 'Mercurio',
    venus: 'Venus',
    saturno: 'Saturno',
    urano: 'Urano',
    neptuno: 'Neptuno',
    primavera: 'Primavera',
    verano: 'Verano',
    otono: 'Otoño',
    invierno: 'Invierno',
    nueva: 'Luna nueva',
    creciente: 'Creciente',
    cuartoCreciente: 'Cuarto creciente',
    gibosaCreciente: 'Gibosa creciente',
    llena: 'Luna llena',
    gibosaMenguante: 'Gibosa menguante',
    cuartoMenguante: 'Cuarto menguante',
    menguante: 'Menguante',
    divergente: 'Divergente',
    convergente: 'Convergente',
    transformante: 'Transformante',
    formaDivergente: 'Dorsal oceánica y fondo marino nuevo',
    formaConvergente: 'Montañas, volcanes y fosas',
    formaTransformante: 'Fallas y sismos',
    ejDivergente: 'Dorsal Mesoatlántica',
    ejConvergente: 'Los Andes · el Himalaya',
    ejTransformante: 'Falla de San Andrés',
  },
  elementos: [
    'Hidrógeno', 'Helio', 'Litio', 'Berilio', 'Boro', 'Carbono', 'Nitrógeno', 'Oxígeno', 'Flúor', 'Neón',
    'Sodio', 'Magnesio', 'Aluminio', 'Silicio', 'Fósforo', 'Azufre', 'Cloro', 'Argón', 'Potasio', 'Calcio',
  ],
  moleculas: {
    agua: 'Agua',
    co2: 'Dióxido de carbono',
    metano: 'Metano',
    amoniaco: 'Amoníaco',
    oxigeno: 'Oxígeno',
    etileno: 'Etileno',
  },
  organelos: {
    membrana: ['Membrana celular', 'La piel de la célula: decide qué entra y qué sale.'],
    pared: ['Pared celular', 'Una caja rígida de celulosa por fuera de la membrana: da forma y sostén a la planta.'],
    citoplasma: ['Citoplasma', 'El líquido gelatinoso donde flotan los organelos y ocurren muchas reacciones.'],
    nucleo: ['Núcleo', 'Guarda el ADN y dirige a la célula: de ahí salen las órdenes para fabricar proteínas.'],
    mitocondria: ['Mitocondria', 'La central de energía: quema el azúcar con oxígeno y produce ATP, la «pila» de la célula.'],
    ribosomas: ['Ribosomas', 'Leen las instrucciones del ADN (copiadas en ARN) y arman las proteínas.'],
    reticulo: ['Retículo endoplásmico', 'Una red de pasillos donde se doblan las proteínas y se fabrican grasas.'],
    golgi: ['Aparato de Golgi', 'La oficina de correos: empaca las proteínas en vesículas y las manda a su destino.'],
    lisosoma: ['Lisosoma', 'El reciclaje: bolsas con enzimas que digieren lo viejo o lo que entra de fuera.'],
    vacuola: ['Vacuola', 'Un gran depósito de agua: mantiene firme a la planta. Si se vacía, la planta se marchita.'],
    cloroplasto: ['Cloroplasto', 'Atrapa la luz del sol con clorofila y fabrica azúcar con agua y CO₂: la fotosíntesis.'],
  },
}
