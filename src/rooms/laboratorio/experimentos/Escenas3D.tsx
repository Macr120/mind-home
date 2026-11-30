import { createContext, useContext, useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import {
  alturaSuperficie,
  cadenaAdn,
  circuito,
  colorPh,
  CONEXIONES,
  DATOS_PLANETAS,
  eclipse,
  elemento,
  estadoAgua,
  FUNCIONES,
  GRAVEDAD,
  INCL_LUNA,
  INDICE,
  MES_LUNAR,
  MOL_IDS,
  MOLECULAS,
  ORGANELOS,
  PAREJA,
  POB,
  polillas,
  presionSaturada,
  punnett,
  puntoRocio,
  simularPoblacion,
  SOLIDOS,
  teoriaDados,
  TIPOS_CELULA,
  TIPOS_ECLIPSE,
  TIPOS_PLACA,
  tirarDados,
  TRONCOS,
  type ExpId,
  type OrgId,
} from './experimentos'

/**
 * Las escenas 3D de los experimentos. Cada una lee los mismos valores que la
 * ficha (`calcular()`): el péndulo y el resorte se mueven con su periodo real,
 * el gas choca más rápido con más temperatura y los conejos y zorros siguen la
 * simulación. El reloj solo avanza con «Mover».
 */

const RelojCtx = createContext<MutableRefObject<number>>({ current: 0 })
const useReloj = (fn: (t: number) => void) => {
  const t = useContext(RelojCtx)
  useFrame(() => fn(t.current))
}

const CAMARA: Record<ExpId, { pos: [number, number, number]; mira: [number, number, number] }> = {
  pendulo: { pos: [0, 2, 6], mira: [0, 1.7, 0] },
  tiro: { pos: [0, 2, 11.5], mira: [0, 1.6, 0] },
  resorte: { pos: [0, 1.6, 7.5], mira: [0, 1.4, 0] },
  atomo: { pos: [0, 2.2, 6], mira: [0, 0, 0] },
  moleculas: { pos: [0, 1, 5], mira: [0, 0, 0] },
  gases: { pos: [0, 2, 8.5], mira: [0, 1.25, 0] },
  celula: { pos: [0, 3.5, 6.5], mira: [0, 0, 0] },
  adn: { pos: [5, 0.5, 7], mira: [0, 0, 0] },
  poblacion: { pos: [0, 6, 8.5], mira: [0, 0, 0] },
  superficies: { pos: [5.5, 4.5, 6], mira: [0, 0, 0] },
  solidos: { pos: [4.5, 3.5, 6], mira: [0, 1, 0] },
  trigonometria: { pos: [0.5, 0, 10.5], mira: [0.5, 0, 0] },
  sistemaSolar: { pos: [0, 10, 14], mira: [0, 0, 0] },
  estaciones: { pos: [0, 5, 11], mira: [0, 0, 0] },
  fasesLuna: { pos: [2, 7.5, 7.5], mira: [2, 0, 0] },
  placas: { pos: [0, 3.5, 7.5], mira: [0, 0, 0] },
  refraccion: { pos: [0, 0.5, 9.5], mira: [0, 0, 0] },
  circuito: { pos: [0, 0.6, 7.5], mira: [0, 0.3, 0] },
  ph: { pos: [0, 2.6, 5.5], mira: [0, 1, 0] },
  estados: { pos: [3.5, 3.2, 6], mira: [0, 1.4, 0] },
  mendel: { pos: [0, 4, 5.5], mira: [0, 0.6, -0.3] },
  seleccion: { pos: [0, 2.4, 8], mira: [0, 1.9, 0] },
  probabilidad: { pos: [0, 3.2, 9.5], mira: [0, 1.8, 0] },
  fractal: { pos: [0, 2.8, 7.5], mira: [0, 2.2, 0] },
  eclipses: { pos: [-1, 4.5, 9.5], mira: [-1.5, 0, 0] },
  cicloAgua: { pos: [0, 3, 8.5], mira: [0, 1.5, 0] },
}

/** Los que no se mueven solos solo pintan cuando cambia algo. */
const ESTATICOS: ExpId[] = ['superficies', 'trigonometria']

const ESPACIO: ExpId[] = ['sistemaSolar', 'estaciones', 'fasesLuna', 'eclipses']

const COL = { suelo: '#2a3240', metal: '#94a3b8', oscuro: '#475569', acento: '#22d3ee', carga: '#f59e0b', rojo: '#ef4444', azul: '#3b82f6' }

export interface Props3D {
  id: ExpId
  v: Record<string, number>
  animando: boolean
  alto: string
  /** Organelo elegido (solo la célula). */
  sel?: OrgId | null
  onSel?: (o: OrgId) => void
  /** Rótulo vivo sobre la escena (solo la población: mes y cuántos hay). */
  rotulo?: (mes: number, conejos: number, zorros: number) => string
}

export default function Escenas3D(props: Props3D) {
  const rotulo = useRef<HTMLSpanElement>(null)
  const cam = CAMARA[props.id]
  const quieto = ESTATICOS.includes(props.id) || !props.animando
  return (
    <div style={{ height: props.alto }} className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30">
      <Canvas frameloop={quieto ? 'demand' : 'always'} dpr={[1, 1.75]} camera={{ position: cam.pos, fov: 40 }}>
        <Escena {...props} rotuloRef={rotulo} />
      </Canvas>
      {props.rotulo && (
        <span ref={rotulo} className="ui-noche pointer-events-none absolute top-1.5 start-1.5 rounded-lg bg-black/60 px-2 py-0.5 font-mono text-[11px] text-white/80" />
      )}
    </div>
  )
}

function Escena({ id, v, animando, sel, onSel, rotulo, rotuloRef }: Props3D & { rotuloRef: MutableRefObject<HTMLSpanElement | null> }) {
  const t = useRef(0)
  useFrame((_, d) => {
    if (animando) t.current += Math.min(d, 0.1)
  })
  return (
    <RelojCtx.Provider value={t}>
      {/* Fondo fijo: el 3D se lee igual con la interfaz clara u oscura. */}
      <color attach="background" args={['#161b24']} />
      {ESPACIO.includes(id) ? (
        <>
          {/* En el espacio la única luz fuerte es el Sol: así se ve el lado de noche. */}
          <ambientLight intensity={0.12} />
          <Stars radius={60} depth={30} count={1500} factor={3} fade />
        </>
      ) : (
        <>
          <ambientLight intensity={0.75} />
          <directionalLight position={[5, 8, 6]} intensity={1.3} />
          <directionalLight position={[-6, 2, -4]} intensity={0.35} />
        </>
      )}
      <OrbitControls makeDefault enableDamping={false} target={CAMARA[id].mira} maxDistance={25} minDistance={2} />
      {id === 'pendulo' && <Pendulo v={v} />}
      {id === 'tiro' && <Tiro v={v} />}
      {id === 'resorte' && <Resorte v={v} />}
      {id === 'atomo' && <Atomo v={v} />}
      {id === 'moleculas' && <Molecula3D v={v} />}
      {id === 'gases' && <Gases v={v} />}
      {id === 'celula' && <Celula v={v} sel={sel ?? null} onSel={onSel} />}
      {id === 'adn' && <Adn v={v} />}
      {id === 'poblacion' && <Poblacion v={v} rotulo={rotulo} rotuloRef={rotuloRef} />}
      {id === 'superficies' && <Superficie v={v} />}
      {id === 'solidos' && <Solido v={v} />}
      {id === 'trigonometria' && <Circulo v={v} />}
      {id === 'sistemaSolar' && <SistemaSolar v={v} />}
      {id === 'estaciones' && <Estaciones v={v} />}
      {id === 'fasesLuna' && <FasesLuna v={v} />}
      {id === 'placas' && <Placas v={v} />}
      {id === 'refraccion' && <Refraccion v={v} />}
      {id === 'circuito' && <Circuito v={v} />}
      {id === 'ph' && <Ph v={v} />}
      {id === 'estados' && <Estados v={v} />}
      {id === 'mendel' && <Mendel v={v} />}
      {id === 'seleccion' && <Seleccion v={v} />}
      {id === 'probabilidad' && <Probabilidad v={v} />}
      {id === 'fractal' && <Fractal v={v} />}
      {id === 'eclipses' && <Eclipses v={v} />}
      {id === 'cicloAgua' && <CicloAgua v={v} />}
    </RelojCtx.Provider>
  )
}

function Suelo({ y = -0.6, ancho = 14 }: { y?: number; ancho?: number }) {
  return (
    <mesh position={[0, y, 0]}>
      <boxGeometry args={[ancho, 0.1, 4]} />
      <meshStandardMaterial color={COL.suelo} roughness={0.95} />
    </mesh>
  )
}

/** Barra entre dos puntos (enlaces, hilos). */
function Barra({ a, b, r, color }: { a: THREE.Vector3; b: THREE.Vector3; r: number; color: string }) {
  const { pos, quat, largo } = useMemo(() => {
    const dir = b.clone().sub(a)
    return {
      pos: a.clone().add(b).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()),
      largo: dir.length(),
    }
  }, [a, b])
  return (
    <mesh position={pos} quaternion={quat}>
      <cylinderGeometry args={[r, r, largo, 10]} />
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  )
}

/* ─────────────── Física ─────────────── */

function Pendulo({ v }: { v: Record<string, number> }) {
  const g = GRAVEDAD[v.gravedad]
  const th0 = (v.amplitud * Math.PI) / 180
  const T = 2 * Math.PI * Math.sqrt(v.largo / g) * (1 + (th0 * th0) / 16)
  const L = 0.4 + v.largo * 0.8
  const arriba = 3
  const brazo = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (brazo.current) brazo.current.rotation.z = th0 * Math.cos((2 * Math.PI * t) / T)
  })
  const arco = useMemo(
    () => Array.from({ length: 31 }, (_, i) => {
      const a = -th0 + (2 * th0 * i) / 30
      return new THREE.Vector3(Math.sin(a) * L, arriba - Math.cos(a) * L, 0)
    }),
    [th0, L],
  )
  return (
    <>
      <Suelo />
      <mesh position={[0, arriba + 0.05, 0]}>
        <boxGeometry args={[2.4, 0.1, 0.4]} />
        <meshStandardMaterial color={COL.oscuro} />
      </mesh>
      <Line points={arco} color={COL.acento} lineWidth={1.5} dashed dashSize={0.08} gapSize={0.06} transparent opacity={0.6} />
      <group ref={brazo} position={[0, arriba, 0]}>
        <mesh position={[0, -L / 2, 0]}>
          <cylinderGeometry args={[0.012, 0.012, L, 6]} />
          <meshStandardMaterial color="#e7d7b5" />
        </mesh>
        <mesh position={[0, -L, 0]}>
          <sphereGeometry args={[0.2, 28, 20]} />
          <meshStandardMaterial color={COL.carga} metalness={0.4} roughness={0.35} />
        </mesh>
      </group>
    </>
  )
}

const X0_TIRO = -4.5
const Y0_TIRO = -0.5

function Tiro({ v }: { v: Record<string, number> }) {
  const g = GRAVEDAD[v.gravedad]
  const a = (v.angulo * Math.PI) / 180
  const vx = v.velocidad * Math.cos(a)
  const vy = v.velocidad * Math.sin(a)
  const tf = (2 * vy) / g
  const R = vx * tf
  const H = (vy * vy) / (2 * g)
  // Escala que hace caber la parábola entera: 9 de ancho y 4.5 de alto.
  const s = Math.min(9 / R, 4.5 / H)
  const curva = useMemo(
    () => Array.from({ length: 61 }, (_, i) => {
      const tt = (tf * i) / 60
      return new THREE.Vector3(X0_TIRO + vx * tt * s, Y0_TIRO + (vy * tt - (g * tt * tt) / 2) * s, 0)
    }),
    [tf, vx, vy, g, s],
  )
  const bola = useRef<THREE.Mesh>(null)
  useReloj((t) => {
    if (!bola.current) return
    // Cada vuelo dura 2.5 s en pantalla (la Luna tardaría casi un minuto) y espera 0.8 s.
    const f = Math.min(1, (t % 3.3) / 2.5)
    const tt = f * tf
    bola.current.position.set(X0_TIRO + vx * tt * s, Y0_TIRO + (vy * tt - (g * tt * tt) / 2) * s + 0.12, 0)
  })
  return (
    <>
      <Suelo y={-0.6} />
      <group position={[X0_TIRO, Y0_TIRO + 0.05, 0]} rotation={[0, 0, a - Math.PI / 2]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 0.7, 16]} />
          <meshStandardMaterial color={COL.oscuro} metalness={0.5} />
        </mesh>
      </group>
      <Line points={curva} color={COL.acento} lineWidth={2} dashed dashSize={0.12} gapSize={0.08} />
      <mesh position={[X0_TIRO + (R / 2) * s, Y0_TIRO + H * s, 0]}>
        <sphereGeometry args={[0.06, 12, 8]} />
        <meshBasicMaterial color="#fde047" />
      </mesh>
      <mesh position={[X0_TIRO + R * s, Y0_TIRO + 0.2, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 6]} />
        <meshStandardMaterial color="#fde047" />
      </mesh>
      <mesh ref={bola} position={[X0_TIRO, Y0_TIRO, 0]}>
        <sphereGeometry args={[0.14, 20, 14]} />
        <meshStandardMaterial color={COL.carga} />
      </mesh>
    </>
  )
}

function Resorte({ v }: { v: Record<string, number> }) {
  const estira = (v.masa * 9.81) / v.k
  const A = v.amplitudCm / 100
  const w = Math.sqrt(v.k / v.masa)
  const techo = 3.2
  const L0 = 0.6
  // Escala: lo más que llega a estirarse cabe en 2.6 unidades.
  const s = Math.min(4, 2.6 / (estira + A))
  const resorte = useRef<THREE.Group>(null)
  const bloque = useRef<THREE.Mesh>(null)
  const helice = useMemo(
    () => Array.from({ length: 241 }, (_, i) => {
      const f = i / 240
      const ang = f * 14 * 2 * Math.PI
      return new THREE.Vector3(Math.cos(ang) * 0.22, -f, Math.sin(ang) * 0.22)
    }),
    [],
  )
  const lado = 0.3 + Math.cbrt(v.masa) * 0.15
  useReloj((t) => {
    const L = L0 + s * (estira + A * Math.cos(w * t))
    if (resorte.current) resorte.current.scale.y = L
    if (bloque.current) bloque.current.position.y = techo - L - lado / 2
  })
  return (
    <>
      <Suelo y={-0.6} ancho={6} />
      <mesh position={[0, techo + 0.05, 0]}>
        <boxGeometry args={[1.6, 0.1, 0.8]} />
        <meshStandardMaterial color={COL.oscuro} />
      </mesh>
      {/* Marca del punto de reposo. */}
      <mesh position={[0, techo - L0 - s * estira - lado / 2, 0]}>
        <boxGeometry args={[1.6, 0.015, 0.015]} />
        <meshBasicMaterial color={COL.acento} />
      </mesh>
      <group ref={resorte} position={[0, techo, 0]}>
        <Line points={helice} color={COL.metal} lineWidth={2.5} />
      </group>
      <mesh ref={bloque}>
        <boxGeometry args={[lado, lado, lado]} />
        <meshStandardMaterial color={COL.carga} roughness={0.6} />
      </mesh>
    </>
  )
}

/* ─────────────── Química ─────────────── */

/** Puntos repartidos en una esfera (espiral de Fibonacci). */
function enEsfera(n: number, r: number) {
  return Array.from({ length: n }, (_, i) => {
    if (n === 1) return new THREE.Vector3()
    const y = 1 - (2 * (i + 0.5)) / n
    const rr = Math.sqrt(1 - y * y)
    const a = i * Math.PI * (3 - Math.sqrt(5))
    return new THREE.Vector3(Math.cos(a) * rr * r, y * r, Math.sin(a) * rr * r)
  })
}

function Atomo({ v }: { v: Record<string, number> }) {
  const e = elemento(v.z)
  const total = e.Z + e.neutrones
  const nucleo = useMemo(() => {
    const pts = enEsfera(total, total === 1 ? 0 : 0.09 * Math.cbrt(total) + 0.06)
    // Protones y neutrones intercalados en proporción, para que se vean mezclados.
    let pz = 0
    let nn = 0
    return pts.map((p) => {
      const proton = nn >= e.neutrones || (pz < e.Z && pz / e.Z <= nn / Math.max(1, e.neutrones))
      if (proton) pz++
      else nn++
      return { p, proton }
    })
  }, [total, e.Z, e.neutrones])
  const capas = useRef<(THREE.Group | null)[]>([])
  useReloj((t) => {
    capas.current.forEach((c, i) => {
      if (c) c.rotation.y = t * (1.2 / (i + 1))
    })
  })
  return (
    <group>
      {nucleo.map((x, i) => (
        <mesh key={i} position={x.p}>
          <sphereGeometry args={[0.11, 16, 12]} />
          <meshStandardMaterial color={x.proton ? COL.rojo : '#9ca3af'} roughness={0.4} />
        </mesh>
      ))}
      {e.capas.map((n, ci) => {
        const r = 1 + ci * 0.65
        const inclina = [0.25, -0.35, 0.5, -0.15][ci]
        return (
          <group key={ci} rotation={[inclina, 0, inclina / 2]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[r, 0.008, 6, 96]} />
              <meshBasicMaterial color="#64748b" />
            </mesh>
            <group ref={(g) => void (capas.current[ci] = g)}>
              {Array.from({ length: n }, (_, k) => {
                const a = (k / n) * 2 * Math.PI
                return (
                  <mesh key={k} position={[Math.cos(a) * r, 0, Math.sin(a) * r]}>
                    <sphereGeometry args={[0.07, 12, 8]} />
                    <meshStandardMaterial color={COL.acento} emissive={COL.acento} emissiveIntensity={0.6} />
                  </mesh>
                )
              })}
            </group>
          </group>
        )
      })}
    </group>
  )
}

const CPK: Record<string, { color: string; r: number }> = {
  H: { color: '#f1f5f9', r: 0.24 },
  C: { color: '#3f3f46', r: 0.36 },
  N: { color: '#3b82f6', r: 0.36 },
  O: { color: '#ef4444', r: 0.36 },
}

function Molecula3D({ v }: { v: Record<string, number> }) {
  const m = MOLECULAS[MOL_IDS[v.molecula]]
  const g = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (g.current) g.current.rotation.y = t * 0.5
  })
  const pos = m.atomos.map((a) => new THREE.Vector3(...a.p).multiplyScalar(1.3))
  return (
    <group ref={g}>
      {m.atomos.map((a, i) => (
        <mesh key={i} position={pos[i]}>
          <sphereGeometry args={[CPK[a.s].r, 32, 24]} />
          <meshStandardMaterial color={CPK[a.s].color} roughness={0.35} metalness={0.1} />
        </mesh>
      ))}
      {m.enlaces.flatMap(([i, j, orden]) => {
        const a = pos[i]
        const b = pos[j]
        const dir = b.clone().sub(a).normalize()
        // Los enlaces dobles van en dos barras paralelas, separadas a lo ancho.
        let lado = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 0, 1))
        if (lado.lengthSq() < 1e-6) lado = new THREE.Vector3(0, 1, 0)
        lado.normalize().multiplyScalar(0.09)
        const desp = orden === 1 ? [0] : [-1, 1]
        return desp.map((k) => (
          <Barra key={`${i}-${j}-${k}`} a={a.clone().addScaledVector(lado, k)} b={b.clone().addScaledVector(lado, k)} r={0.06} color="#cbd5e1" />
        ))
      })}
    </group>
  )
}

const MAX_PARTICULAS = 200

/** Reparto inicial de las partículas (azar con semilla fija: es puro). */
function crearGas(alto: number, fondo: number) {
  let a = 12345
  const r = () => {
    a = (a * 16807) % 2147483647
    return a / 2147483647
  }
  const p = new Float32Array(MAX_PARTICULAS * 3)
  const d = new Float32Array(MAX_PARTICULAS * 3)
  for (let i = 0; i < MAX_PARTICULAS; i++) {
    p[i * 3] = (r() - 0.5) * 1.2
    p[i * 3 + 1] = r() * alto
    p[i * 3 + 2] = (r() - 0.5) * fondo
    const dir = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize()
    d[i * 3] = dir.x
    d[i * 3 + 1] = dir.y
    d[i * 3 + 2] = dir.z
  }
  return { p, d }
}

function Gases({ v }: { v: Record<string, number> }) {
  const ancho = 1.2 + v.volumen * 0.35
  const alto = 2.5
  const fondo = 2
  const malla = useRef<THREE.InstancedMesh>(null)
  // Posiciones y direcciones viven en un ref: se mueven cada cuadro sin re-render.
  const estado = useRef<{ p: Float32Array; d: Float32Array } | null>(null)
  const rapidez = 1.6 * Math.sqrt(v.temperatura / 300)
  const color = useMemo(() => new THREE.Color().lerpColors(new THREE.Color('#60a5fa'), new THREE.Color('#f87171'), (v.temperatura - 100) / 500), [v.temperatura])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const ultimo = useRef(0)
  useReloj((t) => {
    const m = malla.current
    if (!m) return
    const dt = Math.min(0.05, Math.max(0, t - ultimo.current))
    ultimo.current = t
    const lim = [ancho / 2 - 0.06, alto - 0.06, fondo / 2 - 0.06]
    estado.current ??= crearGas(alto, fondo)
    const { p, d } = estado.current
    for (let i = 0; i < v.particulas; i++) {
      for (let k = 0; k < 3; k++) {
        const j = i * 3 + k
        p[j] += d[j] * rapidez * dt
        const min = k === 1 ? 0.06 : -lim[k]
        const max = lim[k]
        if (p[j] < min) {
          p[j] = min
          d[j] = Math.abs(d[j])
        } else if (p[j] > max) {
          p[j] = max
          d[j] = -Math.abs(d[j])
        }
      }
      dummy.position.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    }
    m.count = v.particulas
    m.instanceMatrix.needsUpdate = true
  })
  const caja = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(ancho, alto, fondo)), [ancho])
  useEffect(() => () => caja.dispose(), [caja])
  return (
    <>
      <Suelo y={-0.05} ancho={8} />
      <lineSegments geometry={caja} position={[0, alto / 2, 0]}>
        <lineBasicMaterial color="#94a3b8" />
      </lineSegments>
      <mesh position={[0, alto / 2, 0]}>
        <boxGeometry args={[ancho, alto, fondo]} />
        <meshStandardMaterial color="#93c5fd" transparent opacity={0.06} depthWrite={false} />
      </mesh>
      {/* El émbolo: la pared derecha que se mueve con el volumen. */}
      <mesh position={[ancho / 2 + 0.05, alto / 2, 0]}>
        <boxGeometry args={[0.1, alto, fondo]} />
        <meshStandardMaterial color={COL.oscuro} transparent opacity={0.85} />
      </mesh>
      <mesh position={[ancho / 2 + 0.6, alto / 2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 1, 10]} />
        <meshStandardMaterial color={COL.metal} metalness={0.6} />
      </mesh>
      <instancedMesh ref={malla} args={[undefined, undefined, MAX_PARTICULAS]}>
        <sphereGeometry args={[0.06, 10, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
      </instancedMesh>
    </>
  )
}

/* ─────────────── Biología ─────────────── */

const COL_ORG: Record<OrgId, string> = {
  membrana: '#f9a8d4',
  pared: '#4ade80',
  citoplasma: '#fde68a',
  nucleo: '#a78bfa',
  mitocondria: '#fb923c',
  ribosomas: '#e5e7eb',
  reticulo: '#60a5fa',
  golgi: '#facc15',
  lisosoma: '#34d399',
  vacuola: '#7dd3fc',
  cloroplasto: '#22c55e',
}

function Celula({ v, sel, onSel }: { v: Record<string, number>; sel: OrgId | null; onSel?: (o: OrgId) => void }) {
  const tipo = TIPOS_CELULA[v.tipo] as 'animal' | 'vegetal'
  const vegetal = tipo === 'vegetal'
  const lista = ORGANELOS[tipo]
  const g = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (g.current) g.current.rotation.y = Math.sin(t * 0.25) * 0.4
  })
  const mat = (o: OrgId, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) => (
    <meshStandardMaterial
      color={COL_ORG[o]}
      emissive={COL_ORG[o]}
      emissiveIntensity={sel === o ? 0.75 : 0.08}
      roughness={0.5}
      {...extra}
    />
  )
  const tocar = (o: OrgId) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    onSel?.(o)
  }
  const nulo = () => null
  const ribos = useMemo(() => enEsfera(36, 1).map((p, i) => p.multiplyScalar(1.1 + (i % 5) * 0.12)), [])
  return (
    <group ref={g}>
      {/* Envolturas: se eligen desde la lista para no tapar lo de dentro. */}
      {vegetal ? (
        <>
          <mesh raycast={nulo}>
            <boxGeometry args={[4.6, 2.6, 3.2]} />
            {mat('pared', { transparent: true, opacity: sel === 'pared' ? 0.35 : 0.12, depthWrite: false })}
          </mesh>
          <mesh raycast={nulo}>
            <boxGeometry args={[4.4, 2.4, 3]} />
            {mat('membrana', { transparent: true, opacity: sel === 'membrana' ? 0.4 : 0.1, depthWrite: false })}
          </mesh>
          <mesh raycast={nulo}>
            <boxGeometry args={[4.3, 2.3, 2.9]} />
            {mat('citoplasma', { transparent: true, opacity: sel === 'citoplasma' ? 0.25 : 0.05, depthWrite: false })}
          </mesh>
        </>
      ) : (
        <>
          <mesh raycast={nulo} scale={[1.25, 0.8, 1]}>
            <sphereGeometry args={[2.2, 48, 32]} />
            {mat('membrana', { transparent: true, opacity: sel === 'membrana' ? 0.4 : 0.12, depthWrite: false })}
          </mesh>
          <mesh raycast={nulo} scale={[1.25, 0.8, 1]}>
            <sphereGeometry args={[2.13, 48, 32]} />
            {mat('citoplasma', { transparent: true, opacity: sel === 'citoplasma' ? 0.25 : 0.05, depthWrite: false })}
          </mesh>
        </>
      )}
      {lista.includes('vacuola') && (
        <mesh position={[0.9, 0, 0]} scale={[1.2, 0.8, 1]} onClick={tocar('vacuola')}>
          <sphereGeometry args={[0.9, 32, 24]} />
          {mat('vacuola', { transparent: true, opacity: 0.55 })}
        </mesh>
      )}
      <group position={vegetal ? [-1.2, 0.2, 0] : [0, 0.1, 0]} onClick={tocar('nucleo')}>
        <mesh>
          <sphereGeometry args={[0.6, 32, 24]} />
          {mat('nucleo', { transparent: true, opacity: 0.85 })}
        </mesh>
        <mesh position={[0.15, 0.1, 0.2]}>
          <sphereGeometry args={[0.2, 16, 12]} />
          <meshStandardMaterial color="#6d28d9" />
        </mesh>
      </group>
      <group onClick={tocar('reticulo')} position={vegetal ? [-1.2, 0.2, 0] : [0, 0.1, 0]}>
        {[0.85, 1.0, 1.15].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + i * 0.2, 0.3 * i, 0]}>
            <torusGeometry args={[r, 0.05, 8, 40, Math.PI * 1.1]} />
            {mat('reticulo')}
          </mesh>
        ))}
      </group>
      <group onClick={tocar('golgi')} position={vegetal ? [-0.2, -0.6, 0.9] : [1.4, -0.3, 0.6]} rotation={[0.4, 0.5, 0]}>
        {[0, 1, 2, 3].map((k) => (
          <mesh key={k} position={[0, k * 0.1, 0]} scale={[1 - k * 0.12, 1, 1 - k * 0.12]}>
            <cylinderGeometry args={[0.35, 0.35, 0.05, 20]} />
            {mat('golgi')}
          </mesh>
        ))}
      </group>
      <group onClick={tocar('mitocondria')}>
        {(vegetal ? [[-0.4, 0.7, 0.8], [1.6, -0.7, -0.8], [-1.8, -0.7, 0.6]] : [[-1.4, 0.4, 0.5], [1.2, 0.6, -0.5], [-0.6, -0.8, -0.8]]).map((p, i) => (
          <mesh key={i} position={p as [number, number, number]} rotation={[0.3 * i, i, Math.PI / 2]}>
            <capsuleGeometry args={[0.14, 0.4, 6, 12]} />
            {mat('mitocondria')}
          </mesh>
        ))}
      </group>
      <group onClick={tocar('ribosomas')} position={vegetal ? [-1.2, 0.2, 0] : [0, 0.1, 0]}>
        {ribos.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.04, 8, 6]} />
            {mat('ribosomas')}
          </mesh>
        ))}
      </group>
      {lista.includes('lisosoma') && (
        <group onClick={tocar('lisosoma')}>
          {[[1.5, -0.6, -0.3], [-1.6, -0.3, -0.4], [0.6, 0.9, 0.5]].map((p, i) => (
            <mesh key={i} position={p as [number, number, number]}>
              <sphereGeometry args={[0.15, 16, 12]} />
              {mat('lisosoma')}
            </mesh>
          ))}
        </group>
      )}
      {lista.includes('cloroplasto') && (
        <group onClick={tocar('cloroplasto')}>
          {[[1.8, 0.8, 0.9], [0.2, 0.85, -1.0], [1.9, -0.6, 1.0], [-1.9, 0.8, -0.9], [0.5, -0.9, -1.1]].map((p, i) => (
            <mesh key={i} position={p as [number, number, number]} scale={[1.6, 0.7, 1]} rotation={[0, i, 0]}>
              <sphereGeometry args={[0.2, 16, 12]} />
              {mat('cloroplasto')}
            </mesh>
          ))}
        </group>
      )}
    </group>
  )
}

const COL_BASE: Record<string, string> = { A: '#22c55e', T: '#ef4444', G: '#f59e0b', C: '#3b82f6' }

function Adn({ v }: { v: Record<string, number> }) {
  const hebra = useMemo(() => cadenaAdn(v), [v])
  const n = hebra.length
  const paso = Math.min(0.32, 6.5 / n)
  const g = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (g.current) g.current.rotation.y = t * 0.4
  })
  const R = 1
  // La otra hebra va desfasada (surco mayor y menor), no justo enfrente.
  const desfase = Math.PI * 0.8
  const pares = hebra.map((b, i) => {
    const a = (i * 2 * Math.PI) / 10.5
    const y = (i - (n - 1) / 2) * paso
    return {
      b,
      p1: new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R),
      p2: new THREE.Vector3(Math.cos(a + desfase) * R, y, Math.sin(a + desfase) * R),
    }
  })
  const lado1 = pares.map((x) => x.p1)
  const lado2 = pares.map((x) => x.p2)
  return (
    <group ref={g} rotation={[0, 0, 0.15]}>
      <Line points={lado1} color="#e2e8f0" lineWidth={3} />
      <Line points={lado2} color="#e2e8f0" lineWidth={3} />
      {pares.map((x, i) => {
        const medio = x.p1.clone().add(x.p2).multiplyScalar(0.5)
        return (
          <group key={i}>
            <mesh position={x.p1}>
              <sphereGeometry args={[0.07, 10, 8]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
            <mesh position={x.p2}>
              <sphereGeometry args={[0.07, 10, 8]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
            <Barra a={x.p1} b={medio} r={0.05} color={COL_BASE[x.b]} />
            <Barra a={medio} b={x.p2} r={0.05} color={COL_BASE[PAREJA[x.b]]} />
          </group>
        )
      })}
    </group>
  )
}

const MAX_CONEJOS = 160
const MAX_ZORROS = 70

function Poblacion({
  v,
  rotulo,
  rotuloRef,
}: {
  v: Record<string, number>
  rotulo?: Props3D['rotulo']
  rotuloRef: MutableRefObject<HTMLSpanElement | null>
}) {
  const serie = useMemo(() => simularPoblacion(v), [v])
  const conejos = useRef<THREE.InstancedMesh>(null)
  const zorros = useRef<THREE.InstancedMesh>(null)
  // Sitios fijos en el prado: así cada animal no salta de lugar al cambiar la cuenta.
  const sitios = useMemo(
    () => Array.from({ length: MAX_CONEJOS }, (_, i) => {
      const a = i * 2.399963
      const r = 4.3 * Math.sqrt((i + 0.5) / MAX_CONEJOS)
      return [Math.cos(a) * r, Math.sin(a) * r, (i * 0.618) % 1] as const
    }),
    [],
  )
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useReloj((t) => {
    // 4 meses por segundo; la simulación da la vuelta al terminar.
    const mes = (t * 4) % POB.meses
    const q = serie[Math.min(serie.length - 1, Math.round(mes / POB.paso))]
    const nc = Math.min(MAX_CONEJOS, Math.round(q.x))
    const nz = Math.min(MAX_ZORROS, Math.round(q.y))
    if (conejos.current) {
      for (let i = 0; i < nc; i++) {
        const [x, z, f] = sitios[i]
        dummy.position.set(x, 0.12 + Math.abs(Math.sin(t * 6 + f * 10)) * 0.15, z)
        dummy.rotation.set(0, f * 6, 0)
        dummy.updateMatrix()
        conejos.current.setMatrixAt(i, dummy.matrix)
      }
      conejos.current.count = nc
      conejos.current.instanceMatrix.needsUpdate = true
    }
    if (zorros.current) {
      for (let i = 0; i < nz; i++) {
        const [x, z, f] = sitios[MAX_CONEJOS - 1 - i * 2]
        const a = t * 0.3 + f * 6
        dummy.position.set(x * 0.95 + Math.cos(a) * 0.2, 0.25, z * 0.95 + Math.sin(a) * 0.2)
        dummy.rotation.set(Math.PI / 2, 0, -a)
        dummy.updateMatrix()
        zorros.current.setMatrixAt(i, dummy.matrix)
      }
      zorros.current.count = nz
      zorros.current.instanceMatrix.needsUpdate = true
    }
    if (rotulo && rotuloRef.current) rotuloRef.current.textContent = rotulo(Math.floor(mes), q.x, q.y)
  })
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.8, 48]} />
        <meshStandardMaterial color="#3f6b35" roughness={1} />
      </mesh>
      <instancedMesh ref={conejos} args={[undefined, undefined, MAX_CONEJOS]}>
        <sphereGeometry args={[0.12, 10, 8]} />
        <meshStandardMaterial color="#f5f5f4" />
      </instancedMesh>
      <instancedMesh ref={zorros} args={[undefined, undefined, MAX_ZORROS]}>
        <coneGeometry args={[0.13, 0.5, 10]} />
        <meshStandardMaterial color="#ea580c" />
      </instancedMesh>
    </>
  )
}

/* ─────────────── Matemáticas ─────────────── */

function Superficie({ v }: { v: Record<string, number> }) {
  const fn = FUNCIONES[v.funcion]
  const geo = useMemo(() => {
    const N = 60
    const pos: number[] = []
    const z: number[] = []
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= N; j++) {
        const x = -2 + (4 * i) / N
        const y = -2 + (4 * j) / N
        z.push(alturaSuperficie(fn, v.a, v.b, x, y))
        pos.push(x, 0, y)
      }
    const maxAbs = Math.max(...z.map(Math.abs), 1e-6)
    // Si se sale de ±2.2 se aplana para que quepa (los números no cambian).
    const k = Math.min(1, 2.2 / maxAbs)
    const min = Math.min(...z)
    const max = Math.max(...z)
    const colores: number[] = []
    const c = new THREE.Color()
    z.forEach((h, i) => {
      pos[i * 3 + 1] = h * k
      c.setHSL(0.66 - 0.66 * ((h - min) / (max - min || 1)), 0.75, 0.55)
      colores.push(c.r, c.g, c.b)
    })
    const idx: number[] = []
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const a = i * (N + 1) + j
        const b = a + N + 1
        idx.push(a, b, a + 1, b, b + 1, a + 1)
      }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(colores, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    return g
  }, [fn, v.a, v.b])
  useEffect(() => () => geo.dispose(), [geo])
  return (
    <>
      <mesh geometry={geo}>
        <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.6} />
      </mesh>
      <mesh geometry={geo}>
        <meshBasicMaterial color="#0f172a" wireframe transparent opacity={0.18} />
      </mesh>
      <Line points={[[-2.6, 0, 0], [2.6, 0, 0]]} color={COL.rojo} lineWidth={1.5} />
      <Line points={[[0, 0, -2.6], [0, 0, 2.6]]} color="#22c55e" lineWidth={1.5} />
      <Line points={[[0, -2.4, 0], [0, 2.4, 0]]} color={COL.azul} lineWidth={1.5} />
    </>
  )
}

function Solido({ v }: { v: Record<string, number> }) {
  const tipo = SOLIDOS[v.solido]
  const r = v.medida
  const h = tipo === 'cubo' ? r : tipo === 'esfera' ? 2 * r : v.altura
  const ancho = tipo === 'cubo' || tipo === 'piramide' ? r : 2 * r
  // 1 cm de la figura = s unidades; lo más grande mide 2.4.
  const s = 2.4 / Math.max(ancho, h)
  const geo = useMemo(() => {
    switch (tipo) {
      case 'cilindro':
        return new THREE.CylinderGeometry(r, r, h, 48)
      case 'cono':
        return new THREE.ConeGeometry(r, h, 48)
      case 'esfera':
        return new THREE.SphereGeometry(r, 40, 28)
      case 'piramide':
        // Base cuadrada de lado r: radio de la circunscrita = r/√2, girada 45°.
        return new THREE.ConeGeometry(r / Math.SQRT2, h, 4).rotateY(Math.PI / 4)
      default:
        return new THREE.BoxGeometry(r, r, r)
    }
  }, [tipo, r, h])
  const bordes = useMemo(() => new THREE.EdgesGeometry(geo, 25), [geo])
  useEffect(
    () => () => {
      geo.dispose()
      bordes.dispose()
    },
    [geo, bordes],
  )
  const g = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (g.current) g.current.rotation.y = t * 0.35
  })
  const divs = Math.ceil(Math.max(ancho, h)) + 2
  return (
    <>
      <gridHelper args={[divs * s, divs, '#475569', '#334155']} />
      <group ref={g} scale={s} position={[0, (h * s) / 2, 0]}>
        <mesh geometry={geo}>
          <meshStandardMaterial color={COL.acento} transparent opacity={0.45} roughness={0.3} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <lineSegments geometry={bordes}>
          <lineBasicMaterial color="#e0f2fe" />
        </lineSegments>
      </group>
    </>
  )
}

const CX = -2.6

function Circulo({ v }: { v: Record<string, number> }) {
  const R = 1.8
  const a = (v.grados * Math.PI) / 180
  const px = CX + Math.cos(a) * R
  const py = Math.sin(a) * R
  const largo = 6
  const x0 = 0
  const circulo = useMemo(() => Array.from({ length: 97 }, (_, i) => [CX + Math.cos((i / 96) * 2 * Math.PI) * R, Math.sin((i / 96) * 2 * Math.PI) * R, 0] as [number, number, number]), [])
  const onda = useMemo(() => Array.from({ length: 121 }, (_, i) => [x0 + (i / 120) * largo, Math.sin((i / 120) * 2 * Math.PI) * R, 0] as [number, number, number]), [])
  const hecha = onda.slice(0, Math.max(2, Math.round((v.grados / 360) * 120) + 1))
  const arco = Array.from({ length: 25 }, (_, i) => [CX + Math.cos((a * i) / 24) * 0.45, Math.sin((a * i) / 24) * 0.45, 0] as [number, number, number])
  const wx = x0 + (v.grados / 360) * largo
  return (
    <>
      <Line points={[[CX - R - 0.4, 0, 0], [x0 + largo + 0.3, 0, 0]]} color="#475569" lineWidth={1} />
      <Line points={[[CX, -R - 0.4, 0], [CX, R + 0.4, 0]]} color="#475569" lineWidth={1} />
      <Line points={[[x0, -R - 0.2, 0], [x0, R + 0.2, 0]]} color="#475569" lineWidth={1} />
      <Line points={circulo} color="#94a3b8" lineWidth={1.5} />
      <Line points={onda} color="#334155" lineWidth={1.5} />
      {hecha.length > 1 && <Line points={hecha} color={COL.rojo} lineWidth={3} />}
      {v.grados > 0 && <Line points={arco} color="#fde047" lineWidth={2} />}
      <Line points={[[CX, 0, 0], [px, py, 0]]} color="#e2e8f0" lineWidth={2.5} />
      {/* Coseno: el ancho (azul). Seno: la altura (rojo). */}
      <Line points={[[CX, 0, 0], [px, 0, 0]]} color={COL.azul} lineWidth={4} />
      <Line points={[[px, 0, 0], [px, py, 0]]} color={COL.rojo} lineWidth={4} />
      <Line points={[[px, py, 0], [wx, py, 0]]} color="#94a3b8" lineWidth={1} dashed dashSize={0.1} gapSize={0.08} />
      <mesh position={[px, py, 0]}>
        <sphereGeometry args={[0.1, 16, 12]} />
        <meshStandardMaterial color="#fde047" emissive="#fde047" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[wx, py, 0]}>
        <sphereGeometry args={[0.08, 16, 12]} />
        <meshStandardMaterial color={COL.rojo} emissive={COL.rojo} emissiveIntensity={0.5} />
      </mesh>
    </>
  )
}

/* ─────────────── Tierra y espacio ─────────────── */

const circulo = (r: number, n = 128) =>
  Array.from({ length: n + 1 }, (_, i) => [Math.cos((i / n) * 2 * Math.PI) * r, 0, Math.sin((i / n) * 2 * Math.PI) * r] as [number, number, number])

function Sol({ r }: { r: number }) {
  return (
    <>
      <mesh>
        <sphereGeometry args={[r, 40, 28]} />
        <meshBasicMaterial color="#fde047" />
      </mesh>
      <mesh>
        <sphereGeometry args={[r * 1.25, 32, 20]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <pointLight intensity={3} decay={0} distance={0} />
    </>
  )
}

/** Distancia al Sol en la escena: comprimida con raíz cuadrada para que Neptuno quepa. */
const radioOrbita = (ua: number) => 1.1 + Math.sqrt(ua) * 1.75
const tamPlaneta = (radio: number) => 0.08 + Math.cbrt(radio / 6371) * 0.12

function SistemaSolar({ v }: { v: Record<string, number> }) {
  const planetas = useRef<(THREE.Group | null)[]>([])
  useReloj((t) => {
    const dias = t * v.diasPorSegundo
    planetas.current.forEach((g, i) => {
      if (!g) return
      // Cada uno empieza en un ángulo distinto; los periodos son los reales.
      const a = (dias / DATOS_PLANETAS[i].dias) * 2 * Math.PI + i * 1.3
      const r = radioOrbita(DATOS_PLANETAS[i].ua)
      g.position.set(Math.cos(a) * r, 0, -Math.sin(a) * r)
    })
  })
  return (
    <>
      <Sol r={0.6} />
      {DATOS_PLANETAS.map((d, i) => {
        const elegido = i === v.planeta
        const tam = tamPlaneta(d.radio)
        return (
          <group key={i}>
            <Line points={circulo(radioOrbita(d.ua))} color={elegido ? COL.acento : '#334155'} lineWidth={elegido ? 2 : 1} />
            <group ref={(g) => void (planetas.current[i] = g)}>
              <mesh>
                <sphereGeometry args={[tam, 24, 16]} />
                <meshStandardMaterial color={d.color} roughness={0.7} />
              </mesh>
              {i === 5 && (
                <mesh rotation={[Math.PI / 2 - 0.45, 0, 0]}>
                  <ringGeometry args={[tam * 1.3, tam * 2.1, 40]} />
                  <meshStandardMaterial color="#d6c48f" side={THREE.DoubleSide} transparent opacity={0.8} />
                </mesh>
              )}
              {elegido && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[tam + 0.18, 0.025, 8, 48]} />
                  <meshBasicMaterial color={COL.acento} />
                </mesh>
              )}
            </group>
          </group>
        )
      })}
    </>
  )
}

function Estaciones({ v }: { v: Record<string, number> }) {
  const R = 4.5
  // En el solsticio de junio (día 172) la Tierra queda del lado −x y el polo norte apunta al Sol (+x).
  const ang = (2 * Math.PI * (v.dia - 172)) / 365 + Math.PI
  const pos: [number, number, number] = [Math.cos(ang) * R, 0, -Math.sin(ang) * R]
  const incl = (v.inclinacion * Math.PI) / 180
  const lat = (v.latitud * Math.PI) / 180
  const giro = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (giro.current) giro.current.rotation.y = t * 0.8
  })
  const r = 0.9
  const ecuador = useMemo(() => circulo(r * 1.005, 64), [])
  const paralelo = useMemo(() => circulo(r * Math.cos(lat) * 1.01, 64).map(([x, , z]) => [x, r * Math.sin(lat), z] as [number, number, number]), [lat])
  return (
    <>
      <Sol r={0.7} />
      <Line points={circulo(R)} color="#334155" lineWidth={1} />
      <group position={pos} rotation={[0, 0, -incl]}>
        {/* Eje de giro: atraviesa los polos y no cambia de dirección en todo el año. */}
        <Line points={[[0, -1.5, 0], [0, 1.5, 0]]} color="#e2e8f0" lineWidth={1.5} />
        <group ref={giro}>
          <mesh>
            <sphereGeometry args={[r, 48, 32]} />
            <meshStandardMaterial color="#2563eb" roughness={0.8} />
          </mesh>
          <Line points={ecuador} color="#94a3b8" lineWidth={1} />
          <Line points={paralelo} color="#f59e0b" lineWidth={2} />
          <mesh position={[r * Math.cos(lat) * 1.02, r * Math.sin(lat), 0]}>
            <sphereGeometry args={[0.07, 12, 8]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
        </group>
      </group>
    </>
  )
}

const RAYOS = [-1.5, -0.5, 0.5, 1.5].map((z) => [[6.2, 0, z], [3.8, 0, z]] as [number, number, number][])

function FasesLuna({ v }: { v: Record<string, number> }) {
  const R = 3
  const a = (2 * Math.PI * v.diaLunar) / MES_LUNAR
  const tierra = useRef<THREE.Mesh>(null)
  useReloj((t) => {
    if (tierra.current) tierra.current.rotation.y = t * 0.6
  })
  return (
    <>
      {/* El Sol queda lejos a la derecha: su luz llega en rayos paralelos. */}
      <directionalLight position={[20, 0, 0]} intensity={2.6} />
      <mesh position={[7.2, 0, 0]}>
        <sphereGeometry args={[0.65, 32, 20]} />
        <meshBasicMaterial color="#fde047" />
      </mesh>
      {RAYOS.map((p, i) => (
        <Line key={i} points={p} color="#fde047" lineWidth={1} dashed dashSize={0.3} gapSize={0.2} transparent opacity={0.5} />
      ))}
      <Line points={circulo(R)} color="#334155" lineWidth={1} />
      <mesh ref={tierra}>
        <sphereGeometry args={[0.7, 40, 28]} />
        <meshStandardMaterial color="#2563eb" roughness={0.8} />
      </mesh>
      <mesh position={[Math.cos(a) * R, 0, -Math.sin(a) * R]}>
        <sphereGeometry args={[0.3, 32, 24]} />
        <meshStandardMaterial color="#e5e7eb" roughness={0.95} />
      </mesh>
    </>
  )
}

function Placas({ v }: { v: Record<string, number> }) {
  const tipo = TIPOS_PLACA[v.tipoPlaca]
  const izq = useRef<THREE.Group>(null)
  const der = useRef<THREE.Group>(null)
  const magma = useRef<THREE.Mesh>(null)
  const montes = useRef<THREE.Group>(null)
  // Más velocidad = el ciclo de la animación va más rápido.
  const ritmo = 0.15 + v.cmAnio * 0.03
  useReloj((t) => {
    const s = (t * ritmo) % 1
    if (!izq.current || !der.current) return
    if (tipo === 'divergente') {
      izq.current.position.set(-1.6 - s * 0.6, 0, 0)
      der.current.position.set(1.6 + s * 0.6, 0, 0)
      izq.current.rotation.z = 0
      if (magma.current) magma.current.scale.set(0.2 + s * 2.4, 1, 1)
    } else if (tipo === 'convergente') {
      // La placa oceánica (izquierda) se mete por debajo de la continental.
      izq.current.position.set(-1.7 + s * 0.9, -s * 0.35, 0)
      izq.current.rotation.z = -0.25 * s
      der.current.position.set(1.6, 0, 0)
      if (montes.current) montes.current.scale.set(1, 0.4 + s * 0.8, 1)
    } else {
      izq.current.position.set(-0.8 + s * 0.8, 0, -1.05)
      der.current.position.set(0.8 - s * 0.8, 0, 1.05)
      izq.current.rotation.z = 0
    }
  })
  const transf = tipo === 'transformante'
  const largo = transf ? 4 : 3
  const fondo = transf ? 2 : 2.4
  return (
    <>
      <group ref={izq}>
        <mesh>
          <boxGeometry args={[largo, 0.45, fondo]} />
          <meshStandardMaterial color={tipo === 'convergente' ? '#1e3a8a' : '#2f6d4f'} roughness={0.9} />
        </mesh>
      </group>
      <group ref={der}>
        <mesh>
          <boxGeometry args={[largo, 0.45, fondo]} />
          <meshStandardMaterial color={tipo === 'convergente' ? '#7c5a3a' : '#2f6d4f'} roughness={0.9} />
        </mesh>
        {tipo === 'convergente' && (
          <group ref={montes} position={[-0.9, 0.22, 0]}>
            {[-0.7, 0, 0.7].map((z, i) => (
              <mesh key={z} position={[i * 0.25, 0.4, z]}>
                <coneGeometry args={[0.45, 0.8, 4]} />
                <meshStandardMaterial color={i === 1 ? '#b45309' : '#8b6b4a'} />
              </mesh>
            ))}
          </group>
        )}
      </group>
      {tipo === 'divergente' && (
        <mesh ref={magma} position={[0, -0.05, 0]}>
          <boxGeometry args={[0.5, 0.4, 2.4]} />
          <meshStandardMaterial color="#ef4444" emissive="#f97316" emissiveIntensity={0.8} />
        </mesh>
      )}
      {/* El manto: debajo de todas las placas. */}
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[9, 1.2, 4.5]} />
        <meshStandardMaterial color="#7f1d1d" emissive="#7f1d1d" emissiveIntensity={0.35} />
      </mesh>
      {transf && <Line points={[[-4, 0.24, 0], [4, 0.24, 0]]} color="#fde047" lineWidth={2} dashed dashSize={0.2} gapSize={0.12} />}
    </>
  )
}

/* ─────────────── Luz, circuitos, química, herencia, dados, fractales, eclipses y agua ─────────────── */

/** Fase fija de la partícula i (sin azar en el render). */
const fase = (i: number, k = 1) => (i * 0.6180339 * k) % 1
/** Onda triangular de −1 a 1: rebota entre dos paredes. */
const triangulo = (u: number) => 4 * Math.abs((((u % 1) + 1) % 1) - 0.5) - 1

const COLOR_MATERIAL = ['#38bdf8', '#a5f3fc', '#e0e7ff']

function Refraccion({ v }: { v: Record<string, number> }) {
  const ni = INDICE[v.material]
  const e = (v.anguloLuz * Math.PI) / 180
  const d = Math.asin(Math.sin(e) / ni)
  const L = 3
  const desde = new THREE.Vector3(-Math.sin(e) * L, Math.cos(e) * L, 0)
  const hasta = new THREE.Vector3(Math.sin(d) * L, -Math.cos(d) * L, 0)
  const reflejo: [number, number, number] = [Math.sin(e) * L, Math.cos(e) * L, 0]
  const foton = useRef<THREE.Mesh>(null)
  useReloj((t) => {
    if (!foton.current) return
    // Dentro del material la luz va n veces más lenta.
    const total = L + L * ni
    const s = ((t * 2.2) % total + total) % total
    const p = s < L ? desde.clone().lerp(new THREE.Vector3(), s / L) : new THREE.Vector3().lerp(hasta, (s - L) / (L * ni))
    foton.current.position.copy(p)
  })
  return (
    <>
      <mesh position={[0, -1.6, 0]}>
        <boxGeometry args={[8, 3.2, 3]} />
        <meshStandardMaterial color={COLOR_MATERIAL[v.material]} transparent opacity={0.22 + v.material * 0.06} roughness={0.1} depthWrite={false} />
      </mesh>
      <Line points={[[0, -3.2, 0], [0, 3.2, 0]]} color="#94a3b8" lineWidth={1} dashed dashSize={0.15} gapSize={0.1} />
      <Line points={[desde, new THREE.Vector3()]} color="#fde047" lineWidth={3} />
      <Line points={[new THREE.Vector3(), hasta]} color="#fde047" lineWidth={3} />
      {/* Una parte de la luz siempre rebota en la superficie. */}
      <Line points={[[0, 0, 0], reflejo]} color="#fde047" lineWidth={1.5} transparent opacity={0.3} />
      <mesh ref={foton}>
        <sphereGeometry args={[0.1, 16, 12]} />
        <meshBasicMaterial color="#fef9c3" />
      </mesh>
    </>
  )
}

type Tramo = { puntos: THREE.Vector3[]; rapidez: number }

/** Electrones que recorren un cable con la rapidez de su corriente. */
function Electrones({ tramo }: { tramo: Tramo }) {
  const { puntos, rapidez } = tramo
  const largos = useMemo(() => puntos.slice(1).map((p, i) => p.distanceTo(puntos[i])), [puntos])
  const total = largos.reduce((a, b) => a + b, 0)
  const cuantos = Math.max(2, Math.round(total * 2.2))
  const refs = useRef<(THREE.Mesh | null)[]>([])
  useReloj((t) => {
    refs.current.forEach((m, k) => {
      if (!m) return
      let s = (((t * rapidez + (k / cuantos) * total) % total) + total) % total
      let i = 0
      while (i < largos.length - 1 && s > largos[i]) s -= largos[i++]
      m.position.copy(puntos[i]).lerp(puntos[i + 1], Math.min(1, s / largos[i]))
    })
  })
  return (
    <>
      <Line points={puntos} color="#cbd5e1" lineWidth={2.5} />
      {Array.from({ length: cuantos }, (_, k) => (
        <mesh key={k} ref={(m) => void (refs.current[k] = m)}>
          <sphereGeometry args={[0.045, 8, 6]} />
          <meshBasicMaterial color={COL.acento} />
        </mesh>
      ))}
    </>
  )
}

function Foco({ pos, brillo }: { pos: [number, number, number]; brillo: number }) {
  return (
    <group position={pos}>
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.28, 24, 18]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fde047" emissiveIntensity={brillo} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.2, 16]} />
        <meshStandardMaterial color={COL.metal} metalness={0.6} />
      </mesh>
      <pointLight position={[0, 0.25, 0.3]} intensity={brillo * 0.8} distance={3} color="#fde047" />
    </group>
  )
}

const V3 = (x: number, y: number) => new THREE.Vector3(x, y, 0)

function Circuito({ v }: { v: Record<string, number> }) {
  const c = circuito(v)
  const serie = CONEXIONES[v.conexion] === 'serie'
  const brillo = Math.min(3, c.potencia / 6)
  // Los electrones van de − a + (al revés que la corriente convencional); su rapidez sigue a la corriente.
  const tramos = useMemo<Tramo[]>(() => {
    const ri = 0.25 + c.i * 0.35
    const rf = 0.25 + c.iFoco * 0.35
    return serie
      ? [{ puntos: [V3(-2.5, -0.2), V3(-2.5, 1.5), V3(2.5, 1.5), V3(2.5, -1), V3(-2.5, -1), V3(-2.5, -0.5)], rapidez: ri }]
      : [
          { puntos: [V3(-2.5, -0.2), V3(-2.5, 1.5), V3(2.5, 1.5), V3(2.5, -1), V3(-2.5, -1), V3(-2.5, -0.5)], rapidez: ri },
          { puntos: [V3(-1.6, 1.5), V3(-1.6, 0.35), V3(1.6, 0.35), V3(1.6, 1.5)], rapidez: rf },
        ]
  }, [serie, c.i, c.iFoco])
  return (
    <>
      {tramos.map((tr, i) => (
        <Electrones key={`${v.conexion}-${i}`} tramo={tr} />
      ))}
      {/* La pila: el lado + es el cobrizo. */}
      <group position={[-2.5, -0.35, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.7, 24]} />
          <meshStandardMaterial color="#1f2937" metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.305, 0.305, 0.22, 24]} />
          <meshStandardMaterial color="#b45309" metalness={0.5} />
        </mesh>
      </group>
      {serie ? (
        <>
          <Foco pos={[-0.9, 1.5, 0]} brillo={brillo} />
          <Foco pos={[0.9, 1.5, 0]} brillo={brillo} />
        </>
      ) : (
        <>
          <Foco pos={[0, 1.5, 0]} brillo={brillo} />
          <Foco pos={[0, 0.35, 0]} brillo={brillo} />
        </>
      )}
    </>
  )
}

const N_IONES = 24

function Ph({ v }: { v: Record<string, number> }) {
  // Cuántos de los iones dibujados son H₃O⁺ (rojos) y cuántos OH⁻ (azules), suavizado para que se note.
  const rojos = Math.round(N_IONES / (1 + 10 ** ((v.ph - 7) / 2.5)))
  const refs = useRef<(THREE.Mesh | null)[]>([])
  useReloj((t) => {
    refs.current.forEach((m, i) => {
      if (!m) return
      const a = fase(i) * 2 * Math.PI + t * (0.4 + fase(i, 3) * 0.6)
      const r = 0.3 + fase(i, 7) * 0.75
      m.position.set(Math.cos(a) * r, 0.25 + fase(i, 5) * 1.6 + Math.sin(t * 1.3 + i) * 0.08, Math.sin(a) * r)
    })
  })
  return (
    <>
      <Suelo y={-0.05} ancho={6} />
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 2.3, 40, 1, true]} />
        <meshStandardMaterial color="#e2e8f0" transparent opacity={0.18} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 1.9, 40]} />
        <meshStandardMaterial color={colorPh(v.ph)} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      {Array.from({ length: N_IONES }, (_, i) => (
        <mesh key={i} ref={(m) => void (refs.current[i] = m)}>
          <sphereGeometry args={[0.08, 12, 8]} />
          <meshStandardMaterial color={i < rojos ? COL.rojo : COL.azul} emissive={i < rojos ? COL.rojo : COL.azul} emissiveIntensity={0.4} />
        </mesh>
      ))}
    </>
  )
}

const LADO = [-1, 0, 1]
const RED = LADO.flatMap((x) => LADO.flatMap((y) => LADO.map((z) => [x, y, z] as const)))

function Estados({ v }: { v: Record<string, number> }) {
  const c = v.temperaturaC
  const estado = estadoAgua(c)
  const kelvin = c + 273.15
  const refs = useRef<(THREE.Group | null)[]>([])
  useReloj((t) => {
    refs.current.forEach((m, i) => {
      if (!m) return
      const [x, y, z] = RED[i]
      const ph = fase(i) * 10
      if (estado === 0) {
        // Hielo: cada molécula vibra en su lugar de la red.
        const a = 0.01 + (kelvin / 273) * 0.04
        m.position.set(x * 0.42 + Math.sin(t * 18 + ph) * a, 0.55 + y * 0.42 + Math.cos(t * 21 + ph) * a, z * 0.42 + Math.sin(t * 15 + ph * 2) * a)
      } else if (estado === 1) {
        // Líquido: juntas en el fondo, pero se resbalan unas sobre otras.
        const w = 0.6 + kelvin / 400
        m.position.set(x * 0.5 + Math.sin(t * w + ph) * 0.28, 0.5 + (y + 1) * 0.28 + Math.sin(t * w * 1.3 + ph * 2) * 0.12, z * 0.5 + Math.cos(t * w * 0.9 + ph) * 0.28)
      } else {
        // Vapor: vuelan por todo el recipiente y rebotan en las paredes.
        const w = Math.sqrt(kelvin) * 0.025
        m.position.set(triangulo(t * w * (0.7 + fase(i, 3)) + fase(i)) * 1.3, 1.5 + triangulo(t * w * (0.6 + fase(i, 5)) + fase(i, 2)) * 1.3, triangulo(t * w * (0.8 + fase(i, 7)) + fase(i, 4)) * 1.3)
      }
      m.rotation.set(t * (1 + estado) + ph, t * 0.7 + ph, 0)
    })
  })
  return (
    <>
      <Suelo y={-0.05} ancho={6} />
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[3, 3, 3]} />
        <meshStandardMaterial color="#e2e8f0" transparent opacity={0.07} depthWrite={false} />
      </mesh>
      {RED.map((_, i) => (
        <group key={i} ref={(m) => void (refs.current[i] = m)}>
          <mesh>
            <sphereGeometry args={[0.13, 14, 10]} />
            <meshStandardMaterial color={COL.rojo} />
          </mesh>
          <mesh position={[0.1, 0.08, 0]}>
            <sphereGeometry args={[0.07, 10, 8]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[-0.1, 0.08, 0]}>
            <sphereGeometry args={[0.07, 10, 8]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>
      ))}
    </>
  )
}

const MORADA = '#9333ea'
const BLANCA = '#f8fafc'

function Flor({ pos, morada, i, escala = 1 }: { pos: [number, number, number]; morada: boolean; i: number; escala?: number }) {
  const tallo = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (tallo.current) tallo.current.rotation.z = Math.sin(t * 1.4 + i) * 0.08
  })
  return (
    <group position={pos} scale={escala} ref={tallo}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.03, 0.04, 0.8, 8]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>
      <group position={[0, 0.85, 0]}>
        {[0, 1, 2, 3, 4].map((k) => (
          <mesh key={k} position={[Math.cos((k * 2 * Math.PI) / 5) * 0.14, 0, Math.sin((k * 2 * Math.PI) / 5) * 0.14]} scale={[1, 0.45, 1]}>
            <sphereGeometry args={[0.12, 14, 10]} />
            <meshStandardMaterial color={morada ? MORADA : BLANCA} />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[0.07, 12, 8]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      </group>
    </group>
  )
}

function Mendel({ v }: { v: Record<string, number> }) {
  const hijos = punnett(v)
  const gametos = (g: number) => (g === 0 ? [1, 1] : g === 1 ? [1, 0] : [0, 0])
  const g1 = gametos(v.padre1)
  const g2 = gametos(v.padre2)
  return (
    <>
      <Suelo y={-0.05} ancho={8} />
      {/* Los papás atrás; sus copias (A morada, a blanca) en las orillas del cuadro. */}
      <Flor pos={[-2.4, 0, -1.2]} morada={v.padre1 < 2} i={10} escala={1.3} />
      <Flor pos={[2.4, 0, -1.2]} morada={v.padre2 < 2} i={11} escala={1.3} />
      {g1.map((a, f) => (
        <mesh key={`f${f}`} position={[-1.6, 0.15, -0.5 + f * 1.1]}>
          <sphereGeometry args={[0.15, 16, 12]} />
          <meshStandardMaterial color={a ? MORADA : BLANCA} />
        </mesh>
      ))}
      {g2.map((a, c) => (
        <mesh key={`c${c}`} position={[-0.55 + c * 1.1, 0.15, -1.4]}>
          <sphereGeometry args={[0.15, 16, 12]} />
          <meshStandardMaterial color={a ? MORADA : BLANCA} />
        </mesh>
      ))}
      {hijos.map((h, k) => {
        const x = -0.55 + (k % 2) * 1.1
        const z = -0.5 + Math.floor(k / 2) * 1.1
        return (
          <group key={k}>
            <mesh position={[x, 0.02, z]}>
              <boxGeometry args={[1, 0.04, 1]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
            <Flor pos={[x, 0.04, z]} morada={h > 0} i={k} />
          </group>
        )
      })}
    </>
  )
}

const N_POLILLAS = 24
const TRONCOS_X = [-2.4, -0.8, 0.8, 2.4]

function Seleccion({ v }: { v: Record<string, number> }) {
  const serie = polillas(v)
  const oscuras = Math.round(serie[serie.length - 1] * N_POLILLAS)
  const claro = TRONCOS[v.tronco] === 'troncoClaro'
  const alas = useRef<(THREE.Group | null)[]>([])
  const pajaro = useRef<THREE.Group>(null)
  useReloj((t) => {
    alas.current.forEach((m, i) => {
      if (m) m.scale.x = 0.75 + Math.abs(Math.sin(t * 2 + i)) * 0.25
    })
    if (pajaro.current) {
      pajaro.current.position.set(Math.cos(t * 0.6) * 3.6, 3.4 + Math.sin(t * 1.2) * 0.2, Math.sin(t * 0.6) * 1.6)
      pajaro.current.rotation.y = -t * 0.6
    }
  })
  return (
    <>
      <Suelo y={-0.05} ancho={9} />
      {TRONCOS_X.map((x) => (
        <mesh key={x} position={[x, 1.8, 0]}>
          <cylinderGeometry args={[0.32, 0.4, 3.6, 20]} />
          <meshStandardMaterial color={claro ? '#d6d3c4' : '#3a3532'} roughness={1} />
        </mesh>
      ))}
      {Array.from({ length: N_POLILLAS }, (_, i) => {
        const tr = TRONCOS_X[i % 4]
        const a = (fase(i, 3) - 0.5) * 1.6
        const oscura = i < oscuras
        return (
          <group key={i} position={[tr + Math.sin(a) * 0.37, 0.4 + fase(i) * 3, Math.cos(a) * 0.37]} rotation={[0, a, 0]} ref={(m) => void (alas.current[i] = m)}>
            <mesh>
              <boxGeometry args={[0.26, 0.14, 0.02]} />
              <meshStandardMaterial color={oscura ? '#292524' : '#e7e5e4'} />
            </mesh>
          </group>
        )
      })}
      <group ref={pajaro}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.1, 0.4, 8]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>
        <mesh>
          <boxGeometry args={[0.12, 0.02, 0.7]} />
          <meshStandardMaterial color="#92400e" />
        </mesh>
      </group>
    </>
  )
}

function Probabilidad({ v }: { v: Record<string, number> }) {
  const { cuenta } = tirarDados(v)
  const teoria = teoriaDados(v.dados)
  const sumas = Array.from({ length: v.dados * 5 + 1 }, (_, k) => v.dados + k)
  const max = Math.max(...teoria, ...cuenta.map((c) => c / v.tiradas))
  const ancho = Math.min(0.6, 8 / sumas.length)
  const paso = Math.min(0.8, 9 / sumas.length)
  const dados = useRef<(THREE.Mesh | null)[]>([])
  useReloj((t) =>
    dados.current.forEach((d, i) => {
      if (d) d.rotation.set(t * (1.3 + i * 0.4), t * (0.9 + i * 0.3), 0)
    }),
  )
  return (
    <>
      <Suelo y={-0.05} ancho={11} />
      {sumas.map((s, k) => {
        const x = (k - (sumas.length - 1) / 2) * paso
        const h = Math.max(0.01, (cuenta[s] / v.tiradas / max) * 3.2)
        return (
          <group key={s} position={[x, 0, 0]}>
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[ancho, h, ancho]} />
              <meshStandardMaterial color={COL.acento} />
            </mesh>
            {/* La marca amarilla es lo que dice la teoría. */}
            <mesh position={[0, (teoria[s] / max) * 3.2, 0]}>
              <boxGeometry args={[ancho * 1.25, 0.04, ancho * 1.25]} />
              <meshBasicMaterial color="#fde047" />
            </mesh>
          </group>
        )
      })}
      {Array.from({ length: v.dados }, (_, i) => (
        <mesh key={i} position={[(i - (v.dados - 1) / 2) * 0.8, 4, 0]} ref={(m) => void (dados.current[i] = m)}>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
      ))}
    </>
  )
}

const COLOR_NIVEL = ['#78350f', '#854d0e', '#a16207', '#4d7c0f', '#3f9142', '#16a34a', '#22c55e', '#4ade80', '#86efac']

function Fractal({ v }: { v: Record<string, number> }) {
  const r = v.reduccion / 100
  const ab = (v.abertura * Math.PI) / 180
  const niveles = useMemo(() => {
    const out: THREE.Vector3[][] = []
    const crecer = (desde: THREE.Vector3, dir: THREE.Vector3, largo: number, nivel: number) => {
      const hasta = desde.clone().addScaledVector(dir, largo)
      ;(out[nivel] ??= []).push(desde, hasta)
      if (nivel + 1 >= v.niveles) return
      // Cada nivel abre sus dos ramas en un plano girado 90°: así el árbol es 3D.
      const eje = new THREE.Vector3(nivel % 2 ? 1 : 0, 0, nivel % 2 ? 0 : 1)
      for (const s of [1, -1]) crecer(hasta, dir.clone().applyAxisAngle(eje, s * ab).normalize(), largo * r, nivel + 1)
    }
    crecer(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), 1.3, 0)
    return out
  }, [v.niveles, r, ab])
  const arbol = useRef<THREE.Group>(null)
  useReloj((t) => {
    if (arbol.current) arbol.current.rotation.y = t * 0.25
  })
  return (
    <>
      <Suelo y={-0.05} ancho={8} />
      <group ref={arbol}>
        {niveles.map((seg, k) => (
          <Line key={`${k}-${seg.length}`} points={seg} segments color={COLOR_NIVEL[k]} lineWidth={Math.max(1, 6 - k * 0.7)} />
        ))}
      </group>
    </>
  )
}

const R_TIERRA = 0.9

function Eclipses({ v }: { v: Record<string, number> }) {
  const solar = TIPOS_ECLIPSE[v.tipoEclipse] === 'solar'
  const e = eclipse(v)
  const km = Math.asin(Math.sin((INCL_LUNA * Math.PI) / 180) * Math.sin((v.nodo * Math.PI) / 180)) * 384400
  // La altura de la Luna, a la escala del radio de la Tierra (6,371 km).
  const y = (km / 6371) * R_TIERRA
  const xLuna = solar ? -2.6 : 2.6
  const tierra = useRef<THREE.Mesh>(null)
  useReloj((t) => {
    if (tierra.current) tierra.current.rotation.y = t * 0.5
  })
  const colorLuna = solar || e === 'ninguno' ? '#e5e7eb' : e === 'total' ? '#b45309' : '#9ca3af'
  return (
    <>
      <group position={[-7.5, 0, 0]}>
        <Sol r={1.3} />
      </group>
      <Line points={[[-7.5, 0, 0], [6, 0, 0]]} color="#334155" lineWidth={1} dashed dashSize={0.2} gapSize={0.15} />
      <mesh ref={tierra}>
        <sphereGeometry args={[R_TIERRA, 48, 32]} />
        <meshStandardMaterial color="#2563eb" roughness={0.8} />
      </mesh>
      {/* Sombra de la Tierra hacia atrás: ahí entra la Luna en el eclipse lunar. */}
      {!solar && (
        <mesh position={[2.4, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[R_TIERRA, 4.8, 32, 1, true]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.35} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}
      {solar && (
        <mesh position={[(xLuna - R_TIERRA) / 2, y, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.27 * R_TIERRA, Math.abs(xLuna) - R_TIERRA, 24, 1, true]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.45} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}
      {solar && e !== 'ninguno' && (
        <mesh position={[-Math.sqrt(Math.max(0, R_TIERRA ** 2 - y * y)) - 0.01, y, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <circleGeometry args={[e === 'total' ? 0.12 : 0.22, 24]} />
          <meshBasicMaterial color="#020617" transparent opacity={e === 'total' ? 0.9 : 0.5} side={THREE.DoubleSide} />
        </mesh>
      )}
      <mesh position={[xLuna, y, 0]}>
        <sphereGeometry args={[0.27 * R_TIERRA, 32, 24]} />
        <meshStandardMaterial color={colorLuna} emissive={!solar && e === 'total' ? '#7c2d12' : '#000000'} emissiveIntensity={0.6} roughness={0.95} />
      </mesh>
    </>
  )
}

const N_VAPOR = 18
const N_GOTAS = 24

function CicloAgua({ v }: { v: Record<string, number> }) {
  const c = v.temperaturaAire
  const rocio = puntoRocio(c, v.humedad)
  const base = Math.max(0, 125 * (c - rocio))
  const yNube = 0.9 + Math.min(3, base / 1500)
  // Más vapor en el aire = más nube y más lluvia.
  const gramos = (216.7 * ((presionSaturada(c) * v.humedad) / 100)) / (c + 273.15)
  const tamNube = 0.5 + Math.min(1, gramos / 30)
  const gotas = Math.round(Math.min(1, (gramos / 25) * (v.humedad / 100)) * N_GOTAS)
  const vapor = useRef<(THREE.Mesh | null)[]>([])
  const lluvia = useRef<(THREE.Mesh | null)[]>([])
  useReloj((t) => {
    const ritmo = 0.15 + gramos / 80
    vapor.current.forEach((m, i) => {
      if (!m) return
      const s = (t * ritmo + fase(i)) % 1
      m.position.set(-3.6 + fase(i, 3) * 3 + s * 1.6, 0.15 + s * (yNube - 0.15), (fase(i, 5) - 0.5) * 2)
      m.scale.setScalar(1 - s * 0.5)
    })
    lluvia.current.forEach((m, i) => {
      if (!m) return
      const s = (t * 1.2 + fase(i)) % 1
      m.position.set(1.4 + fase(i, 3) * 1.8, yNube - 0.2 - s * (yNube - 0.5), (fase(i, 7) - 0.5) * 1.4)
    })
  })
  return (
    <>
      <group position={[-4, 4.2, -1]}>
        <mesh>
          <sphereGeometry args={[0.45, 24, 16]} />
          <meshBasicMaterial color="#fde047" />
        </mesh>
      </group>
      {/* El mar a la izquierda, la tierra con su montaña a la derecha. */}
      <mesh position={[-2.25, -0.1, 0]}>
        <boxGeometry args={[4.5, 0.2, 3]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.3} />
      </mesh>
      <mesh position={[2.25, 0, 0]}>
        <boxGeometry args={[4.5, 0.4, 3]} />
        <meshStandardMaterial color="#3f6212" roughness={0.95} />
      </mesh>
      <mesh position={[2.6, 1, -0.3]}>
        <coneGeometry args={[1.4, 1.8, 6]} />
        <meshStandardMaterial color="#57534e" roughness={1} />
      </mesh>
      <mesh position={[2.6, 1.7, -0.3]}>
        <coneGeometry args={[0.55, 0.45, 6]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      {/* El río regresa el agua al mar. */}
      <Line points={[[2.2, 0.22, 0.6], [1.2, 0.22, 0.9], [0.3, 0.22, 0.5], [-0.3, 0.05, 0.6]]} color="#38bdf8" lineWidth={4} />
      {Array.from({ length: N_VAPOR }, (_, i) => (
        <mesh key={i} ref={(m) => void (vapor.current[i] = m)}>
          <sphereGeometry args={[0.06, 8, 6]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.55} />
        </mesh>
      ))}
      <group position={[2, yNube, 0]} scale={tamNube}>
        {[[-0.6, 0, 0], [0, 0.2, 0], [0.6, 0, 0], [0.2, -0.05, 0.4], [-0.3, 0, -0.35]].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]}>
            <sphereGeometry args={[0.5, 20, 14]} />
            <meshStandardMaterial color={v.humedad > 85 ? '#94a3b8' : '#f1f5f9'} roughness={1} />
          </mesh>
        ))}
      </group>
      {Array.from({ length: gotas }, (_, i) => (
        <mesh key={i} ref={(m) => void (lluvia.current[i] = m)}>
          <cylinderGeometry args={[0.015, 0.015, 0.18, 4]} />
          <meshBasicMaterial color="#7dd3fc" />
        </mesh>
      ))}
    </>
  )
}
