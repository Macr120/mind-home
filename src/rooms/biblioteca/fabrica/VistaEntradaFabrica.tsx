import { useEffect, useMemo, useState } from 'react'
import { abrirAppOPlantilla } from '../../../core/abrirApp'
import { PRACTICA_POR_PILAR } from '../../../core/aprendizaje/progreso'
import { useEntradaFabrica, useGrafoFabrica, useIndiceFabrica } from '../../../core/enciclopedia/cliente'
import { quienEnlaza } from '../../../core/enciclopedia/enlaces'
import { sinEnlaces, unidasDe } from '../../../core/enciclopedia/mias'
import { VACIO, entradasBiblioRepo } from '../../../core/data/repository'
import { marcarPracticada, marcarVista } from '../../../core/enciclopedia/progreso'
import type { EntradaFabrica, TipoParte } from '../../../core/enciclopedia/tipos'
import { idiomaActual, localeActual, useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { MotorAprender } from '../../computo/aprender/EntradaMate'
import { useMotor } from '../../computo/useMotor'
import { Spinner } from '../../_shared/ui'
import { getPilar } from '../constantes'
import { ruta, useIndice } from '../semilla'
import { CuerpoParte, EnlacesFabrica, TextoRico, anclaFuente } from './Bloques'
import { AccionesEntrada, CompruebaEntrada, EstadoEntradaFabrica } from './Interactivo'
import { pilarDeTema } from './pilarDeTema'

/** Nombre en español de cada parte (clave `biblioteca.fab.parte.<tipo>`). */
const NOMBRE_PARTE: Record<TipoParte, string> = {
  queEs: 'Qué es',
  comoFunciona: 'Cómo funciona',
  porQueImporta: 'Por qué importa',
  formula: 'Fórmula',
  ejemplo: 'Ejemplo resuelto',
  limites: 'Límites y excepciones',
  ideasErroneas: 'Ideas erróneas comunes',
  queLogras: 'Qué logras',
  queNecesitas: 'Qué necesitas',
  pasos: 'Pasos',
  errores: 'Errores comunes',
  seguridad: 'Seguridad',
  variantes: 'Variantes',
  comoSaber: 'Cómo saber que salió bien',
  cuandoDonde: 'Cuándo y dónde',
  quePaso: 'Qué pasó',
  causas: 'Causas',
  consecuencias: 'Consecuencias',
  fechasClave: 'Fechas clave',
  protagonistas: 'Protagonistas',
  debates: 'Debates historiográficos',
  datosClave: 'Datos clave',
  descripcion: 'Descripción',
  galeria: 'Galería',
  contexto: 'Contexto',
}

const ancla = (seccion: string) => `fab-sec-${seccion}`
const irA = (seccion: string) => document.getElementById(ancla(seccion))?.scrollIntoView({ behavior: 'smooth', block: 'start' })

const TARJETA = 'scroll-mt-4 space-y-3 rounded-xl border border-white/10 bg-white/5 p-4'
const TITULO_SECCION = 'text-sm font-semibold uppercase tracking-wide text-white/55'

/**
 * Una entrada de la enciclopedia de fábrica (spec §7.2): migas, lo esencial,
 * índice, partes, Hazlo aquí, Comprueba y Para saber más. Los `ganchos` (para
 * los guiones de video) no se pintan nunca.
 */
export function VistaEntradaFabrica({
  id,
  onCerrar,
  onAbrir,
  onAprender,
  onAbrirNota,
  onCharlar,
}: {
  id: string
  onCerrar: () => void
  /** Abre otra entrada de fábrica (relacionadas). */
  onAbrir: (id: string) => void
  /** Abre la ruta de un pilar en Biblioteca · Aprender. */
  onAprender?: (dato: string) => void
  /** Abre la entrada personal «Mis notas» ya escrita. */
  onAbrirNota: (entradaId: number) => void
  /** Abre una charla nueva con el Sabio unida a esta entrada. */
  onCharlar?: (e: { id: string; titulo: string; temaId: string }) => void
}) {
  const t = useT()
  const { entrada } = useEntradaFabrica(id)
  const ix = useIndice()
  const indice = useIndiceFabrica()
  const grafo = useGrafoFabrica()
  const escritas = useMemo(() => new Set((indice ?? []).map((f) => f.id)), [indice])
  const propias = entradasBiblioRepo.useAll() ?? VACIO
  // «Tus charlas y notas»: tus entradas unidas a esta (por la IA, a mano o «Mis notas»).
  const mias = useMemo(() => propias.filter((e) => unidasDe(e, escritas).includes(id)), [propias, escritas, id])
  const { motor } = useMotor()
  const [verFuentes, setVerFuentes] = useState(true)
  const pilarId = entrada ? (pilarDeTema(entrada.temaId) ?? ix.porId.get(entrada.temaId)?.pilarId) : undefined

  // Leerla la marca como vista (solo se guarda con pago o en la demo).
  useEffect(() => {
    if (entrada && pilarId) void marcarVista(entrada.id, pilarId, entrada.temaId)
  }, [entrada, pilarId])

  const volver = (
    <button
      type="button"
      onClick={onCerrar}
      className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
    >
      <Icono nombre="atras" /> {t('biblioteca.fab.volver', 'Enciclopedia')}
    </button>
  )

  if (entrada === undefined)
    return (
      <div className="space-y-3">
        {volver}
        <div className="grid place-items-center py-12">
          <Spinner />
        </div>
      </div>
    )
  if (entrada === null)
    return (
      <div className="space-y-3">
        {volver}
        <p className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
          {t('biblioteca.fab.noDisponible', 'Esta entrada no está disponible ahora. Revisa tu conexión e inténtalo de nuevo.')}
        </p>
      </div>
    )

  const pilar = pilarId ? getPilar(pilarId) : undefined
  const migas = ruta(ix, entrada.temaId)
  const cuarto = entrada.cuartos[0]
  const otroIdioma = entrada.idioma !== idiomaActual()
  const nombreIdioma = otroIdioma
    ? (new Intl.DisplayNames([localeActual()], { type: 'language' }).of(entrada.idioma) ?? entrada.idioma)
    : ''
  const relacionadas = entrada.relacionadas
    .map((r) => indice?.find((f) => f.id === r))
    .filter((f): f is NonNullable<typeof f> => f != null)
  // «Lo que enlaza aquí»: las entradas publicadas que la enlazan con `[[id]]` (del grafo).
  const enlazanAqui = quienEnlaza(grafo?.aristas ?? [], entrada.id)
    .map((r) => indice?.find((f) => f.id === r))
    .filter((f): f is NonNullable<typeof f> => f != null)

  const secciones: { id: string; titulo: string }[] = [
    ...entrada.partes.map((p) => ({ id: p.tipo, titulo: t(`biblioteca.fab.parte.${p.tipo}`, NOMBRE_PARTE[p.tipo]) })),
    ...(cuarto && entrada.hazloAqui ? [{ id: 'hazloAqui', titulo: t('biblioteca.fab.hazloAqui', 'Hazlo aquí') }] : []),
    { id: 'comprueba', titulo: t('biblioteca.fab.comprueba', 'Comprueba') },
    { id: 'saberMas', titulo: t('biblioteca.fab.saberMas', 'Para saber más') },
  ]

  return (
    <MotorAprender.Provider value={motor}>
      <EnlacesFabrica.Provider value={{ escritas, abrir: onAbrir }}>
      <article className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {volver}
          <EstadoEntradaFabrica id={entrada.id} />
        </div>

        <header className="space-y-2">
          {migas.length > 0 && (
            <p className="flex flex-wrap items-center gap-1 text-xs text-white/50">
              {pilar && <Icono emoji={pilar.icon} />}
              {migas.map((n, i) => (
                <span key={n.id}>
                  {i > 0 && <span className="mx-1 text-white/30">›</span>}
                  {n.titulo}
                </span>
              ))}
            </p>
          )}
          <h2 className="text-2xl font-bold leading-tight text-white">{entrada.titulo}</h2>
          {otroIdioma && (
            <p className="text-xs text-amber-200/80">
              {t('biblioteca.fab.disponibleEn', 'Disponible en {idioma}', { idioma: nombreIdioma })}
            </p>
          )}
          <div className="ui-panel-2 rounded-xl border-s-4 border-white/30 p-4">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-white/50">
              {t('biblioteca.fab.esencial', 'Lo esencial')}
            </p>
            <p className="text-base leading-relaxed text-white/90">
              <TextoRico texto={entrada.esencial} />
            </p>
          </div>
        </header>

        <nav aria-label={t('biblioteca.fab.indice', 'Índice')} className="flex flex-wrap gap-1.5">
          {secciones.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => irA(s.id)}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {s.titulo}
            </button>
          ))}
        </nav>

        {entrada.partes.map((p) => (
          <section key={p.tipo} id={ancla(p.tipo)} className={TARJETA}>
            <h3 className={TITULO_SECCION}>{t(`biblioteca.fab.parte.${p.tipo}`, NOMBRE_PARTE[p.tipo])}</h3>
            <CuerpoParte parte={p} entrada={entrada} />
          </section>
        ))}

        {cuarto && entrada.hazloAqui && (
          <section id={ancla('hazloAqui')} className={TARJETA}>
            <h3 className={TITULO_SECCION}>{t('biblioteca.fab.hazloAqui', 'Hazlo aquí')}</h3>
            <p className="text-white/75">{entrada.hazloAqui.texto}</p>
            <button
              type="button"
              onClick={() => {
                if (pilarId) void marcarPracticada(entrada.id, pilarId, entrada.temaId)
                abrirAppOPlantilla(cuarto.plantillaId, cuarto.seccion, cuarto.dato)
              }}
              className="ui-boton ui-accent-bg rounded-lg px-4 py-2 text-sm font-semibold"
            >
              {entrada.hazloAqui.boton} →
            </button>
          </section>
        )}

        <section id={ancla('comprueba')} className={TARJETA}>
          <h3 className={TITULO_SECCION}>{t('biblioteca.fab.comprueba', 'Comprueba')}</h3>
          {pilarId && <CompruebaEntrada entrada={entrada} pilarId={pilarId} />}
        </section>

        <section id={ancla('saberMas')} className={TARJETA}>
          <h3 className={TITULO_SECCION}>{t('biblioteca.fab.saberMas', 'Para saber más')}</h3>
          {pilarId && onAprender && PRACTICA_POR_PILAR[pilarId] && (
            <button
              type="button"
              onClick={() => onAprender(pilarId)}
              className="flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
            >
              <Icono nombre="objetivo" />
              {t('biblioteca.fab.rutaPilar', 'Estudiar {pilar} en Aprender', { pilar: pilar?.titulo ?? '' })}
            </button>
          )}
          {relacionadas.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs text-white/50">{t('biblioteca.fab.relacionadas', 'Relacionadas')}</p>
              <div className="flex flex-wrap gap-1.5">
                {relacionadas.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onAbrir(f.id)}
                    className="flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1 text-xs text-white/80 transition hover:bg-white/10"
                  >
                    <Icono nombre="registros" /> {f.titulo}
                  </button>
                ))}
              </div>
            </div>
          )}
          {enlazanAqui.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs text-white/50">{t('biblioteca.fab.enlazanAqui', 'Lo que enlaza aquí')}</p>
              <div className="flex flex-wrap gap-1.5">
                {enlazanAqui.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onAbrir(f.id)}
                    className="flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1 text-xs text-white/80 transition hover:bg-white/10"
                  >
                    <Icono nombre="vinculo" /> {f.titulo}
                  </button>
                ))}
              </div>
            </div>
          )}
          {entrada.fuentes.length > 0 && (
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setVerFuentes((v) => !v)}
                className="text-xs text-white/50 transition hover:text-white/80"
              >
                {verFuentes ? '▾' : '▸'} {t('biblioteca.fab.fuentes', 'Fuentes')}
              </button>
              {verFuentes && (
                <ol className="list-decimal space-y-1 ps-5 text-xs text-white/60">
                  {entrada.fuentes.map((f) => (
                    <li key={f.id} id={anclaFuente(f.id)} className="scroll-mt-4">
                      {f.autor && <span>{f.autor}. </span>}
                      {f.url ? (
                        <a href={f.url} target="_blank" rel="noreferrer" className="italic underline decoration-white/30 hover:text-white">
                          {f.titulo}
                        </a>
                      ) : (
                        <span className="italic">{f.titulo}</span>
                      )}
                      {f.anio != null && <span> ({f.anio})</span>}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </section>

        {entrada.aviso && (
          <p className="flex gap-2 rounded-xl border border-amber-300/30 bg-amber-300/10 p-3 text-sm text-white/80">
            <Icono nombre="alerta" />
            <span>{t(`biblioteca.fab.aviso.${entrada.aviso}`, AVISOS[entrada.aviso])}</span>
          </p>
        )}

        {pilarId && <AccionesEntrada entrada={entrada} pilarId={pilarId} onAbrirNota={onAbrirNota} />}

        <section className={TARJETA}>
          <h2 className={TITULO_SECCION}>{t('biblioteca.fab.mias', 'Tus charlas y notas')}</h2>
          {mias.length > 0 && (
            <div className="space-y-1.5">
              {mias.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => e.id != null && onAbrirNota(e.id)}
                  className="flex w-full items-start gap-2 rounded-lg bg-white/5 px-3 py-2 text-start transition hover:bg-white/10"
                >
                  <Icono nombre={e.conversacionId != null ? 'chat' : 'editar'} />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{e.titulo}</span>
                    <span className="line-clamp-2 block text-xs text-white/55">{sinEnlaces(e.resumen)}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
          {onCharlar && (
            <button
              type="button"
              onClick={() => onCharlar({ id: entrada.id, titulo: entrada.titulo, temaId: entrada.temaId })}
              className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-sm transition hover:bg-white/10"
            >
              <Icono nombre="chat" /> {t('biblioteca.fab.charlar', 'Charlar sobre esta entrada')}
            </button>
          )}
        </section>
      </article>
      </EnlacesFabrica.Provider>
    </MotorAprender.Provider>
  )
}

const AVISOS: Record<NonNullable<EntradaFabrica['aviso']>, string> = {
  salud: 'Información general; no sustituye la consulta médica.',
  finanzas: 'Información general; no es asesoría financiera.',
  electricidad: 'Si no estás seguro, corta la corriente y llama a un electricista.',
  legal: 'Información general; no es asesoría legal.',
}
