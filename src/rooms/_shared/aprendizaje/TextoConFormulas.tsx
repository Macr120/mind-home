import type { PintaTex } from './tipos'

/** Texto con fórmulas en línea entre `$…$`. */
export function TextoConFormulas({ texto, Tex }: { texto: string; Tex: PintaTex }) {
  const partes = texto.split(/\$([^$]+)\$/)
  return (
    <>
      {partes.map((p, i) => (i % 2 === 1 ? <Tex key={i} tex={p} /> : <span key={i}>{p}</span>))}
    </>
  )
}
