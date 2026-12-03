import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { cargarFuentes, familiaDe } from '../fuentes'
import { PILARES, SHORTS, TINTA, planDe, type DatosShort, type Palabra } from './datos'
import { VisualShort } from './Visuales'
import { Cierre } from './Cierre'

/** Música bajo la voz y más alta donde no hay voz. */
const MUSICA = { voz: 0.07, sola: 0.16 }

/** Segundos de cada efecto: su Sequence dura el sonido entero (antes se cortaban con la escena). */
const EFECTOS: Record<string, number> = { whoosh: 0.5, golpe: 3.11, wow: 1.9, nice: 3.14, faa: 1.75, click: 0.39, bruh: 0.77, 'jeje-boy': 1.92, sus: 2.9, aaa: 5.28 }

/** Los efectos de todo el short, en una capa aparte de las escenas: whoosh en cada corte, golpe con cada titular y el `sfx` de la línea al terminar su voz. */
function efectosDe(datos: DatosShort, escenas: { id: string; desde: number }[]) {
  return escenas.flatMap((e, i) => {
    const l = datos.guion.lineas[i]
    const lista: { desde: number; sonido: string; volumen: number }[] = []
    if (i > 0) lista.push({ desde: e.desde, sonido: 'whoosh', volumen: 0.28 })
    if (l.titular) lista.push({ desde: e.desde + 6, sonido: 'golpe', volumen: 0.12 })
    if (l.sfx) lista.push({ desde: e.desde + Math.ceil(datos.voz[l.id].seg * 30) - 4, sonido: l.sfx, volumen: 0.45 })
    return lista
  })
}

export const Short: React.FC<{ entrada: string }> = ({ entrada }) => {
  const datos = SHORTS[entrada]
  const { guion } = datos
  cargarFuentes(datos.idioma)
  const { escenas, total } = planDe(datos)
  const pilar = PILARES[guion.pilar]
  const hablando = (f: number) => escenas.some((e) => f >= e.desde && f < e.desde + Math.ceil(datos.voz[e.id].seg * 30))
  return (
    <AbsoluteFill style={{ fontFamily: familiaDe(datos.idioma), background: '#fff', color: TINTA }}>
      {/* Un solo fondo para todo el video: blanco con el brillo del pilar (no cambia entre cortes). */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 85% 8%, ${pilar.color}38, transparent 42%), radial-gradient(circle at 8% 70%, ${pilar.color}22, transparent 45%), #fff` }} />
      <Audio src={staticFile(datos.musica)} volume={(f) => (f > total - 20 ? MUSICA.sola * ((total - f) / 20) : hablando(f) ? MUSICA.voz : MUSICA.sola)} />
      {escenas.map((e, i) => {
        const l = guion.lineas[i]
        const casa = datos.casa && (i === 0 || l.visual.t === 'suscribete') ? datos.casa : undefined
        return (
          <Sequence key={e.id} from={e.desde} durationInFrames={e.frames}>
            <Audio src={staticFile(datos.voz[l.id].ruta)} />
            {l.visual.t === 'cierre' ? (
              <Cierre datos={datos} color={pilar.color} tinta={pilar.tinta} />
            ) : (
              <>
                <VisualShort v={l.visual} datos={datos} color={pilar.color} tinta={pilar.tinta} frames={e.frames} palabras={datos.voz[l.id].palabras} casa={casa} titular={l.titular} />
                <Personaje poses={datos.poses[l.pose]} boca={datos.voz[l.id].boca} />
                <Subtitulo palabras={datos.voz[l.id].palabras} tinta={pilar.tinta} />
              </>
            )}
          </Sequence>
        )
      })}
      {efectosDe(datos, escenas).map((ef, k) => (
        <Sequence key={k} from={ef.desde} durationInFrames={Math.ceil(EFECTOS[ef.sonido] * 30) + 2}>
          <Audio src={staticFile(`sonidos/${ef.sonido}.mp3`)} volume={ef.volumen} />
        </Sequence>
      ))}
      <Cabecera datos={datos} pilar={pilar} hasta={escenas.at(-1)!.desde} />
      <Bucle total={total} />
      {guion.aviso && <div style={{ position: 'absolute', right: 40, bottom: 30, fontSize: 28, color: '#475569', background: '#ffffffcc', padding: '6px 16px', borderRadius: 12 }}>{guion.aviso}</div>}
    </AbsoluteFill>
  )
}

/** Fondo de la portada: la casa desenfocada y aclarada, o blanco con un brillo del pilar. */
type Fondo = { t: 'casa'; ruta: string } | { t: 'blanco' }
function FondoEscena({ fondo, color }: { fondo: Fondo; color: string }) {
  const frame = useCurrentFrame()
  if (fondo.t === 'blanco')
    return <AbsoluteFill style={{ background: `radial-gradient(circle at 85% 12%, ${color}33, transparent 40%), radial-gradient(circle at 10% 90%, ${color}26, transparent 45%), #fff` }} />
  const zoom = interpolate(frame, [0, 400], [1.04, 1.18])
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#fff' }}>
      <Img
        src={staticFile(fondo.ruta)}
        // La casa va desenfocada (profundidad de campo): el plano de las Guías trae a su narrador, y aquí el que habla es el del pilar.
        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: fondo.t === 'casa' ? 'blur(9px)' : undefined }}
      />
      {fondo.t === 'casa' && <AbsoluteFill style={{ background: '#ffffff40' }} />}
      {/* Blanco arriba (cabecera) y abajo (personaje y titular), para que todo se lea. */}
      <AbsoluteFill style={{ background: 'linear-gradient(#ffffffd9 0%, #ffffff00 14%, #ffffff00 58%, #ffffffb3 100%)' }} />
    </AbsoluteFill>
  )
}

/**
 * La cabecera como pop up: primero brotan los dos logos (MindHaOS y el icono del pilar),
 * luego cada uno se abre en su nombre y debajo cae el tema numerado. Se va antes del cierre.
 */
function Cabecera({ datos, pilar, hasta }: { datos: DatosShort; pilar: (typeof PILARES)[string]; hasta: number }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 10, mass: 0.6 } })
  const abre = (d: number) => spring({ frame: frame - d, fps, config: { damping: 16 } })
  const sale = interpolate(frame, [hasta - 8, hasta], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const pastilla = (borde: string) =>
    ({ display: 'flex', alignItems: 'center', gap: 14, padding: 10, borderRadius: 999, background: '#fff', border: `4px solid ${borde}`, boxShadow: '0 8px 26px #0f172a2e', whiteSpace: 'nowrap', overflow: 'hidden' }) as const
  /** El texto que se despliega a la derecha de un logo (ancho de 0 a `max`). */
  const texto = (a: number, max: number, estilo: React.CSSProperties, t: React.ReactNode) => (
    <span style={{ maxWidth: a * max, opacity: a, overflow: 'hidden', paddingRight: a * 18, ...estilo }}>{t}</span>
  )
  return (
    <div style={{ position: 'absolute', left: 44, top: 54, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, opacity: sale, transform: `translateY(${(1 - sale) * -40}px)` }}>
      <Sequence from={2} durationInFrames={20}>
        <Audio src={staticFile('sonidos/click.mp3')} volume={0.35} />
      </Sequence>
      <Sequence from={9} durationInFrames={20}>
        <Audio src={staticFile('sonidos/click.mp3')} volume={0.35} />
      </Sequence>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ ...pastilla('#e2e8f0'), transform: `scale(${pop(2)})` }}>
          <Img src={staticFile(datos.logo)} style={{ width: 64, height: 64, borderRadius: 18 }} />
          {texto(abre(18), 320, { fontSize: 36, fontWeight: 900 }, 'MindHaOS')}
        </div>
        <div style={{ ...pastilla(pilar.color), transform: `scale(${pop(9)})` }}>
          <span style={{ width: 64, height: 64, borderRadius: 32, background: `${pilar.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>{pilar.icono}</span>
          {texto(abre(24), 640, { fontSize: 32, fontWeight: 800, color: pilar.tinta }, pilar.nombre)}
        </div>
      </div>
      <div style={{ ...pastilla(pilar.color), padding: '10px 30px 10px 10px', background: pilar.color, opacity: abre(32), transform: `translateY(${(1 - abre(32)) * -30}px) scale(${0.8 + abre(32) * 0.2})`, transformOrigin: '0 0' }}>
        <span style={{ minWidth: 76, height: 76, padding: '0 22px', borderRadius: 38, background: TINTA, color: '#fff', fontSize: 40, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap' }}>{datos.codigo}</span>
        <span style={{ fontSize: 46, fontWeight: 900, color: TINTA }}>{datos.titulo}</span>
      </div>
    </div>
  )
}

/** El final se funde en blanco, como empieza el video: en bucle, el corte no se nota. */
function Bucle({ total }: { total: number }) {
  const frame = useCurrentFrame()
  const a = interpolate(frame, [total - 12, total - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  return a > 0 ? <AbsoluteFill style={{ background: '#fff', opacity: a }} /> : null
}

/** Frases de hasta 4 palabras, cortadas también en las pausas de la voz (comas y puntos). */
function frases(palabras: Palabra[]): Palabra[][] {
  const grupos: Palabra[][] = []
  for (const p of palabras) {
    const g = grupos.at(-1)
    const prev = g?.at(-1)
    if (!g || g.length >= 4 || (prev && p.ini - prev.fin > 0.22)) grupos.push([p])
    else g.push(p)
  }
  return grupos
}

/** Lo que importa de la frase va en el color del pilar: cifras y palabras largas. */
const esClave = (t: string) => /\d/.test(t) || t.normalize('NFD').replace(/[̀-ͯ]/g, '').length >= 7

/**
 * El subtítulo, en el piso de en medio: una frase corta centrada, en letra con remate, sin
 * cajas; cada palabra aparece cuando se dice y las clave van en el color del pilar.
 */
function Subtitulo({ palabras, tinta }: { palabras: Palabra[]; tinta: string }) {
  const frame = useCurrentFrame()
  const t = frame / 30
  const g = frases(palabras).findLast((x) => x[0].ini <= t + 0.05)
  if (!g || t > g[g.length - 1].fin + 0.5) return null
  return (
    <div style={{ position: 'absolute', left: 50, right: 50, top: 1088, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0 22px', fontFamily: "Georgia, 'Times New Roman', serif" }}>
      {g.map((p) => {
        const a = interpolate(t, [p.ini - 0.06, p.ini + 0.08], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        return (
          <span key={p.ini} style={{ fontSize: 76, fontWeight: 700, letterSpacing: -0.5, color: esClave(p.t) ? tinta : TINTA, opacity: a, transform: `translateY(${(1 - a) * 14}px)`, textShadow: '0 0 18px #fff, 0 0 6px #fff' }}>
            {p.t}
          </span>
        )
      })}
    </div>
  )
}

/**
 * El personaje del pilar abajo a la izquierda: entra con resorte, se balancea y HABLA: la
 * boca se abre y se cierra con la voz (`boca`, un «0»/«1» por fotograma). Las dos capturas
 * van montadas y se alterna su opacidad, para que no parpadee al cargar.
 */
function Personaje({ poses, boca }: { poses: { cerrada: string; abierta: string }; boca: string }) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const r = spring({ frame, fps, config: { damping: 9, mass: 0.6 } })
  const bote = Math.sin(frame / 6) * 6
  const abierta = boca[frame] === '1'
  const estilo = (visible: boolean): React.CSSProperties => ({ position: 'absolute', left: 0, bottom: 0, height: '100%', opacity: visible ? 1 : 0 })
  return (
    <div
      style={{
        position: 'absolute',
        left: 218,
        bottom: -80,
        height: 860,
        width: 645,
        transformOrigin: '50% 100%',
        transform: `translateY(${bote}px) scale(${0.92 + r * 0.08}, ${0.96 + r * 0.04}) rotate(${interpolate(r, [0, 1], [-4, 0])}deg)`,
        filter: 'drop-shadow(0 16px 24px #0f172a55)',
      }}
    >
      <Img src={staticFile(poses.cerrada)} style={estilo(!abierta)} />
      <Img src={staticFile(poses.abierta)} style={estilo(abierta)} />
    </div>
  )
}

/**
 * La portada del short (1080×1920, un solo cuadro): la casa, la cabecera ya abierta, la
 * pregunta del gancho en grande y el personaje con cara de sorpresa.
 */
export const Portada: React.FC<{ entrada: string }> = ({ entrada }) => {
  const datos = SHORTS[entrada]
  cargarFuentes(datos.idioma)
  const pilar = PILARES[datos.guion.pilar]
  const pose = datos.poses.miniatura ?? Object.values(datos.poses)[0]
  return (
    <AbsoluteFill style={{ fontFamily: familiaDe(datos.idioma), background: '#fff', color: TINTA }}>
      <FondoEscena fondo={datos.casa ? { t: 'casa', ruta: datos.casa } : { t: 'blanco' }} color={pilar.color} />
      {/* La cabecera tal como queda abierta (su animación termina antes del cuadro 60). */}
      <Sequence from={-60}>
        <Cabecera datos={datos} pilar={pilar} hasta={1e6} />
      </Sequence>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 330, padding: '50px 46px', borderRadius: 56, background: '#ffffffee', boxShadow: '0 20px 60px #0f172a33', textAlign: 'center' }}>
        <div style={{ fontSize: 132, fontWeight: 900, lineHeight: 1.05, textShadow: `0 10px 0 ${pilar.color}` }}>{datos.guion.paquete?.portada ?? datos.titulo}</div>
      </div>
      <Img src={staticFile(pose.abierta)} style={{ position: 'absolute', left: 60, bottom: -60, height: 1150, filter: 'drop-shadow(0 16px 24px #0f172a55)' }} />
    </AbsoluteFill>
  )
}
