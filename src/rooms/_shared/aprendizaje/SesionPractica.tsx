import { useRef, useState } from 'react'
import { iaActiva, type MensajeIA } from '../../../core/chat/ia'
import type { OperacionIA } from '../../../core/cuenta/catalogoIA'
import { MEDALLAS_APRENDER, aprobada, medallasDe, puntosRespuesta } from '../../../core/aprendizaje/juego'
import type { ResultadoLeccion, Ronda } from '../../../core/aprendizaje/progreso'
import type { TextoI18n } from '../../../core/aprendizaje/tipos'
import { pedirPista, turnoPista } from '../../../core/aprendizaje/tutor'
import { useT } from '../../../core/i18n/useT'
import { Creditos } from '../../../core/ui/Creditos'
import { Icono } from '../../../core/ui/iconos/Icono'
import { BotonPrimario, BotonSecundario, Spinner, TARJETA } from '../ui'
import type { EjercicioRonda, EntradaRespuesta, PintaTex } from './tipos'

type Fase = 'responder' | 'bien' | 'mal'

const ahora = () => Date.now()

/**
 * Una ronda de práctica. No sabe de ninguna materia: el cuarto le da los
 * ejercicios, el campo de respuesta, quién corrige y quién pinta fórmulas.
 *
 * «Ver pasos» y la pista del tutor cuentan como ayuda (medalla «Sin ayuda»),
 * pero NO restan: pedir ayuda es parte de aprender.
 */
export function SesionPractica({
  ejercicios,
  ambito,
  pilarId,
  leccionId,
  tema,
  Tex,
  Entrada,
  verificar,
  color,
  opTutor,
  onGuardar,
  onOtra,
  onSalir,
}: {
  ejercicios: EjercicioRonda[]
  ambito: string
  pilarId: string
  /** La lección, o 'repaso'. */
  leccionId: string
  /** Para el tutor: «Matemáticas · Ecuaciones lineales». */
  tema: string
  Tex: PintaTex
  Entrada: EntradaRespuesta
  verificar: (e: EjercicioRonda, valor: string) => Promise<boolean>
  color: string
  opTutor?: OperacionIA
  onGuardar: (r: Ronda) => Promise<void>
  onOtra: () => void
  onSalir: () => void
}) {
  const t = useT()
  const tx = (x: TextoI18n) => t(x.clave, x.es, x.vars)
  const [i, setI] = useState(0)
  const [valor, setValor] = useState('')
  const [fase, setFase] = useState<Fase>('responder')
  const [combo, setCombo] = useState(0)
  const [comboMax, setComboMax] = useState(0)
  const [puntos, setPuntos] = useState(0)
  const [aciertos, setAciertos] = useState<boolean[]>([])
  const [ayudas, setAyudas] = useState(0)
  const [pistasIA, setPistasIA] = useState(0)
  const [verPasos, setVerPasos] = useState(false)
  const [charla, setCharla] = useState<MensajeIA[]>([])
  const [pensando, setPensando] = useState(false)
  const [errorIA, setErrorIA] = useState<string | null>(null)
  const [comprobando, setComprobando] = useState(false)
  const [final, setFinal] = useState<{ medallas: string[]; segundos: number } | null>(null)
  const [inicio] = useState(ahora)
  const ayudoAqui = useRef(false)

  const actual = ejercicios[i]
  const ej = actual?.ejercicio

  async function comprobar() {
    if (!actual || fase !== 'responder' || !valor.trim()) return
    setComprobando(true)
    const ok = await verificar(actual, valor).catch(() => false)
    setComprobando(false)
    setAciertos((a) => [...a, ok])
    if (ok) {
      const c = combo + 1
      setCombo(c)
      setComboMax((m) => Math.max(m, c))
      setPuntos((p) => p + puntosRespuesta(c - 1))
      setFase('bien')
    } else {
      setCombo(0)
      setFase('mal')
      setVerPasos(true)
    }
  }

  async function siguiente() {
    if (i + 1 < ejercicios.length) {
      setI(i + 1)
      setValor('')
      setFase('responder')
      setVerPasos(false)
      setCharla([])
      setErrorIA(null)
      ayudoAqui.current = false
      return
    }
    // Fin de la ronda: se guarda UNA vez, desde el evento (no desde un efecto).
    const segundos = Math.round((ahora() - inicio) / 1000)
    const preguntas = ejercicios.length
    const total = aciertos.filter(Boolean).length
    const medallas = medallasDe({ preguntas, aciertos: total, comboMax, segundos, pistas: ayudas })
    const porLeccion = new Map<string, ResultadoLeccion>()
    ejercicios.forEach((e, k) => {
      const r = porLeccion.get(e.leccionId) ?? { leccionId: e.leccionId, temaPilar: e.temaPilar, preguntas: 0, aciertos: 0 }
      r.preguntas++
      if (aciertos[k]) r.aciertos++
      porLeccion.set(e.leccionId, r)
    })
    setFinal({ medallas, segundos })
    await onGuardar({
      ambito,
      pilarId,
      leccionId,
      porLeccion: [...porLeccion.values()],
      comboMax,
      puntos,
      segundos,
      medallas,
      pistasIA,
    })
  }

  function contarAyuda() {
    if (ayudoAqui.current) return
    ayudoAqui.current = true
    setAyudas((n) => n + 1)
  }

  async function pista() {
    if (!actual || !ej || pensando) return
    contarAyuda()
    setPensando(true)
    setErrorIA(null)
    const intento = valor.trim() || undefined
    try {
      // En opción múltiple el tutor necesita ver las opciones, y la respuesta
      // como texto: el índice («2») no le dice nada; el intento, igual.
      const ops = ej.tipo === 'opcion' ? (ej.opciones ?? []) : null
      const enunciado = `${tx(ej.pregunta)} ${ej.tex ?? ''} ${ops ? ops.map((o, k) => `(${k + 1}) ${o}`).join(' ') : ''}`.trim()
      const resp = await pedirPista(
        {
          tema,
          enunciado,
          respuesta: ops ? (ops[Number(ej.respuesta)] ?? ej.respuesta) : ej.respuesta,
          intento: ops && intento ? (ops[Number(intento)] ?? intento) : intento,
        },
        charla,
      )
      setCharla((c) => [...c, turnoPista(intento), { rol: 'asistente', texto: resp }])
      setPistasIA((n) => n + 1)
    } catch (e) {
      setErrorIA(e instanceof Error ? e.message : String(e))
    } finally {
      setPensando(false)
    }
  }

  if (final) {
    const preguntas = ejercicios.length
    const total = aciertos.filter(Boolean).length
    const ok = aprobada(total, preguntas)
    return (
      <div className={`${TARJETA} space-y-4 text-center`}>
        <div className={`mx-auto grid size-14 place-items-center rounded-full text-2xl ${ok ? '' : 'bg-white/10'}`} style={ok ? { background: color } : undefined}>
          <Icono nombre={ok ? 'trofeo' : 'repetir'} />
        </div>
        <div>
          <div className="text-lg font-semibold">
            {ok ? t('aprender.fin.aprobada', '¡Lección aprobada!') : t('aprender.fin.casi', 'Sigue practicando')}
          </div>
          <div className="text-sm text-white/60">
            {t('aprender.fin.resumen', '{n} de {total} correctas · {pts} puntos', { n: total, total: preguntas, pts: puntos })}
          </div>
          {!ok && (
            <div className="mt-1 text-xs text-white/45">
              {t('aprender.fin.meta', 'Se aprueba con 6 de 8. Lo fallado vuelve en la próxima ronda.')}
            </div>
          )}
        </div>
        {final.medallas.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {MEDALLAS_APRENDER.filter((m) => final.medallas.includes(m.id)).map((m) => (
              <span key={m.id} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs">
                <Icono nombre={m.icono} /> {t(m.clave, m.es)}
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          <BotonPrimario color={color} onClick={onOtra}>
            <Icono nombre="repetir" /> {t('aprender.fin.otra', 'Otra ronda')}
          </BotonPrimario>
          <BotonSecundario onClick={onSalir}>{t('aprender.volver', 'Volver a la ruta')}</BotonSecundario>
        </div>
      </div>
    )
  }

  if (!actual || !ej) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onSalir}
          aria-label={t('aprender.salir', 'Salir de la práctica')}
          title={t('aprender.salir', 'Salir de la práctica')}
          className="grid size-8 place-items-center rounded-lg text-white/70 transition hover:bg-white/10"
        >
          <Icono nombre="cerrar" />
        </button>
        <div className="flex flex-1 gap-1">
          {ejercicios.map((_, k) => {
            // Clases y no rgba(): el modo claro remapea las utilidades de Tailwind.
            const hecho = k < aciertos.length
            const clase = hecho ? (aciertos[k] ? '' : 'bg-red-400/70') : k === i ? 'bg-white/35' : 'bg-white/10'
            return <span key={k} className={`h-1.5 flex-1 rounded-full ${clase}`} style={hecho && aciertos[k] ? { background: color } : undefined} />
          })}
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-white/70">
          {combo >= 3 && (
            <span className="me-2 inline-flex items-center gap-0.5" style={{ color }}>
              <Icono nombre="racha" />×{combo}
            </span>
          )}
          {puntos} {t('aprender.pts', 'pts')}
        </span>
      </div>

      <div className={`${TARJETA} space-y-3`}>
        <div className="text-sm text-white/80">{tx(ej.pregunta)}</div>
        {ej.tex && (
          <div className="overflow-x-auto py-1 text-center text-lg">
            <Tex tex={ej.tex} bloque />
          </div>
        )}
        <Entrada ejercicio={ej} valor={valor} onValor={setValor} onEnviar={() => void comprobar()} deshabilitado={fase !== 'responder'} />

        {fase === 'bien' && (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-400/15 px-3 py-2 text-sm font-semibold text-emerald-300">
            <Icono nombre="confirmar" /> {t('aprender.bien', '¡Correcto!')}
          </div>
        )}
        {fase === 'mal' && (
          <div className="space-y-1 rounded-lg bg-red-400/10 px-3 py-2 text-sm">
            <div className="font-semibold text-red-300">{t('aprender.mal', 'No es correcto')}</div>
            <div className="text-white/75">
              {t('aprender.respuestaEra', 'La respuesta es:')} <Tex tex={ej.respuestaTex} />
            </div>
          </div>
        )}

        {verPasos && ej.pasos.length > 0 && (
          <ol className="space-y-1.5 border-s-2 ps-3 text-sm text-white/75" style={{ borderColor: color }}>
            {ej.pasos.map((p, k) => (
              <li key={k}>
                {p.texto && <span>{tx(p.texto)} </span>}
                {p.tex && <Tex tex={p.tex} />}
              </li>
            ))}
          </ol>
        )}

        {charla
          .filter((m) => m.rol === 'asistente')
          .map((m, k) => (
            <div key={k} className="flex gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm text-white/80">
              <Icono nombre="pista" />
              <span className="whitespace-pre-wrap">{m.texto}</span>
            </div>
          ))}
        {errorIA && <div className="text-xs text-red-300">{errorIA}</div>}

        <div className="flex flex-wrap items-center gap-2">
          {fase === 'responder' ? (
            <>
              <BotonPrimario color={color} onClick={() => void comprobar()} disabled={!valor.trim() || comprobando}>
                {comprobando ? <Spinner /> : <Icono nombre="confirmar" />} {t('aprender.comprobar', 'Comprobar')}
              </BotonPrimario>
              {iaActiva() && (
                <BotonSecundario onClick={() => void pista()} disabled={pensando}>
                  {pensando ? <Spinner /> : <Icono nombre="pista" />} {t('aprender.pista', 'Pedir pista')}
                  {opTutor && <Creditos op={opTutor} />}
                </BotonSecundario>
              )}
              {ej.pasos.length > 0 && !verPasos && (
                <BotonSecundario
                  onClick={() => {
                    contarAyuda()
                    setVerPasos(true)
                  }}
                >
                  <Icono nombre="cuaderno" /> {t('aprender.verPasos', 'Ver pasos')}
                </BotonSecundario>
              )}
            </>
          ) : (
            <BotonPrimario color={color} onClick={() => void siguiente()}>
              {t(i + 1 < ejercicios.length ? 'aprender.siguienteEj' : 'aprender.terminar', i + 1 < ejercicios.length ? 'Siguiente' : 'Terminar')}{' '}
              <Icono nombre="siguiente" />
            </BotonPrimario>
          )}
        </div>
      </div>
    </div>
  )
}
