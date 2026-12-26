import { useNavigate, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { COLECCIONES } from '../data/colecciones'

// La cabeza de una lista: el nombre, una frase y, si las hay, las colecciones.
export default function CabezaLista({ titulo, sub, seccion, lang, t }) {
  const irA = useNavigate()
  const { pathname, search } = useLocation()
  const para = new URLSearchParams(search).get('para')
  return (
    <header className="cabeza-lista">
      <h1>{titulo}</h1>
      <p>{sub}</p>
      {seccion && (
        <div className="colecciones" role="group" aria-label={t.colecciones} data-nav>
          {COLECCIONES.map((c) => (
            <button key={c.key} type="button" aria-pressed={para === c.key}
              onClick={() => irA(para === c.key ? pathname : `${pathname}?para=${c.key}`, { replace: true })}>
              {c[lang]}
              {para === c.key && <X size={17} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
