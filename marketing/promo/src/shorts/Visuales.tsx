import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion'
import { TINTA, miles, momento, type DatosShort, type Marca, type Palabra, type Visual } from './datos'

const ANCHO = 960
const ease = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) } as const

/** Entrada con resorte (0 → 1) a partir del frame `d`. */
function useResorte(d = 0, damping = 12) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return spring({ frame: frame - d, fps, config: { damping, mass: 0.7 } })
}

/** Dónde va la tarjeta del visual (piso de arriba de la composición). */
export const TARJETA = { left: 50, top: 268, width: 980, height: 800 }

/**
 * El visual de una línea dentro de una tarjeta tipo app (piso de arriba): bordes redondos,
 * sombra suave, la etiqueta del titular como pastilla arriba y, si la hay, la imagen de
 * referencia o la casa como fondo de la tarjeta. Entra deslizándose; el fondo no se mueve.
 */
export function VisualShort({ v, datos, color, tinta, frames, palabras, casa, titular }: { v: Visual; datos: DatosShort; color: string; tinta: string; frames: number; palabras: Palabra[]; casa?: string; titular?: string }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  /** Fotograma en que la voz dice `en`: ahí arranca lo que va sincronizado. */
  const cuando = (en?: string) => Math.round(momento(palabras, en) * 30)
  const entra = spring({ frame, fps, config: { damping: 15, mass: 0.7 } })
  const imagen = v.t === 'imagen' ? datos.imagenes[v.archivo] : undefined
  const fondo = imagen?.ruta ?? casa
  const zoom = interpolate(frame, [0, 400], [1.02, 1.14])
  const etiqueta = spring({ frame: frame - 6, fps, config: { damping: 12 } })
  return (
    <div
      style={{
        position: 'absolute',
        ...TARJETA,
        borderRadius: 48,
        overflow: 'hidden',
        background: '#fff',
        border: '2px solid #e2e8f0',
        boxShadow: '0 24px 70px #0f172a26, 0 4px 14px #0f172a14',
        transform: `translateY(${(1 - entra) * 60}px) scale(${0.95 + entra * 0.05})`,
        opacity: Math.min(1, entra * 1.6),
      }}
    >
      {fondo && (
        <Img src={staticFile(fondo)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: casa && !imagen ? 'blur(3px)' : undefined }} />
      )}
      {/* Sobre la casa, un velo blanco para que el visual se lea. */}
      {casa && !imagen && <div style={{ position: 'absolute', inset: 0, background: '#ffffffc7' }} />}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: titular ? 70 : 0 }}>
        <div style={{ transform: 'scale(0.9)' }}>
          {v.t === 'titular' && <Grande texto={v.texto} sub={v.sub} partes={v.partes?.map((p) => ({ t: p.t, f: cuando(p.en) }))} color={color} tinta={tinta} />}
          {v.t === 'billetes' && <Billetes desde={cuando(v.en)} texto={v.texto} sub={v.sub} color={color} tinta={tinta} />}
          {v.t === 'contador' && <Contador v={v} desde={cuando(v.en)} color={color} tinta={tinta} />}
          {v.t === 'curva' && <Curva modo={v.modo} color={color} tinta={tinta} frames={frames} />}
          {v.t === 'rueda' && <Rueda gira={!!v.gira} />}
          {v.t === 'estrella' && <Estrella color={color} tinta={tinta} frames={frames} />}
          {v.t === 'linea' && <Linea hitos={v.hitos} corona={!!v.corona} oscuro={!!v.oscuro} tinta={tinta} frames={frames} />}
          {v.t === 'suscribete' && <Suscribete frames={frames} />}
        </div>
      </div>
      {titular && (
        <div style={{ position: 'absolute', left: 32, top: 30, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 28px', borderRadius: 999, background: color, color: TINTA, fontSize: 44, fontWeight: 900, boxShadow: '0 6px 18px #0f172a26', transform: `scale(${etiqueta})`, transformOrigin: '0 50%' }}>
          {titular}
        </div>
      )}
      {imagen && <Credito texto={imagen.credito} />}
      {v.marca && <Sello marca={v.marca} />}
    </div>
  )
}

function Grande({ texto, sub, partes, color, tinta }: { texto: string; sub?: string; partes?: { t: string; f: number }[]; color: string; tinta: string }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const r = useResorte(2, 9)
  const r2 = useResorte(partes ? (partes.at(-1)?.f ?? 0) + 6 : 10)
  // Con `partes`, cada trozo brota cuando la voz lo dice («72», «÷ 7», «≈ 10»).
  const trozo = (p: { t: string; f: number }) => {
    const a = spring({ frame: frame - p.f, fps, config: { damping: 9, mass: 0.6 } })
    return <span key={p.t} style={{ display: 'inline-block', transform: `scale(${a})`, opacity: Math.min(1, a * 2), margin: '0 14px' }}>{p.t}</span>
  }
  const largo = texto.length > 8
  return (
    <div style={{ textAlign: 'center', transform: `scale(${0.6 + r * 0.4})`, opacity: r }}>
      <div style={{ fontSize: largo ? 150 : 300, fontWeight: 900, lineHeight: 1.05, color: TINTA, textShadow: `0 10px 0 ${color}` }}>{partes ? partes.map(trozo) : texto}</div>
      {sub && <div style={{ marginTop: 40, fontSize: 64, fontWeight: 800, color: tinta, opacity: r2, transform: `translateY(${(1 - r2) * 40}px)` }}>{sub}</div>}
    </div>
  )
}

function Contador({ v, desde, color, tinta }: { v: Extract<Visual, { t: 'contador' }>; desde: number; color: string; tinta: string }) {
  const frame = useCurrentFrame()
  const r = useResorte(0)
  // Cuenta desde que la voz dice la cifra (`en`) hasta que la termina, más o menos.
  const n = interpolate(frame, [desde + 2, desde + 30], [v.desde ?? 0, v.hasta], ease)
  return (
    <div style={{ textAlign: 'center', transform: `scale(${0.7 + r * 0.3})` }}>
      <div style={{ fontSize: 220, fontWeight: 900, color: TINTA, fontVariantNumeric: 'tabular-nums', textShadow: `0 10px 0 ${color}` }}>
        {v.prefijo}
        {miles(n)}
      </div>
      {v.etiqueta && <div style={{ fontSize: 60, fontWeight: 800, color: tinta, marginTop: 30, opacity: interpolate(frame, [20, 34], [0, 1], ease) }}>{v.etiqueta}</div>}
    </div>
  )
}

/** Un fajo de billetes que, cuando la voz dice «duplica», se copia a sí mismo: ×2. */
function Billetes({ desde, texto, sub, color, tinta }: { desde: number; texto: string; sub?: string; color: string; tinta: string }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const entra = spring({ frame, fps, config: { damping: 11 } })
  const copia = spring({ frame: frame - desde, fps, config: { damping: 10, mass: 0.7 } })
  const x2 = spring({ frame: frame - desde - 8, fps, config: { damping: 8 } })
  const fajo = (dx: number, escala: number, op: number) => (
    <g transform={`translate(${dx} 0) scale(${escala})`} opacity={op} style={{ transformOrigin: '0 0' }}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${-150 + i * 6} ${40 - i * 18})`}>
          <rect width={300} height={150} rx={14} fill="#16a34a" stroke="#14532d" strokeWidth={5} />
          <rect x={14} y={14} width={272} height={122} rx={10} fill="none" stroke="#bbf7d0" strokeWidth={4} />
          <circle cx={150} cy={75} r={38} fill="#bbf7d0" />
          <text x={150} y={92} textAnchor="middle" fontSize={50} fontWeight={900} fill="#14532d">$</text>
        </g>
      ))}
    </g>
  )
  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={820} height={330} viewBox="-410 -150 820 330">
        {fajo(-170 * copia, entra, 1)}
        {fajo(170 * copia, copia, copia)}
      </svg>
      <div style={{ fontSize: 210, fontWeight: 900, color: TINTA, textShadow: `0 10px 0 ${color}`, transform: `scale(${x2})`, height: 230 }}>{texto}</div>
      {sub && <div style={{ fontSize: 60, fontWeight: 800, color: tinta, opacity: x2 }}>{sub}</div>}
    </div>
  )
}

/** 10 000 al 7 % durante 10 años (el ejemplo de la entrada): simple → 17 000, compuesto → 19 671. */
function Curva({ modo, color, tinta, frames }: { modo: 'simple' | 'ambas' | 'deuda'; color: string; tinta: string; frames: number }) {
  const frame = useCurrentFrame()
  const W = 900
  const H = 760
  const pad = { l: 40, r: 40, t: 60, b: 90 }
  const ymax = modo === 'deuda' ? 40000 : 21000
  const ymin = 9000
  const x = (n: number) => pad.l + (n / 10) * (W - pad.l - pad.r)
  const y = (v: number) => H - pad.b - ((v - ymin) / (ymax - ymin)) * (H - pad.t - pad.b)
  const camino = (f: (n: number) => number) =>
    Array.from({ length: 41 }, (_, i) => i / 4).map((n, i) => `${i ? 'L' : 'M'}${x(n).toFixed(1)},${y(f(n)).toFixed(1)}`).join(' ')
  const simple = (n: number) => 10000 * (1 + 0.07 * n)
  const compuesto = (n: number) => 10000 * 1.07 ** n
  // Deuda de tarjeta con tasa alta (solo la forma: sin cifras en pantalla).
  const deuda = (n: number) => 10000 * 1.13 ** n
  const avance = interpolate(frame, [6, Math.min(frames - 10, 75)], [0, 1], ease)
  const trazo = (largo: number, a: number) => ({ strokeDasharray: largo, strokeDashoffset: largo * (1 - a) })
  const L = 1400
  const etiqueta = (n: number, v: number, texto: string, c: string, a: number, abajo = false) => (
    <text x={x(n) - 10} y={y(v) + (abajo ? 70 : -24)} textAnchor="end" fontSize={52} fontWeight={800} fill={c} opacity={a}>{texto}</text>
  )
  const fin = interpolate(avance, [0.85, 1], [0, 1], ease)
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#94a3b8" strokeWidth={4} />
      <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#94a3b8" strokeWidth={4} />
      <text x={W - pad.r} y={H - 30} textAnchor="end" fontSize={40} fill="#475569">10 años →</text>
      {modo === 'deuda' ? (
        <>
          <path d={camino(deuda)} fill="none" stroke="#ef4444" strokeWidth={14} strokeLinecap="round" style={trazo(L, avance)} />
          {etiqueta(10, deuda(10), 'Tu deuda', '#ef4444', fin)}
        </>
      ) : (
        <>
          {modo === 'ambas' && (
            <path d={`${camino(compuesto)} L${x(10)},${y(simple(10))} ${camino(simple).replace('M', 'L').split(' ').reverse().join(' ')} Z`} fill={color} opacity={0.3 * fin} />
          )}
          <path d={camino(simple)} fill="none" stroke="#94a3b8" strokeWidth={10} strokeLinecap="round" style={modo === 'simple' ? trazo(L, avance) : undefined} />
          {etiqueta(10, simple(10), '17 000', '#475569', modo === 'simple' ? fin : 1, modo === 'ambas')}
          {modo === 'ambas' && (
            <>
              <path d={camino(compuesto)} fill="none" stroke={tinta} strokeWidth={14} strokeLinecap="round" style={trazo(L, avance)} />
              {etiqueta(10, compuesto(10), '19 671', tinta, fin)}
            </>
          )}
        </>
      )}
    </svg>
  )
}

/** El crédito de la imagen de fondo, abajo a la derecha del área del visual. */
function Credito({ texto }: { texto: string }) {
  return <div style={{ position: 'absolute', right: 20, bottom: 18, fontSize: 26, color: '#fff', background: '#0f172aa6', padding: '6px 16px', borderRadius: 12 }}>{texto}</div>
}

/** Un auto de lado levantado con el gato: la rueda en el aire gira (o se queda quieta). */
function Rueda({ gira }: { gira: boolean }) {
  const frame = useCurrentFrame()
  // El auto gira sobre la rueda trasera (apoyada): la delantera sube con el gato.
  const th = (interpolate(frame, [4, 30], [0, 7], ease) * Math.PI) / 180
  const fx = 680 - 460 * Math.cos(th)
  const fy = 510 - 460 * Math.sin(th)
  const giro = gira ? frame * 9 : 0
  return (
    <svg width={900} height={700} viewBox="0 0 900 700">
      <rect x={0} y={600} width={900} height={14} fill="#94a3b8" />
      <g transform={`rotate(${(-th * 180) / Math.PI} 680 510)`}>
        <path d="M90 470 Q110 360 260 340 L360 250 Q420 220 560 225 L680 330 Q800 345 820 470 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth={8} />
        <path d="M380 265 L530 262 L620 335 L330 335 Z" fill="#bae6fd" />
      </g>
      <g transform="translate(680 510)">
        <circle r={90} fill="#111827" />
        <circle r={45} fill="#9ca3af" />
      </g>
      <g transform={`translate(${fx} ${fy}) rotate(${giro})`}>
        <circle r={90} fill="#111827" />
        <circle r={48} fill="#d1d5db" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={30 * Math.cos((a * Math.PI) / 180)} cy={30 * Math.sin((a * Math.PI) / 180)} r={8} fill="#374151" />
        ))}
      </g>
      {/* El gato, bajo el costado delantero */}
      <path d={`M300 604 L340 ${fy - 60} L380 604`} stroke="#f59e0b" strokeWidth={14} fill="none" strokeLinejoin="round" />
      {gira && (
        <g opacity={interpolate(frame, [10, 20], [0, 1], ease)} stroke="#f87171" strokeWidth={10} fill="none" strokeLinecap="round">
          <path d={`M${fx - 120} ${fy - 130} A130 130 0 0 1 ${fx + 120} ${fy - 130}`} />
          <path d={`M${fx + 120} ${fy - 130} l-8 -38 M${fx + 120} ${fy - 130} l-38 6`} />
        </g>
      )}
    </svg>
  )
}

/** Cinco birlos en pentágono: se aprietan en estrella 1 → 3 → 5 → 2 → 4. */
function Estrella({ color, tinta, frames }: { color: string; tinta: string; frames: number }) {
  const frame = useCurrentFrame()
  const orden = [0, 2, 4, 1, 3]
  const pos = (i: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    return [450 + 220 * Math.cos(a), 400 + 220 * Math.sin(a)]
  }
  const paso = Math.max(10, Math.floor((frames - 20) / 6))
  const hecho = (k: number) => interpolate(frame, [10 + k * paso, 10 + k * paso + 8], [0, 1], ease)
  return (
    <svg width={900} height={800} viewBox="0 0 900 800">
      <circle cx={450} cy={400} r={340} fill="#1f2937" stroke="#4b5563" strokeWidth={16} />
      <circle cx={450} cy={400} r={110} fill="#374151" />
      {orden.slice(1).map((b, k) => {
        const [x1, y1] = pos(orden[k])
        const [x2, y2] = pos(b)
        const a = hecho(k + 1)
        return <line key={k} x1={x1} y1={y1} x2={x1 + (x2 - x1) * a} y2={y1 + (y2 - y1) * a} stroke={tinta} strokeWidth={12} strokeLinecap="round" opacity={0.9} />
      })}
      {orden.map((b, k) => {
        const [cx, cy] = pos(b)
        const a = hecho(k)
        return (
          <g key={b}>
            <circle cx={cx} cy={cy} r={56} fill={a > 0.5 ? color : '#cbd5e1'} stroke="#111827" strokeWidth={6} />
            <text x={cx} y={cy + 22} textAnchor="middle" fontSize={64} fontWeight={900} fill="#111827" opacity={a}>{k + 1}</text>
          </g>
        )
      })}
    </svg>
  )
}

function Linea({ hitos, corona, oscuro, tinta, frames }: { hitos: { a: number; texto: string }[]; corona: boolean; oscuro: boolean; tinta: string; frames: number }) {
  const frame = useCurrentFrame()
  const paso = Math.max(12, Math.floor((frames - 20) / (hitos.length + 1)))
  const c = oscuro ? '#dc2626' : tinta
  // Los hitos se reparten entre x = 170 y x = 790 (centros): caben 3 de 300 de ancho sin salirse.
  const centro = (i: number) => (hitos.length === 1 ? ANCHO / 2 : 170 + (i / (hitos.length - 1)) * (ANCHO - 340))
  const LINEA = 400
  return (
    <div style={{ width: ANCHO, position: 'relative', height: 760 }}>
      {oscuro && <div style={{ position: 'absolute', inset: -200, background: 'radial-gradient(circle, #fecaca, transparent 70%)' }} />}
      <div style={{ position: 'absolute', left: 40, right: 40, top: LINEA - 6, height: 12, borderRadius: 6, background: '#e2e8f0' }} />
      <div style={{ position: 'absolute', left: 40, top: LINEA - 6, height: 12, borderRadius: 6, background: c, width: interpolate(frame, [4, 10 + paso * hitos.length], [0, ANCHO - 80], ease) }} />
      {hitos.map((h, i) => {
        const a = interpolate(frame, [8 + i * paso, 16 + i * paso], [0, 1], ease)
        const x = centro(i)
        const caja = { position: 'absolute', left: x - 150, width: 300, textAlign: 'center', opacity: a } as const
        return (
          <div key={h.a}>
            {corona && i === hitos.length - 1 && <div style={{ ...caja, top: 90, fontSize: 130, transform: `scale(${a})` }}>👑</div>}
            <div style={{ ...caja, top: 250, fontSize: 100, fontWeight: 900, color: TINTA, transform: `translateY(${(1 - a) * 30}px)` }}>{h.a}</div>
            <div style={{ position: 'absolute', left: x - 26, top: LINEA - 26, width: 52, height: 52, borderRadius: 26, background: c, border: '8px solid #fff', transform: `scale(${a})` }} />
            <div style={{ ...caja, top: LINEA + 50, fontSize: 46, fontWeight: 700, color: c, lineHeight: 1.12 }}>{h.texto}</div>
          </div>
        )
      })}
    </div>
  )
}

/** Botón de suscribirse: el cursor lo pulsa y la campana suena. */
function Suscribete({ frames }: { frames: number }) {
  const frame = useCurrentFrame()
  const r = useResorte(0, 10)
  const clic = Math.min(40, Math.floor(frames * 0.45))
  const pulsado = frame >= clic
  const cursor = interpolate(frame, [clic - 18, clic], [1, 0], ease)
  const golpe = interpolate(frame, [clic, clic + 4, clic + 10], [1, 0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const campana = pulsado ? Math.sin((frame - clic) * 0.9) * 22 * Math.exp(-(frame - clic) / 18) : 0
  return (
    <div style={{ position: 'relative', transform: `scale(${(0.7 + r * 0.3) * golpe})`, display: 'flex', alignItems: 'center', gap: 36 }}>
      <div style={{ padding: '44px 80px', borderRadius: 999, fontSize: 82, fontWeight: 900, letterSpacing: 2, background: pulsado ? '#e4e4e7' : '#ef2b2b', color: pulsado ? '#52525b' : '#fff', boxShadow: pulsado ? 'none' : '0 0 80px #ef2b2b88' }}>
        {pulsado ? 'SUSCRITO' : 'SUSCRÍBETE'}
      </div>
      <div style={{ fontSize: 130, transform: `rotate(${campana}deg)`, transformOrigin: '50% 10%' }}>🔔</div>
      <svg width={120} height={120} viewBox="0 0 24 24" style={{ position: 'absolute', left: 330 + cursor * 160, top: 110 + cursor * 220, opacity: frame < clic + 12 ? 1 : 0 }}>
        <path d="M5 2 L5 19 L9.5 15 L12.5 22 L15 21 L12 14 L18 14 Z" fill="#fff" stroke="#111" strokeWidth={1.2} />
      </svg>
    </div>
  )
}

/** ✓ o ✗ grande, arriba a la derecha del visual. */
function Sello({ marca }: { marca: Marca }) {
  const r = useResorte(6, 8)
  const bien = marca === 'bien'
  return (
    <div style={{ position: 'absolute', right: 30, top: 30, width: 170, height: 170, borderRadius: 100, background: bien ? '#22c55e' : '#ef4444', color: '#fff', fontSize: 120, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${r}) rotate(${(1 - r) * -40}deg)`, boxShadow: '0 12px 40px #0008' }}>
      {bien ? '✓' : '✗'}
    </div>
  )
}
