import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { rutaDe } from '../../lib/rutas'
import { avisarPuerta } from '../../lib/puerta'

// Lo que dicen las tres portadas nada más entrar: una frase, para quién es y un botón. En el
// teléfono el botón ya está en la barra. En ordenador la barra lo enseña cuando este deja de
// verse, para que nunca haya dos azules a la vez.
export default function Cartel({ p, t, lang, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const mira = new IntersectionObserver(([e]) => avisarPuerta(e.isIntersecting), { rootMargin: '-57px 0px 0px' })
    mira.observe(ref.current)
    return () => { mira.disconnect(); avisarPuerta(false) }
  }, [])

  return (
    <header className={`cartel ${className}`}>
      <h1>{p.titular}</h1>
      <p className="cartel-para">{p.para} <span className="lg:hidden">{p.gratis}.</span></p>
      <div className="cartel-puerta">
        <Link ref={ref} to={rutaDe('guia', 'first-link', lang)} className="boton-1">{t.empezar}</Link>
        <p>{p.gratis}</p>
      </div>
    </header>
  )
}
