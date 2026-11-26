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
  },
}
