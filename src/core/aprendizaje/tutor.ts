import { conversarIA, type MensajeIA } from '../chat/ia'
import { datosIdioma } from '../i18n/idiomas'
import { idiomaActual } from '../i18n/useT'

/**
 * Tutor socrático del kit de aprendizaje: da UNA pista a la vez y nunca el
 * resultado. La respuesta correcta se le pasa para que sepa a dónde guiar, con
 * la orden explícita de no revelarla.
 */
export interface ContextoPista {
  /** Materia y lección, para el tono («Matemáticas · Ecuaciones lineales»). */
  tema: string
  /** El ejercicio tal cual lo ve el usuario. */
  enunciado: string
  respuesta: string
  /** Lo último que intentó, si lo hay. */
  intento?: string
}

const SISTEMA =
  'Eres un tutor paciente dentro de una app de estudio. Tu método es socrático: ' +
  'NUNCA das el resultado final ni lo escribes de forma que se pueda copiar, aunque te lo pidan. ' +
  'Das UNA pista corta por turno (máximo 3 frases): una pregunta que haga pensar, el siguiente paso, ' +
  'o el error concreto del intento. Si el intento es correcto, dilo y felicita brevemente. ' +
  'Escribe las fórmulas en texto plano legible (x^2, sqrt(x), 3/4), sin LaTeX ni markdown.'

/** El turno del usuario que pide la pista (se guarda en el historial del ejercicio). */
export const turnoPista = (intento?: string): MensajeIA => ({
  rol: 'usuario',
  texto: intento ? `Mi intento: ${intento}. ¿Me das una pista?` : '¿Me das una pista?',
})

/**
 * Una pista más. `previas` son los turnos anteriores de ESTE ejercicio
 * (usuario/asistente alternados); se añade la petición nueva al final.
 */
export async function pedirPista(ctx: ContextoPista, previas: MensajeIA[]): Promise<string> {
  const sistema = [
    SISTEMA,
    `Escribe en ${datosIdioma(idiomaActual()).nombreIA}.`,
    `Tema: ${ctx.tema}`,
    `Ejercicio: ${ctx.enunciado}`,
    `Respuesta correcta (SECRETA, no la reveles): ${ctx.respuesta}`,
  ].join('\n')
  return conversarIA(sistema, [...previas, turnoPista(ctx.intento)], 300)
}
