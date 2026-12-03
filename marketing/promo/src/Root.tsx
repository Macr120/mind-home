import { Composition } from 'remotion'
import { FPS, IDIOMAS, planificar } from './escenas'
import { Promo } from './Promo'
import { Portada, Short } from './shorts/Short'
import { SHORTS, planDe } from './shorts/datos'

/** Una composición por idioma: `Promo-es`, `Promo-en`, … `Promo-ar`. */
export const Root: React.FC = () => (
  <>
    {IDIOMAS.map((id) => (
      <Composition
        key={id}
        id={'Promo-' + id}
        component={Promo}
        durationInFrames={planificar(id).total}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ idioma: id }}
      />
    ))}
    {/* Los shorts de la enciclopedia: `Short-<entrada>-<idioma>` (shorts/preparar.mjs). */}
    {Object.entries(SHORTS).map(([entrada, d]) => (
      <Composition
        key={entrada}
        id={`Short-${entrada}-${d.idioma}`}
        component={Short}
        durationInFrames={planDe(d).total}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ entrada }}
      />
    ))}
    {Object.entries(SHORTS).map(([entrada, d]) => (
      <Composition key={'portada-' + entrada} id={`Portada-${entrada}-${d.idioma}`} component={Portada} durationInFrames={1} fps={FPS} width={1080} height={1920} defaultProps={{ entrada }} />
    ))}
  </>
)
