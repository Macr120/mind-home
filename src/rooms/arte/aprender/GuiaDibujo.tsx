import { useEffect, useRef, useState } from 'react'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { BotonPrimario, Spinner, TARJETA } from '../../_shared/ui'
import { ALTO, ANCHO } from '../ejemplos'
import { crearDibujoGuia, GUIAS_DIBUJO, pintarGuia, type PasoGuia } from './guias'

/** Un paso de la guía: lo hecho en gris y lo nuevo con el color del cuarto. */
function Lamina({ pasos, hasta, color }: { pasos: PasoGuia[]; hasta: number; color: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, ANCHO, ALTO)
    pintarGuia(ctx, pasos, hasta, color)
  }, [pasos, hasta, color])
  // Siempre sobre blanco, como el lienzo: así se lee igual en modo claro y oscuro.
  // Estilo en línea: el tema remapea `bg-white` de Tailwind.
  return <canvas ref={ref} width={ANCHO} height={ALTO} className="block aspect-video w-full rounded-lg" style={{ background: '#ffffff' }} />
}

/**
 * La guía para dibujar de una lección: sus pasos ilustrados y el botón que
 * crea un dibujo con la guía en una capa tenue para dibujar encima.
 */
export function GuiaDibujo({
  leccionId,
  dibujo,
  color,
  onAbrirDibujo,
}: {
  leccionId: string
  dibujo: { titulo: string; pasos: string[] }
  color: string
  onAbrirDibujo: (id: number) => void
}) {
  const t = useT()
  const pasos = GUIAS_DIBUJO[leccionId]
  const [creando, setCreando] = useState(false)
  if (!pasos?.length) return null

  async function dibujar() {
    setCreando(true)
    try {
      const id = await crearDibujoGuia(leccionId, t('arte.ap.guia.nombre', 'Guía: {titulo}', { titulo: dibujo.titulo }), {
        guia: t('arte.ap.guia.capaGuia', 'Guía'),
        tuyo: t('arte.ap.guia.capaTuya', 'Tu dibujo'),
      })
      onAbrirDibujo(id)
    } finally {
      setCreando(false)
    }
  }

  return (
    <div className={`${TARJETA} space-y-3 text-sm`} data-tut="arte.ap.guia">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/50">
        <Icono nombre="pincel" /> {t('arte.ap.guia.titulo', 'Guía para dibujar')}
      </div>
      <div className="font-semibold">{dibujo.titulo}</div>
      <ol className="grid gap-3 sm:grid-cols-2">
        {pasos.map((_, i) => (
          <li key={i} className="space-y-1.5">
            <Lamina pasos={pasos} hasta={i} color={color} />
            <div className="flex gap-2 text-white/80">
              <span className="grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold" style={{ background: color }}>
                {i + 1}
              </span>
              <span>{dibujo.pasos[i]}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <BotonPrimario color={color} onClick={() => void dibujar()} disabled={creando}>
          {creando ? <Spinner /> : <Icono nombre="pincel" />} {t('arte.ap.guia.dibujar', 'Dibujar con esta guía')}
        </BotonPrimario>
        <span className="text-xs text-white/50">
          {t('arte.ap.guia.ayuda', 'Se abre un lienzo nuevo con la guía en una capa tenue: dibuja encima en tu capa y luego oculta la guía.')}
        </span>
      </div>
    </div>
  )
}
