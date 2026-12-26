import { Check, Link2 } from 'lucide-react'
import { useCopiar } from '../lib/copiar'

// Cada ficha tiene su dirección propia, así que tiene que poder copiarse sin ir
// a la barra del navegador: es lo que se pega en un chat para enseñar algo.
export default function CopiarEnlace({ t }) {
  const [estado, copiar] = useCopiar(1600)
  const copiado = estado === 'hecho'

  return (
    <button
      onClick={() => copiar(window.location.href)}
      title={t.enlaceCopiar}
      aria-label={copiado ? t.enlaceCopiado : t.enlaceCopiar}
      className="pulsable inline-flex items-center justify-center gap-1.5 h-9 pointer-coarse:h-11 pointer-coarse:min-w-11 px-3 rounded-[10px] border border-linea text-sm font-medium text-tinta-suave hover:text-tinta hover:border-linea-viva cursor-pointer"
    >
      {copiado ? <Check size={13} className="text-esmeralda brinca" /> : <Link2 size={13} />}
      <span className="hidden sm:inline">{copiado ? t.enlaceCopiado : t.enlaceCopiar}</span>
    </button>
  )
}
