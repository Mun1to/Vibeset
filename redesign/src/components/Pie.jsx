import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Languages } from 'lucide-react'
import { gruposDelPie } from '../lib/pie'
import { rutaDe } from '../lib/rutas'
import Logo from './Logo'
import './pie.css'

const OndasPuntos = lazy(() => import('./propios/OndasPuntos'))

// El pie va en la plantilla y no en la portada: quien llega por un buscador a una ficha
// suelta también tiene que ver por dónde se empieza, que el código está a la vista y que se
// puede aportar. Va por grupos con su nombre, y todos los enlaces dicen adónde llevan.
const ENLACE = 'inline-flex items-center min-h-7 pointer-coarse:min-h-11 text-sm text-tinta-fuerte hover:text-white hover:underline underline-offset-4'

export default function Pie({ t, lang, onToggleLang }) {
  // Los puntos se descargan al llegar abajo, y en un móvil nunca: ahí va el logo.
  const puntos = useRef(null)
  const [cerca, setCerca] = useState(false)
  useEffect(() => {
    const ojo = new IntersectionObserver((v) => { if (v.at(-1).isIntersecting) { setCerca(true); ojo.disconnect() } }, { rootMargin: '200px' })
    ojo.observe(puntos.current)
    return () => ojo.disconnect()
  }, [])

  return (
    <footer className="pie">
      <div className="pie-dentro">
        <div className="pie-arriba">
          <div>
            <p className="pie-lema">{t.pieGratis}</p>
            <div className="pie-botones">
              <Link to={rutaDe('guia', 'first-link', lang)} className="boton-1">{t.empezar}</Link>
              {/* El idioma vive aquí y no en la barra: casi nadie lo toca, pero quien lee en un
                  idioma distinto al de su navegador se quedaría atrapado sin él. Va escrito en
                  el otro idioma, que es el que entiende quien lo busca. */}
              <button onClick={onToggleLang} lang={lang === 'es' ? 'en' : 'es'} className="boton-2">
                <Languages size={16} />
                {t.pieIdioma}
              </button>
            </div>
          </div>
          <div className="pie-grupos">
            {gruposDelPie(t, lang).map(({ nombre, enlaces }) => (
              <nav key={nombre} aria-label={nombre}>
                <h2>{nombre}</h2>
                <ul className="mt-2.5">
                  {enlaces.map(([texto, url, fuera]) => (
                    <li key={url}>
                      {fuera
                        ? <a href={url} target="_blank" rel="noreferrer" className={ENLACE}>{texto}</a>
                        : <Link to={url} className={ENLACE}>{texto}</Link>}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div ref={puntos} className="pie-puntos" aria-hidden="true" data-demo>
          {cerca && <Suspense fallback={null}><OndasPuntos texto="VIBESET" color="#7db2ff" paso={11} /></Suspense>}
        </div>
        <div className="pie-logo" aria-hidden="true"><Logo size={120} wide /></div>
      </div>
    </footer>
  )
}
