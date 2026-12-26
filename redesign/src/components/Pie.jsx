import { Link } from 'react-router-dom'
import { Languages } from 'lucide-react'
import { gruposDelPie } from '../lib/pie'

// El pie va en la plantilla y no en la portada: quien llega por un buscador a una ficha
// suelta también tiene que ver por dónde se empieza, que el código está a la vista y que se
// puede aportar. Va por grupos con su nombre, y todos los enlaces dicen adónde llevan.
const ENLACE = 'inline-flex items-center min-h-7 pointer-coarse:min-h-11 text-sm text-tinta-fuerte hover:text-tinta hover:underline underline-offset-4'

export default function Pie({ t, lang, onToggleLang }) {
  return (
    <footer className="border-t border-linea">
      <div className="mx-auto w-[calc(100%-2rem)] lg:w-[calc(100%-4rem)] max-w-[1680px] lg:px-[clamp(1.5rem,2.6vw,3rem)] py-9 lg:py-11 grid grid-cols-1 gap-x-6 gap-y-9 lg:grid-cols-4">
        <div>
          <p className="text-lg lg:text-xl font-semibold leading-snug text-tinta text-balance max-w-[24ch]">{t.pieGratis}</p>
          {/* El idioma vive aquí y no en la barra: casi nadie lo toca, pero quien lee en un
              idioma distinto al de su navegador se quedaría atrapado sin él. Va escrito en
              el otro idioma, que es el que entiende quien lo busca. */}
          <button onClick={onToggleLang} lang={lang === 'es' ? 'en' : 'es'} className="boton-2 mt-5">
            <Languages size={16} />
            {t.pieIdioma}
          </button>
        </div>
        {/* La primera columna mide lo que su enlace más largo: a medias, en un teléfono se partían. */}
        <div className="grid grid-cols-1 min-[17rem]:grid-cols-[auto_1fr] sm:grid-cols-3 gap-x-3 min-[24rem]:gap-x-6 gap-y-8 lg:contents">
          {gruposDelPie(t, lang).map(({ nombre, enlaces }) => (
            <nav key={nombre} aria-label={nombre}>
              <h2 className="text-sm font-semibold text-tinta">{nombre}</h2>
              <ul className="mt-2">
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
    </footer>
  )
}
