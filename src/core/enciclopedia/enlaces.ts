/**
 * Enlaces entre entradas de la enciclopedia, como en Wikipedia: `[[id]]` o `[[id|texto
 * visible]]` dentro de cualquier texto. El id es el del índice numerado
 * (`contenido/enciclopedia/indice.json`), esté escrita la entrada o solo planeada.
 * PURO y sin imports: lo usan la app, el validador y el publicador.
 */

export interface Enlace {
  id: string
  texto: string
}

const ENLACE = /\[\[([a-z0-9]+(?:-[a-z0-9]+)*)(?:\|([^\]]+))?\]\]/g

/** El texto partido en trozos de texto y enlaces, en orden. */
export function trozosConEnlaces(texto: string): (string | Enlace)[] {
  const trozos: (string | Enlace)[] = []
  let desde = 0
  for (const m of texto.matchAll(ENLACE)) {
    if (m.index > desde) trozos.push(texto.slice(desde, m.index))
    trozos.push({ id: m[1], texto: m[2]?.trim() || m[1] })
    desde = m.index + m[0].length
  }
  if (desde < texto.length || !trozos.length) trozos.push(texto.slice(desde))
  return trozos
}

/** Los ids enlazados en cualquier valor (recorre todas sus cadenas), sin repetir. */
export function enlacesDe(valor: unknown): string[] {
  const ids = new Set<string>()
  const recorrer = (v: unknown) => {
    if (typeof v === 'string') for (const m of v.matchAll(ENLACE)) ids.add(m[1])
    else if (Array.isArray(v)) v.forEach(recorrer)
    else if (v && typeof v === 'object') Object.values(v).forEach(recorrer)
  }
  recorrer(valor)
  return [...ids]
}

/** Las entradas que enlazan a `id` («Lo que enlaza aquí»), sin repetir. */
export function quienEnlaza(aristas: readonly (readonly [string, string])[], id: string): string[] {
  return [...new Set(aristas.filter(([, b]) => b === id).map(([a]) => a))]
}
