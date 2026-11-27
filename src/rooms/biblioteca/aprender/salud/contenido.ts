import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de salud en español (la fuente). Cada idioma aporta su
 * `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en español.
 * Es divulgación general: no sustituye la consulta médica.
 * Lo que va entre `$…$` es notación en texto llano (no LaTeX).
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    cuerpo: 'El cuerpo humano',
    nutricion: 'Nutrición',
    prevencion: 'Prevención y primeros auxilios',
  },
  lecciones: {
    'sal-sistemas': {
      titulo: 'Los sistemas del cuerpo',
      teoria: [
        'El cuerpo está organizado en niveles: células, tejidos, órganos y sistemas. Cada sistema reúne órganos que trabajan juntos: el digestivo transforma los alimentos, el respiratorio intercambia gases, el circulatorio reparte sangre, el nervioso coordina y el inmunitario defiende.',
        'Los sistemas no van por separado: para correr, el nervioso manda la orden, los músculos y huesos (aparato locomotor) se mueven, el respiratorio toma más oxígeno y el circulatorio lo lleva más rápido a los músculos.',
        'La homeostasis es el equilibrio que el cuerpo mantiene por dentro: temperatura cercana a 37 °C, agua, azúcar en la sangre, presión. Cuando algo se desvía, el cuerpo reacciona: sudar al tener calor o temblar al tener frío son ejemplos.',
      ],
      ejemplo: {
        enunciado: '¿Qué sistemas participan cuando comes una manzana?',
        pasos: [{ texto: 'El digestivo la tritura, la digiere y absorbe sus nutrientes en el intestino.' }, { texto: 'El circulatorio reparte esos nutrientes, y el nervioso coordina masticar y tragar.' }],
      },
      preguntas: [
        { p: '¿Cuál es el orden correcto de organización del cuerpo?', o: ['Células, tejidos, órganos, sistemas', 'Órganos, células, sistemas, tejidos', 'Tejidos, células, sistemas, órganos', 'Sistemas, órganos, células, tejidos'], c: 0 },
        { p: '¿Qué sistema intercambia oxígeno y dióxido de carbono?', o: ['El respiratorio', 'El digestivo', 'El nervioso', 'El excretor'], c: 0 },
        { p: '¿Qué sistema defiende al cuerpo de microbios?', o: ['El inmunitario', 'El óseo', 'El digestivo', 'El endocrino'], c: 0 },
        { p: '¿Qué es la homeostasis?', o: ['El equilibrio interno que mantiene el cuerpo', 'Una enfermedad de la sangre', 'El crecimiento de los huesos', 'La digestión de las grasas'], c: 0 },
        { p: '¿Por qué sudamos cuando hace calor?', o: ['Para bajar la temperatura del cuerpo', 'Para ganar agua', 'Para digerir mejor', 'Para producir energía'], c: 0, x: 'Al evaporarse, el sudor se lleva calor de la piel.' },
        { p: '¿Qué órgano filtra la sangre y produce la orina?', o: ['El riñón', 'El hígado', 'El pulmón', 'El estómago'], c: 0 },
        { p: '¿Cuál es la temperatura normal aproximada del cuerpo?', o: ['37 °C', '32 °C', '40 °C', '25 °C'], c: 0 },
        { p: '¿Qué sistema produce hormonas, como la insulina?', o: ['El endocrino', 'El respiratorio', 'El muscular', 'El linfático'], c: 0 },
      ],
    },
    'sal-corazon': {
      titulo: 'El corazón y la circulación',
      teoria: [
        'El corazón es un músculo con cuatro cavidades (dos aurículas y dos ventrículos) que bombea sin descanso. Las arterias llevan la sangre desde el corazón; las venas la devuelven; los capilares, finísimos, hacen el intercambio con cada célula.',
        'Hay dos circuitos: el pulmonar, que lleva la sangre a los pulmones a cargar oxígeno, y el general, que la reparte por todo el cuerpo. En reposo, un adulto suele tener entre 60 y 100 latidos por minuto.',
        'El pulso se toma en la muñeca o el cuello: se cuentan los latidos en 15 segundos y se multiplica por 4. Una estimación sencilla de la frecuencia máxima es $220 − edad$, útil para orientar la intensidad del ejercicio.',
      ],
      formula: 'FCmáx ≈ 220 − edad',
      ejemplo: {
        enunciado: 'Cuentas 18 latidos en 15 segundos. ¿Cuál es tu pulso?',
        pasos: [{ texto: '15 segundos son la cuarta parte de un minuto: multiplica por 4.' }, { texto: '$18 · 4 = 72$ latidos por minuto: dentro de lo normal en reposo.' }],
      },
      preguntas: [
        { p: '¿Cuántas cavidades tiene el corazón humano?', o: ['Cuatro', 'Dos', 'Tres', 'Seis'], c: 0 },
        { p: '¿Qué vasos llevan la sangre desde el corazón hacia el cuerpo?', o: ['Las arterias', 'Las venas', 'Los nervios', 'Los linfáticos'], c: 0 },
        { p: '¿Dónde ocurre el intercambio de sustancias con las células?', o: ['En los capilares', 'En la aorta', 'En las aurículas', 'En las válvulas'], c: 0 },
        { p: '¿Para qué sirve la circulación pulmonar?', o: ['Para que la sangre se cargue de oxígeno', 'Para digerir la comida', 'Para filtrar la orina', 'Para producir hormonas'], c: 0 },
        { p: '¿Cuál es el pulso normal de un adulto en reposo?', o: ['Entre 60 y 100 latidos por minuto', 'Entre 20 y 40', 'Entre 150 y 200', 'Más de 220'], c: 0 },
        { p: '¿Dónde se toma el pulso con facilidad?', o: ['En la muñeca o el cuello', 'En la rodilla', 'En la oreja', 'En el codo'], c: 0 },
        { p: 'Según la fórmula 220 − edad, ¿cuál es la frecuencia máxima estimada a los 40 años?', o: ['180', '200', '160', '220'], c: 0, x: '$220 − 40 = 180$ latidos por minuto.' },
        { p: '¿Qué ayuda a mantener sano el corazón?', o: ['Ejercicio regular y no fumar', 'Dormir menos', 'Comer más sal', 'Estar sentado todo el día'], c: 0 },
      ],
    },
    'sal-cerebro': {
      titulo: 'El cerebro y los nervios',
      teoria: [
        'El sistema nervioso tiene una parte central (encéfalo y médula espinal) y una periférica (los nervios que llegan a todo el cuerpo). Sus células, las neuronas, se comunican con señales eléctricas y químicas a través de las sinapsis.',
        'Cada zona del cerebro se especializa: la corteza frontal planea y decide, la occipital procesa la vista, el cerebelo coordina el movimiento y el equilibrio, y el tronco encefálico controla la respiración y el latido.',
        'Los reflejos, como retirar la mano de algo caliente, pasan por la médula espinal sin esperar al cerebro: por eso son tan rápidos. Dormir bien es clave: durante el sueño el cerebro consolida la memoria y se limpia de desechos.',
      ],
      ejemplo: {
        enunciado: 'Tocas una olla caliente y retiras la mano antes de sentir dolor. ¿Por qué?',
        pasos: [{ texto: 'Es un reflejo: la señal va del nervio a la médula espinal y vuelve al músculo.' }, { texto: 'El aviso al cerebro, que produce la sensación de dolor, llega un instante después.' }],
      },
      preguntas: [
        { p: '¿Qué forma el sistema nervioso central?', o: ['El encéfalo y la médula espinal', 'Los nervios de brazos y piernas', 'El corazón y los vasos', 'Los ojos y los oídos'], c: 0 },
        { p: '¿Cómo se llaman las células que transmiten los impulsos nerviosos?', o: ['Neuronas', 'Glóbulos rojos', 'Osteocitos', 'Plaquetas'], c: 0 },
        { p: '¿Cómo se llama la conexión entre dos neuronas?', o: ['Sinapsis', 'Arteria', 'Alvéolo', 'Tendón'], c: 0 },
        { p: '¿Qué parte del encéfalo coordina el equilibrio?', o: ['El cerebelo', 'El lóbulo frontal', 'La hipófisis', 'El tálamo'], c: 0 },
        { p: '¿Qué controla el tronco encefálico?', o: ['La respiración y el latido', 'El lenguaje escrito', 'La visión de colores', 'El olfato'], c: 0 },
        { p: '¿Por qué los reflejos son tan rápidos?', o: ['Porque la señal pasa por la médula sin esperar al cerebro', 'Porque son voluntarios', 'Porque los controla el estómago', 'Porque van por la sangre'], c: 0 },
        { p: '¿Qué lóbulo procesa principalmente la vista?', o: ['El occipital', 'El frontal', 'El temporal', 'El parietal'], c: 0 },
        { p: '¿Qué hace el cerebro durante el sueño, entre otras cosas?', o: ['Consolida la memoria', 'Deja de funcionar por completo', 'Fabrica glóbulos rojos', 'Digiere la cena'], c: 0 },
      ],
    },
    'sal-macros': {
      titulo: 'Los macronutrientes',
      teoria: [
        'Los macronutrientes son lo que comemos en mayor cantidad y nos dan energía: carbohidratos (pan, arroz, fruta), proteínas (carne, huevo, legumbres) y grasas (aceite, frutos secos). La energía se mide en kilocalorías (kcal).',
        'Un gramo de carbohidrato o de proteína aporta unas 4 kcal; un gramo de grasa, unas 9. Por eso los alimentos grasos concentran mucha energía en poco volumen. La fibra, un tipo de carbohidrato, casi no aporta energía pero ayuda a la digestión.',
        'Las proteínas construyen y reparan tejidos; los carbohidratos son el combustible preferido del cerebro y los músculos; las grasas forman membranas y transportan vitaminas. Una dieta equilibrada combina los tres, con más vegetales, legumbres y granos integrales que ultraprocesados.',
      ],
      formula: 'kcal = 4 · carbohidratos + 4 · proteína + 9 · grasa',
      ejemplo: {
        enunciado: 'Un yogur tiene 12 g de carbohidratos, 6 g de proteína y 3 g de grasa. ¿Cuántas kcal aporta?',
        pasos: [{ texto: '$4 · 12 + 4 · 6 + 9 · 3$.' }, { texto: '$48 + 24 + 27 = 99$ kcal.' }],
      },
      preguntas: [
        { p: '¿Cuántas kcal aporta aproximadamente un gramo de grasa?', o: ['9', '4', '7', '1'], c: 0 },
        { p: '¿Cuántas kcal aporta aproximadamente un gramo de proteína?', o: ['4', '9', '2', '12'], c: 0 },
        { p: '¿Cuál es la función principal de las proteínas?', o: ['Construir y reparar tejidos', 'Dar color a la piel', 'Almacenar agua', 'Producir fibra'], c: 0 },
        { p: '¿Cuál de estos alimentos es rico en carbohidratos?', o: ['El arroz', 'El aceite', 'El huevo', 'La mantequilla'], c: 0 },
        { p: '¿Qué aporta la fibra?', o: ['Ayuda a la digestión y casi no da energía', 'Mucha energía rápida', 'Proteína de calidad', 'Vitamina D'], c: 0 },
        { p: '¿Cuál de estos alimentos es una buena fuente de proteína vegetal?', o: ['Las lentejas', 'El azúcar', 'La lechuga', 'El agua'], c: 0 },
        { p: '¿Por qué los frutos secos tienen tantas calorías?', o: ['Porque son ricos en grasa', 'Porque tienen mucha agua', 'Porque tienen fibra', 'Porque son salados'], c: 0 },
        { p: '¿Cuál es el combustible preferido del cerebro?', o: ['La glucosa (carbohidratos)', 'La grasa saturada', 'La proteína', 'La sal'], c: 0 },
      ],
    },
    'sal-imc': {
      titulo: 'Peso, IMC y balance de energía',
      teoria: [
        'El índice de masa corporal relaciona el peso con la estatura: $IMC = peso / talla²$ (kg y metros). En adultos, entre 18.5 y 24.9 se considera peso normal; de 25 a 29.9, sobrepeso; 30 o más, obesidad.',
        'El IMC es una guía rápida, no un diagnóstico: no distingue músculo de grasa, por eso un deportista musculoso puede salir alto. El perímetro de la cintura añade información sobre la grasa abdominal, la más relacionada con el riesgo cardiovascular.',
        'El peso cambia según el balance de energía: si comes más energía de la que gastas, el cuerpo la guarda; si gastas más, usa reservas. Moverse cada día, dormir bien y comer alimentos poco procesados ayudan más que las dietas extremas.',
      ],
      formula: 'IMC = peso (kg) / talla² (m)',
      ejemplo: {
        enunciado: 'Una persona pesa 72 kg y mide 1.75 m. ¿Cuál es su IMC?',
        pasos: [{ texto: '$1.75² = 3.0625$.' }, { texto: '$72 / 3.0625 ≈ 23.5$: peso normal.' }],
      },
      preguntas: [
        { p: '¿Qué relaciona el IMC?', o: ['El peso con la estatura', 'La edad con el pulso', 'La grasa con el agua', 'La altura con la edad'], c: 0 },
        { p: 'En adultos, ¿qué IMC se considera peso normal?', o: ['De 18.5 a 24.9', 'De 10 a 15', 'De 30 a 35', 'Más de 40'], c: 0 },
        { p: 'Un IMC de 27 en un adulto indica…', o: ['Sobrepeso', 'Bajo peso', 'Peso normal', 'Obesidad grave'], c: 0 },
        { p: '¿Cuál es una limitación del IMC?', o: ['No distingue músculo de grasa', 'Solo sirve para niños', 'Necesita un análisis de sangre', 'Cambia cada hora'], c: 0 },
        { p: '¿Qué medida informa sobre la grasa abdominal?', o: ['El perímetro de la cintura', 'La talla de zapato', 'El pulso', 'La temperatura'], c: 0 },
        { p: 'Si comes más energía de la que gastas durante semanas, lo normal es…', o: ['Subir de peso', 'Bajar de peso', 'Quedarte igual siempre', 'Crecer en estatura'], c: 0 },
        { p: '¿Qué ayuda más a un peso saludable a largo plazo?', o: ['Moverse a diario y comer poco procesado', 'Saltarse comidas', 'Dietas de un solo alimento', 'Dormir muy poco'], c: 0 },
        { p: 'Una persona de 60 kg mide 1.60 m. ¿Cuál es su IMC aproximado?', o: ['23.4', '37.5', '18.0', '26.7'], c: 0, x: '$60 / 1.6² = 60 / 2.56 ≈ 23.4$.' },
      ],
    },
    'sal-micros': {
      titulo: 'Vitaminas, minerales y agua',
      teoria: [
        'Los micronutrientes se necesitan en cantidades pequeñas pero son imprescindibles. Las vitaminas regulan procesos: la C ayuda a las defensas y a absorber hierro, la D a fijar el calcio, la A a la vista, la B12 a formar glóbulos rojos.',
        'Los minerales forman estructuras y regulan funciones: el calcio, los huesos; el hierro, la hemoglobina que transporta oxígeno; el sodio y el potasio, el equilibrio de líquidos. El exceso de sal se relaciona con la presión alta.',
        'El agua es más de la mitad del peso corporal. Se pierde al respirar, sudar y orinar, y hay que reponerla; la sed y una orina oscura avisan de que falta. Frutas y verduras variadas aportan casi todos los micronutrientes.',
      ],
      ejemplo: {
        enunciado: '¿Por qué conviene tomar fruta rica en vitamina C con las lentejas?',
        pasos: [{ texto: 'Las lentejas aportan hierro de origen vegetal, que se absorbe con dificultad.' }, { texto: 'La vitamina C mejora esa absorción.' }],
      },
      preguntas: [
        { p: '¿Qué vitamina ayuda a fijar el calcio en los huesos?', o: ['La D', 'La C', 'La K', 'La B1'], c: 0 },
        { p: '¿Qué mineral forma parte de la hemoglobina?', o: ['El hierro', 'El sodio', 'El yodo', 'El flúor'], c: 0 },
        { p: '¿Con qué se relaciona el exceso de sal?', o: ['Con la presión arterial alta', 'Con la miopía', 'Con la caída del pelo', 'Con la falta de sueño'], c: 0 },
        { p: '¿Qué vitamina se produce en la piel con la luz del sol?', o: ['La D', 'La A', 'La C', 'La B12'], c: 0 },
        { p: '¿Qué señal indica que falta agua?', o: ['Sed y orina oscura', 'Orina muy clara', 'Más energía', 'Hambre de dulce'], c: 0 },
        { p: '¿Qué mineral es clave para los huesos y los dientes?', o: ['El calcio', 'El sodio', 'El cobre', 'El hierro'], c: 0 },
        { p: '¿Qué vitamina hay sobre todo en alimentos de origen animal y forma glóbulos rojos?', o: ['La B12', 'La C', 'La E', 'La K'], c: 0 },
        { p: '¿Qué proporción del peso corporal es agua, aproximadamente?', o: ['Más de la mitad', 'Un 10 %', 'Un 90 %', 'Casi nada'], c: 0 },
      ],
    },
    'sal-habitos': {
      titulo: 'Hábitos saludables',
      teoria: [
        'La mayor parte de la salud se juega en lo cotidiano. Para los adultos, la recomendación general es al menos 150 minutos de actividad moderada a la semana (como caminar rápido), más ejercicios de fuerza dos veces por semana, y moverse a menudo en vez de pasar horas sentado.',
        'Dormir entre 7 y 9 horas permite que el cuerpo se repare y la mente consolide lo aprendido. Horarios regulares, poca pantalla antes de acostarse y un cuarto oscuro y fresco ayudan a dormir mejor.',
        'No fumar, limitar el alcohol, cuidar la salud mental y hacerse revisiones periódicas (presión, análisis, cribados según la edad) previenen muchas enfermedades. Los cambios pequeños y constantes funcionan mejor que los drásticos.',
      ],
      ejemplo: {
        enunciado: 'Caminas a paso rápido 30 minutos, 5 días a la semana. ¿Cumples la recomendación de actividad?',
        pasos: [{ texto: '$30 · 5 = 150$ minutos de actividad moderada a la semana.' }, { texto: 'Sí: llegas al mínimo. Suma fuerza dos días para completarla.' }],
      },
      preguntas: [
        { p: '¿Cuánta actividad moderada se recomienda a la semana a un adulto?', o: ['Al menos 150 minutos', '10 minutos', '30 minutos', 'Solo los fines de semana'], c: 0 },
        { p: '¿Cuántas horas de sueño se recomiendan a un adulto?', o: ['Entre 7 y 9', 'Entre 3 y 4', 'Entre 11 y 12', 'Da igual'], c: 0 },
        { p: '¿Qué ayuda a dormir mejor?', o: ['Horarios regulares y poca pantalla antes de dormir', 'Café por la noche', 'Un cuarto con mucha luz', 'Cenar muy tarde y abundante'], c: 0 },
        { p: '¿Cuántas veces por semana se recomiendan ejercicios de fuerza?', o: ['Al menos dos', 'Nunca', 'Una al mes', 'Siete al día'], c: 0 },
        { p: '¿Cuál de estos hábitos previene más enfermedades?', o: ['No fumar', 'Saltarse el desayuno', 'Beber refrescos', 'Dormir con la tele'], c: 0 },
        { p: '¿Para qué sirven las revisiones periódicas?', o: ['Para detectar problemas a tiempo', 'Para no tener que dormir', 'Para sustituir el ejercicio', 'Para nada'], c: 0 },
        { p: '¿Qué tipo de cambio de hábitos suele durar más?', o: ['Pequeño y constante', 'Drástico y de un día para otro', 'Solo en vacaciones', 'El que no se mide'], c: 0 },
        { p: '¿Qué conviene hacer si pasas muchas horas sentado?', o: ['Levantarte y moverte a menudo', 'Sentarte más recto y no moverte', 'Comer más', 'Nada'], c: 0 },
      ],
    },
    'sal-vacunas': {
      titulo: 'Microbios, defensas y vacunas',
      teoria: [
        'Muchas enfermedades las causan microbios: bacterias, virus, hongos y parásitos. Se transmiten por el aire, el contacto, el agua o los alimentos contaminados, o por picaduras. Lavarse las manos es una de las medidas más eficaces para cortar el contagio.',
        'El sistema inmunitario reconoce a los invasores y fabrica anticuerpos; además guarda memoria, por eso a veces una enfermedad no se repite. Los antibióticos sirven contra bacterias, no contra virus como el del resfriado.',
        'Una vacuna enseña al sistema inmunitario a reconocer un microbio sin pasar la enfermedad. Cuando se vacuna la mayoría, el microbio circula menos y protege también a quien no puede vacunarse (inmunidad colectiva). Gracias a la vacunación se erradicó la viruela en 1980.',
      ],
      ejemplo: {
        enunciado: '¿Por qué no sirve tomar antibióticos para un resfriado?',
        pasos: [{ texto: 'El resfriado lo causa un virus.' }, { texto: 'Los antibióticos solo actúan contra bacterias; usarlos sin necesidad además favorece la resistencia de las bacterias.' }],
      },
      preguntas: [
        { p: '¿Contra qué actúan los antibióticos?', o: ['Contra las bacterias', 'Contra los virus', 'Contra las alergias', 'Contra el dolor'], c: 0 },
        { p: '¿Qué fabrica el sistema inmunitario para neutralizar invasores?', o: ['Anticuerpos', 'Hormonas', 'Enzimas digestivas', 'Glucosa'], c: 0 },
        { p: '¿Cómo funciona una vacuna?', o: ['Enseña a las defensas a reconocer un microbio', 'Mata todos los microbios del cuerpo', 'Sustituye a los glóbulos blancos', 'Cura cualquier enfermedad ya avanzada'], c: 0 },
        { p: '¿Qué es la inmunidad colectiva?', o: ['La protección de todos cuando se vacuna la mayoría', 'Una enfermedad contagiosa', 'Un tipo de antibiótico', 'Vacunar solo a los adultos'], c: 0 },
        { p: '¿Qué enfermedad se declaró erradicada en 1980 gracias a las vacunas?', o: ['La viruela', 'La gripe', 'El resfriado', 'La varicela'], c: 0 },
        { p: '¿Cuál es una de las medidas más eficaces para evitar contagios?', o: ['Lavarse las manos', 'Tomar antibióticos por si acaso', 'Dormir con la ventana cerrada', 'Comer picante'], c: 0 },
        { p: '¿Qué causa el resfriado común?', o: ['Un virus', 'Una bacteria', 'El frío por sí solo', 'Un hongo'], c: 0 },
        { p: '¿Qué favorece el mal uso de los antibióticos?', o: ['Que las bacterias se vuelvan resistentes', 'Que los virus desaparezcan', 'Que crezcan los huesos', 'Nada'], c: 0 },
      ],
    },
    'sal-auxilios': {
      titulo: 'Primeros auxilios',
      teoria: [
        'Ante una emergencia, la secuencia es Proteger, Avisar y Socorrer: asegura primero que no haya peligro para ti ni para la víctima, llama al número de emergencias de tu país y después ayuda con lo que sepas hacer.',
        'Si una persona no responde y no respira con normalidad, hay que iniciar la reanimación cardiopulmonar (RCP): compresiones en el centro del pecho, fuertes y rápidas, a 100–120 por minuto. Si sabes hacerlo, alterna 30 compresiones con 2 respiraciones; si no, solo compresiones. Si hay un desfibrilador (DEA), úsalo siguiendo sus instrucciones.',
        'Otras situaciones comunes: ante una hemorragia, presiona la herida con un paño limpio; ante una quemadura leve, agua fresca durante unos 10 a 20 minutos y nada de hielo ni pomadas caseras; ante un atragantamiento con tos, anima a toser, y si no puede respirar, golpes en la espalda y compresiones abdominales.',
      ],
      formula: 'RCP: 30 compresiones + 2 respiraciones · 100–120 por minuto',
      ejemplo: {
        enunciado: 'Encuentras a alguien tirado en la calle. ¿Qué haces primero?',
        pasos: [{ texto: 'Proteger: mira que no haya tráfico u otro peligro.' }, { texto: 'Comprueba si responde y respira, avisa a emergencias y, si no respira con normalidad, empieza la RCP.' }],
      },
      preguntas: [
        { p: '¿Cuál es la secuencia básica ante una emergencia?', o: ['Proteger, avisar y socorrer', 'Socorrer, proteger y avisar', 'Avisar y marcharse', 'Esperar a que llegue alguien'], c: 0 },
        { p: '¿A qué ritmo se hacen las compresiones de la RCP?', o: ['100–120 por minuto', '20–30 por minuto', '200–250 por minuto', 'Una cada 10 segundos'], c: 0 },
        { p: '¿Cuándo se empieza la RCP?', o: ['Si la persona no responde y no respira con normalidad', 'Si le duele la cabeza', 'Si tiene fiebre', 'Si está dormida y respira bien'], c: 0 },
        { p: '¿Qué proporción de compresiones y respiraciones se usa en la RCP de adultos?', o: ['30 y 2', '5 y 1', '15 y 15', '2 y 30'], c: 0 },
        { p: '¿Qué hacer ante una quemadura leve?', o: ['Agua fresca durante unos minutos', 'Poner hielo directo', 'Untar mantequilla', 'Reventar las ampollas'], c: 0 },
        { p: '¿Qué hacer ante una herida que sangra?', o: ['Presionarla con un paño limpio', 'Lavarla con alcohol y dejarla al aire', 'Poner tierra', 'Ignorarla'], c: 0 },
        { p: '¿Para qué sirve un DEA?', o: ['Para dar una descarga que puede restablecer el ritmo del corazón', 'Para medir la fiebre', 'Para inmovilizar fracturas', 'Para dar oxígeno'], c: 0 },
        { p: 'Si alguien se atraganta pero tose con fuerza, ¿qué haces?', o: ['Animarle a seguir tosiendo', 'Darle agua enseguida', 'Tumbarle boca arriba', 'Golpearle el pecho'], c: 0 },
      ],
    },
  },
  guias: {
    cuerpo: {
      intro: 'Cómo está organizado el cuerpo y cómo trabajan juntos sus sistemas: del corazón que bombea al cerebro que coordina.',
      errores: [
        'Pensar en los órganos por separado: casi todo lo que haces pone a trabajar varios sistemas a la vez.',
        'Confundir arterias y venas: las arterias salen del corazón, las venas vuelven a él.',
        'Creer que los reflejos los decide el cerebro: pasan por la médula espinal.',
      ],
      consejo: 'Tómate el pulso en reposo y después de subir unas escaleras: verás la circulación adaptarse en tiempo real.',
    },
    nutricion: {
      intro: 'De qué está hecha la comida y qué hace en el cuerpo: energía, construcción y regulación, y cómo se relaciona con el peso.',
      errores: [
        'Olvidar que la grasa aporta más del doble de energía por gramo que los carbohidratos o la proteína.',
        'Tomar el IMC como un diagnóstico: es una guía que no distingue músculo de grasa.',
        'Pensar que las vitaminas dan energía: regulan procesos, pero no aportan calorías.',
      ],
      consejo: 'Lee la etiqueta de un alimento que comas a menudo y calcula sus kcal con la fórmula de esta unidad.',
    },
    prevencion: {
      intro: 'Lo que más protege la salud: hábitos diarios, defensas y vacunas, y qué hacer en los primeros minutos de una emergencia. Es información general: ante cualquier duda, consulta a un profesional.',
      errores: [
        'Usar antibióticos contra virus como el del resfriado: no sirven y favorecen resistencias.',
        'Poner hielo o remedios caseros en una quemadura: lo correcto es agua fresca.',
        'Empezar a socorrer sin protegerte ni avisar antes a emergencias.',
      ],
      consejo: 'Busca un curso presencial de primeros auxilios y RCP: practicar con un maniquí no se sustituye con la teoría.',
    },
  },
}
