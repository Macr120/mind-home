import type { ContenidoRuta } from '../../../_shared/aprendizaje/banco'

/**
 * Texto de la ruta de psicología en español (la fuente). Cada idioma aporta su
 * `contenido.<xx>.ts` con la MISMA forma; lo que falte se queda en español.
 * Es divulgación general: no sustituye la atención de un profesional.
 * Lo que va entre `$…$` es notación en texto llano (no LaTeX).
 */
export const CONTENIDO_ES: ContenidoRuta = {
  unidades: {
    mente: 'La mente: atención y memoria',
    desarrollo: 'Desarrollo y personalidad',
    bienestar: 'Emociones y salud mental',
  },
  lecciones: {
    'psi-atencion': {
      titulo: 'Percepción y atención',
      teoria: [
        'Percibir no es grabar la realidad como una cámara: el cerebro interpreta lo que llega a los sentidos usando lo que ya sabe. Por eso existen las ilusiones ópticas y por eso dos personas pueden ver lo mismo de forma distinta.',
        'La atención es limitada: elegimos qué procesar y dejamos fuera casi todo lo demás. En el famoso experimento del gorila invisible, la mitad de quienes contaban pases de balón no vio a una persona disfrazada de gorila cruzando la escena (ceguera por falta de atención).',
        'Hacer varias cosas a la vez («multitarea») en realidad es saltar de una a otra, y cada salto cuesta tiempo y errores. Para concentrarte, reduce las distracciones y trabaja en bloques de una sola tarea.',
      ],
      ejemplo: {
        enunciado: '¿Por qué es peligroso escribir mensajes mientras conduces, aunque «solo sean unos segundos»?',
        pasos: [{ texto: 'La atención es limitada: mientras lees o escribes, dejas de procesar buena parte de lo que pasa en la calle.' }, { texto: 'Volver a la conducción cuesta un tiempo de reacción extra, justo cuando puede hacer falta frenar.' }],
      },
      preguntas: [
        { p: '¿Qué muestra una ilusión óptica?', o: ['Que el cerebro interpreta lo que vemos', 'Que los ojos están mal', 'Que la luz es de colores', 'Que la memoria es perfecta'], c: 0 },
        { p: '¿Qué demostró el experimento del «gorila invisible»?', o: ['Que podemos no ver algo evidente si la atención está en otra cosa', 'Que los gorilas son difíciles de ver', 'Que la vista mejora con la práctica', 'Que todos vemos lo mismo'], c: 0 },
        { p: '¿Qué ocurre en realidad al hacer «multitarea»?', o: ['Saltamos de una tarea a otra, con coste en tiempo y errores', 'Hacemos dos cosas a la vez sin coste', 'Aumenta la concentración', 'Se duplica la memoria'], c: 0 },
        { p: 'La atención es…', o: ['Un recurso limitado', 'Infinita', 'Igual en todos los momentos', 'Lo mismo que la memoria'], c: 0 },
        { p: '¿Qué ayuda a concentrarse?', o: ['Reducir distracciones y hacer una tarea a la vez', 'Tener muchas pestañas abiertas', 'Revisar el móvil cada minuto', 'Dormir menos'], c: 0 },
        { p: 'Percibir es…', o: ['Interpretar la información de los sentidos', 'Grabar la realidad tal cual', 'Recordar el pasado', 'Imaginar el futuro'], c: 0 },
        { p: '¿Cómo se llama no notar algo visible por tener la atención en otra parte?', o: ['Ceguera por falta de atención', 'Daltonismo', 'Miopía', 'Amnesia'], c: 0 },
        { p: '¿Por qué dos personas pueden percibir distinto la misma escena?', o: ['Porque cada cerebro la interpreta con sus experiencias', 'Porque una de las dos miente', 'Porque la luz cambia de color', 'Porque solo una tiene buena vista'], c: 0 },
      ],
    },
    'psi-memoria': {
      titulo: 'Cómo funciona la memoria',
      teoria: [
        'La memoria tiene tres pasos: codificar (que la información entre), almacenar (que se guarde) y recuperar (sacarla cuando hace falta). Fallar en cualquiera de los tres se vive como «olvidar».',
        'La memoria de trabajo sostiene muy pocas cosas a la vez, unas 4 a 7, durante segundos: por eso cuesta recordar un número de teléfono largo y ayuda agruparlo en bloques. La memoria a largo plazo, en cambio, es enorme y dura años.',
        'Hermann Ebbinghaus describió la curva del olvido: lo recién aprendido se pierde muy rápido al principio si no se repasa. Recordar no es reproducir una grabación: reconstruimos, y por eso los recuerdos pueden cambiar o incluso ser falsos.',
      ],
      ejemplo: {
        enunciado: '¿Por qué es más fácil recordar 55 123 4567 que 551234567?',
        pasos: [{ texto: 'La memoria de trabajo retiene pocos elementos a la vez.' }, { texto: 'Agrupar en bloques convierte nueve dígitos en tres «paquetes», que caben mejor.' }],
      },
      preguntas: [
        { p: '¿Cuáles son los tres pasos de la memoria?', o: ['Codificar, almacenar y recuperar', 'Ver, oír y tocar', 'Leer, escribir y contar', 'Dormir, soñar y despertar'], c: 0 },
        { p: '¿Cuántos elementos sostiene aproximadamente la memoria de trabajo?', o: ['Unos 4 a 7', 'Unos 100', 'Uno solo', 'Infinitos'], c: 0 },
        { p: '¿Qué describe la curva del olvido de Ebbinghaus?', o: ['Que olvidamos muy rápido lo nuevo si no lo repasamos', 'Que nunca olvidamos nada', 'Que recordamos mejor con los años', 'Que el olvido es lineal'], c: 0 },
        { p: '¿Por qué ayuda agrupar un número en bloques?', o: ['Porque reduce los elementos que hay que sostener', 'Porque lo hace más largo', 'Porque cambia los dígitos', 'Porque activa la vista'], c: 0 },
        { p: 'Recordar algo es…', o: ['Reconstruirlo, y puede cambiar', 'Reproducir una grabación exacta', 'Imposible tras un año', 'Lo mismo que percibir'], c: 0 },
        { p: '¿Cómo se llama la memoria que dura años y tiene enorme capacidad?', o: ['Memoria a largo plazo', 'Memoria de trabajo', 'Memoria sensorial', 'Memoria RAM'], c: 0 },
        { p: '¿Pueden existir recuerdos falsos?', o: ['Sí, porque la memoria reconstruye', 'No, la memoria es exacta', 'Solo en sueños', 'Solo en niños'], c: 0 },
        { p: 'Si no consigues recordar un nombre que sabes, ¿qué paso falla?', o: ['La recuperación', 'La codificación', 'La percepción', 'La atención'], c: 0, x: 'El dato está guardado, pero no logras sacarlo: es el típico «lo tengo en la punta de la lengua».' },
      ],
    },
    'psi-aprender': {
      titulo: 'Cómo aprender mejor',
      teoria: [
        'Releer y subrayar dan sensación de dominio pero ayudan poco. Lo que más funciona es la práctica de recuperación: cerrar el libro e intentar recordar, o responder preguntas, como en estas rondas.',
        'El repaso espaciado aprovecha la curva del olvido: repasar justo cuando empiezas a olvidar, con intervalos cada vez más largos (1 día, 2, 4, 8…), fija lo aprendido con menos esfuerzo total. Es lo que hace el «Repaso de hoy» de esta app.',
        'Ayuda también intercalar temas en vez de estudiar uno solo seguido, explicar lo aprendido con tus palabras y dormir bien: durante el sueño se consolida la memoria. Equivocarse al practicar no es un fracaso: es parte de aprender.',
      ],
      formula: 'repaso n = 1 + 2 + 4 + … (n intervalos)',
      ejemplo: {
        enunciado: 'Estudias hoy y repasas con intervalos que se duplican: 1, 2, 4 días. ¿Qué día cae el tercer repaso?',
        pasos: [{ texto: 'Suma los intervalos: $1 + 2 + 4$.' }, { texto: 'El tercer repaso cae $7$ días después de estudiar.' }],
      },
      preguntas: [
        { p: '¿Qué técnica de estudio ha demostrado funcionar mejor?', o: ['La práctica de recuperación', 'Releer muchas veces', 'Subrayar todo', 'Copiar el texto'], c: 0 },
        { p: '¿Qué es el repaso espaciado?', o: ['Repasar con intervalos cada vez más largos', 'Estudiar todo la noche anterior', 'Repasar cada hora', 'No repasar nunca'], c: 0 },
        { p: '¿Por qué releer da una falsa sensación de dominio?', o: ['Porque reconocer no es lo mismo que recordar', 'Porque cansa la vista', 'Porque el texto cambia', 'Porque es muy lento'], c: 0 },
        { p: '¿Qué aporta dormir bien al aprendizaje?', o: ['Consolida la memoria', 'Borra lo aprendido', 'Nada', 'Solo descanso físico'], c: 0 },
        { p: '¿Qué es intercalar al estudiar?', o: ['Mezclar temas o tipos de problema', 'Estudiar un solo tema por semana', 'Estudiar con música', 'Tomar notas a mano'], c: 0 },
        { p: '¿Qué papel tienen los errores al practicar?', o: ['Son parte del aprendizaje', 'Demuestran que no sirves', 'Hay que evitarlos siempre', 'No importan nada'], c: 0 },
        { p: 'Con intervalos de 1, 2 y 4 días, ¿cuándo cae el tercer repaso?', o: ['A los 7 días', 'A los 4 días', 'A los 3 días', 'A los 8 días'], c: 0 },
        { p: '¿Qué ayuda a comprender y retener un tema?', o: ['Explicarlo con tus propias palabras', 'Memorizarlo sin entenderlo', 'Leerlo en voz baja una vez', 'Mirarlo de reojo'], c: 0 },
      ],
    },
    'psi-infancia': {
      titulo: 'El desarrollo en la infancia',
      teoria: [
        'Jean Piaget propuso que los niños construyen su pensamiento por etapas: sensoriomotora (0–2 años, aprenden con los sentidos y el movimiento), preoperacional (2–7, lenguaje y juego simbólico), operaciones concretas (7–11, lógica con objetos reales) y operaciones formales (desde los 12, pensamiento abstracto).',
        'Un hito de la primera etapa es la permanencia del objeto: entender que algo sigue existiendo aunque no se vea. Lev Vygotski destacó el papel de los demás: con la ayuda adecuada, un niño logra lo que aún no podría solo (zona de desarrollo próximo).',
        'El apego, el vínculo con quienes lo cuidan, da al niño una base segura desde la que explorar. El juego no es perder el tiempo: es la forma en que los niños ensayan habilidades físicas, sociales y de lenguaje.',
      ],
      ejemplo: {
        enunciado: 'Un bebé de 5 meses deja de buscar un juguete cuando lo tapas con una manta. ¿Qué indica?',
        pasos: [{ texto: 'Todavía no ha desarrollado la permanencia del objeto.' }, { texto: 'Hacia el final del primer año empezará a levantar la manta para buscarlo.' }],
      },
      preguntas: [
        { p: '¿Quién propuso las etapas del desarrollo cognitivo?', o: ['Jean Piaget', 'Sigmund Freud', 'Iván Pávlov', 'Carl Rogers'], c: 0 },
        { p: '¿Qué es la permanencia del objeto?', o: ['Entender que algo existe aunque no se vea', 'Recordar todos los juguetes', 'No soltar los objetos', 'Saber contar objetos'], c: 0 },
        { p: '¿En qué etapa aparece el pensamiento abstracto, según Piaget?', o: ['Operaciones formales', 'Sensoriomotora', 'Preoperacional', 'Operaciones concretas'], c: 0 },
        { p: '¿Qué es la zona de desarrollo próximo de Vygotski?', o: ['Lo que un niño logra con ayuda y aún no solo', 'La zona del cerebro que crece', 'La edad de entrar a la escuela', 'El lugar donde juega'], c: 0 },
        { p: '¿Qué aporta el apego seguro?', o: ['Una base segura desde la que explorar', 'Dependencia para siempre', 'Miedo a los extraños', 'Nada importante'], c: 0 },
        { p: '¿Qué función tiene el juego en la infancia?', o: ['Ensayar habilidades físicas, sociales y de lenguaje', 'Solo entretener', 'Perder el tiempo', 'Sustituir al sueño'], c: 0 },
        { p: '¿Qué caracteriza la etapa sensoriomotora (0–2 años)?', o: ['Aprender con los sentidos y el movimiento', 'Razonar con hipótesis', 'Leer y escribir', 'Hacer operaciones con números'], c: 0 },
        { p: '¿Qué destacó Vygotski en el desarrollo?', o: ['El papel de los demás y la cultura', 'Solo la genética', 'Solo la alimentación', 'El orden de nacimiento'], c: 0 },
      ],
    },
    'psi-personalidad': {
      titulo: 'La personalidad',
      teoria: [
        'La personalidad es el patrón relativamente estable de pensar, sentir y actuar de una persona. El modelo más usado en investigación es el de los «Cinco Grandes»: apertura a la experiencia, responsabilidad, extraversión, amabilidad y neuroticismo (inestabilidad emocional).',
        'Cada rasgo es un continuo, no una caja: casi todos estamos en algún punto intermedio. La personalidad surge de la mezcla de genética y experiencia, y aunque es bastante estable, cambia poco a poco a lo largo de la vida.',
        'Los tests populares que te clasifican en «tipos» cerrados tienen poca base científica. Y el contexto pesa: alguien reservado en una fiesta puede ser muy hablador con sus amigos.',
      ],
      ejemplo: {
        enunciado: 'Una persona disfruta probando comidas nuevas, viajando y con el arte. ¿En qué rasgo puntúa alto?',
        pasos: [{ texto: 'Le atrae lo nuevo y lo diferente.' }, { texto: 'Eso es apertura a la experiencia, uno de los Cinco Grandes.' }],
      },
      preguntas: [
        { p: '¿Cuál es el modelo de personalidad más usado en investigación?', o: ['Los Cinco Grandes', 'Los signos del zodiaco', 'Los cuatro humores', 'Los tipos sanguíneos'], c: 0 },
        { p: '¿Cuál de estos NO es uno de los Cinco Grandes?', o: ['Inteligencia', 'Extraversión', 'Amabilidad', 'Responsabilidad'], c: 0 },
        { p: '¿Qué mide el neuroticismo?', o: ['La tendencia a la inestabilidad emocional', 'La inteligencia', 'La fuerza física', 'La creatividad'], c: 0 },
        { p: 'Los rasgos de personalidad son…', o: ['Continuos: casi todos estamos en un punto intermedio', 'Cajas cerradas', 'Iguales en todos', 'Imposibles de medir'], c: 0 },
        { p: '¿De dónde surge la personalidad?', o: ['De la mezcla de genética y experiencia', 'Solo de la genética', 'Solo de la educación', 'Del mes de nacimiento'], c: 0 },
        { p: '¿Cambia la personalidad con los años?', o: ['Poco a poco, sí', 'Nunca', 'Cada semana', 'Solo en la infancia'], c: 0 },
        { p: 'Alguien organizado, puntual y constante puntúa alto en…', o: ['Responsabilidad', 'Neuroticismo', 'Extraversión', 'Apertura'], c: 0 },
        { p: '¿Qué base científica tienen los tests que clasifican en «tipos» cerrados?', o: ['Poca', 'Total', 'La misma que un análisis de sangre', 'Ninguna diferencia con los Cinco Grandes'], c: 0 },
      ],
    },
    'psi-social': {
      titulo: 'La mente en grupo',
      teoria: [
        'La psicología social estudia cómo los demás influyen en lo que pensamos y hacemos. En los experimentos de Solomon Asch, muchas personas daban una respuesta claramente errónea sobre la longitud de unas líneas solo porque el grupo la daba (conformidad).',
        'En los años 60, Stanley Milgram mostró que mucha gente obedecía órdenes de una autoridad aunque creyera estar dañando a otro. El efecto espectador explica que, cuantas más personas presencian una emergencia, menos probable es que alguien ayude: cada uno espera que actúe otro.',
        'Nuestro pensamiento tiene atajos con sesgos: el sesgo de confirmación nos hace buscar lo que confirma lo que ya creemos, y el error de atribución nos lleva a culpar al carácter de otros y a las circunstancias en nuestro caso. Conocerlos ayuda a corregirlos.',
      ],
      ejemplo: {
        enunciado: 'Alguien se desmaya en una calle llena de gente y nadie se acerca. ¿Qué lo explica y qué hacer?',
        pasos: [{ texto: 'Es el efecto espectador: la responsabilidad se diluye entre muchos.' }, { texto: 'Para romperlo, actúa y pide ayuda a una persona concreta: «Tú, el de la camisa azul, llama a emergencias».' }],
      },
      preguntas: [
        { p: '¿Qué demostraron los experimentos de Asch?', o: ['La presión del grupo puede hacernos responder algo erróneo', 'Que la vista falla en grupo', 'Que las líneas engañan', 'Que la gente siempre dice la verdad'], c: 0 },
        { p: '¿Qué estudió Milgram?', o: ['La obediencia a la autoridad', 'La memoria de los niños', 'Los sueños', 'La percepción del color'], c: 0 },
        { p: '¿Qué es el efecto espectador?', o: ['Cuantos más testigos, menos probable que alguien ayude', 'Ver mejor en grupo', 'Aplaudir en el teatro', 'Imitar a los actores'], c: 0 },
        { p: '¿Qué es el sesgo de confirmación?', o: ['Buscar lo que confirma lo que ya creemos', 'Confirmar una cita médica', 'Dudar de todo', 'Recordar todo con exactitud'], c: 0 },
        { p: '¿Qué es la conformidad?', o: ['Ajustar lo que hacemos o decimos al grupo', 'Estar de buen humor', 'Llevar la contraria', 'Firmar un contrato'], c: 0 },
        { p: '¿Cómo romper el efecto espectador en una emergencia?', o: ['Dar instrucciones a una persona concreta', 'Esperar a que otro actúe', 'Grabar con el móvil', 'Irse rápido'], c: 0 },
        { p: 'El error de atribución nos lleva a…', o: ['Culpar al carácter de otros y a las circunstancias en lo nuestro', 'Culparnos siempre a nosotros', 'No juzgar nunca', 'Recordar mal las fechas'], c: 0 },
        { p: '¿Para qué sirve conocer los sesgos?', o: ['Para detectarlos y corregirlos', 'Para eliminarlos por completo', 'No sirve de nada', 'Para manipular a todos'], c: 0 },
      ],
    },
    'psi-emociones': {
      titulo: 'Las emociones',
      teoria: [
        'Las emociones son reacciones rápidas que preparan el cuerpo para actuar: el miedo para huir o protegerse, la ira para defender límites, la tristeza para pedir apoyo y aceptar una pérdida, la alegría para acercarnos a lo que nos hace bien. Todas cumplen una función.',
        'Paul Ekman encontró emociones básicas (alegría, tristeza, miedo, ira, asco y sorpresa) que se reconocen en las caras en culturas muy diferentes. La emoción incluye cambios en el cuerpo (pulso, respiración), una forma de pensar y un impulso a hacer algo.',
        'Regular una emoción no es reprimirla: es ponerle nombre, entender qué la provoca y elegir qué hacer con ella. Respirar despacio, cambiar la forma de ver la situación (reinterpretar) y hablar con alguien son estrategias que funcionan.',
      ],
      ejemplo: {
        enunciado: 'Te enfadas mucho porque un amigo llegó tarde. ¿Cómo podrías regular esa ira?',
        pasos: [{ texto: 'Nómbrala y respira despacio: bajar la activación ayuda a pensar.' }, { texto: 'Reinterpreta (¿pudo tener un imprevisto?) y luego dile con calma cómo te sentiste.' }],
      },
      preguntas: [
        { p: '¿Para qué sirven las emociones?', o: ['Preparan el cuerpo y la mente para actuar', 'Para nada', 'Solo para molestar', 'Para dormir mejor'], c: 0 },
        { p: '¿Cuál de estas es una emoción básica según Ekman?', o: ['El asco', 'La nostalgia', 'El orgullo nacional', 'El aburrimiento'], c: 0 },
        { p: '¿Qué encontró Ekman sobre las expresiones faciales?', o: ['Algunas se reconocen en culturas muy distintas', 'Cada país tiene caras distintas', 'Nadie reconoce emociones ajenas', 'Solo las reconocen los adultos'], c: 0 },
        { p: 'Regular una emoción es…', o: ['Nombrarla, entenderla y elegir qué hacer', 'Reprimirla siempre', 'Dejar que decida por ti', 'Fingir que no existe'], c: 0 },
        { p: '¿Qué función cumple la tristeza?', o: ['Pedir apoyo y aceptar una pérdida', 'Ninguna', 'Atacar a otros', 'Huir del peligro'], c: 0 },
        { p: '¿Qué es reinterpretar una situación?', o: ['Verla desde otro ángulo para cambiar cómo te sientes', 'Olvidarla', 'Contarla a todos', 'Exagerarla'], c: 0 },
        { p: '¿Qué ayuda a bajar una emoción muy intensa?', o: ['Respirar despacio', 'Gritar más fuerte', 'Tomar decisiones rápido', 'Aguantar sin respirar'], c: 0 },
        { p: '¿Qué incluye una emoción?', o: ['Cambios en el cuerpo, en el pensamiento y un impulso a actuar', 'Solo un pensamiento', 'Solo un gesto', 'Solo un recuerdo'], c: 0 },
      ],
    },
    'psi-estres': {
      titulo: 'Estrés y ansiedad',
      teoria: [
        'El estrés es la respuesta del cuerpo ante una exigencia: sube la adrenalina y el cortisol, el corazón se acelera y la mente se pone alerta. En dosis cortas ayuda a rendir; cuando es intenso y se prolonga, desgasta el sueño, el ánimo, la digestión y las defensas.',
        'La ansiedad es una preocupación o un miedo anticipado ante algo que podría pasar. Es normal sentirla a veces; se vuelve un problema cuando es desproporcionada, dura semanas e interfiere con la vida diaria.',
        'Lo que más ayuda: dormir bien, hacer ejercicio, respirar despacio, dividir los problemas en pasos pequeños, hablar con alguien de confianza y limitar el café y las pantallas. Evitar siempre lo que da miedo alivia un momento pero hace crecer la ansiedad a la larga.',
      ],
      ejemplo: {
        enunciado: 'Tienes un examen en una semana y no puedes dormir pensando en él. ¿Qué podrías hacer?',
        pasos: [{ texto: 'Convierte la preocupación en un plan: divide el temario en partes y asigna una a cada día.' }, { texto: 'Cuida el sueño y el ejercicio, y practica respiración lenta antes de acostarte.' }],
      },
      preguntas: [
        { p: '¿Qué hormonas suben con el estrés?', o: ['La adrenalina y el cortisol', 'La insulina y la melatonina', 'La vitamina D', 'Ninguna'], c: 0 },
        { p: '¿Es siempre malo el estrés?', o: ['No: en dosis cortas ayuda a rendir', 'Sí, siempre', 'Solo por la mañana', 'Solo en niños'], c: 0 },
        { p: '¿Qué es la ansiedad?', o: ['Preocupación o miedo anticipado ante algo que podría pasar', 'Un tipo de alergia', 'Falta de vitaminas', 'Una emoción de alegría'], c: 0 },
        { p: '¿Cuándo la ansiedad se vuelve un problema?', o: ['Cuando es desproporcionada, dura e interfiere con la vida', 'Cuando aparece una vez', 'Nunca', 'Cuando hace frío'], c: 0 },
        { p: '¿Qué efecto tiene evitar siempre lo que da miedo?', o: ['Alivia un momento pero aumenta la ansiedad a la larga', 'Cura la ansiedad', 'No tiene efecto', 'Mejora el sueño'], c: 0 },
        { p: '¿Qué ayuda a manejar el estrés?', o: ['Dormir bien, hacer ejercicio y dividir los problemas', 'Tomar más café', 'Aislarse de todos', 'Trabajar sin descanso'], c: 0 },
        { p: '¿Qué puede desgastar el estrés crónico?', o: ['El sueño, el ánimo y las defensas', 'Solo el pelo', 'Nada', 'Solo la vista'], c: 0 },
        { p: '¿Cómo transformar una preocupación en algo útil?', o: ['Convertirla en un plan de pasos pequeños', 'Darle vueltas toda la noche', 'Ignorar el problema', 'Esperar a que se resuelva solo'], c: 0 },
      ],
    },
    'psi-ayuda': {
      titulo: 'Salud mental y pedir ayuda',
      teoria: [
        'La salud mental es parte de la salud: no es solo no tener un trastorno, sino poder afrontar el estrés, trabajar, relacionarse y disfrutar. A lo largo de la vida, una de cada cuatro personas tiene algún problema de salud mental; la depresión y los trastornos de ansiedad son los más comunes.',
        'La depresión no es «estar triste un día»: es un ánimo bajo o la pérdida del interés que duran semanas, con cambios en el sueño, el apetito y la energía. Tiene tratamiento: la psicoterapia (como la terapia cognitivo-conductual) y, en algunos casos, medicación indicada por un profesional.',
        'Pedir ayuda es un acto de fuerza, no de debilidad. Si alguien habla de hacerse daño o de no querer vivir, tómalo en serio: escucha sin juzgar, no lo dejes solo y busca ayuda profesional o el número de emergencias de tu país. Si eres tú quien se siente así, cuéntaselo hoy a alguien de confianza.',
      ],
      ejemplo: {
        enunciado: 'Una amiga lleva semanas sin ganas de nada, duerme mal y ha dejado sus aficiones. ¿Qué puedes hacer?',
        pasos: [{ texto: 'Dile lo que has notado, con cariño, y escúchala sin juzgar ni dar sermones.' }, { texto: 'Anímala a hablar con un profesional y ofrécete a acompañarla a buscar ayuda.' }],
      },
      preguntas: [
        { p: '¿Qué es la salud mental?', o: ['Poder afrontar el estrés, relacionarse y disfrutar, no solo no tener un trastorno', 'No llorar nunca', 'Estar feliz siempre', 'Tener mucha memoria'], c: 0 },
        { p: '¿Cuáles son los problemas de salud mental más comunes?', o: ['La depresión y los trastornos de ansiedad', 'La amnesia total', 'Las fobias a los colores', 'Ninguno es común'], c: 0 },
        { p: '¿Qué diferencia la depresión de un día triste?', o: ['Dura semanas y afecta el sueño, el apetito y la energía', 'Nada, es lo mismo', 'Que solo dura una hora', 'Que siempre se nota en la cara'], c: 0 },
        { p: '¿Tiene tratamiento la depresión?', o: ['Sí: psicoterapia y, a veces, medicación', 'No, nunca', 'Solo con fuerza de voluntad', 'Solo con vacaciones'], c: 0 },
        { p: '¿Qué hacer si alguien dice que quiere hacerse daño?', o: ['Tomarlo en serio, no dejarlo solo y buscar ayuda profesional', 'Cambiar de tema', 'Pensar que exagera', 'Guardar el secreto'], c: 0 },
        { p: 'Pedir ayuda psicológica es…', o: ['Un acto de fuerza y de cuidado', 'Un signo de debilidad', 'Solo para casos extremos', 'Inútil'], c: 0 },
        { p: '¿Cómo acompañar a alguien que lo está pasando mal?', o: ['Escuchar sin juzgar y animarle a buscar ayuda', 'Decirle que no es para tanto', 'Darle muchos consejos sin escuchar', 'Evitarle'], c: 0 },
        { p: '¿Cuántas personas tienen algún problema de salud mental a lo largo de su vida, aproximadamente?', o: ['Una de cada cuatro', 'Una de cada mil', 'Ninguna', 'Todas siempre'], c: 0 },
      ],
    },
  },
  guias: {
    mente: {
      intro: 'Cómo percibimos, prestamos atención y recordamos, y cómo usarlo para aprender mejor: la psicología más útil para estudiar.',
      errores: [
        'Creer que vemos la realidad tal cual: el cerebro interpreta lo que percibe.',
        'Confiar en releer y subrayar: practicar el recuerdo funciona mucho mejor.',
        'Pensar que la memoria graba como una cámara: reconstruye, y puede equivocarse.',
      ],
      consejo: 'Al terminar una lección, cierra la teoría e intenta explicarla en voz alta: eso es práctica de recuperación.',
    },
    desarrollo: {
      intro: 'Cómo se construye el pensamiento en la infancia, qué es la personalidad y cómo nos influyen los demás.',
      errores: [
        'Ver los rasgos de personalidad como cajas: son continuos y cambian poco a poco.',
        'Creer que uno no se dejaría influir por el grupo: los experimentos muestran lo contrario.',
        'Pensar que el juego infantil es perder el tiempo: es como los niños aprenden.',
      ],
      consejo: 'La próxima vez que juzgues a alguien, pregúntate qué circunstancias podrían explicar lo que hizo.',
    },
    bienestar: {
      intro: 'Qué son las emociones, el estrés y la ansiedad, cómo manejarlos y cuándo pedir ayuda. Es información general: no sustituye la atención de un profesional.',
      errores: [
        'Confundir regular una emoción con reprimirla.',
        'Evitar siempre lo que da miedo: alivia un rato, pero agranda la ansiedad.',
        'Pensar que pedir ayuda es de débiles: es una forma de cuidarse.',
      ],
      consejo: 'Si tú o alguien cercano lo está pasando mal, hablarlo hoy con una persona de confianza o un profesional es el primer paso.',
    },
  },
}
