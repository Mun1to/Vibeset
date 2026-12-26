import { Link } from 'react-router-dom'
import CabezaLista from './CabezaLista'
import EmptyState from './EmptyState'
import FavButton from './FavButton'
import Orden from './Orden'
import { authorOf, MERCADO } from '../data/skills'
import { rutaDe, slugClave } from '../lib/rutas'

function Tarjeta({ t, lang, item, fav, onToggleFav }) {
  const d = item[lang]
  return (
    <article className="tarjeta tarjeta-texto">
      <div>
        <h3><Link to={rutaDe('skills', slugClave(item.key), lang)}>{d.label}</Link></h3>
        <p>{d.what}</p>
        <p className="de">{t.skillBy} {authorOf(item).name}</p>
      </div>
      <FavButton active={fav} onClick={onToggleFav} label={t.favoritos} />
    </article>
  )
}

export default function SkillsView({ t, lang, groups, onClear, favorites, onToggleFav }) {
  // El segundo comando lleva una skill que de verdad se publica como plugin: copiarlo
  // tiene que funcionar.
  const conPlugin = groups.flatMap((g) => g.items).find((s) => s.plugin)

  return (
    <section className="lista">
      <CabezaLista titulo={t.skillsTitle} sub={t.skillsSub} lang={lang} t={t} />
      <details className="falta-hace instalar">
        <summary>{t.skillInstall}</summary>
        <ol>
          {[`/plugin marketplace add ${MERCADO}`, conPlugin && `/plugin install ${conPlugin.plugin}`].filter(Boolean).map((orden, i) => (
            <li key={orden}>
              <p>{i + 1}. {t.skillPega[i]}</p>
              <Orden t={t} texto={orden} />
            </li>
          ))}
        </ol>
      </details>

      {groups.length === 0 ? (
        <EmptyState t={t} onClear={onClear} />
      ) : (
        <>
          {groups.map((group) => (
            <div key={group.key} className="grupo">
              <h2>
                {group.label[lang]}
              </h2>
              <div className="rejilla">
                {group.items.map((item) => (
                  <Tarjeta
                    key={item.key}
                    t={t} lang={lang} item={item}
                    fav={favorites.has(item.key)}
                    onToggleFav={() => onToggleFav(item.key)}
                  />
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </section>
  )
}
