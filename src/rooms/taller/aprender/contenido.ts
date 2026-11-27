import type { ContenidoRuta } from '../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de oficios en español (la fuente). Cada idioma aporta su
 * `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en español.
 * Lo que va entre `$…$` es notación en texto llano (no LaTeX).
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    electricidad: 'Electricidad en casa',
    obra: 'Medir, cortar y pintar',
    mantenimiento: 'Agua, madera y concreto',
    energia: 'Energía y redes en casa',
  },
  lecciones: {
    'tal-circuitos': {
      titulo: 'Circuitos y seguridad eléctrica',
      teoria: [
        'Un circuito es un camino cerrado por donde circula la corriente: una fuente (la red o una pila), conductores (cables), una carga (un foco, un motor) y un interruptor que abre o cierra el paso.',
        'En serie, los aparatos van uno detrás de otro y si uno falla se apagan todos. En paralelo, cada uno tiene su propio camino: así están los enchufes de una casa.',
        'Antes de tocar una instalación, corta la corriente en el tablero y comprueba con un probador que no hay tensión. El fusible o la pastilla (interruptor termomagnético) cortan solos si pasa demasiada corriente; el diferencial corta si se escapa corriente a tierra, por ejemplo a través de una persona.',
      ],
      ejemplo: {
        enunciado: 'Se funde un foco de una serie navideña antigua y se apaga toda la tira. ¿Por qué?',
        pasos: [{ texto: 'Los focos están en serie: comparten un único camino.' }, { texto: 'Al romperse uno, el circuito queda abierto para todos.' }],
      },
      preguntas: [
        { p: '¿Qué es lo primero antes de cambiar un contacto?', o: ['Cortar la corriente en el tablero y comprobar que no hay tensión', 'Ponerse guantes de lana', 'Apagar solo el foco del cuarto', 'Mojar el destornillador'], c: 0 },
        { p: '¿Cómo están conectados los enchufes de una casa?', o: ['En paralelo', 'En serie', 'Sin cables', 'Uno dentro de otro'], c: 0, x: 'Por eso puedes desenchufar uno sin que se apaguen los demás.' },
        { p: '¿Qué dispositivo protege a las personas de una descarga?', o: ['El diferencial', 'El foco', 'El enchufe', 'El cable de extensión'], c: 0, x: 'Detecta la corriente que se escapa a tierra y corta en milisegundos.' },
        { p: '¿Para qué sirve el cable de tierra?', o: ['Para desviar a tierra la corriente de una falla', 'Para que el aparato consuma menos', 'Para subir el voltaje', 'Para decorar la instalación'], c: 0 },
        { p: '¿Qué material es buen conductor?', o: ['El cobre', 'El plástico', 'La madera seca', 'El vidrio'], c: 0 },
        { p: 'En un circuito en serie, si un foco se funde…', o: ['Se apagan todos', 'Los demás brillan más', 'No pasa nada', 'Se enciende otro'], c: 0 },
        { p: '¿Qué hace el interruptor en un circuito?', o: ['Abre o cierra el camino de la corriente', 'Aumenta el voltaje', 'Guarda energía', 'Enfría los cables'], c: 0 },
        { p: '¿Con qué compruebas que no hay tensión antes de trabajar?', o: ['Con un probador de voltaje', 'Con la mano', 'Con un martillo', 'Con un nivel'], c: 0 },
      ],
    },
    'tal-ohm': {
      titulo: 'Voltaje, corriente y la ley de Ohm',
      teoria: [
        'El voltaje (V, en voltios) es el empuje que mueve los electrones; la corriente (I, en amperios) es cuántos pasan por segundo; la resistencia (R, en ohmios, Ω) es cuánto se opone el material a que pasen.',
        'La ley de Ohm las une: $V = I · R$. Con dos de ellas sabes la tercera: $I = V / R$ y $R = V / I$.',
        'Un truco es el triángulo: V arriba, I y R abajo. Tapas lo que buscas y queda la operación.',
      ],
      formula: 'V = I · R',
      ejemplo: {
        enunciado: 'Una resistencia de 10 Ω se conecta a una pila de 9 V. ¿Cuánta corriente pasa?',
        pasos: [{ texto: '$I = V / R = 9 / 10$.' }, { texto: '$I = 0.9$ A.' }],
      },
      preguntas: [
        { p: '¿En qué unidad se mide la resistencia?', o: ['Ohmios (Ω)', 'Voltios (V)', 'Amperios (A)', 'Vatios (W)'], c: 0 },
        { p: 'Si con el mismo voltaje la resistencia se duplica, la corriente…', o: ['Se reduce a la mitad', 'Se duplica', 'No cambia', 'Se cuadruplica'], c: 0 },
        { p: '¿Con qué instrumento se miden voltaje, corriente y resistencia?', o: ['El multímetro', 'El calibrador', 'El nivel', 'La escuadra'], c: 0 },
        { p: '¿Qué mide el amperio?', o: ['La corriente', 'El voltaje', 'La potencia', 'La energía'], c: 0 },
      ],
    },
    'tal-potencia': {
      titulo: 'Potencia y consumo',
      teoria: [
        'La potencia (P, en vatios) es cuánta energía usa un aparato cada segundo: $P = V · I$. Un foco LED usa unos 9 W; una plancha, más de 1000 W.',
        'Lo que cobra la compañía es la energía, en kilovatios-hora: $kWh = W · horas / 1000$. Un aparato de 1000 W encendido una hora gasta 1 kWh.',
        'Saber los amperios que pide un aparato ($I = P / V$) te dice si un cable o una extensión lo aguantan.',
      ],
      formula: 'P = V · I',
      ejemplo: {
        enunciado: 'Un horno de 1500 W se usa 2 h. ¿Cuánta energía gasta?',
        pasos: [{ texto: '$1500 · 2 = 3000$ Wh.' }, { texto: 'Entre 1000: $3$ kWh.' }],
      },
      preguntas: [
        { p: '¿Qué gasta más energía?', o: ['Una plancha de 1200 W una hora', 'Un foco LED de 9 W una hora', 'Un cargador de 5 W una hora', 'Un router de 10 W una hora'], c: 0 },
        { p: '¿Qué mide el kilovatio-hora (kWh)?', o: ['Energía consumida', 'Potencia instantánea', 'Voltaje', 'Resistencia'], c: 0 },
        { p: 'Cambiar un foco de 60 W por un LED de 9 W ahorra cerca de…', o: ['85 % de energía', '10 % de energía', 'Nada', 'El doble'], c: 0, x: '(60 − 9) / 60 ≈ 0.85.' },
        { p: 'Si un aparato pide más amperios de los que aguanta el cable…', o: ['El cable se calienta y puede haber incendio', 'El aparato funciona mejor', 'Baja la factura', 'No pasa nada'], c: 0 },
      ],
    },
    'tal-medidas': {
      titulo: 'Medir bien: unidades y pulgadas',
      teoria: [
        'En el taller conviven el sistema métrico (milímetros, centímetros) y el imperial (pulgadas, pies). Una pulgada son 25.4 mm exactos y un pie son 12 pulgadas.',
        'Las brocas, los tubos y las llaves suelen venir en fracciones de pulgada: 1/4", 3/8", 1/2". Para pasarlas a milímetros, multiplica por 25.4.',
        'Mide dos veces y corta una: marca con lápiz fino, mide desde el mismo extremo y recuerda que la sierra se come el grosor de su hoja.',
      ],
      formula: '1 in = 25.4 mm',
      ejemplo: {
        enunciado: '¿Cuántos milímetros es una broca de 3/8"?',
        pasos: [{ texto: '$3/8 = 0.375$ pulgadas.' }, { texto: '$0.375 · 25.4 ≈ 9.5$ mm.' }],
      },
      preguntas: [
        { p: '¿Cuántas pulgadas tiene un pie?', o: ['12', '10', '25.4', '100'], c: 0 },
        { p: '¿Qué instrumento mide con precisión de décimas de milímetro?', o: ['El calibrador (pie de rey)', 'El flexómetro', 'El nivel de burbuja', 'La escuadra'], c: 0 },
        { p: '¿Qué broca es más grande?', o: ['1/2"', '1/4"', '3/8"', '1/8"'], c: 0 },
        { p: '¿Por qué se dice «mide dos veces, corta una»?', o: ['Porque un corte mal hecho no se deshace', 'Porque la cinta se estira', 'Porque es más rápido', 'Porque así lo pide la norma eléctrica'], c: 0 },
        { p: '¿Para qué sirve el nivel de burbuja?', o: ['Para comprobar que algo está horizontal o vertical', 'Para medir longitudes', 'Para medir ángulos de 45°', 'Para medir voltaje'], c: 0 },
      ],
    },
    'tal-herramientas': {
      titulo: 'Herramientas y su uso seguro',
      teoria: [
        'Cada herramienta tiene su trabajo: el destornillador del tipo y tamaño del tornillo (plano, de cruz o Phillips, Torx), la llave del tamaño exacto de la tuerca, el martillo de uña para clavar y sacar clavos.',
        'Para taladrar: broca para madera (punta de centrado), para metal (de acero rápido, HSS) o para concreto (de punta de carburo, con percusión). Aprieta la pieza con una prensa, nunca con la mano.',
        'Protección: lentes de seguridad siempre que algo pueda saltar, protección auditiva con máquinas ruidosas, mascarilla con polvo, y nada de guantes cerca de piezas que giran.',
      ],
      ejemplo: {
        enunciado: 'Vas a colgar un estante en un muro de concreto. ¿Qué necesitas?',
        pasos: [{ texto: 'Taladro con percusión y broca para concreto.' }, { texto: 'Taquetes (tacos) del diámetro de la broca y tornillos a juego; y lentes de seguridad.' }],
      },
      preguntas: [
        { p: '¿Qué broca usas para un muro de concreto?', o: ['De punta de carburo, con percusión', 'De madera', 'De acero rápido (HSS) sin percusión', 'Cualquiera, da igual'], c: 0 },
        { p: '¿Por qué NO se usan guantes cerca de un taladro de banco?', o: ['Porque la pieza que gira puede atraparlos', 'Porque ensucian la broca', 'Porque se pierde precisión de medida', 'Porque está prohibido usar guantes en un taller'], c: 0 },
        { p: '¿Qué protección es obligatoria al usar una esmeriladora?', o: ['Lentes de seguridad', 'Un gorro', 'Zapatos de tela', 'Ninguna'], c: 0 },
        { p: '¿Para qué sirve un taquete (taco)?', o: ['Para que el tornillo agarre en el muro', 'Para cortar madera', 'Para medir ángulos', 'Para pelar cables'], c: 0 },
        { p: '¿Cómo se sujeta una pieza pequeña para taladrarla?', o: ['Con una prensa o tornillo de banco', 'Con la mano', 'Con el pie', 'Sin sujetarla'], c: 0 },
        { p: '¿Qué destornillador va en un tornillo de cabeza en cruz?', o: ['Phillips (de cruz)', 'Plano', 'Torx', 'Allen'], c: 0 },
        { p: '¿Qué broca se usa para metal?', o: ['De acero rápido (HSS)', 'De punta de carburo', 'De pala para madera', 'Ninguna: el metal no se taladra'], c: 0 },
        { p: '¿Por qué se usa la llave del tamaño exacto de la tuerca?', o: ['Para no barrer las esquinas de la tuerca', 'Para apretar más rápido', 'Porque es más barata', 'Para no ensuciarla'], c: 0 },
      ],
    },
    'tal-pintura': {
      titulo: 'Calcular material: pintura y superficies',
      teoria: [
        'Para saber cuánta pintura comprar: calcula el área de las paredes ($ancho · alto$), resta puertas y ventanas grandes, multiplica por las manos que darás y divide entre el rendimiento que dice la lata (m² por litro).',
        'Prepara antes de pintar: limpia, resana grietas, lija y aplica sellador en muros nuevos. Una buena preparación ahorra pintura.',
        'Compra siempre un poco más (un 10 %) para retoques y para que todo el lote sea del mismo tono.',
      ],
      formula: 'litros = área · manos / rendimiento',
      ejemplo: {
        enunciado: 'Una pared de 4 × 2.5 m, dos manos, pintura que rinde 10 m²/L.',
        pasos: [{ texto: 'Área: $4 · 2.5 = 10$ m².' }, { texto: '$10 · 2 / 10 = 2$ litros.' }],
      },
      preguntas: [
        { p: '¿Qué se hace antes de pintar un muro nuevo de yeso?', o: ['Aplicar sellador', 'Mojarlo con agua', 'Pintar directo sin preparar', 'Lijarlo con lija de metal'], c: 0 },
        { p: 'Si das dos manos en vez de una, la pintura necesaria…', o: ['Se duplica', 'Es la misma', 'Se reduce a la mitad', 'Se triplica'], c: 0 },
        { p: '¿Qué significa «rinde 10 m² por litro»?', o: ['Un litro cubre 10 m² con una mano', 'Hacen falta 10 litros por m²', 'Seca en 10 minutos', 'Dura 10 años'], c: 0 },
        { p: '¿Cuál es el área de una pared de 3 m de ancho por 2.5 m de alto?', o: ['7.5 m²', '5.5 m²', '11 m²', '6 m²'], c: 0 },
        { p: '¿Por qué se compra un poco de pintura de más?', o: ['Para retoques y para que todo sea del mismo lote', 'Porque la pintura se evapora en la lata', 'Porque lo exige la tienda', 'Para diluirla con agua'], c: 0 },
      ],
    },
    'tal-plomeria': {
      titulo: 'Plomería básica',
      teoria: [
        'A una casa llegan dos redes: el agua potable, a presión (tubos de cobre, CPVC o PEX), y el drenaje, que baja por gravedad (tubos de PVC más gruesos, con pendiente). Antes de tocar cualquier tubo, cierra la llave de paso.',
        'Bajo cada lavabo y regadera hay una trampa (sifón en forma de U o P) que guarda un poco de agua e impide que suban los olores del drenaje. Muchas tapaduras se quitan desarmándola.',
        'Las fugas más comunes son empaques gastados en las llaves y el sapo (la válvula de descarga) del excusado. Para sellar roscas se usa cinta de teflón, enrollada en el sentido de la rosca.',
      ],
      formula: 't = V / Q',
      ejemplo: {
        enunciado: 'Un tinaco de 1100 L se llena con una llave que da 20 L/min. ¿Cuánto tarda?',
        pasos: [{ texto: '$t = V / Q = 1100 / 20$.' }, { texto: '$t = 55$ minutos.' }],
      },
      preguntas: [
        { p: '¿Qué hay que hacer antes de reparar una tubería?', o: ['Cerrar la llave de paso', 'Abrir todas las llaves', 'Calentar el tubo', 'Cortar la luz'], c: 0 },
        { p: '¿Para qué sirve la trampa (sifón) bajo el lavabo?', o: ['Para impedir que suban los olores del drenaje', 'Para aumentar la presión', 'Para calentar el agua', 'Para filtrar el agua potable'], c: 0 },
        { p: '¿Cómo baja el agua por el drenaje?', o: ['Por gravedad, con pendiente', 'Con una bomba', 'Por la presión de la red', 'Por succión'], c: 0 },
        { p: '¿Para qué se usa la cinta de teflón?', o: ['Para sellar roscas', 'Para aislar cables', 'Para pegar azulejos', 'Para lijar madera'], c: 0 },
        { p: '¿En qué sentido se enrolla la cinta de teflón?', o: ['En el sentido de la rosca', 'Al revés de la rosca', 'Da igual', 'A lo largo del tubo'], c: 0 },
        { p: 'Una llave que gotea suele tener…', o: ['El empaque gastado', 'Demasiada electricidad', 'El tinaco vacío', 'El drenaje roto'], c: 0 },
        { p: '¿Qué material es típico del drenaje de una casa?', o: ['PVC', 'Cobre delgado', 'Vidrio', 'Aluminio'], c: 0 },
        { p: '¿Qué pieza del excusado suele hacer que el agua corra sin parar?', o: ['El sapo (la válvula de descarga)', 'La tapa', 'El asiento', 'Los tornillos del piso'], c: 0 },
      ],
    },
    'tal-madera': {
      titulo: 'Madera y uniones',
      teoria: [
        'La madera maciza tiene veta: es más fuerte a lo largo de ella y se raja con facilidad en esa dirección. Los tableros (triplay, MDF, aglomerado) son más estables y baratos, pero el MDF sufre con la humedad.',
        'Para unir piezas hay tornillos (con barreno guía para que no rajen), clavos, pegamento blanco (que necesita prensas hasta secar) y uniones como la caja y espiga o los tarugos. La unión más fuerte suele combinar pegamento y algo mecánico.',
        'La sierra se come material: cada corte (la «vía») mide 2 a 3 mm. Al planear los cortes cuéntalo, y mide dos veces antes de cortar una.',
      ],
      formula: 'piezas = (largo + vía) / (pieza + vía), sin decimales',
      ejemplo: {
        enunciado: '¿Cuántas piezas de 30 cm salen de una tabla de 244 cm si la sierra se lleva 3 mm por corte?',
        pasos: [{ texto: 'Cada pieza usa $30 + 0.3 = 30.3$ cm; al largo se le suma una vía porque la última pieza no necesita corte.' }, { texto: '$(244 + 0.3) / 30.3 = 8.06$ → salen 8 piezas.' }],
      },
      preguntas: [
        { p: '¿En qué dirección es más fuerte la madera maciza?', o: ['A lo largo de la veta', 'A través de la veta', 'Igual en todas', 'En diagonal'], c: 0 },
        { p: '¿Para qué se hace un barreno guía antes de atornillar?', o: ['Para que la madera no se raje', 'Para que el tornillo brille', 'Para ahorrar pegamento', 'Para medir la pieza'], c: 0 },
        { p: '¿Qué tablero sufre más con la humedad?', o: ['El MDF', 'El triplay marino', 'La madera de cedro', 'Una lámina de acero'], c: 0 },
        { p: '¿Qué necesita el pegamento blanco para una buena unión?', o: ['Prensas hasta que seque', 'El calor de un soplete', 'Agua encima', 'Lija recién untado'], c: 0 },
        { p: '¿Qué es la «vía» de una sierra?', o: ['El ancho de material que se lleva el corte', 'El largo de la hoja', 'La velocidad del motor', 'El mango'], c: 0 },
        { p: '«Mide dos veces, corta una» sirve para…', o: ['Evitar errores que no tienen arreglo', 'Cortar más rápido', 'Afilar la sierra', 'Ahorrar lija'], c: 0 },
        { p: '¿Qué es una unión de caja y espiga?', o: ['Una pieza que encaja en un hueco de la otra', 'Dos piezas clavadas en ángulo', 'Una bisagra metálica', 'Un tipo de lija'], c: 0 },
        { p: '¿Por qué conviene combinar pegamento y tornillos?', o: ['Porque juntos dan una unión más fuerte', 'Porque el pegamento afloja los tornillos', 'Para que el mueble pese menos', 'Para poder desarmarlo fácil'], c: 0 },
      ],
    },
    'tal-concreto': {
      titulo: 'Concreto y mezclas',
      teoria: [
        'El concreto es cemento, arena, grava y agua. El cemento reacciona con el agua (fragua) y lo pega todo; la arena llena huecos y la grava da cuerpo. El mortero no lleva grava y sirve para pegar block o tabique y para aplanar muros.',
        'Las mezclas se dosifican por volumen, con el mismo bote o cubeta: una proporción típica para un firme es 1:2:3 (cemento : arena : grava). Más agua la hace fácil de trabajar, pero mucho más débil.',
        'El concreto no se seca: fragua y endurece. Hay que curarlo, mojándolo varios días para que no se agriete, y alcanza casi toda su resistencia a los 28 días. Losas y columnas llevan varilla de acero.',
      ],
      formula: 'cemento : arena : grava = 1 : 2 : 3',
      ejemplo: {
        enunciado: '¿Cuántos botes de arena y de grava van con 4 botes de cemento en proporción 1:2:3?',
        pasos: [{ texto: 'Arena: $4 · 2 = 8$ botes.' }, { texto: 'Grava: $4 · 3 = 12$ botes.' }],
      },
      preguntas: [
        { p: '¿Qué componente del concreto reacciona con el agua y lo pega todo?', o: ['El cemento', 'La grava', 'La arena', 'El acero'], c: 0 },
        { p: '¿Qué diferencia al mortero del concreto?', o: ['El mortero no lleva grava', 'El mortero no lleva cemento', 'El mortero lleva acero', 'No hay diferencia'], c: 0 },
        { p: 'En la proporción 1:2:3, ¿qué representa el 3?', o: ['La grava', 'El cemento', 'La arena', 'El agua'], c: 0 },
        { p: '¿Qué pasa si le echas demasiada agua a la mezcla?', o: ['Queda mucho más débil', 'Endurece más rápido', 'Se vuelve impermeable', 'No cambia nada'], c: 0 },
        { p: '¿Qué es curar el concreto?', o: ['Mantenerlo húmedo varios días para que no se agriete', 'Pintarlo', 'Lijarlo', 'Calentarlo con un soplete'], c: 0 },
        { p: '¿A los cuántos días alcanza casi toda su resistencia?', o: ['28', '1', '3', '365'], c: 0 },
        { p: '¿Para qué lleva varilla de acero una losa?', o: ['Para resistir la tensión y no partirse', 'Para pesar menos', 'Para secar antes', 'Para ser impermeable'], c: 0 },
        { p: '¿Para qué se usa el mortero?', o: ['Para pegar block y aplanar muros', 'Para colar columnas sin varilla', 'Para pintar', 'Para sellar tuberías'], c: 0 },
      ],
    },
    'tal-solar': {
      titulo: 'Energía solar',
      teoria: [
        'Un panel fotovoltaico convierte la luz del Sol en electricidad de corriente continua; un inversor la pasa a corriente alterna para usarla en casa. La potencia del panel (por ejemplo, 450 W) es lo que da a pleno sol.',
        'Lo que produce al día depende de las horas de sol pico de tu zona: $energía = potencia · horas$. Un panel de 450 W con 5 horas de sol da $450 · 5 = 2250$ Wh, es decir, 2.25 kWh al día.',
        'Colócalos sin sombras, orientados hacia el ecuador (al sur en el hemisferio norte) e inclinados más o menos como tu latitud. Las baterías guardan energía para la noche; sin ellas, el sistema conectado a la red le cede lo que sobra.',
      ],
      formula: 'energía (kWh) = potencia (W) · horas / 1000',
      ejemplo: {
        enunciado: 'Tu casa gasta 9 kWh al día y cada panel de 450 W recibe 5 horas de sol. ¿Cuántos paneles necesitas?',
        pasos: [{ texto: 'Cada panel: $450 · 5 / 1000 = 2.25$ kWh al día.' }, { texto: '$9 / 2.25 = 4$ paneles.' }],
      },
      preguntas: [
        { p: '¿Qué hace un panel fotovoltaico?', o: ['Convierte la luz del Sol en electricidad', 'Calienta agua con el Sol', 'Guarda energía para la noche', 'Convierte el viento en electricidad'], c: 0 },
        { p: '¿Para qué sirve el inversor?', o: ['Para pasar la corriente continua a alterna', 'Para guardar energía', 'Para limpiar los paneles', 'Para medir el sol'], c: 0 },
        { p: '¿Cuántos kWh da al día un panel de 400 W con 5 horas de sol?', o: ['2', '20', '0.4', '2000'], c: 0, x: '$400 · 5 = 2000$ Wh, que son 2 kWh.' },
        { p: '¿Hacia dónde conviene orientar los paneles en el hemisferio norte?', o: ['Hacia el sur', 'Hacia el norte', 'Hacia el suelo', 'Da igual'], c: 0 },
        { p: '¿Qué les quita más producción a los paneles?', o: ['Las sombras', 'El frío', 'El viento', 'La lluvia ligera'], c: 0 },
        { p: '¿Para qué sirven las baterías en un sistema solar?', o: ['Para guardar energía para la noche', 'Para aumentar la potencia del panel', 'Para enfriar el inversor', 'Para orientar los paneles'], c: 0 },
        { p: '¿Qué son las «horas de sol pico»?', o: ['Las horas equivalentes de sol a plena potencia', 'Todas las horas de luz del día', 'Solo el mediodía', 'Las horas de más calor'], c: 0 },
        { p: '¿Qué corriente produce un panel solar?', o: ['Continua', 'Alterna', 'Trifásica', 'Ninguna'], c: 0 },
      ],
    },
    'tal-ahorro': {
      titulo: 'Ahorrar energía en casa',
      teoria: [
        'La energía más barata es la que no se gasta. Un foco LED da la misma luz que uno incandescente gastando cerca de una octava parte, y dura muchas veces más.',
        'Los grandes consumos de una casa suelen ser calentar agua, el refrigerador, la climatización y la plancha o la secadora. Y apagar con el control no basta: muchos aparatos en espera gastan todo el día («consumo fantasma»).',
        'Aislar bien ventanas, puertas y techos evita que se escape el calor o el frío. Para comparar, haz la cuenta: $ahorro = (potencia antes − potencia después) · horas$.',
      ],
      formula: 'ahorro (kWh) = (W antes − W después) · horas / 1000',
      ejemplo: {
        enunciado: 'Cambias un foco de 60 W por un LED de 9 W y lo usas 5 horas al día. ¿Cuánto ahorras en 30 días?',
        pasos: [{ texto: '$(60 − 9) · 5 = 255$ Wh al día.' }, { texto: '$255 · 30 / 1000 = 7.65$ kWh al mes.' }],
      },
      preguntas: [
        { p: '¿Cuánto gasta más o menos un LED frente a un foco incandescente con la misma luz?', o: ['Una octava parte', 'El doble', 'Lo mismo', 'Exactamente la mitad'], c: 0 },
        { p: '¿Qué es el «consumo fantasma»?', o: ['Lo que gastan los aparatos en espera', 'Un error del medidor', 'La energía de los paneles de noche', 'Un tipo de foco'], c: 0 },
        { p: '¿Qué suele gastar más energía en una casa?', o: ['Calentar agua y la climatización', 'Un cargador de teléfono', 'Un foco LED', 'Un reloj de pared'], c: 0 },
        { p: '¿Para qué sirve aislar ventanas y techos?', o: ['Para que no se escape el calor o el frío', 'Para que entre más luz', 'Para bajar la presión del agua', 'Para mejorar el wifi'], c: 0 },
        { p: 'Cambias un foco de 100 W por un LED de 14 W. ¿Cuánto ahorras mientras está encendido?', o: ['86 W', '14 W', '114 W', 'Nada'], c: 0 },
        { p: '¿Qué conviene hacer con los aparatos que no usas?', o: ['Desconectarlos o apagarlos de verdad', 'Dejarlos en espera', 'Taparlos', 'Ponerlos al sol'], c: 0 },
        { p: '¿En qué unidad se cobra la electricidad en el recibo?', o: ['kWh', 'W', 'V', 'A'], c: 0 },
        { p: 'Un aparato de 1000 W encendido 2 horas gasta…', o: ['2 kWh', '2000 kWh', '0.5 kWh', '1000 kWh'], c: 0 },
      ],
    },
    'tal-redes': {
      titulo: 'La red de tu casa',
      teoria: [
        'El módem conecta tu casa con internet; el router reparte esa conexión entre tus aparatos, por cable (Ethernet) o por wifi. Cada aparato recibe una dirección IP dentro de la red de la casa.',
        'El wifi de 2.4 GHz llega más lejos y atraviesa mejor las paredes; el de 5 GHz es más rápido pero de menor alcance. Pon el router en un lugar alto y central, lejos del microondas y de los muros gruesos.',
        'Protege la red: cambia la contraseña de fábrica del router, usa cifrado WPA2 o WPA3 y actualiza su firmware. Para lo que no se mueve (la tele, la consola, la computadora de escritorio), el cable sigue siendo lo más estable.',
      ],
      ejemplo: {
        enunciado: 'El wifi llega débil a una recámara del fondo. ¿Qué haces?',
        pasos: [{ texto: 'Sube el router a un lugar alto y central, y prueba la banda de 2.4 GHz, que atraviesa mejor las paredes.' }, { texto: 'Si no alcanza, añade un repetidor o un sistema en malla (mesh) a medio camino.' }],
      },
      preguntas: [
        { p: '¿Qué reparte la conexión entre los aparatos de la casa?', o: ['El router', 'El medidor de luz', 'El cable de la antena', 'El módem del vecino'], c: 0 },
        { p: '¿Qué banda de wifi llega más lejos y atraviesa mejor las paredes?', o: ['2.4 GHz', '5 GHz', '60 GHz', 'Todas igual'], c: 0 },
        { p: '¿Qué banda suele ser más rápida pero de menor alcance?', o: ['5 GHz', '2.4 GHz', '900 MHz', 'Ninguna'], c: 0 },
        { p: '¿Dónde conviene poner el router?', o: ['En un lugar alto y central', 'Dentro de un mueble metálico', 'Junto al microondas', 'En el piso del sótano'], c: 0 },
        { p: '¿Qué es lo primero para proteger el router?', o: ['Cambiar la contraseña de fábrica', 'Pintarlo', 'Apagarlo de noche', 'Ponerle una funda'], c: 0 },
        { p: '¿Qué cifrado de wifi se recomienda hoy?', o: ['WPA2 o WPA3', 'Ninguno', 'WEP', 'Una red abierta'], c: 0 },
        { p: '¿Qué es una dirección IP?', o: ['El número que identifica a un aparato en la red', 'La contraseña del wifi', 'La velocidad de internet', 'El nombre del router'], c: 0 },
        { p: '¿Qué conexión es más estable para una tele o una consola fija?', o: ['El cable Ethernet', 'El wifi más lejano', 'El bluetooth', 'Los datos del teléfono'], c: 0 },
      ],
    },
  },
  guias: {
    electricidad: {
      intro: 'Entender la electricidad de casa te deja cambiar un contacto, elegir un cable o saber cuánto gasta un aparato, sin riesgos.',
      errores: [
        'Trabajar con la corriente encendida: corta en el tablero y comprueba con un probador.',
        'Confundir vatios (potencia) con kWh (energía gastada en un tiempo).',
        'Usar un cable más delgado de lo que pide la corriente: se calienta.',
      ],
      consejo: 'Ten a mano $V = I · R$ y $P = V · I$: casi todo cálculo eléctrico de casa sale de ahí.',
    },
    obra: {
      intro: 'Medir bien, elegir la herramienta correcta y calcular el material es lo que separa un trabajo profesional de uno improvisado.',
      errores: [
        'Cortar sin medir dos veces.',
        'Mezclar pulgadas y milímetros en el mismo plano.',
        'Comprar la pintura justa: compra un poco más para la segunda mano y los retoques.',
      ],
      consejo: 'Lleva una libreta de obra con medidas, cálculos y la lista de compra antes de ir a la ferretería.',
    },
    mantenimiento: {
      intro: 'Agua, madera y concreto: lo necesario para arreglar una fuga, armar un mueble o colar un firme pequeño.',
      errores: [
        'Reparar una tubería sin cerrar la llave de paso.',
        'Echarle agua de más a la mezcla para que sea fácil de trabajar: pierde resistencia.',
        'Olvidar la vía de la sierra al planear los cortes.',
      ],
      consejo: 'Antes de cada trabajo, haz la lista: material, herramientas, protección y dónde se corta el agua o la luz.',
    },
    energia: {
      intro: 'Producir tu propia energía, gastar menos y tener una red de casa rápida y segura: lo que hoy se le pide a una casa moderna.',
      errores: [
        'Calcular paneles sin contar las horas de sol de tu zona.',
        'Pensar que apagar con el control basta: los aparatos en espera siguen gastando.',
        'Dejar el router con la contraseña de fábrica.',
      ],
      consejo: 'Toma tu recibo de luz: con los kWh del mes y estas fórmulas sabrás cuántos paneles o cuánto ahorro te tocan.',
    },
  },
}
