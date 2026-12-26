import EmptyState from './EmptyState'
import FavButton from './FavButton'
import { PRIMERAS } from '../data/resources'
import { REVISADOS, cuesta } from '../lib/dinero'
import { fechaLarga } from '../lib/fecha'
import { slugNombre } from '../lib/rutas'
import { useVentana } from '../lib/ventana'
import './recursos.css'

// Las fotos las hace `pnpm fotos` y las sirve nuestro dominio: pedirlas a ochenta sitios
// ajenos les contaría a todos quién está mirando esta página. Si una web no se deja
// fotografiar, su ficha enseña las dos primeras letras del nombre.
const FOTOS = import.meta.glob('../assets/recursos/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })

function Web({ r, lang, t, fav, onFav, forma, para, prisa }) {
  const foto = FOTOS[`../assets/recursos/${slugNombre(r.name)}.webp`]
  return (
    <article className={`rc rc-${forma}`}>
      <div className="rc-foto">
        {foto
          ? <img src={foto} alt="" width="640" height="400" loading={prisa ? 'eager' : 'lazy'} decoding="async" />
          : <span aria-hidden="true">{r.name.slice(0, 2)}</span>}
      </div>
      <div className="min-w-0">
        <h3><a href={r.url} target="_blank" rel="noopener">{r.name}</a></h3>
        <p className="rc-que">{para ?? r[lang]}</p>
        <p className="rc-dinero">{cuesta(r, lang)}</p>
      </div>
      <FavButton active={fav} onClick={onFav} label={t.favoritos} />
    </article>
  )
}

export default function ResourcesView({ t, lang, groups, onClear, favorites, onToggleFav, entera }) {
  const total = groups.reduce((n, g) => n + g.items.length, 0)
  const ancha = useVentana().desde(640)
  const webs = groups.flatMap((g) => g.items)
  const comun = (r) => ({ r, t, lang, fav: favorites.has(r.name), onFav: () => onToggleFav(r.name) })
  // Con un grupo elegido sobra sitio, así que sus fotos se ven en grande.
  const uno = groups.length === 1 && ancha

  return (
    <section className="px-6 sm:px-10 py-12 max-w-[1800px] mx-auto">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-2">
        <h1 className="text-3xl font-extrabold tracking-tight">{t.resTitle}</h1>
        <span className="font-mono text-xs text-tinta-suave shrink-0 ml-auto">{t.deTotal(total)}</span>
      </div>
      <p className="text-tinta-fuerte mb-8 max-w-[62ch] text-pretty">{t.resSub} {t.resMirado(fechaLarga(REVISADOS, lang))}</p>

      {groups.length === 0 && <EmptyState t={t} onClear={onClear} />}

      {entera && (
        <div className="mb-12">
          <h2 className="mb-5 text-xl font-bold tracking-tight">{t.resPrimeras}</h2>
          <div className="rc-cinco">
            {PRIMERAS.map((p, i) => (
              <Web
                key={p.web}
                {...comun(webs.find((r) => r.name === p.web))}
                para={p[lang]}
                forma={i > 0 && !ancha ? 'fila' : 'alta'}
                prisa={i === 0}
              />
            ))}
          </div>
        </div>
      )}

      {groups.map((g) => {
        const lista = (
          <div className={`rc-lista ${uno ? 'rc-lista-alta' : ''}`}>
            {g.items.map((r) => <Web key={r.name} {...comun(r)} forma={uno ? 'alta' : 'fila'} />)}
          </div>
        )
        // En un móvil son quince grupos: se ven sus nombres y se abre el que haga falta.
        return !ancha && entera ? (
          <details key={g.key} className="rc-grupo plegado">
            <summary>{g.label[lang]}</summary>
            {lista}
          </details>
        ) : (
          <div key={g.key} className="rc-grupo">
            <h2>{g.label[lang]}</h2>
            {lista}
          </div>
        )
      })}
    </section>
  )
}
