import { createElement, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { claveLS } from '../../../core/edicion'
import { abrirEnlace } from '../../../core/enlaces'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { Spinner } from '../../_shared/ui'

/**
 * Lector de Wikisource dentro de la app. El HTML de la página se recorre nodo a
 * nodo y solo se convierten a React las etiquetas de texto de una lista
 * cerrada (sin atributos salvo el destino de los enlaces): nada del HTML
 * remoto llega a ejecutarse ni a dar estilo. Los enlaces a otras páginas de la
 * misma Wikisource (capítulos, tomos) se abren aquí; los demás, fuera.
 */

const TIEMPO = 15000

/** Etiquetas que se conservan, y en qué se convierten. */
const ETIQUETAS: Record<string, string> = {
  p: 'p', h1: 'h2', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h4', h6: 'h4',
  i: 'em', em: 'em', b: 'strong', strong: 'strong', blockquote: 'blockquote',
  ul: 'ul', ol: 'ol', li: 'li', br: 'br', hr: 'hr', small: 'small', sup: 'sup', sub: 'sub',
  div: 'div', span: 'span', center: 'div', poem: 'div', dl: 'div', dd: 'div', dt: 'strong',
  table: 'div', tbody: 'div', thead: 'div', tr: 'div', td: 'span', th: 'strong', a: 'a',
}

/** Bloques que no son texto del libro (edición, notas al pie de plantilla, menús). */
const FUERA =
  'script, style, link, meta, img, figure, .mw-editsection, .noprint, .navbox, .reference, .mw-references-wrap, .ws-noexport, #toc, .toc, .mw-empty-elt, .error, .interwiki-extra, [style*="display:none"], [style*="display: none"]'

type Pagina = { titulo: string; nodos: ReactNode[]; enlaceWeb: string }
type Destino = { tipo: 'pagina'; titulo: string } | { tipo: 'busqueda'; q: string }

const LS = claveLS('mh.museo.lector')

/** Última página leída y tamaño de letra, por libro (clave de la obra o título raíz). */
function leerMarcas(): Record<string, { titulo: string; scroll: number }> {
  try {
    return JSON.parse(localStorage.getItem(LS) ?? '{}')
  } catch {
    return {}
  }
}
const guardarMarca = (libro: string, titulo: string, scroll: number) => {
  const m = leerMarcas()
  m[libro] = { titulo, scroll }
  localStorage.setItem(LS, JSON.stringify(m))
}
const LS_LETRA = claveLS('mh.museo.lector.letra')

async function json<T>(url: string): Promise<T> {
  const r = await fetch(url, { signal: AbortSignal.timeout(TIEMPO) })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return (await r.json()) as T
}

/** De `/wiki/Don_Quijote/Capítulo_I` a `Don Quijote/Capítulo I`; null si no es de esta Wikisource. */
function tituloDeEnlace(href: string, idioma: string): string | null {
  try {
    const u = new URL(href, `https://${idioma}.wikisource.org/`)
    if (u.hostname !== `${idioma}.wikisource.org` || !u.pathname.startsWith('/wiki/')) return null
    const t = decodeURIComponent(u.pathname.slice(6)).replace(/_/g, ' ')
    // Espacios de nombres (Autor:, Categoría:, Especial:…) no son texto del libro.
    return /^[^/]+:/.test(t) ? null : t
  } catch {
    return null
  }
}

function convertir(nodo: Node, idioma: string, abrir: (t: string) => void, clave: { n: number }): ReactNode {
  if (nodo.nodeType === Node.TEXT_NODE) return nodo.textContent
  if (nodo.nodeType !== Node.ELEMENT_NODE) return null
  const el = nodo as Element
  const etiqueta = ETIQUETAS[el.tagName.toLowerCase()]
  const hijos = [...el.childNodes].map((h) => convertir(h, idioma, abrir, clave))
  // Etiqueta desconocida: se queda su texto, sin la envoltura.
  if (!etiqueta) return hijos
  const key = clave.n++
  if (etiqueta === 'br' || etiqueta === 'hr') return createElement(etiqueta, { key })
  if (etiqueta === 'a') {
    // Enlace a una página que aún no existe: solo su texto.
    if (el.classList.contains('new')) return hijos
    const href = el.getAttribute('href') ?? ''
    const interno = tituloDeEnlace(href, idioma)
    const ir = () => {
      if (interno) abrir(interno)
      else if (/^https?:/.test(href)) void abrirEnlace(href)
    }
    return (
      <button key={key} type="button" onClick={ir} className="ui-accent-text underline decoration-dotted underline-offset-2">
        {hijos}
      </button>
    )
  }
  return createElement(etiqueta, { key }, ...hijos)
}

async function cargarPagina(titulo: string, idioma: string, abrir: (t: string) => void): Promise<Pagina> {
  const d = await json<{ parse?: { title: string; text: string }; error?: { info: string } }>(
    `https://${idioma}.wikisource.org/w/api.php?action=parse&format=json&formatversion=2&origin=*&redirects=1&disableeditsection=1&disablelimitreport=1&prop=text&page=${encodeURIComponent(titulo)}`,
  )
  if (!d.parse) throw new Error(d.error?.info ?? 'sin página')
  const doc = new DOMParser().parseFromString(d.parse.text, 'text/html')
  doc.querySelectorAll(FUERA).forEach((n) => n.remove())
  const raiz = doc.querySelector('.mw-parser-output') ?? doc.body
  const clave = { n: 0 }
  return {
    titulo: d.parse.title,
    nodos: [...raiz.childNodes].map((n) => convertir(n, idioma, abrir, clave)),
    enlaceWeb: `https://${idioma}.wikisource.org/wiki/${encodeURIComponent(d.parse.title.replace(/ /g, '_'))}`,
  }
}

async function buscarTextos(q: string, idioma: string): Promise<string[]> {
  const d = await json<{ query?: { search?: { title: string }[] } }>(
    `https://${idioma}.wikisource.org/w/api.php?action=query&list=search&srnamespace=0&srlimit=20&format=json&origin=*&srsearch=${encodeURIComponent(q)}`,
  )
  // Un capítulo suelto («Libro/Capítulo IX») se muestra como su libro: se entra por el índice.
  return [...new Set((d.query?.search ?? []).map((r) => r.title.split('/')[0]))]
}

export function Lector({
  idioma,
  inicio,
  libro,
  titulo,
  onCerrar,
}: {
  idioma: string
  inicio: Destino
  /** Clave con la que se recuerda dónde te quedaste. */
  libro: string
  /** Título del libro para la cabecera (traducido). */
  titulo: string
  onCerrar: () => void
}) {
  const t = useT()
  // Si ya leías este libro, se vuelve a la página donde te quedaste.
  const [pila, setPila] = useState<Destino[]>(() => {
    const marca = leerMarcas()[libro]
    return marca ? [inicio, { tipo: 'pagina', titulo: marca.titulo }] : [inicio]
  })
  const actual = pila[pila.length - 1]
  // Lo cargado vale para un destino concreto: si ya no es el actual, se está cargando otro.
  const [carga, setCarga] = useState<{ para: Destino; estado: 'listo' | 'error'; pagina: Pagina | null; resultados: string[] | null } | null>(null)
  const vigente = carga?.para === actual ? carga : null
  const estado = vigente?.estado ?? 'cargando'
  const pagina = vigente?.pagina ?? null
  const resultados = vigente?.resultados ?? null
  const [letra, setLetra] = useState(() => Number(localStorage.getItem(LS_LETRA)) || 17)
  const cuerpo = useRef<HTMLDivElement>(null)
  const scrollInicial = useRef(leerMarcas()[libro]?.scroll ?? 0)

  const abrir = useMemo(() => (tt: string) => setPila((p) => [...p, { tipo: 'pagina', titulo: tt }]), [])

  useEffect(() => {
    let vivo = true
    const tarea =
      actual.tipo === 'busqueda'
        ? buscarTextos(actual.q, idioma).then((r) => ({ pagina: null, resultados: r }))
        : cargarPagina(actual.titulo, idioma, abrir).then((p) => ({ pagina: p, resultados: null }))
    tarea.then(
      (r) => {
        if (!vivo) return
        setCarga({ para: actual, estado: 'listo', ...r })
        // La primera página recupera el desplazamiento guardado; las demás empiezan arriba.
        requestAnimationFrame(() => {
          if (cuerpo.current) cuerpo.current.scrollTop = scrollInicial.current
          // Abrir una página ya cuenta como «aquí me quedé», aunque no se desplace.
          if (r.pagina) guardarMarca(libro, r.pagina.titulo, scrollInicial.current)
          scrollInicial.current = 0
        })
      },
      () => vivo && setCarga({ para: actual, estado: 'error', pagina: null, resultados: null }),
    )
    return () => {
      vivo = false
    }
  }, [actual, idioma, abrir, libro])

  // Se guarda la página y el desplazamiento mientras lees.
  const alDesplazar = () => {
    if (pagina && cuerpo.current) guardarMarca(libro, pagina.titulo, cuerpo.current.scrollTop)
  }

  const cambiarLetra = (d: number) => {
    const n = Math.min(26, Math.max(13, letra + d))
    setLetra(n)
    localStorage.setItem(LS_LETRA, String(n))
  }

  useEffect(() => {
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar()
    }
    window.addEventListener('keydown', alTecla)
    return () => window.removeEventListener('keydown', alTecla)
  }, [onCerrar])

  const boton = 'flex h-9 min-w-9 items-center justify-center rounded-lg bg-white/10 px-2 text-sm text-white/80 hover:bg-white/15 disabled:opacity-30'

  return createPortal(
    <div className="ui-panel fixed inset-0 z-50 flex flex-col" role="dialog" aria-label={titulo}>
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <button type="button" className={boton} onClick={() => setPila((p) => p.slice(0, -1))} disabled={pila.length < 2} aria-label={t('museo.lector.atras', 'Atrás')} title={t('museo.lector.atras', 'Atrás')}>
          <Icono nombre="atras" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{titulo}</p>
          {pagina && pagina.titulo !== titulo && <p className="truncate text-xs text-white/50">{pagina.titulo}</p>}
        </div>
        <button type="button" className={boton} onClick={() => cambiarLetra(-1)} aria-label={t('museo.lector.letraMenos', 'Letra más chica')} title={t('museo.lector.letraMenos', 'Letra más chica')}>
          <span className="text-xs font-bold">A</span>
        </button>
        <button type="button" className={boton} onClick={() => cambiarLetra(1)} aria-label={t('museo.lector.letraMas', 'Letra más grande')} title={t('museo.lector.letraMas', 'Letra más grande')}>
          <span className="text-base font-bold">A</span>
        </button>
        {pagina && (
          <button type="button" className={boton} onClick={() => void abrirEnlace(pagina.enlaceWeb, pagina.titulo)} aria-label={t('museo.lector.web', 'Abrir en Wikisource')} title={t('museo.lector.web', 'Abrir en Wikisource')}>
            <Icono nombre="mundo" />
          </button>
        )}
        <button type="button" className={boton} onClick={onCerrar} aria-label={t('visor.cerrar', 'Cerrar')} title={t('visor.cerrar', 'Cerrar')}>
          <Icono nombre="cerrar" />
        </button>
      </div>
      <div ref={cuerpo} onScroll={alDesplazar} className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-2xl" style={{ fontSize: letra, lineHeight: 1.7 }}>
          {estado === 'cargando' && (
            <div className="grid place-items-center py-16">
              <Spinner />
            </div>
          )}
          {estado === 'error' && (
            <p className="py-10 text-center text-sm text-white/70">
              {t('museo.lector.error', 'No se pudo abrir el texto. Revisa tu conexión o ábrelo en Wikisource.')}
            </p>
          )}
          {estado === 'listo' && resultados && (
            <div className="space-y-2">
              <p className="text-sm text-white/60">{t('museo.lector.elige', 'Elige la edición que quieres leer:')}</p>
              {resultados.length === 0 && (
                <p className="text-sm text-white/70">
                  {t('museo.lector.nada', 'Wikisource no tiene este libro en tu idioma. Prueba en Project Gutenberg o cambia el idioma de la app.')}
                </p>
              )}
              {resultados.map((r) => (
                <button key={r} type="button" onClick={() => abrir(r)} className="block w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-start text-sm hover:bg-white/10">
                  {r}
                </button>
              ))}
            </div>
          )}
          {estado === 'listo' && pagina && <article className="space-y-3 [&_blockquote]:ms-4 [&_blockquote]:border-s-2 [&_blockquote]:border-white/20 [&_blockquote]:ps-3 [&_h2]:mt-6 [&_h2]:text-[1.3em] [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:text-[1.15em] [&_h3]:font-bold [&_h4]:font-semibold [&_ol]:ms-6 [&_ol]:list-decimal [&_ul]:ms-6 [&_ul]:list-disc">{pagina.nodos}</article>}
        </div>
      </div>
    </div>,
    document.body,
  )
}
