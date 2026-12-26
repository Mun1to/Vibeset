import { Link } from 'react-router-dom'
import CabezaLista from './CabezaLista'
import EmptyState from './EmptyState'
import FavButton from './FavButton'
import VerMas from './VerMas'
import { usePaginado, recortarGrupos } from '../lib/paginar'
import { nombreDe } from '../lib/nombreDe'
import { rutaDe, slugConcepto } from '../lib/rutas'

const FOTOS = import.meta.glob('../assets/piezas/{es,en}/concepts-*.webp', { eager: true, query: '?url&no-inline', import: 'default' })

// La lista enseña cada efecto y qué es. La petición, el código y lo que hay que comprobar
// están en su ficha: aquí eran seis cosas por tarjeta y no se veía ninguna.
export default function ConceptsView({ t, lang, groups, onClear, favorites, onToggleFav }) {
  const total = groups.reduce((n, g) => n + g.items.length, 0)
  const { corte, quedan, verMas } = usePaginado(total, 18)

  return (
    <section className="lista">
      <CabezaLista titulo={t.conceptsTitle} sub={t.conceptsSub} seccion="concepts" lang={lang} t={t} />
      {groups.length === 0 ? <EmptyState t={t} onClear={onClear} /> : (
        <>
          {recortarGrupos(groups, corte).map((g) => (
            <div key={g.key} className="grupo">
              {g.label && <h2>{g.label[lang]}</h2>}
              <div className="rejilla">
                {g.items.map((c) => {
                  const slug = slugConcepto(c)
                  const foto = FOTOS[`../assets/piezas/${lang}/concepts-${slug}.webp`]
                  return (
                    <article key={c.name} className="tarjeta">
                      {foto && <img src={foto} alt="" loading="lazy" width="720" height="450" />}
                      <div>
                        <h3><Link to={rutaDe('concepts', slug, lang)}>{nombreDe(c, lang)}</Link></h3>
                        <p>{c[lang].what}</p>
                      </div>
                      <FavButton active={favorites.has(c.name)} onClick={() => onToggleFav(c.name)} label={t.favoritos} />
                    </article>
                  )
                })}
              </div>
            </div>
          ))}
          <VerMas quedan={quedan} onMas={verMas} etiqueta={t.verMas} />
        </>
      )}
    </section>
  )
}
