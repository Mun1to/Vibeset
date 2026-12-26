import { useEffect } from 'react'
import { useElegirOpcion } from '../../lib/opcion'

// PROVISIONAL, ver `lib/opcion.js`. Las teclas 0 a 3 hacen lo mismo que los botones.
const NOMBRES = ['La de hoy', 'Escribe lo que quieres', 'Monta la petición', 'Señala y te digo cómo se llama']

export default function Cambiador({ opcion }) {
  const elegir = useElegirOpcion()

  useEffect(() => {
    const tecla = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !/^[0-3]$/.test(e.key)) return
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return
      elegir(Number(e.key))
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  })

  return (
    <div
      role="group"
      aria-label="Portadas para elegir"
      className="fixed z-[55] bottom-2 right-2 flex bg-white dark:bg-zinc-950 border border-tinta"
    >
      {NOMBRES.map((nombre, n) => (
        <button
          key={nombre}
          type="button"
          aria-pressed={opcion === n}
          title={nombre}
          onClick={() => elegir(n)}
          className={`h-11 w-11 text-base cursor-pointer ${n ? 'border-l border-linea' : ''} ${
            opcion === n ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-semibold' : 'text-tinta'
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  )
}
