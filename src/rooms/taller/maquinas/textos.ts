import type { MaquinaId } from './fabrica'
import type { TipoEnlace, TipoPieza } from './modelo'
import type { RetoId } from './retos'

/**
 * Los textos largos del Taller (fichas de las máquinas y de las piezas) en
 * español. Cada idioma tiene su `textos.<xx>.ts` con la misma forma; se baja
 * solo cuando hace falta (`textosI18n.ts`).
 */
export interface TextoMaquina {
  nombre: string
  /** Una o dos frases: qué es y para qué sirve. */
  resumen: string
  /** Cómo funciona, en tres o cuatro pasos. */
  puntos: string[]
  /** Dónde la ves en la vida diaria. */
  ejemplos: string
}

export interface TextoReto {
  titulo: string
  /** La meta, en una frase. */
  objetivo: string
  /** Una ayuda para quien se atora (se muestra al pedirla). */
  pista: string
  /** La idea que deja el reto, al superarlo. */
  aprendiste: string
}

export interface TextosTaller {
  maquinas: Record<MaquinaId, TextoMaquina>
  retos: Record<RetoId, TextoReto>
  /** [nombre, qué hace]. */
  piezas: Record<TipoPieza, [string, string]>
  enlaces: Record<TipoEnlace, [string, string]>
}

export const TEXTOS_ES: TextosTaller = {
  maquinas: {
    palanca: {
      nombre: 'Palanca',
      resumen: 'Una barra rígida que gira sobre un punto de apoyo (el fulcro). Cambia fuerza por distancia: empujas menos, pero recorres más.',
      puntos: [
        'Lo que importa son los brazos: la distancia del fulcro a tu mano y del fulcro a la carga.',
        'Fuerza × brazo de esfuerzo = carga × brazo de carga. Si tu brazo es el doble de largo, necesitas la mitad de fuerza.',
        'Clase 1: el fulcro en medio (balancín). Clase 2: la carga en medio (carretilla). Clase 3: el esfuerzo en medio (pinzas): pierde fuerza pero gana rapidez.',
        'Nada es gratis: lo que ahorras en fuerza lo pagas en recorrido.',
      ],
      ejemplos: 'Balancín, tijeras, carretilla, cascanueces, destapador, pinzas, tu antebrazo.',
    },
    plano: {
      nombre: 'Plano inclinado',
      resumen: 'Una rampa: subir algo por una pendiente cuesta menos fuerza que levantarlo derecho, a cambio de un camino más largo.',
      puntos: [
        'Sin rozamiento, la fuerza que haces es el peso por el seno del ángulo: a menos inclinación, menos fuerza.',
        'La rampa es más larga que la altura: la ventaja mecánica es largo ÷ altura.',
        'El trabajo (fuerza × distancia) es el mismo con o sin rampa: solo lo repartes en más metros.',
      ],
      ejemplos: 'Rampas para sillas de ruedas, caminos en zigzag en las montañas, la caja de un camión de mudanzas.',
    },
    poleas: {
      nombre: 'Poleas',
      resumen: 'Ruedas con una cuerda. Una polea fija solo cambia la dirección de la fuerza; las poleas móviles la reparten entre varios tramos de cuerda.',
      puntos: [
        'Cuenta los tramos de cuerda que sostienen la carga: la fuerza se divide entre ellos.',
        'Con 4 tramos, levantas 80 kg haciendo la fuerza de 20 kg.',
        'El precio: para subir la carga 1 m, jalas tantos metros de cuerda como tramos haya.',
      ],
      ejemplos: 'Grúas de construcción, elevadores, el mástil de un velero, tendederos y pozos.',
    },
    ruedaEje: {
      nombre: 'Rueda y eje',
      resumen: 'Una rueda grande unida a un eje delgado que giran juntos. Girar la rueda con poca fuerza hace mucha fuerza en el eje.',
      puntos: [
        'Es una palanca que da vueltas: el radio de la rueda es el brazo de esfuerzo y el del eje, el de la carga.',
        'Ventaja mecánica = radio de la rueda ÷ radio del eje.',
        'Al revés (empujar el eje para mover la rueda) gana rapidez: así funcionan las ruedas de un coche.',
      ],
      ejemplos: 'Volante del coche, perilla de una puerta, desarmador, torno de un pozo, molino.',
    },
    tornillo: {
      nombre: 'Tornillo',
      resumen: 'Un plano inclinado enrollado en un cilindro. Cada vuelta lo hace avanzar una distancia pequeña: el paso de la rosca.',
      puntos: [
        'En una vuelta tu mano recorre una circunferencia entera (2π × brazo) y el tornillo solo avanza un paso.',
        'Ventaja mecánica = 2π × brazo ÷ paso: con un brazo de 20 cm y un paso de 2 mm, multiplica la fuerza más de 600 veces.',
        'El rozamiento real se come buena parte, y por eso un tornillo no se afloja solo.',
      ],
      ejemplos: 'Prensas y tornos de banco, gatos de coche, tapas de frascos, sacacorchos, tornillos de madera.',
    },
    cuna: {
      nombre: 'Cuña',
      resumen: 'Dos planos inclinados espalda con espalda. Convierte un golpe hacia abajo en fuerzas hacia los lados que separan o cortan.',
      puntos: [
        'Cuanto más afilada (ángulo menor), más fuerza hacia los lados por el mismo golpe.',
        'A cambio tiene que entrar más para abrir lo mismo.',
        'Ventaja mecánica ≈ largo ÷ grosor de la cuña.',
      ],
      ejemplos: 'Hacha, cuchillo, cincel, clavo, cuña de puerta, la proa de un barco.',
    },
    engranajes: {
      nombre: 'Engranajes',
      resumen: 'Ruedas dentadas que se empujan diente a diente. Transmiten el giro y cambian su velocidad, su fuerza y su sentido.',
      puntos: [
        'Dos engranajes que engranan giran en sentidos contrarios.',
        'Relación = dientes del conducido ÷ dientes del motor: de 12 a 36 dientes gira 3 veces más lento y con 3 veces más fuerza (par).',
        'En dos etapas las relaciones se multiplican: 3 × 3 = 9 veces más lento.',
        'Engranajes en el mismo eje giran juntos: así se encadenan las etapas.',
      ],
      ejemplos: 'Relojes, batidoras, cajas de cambios, taladros, molinos de viento.',
    },
    banda: {
      nombre: 'Transmisión por banda',
      resumen: 'Dos poleas unidas por una banda. Pasa el giro a otro eje lejano, en el mismo sentido.',
      puntos: [
        'La banda se mueve a la misma velocidad en las dos poleas, así que la chica da más vueltas.',
        'Relación = radio de la polea conducida ÷ radio de la motriz.',
        'Si la carga se atora, la banda patina en vez de romper algo.',
      ],
      ejemplos: 'Lavadoras, motores de coche (banda del alternador), ventiladores industriales, tornos.',
    },
    piston: {
      nombre: 'Biela y pistón',
      resumen: 'La biela une un cigüeñal que gira con un pistón que sube y baja. Convierte giro en vaivén, o vaivén en giro.',
      puntos: [
        'El pistón recorre el doble del radio del cigüeñal en cada vuelta: esa es la carrera.',
        'En un motor, la explosión empuja el pistón y la biela hace girar al cigüeñal.',
        'Un volante pesado guarda el impulso para pasar los puntos muertos (arriba y abajo).',
      ],
      ejemplos: 'Motores de coche y moto, compresores, máquinas de coser, la locomotora de vapor.',
    },
    leva: {
      nombre: 'Leva',
      resumen: 'Una pieza con forma (aquí, un disco descentrado) que al girar empuja a un seguidor hacia arriba y abajo.',
      puntos: [
        'La forma de la leva decide el movimiento: cuándo sube, cuánto y cuánto tiempo se queda.',
        'Con un disco descentrado, el seguidor sube y baja el doble de la excentricidad.',
        'En un motor, las levas abren y cierran las válvulas en el momento justo.',
      ],
      ejemplos: 'Árbol de levas de un motor, juguetes mecánicos (autómatas), cajas de música, máquinas de coser.',
    },
    bicicleta: {
      nombre: 'Bicicleta',
      resumen: 'Tus piernas mueven los pedales; el plato grande pasa el giro por la cadena al piñón chico de la rueda trasera.',
      puntos: [
        'Plato de 44 y piñón de 16: cada pedalada da 44 ÷ 16 = 2.75 vueltas de rueda.',
        'A 60 pedaladas por minuto y con ruedas de 68 cm, vas a unos 21 km/h.',
        'Los cambios ponen piñones más grandes para subir (más fuerza) o más chicos para correr (más velocidad).',
        'El cuadro en triángulos es rígido y ligero.',
      ],
      ejemplos: 'Prueba en el constructor: cambia los dientes del piñón y mira cómo cambian las rpm y la velocidad.',
    },
    moto: {
      nombre: 'Motocicleta',
      resumen: 'Un motor de pistón hace girar el cigüeñal; una cadena lleva ese giro a la rueda trasera.',
      puntos: [
        'El pistón sube y baja; la biela convierte ese vaivén en giro del cigüeñal.',
        'El motor gira muy rápido (aquí 1500 rpm) y con poca fuerza: la cadena de 15 a 45 dientes lo reduce 3 veces.',
        'Una moto real tiene además caja de cambios y embrague entre el motor y la cadena.',
        'La animación va en cámara lenta: a velocidad real no se vería el pistón.',
      ],
      ejemplos: 'Motos, motonetas, cuatrimotos y podadoras usan la misma idea.',
    },
  },
  retos: {
    girar: {
      titulo: 'Primer giro',
      objetivo: 'Haz girar el engranaje grande.',
      pista: 'Elige «Motor» y toca el engranaje: queda montado en su mismo eje y lo hace girar.',
      aprendiste: 'Todo lo que va en el mismo eje gira junto, a la misma velocidad. Por eso el motor no necesita tocar el engranaje por fuera.',
    },
    loco: {
      titulo: 'El piñón loco',
      objetivo: 'Haz que el engranaje de la derecha gire en el MISMO sentido que el motor, solo con engranajes.',
      pista: 'Dos engranajes que engranan giran al revés. ¿Y si pones uno más en medio? Uno de 24 dientes cabe justo.',
      aprendiste: 'Cada engranaje invierte el sentido: con uno en medio (el «piñón loco») el último gira como el primero, y su tamaño no cambia la velocidad final.',
    },
    lento: {
      titulo: 'Más despacio',
      objetivo: 'El motor da 60 vueltas por minuto. Consigue una pieza que gire a 20, sin tocar el motor.',
      pista: 'La velocidad se divide entre la relación de dientes: de 12 a 36 dientes es 3 veces más lento.',
      aprendiste: 'Relación = dientes del que recibe ÷ dientes del que empuja. Un engranaje grande movido por uno chico gira más lento.',
    },
    fuerza: {
      titulo: 'Fuerza ×5',
      objetivo: 'Consigue una pieza con al menos 5 veces la fuerza del motor.',
      pista: 'Lo que pierdes en velocidad lo ganas en fuerza: busca una relación de 5 (10 dientes contra 50).',
      aprendiste: 'Velocidad y fuerza se intercambian: 5 veces más lento es 5 veces más fuerte. Así un motor pequeño levanta mucho peso.',
    },
    rapido: {
      titulo: 'A toda velocidad',
      objetivo: 'Solo con la manivela a 30 vueltas por minuto, haz que algo gire a 240 o más.',
      pista: 'Ahora al revés: el engranaje grande empuja a uno pequeño. 48 entre 6 da 8 veces más rápido.',
      aprendiste: 'Un engranaje grande que mueve a uno chico multiplica la velocidad y divide la fuerza: así funcionan una batidora de mano y el plato de una bici.',
    },
    banda: {
      titulo: 'Transmisión a distancia',
      objetivo: 'Lleva el giro del motor a la polea grande, a 60 cm, y haz que gire a 30 vueltas por minuto.',
      pista: 'Toca la polea chica, «Unir con: Banda» y luego la grande.',
      aprendiste: 'Una banda lleva el giro lejos y sin invertir el sentido. La relación la ponen los radios: de 5 a 15 cm es 3 veces más lento.',
    },
    reloj: {
      titulo: 'Como un reloj',
      objetivo: 'Con el motor a 60 vueltas por minuto, consigue una pieza que gire a 5: doce veces más lento.',
      pista: 'Un solo par no llega (60 ÷ 6 = 10 como mucho). Monta un engranaje chico en el eje de uno grande y haz una segunda etapa: 3 × 4 = 12.',
      aprendiste: 'Las etapas se multiplican. Las manecillas de un reloj van 12 veces más lento una que otra gracias a trenes de engranajes en ejes compartidos.',
    },
    montana: {
      titulo: 'Bici de montaña',
      objetivo: 'Prepara la bici para subir una cuesta: que la rueda dé UNA vuelta (o menos) por pedalada.',
      pista: 'Toca el piñón de la rueda trasera y súbele dientes hasta igualar al plato, o baja los del plato.',
      aprendiste: 'Con un piñón grande atrás pedaleas suave pero avanzas poco: por eso los cambios para cuesta arriba usan los piñones más grandes.',
    },
    carreras: {
      titulo: 'Bici de carreras',
      objetivo: 'Llega a 35 km/h sin pedalear más rápido de 60 vueltas por minuto.',
      pista: 'Más dientes en el plato o menos en el piñón. También cuenta el tamaño de la rueda.',
      aprendiste: 'Velocidad = vueltas del pedal × relación × tamaño de la rueda. Las bicis de ruta usan platos grandes y piñones chicos.',
    },
    helice: {
      titulo: 'Hélice a mano',
      objetivo: 'Con la manivela a 30 vueltas por minuto, haz girar la hélice a 600 o más.',
      pista: 'Hace falta ×20, más de lo que da un solo par. Dos etapas de ×5 (40 a 8 dientes) dan ×25; luego lleva la hélice al último eje.',
      aprendiste: 'Multiplicar en etapas lleva un giro lento y fuerte a uno rápido y débil, como en las aspas de una licuadora o un generador de manivela.',
    },
  },
  piezas: {
    motor: ['Motor', 'Da el giro: tú eliges las vueltas por minuto y el sentido.'],
    manivela: ['Manivela o pedal', 'Un brazo que se gira con la mano o el pie. También pone el tren en marcha.'],
    engranaje: ['Engranaje', 'Rueda dentada. Engrana con otro de su capa si sus bordes se tocan, y gira al revés que él.'],
    catarina: ['Catarina (piñón)', 'Rueda dentada para cadena, como el plato y el piñón de una bici.'],
    polea: ['Polea', 'Rueda con canal para una banda.'],
    rueda: ['Rueda', 'Rueda con llanta. Puede llevar banda o apoyarse en el suelo junto con otra rueda.'],
    piston: ['Biela y pistón', 'Convierte el giro de su eje en un sube y baja.'],
    leva: ['Leva', 'Disco descentrado que empuja un seguidor hacia arriba y abajo.'],
    helice: ['Hélice', 'Aspas que empujan el aire al girar.'],
    barra: ['Barra', 'Pieza fija para hacer el cuadro o la estructura. No gira.'],
  },
  enlaces: {
    cadena: ['Cadena', 'Une dos catarinas: giran en el mismo sentido y la relación es la de sus dientes.'],
    banda: ['Banda', 'Une dos poleas o ruedas: giran en el mismo sentido y la relación es la de sus radios.'],
    suelo: ['Suelo', 'Dos ruedas apoyadas en el mismo suelo avanzan juntas, como las de una bici.'],
  },
}
