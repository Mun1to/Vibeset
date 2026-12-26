import { Star } from 'lucide-react'

// `grande` es la de la cabecera de una ficha, donde está sola y hay sitio para el dedo.
// En las listas y en el muro de consejos se queda como estaba.
export default function FavButton({ active, onClick, label, grande = false }) {
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick() }}
      aria-label={label}
      title={label}
      className={`pulsable shrink-0 ${grande ? 'w-9 h-9 pointer-coarse:w-11 pointer-coarse:h-11' : 'w-7 h-7'} grid place-items-center cursor-pointer ${
        active ? 'text-ambar' : 'text-tinta-suave hover:text-ambar'
      }`}
    >
      {/* La estrella brinca al marcarse, no al desmarcarse: la key solo cambia
          cuando pasa a activa. */}
      <Star
        key={active ? 'on' : 'off'}
        size={grande ? 17 : 14}
        fill={active ? 'currentColor' : 'none'}
        className={active ? 'brinca' : ''}
      />
    </button>
  )
}
