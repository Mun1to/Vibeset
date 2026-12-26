import { Link, useLocation } from 'react-router-dom'
import { Banda, Canal } from './Plano'
import { PROMESAS } from '../data/quien'
import { TEXTOS } from '../data/i18nDentro'
import { metaDePagina, useMeta } from '../lib/meta'
import { rutaDe } from '../lib/rutas'

// Todos los botones de la página miden lo mismo: lo que ocupa el más largo, el de arriba.
const BOTON = 'w-full sm:w-auto lg:w-[18.25rem]'

// Quién hace esto y cómo se comprueba. Cada fila dice una cosa y, a su derecha, lleva al
// sitio donde se puede mirar si es verdad.
export default function QuienView({ lang }) {
  const t = TEXTOS[lang]
  const { pathname } = useLocation()
  useMeta({ ...metaDePagina({ vista: 'about', ficha: null, lang, t }), ruta: pathname })

  return (
    <main id="principal" className="flex-1 min-w-0 overflow-clip">
      <Banda>
        <Canal>
          <header className="flex flex-wrap items-end justify-between gap-x-9 gap-y-6 px-5 sm:px-9 pt-10 pb-9 lg:pt-14">
            <h1 className="text-3xl sm:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] text-balance">{t.quienTitulo}</h1>
            <Link to={rutaDe('guia', 'first-link', lang)} className={`boton-1 ${BOTON}`}>{t.quienEmpezar}</Link>
          </header>

          {PROMESAS.map((p) => {
            const d = p[lang]
            const clase = `boton-2 ${BOTON}`
            return (
              <section
                key={p.key}
                className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] lg:items-center gap-x-9 gap-y-2 px-5 sm:px-9 py-7 border-t border-linea"
              >
                <h2 className="text-lg font-bold tracking-tight leading-snug text-balance">{d.titulo}</h2>
                <p className="text-base text-tinta max-w-[56ch] text-pretty">{d.texto}</p>
                <div className="max-lg:mt-2">
                  {p.encargo
                    ? <Link to={`${rutaDe('guia', p.encargo, lang)}?paso=${p.paso}`} className={clase}>{d.boton}</Link>
                    : <a href={p.url} target="_blank" rel="noreferrer" className={clase}>{d.boton}</a>}
                </div>
              </section>
            )
          })}
        </Canal>
      </Banda>
    </main>
  )
}
