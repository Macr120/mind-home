import { useRef, useState } from 'react'
import { guardarObraPropia } from '../../../core/data/repository'
import { useT } from '../../../core/i18n/useT'
import { Icono } from '../../../core/ui/iconos/Icono'
import { comprimirFoto, Foto, miniaturaFoto } from '../../_shared/fotos'
import { BotonPrimario, Campo, INPUT, Modal } from '../../_shared/ui'
import { COLOR } from '../costosIA'
import type { PiezaPropia } from './miColeccion'

/** Alta o edición de una obra propia: foto obligatoria, título y lo demás opcional. */
export function FormObraPropia({ inicial, onCerrar }: { inicial?: PiezaPropia; onCerrar: () => void }) {
  const t = useT()
  const archivo = useRef<HTMLInputElement>(null)
  const [foto, setFoto] = useState<Blob | undefined>(inicial?.foto)
  const [miniatura, setMiniatura] = useState<Blob | undefined>(inicial?.miniatura)
  const [titulo, setTitulo] = useState(inicial?.titulo ?? '')
  const [autor, setAutor] = useState(inicial?.autor ?? '')
  const [anio, setAnio] = useState(inicial?.anio ?? '')
  const [tipo, setTipo] = useState<'pintura' | 'escultura'>(inicial?.tipo === 'escultura' ? 'escultura' : 'pintura')
  const [nota, setNota] = useState(inicial?.nota ?? '')
  const [guardando, setGuardando] = useState(false)

  const elegirFoto = async (files: FileList | null) => {
    const elegido = files?.[0]
    if (!elegido) return
    const f = await comprimirFoto(elegido)
    setFoto(f)
    setMiniatura(await miniaturaFoto(f))
  }

  const guardar = async () => {
    if (!foto || !miniatura || !titulo.trim()) return
    setGuardando(true)
    const pieza: PiezaPropia = {
      clave: inicial?.clave ?? `u:${crypto.randomUUID()}`,
      propia: true,
      tipo,
      titulo: titulo.trim(),
      autor: autor.trim(),
      anio: anio.trim() || undefined,
      nota: nota.trim() || undefined,
      foto,
      miniatura,
    }
    await guardarObraPropia(pieza.clave, pieza)
    onCerrar()
  }

  return (
    <Modal
      titulo={inicial ? t('museo.propia.editar', 'Editar obra') : t('museo.propia.anadir', 'Añadir una obra')}
      onCerrar={onCerrar}
      ancho="max-w-lg"
    >
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault()
          void guardar()
        }}
      >
        <button
          type="button"
          onClick={() => archivo.current?.click()}
          className="grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-xl border border-dashed border-white/20 bg-black/30 transition hover:bg-black/40"
        >
          {foto ? (
            <Foto blob={foto} className="h-full w-full object-contain" />
          ) : (
            <span className="space-y-1 text-center text-sm text-white/60">
              <span className="block text-3xl">
                <Icono nombre="foto" />
              </span>
              {t('museo.propia.foto', 'Elegir una foto de la obra')}
            </span>
          )}
        </button>
        <input ref={archivo} type="file" accept="image/*" hidden onChange={(e) => void elegirFoto(e.target.files)} />
        <Campo etiqueta={t('museo.propia.nombre', 'Título')}>
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required className={INPUT} />
        </Campo>
        <div className="grid grid-cols-2 gap-2">
          <Campo etiqueta={t('museo.propia.autor', 'Autor')}>
            <input value={autor} onChange={(e) => setAutor(e.target.value)} className={INPUT} />
          </Campo>
          <Campo etiqueta={t('museo.propia.anio', 'Año')}>
            <input value={anio} onChange={(e) => setAnio(e.target.value)} className={INPUT} />
          </Campo>
        </div>
        <Campo etiqueta={t('museo.propia.tipo', 'Tipo')}>
          <select value={tipo} onChange={(e) => setTipo(e.target.value as 'pintura' | 'escultura')} className={INPUT}>
            <option value="pintura">{t('museo.propia.pintura', 'Pintura, dibujo o fotografía')}</option>
            <option value="escultura">{t('museo.propia.escultura', 'Escultura u objeto')}</option>
          </select>
        </Campo>
        <Campo etiqueta={t('museo.propia.nota', 'Notas')}>
          <textarea value={nota} onChange={(e) => setNota(e.target.value)} rows={3} className={INPUT} />
        </Campo>
        <BotonPrimario type="submit" app={COLOR} disabled={guardando || !foto || !titulo.trim()}>
          {t('museo.propia.guardar', 'Guardar en mi museo')}
        </BotonPrimario>
      </form>
    </Modal>
  )
}
