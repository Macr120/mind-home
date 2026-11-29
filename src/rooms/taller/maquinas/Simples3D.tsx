import { createContext, useContext, useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { SimpleId } from './fabrica'
import { brazosPalanca, LARGO_PALANCA } from './simples'

/**
 * Las escenas 3D de las seis máquinas simples. Cada una se mueve en vaivén
 * (sube y baja, entra y sale) para que se vea qué recorre la fuerza y qué
 * recorre la carga; los números los pinta la ficha con `calcular()`.
 */

/** Fase del vaivén: 0 → 1 → 0 cada `PERIODO` segundos, suavizada. */
const PERIODO = 4
const VaivenCtx = createContext<MutableRefObject<number>>({ current: 0 })

function useVaiven(fn: (s: number) => void) {
  const s = useContext(VaivenCtx)
  useFrame(() => fn(s.current))
}

/** Altura a la que mira la cámara: las máquinas altas (techo, torno, prensa) suben el encuadre. */
const CENTRO: Record<SimpleId, number> = { palanca: 0.6, plano: 0.6, cuna: 0.6, poleas: 1.4, ruedaEje: 1.2, tornillo: 1.2 }

const COL = { madera: '#b7793f', metal: '#94a3b8', carga: '#f59e0b', fuerza: '#22d3ee', cuerda: '#e7d7b5', suelo: '#2a3240', oscuro: '#475569' }

export default function Simples3D({ id, v, animando, alto }: { id: SimpleId; v: Record<string, number>; animando: boolean; alto: string }) {
  return (
    <div style={{ height: alto }} className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30">
      <Canvas frameloop={animando ? 'always' : 'demand'} dpr={[1, 1.75]} camera={{ position: [1.5, 1 + CENTRO[id], 8], fov: 40 }}>
        <Escena id={id} v={v} animando={animando} />
      </Canvas>
    </div>
  )
}

function Escena({ id, v, animando }: { id: SimpleId; v: Record<string, number>; animando: boolean }) {
  const t = useRef(0)
  const s = useRef(0)
  useFrame((_, delta) => {
    if (!animando) return
    t.current += Math.min(delta, 0.1)
    s.current = (1 - Math.cos((t.current / PERIODO) * 2 * Math.PI)) / 2
  })
  return (
    <VaivenCtx.Provider value={s}>
      {/* Fondo fijo: el 3D se lee igual con la interfaz clara u oscura. */}
      <color attach="background" args={['#161b24']} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 8, 6]} intensity={1.3} />
      <directionalLight position={[-6, 2, -4]} intensity={0.3} />
      <OrbitControls makeDefault enableDamping={false} target={[0, CENTRO[id], 0]} maxDistance={20} minDistance={3} />
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[14, 0.1, 4]} />
        <meshStandardMaterial color={COL.suelo} roughness={0.95} />
      </mesh>
      {id === 'palanca' && <Palanca v={v} />}
      {id === 'plano' && <Plano v={v} />}
      {id === 'poleas' && <Poleas v={v} />}
      {id === 'ruedaEje' && <RuedaEje v={v} />}
      {id === 'tornillo' && <Tornillo v={v} />}
      {id === 'cuna' && <Cuna v={v} />}
    </VaivenCtx.Provider>
  )
}

/** Flecha de fuerza a lo largo de +Y local (girarla con `rotacion`). */
function Flecha({ pos, largo, rotacion = 0, color = COL.fuerza }: { pos: [number, number, number]; largo: number; rotacion?: number; color?: string }) {
  const l = Math.max(0.25, largo)
  return (
    <group position={pos} rotation={[0, 0, rotacion]}>
      <mesh position={[0, l / 2, 0]}>
        <cylinderGeometry args={[0.045, 0.045, l, 10]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, l + 0.12, 0]}>
        <coneGeometry args={[0.13, 0.26, 14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
      </mesh>
    </group>
  )
}

/** Caja de carga; crece poco con los kilos para que siempre quepa. */
function Carga({ kg, pos }: { kg: number; pos?: [number, number, number] }) {
  const lado = 0.3 + Math.cbrt(kg) * 0.06
  return (
    <mesh position={pos ?? [0, lado / 2, 0]}>
      <boxGeometry args={[lado, lado, lado]} />
      <meshStandardMaterial color={COL.carga} roughness={0.6} />
    </mesh>
  )
}
const ladoCarga = (kg: number) => 0.3 + Math.cbrt(kg) * 0.06

function Palanca({ v }: { v: Record<string, number> }) {
  const b = brazosPalanca(v)
  // Escala: la barra de 4 m se pinta de 5 unidades.
  const k = 5 / LARGO_PALANCA
  const x0 = -2.5
  const alto = 0.55
  const barra = useRef<THREE.Group>(null)
  const A = 0.12
  useVaiven((s) => {
    if (!barra.current) return
    // Clase 1: el esfuerzo baja y la carga sube. Clases 2 y 3: todo gira desde el extremo.
    barra.current.rotation.z = v.clase === 1 ? A - 2 * A * s : 2 * A * s
  })
  const F = (v.carga * b.bc) / b.be
  const largoFlecha = Math.min(2.2, 0.3 + (F / Math.max(v.carga, 1)) * 1)
  const fx = x0 + b.fulcro * k
  return (
    <>
      {/* Fulcro: un prisma triangular. */}
      <mesh position={[fx, alto / 2 - 0.6 + 0.05, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.35, alto + 0.1, 3]} />
        <meshStandardMaterial color={COL.oscuro} />
      </mesh>
      <group ref={barra} position={[fx, alto - 0.55 + 0.05, 0]}>
        <mesh position={[x0 + (LARGO_PALANCA * k) / 2 - fx, 0, 0]}>
          <boxGeometry args={[LARGO_PALANCA * k, 0.12, 0.5]} />
          <meshStandardMaterial color={COL.madera} roughness={0.8} />
        </mesh>
        <group position={[x0 + b.carga * k - fx, 0.06, 0]}>
          <Carga kg={v.carga} pos={[0, ladoCarga(v.carga) / 2, 0]} />
        </group>
        <Flecha
          pos={[x0 + b.esfuerzo * k - fx, v.clase === 1 ? 0.06 + largoFlecha + 0.3 : -0.06 - largoFlecha - 0.3, 0]}
          largo={largoFlecha}
          rotacion={v.clase === 1 ? Math.PI : 0}
        />
      </group>
    </>
  )
}

function Plano({ v }: { v: Record<string, number> }) {
  const ang = (v.angulo * Math.PI) / 180
  const base = v.altura / Math.tan(ang)
  // Todo cabe en ~6 unidades de ancho o 3 de alto.
  const k = Math.min(6 / base, 3 / v.altura)
  const B = base * k
  const H = v.altura * k
  const geo = useMemo(() => {
    const f = new THREE.Shape()
    f.moveTo(0, 0)
    f.lineTo(B, 0)
    f.lineTo(B, H)
    f.closePath()
    const g = new THREE.ExtrudeGeometry(f, { depth: 1.2, bevelEnabled: false })
    g.translate(-B / 2, -0.55, -0.6)
    return g
  }, [B, H])
  const caja = useRef<THREE.Group>(null)
  const lado = ladoCarga(v.masa)
  const largo = Math.hypot(B, H)
  useVaiven((s) => {
    if (!caja.current) return
    const d = 0.15 + s * (largo - lado - 0.3)
    caja.current.position.set(-B / 2 + Math.cos(ang) * d, -0.55 + Math.sin(ang) * d, 0)
  })
  return (
    <>
      <mesh geometry={geo}>
        <meshStandardMaterial color={COL.madera} roughness={0.85} />
      </mesh>
      {/* La altura que de verdad se gana. */}
      <mesh position={[B / 2 + 0.25, -0.55 + H / 2, 0.6]}>
        <boxGeometry args={[0.04, H, 0.04]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <group ref={caja} rotation={[0, 0, ang]}>
        <Carga kg={v.masa} pos={[lado / 2, lado / 2, 0]} />
        {/* Empuja rampa arriba, desde atrás de la caja. */}
        <Flecha pos={[-0.7 - Math.sin(ang) * 1.6, lado / 2, 0]} largo={0.4 + Math.sin(ang) * 1.6} rotacion={-Math.PI / 2} />
      </group>
    </>
  )
}

function Poleas({ v }: { v: Record<string, number> }) {
  const n = v.segmentos
  const techo = 3.1
  const subida = 0.5
  const arriba = Math.ceil(n / 2)
  const abajo = Math.floor(n / 2)
  const sep = 0.32
  const bloque = useRef<THREE.Group>(null)
  const mano = useRef<THREE.Group>(null)
  const cuerdas = useRef<(THREE.Mesh | null)[]>([])
  const cuerdaLibre = useRef<THREE.Mesh>(null)
  const yBloque0 = 0.6
  const xs = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * sep)
  const xLibre = (n / 2) * sep + 0.35
  useVaiven((s) => {
    const yb = yBloque0 + s * subida
    if (bloque.current) bloque.current.position.y = yb
    cuerdas.current.forEach((c) => {
      if (!c) return
      c.scale.y = techo - yb
      c.position.y = (techo + yb) / 2
    })
    // Por cada metro que sube la carga, la mano baja n metros.
    const ym = 2.2 - s * subida * n * 0.55
    if (mano.current) mano.current.position.y = ym
    if (cuerdaLibre.current) {
      cuerdaLibre.current.scale.y = techo - ym
      cuerdaLibre.current.position.y = (techo + ym) / 2
    }
  })
  return (
    <>
      <mesh position={[0, techo + 0.2, 0]}>
        <boxGeometry args={[4, 0.15, 0.8]} />
        <meshStandardMaterial color={COL.oscuro} />
      </mesh>
      {/* Poleas fijas (arriba). */}
      {Array.from({ length: Math.max(1, arriba) }, (_, i) => (
        <mesh key={i} position={[(i - (arriba - 1) / 2) * sep * 2 + sep / 2, techo, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.12, 24]} />
          <meshStandardMaterial color={COL.metal} metalness={0.5} roughness={0.35} />
        </mesh>
      ))}
      {xs.map((x, i) => (
        <mesh key={i} ref={(m) => void (cuerdas.current[i] = m)} position={[x, 2, 0]}>
          <boxGeometry args={[0.03, 1, 0.03]} />
          <meshStandardMaterial color={COL.cuerda} />
        </mesh>
      ))}
      <mesh ref={cuerdaLibre} position={[xLibre, 2.6, 0]}>
        <boxGeometry args={[0.03, 1, 0.03]} />
        <meshStandardMaterial color={COL.cuerda} />
      </mesh>
      <group ref={mano} position={[xLibre, 2.2, 0]}>
        <Flecha pos={[0, -0.05, 0]} largo={0.3 + (1.4 / n)} rotacion={Math.PI} />
      </group>
      <group ref={bloque} position={[0, yBloque0, 0]}>
        {abajo > 0 &&
          Array.from({ length: abajo }, (_, i) => (
            <mesh key={i} position={[(i - (abajo - 1) / 2) * sep * 2, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 0.12, 24]} />
              <meshStandardMaterial color={COL.metal} metalness={0.5} roughness={0.35} />
            </mesh>
          ))}
        <Carga kg={v.carga} pos={[0, -0.25 - ladoCarga(v.carga) / 2, 0]} />
      </group>
    </>
  )
}

function RuedaEje({ v }: { v: Record<string, number> }) {
  const k = 0.04
  const R = v.rueda * k
  const r = v.eje * k
  const yEje = 2.4
  const giro = useRef<THREE.Group>(null)
  const balde = useRef<THREE.Group>(null)
  const cuerda = useRef<THREE.Mesh>(null)
  const subida = 1.2
  useVaiven((s) => {
    const ang = (s * subida) / r
    if (giro.current) giro.current.rotation.z = ang
    const yb = 0.1 + s * subida
    if (balde.current) balde.current.position.y = yb
    if (cuerda.current) {
      cuerda.current.scale.y = yEje - yb - 0.2
      cuerda.current.position.y = (yEje + yb + 0.2) / 2
    }
  })
  return (
    <>
      {[-0.9, 0.9].map((z) => (
        <mesh key={z} position={[0, (yEje - 0.55) / 2 - 0.3, z]}>
          <boxGeometry args={[0.15, yEje + 0.3, 0.15]} />
          <meshStandardMaterial color={COL.madera} />
        </mesh>
      ))}
      <group ref={giro} position={[0, yEje, 0]}>
        {/* El eje (donde se enrolla la cuerda). */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[r, r, 1.8, 24]} />
          <meshStandardMaterial color={COL.madera} roughness={0.8} />
        </mesh>
        {/* La rueda (o manivela) al frente. */}
        <group position={[0, 0, 0.95]}>
          <mesh>
            <torusGeometry args={[R, 0.05, 10, 48]} />
            <meshStandardMaterial color={COL.metal} metalness={0.5} roughness={0.35} />
          </mesh>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]}>
              <boxGeometry args={[R * 2, 0.05, 0.05]} />
              <meshStandardMaterial color={COL.metal} />
            </mesh>
          ))}
          <mesh position={[R, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.4, 10]} />
            <meshStandardMaterial color={COL.fuerza} emissive={COL.fuerza} emissiveIntensity={0.3} />
          </mesh>
        </group>
      </group>
      <mesh ref={cuerda} position={[r, 1.5, 0]}>
        <boxGeometry args={[0.03, 1, 0.03]} />
        <meshStandardMaterial color={COL.cuerda} />
      </mesh>
      <group ref={balde} position={[r, 0.1, 0]}>
        <Carga kg={v.carga} pos={[0, 0, 0]} />
      </group>
    </>
  )
}

function Tornillo({ v }: { v: Record<string, number> }) {
  // El paso se exagera para que la rosca se vea; la proporción entre valores se conserva.
  const paso = 0.05 + v.paso * 0.035
  const largo = 2.4
  const radio = 0.22
  const brazo = 0.4 + v.brazo * 0.045
  const rosca = useMemo(() => {
    const vueltas = largo / paso
    const pts: THREE.Vector3[] = []
    const n = Math.ceil(vueltas * 24)
    for (let i = 0; i <= n; i++) {
      const a = (i / 24) * 2 * Math.PI
      pts.push(new THREE.Vector3(Math.cos(a) * radio, (i / n) * largo - largo / 2, Math.sin(a) * radio))
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, 0.035, 6, false)
  }, [paso])
  const tornillo = useRef<THREE.Group>(null)
  const vueltasVaiven = 2
  useVaiven((s) => {
    if (!tornillo.current) return
    tornillo.current.rotation.y = -s * vueltasVaiven * 2 * Math.PI
    tornillo.current.position.y = 1.9 - s * vueltasVaiven * paso
  })
  return (
    <>
      {/* Marco y tuerca fijos de la prensa. */}
      <mesh position={[0, 2.9, 0]}>
        <boxGeometry args={[2.6, 0.25, 0.6]} />
        <meshStandardMaterial color={COL.oscuro} />
      </mesh>
      {[-1.2, 1.2].map((x) => (
        <mesh key={x} position={[x, 1.15, 0]}>
          <boxGeometry args={[0.2, 3.5, 0.6]} />
          <meshStandardMaterial color={COL.oscuro} />
        </mesh>
      ))}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[1.6, 0.4, 1]} />
        <meshStandardMaterial color={COL.carga} roughness={0.6} />
      </mesh>
      <group ref={tornillo} position={[0, 1.9, 0]}>
        <mesh>
          <cylinderGeometry args={[radio * 0.85, radio * 0.85, largo, 20]} />
          <meshStandardMaterial color={COL.metal} metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh geometry={rosca}>
          <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, largo / 2 + 0.15, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, brazo * 2, 10]} />
          <meshStandardMaterial color={COL.fuerza} emissive={COL.fuerza} emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, -largo / 2 - 0.05, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.1, 24]} />
          <meshStandardMaterial color={COL.metal} metalness={0.5} />
        </mesh>
      </group>
    </>
  )
}

function Cuna({ v }: { v: Record<string, number> }) {
  const ang = (v.punta * Math.PI) / 180
  const alto = 1.6
  const medio = Math.tan(ang / 2) * alto
  const geo = useMemo(() => {
    const f = new THREE.Shape()
    f.moveTo(0, 0)
    f.lineTo(medio, alto)
    f.lineTo(-medio, alto)
    f.closePath()
    const g = new THREE.ExtrudeGeometry(f, { depth: 0.8, bevelEnabled: false })
    g.translate(0, 0, -0.4)
    return g
  }, [medio])
  const cuna = useRef<THREE.Group>(null)
  const izq = useRef<THREE.Mesh>(null)
  const der = useRef<THREE.Mesh>(null)
  const yTronco = 0.15
  const entra = 0.9
  useVaiven((s) => {
    const d = s * entra
    if (cuna.current) cuna.current.position.y = yTronco + 0.6 - d
    // Lo que entra la cuña abre el tronco: 2·d·tan(θ/2).
    const abre = Math.tan(ang / 2) * d
    if (izq.current) izq.current.position.x = -0.55 - abre
    if (der.current) der.current.position.x = 0.55 + abre
  })
  return (
    <>
      <mesh ref={izq} position={[-0.55, yTronco, 0]}>
        <boxGeometry args={[1.1, 1.3, 1]} />
        <meshStandardMaterial color={COL.madera} roughness={0.85} />
      </mesh>
      <mesh ref={der} position={[0.55, yTronco, 0]}>
        <boxGeometry args={[1.1, 1.3, 1]} />
        <meshStandardMaterial color={COL.madera} roughness={0.85} />
      </mesh>
      <group ref={cuna} position={[0, yTronco + 0.6, 0]}>
        <mesh geometry={geo}>
          <meshStandardMaterial color={COL.metal} metalness={0.6} roughness={0.3} />
        </mesh>
        <Flecha pos={[0, alto + 1.2, 0]} largo={0.8} rotacion={Math.PI} />
      </group>
    </>
  )
}
