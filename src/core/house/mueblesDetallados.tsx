import { Component, Suspense, useMemo, type ReactElement, type ReactNode } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { useRealismo } from './materialesPBR'

/**
 * Realismo «muebles detallados»: algunos recursos del catálogo se pintan con un modelo
 * low-poly de Kenney (Furniture Kit, CC0, `public/modelos/muebles/`) en vez de con cajas.
 * El modelo se ajusta a las medidas del mueble de siempre, así colisiones, marcadores y
 * siembra no cambian; el color del usuario tiñe su material principal. Con un tema
 * activo, o si el modelo no carga, se queda el mueble de siempre.
 */
/** Parte del mueble que pinta el segundo color (nombra el control del editor). */
export type ParteSegunda = 'pantalla' | 'colcha' | 'metal' | 'patas' | 'hojas' | 'tiradores'

interface Detallado {
  archivo: string
  /** Medidas del mueble de primitivas [ancho, alto, fondo] a las que se ajusta. */
  tam: [number, number, number]
  /** 'caja' estira cada eje a `tam`; 'alto' escala parejo por la altura (no deforma). */
  ajuste: 'caja' | 'alto'
  /** Giro en Y para que el frente coincida con el del mueble de siempre. */
  rotY: number
  /** Materiales del modelo que toman el color del usuario. */
  tinte: string[]
  /** Materiales que brillan (la pantalla de la lámpara, como el cono del mueble de siempre). */
  brilla?: string[]
  /** Segundo color editable: materiales que toma, qué parte es y su color de fábrica. */
  segundo?: { mats: string[]; parte: ParteSegunda; base: string }
  /** Altura a la que empieza el mueble de siempre (la lámpara de buró va sobre el buró). */
  y0?: number
  /** Varias piezas iguales desplazadas en X (los burós vienen en par). */
  copias?: number[]
}

const DETALLADOS: Record<number, Detallado> = {
  3: { archivo: 'kitchenFridgeLarge', tam: [0.92, 2.05, 0.82], ajuste: 'caja', rotY: 0, tinte: ['metalLight'], segundo: { mats: ['metalMedium'], parte: 'metal', base: '#a3b6b6' } },
  5: { archivo: 'kitchenSink', tam: [0.75, 1.31, 0.55], ajuste: 'caja', rotY: 0, tinte: ['wood'], segundo: { mats: ['metal'], parte: 'metal', base: '#dfeaec' } },
  30: { archivo: 'loungeChair', tam: [1.25, 1.2, 1.05], ajuste: 'caja', rotY: 0, tinte: ['carpet'], segundo: { mats: ['wood'], parte: 'patas', base: '#f3cca8' } },
  31: { archivo: 'lampRoundFloor', tam: [0.64, 1.9, 0.64], ajuste: 'alto', rotY: 0, tinte: ['metal'], brilla: ['lamp'], segundo: { mats: ['lamp'], parte: 'pantalla', base: '#fff5ca' } },
  39: { archivo: 'cabinetBedDrawerTable', tam: [0.7, 0.7, 0.64], ajuste: 'caja', rotY: 0, tinte: ['wood'], copias: [-1.7, 1.7], segundo: { mats: ['metal'], parte: 'tiradores', base: '#dfeaec' } },
  // La lámpara de buró de siempre ignora el color del usuario: se queda con su metal.
  40: { archivo: 'lampRoundTable', tam: [0.44, 0.525, 0.44], ajuste: 'alto', rotY: 0, tinte: [], brilla: ['lamp'], y0: 0.675, segundo: { mats: ['lamp'], parte: 'pantalla', base: '#fff5ca' } },
  41: { archivo: 'cabinetBedDrawer', tam: [1.0, 1.05, 0.64], ajuste: 'caja', rotY: 0, tinte: ['wood'], segundo: { mats: ['metal'], parte: 'tiradores', base: '#dfeaec' } },
  38: { archivo: 'bedDouble', tam: [2.6, 1.45, 2.75], ajuste: 'caja', rotY: 0, tinte: ['wood'], segundo: { mats: ['carpet'], parte: 'colcha', base: '#60a5fa' } },
  48: { archivo: 'desk', tam: [2.4, 0.61, 1.0], ajuste: 'caja', rotY: 0, tinte: ['wood'], segundo: { mats: ['metal'], parte: 'metal', base: '#dfeaec' } },
  49: { archivo: 'chairDesk', tam: [0.7, 1.35, 0.7], ajuste: 'alto', rotY: 0, tinte: ['carpet'], segundo: { mats: ['metalMedium'], parte: 'metal', base: '#a3b6b6' } },
  // El sofá de siempre tiene el respaldo en +Z (mira a −Z); los de Kenney miran a +Z.
  66: { archivo: 'loungeSofa', tam: [3.05, 1.15, 1.0], ajuste: 'caja', rotY: Math.PI, tinte: ['carpet'], segundo: { mats: ['wood'], parte: 'patas', base: '#f3cca8' } },
  68: { archivo: 'cabinetTelevisionDoors', tam: [2.6, 0.65, 0.56], ajuste: 'caja', rotY: 0, tinte: ['wood'], segundo: { mats: ['metal'], parte: 'tiradores', base: '#dfeaec' } },
  67: { archivo: 'tableCoffee', tam: [1.4, 0.32, 0.8], ajuste: 'caja', rotY: 0, tinte: ['wood'] },
  104: { archivo: 'pottedPlant', tam: [0.4, 0.66, 0.4], ajuste: 'alto', rotY: 0, tinte: ['wood'], segundo: { mats: ['plant'], parte: 'hojas', base: '#76eac8' } },
}

const url = (d: Detallado) => `/modelos/muebles/${d.archivo}.glb`

/** Segundo color que admite el recurso (null = solo tiene uno). */
export function segundoColorDe(tipo: string): { parte: ParteSegunda; base: string } | null {
  const d = tipo.startsWith('recurso:') ? DETALLADOS[Number(tipo.slice('recurso:'.length))] : undefined
  return d?.segundo ? { parte: d.segundo.parte, base: d.segundo.base } : null
}

function Modelo({ d, color, color2 }: { d: Detallado; color: string; color2?: string }) {
  const { scene } = useGLTF(url(d))
  const ajuste = useMemo(() => {
    const caja = new THREE.Box3().setFromObject(scene)
    const tam = caja.getSize(new THREE.Vector3())
    const centro = caja.getCenter(new THREE.Vector3())
    const escala: [number, number, number] =
      d.ajuste === 'alto'
        ? [d.tam[1] / tam.y, d.tam[1] / tam.y, d.tam[1] / tam.y]
        : [d.tam[0] / tam.x, d.tam[1] / tam.y, d.tam[2] / tam.z]
    return { escala, base: [-centro.x, -caja.min.y, -centro.z] as [number, number, number] }
  }, [scene, d])
  // Clon con materiales propios: el tinte de un mueble no pinta a los demás.
  const clon = useMemo(() => {
    const c = scene.clone(true)
    c.traverse((o) => {
      const m = o as THREE.Mesh
      if (!m.isMesh) return
      m.castShadow = true
      m.receiveShadow = true
      const mat = (m.material as THREE.MeshStandardMaterial).clone()
      if (d.tinte.includes(mat.name)) mat.color.set(color)
      if (d.segundo?.mats.includes(mat.name)) mat.color.set(color2 ?? d.segundo.base)
      if (d.brilla?.includes(mat.name)) {
        mat.emissive.copy(mat.color)
        mat.emissiveIntensity = 0.5
      }
      m.material = mat
    })
    return c
  }, [scene, d, color, color2])
  const pieza = (c: THREE.Object3D, x = 0, key?: number) => (
    <group key={key} position={[x, d.y0 ?? 0, 0]} rotation-y={d.rotY}>
      <group scale={ajuste.escala}>
        <primitive object={c} position={ajuste.base} />
      </group>
    </group>
  )
  // Un mismo objeto de Three no puede colgar de dos padres: cada copia extra lleva su clon.
  if (!d.copias) return pieza(clon)
  return <>{d.copias.map((x, i) => pieza(i === 0 ? clon : clon.clone(true), x, i))}</>
}

/** Si el .glb no existe o falla, se pinta el mueble de primitivas. */
class SinFallo extends Component<{ children: ReactNode; fallback: ReactNode }, { fallo: boolean }> {
  state = { fallo: false }
  static getDerivedStateFromError() {
    return { fallo: true }
  }
  componentDidCatch(error: Error) {
    console.warn('[MPH] Mueble detallado no disponible, uso el de siempre:', error.message)
  }
  render() {
    return this.state.fallo ? this.props.fallback : this.props.children
  }
}

export function MuebleDetallado({
  id,
  color,
  color2,
  conTema,
  fallback,
}: {
  id: number
  color: string
  color2?: string
  conTema: boolean
  fallback: ReactElement
}) {
  const on = useRealismo('mueblesDetallados')
  const d = DETALLADOS[id]
  if (!on || !d || conTema) return fallback
  return (
    <SinFallo fallback={fallback}>
      <Suspense fallback={fallback}>
        <Modelo d={d} color={color} color2={color2} />
      </Suspense>
    </SinFallo>
  )
}
