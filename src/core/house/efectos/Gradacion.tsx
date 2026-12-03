import { useEffect, useMemo } from 'react'
import { BlendFunction, Effect } from 'postprocessing'
import { Uniform, Vector3 } from 'three'
import { useCiclo } from '../../state/cicloStore'
import { estadoCielo } from '../cielo'

/**
 * Gradación de color «de cine»: tinte partido (sombras frías, luces cálidas), contraste
 * alrededor del gris medio y saturación con vibrancia (sube más lo apagado que lo ya
 * saturado). Trabaja en un espacio aproximadamente perceptual (gamma 2.2) para que los
 * ajustes se comporten como en un editor de fotos.
 */
const FRAG = /* glsl */ `
  uniform float contraste;
  uniform float saturacion;
  uniform float vibrancia;
  uniform vec3 tinteSombras;
  uniform vec3 tinteLuces;

  const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec3 p = pow(max(inputColor.rgb, 0.0), vec3(1.0 / 2.2));
    float l = dot(p, LUMA);
    p += tinteSombras * (1.0 - smoothstep(0.0, 0.55, l)) + tinteLuces * smoothstep(0.45, 1.0, l);
    p = (p - 0.5) * contraste + 0.5;
    l = dot(p, LUMA);
    float sat = max(max(p.r, p.g), p.b) - min(min(p.r, p.g), p.b);
    p = mix(vec3(l), p, saturacion * (1.0 + vibrancia * (1.0 - sat)));
    outputColor = vec4(pow(max(p, 0.0), vec3(2.2)), inputColor.a);
  }
`

/** Ajustes de una «hora tipo»; los intermedios se mezclan según la altura del sol. */
interface Nota {
  contraste: number
  saturacion: number
  vibrancia: number
  sombras: [number, number, number]
  luces: [number, number, number]
}

const DIA: Nota = { contraste: 1.08, saturacion: 1.05, vibrancia: 0.3, sombras: [-0.012, 0, 0.018], luces: [0.016, 0.008, -0.012] }
const DORADA: Nota = { contraste: 1.1, saturacion: 1.16, vibrancia: 0.4, sombras: [-0.012, -0.01, 0.04], luces: [0.085, 0.035, -0.06] }
const NOCHE: Nota = { contraste: 1.06, saturacion: 0.9, vibrancia: 0.2, sombras: [-0.012, 0.002, 0.034], luces: [0.004, 0.008, 0.016] }

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixNota = (a: Nota, b: Nota, t: number): Nota => ({
  contraste: mix(a.contraste, b.contraste, t),
  saturacion: mix(a.saturacion, b.saturacion, t),
  vibrancia: mix(a.vibrancia, b.vibrancia, t),
  sombras: a.sombras.map((v, i) => mix(v, b.sombras[i], t)) as Nota['sombras'],
  luces: a.luces.map((v, i) => mix(v, b.luces[i], t)) as Nota['luces'],
})

/** Nota de la hora: dorada cerca del horizonte (amanecer y atardecer), fría de noche. */
function notaDeHora(minutos: number): Nota {
  const cielo = estadoCielo(minutos)
  const dorada = Math.max(0, 1 - Math.abs(cielo.elev) / 0.3)
  return mixNota(mixNota(DIA, DORADA, dorada), NOCHE, cielo.nocheFactor)
}

export class GradacionEffect extends Effect {
  constructor() {
    super('GradacionEffect', FRAG, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, Uniform>([
        ['contraste', new Uniform(1)],
        ['saturacion', new Uniform(1)],
        ['vibrancia', new Uniform(0)],
        ['tinteSombras', new Uniform(new Vector3())],
        ['tinteLuces', new Uniform(new Vector3())],
      ]),
    })
  }

  aplicar(n: Nota) {
    const u = this.uniforms
    u.get('contraste')!.value = n.contraste
    u.get('saturacion')!.value = n.saturacion
    u.get('vibrancia')!.value = n.vibrancia
    ;(u.get('tinteSombras')!.value as Vector3).set(...n.sombras)
    ;(u.get('tinteLuces')!.value as Vector3).set(...n.luces)
  }
}

/** Sigue la hora del ciclo sin re-renderizar el composer (escribe los uniforms a mano). */
export function Gradacion() {
  const effect = useMemo(() => new GradacionEffect(), [])
  useEffect(() => {
    effect.aplicar(notaDeHora(useCiclo.getState().minutos))
    const quitar = useCiclo.subscribe((s, prev) => {
      if (s.minutos !== prev.minutos) effect.aplicar(notaDeHora(s.minutos))
    })
    return () => {
      quitar()
      effect.dispose()
    }
  }, [effect])
  return <primitive object={effect} />
}
