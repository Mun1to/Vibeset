import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { rutaDe } from '../../lib/rutas'
import { avisarPuerta } from '../../lib/puerta'

// La acción de la portada, con la promesa al lado. En el móvil el botón no se repite: ya
// está en la barra, siempre a la vista. En ordenador la barra lo enseña solo cuando este
// deja de verse, para que nunca haya dos azules a la vez.
export default function Empezar({ t, lang, gratis, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const mira = new IntersectionObserver(([e]) => avisarPuerta(e.isIntersecting), { rootMargin: '-57px 0px 0px' })
    mira.observe(ref.current)
    return () => { mira.disconnect(); avisarPuerta(false) }
  }, [])

  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 max-lg:h-px max-lg:-mt-px ${className}`}>
      <Link ref={ref} to={rutaDe('guia', 'first-link', lang)} className="boton-1 max-lg:hidden px-6">
        {t.empezar} {t.empezarCon}
      </Link>
      <p className="max-lg:hidden text-base text-tinta-fuerte">{gratis}</p>
    </div>
  )
}
