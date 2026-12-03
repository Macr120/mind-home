import { Fragment, createContext, useContext, type ReactNode } from 'react'
import { BASE_ENCICLOPEDIA } from '../../../core/enciclopedia/cliente'
import { trozosConEnlaces } from '../../../core/enciclopedia/enlaces'
import type { Bloque, EntradaFabrica, Parte } from '../../../core/enciclopedia/tipos'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { TexMate } from '../../computo/aprender/EntradaMate'
import { GraficaDatosVista, GraficaFuncionVista } from './Graficas'

/** Ancla de la fuente `fN` dentro de la entrada. */
export const anclaFuente = (id: string) => `fab-fuente-${id}`

/**
 * Para los enlaces `[[id|texto]]`: qué entradas están publicadas (las demás son planeadas:
 * gris, «próximamente») y cómo abrir una. Lo provee la vista de la entrada.
 */
export const EnlacesFabrica = createContext<{
  escritas: ReadonlySet<string>
  abrir: (id: string) => void
  /** Todas las del índice (escritas y planeadas). Si viene, un id que no esté es texto normal (lo inventó alguien). */
  conocidas?: ReadonlySet<string>
} | null>(null)

function EnlaceEntrada({ id, texto }: { id: string; texto: string }) {
  const t = useT()
  const ctx = useContext(EnlacesFabrica)
  if (ctx?.escritas.has(id))
    return (
      <button type="button" onClick={() => ctx.abrir(id)} className="ui-accent-text inline underline decoration-dotted underline-offset-2 hover:decoration-solid">
        {texto}
      </button>
    )
  if (ctx?.conocidas && !ctx.conocidas.has(id)) return <>{texto}</>
  return (
    <span title={t('biblioteca.fab.proximamente', 'Próximamente')} className="cursor-help text-white/45 underline decoration-white/25 decoration-dotted underline-offset-2">
      {texto}
    </span>
  )
}

/** Un trozo de texto plano con sus enlaces `[[id|texto]]`. */
function conEnlaces(texto: string, clave: string): ReactNode[] {
  return trozosConEnlaces(texto).map((x, i) =>
    typeof x === 'string' ? <Fragment key={`${clave}-${i}`}>{x}</Fragment> : <EnlaceEntrada key={`${clave}-${i}`} id={x.id} texto={x.texto} />,
  )
}

/** Texto del usuario: solo los enlaces `[[id|texto]]` (sin fórmulas: «$500» es dinero, no TeX). */
export function TextoConEnlaces({ texto }: { texto: string }) {
  return <>{conEnlaces(texto, 'u')}</>
}

/** Negrita, cursiva, citas `[fN]` y enlaces `[[id]]` dentro de un trozo sin fórmulas. */
function enLinea(texto: string, clave: string): ReactNode[] {
  return texto.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[f\d+\])/).map((trozo, i) => {
    const k = `${clave}-${i}`
    if (trozo.startsWith('**') && trozo.endsWith('**') && trozo.length > 4)
      return <strong key={k} className="font-semibold text-white">{conEnlaces(trozo.slice(2, -2), k)}</strong>
    if (trozo.startsWith('*') && trozo.endsWith('*') && trozo.length > 2) return <em key={k}>{conEnlaces(trozo.slice(1, -1), k)}</em>
    const cita = trozo.match(/^\[f(\d+)\]$/)
    if (cita)
      return (
        <sup key={k}>
          <a href={`#${anclaFuente(`f${cita[1]}`)}`} className="ui-accent-text px-0.5 font-semibold hover:underline">
            {cita[1]}
          </a>
        </sup>
      )
    return <Fragment key={k}>{conEnlaces(trozo, k)}</Fragment>
  })
}

/** Texto de una entrada: fórmulas `$…$`, negrita, cursiva, citas y enlaces a otras entradas. */
export function TextoRico({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/\$([^$]+)\$/).map((trozo, i) =>
        i % 2 === 1 ? <TexMate key={i} tex={trozo} /> : <Fragment key={i}>{enLinea(trozo, String(i))}</Fragment>,
      )}
    </>
  )
}

function PintaBloque({ b, entrada }: { b: Bloque; entrada: EntradaFabrica }) {
  const t = useT()
  switch (b.t) {
    case 'p':
      return (
        <p className="leading-relaxed text-white/80">
          <TextoRico texto={b.texto} />
        </p>
      )
    case 'lista':
      return (
        <ul className="list-disc space-y-1.5 ps-5 leading-relaxed text-white/80">
          {b.items.map((x, i) => (
            <li key={i}>
              <TextoRico texto={x} />
            </li>
          ))}
        </ul>
      )
    case 'pasos':
      return (
        <ol className="list-decimal space-y-2 ps-5 leading-relaxed text-white/80 marker:font-semibold marker:text-white/50">
          {b.items.map((x, i) => (
            <li key={i}>
              <TextoRico texto={x.texto} />
              {x.tex && (
                <div className="mt-1">
                  <TexMate tex={x.tex} bloque />
                </div>
              )}
            </li>
          ))}
        </ol>
      )
    case 'tabla':
      return (
        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full text-start text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wide text-white/50">
              <tr>
                {b.cabecera.map((c, i) => (
                  <th key={i} className="px-3 py-2 text-start font-semibold">
                    <TextoRico texto={c} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.filas.map((fila, i) => (
                <tr key={i} className="border-t border-white/10 align-top">
                  {fila.map((celda, j) => (
                    <td key={j} className={`px-3 py-2 ${j === 0 ? 'text-white/90' : 'text-white/70'}`}>
                      <TextoRico texto={celda} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'nota':
      return (
        <p className="flex gap-2 rounded-lg border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm text-white/80">
          <Icono nombre="alerta" />
          <span>
            <TextoRico texto={b.texto} />
          </span>
        </p>
      )
    case 'imagen': {
      const img = entrada.imagenes.find((x) => x.archivo === b.archivo)
      return (
        <figure className="space-y-1.5">
          <img
            src={`${BASE_ENCICLOPEDIA}/img/${entrada.id}/${b.archivo}`}
            alt={b.alt}
            loading="lazy"
            className="mx-auto max-h-[28rem] w-auto max-w-full rounded-lg border border-white/10"
          />
          <figcaption className="space-y-0.5 text-[11px] text-white/50">
            {b.pie && (
              <span className="block text-xs text-white/70">
                <TextoRico texto={b.pie} />
              </span>
            )}
            {img && (
              <span className="block">
                {img.autor} · {img.licencia} ·{' '}
                <a href={img.fuente} target="_blank" rel="noreferrer" className="underline decoration-white/30 hover:text-white">
                  {t('biblioteca.fab.fuenteImagen', 'Fuente')}
                </a>
              </span>
            )}
          </figcaption>
        </figure>
      )
    }
    case 'grafica':
      return (
        <figure className="space-y-2 rounded-lg border border-white/10 bg-black/10 p-3">
          {b.tipo === 'funcion' ? <GraficaFuncionVista g={b} /> : <GraficaDatosVista g={b} />}
          {b.pie && (
            <figcaption className="text-xs text-white/55">
              <TextoRico texto={b.pie} />
            </figcaption>
          )}
        </figure>
      )
    case 'linea':
      return (
        <ol className="relative space-y-2 border-s border-white/15 ps-4">
          {b.fechas.map((f, i) => (
            <li key={i} className="relative">
              <span className="ui-accent-bg absolute -start-[1.35rem] top-1.5 size-2.5 rounded-full" />
              <span className="me-2 font-semibold tabular-nums text-white/90">
                {f.a < 0 ? t('biblioteca.fab.aC', '{n} a. C.', { n: String(-f.a) }) : f.a}
              </span>
              <span className="text-white/75">{f.t}</span>
            </li>
          ))}
        </ol>
      )
  }
}

/** El cuerpo de una parte: sus bloques y, si es fórmula o ejemplo, lo suyo. */
export function CuerpoParte({ parte, entrada }: { parte: Parte; entrada: EntradaFabrica }) {
  return (
    <div className="space-y-3">
      {parte.tex && (
        <div className="overflow-x-auto rounded-lg bg-black/20 px-3 py-4 text-center">
          <TexMate tex={parte.tex} bloque />
        </div>
      )}
      {parte.enunciado && (
        <p className="leading-relaxed text-white/85">
          <TextoRico texto={parte.enunciado} />
        </p>
      )}
      {parte.pasos && parte.pasos.length > 0 && (
        <ol className="list-decimal space-y-2 ps-5 text-white/80 marker:text-white/50">
          {parte.pasos.map((p, i) => (
            <li key={i} className="space-y-1">
              {p.texto && <TextoRico texto={p.texto} />}
              {p.tex && (
                <div className="overflow-x-auto">
                  <TexMate tex={p.tex} bloque />
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
      {parte.bloques.map((b, i) => (
        <PintaBloque key={i} b={b} entrada={entrada} />
      ))}
    </div>
  )
}
