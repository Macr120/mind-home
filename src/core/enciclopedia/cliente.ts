/**
 * Lectura de las entradas de fábrica publicadas en R2 (spec §6–§7).
 *
 * El índice de cada idioma se pide a la red y se guarda en Cache Storage; sin
 * red se usa la copia guardada y, si no hay ninguna, el índice queda vacío (la
 * Enciclopedia sigue funcionando con las entradas propias). Las entradas tienen
 * URL inmutable por versión, así que se sirven primero de la caché.
 */
import { useEffect, useState } from 'react'
import { idiomaActual, useT } from '../i18n/useT'
import { fusionarIndices, idiomasDeCaida, indiceCaducado, urlEntrada, urlIndice } from './puro'
import type { EntradaFabrica, FilaIndice, FilaIndiceVista, GrafoFabrica } from './tipos'

/** En desarrollo, lo que deja `npm run enciclopedia:publicar -- --salida .enciclopedia-dev` (lo sirve `vite.enciclopediaDev.ts`). */
export const BASE_ENCICLOPEDIA = import.meta.env.DEV ? '/_enciclopedia' : 'https://media.mindhaos.com/enciclopedia'

const CACHE = 'mh-enciclopedia'

async function cacheAbierta(): Promise<Cache | null> {
  try {
    return typeof caches === 'undefined' ? null : await caches.open(CACHE)
  } catch {
    return null
  }
}

/** Red primero (el índice cambia); sin red, la última copia guardada. */
async function pedirIndice(idioma: string): Promise<FilaIndice[]> {
  const url = urlIndice(BASE_ENCICLOPEDIA, idioma)
  const cache = await cacheAbierta()
  try {
    const r = await fetch(url)
    if (r.ok) {
      await cache?.put(url, r.clone())
      return (await r.json()) as FilaIndice[]
    }
    // 404: ese idioma aún no tiene entradas publicadas.
    if (r.status === 404) return []
  } catch {
    // sin red: se intenta la caché
  }
  const guardada = await cache?.match(url)
  return guardada ? ((await guardada.json()) as FilaIndice[]) : []
}

/** Índice del idioma con su caída (idioma → en → es). Nunca lanza. */
export async function cargarIndice(idioma: string): Promise<FilaIndiceVista[]> {
  const idiomas = idiomasDeCaida(idioma)
  const listas = await Promise.all(idiomas.map(pedirIndice))
  return fusionarIndices(Object.fromEntries(idiomas.map((id, i) => [id, listas[i]])), idioma)
}

/** Una entrada, de la caché si ya se leyó esta versión; si no, de la red. */
export async function cargarEntrada(fila: FilaIndiceVista): Promise<EntradaFabrica | null> {
  const url = urlEntrada(BASE_ENCICLOPEDIA, fila.idiomaReal, fila.id, fila.version)
  const cache = await cacheAbierta()
  try {
    // En DEV las entradas se editan sin subir `version`: siempre de la red.
    const guardada = import.meta.env.DEV ? undefined : await cache?.match(url)
    if (guardada) return (await guardada.json()) as EntradaFabrica
    const r = await fetch(url)
    if (!r.ok) return null
    await cache?.put(url, r.clone())
    return (await r.json()) as EntradaFabrica
  } catch {
    return null
  }
}

/**
 * Una petición por idioma, compartida por todos los componentes. Se repite al
 * montar la Biblioteca si caducó: más de 5 minutos o salió vacía (sin red).
 */
const indices = new Map<string, { p: Promise<FilaIndiceVista[]>; t: number; vacio: boolean }>()

export function indiceDe(idioma: string): Promise<FilaIndiceVista[]> {
  const guardado = indices.get(idioma)
  if (guardado && !indiceCaducado(guardado, Date.now())) return guardado.p
  const nuevo = { p: cargarIndice(idioma), t: Date.now(), vacio: false }
  // Mientras llega, cuenta como fresco; si sale vacío, el próximo montaje lo repite.
  void nuevo.p.then((filas) => {
    nuevo.vacio = filas.length === 0
  })
  indices.set(idioma, nuevo)
  return nuevo.p
}

/** El índice del idioma activo; `undefined` mientras carga. */
export function useIndiceFabrica(): FilaIndiceVista[] | undefined {
  const t = useT()
  const [estado, setEstado] = useState<{ idioma: string; filas: FilaIndiceVista[] }>()
  useEffect(() => {
    let vivo = true
    const idioma = idiomaActual()
    void indiceDe(idioma).then((filas) => vivo && setEstado({ idioma, filas }))
    return () => {
      vivo = false
    }
    // `t` cambia con el idioma: es la llave para volver a pedir.
  }, [t])
  return estado?.idioma === idiomaActual() ? estado.filas : undefined
}

/**
 * Una entrada por id. `entrada`: `undefined` mientras carga, `null` si no está
 * publicada o no hay red ni copia guardada.
 */
export function useEntradaFabrica(id: string): { fila?: FilaIndiceVista; entrada?: EntradaFabrica | null } {
  const indice = useIndiceFabrica()
  const fila = indice?.find((f) => f.id === id)
  const [estado, setEstado] = useState<{ clave: string; entrada: EntradaFabrica | null }>()
  const clave = fila ? `${fila.idiomaReal}/${fila.id}.v${fila.version}` : ''
  useEffect(() => {
    if (!fila) return
    let vivo = true
    void cargarEntrada(fila).then((entrada) => vivo && setEstado({ clave, entrada }))
    return () => {
      vivo = false
    }
    // La clave resume la fila: idioma real, id y versión.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave])
  if (!indice) return {}
  if (!fila) return { entrada: null }
  return { fila, entrada: estado?.clave === clave ? estado.entrada : undefined }
}

/** `grafo.json` (uno solo, sin idioma): red primero, sin red la copia guardada; `null` si no hay ninguna. */
async function pedirGrafo(): Promise<GrafoFabrica | null> {
  const url = `${BASE_ENCICLOPEDIA}/grafo.json`
  const cache = await cacheAbierta()
  try {
    const r = await fetch(url)
    if (r.ok) {
      await cache?.put(url, r.clone())
      return (await r.json()) as GrafoFabrica
    }
  } catch {
    // sin red: se intenta la caché
  }
  const guardada = await cache?.match(url)
  return guardada ? ((await guardada.json()) as GrafoFabrica) : null
}

let grafo: { p: Promise<GrafoFabrica | null>; t: number; vacio: boolean } | undefined

/** El grafo de la enciclopedia; `undefined` mientras carga, `null` si no se pudo leer. Se repite como el índice. */
export function useGrafoFabrica(): GrafoFabrica | null | undefined {
  const [estado, setEstado] = useState<GrafoFabrica | null>()
  useEffect(() => {
    let vivo = true
    if (!grafo || indiceCaducado(grafo, Date.now())) {
      const nuevo = { p: pedirGrafo(), t: Date.now(), vacio: false }
      void nuevo.p.then((g) => {
        nuevo.vacio = !g
      })
      grafo = nuevo
    }
    void grafo.p.then((g) => vivo && setEstado(g))
    return () => {
      vivo = false
    }
  }, [])
  return estado
}
