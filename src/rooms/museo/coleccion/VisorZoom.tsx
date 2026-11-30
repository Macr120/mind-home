import { useEffect, useRef, useState, type PointerEvent as PE, type WheelEvent as WE } from 'react'
import { createPortal } from 'react-dom'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'

const MIN = 1
const MAX = 8

/**
 * Miniatura de Commons en alta: las de la colección vienen a 960 px y Commons
 * también sirve 1920 (2560 no es un ancho estándar y responde 400). Una URL
 * que no es de Commons se queda igual.
 */
export const enAlta = (url: string) => url.replace('/960px-', '/1920px-')

/**
 * Obra a pantalla completa con zoom (rueda, pellizco, doble toque y botones) y
 * arrastre. Pinta la miniatura al instante y la cambia por la de alta cuando
 * llega. Va por portal: dentro de un panel con `backdrop-blur`, `fixed` no es
 * la pantalla.
 */
export function VisorZoom({ url, alt, onCerrar }: { url: string; alt: string; onCerrar: () => void }) {
  const t = useT()
  const [src, setSrc] = useState(url)
  const [escala, setEscala] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  // Punteros activos: con uno se arrastra, con dos se pellizca.
  const punteros = useRef(new Map<number, { x: number; y: number }>())
  const pellizco = useRef<{ dist: number; escala: number } | null>(null)
  // Mientras hay un dedo encima la imagen sigue al gesto sin transición.
  const [tocando, setTocando] = useState(false)

  useEffect(() => {
    const alta = enAlta(url)
    if (alta === url) return
    const img = new Image()
    img.onload = () => setSrc(alta)
    img.src = alta
  }, [url])

  useEffect(() => {
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar()
    }
    window.addEventListener('keydown', alTecla)
    return () => window.removeEventListener('keydown', alTecla)
  }, [onCerrar])

  const fijar = (e: number) => {
    const n = Math.min(MAX, Math.max(MIN, e))
    setEscala(n)
    if (n === 1) setPos({ x: 0, y: 0 })
  }

  const alRueda = (e: WE) => fijar(escala * (e.deltaY < 0 ? 1.15 : 1 / 1.15))

  const alBajar = (e: PE) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    setTocando(true)
    if (punteros.current.size === 2) {
      const [a, b] = [...punteros.current.values()]
      pellizco.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), escala }
    }
  }

  const alMover = (e: PE) => {
    const antes = punteros.current.get(e.pointerId)
    if (!antes) return
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (punteros.current.size === 2 && pellizco.current) {
      const [a, b] = [...punteros.current.values()]
      fijar((pellizco.current.escala * Math.hypot(a.x - b.x, a.y - b.y)) / pellizco.current.dist)
    } else if (punteros.current.size === 1 && escala > 1) {
      setPos((p) => ({ x: p.x + e.clientX - antes.x, y: p.y + e.clientY - antes.y }))
    }
  }

  const alSoltar = (e: PE) => {
    punteros.current.delete(e.pointerId)
    if (punteros.current.size < 2) pellizco.current = null
    if (punteros.current.size === 0) setTocando(false)
  }

  const boton = 'flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20'

  return createPortal(
    <div className="ui-noche fixed inset-0 z-50 overflow-hidden bg-black/95" role="dialog" aria-label={alt}>
      <div
        className="flex h-full w-full touch-none select-none items-center justify-center"
        onWheel={alRueda}
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
        onDoubleClick={() => fijar(escala > 1 ? 1 : 2.5)}
        style={{ cursor: escala > 1 ? 'grab' : 'zoom-in' }}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="max-h-full max-w-full object-contain"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${escala})`, transition: tocando ? 'none' : 'transform 120ms ease-out' }}
        />
      </div>
      <div className="absolute end-4 top-4 flex gap-2">
        <button type="button" className={boton} onClick={() => fijar(escala * 1.5)} aria-label={t('museo.zoom.mas', 'Acercar')} title={t('museo.zoom.mas', 'Acercar')}>
          <Icono nombre="agregar" />
        </button>
        <button type="button" className={boton} onClick={() => fijar(escala / 1.5)} aria-label={t('museo.zoom.menos', 'Alejar')} title={t('museo.zoom.menos', 'Alejar')}>
          <Icono nombre="quitar" />
        </button>
        <button type="button" className={boton} onClick={onCerrar} aria-label={t('visor.cerrar', 'Cerrar')} title={t('visor.cerrar', 'Cerrar')}>
          <Icono nombre="cerrar" />
        </button>
      </div>
      {src === url && enAlta(url) !== url && (
        <p className="absolute bottom-4 start-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white/70">
          {t('museo.zoom.cargando', 'Cargando la imagen en alta…')}
        </p>
      )}
    </div>,
    document.body,
  )
}
