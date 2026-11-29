import type { PiezaExterna } from './miColeccion'

/**
 * Buscador en vivo sobre catálogos abiertos que responden a la app (CORS):
 * - Arte: Cleveland Museum of Art (solo CC0) y The Met (solo dominio público).
 * - Literatura: Wikisource en el idioma activo.
 * - Música: archivos de audio de Wikimedia Commons (licencias libres).
 * Todo pasa por https público y sin claves.
 */

export type ModoBusqueda = 'arte' | 'libros' | 'musica'

const TIEMPO = 15000

async function json<T>(url: string): Promise<T> {
  const r = await fetch(url, { signal: AbortSignal.timeout(TIEMPO) })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return (await r.json()) as T
}

const sinHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const esPlana = (tipo: string) => /paint|print|drawing|manuscript|photograph|book|textile/i.test(tipo)

type Cleveland = {
  data: {
    id: number
    title: string
    type: string
    url: string
    creation_date: string | null
    creators: { description: string }[]
    images: { web?: { url: string } } | null
  }[]
}

async function cleveland(q: string): Promise<PiezaExterna[]> {
  const d = await json<Cleveland>(
    `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(q)}&cc0=1&has_image=1&limit=12`,
  )
  return d.data
    .filter((o) => o.images?.web?.url)
    .map((o) => ({
      clave: `cma:${o.id}`,
      tipo: esPlana(o.type) ? 'pintura' : 'escultura',
      titulo: o.title,
      // «Katsushika Hokusai (Japanese, 1760–1849)» → el nombre.
      autor: (o.creators[0]?.description ?? '').replace(/\s*\(.*$/, ''),
      anio: o.creation_date ?? undefined,
      img: o.images!.web!.url,
      enlace: o.url,
      licencia: 'CC0',
      origen: 'Cleveland Museum of Art',
    }))
}

type MetObjeto = {
  objectID: number
  title: string
  artistDisplayName: string
  objectDate: string
  primaryImageSmall: string
  objectURL: string
  classification: string
  isPublicDomain: boolean
}

async function met(q: string): Promise<PiezaExterna[]> {
  // La v1 de búsqueda se retiró en oct 2026: la v1.1 pagina con offset/limit.
  const ids = await json<{ objectIDs: number[] | null }>(
    `https://collectionapi.metmuseum.org/public/collection/v1.1/search?q=${encodeURIComponent(q)}&hasImages=true&isPublicDomain=true&limit=8`,
  )
  const objetos = await Promise.allSettled(
    (ids.objectIDs ?? []).slice(0, 8).map((id) => json<MetObjeto>(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`)),
  )
  return objetos
    .flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))
    .filter((o) => o.isPublicDomain && o.primaryImageSmall)
    .map((o) => ({
      clave: `met:${o.objectID}`,
      tipo: esPlana(o.classification) ? 'pintura' : 'escultura',
      titulo: o.title,
      autor: o.artistDisplayName,
      anio: o.objectDate || undefined,
      img: o.primaryImageSmall,
      enlace: o.objectURL,
      licencia: 'CC0',
      origen: 'The Met',
    }))
}

type Wiki = { query?: { search?: { title: string }[] } }

async function wikisource(q: string, idioma: string): Promise<PiezaExterna[]> {
  const d = await json<Wiki>(
    `https://${idioma}.wikisource.org/w/api.php?action=query&list=search&srnamespace=0&srlimit=20&format=json&origin=*&srsearch=${encodeURIComponent(q)}`,
  )
  return (d.query?.search ?? []).map((r) => ({
    clave: `ws:${idioma}:${r.title}`,
    tipo: 'libro',
    titulo: r.title,
    autor: '',
    enlace: `https://${idioma}.wikisource.org/wiki/${encodeURIComponent(r.title.replace(/ /g, '_'))}`,
    origen: 'Wikisource',
  }))
}

type Commons = {
  query?: {
    pages?: Record<
      string,
      {
        index: number
        title: string
        imageinfo?: { url: string; descriptionurl: string; extmetadata?: Record<string, { value: string }> }[]
      }
    >
  }
}

async function commonsAudio(q: string): Promise<PiezaExterna[]> {
  const d = await json<Commons>(
    `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=15&gsrsearch=${encodeURIComponent(`${q} filetype:audio`)}&prop=imageinfo&iiprop=url|extmetadata`,
  )
  return Object.values(d.query?.pages ?? {})
    .sort((a, b) => a.index - b.index)
    .flatMap((p) => {
      const ii = p.imageinfo?.[0]
      // Los MIDI no suenan en el navegador.
      if (!ii || /\.midi?$/i.test(ii.url)) return []
      const meta = ii.extmetadata ?? {}
      return [
        {
          clave: `cm:${p.title}`,
          tipo: 'musica' as const,
          titulo: p.title.replace(/^[^:]+:/, '').replace(/\.[a-z0-9]+$/i, ''),
          autor: sinHtml(meta.Artist?.value ?? '').slice(0, 80),
          audio: ii.url,
          enlace: ii.descriptionurl,
          licencia: meta.LicenseShortName?.value,
          origen: 'Wikimedia Commons',
        },
      ]
    })
}

/**
 * Busca en los catálogos del modo. En arte junta los dos museos y tolera que uno
 * falle; si fallan todos, lanza para que la vista avise.
 */
export async function buscar(q: string, modo: ModoBusqueda, idioma: string): Promise<PiezaExterna[]> {
  if (modo === 'libros') return wikisource(q, idioma)
  if (modo === 'musica') return commonsAudio(q)
  const [a, b] = await Promise.allSettled([cleveland(q), met(q)])
  if (a.status === 'rejected' && b.status === 'rejected') throw a.reason
  return [...(a.status === 'fulfilled' ? a.value : []), ...(b.status === 'fulfilled' ? b.value : [])]
}
