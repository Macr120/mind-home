import { createContext, useContext, useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Line, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { limites, radioDe, radPorSeg, SEP_CAPA, type Diseno, type Enlace, type Pieza, type Resultado } from './modelo'

/**
 * El 3D de un diseño (las máquinas de fábrica y el constructor): el tablero de
 * frente, cada pieza en su eje y su capa, y las cadenas, bandas y el suelo.
 * Todo gira con el `Resultado` del simulador; el reloj avanza a `factor`
 * (cámara lenta) para que 1500 rpm se puedan seguir con la vista.
 *
 * Se carga con `lazy()`: three ya viene con la casa, pero así el cuarto abre al instante.
 */

const COLORES: Record<Pieza['tipo'], string> = {
  motor: '#ef4444',
  manivela: '#f59e0b',
  engranaje: '#d4a24c',
  catarina: '#b8c0cc',
  polea: '#60a5fa',
  rueda: '#9ca3af',
  piston: '#cbd5e1',
  leva: '#a78bfa',
  helice: '#34d399',
  barra: '#64748b',
}
const TRABADA = '#f43f5e'

/** El tiempo de la simulación (segundos «de verdad» ya escalados). */
const RelojCtx = createContext<MutableRefObject<number>>({ current: 0 })

interface Props {
  diseno: Diseno
  resultado: Resultado
  animando: boolean
  /** Multiplica el tiempo real (1 = velocidad real). */
  factor: number
  seleccion?: string | null
  /** Pieza que espera el segundo extremo de un enlace (se marca distinto). */
  pendiente?: string | null
  editable?: boolean
  onTocarPieza?: (id: string) => void
  onTocarTablero?: (x: number, y: number) => void
  /** Cambia para volver a encuadrar la cámara. */
  encuadre?: number
  alto: string
}

export default function EscenaDiseno(props: Props) {
  const lim = limites(props.diseno)
  const dist = Math.max(lim.ancho, lim.alto * 1.4) * 1.15 + 4
  return (
    <div style={{ height: props.alto }} className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30">
      <Canvas
        frameloop={props.animando ? 'always' : 'demand'}
        dpr={[1, 1.75]}
        camera={{ position: [lim.cx + dist * 0.25, lim.cy + dist * 0.2, dist], fov: 40, near: 0.1, far: 400 }}
      >
        <Contenido {...props} />
      </Canvas>
    </div>
  )
}

function Contenido({ diseno, resultado, animando, factor, seleccion, pendiente, editable, onTocarPieza, onTocarTablero, encuadre }: Props) {
  const reloj = useRef(0)
  useFrame((_, delta) => {
    // Con la pestaña en segundo plano `delta` llega enorme: se recorta.
    if (animando) reloj.current += Math.min(delta, 0.1) * factor
  })

  const tocar = (id: string) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > 8) return
    onTocarPieza?.(id)
  }

  // Un perno por eje: atraviesa todas las capas que lo comparten.
  const ejes = useMemo(() => {
    const m = new Map<string, { x: number; y: number; z0: number; z1: number }>()
    for (const p of diseno.piezas) {
      if (p.tipo === 'barra') continue
      const k = `${p.x.toFixed(2)},${p.y.toFixed(2)}`
      const z = p.capa * SEP_CAPA
      const e = m.get(k)
      if (e) {
        e.z0 = Math.min(e.z0, z)
        e.z1 = Math.max(e.z1, z)
      } else m.set(k, { x: p.x, y: p.y, z0: z, z1: z })
    }
    return [...m.values()]
  }, [diseno.piezas])

  const lim = limites(diseno)
  return (
    <RelojCtx.Provider value={reloj}>
      {/* Fondo fijo: el 3D se lee igual con la interfaz clara u oscura. */}
      <color attach="background" args={['#161b24']} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 10, 12]} intensity={1.3} />
      <directionalLight position={[-8, -4, 6]} intensity={0.35} />
      <OrbitControls makeDefault enableDamping={false} target={[lim.cx, lim.cy, 0]} maxDistance={120} minDistance={2} />
      <Encuadre diseno={diseno} clave={encuadre ?? 0} />

      {/* El tablero: recibe los toques del constructor. */}
      <mesh
        position={[lim.cx, lim.cy, -0.45]}
        onClick={(e) => {
          if (!editable || e.delta > 8) return
          onTocarTablero?.(e.point.x, e.point.y)
        }}
      >
        <planeGeometry args={[Math.max(60, lim.ancho * 3), Math.max(40, lim.alto * 3)]} />
        <meshStandardMaterial color="#1e2430" roughness={0.95} />
      </mesh>
      {editable && (
        <gridHelper
          args={[60, 120, '#3b4556', '#2a3240']}
          rotation={[Math.PI / 2, 0, 0]}
          position={[Math.round(lim.cx), Math.round(lim.cy), -0.44]}
        />
      )}

      {ejes.map((e, i) => (
        <mesh key={i} position={[e.x, e.y, (e.z0 + e.z1) / 2 - 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, e.z1 - e.z0 + 0.6, 12]} />
          <meshStandardMaterial color="#e5e7eb" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}

      {diseno.piezas.map((p) => {
        const est = resultado.estados[p.id]
        const color = est?.trabada ? TRABADA : COLORES[p.tipo]
        return (
          <group key={p.id} onClick={tocar(p.id)}>
            <PiezaMesh p={p} rpm={est?.rpm ?? 0} fase={est?.fase ?? 0} color={color} />
            {(seleccion === p.id || pendiente === p.id) && <Marca p={p} color={pendiente === p.id ? '#facc15' : '#ffffff'} />}
          </group>
        )
      })}

      {diseno.enlaces.map((e) => (
        <EnlaceMesh key={e.id} e={e} diseno={diseno} resultado={resultado} />
      ))}
    </RelojCtx.Provider>
  )
}

/** Vuelve a poner la cámara de frente y centrada cuando cambia `clave`. */
function Encuadre({ diseno, clave }: { diseno: Diseno; clave: number }) {
  const camara = useThree((s) => s.camera)
  const controles = useThree((s) => s.controls) as OrbitControlsImpl | null
  const invalidar = useThree((s) => s.invalidate)
  const primera = useRef(true)
  useEffect(() => {
    if (primera.current) {
      primera.current = false
      return
    }
    const lim = limites(diseno)
    const dist = Math.max(lim.ancho, lim.alto * 1.4) * 1.15 + 4
    camara.position.set(lim.cx, lim.cy, dist)
    controles?.target.set(lim.cx, lim.cy, 0)
    controles?.update()
    invalidar()
    // Solo al pedirlo: seguir al diseño en cada cambio marearía al editar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave])
  return null
}

/** Aro que marca la pieza seleccionada. */
function Marca({ p, color }: { p: Pieza; color: string }) {
  if (p.tipo === 'barra') {
    const x2 = p.x2 ?? p.x
    const y2 = p.y2 ?? p.y
    return (
      <>
        {[
          [p.x, p.y],
          [x2, y2],
        ].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.2]}>
            <sphereGeometry args={[0.22, 16, 12]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
      </>
    )
  }
  return (
    <mesh position={[p.x, p.y, p.capa * SEP_CAPA + 0.2]}>
      <torusGeometry args={[radioDe(p) + 0.25, 0.05, 8, 64]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

/** Gira su contenido con el reloj: ángulo = fase + ω·t. */
function Giro({ rpm, fase, children }: { rpm: number; fase: number; children: ReactNode }) {
  const reloj = useContext(RelojCtx)
  const ref = useRef<THREE.Group>(null)
  useFrame(() => {
    if (ref.current) ref.current.rotation.z = fase + radPorSeg(rpm) * reloj.current
  })
  return (
    <group ref={ref} rotation={[0, 0, fase]}>
      {children}
    </group>
  )
}

const geomDentada = new Map<string, THREE.ExtrudeGeometry>()

/** Rueda dentada con un diente centrado en el ángulo 0 (lo pide la fase del engrane). */
function dentada(dientes: number, radio: number, modulo: number, grosor: number, punta: number): THREE.ExtrudeGeometry {
  const k = `${dientes}|${radio}|${grosor}|${punta}`
  const hecha = geomDentada.get(k)
  if (hecha) return hecha
  const forma = new THREE.Shape()
  const paso = (2 * Math.PI) / dientes
  const rFuera = radio + modulo
  const rRaiz = radio - 1.2 * modulo
  const puntos: [number, number][] = []
  for (let i = 0; i < dientes; i++) {
    const c = i * paso
    puntos.push([c - 0.5 * paso, rRaiz], [c - 0.27 * paso, rRaiz], [c - punta * paso, rFuera], [c + punta * paso, rFuera], [c + 0.27 * paso, rRaiz])
  }
  puntos.forEach(([a, r], i) => {
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) forma.moveTo(x, y)
    else forma.lineTo(x, y)
  })
  forma.closePath()
  const hueco = new THREE.Path()
  hueco.absarc(0, 0, 0.1, 0, Math.PI * 2, true)
  forma.holes.push(hueco)
  const g = new THREE.ExtrudeGeometry(forma, { depth: grosor, bevelEnabled: false, curveSegments: 6 })
  g.translate(0, 0, -grosor / 2)
  geomDentada.set(k, g)
  return g
}

function Metal({ color, rough = 0.4 }: { color: string; rough?: number }) {
  return <meshStandardMaterial color={color} metalness={0.45} roughness={rough} />
}

function PiezaMesh({ p, rpm, fase, color }: { p: Pieza; rpm: number; fase: number; color: string }) {
  const z = p.capa * SEP_CAPA
  const r = radioDe(p)
  switch (p.tipo) {
    case 'barra': {
      const x2 = p.x2 ?? p.x + 1
      const y2 = p.y2 ?? p.y
      const largo = Math.hypot(x2 - p.x, y2 - p.y)
      return (
        <mesh position={[(p.x + x2) / 2, (p.y + y2) / 2, z - 0.25]} rotation={[0, 0, Math.atan2(y2 - p.y, x2 - p.x)]}>
          <boxGeometry args={[largo, 0.22, 0.18]} />
          <Metal color={color} rough={0.6} />
        </mesh>
      )
    }
    case 'engranaje':
      return (
        <group position={[p.x, p.y, z]}>
          <Giro rpm={rpm} fase={fase}>
            <mesh geometry={dentada(p.dientes ?? 16, r, 0.1, 0.25, 0.14)}>
              <Metal color={color} />
            </mesh>
            {/* Una marca para ver el giro y contar vueltas. */}
            <mesh position={[r * 0.55, 0, 0.14]}>
              <cylinderGeometry args={[0.07, 0.07, 0.04, 12]} />
              <meshStandardMaterial color="#1f2937" />
            </mesh>
          </Giro>
        </group>
      )
    case 'catarina':
      return (
        <group position={[p.x, p.y, z]}>
          <Giro rpm={rpm} fase={fase}>
            <mesh geometry={dentada(p.dientes ?? 20, r, 0.08, 0.1, 0.05)}>
              <Metal color={color} rough={0.25} />
            </mesh>
            {[0, 1, 2, 3, 4].map((i) => (
              <mesh key={i} rotation={[0, 0, (i * 2 * Math.PI) / 5]} position={[Math.cos((i * 2 * Math.PI) / 5) * r * 0.4, Math.sin((i * 2 * Math.PI) / 5) * r * 0.4, 0.06]}>
                <boxGeometry args={[r * 0.7, 0.1, 0.03]} />
                <meshStandardMaterial color="#475569" />
              </mesh>
            ))}
          </Giro>
        </group>
      )
    case 'polea':
      return (
        <group position={[p.x, p.y, z]}>
          <Giro rpm={rpm} fase={fase}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[r - 0.08, r - 0.08, 0.3, 40]} />
              <Metal color={color} />
            </mesh>
            {[-0.13, 0.13].map((dz) => (
              <mesh key={dz} position={[0, 0, dz]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[r + 0.08, r + 0.08, 0.05, 40]} />
                <Metal color={color} />
              </mesh>
            ))}
            <mesh position={[r * 0.5, 0, 0.17]}>
              <boxGeometry args={[r * 0.8, 0.1, 0.02]} />
              <meshStandardMaterial color="#1e3a8a" />
            </mesh>
          </Giro>
        </group>
      )
    case 'rueda':
      return (
        <group position={[p.x, p.y, z]}>
          <Giro rpm={rpm} fase={fase}>
            <mesh>
              <torusGeometry args={[r - 0.14, 0.16, 12, 64]} />
              <meshStandardMaterial color="#111827" roughness={0.9} />
            </mesh>
            <mesh>
              <torusGeometry args={[r - 0.32, 0.05, 8, 64]} />
              <Metal color={color} />
            </mesh>
            {Array.from({ length: 8 }, (_, i) => (
              <mesh key={i} rotation={[0, 0, (i * Math.PI) / 8]}>
                <boxGeometry args={[(r - 0.32) * 2, 0.04, 0.04]} />
                <Metal color={color} rough={0.3} />
              </mesh>
            ))}
            <mesh position={[r - 0.14, 0, 0.15]}>
              <boxGeometry args={[0.12, 0.25, 0.04]} />
              <meshStandardMaterial color="#facc15" />
            </mesh>
          </Giro>
        </group>
      )
    case 'motor':
      return (
        <group position={[p.x, p.y, z]}>
          <mesh position={[0, 0, -0.3]}>
            <boxGeometry args={[1.1, 1.1, 0.5]} />
            <Metal color={color} rough={0.5} />
          </mesh>
          <Giro rpm={rpm} fase={fase}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.32, 0.32, 0.12, 24]} />
              <Metal color="#e5e7eb" />
            </mesh>
            <mesh position={[0.2, 0, 0.07]}>
              <boxGeometry args={[0.24, 0.08, 0.03]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          </Giro>
        </group>
      )
    case 'manivela':
      return (
        <group position={[p.x, p.y, z]}>
          <Giro rpm={rpm} fase={fase}>
            <mesh position={[r / 2, 0, 0]}>
              <boxGeometry args={[r, 0.22, 0.12]} />
              <Metal color={color} />
            </mesh>
            <mesh position={[r, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.5, 12]} />
              <meshStandardMaterial color="#1f2937" />
            </mesh>
          </Giro>
        </group>
      )
    case 'helice':
      return (
        <group position={[p.x, p.y, z]}>
          <Giro rpm={rpm} fase={fase}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.25, 16]} />
              <Metal color="#e5e7eb" />
            </mesh>
            {[0, 1, 2].map((i) => (
              <group key={i} rotation={[0, 0, (i * 2 * Math.PI) / 3]}>
                <mesh position={[r / 2 + 0.1, 0, 0]} rotation={[0.45, 0, 0]}>
                  <boxGeometry args={[r - 0.1, 0.36, 0.04]} />
                  <meshStandardMaterial color={color} roughness={0.5} />
                </mesh>
              </group>
            ))}
          </Giro>
        </group>
      )
    case 'piston':
      return <Piston p={p} rpm={rpm} fase={fase} color={color} />
    case 'leva':
      return <Leva p={p} rpm={rpm} fase={fase} color={color} />
  }
}

/** Biela-manivela: el cigüeñal gira y el pistón sube y baja por su cilindro. */
function Piston({ p, rpm, fase, color }: { p: Pieza; rpm: number; fase: number; color: string }) {
  const reloj = useContext(RelojCtx)
  const r = radioDe(p)
  const L = 3 * r
  const z = p.capa * SEP_CAPA
  const biela = useRef<THREE.Mesh>(null)
  const embolo = useRef<THREE.Group>(null)
  const muñon = useRef<THREE.Group>(null)
  useFrame(() => {
    const a = fase + radPorSeg(rpm) * reloj.current
    const px = Math.cos(a) * r
    const py = Math.sin(a) * r
    const yp = py + Math.sqrt(L * L - px * px)
    if (muñon.current) muñon.current.rotation.z = a
    if (embolo.current) embolo.current.position.y = yp
    if (biela.current) {
      biela.current.position.set(px / 2, (py + yp) / 2, 0.12)
      biela.current.rotation.z = Math.atan2(yp - py, -px) - Math.PI / 2
    }
  })
  return (
    <group position={[p.x, p.y, z]}>
      <group ref={muñon}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[r * 0.55, r * 0.55, 0.16, 24]} />
          <Metal color="#94a3b8" />
        </mesh>
        <mesh position={[r / 2, 0, 0.05]}>
          <boxGeometry args={[r * 1.2, r * 0.5, 0.14]} />
          <Metal color="#94a3b8" />
        </mesh>
        <mesh position={[r, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.22, 12]} />
          <Metal color="#e5e7eb" />
        </mesh>
      </group>
      <mesh ref={biela}>
        <boxGeometry args={[0.16, L, 0.08]} />
        <Metal color={color} />
      </mesh>
      <group ref={embolo} position={[0, L, 0.12]}>
        <mesh position={[0, r * 0.4, 0]}>
          <boxGeometry args={[r * 1.5, r * 0.9, 0.3]} />
          <Metal color={color} rough={0.25} />
        </mesh>
      </group>
      {/* El cilindro: transparente para ver al pistón trabajar. */}
      <mesh position={[0, L + r * 0.45, 0.12]}>
        <boxGeometry args={[r * 1.7, r * 2.9, 0.4]} />
        <meshStandardMaterial color="#93c5fd" transparent opacity={0.18} depthWrite={false} />
      </mesh>
    </group>
  )
}

/** Leva excéntrica: un disco descentrado empuja al seguidor hacia arriba y abajo. */
function Leva({ p, rpm, fase, color }: { p: Pieza; rpm: number; fase: number; color: string }) {
  const reloj = useContext(RelojCtx)
  const R = radioDe(p)
  const e = R * 0.45
  const z = p.capa * SEP_CAPA
  const disco = useRef<THREE.Group>(null)
  const seguidor = useRef<THREE.Group>(null)
  useFrame(() => {
    const a = fase + radPorSeg(rpm) * reloj.current
    if (disco.current) disco.current.rotation.z = a
    // Punto más alto del disco sobre el eje vertical (sin despegarse).
    const cx = Math.cos(a) * e
    const cy = Math.sin(a) * e
    if (seguidor.current) seguidor.current.position.y = cy + Math.sqrt(Math.max(0, R * R - cx * cx))
  })
  return (
    <group position={[p.x, p.y, z]}>
      <group ref={disco}>
        <mesh position={[e, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[R, R, 0.25, 40]} />
          <Metal color={color} />
        </mesh>
      </group>
      <group ref={seguidor} position={[0, R + e, 0]}>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.5, 0.12, 0.3]} />
          <Metal color="#e5e7eb" />
        </mesh>
        <mesh position={[0, R * 1.1, 0]}>
          <boxGeometry args={[0.16, R * 2.1, 0.16]} />
          <Metal color="#e5e7eb" />
        </mesh>
      </group>
      {/* Guía fija del seguidor. */}
      <mesh position={[0, R * 2.4, -0.05]}>
        <boxGeometry args={[0.5, 0.3, 0.4]} />
        <Metal color="#475569" rough={0.7} />
      </mesh>
    </group>
  )
}

/** Recorrido cerrado de una cadena o banda: arco en A, recta, arco en B, recta (antihorario). */
function recorrido(a: Pieza, b: Pieza): THREE.Vector3[] {
  const r1 = radioDe(a) + (a.tipo === 'catarina' ? 0.02 : 0.08)
  const r2 = radioDe(b) + (b.tipo === 'catarina' ? 0.02 : 0.08)
  const d = Math.hypot(b.x - a.x, b.y - a.y)
  const z = a.capa * SEP_CAPA
  if (d <= Math.abs(r1 - r2) + 0.01) return []
  const phi = Math.atan2(b.y - a.y, b.x - a.x)
  const alfa = Math.acos((r1 - r2) / d)
  const pts: THREE.Vector3[] = []
  const arco = (cx: number, cy: number, r: number, desde: number, hasta: number) => {
    const n = Math.max(8, Math.ceil(((hasta - desde) * r) / 0.08))
    for (let i = 0; i <= n; i++) {
      const t = desde + ((hasta - desde) * i) / n
      pts.push(new THREE.Vector3(cx + Math.cos(t) * r, cy + Math.sin(t) * r, z))
    }
  }
  arco(a.x, a.y, r1, phi + alfa, phi + 2 * Math.PI - alfa)
  arco(b.x, b.y, r2, phi - alfa, phi + alfa)
  pts.push(pts[0].clone())
  return pts
}

function EnlaceMesh({ e, diseno, resultado }: { e: Enlace; diseno: Diseno; resultado: Resultado }) {
  const reloj = useContext(RelojCtx)
  const ref = useRef<{ material: { dashOffset: number } } | null>(null)
  const a = diseno.piezas.find((p) => p.id === e.a)
  const b = diseno.piezas.find((p) => p.id === e.b)
  const puntos = useMemo(() => {
    if (!a || !b) return []
    if (e.tipo !== 'suelo') return recorrido(a, b)
    const y = Math.min(a.y - radioDe(a), b.y - radioDe(b))
    const x0 = Math.min(a.x - radioDe(a), b.x - radioDe(b)) - 3
    const x1 = Math.max(a.x + radioDe(a), b.x + radioDe(b)) + 3
    return [new THREE.Vector3(x0, y, 0), new THREE.Vector3(x1, y, 0)]
  }, [a, b, e.tipo])
  const est = a ? resultado.estados[a.id] : undefined
  const v = est && a ? radPorSeg(est.rpm) * (radioDe(a) + (e.tipo === 'suelo' ? 0 : 0.05)) : 0
  useFrame(() => {
    // Las rayas avanzan con la superficie: velocidad del borde de A.
    if (ref.current) ref.current.material.dashOffset = -v * reloj.current
  })
  if (puntos.length < 2) return null
  const estilo =
    e.tipo === 'cadena'
      ? { color: '#cbd5e1', lineWidth: 4, dashSize: 0.14, gapSize: 0.07 }
      : e.tipo === 'banda'
        ? { color: '#f97316', lineWidth: 5, dashSize: 0.5, gapSize: 0.12 }
        : { color: '#a3e635', lineWidth: 3, dashSize: 0.6, gapSize: 0.4 }
  return <Line ref={ref as never} points={puntos} dashed {...estilo} />
}
