import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { TINTA, type DatosShort } from './datos'

/** Los iconos de las tiendas (los mismos de marketing/guias/tarjeta.mjs). */
const ICONOS: Record<string, string> = {
  web: '<svg viewBox="0 0 24 24"><g fill="none" stroke="#1c2333" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.6 3.9 5.8 3.9 9.5s-1.3 6.9-3.9 9.5M12 2.5C9.4 5.1 8.1 8.3 8.1 12s1.3 6.9 3.9 9.5"/></g></svg>',
  play: '<svg viewBox="0 0 24 24"><path fill="#00a0ff" d="M4 2.5v19l9.3-9.5z"/><path fill="#00e676" d="M4 2.5l9.3 9.5 3.3-3.3z"/><path fill="#ff3d44" d="M4 21.5l9.3-9.5 3.3 3.3z"/><path fill="#ffc400" d="M16.6 8.7 13.3 12l3.3 3.3 3.9-2.2c.8-.5.8-1.7 0-2.2z"/></svg>',
  apple: '<svg viewBox="0 0 24 24"><path fill="#1c2333" d="M12.15 6.9c-.95 0-2.42-1.08-3.96-1.04-2.04.03-3.91 1.18-4.96 3.01-2.12 3.68-.55 9.1 1.52 12.09 1.01 1.45 2.21 3.09 3.79 3.04 1.52-.07 2.09-.99 3.94-.99 1.83 0 2.35.99 3.96.95 1.64-.03 2.68-1.48 3.68-2.95 1.16-1.69 1.64-3.33 1.66-3.42-.04-.01-3.18-1.22-3.22-4.86-.03-3.04 2.48-4.49 2.6-4.56-1.43-2.09-3.62-2.32-4.39-2.38-2-.16-3.68 1.09-4.61 1.09zm3.38-3.07c.84-1.01 1.4-2.43 1.25-3.83-1.21.05-2.66.81-3.53 1.82-.78.9-1.45 2.34-1.27 3.71 1.34.1 2.71-.69 3.56-1.7"/></svg>',
  microsoft: '<svg viewBox="0 0 24 24"><path fill="#f25022" d="M2 2h9.5v9.5H2z"/><path fill="#7fba00" d="M12.5 2H22v9.5h-9.5z"/><path fill="#00a4ef" d="M2 12.5h9.5V22H2z"/><path fill="#ffb900" d="M12.5 12.5H22V22h-9.5z"/></svg>',
}
const PLATAFORMAS = [
  { icono: 'web', nombre: 'Web' },
  { icono: 'play', nombre: 'Android' },
  { icono: 'apple', nombre: 'Apple' },
  { icono: 'microsoft', nombre: 'Windows' },
]

/** Cierre: logo de MindHaOS en grande, la invitación y los logos de las cuatro plataformas. */
export function Cierre({ datos, color, tinta }: { datos: DatosShort; color: string; tinta: string }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const r = (d: number) => spring({ frame: frame - d, fps, config: { damping: 12 } })
  const flecha = Math.sin(frame / 5) * 12
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: `radial-gradient(circle at 50% 35%, ${color}40, transparent 55%), #fff`, color: TINTA }}>
      <Img src={staticFile(datos.logo)} style={{ width: 330, height: 330, borderRadius: 80, transform: `scale(${r(0)}) rotate(${(1 - r(0)) * -30}deg)`, boxShadow: '0 24px 60px #0f172a40' }} />
      <div style={{ fontSize: 150, fontWeight: 900, marginTop: 36, opacity: r(6), transform: `translateY(${(1 - r(6)) * 40}px)` }}>MindHaOS</div>
      <div style={{ fontSize: 66, fontWeight: 900, marginTop: 26, opacity: r(12) }}>Construye tu casa mental</div>
      <div style={{ fontSize: 48, fontWeight: 700, marginTop: 14, color: tinta, opacity: r(16), maxWidth: 900, lineHeight: 1.2 }}>o navega la enciclopedia interactiva</div>
      <div style={{ display: 'flex', gap: 34, marginTop: 70 }}>
        {PLATAFORMAS.map((p, i) => (
          <div key={p.icono} style={{ transform: `scale(${r(20 + i * 4)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 170, height: 170, borderRadius: 40, background: '#fff', border: '3px solid #e2e8f0', boxShadow: '0 10px 30px #0f172a26', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 104, height: 104 }} dangerouslySetInnerHTML={{ __html: ICONOS[p.icono] }} />
            </div>
            <div style={{ fontSize: 38, fontWeight: 700 }}>{p.nombre}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 70, fontSize: 54, fontWeight: 900, padding: '20px 44px', borderRadius: 999, background: color, opacity: r(36), transform: `scale(${r(36)})` }}>
        Link en la descripción <span style={{ display: 'inline-block', transform: `translateY(${flecha}px)` }}>↓</span>
      </div>
    </AbsoluteFill>
  )
}
