import { Link } from 'react-router-dom'

// Una fila de enlaces a otras fichas, al pie de la página. `enlaces` son parejas [ruta, nombre].
export default function Vecinos({ titulo, enlaces }) {
  if (!enlaces.length) return null
  return (
    <p className="flex flex-wrap items-baseline gap-x-5 text-sm">
      <span className="text-tinta-suave">{titulo}</span>
      {enlaces.map(([a, nombre]) => (
        <Link key={a} to={a} className="inline-flex items-center min-h-11 min-w-6 font-semibold text-tinta hover:text-acento transition-colors">
          {nombre}
        </Link>
      ))}
    </p>
  )
}
