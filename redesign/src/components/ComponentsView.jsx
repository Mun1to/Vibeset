import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EmptyState from './EmptyState'
import FavButton from './FavButton'
import ComponentDemo from './ComponentDemo'
import VerMas from './VerMas'
import CabezaLista from './CabezaLista'
import { rutaDe, slugClave } from '../lib/rutas'
import { nombreDe, formatoKb } from '../data/components'
import { FICHAS_COMPONENTE } from '../data/componentesFicha'

// Cada demo se monta al acercarse a la pantalla y se suelta al alejarse:
// así se ven todas vivas sin tener seis contextos WebGL abiertos a la vez.
function useNearViewport(ref) {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Un lote puede traer varias entradas del mismo elemento (observado lejos y luego
    // recolocado, como pasa al entrar con `?cat=` y filtrarse la lista justo después):
    // la que vale es la ÚLTIMA. Con la primera, la tarjeta se quedaba «fuera» para siempre.
    const io = new IntersectionObserver(
      (entries) => setNear(entries[entries.length - 1].isIntersecting),
      { rootMargin: '300px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref])

  return near
}

// El nombre es el enlace de verdad de la tarjeta: la demo de arriba tiene que recibir el
// ratón, así que no puede ser ella el enlace.
function Pie({ ruta, nombre, linea, fav, onToggleFav, t }) {
  return (
    <>
      <div>
        <h3><Link to={ruta}>{nombre}</Link></h3>
        <p>{linea}</p>
      </div>
      <FavButton active={fav} onClick={onToggleFav} label={t.favoritos} />
    </>
  )
}

function Card({ t, lang, item, values, fav, onToggleFav }) {
  const ref = useRef(null)
  const live = useNearViewport(ref)
  const press = useRef(null)
  const irA = useNavigate()
  const ruta = rutaDe('components', slugClave(item.key), lang)
  const onOpen = () => irA(ruta)

  // La tarjeta entera abre la ficha, pero sin capa invisible por encima: la demo
  // necesita recibir el ratón. Y si el usuario arrastra (orbitar el 3D, rozar la
  // tela), eso no cuenta como clic.
  const onPointerDown = (e) => { press.current = { x: e.clientX, y: e.clientY } }
  const onClick = (e) => {
    const p = press.current
    if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 6) return
    onOpen()
  }

  return (
    <article className="tarjeta tarjeta-viva">
        <div
          ref={ref}
          onPointerDown={onPointerDown}
          onClick={onClick}
          role="button"
          tabIndex={0}
          aria-label={nombreDe(item, lang)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() } }}
          data-demo
          className="escena"
        >
          {live && <ComponentDemo item={item} values={values} lang={lang} compact t={t} />}
        </div>
      <Pie ruta={ruta} nombre={nombreDe(item, lang)} linea={FICHAS_COMPONENTE[item.key]?.que[lang] ?? item.tag[lang]} fav={fav} onToggleFav={onToggleFav} t={t} />
    </article>
  )
}

// La ficha de una pieza AJENA que no se puede copiar aquí (clase `referencia`):
// no hay demo, así que el recuadro oscuro enseña lo que la pieza hace, escrito, y
// con qué dibuja y cuánto pesa. Es el mismo recuadro y el mismo borde que el de las
// demos, para que en la rejilla se lean como hermanas y no como una cosa a medias.
function CardRef({ t, lang, item, fav, onToggleFav }) {
  const press = useRef(null)
  const irA = useNavigate()
  const ruta = rutaDe('components', slugClave(item.key), lang)
  const onOpen = () => irA(ruta)

  const onPointerDown = (e) => { press.current = { x: e.clientX, y: e.clientY } }
  const onClick = (e) => {
    const p = press.current
    if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 6) return
    onOpen()
  }

  return (
    <article className="tarjeta tarjeta-viva">
        <div
          onPointerDown={onPointerDown}
          onClick={onClick}
          role="button"
          tabIndex={0}
          aria-label={nombreDe(item, lang)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() } }}
          className="escena p-5 flex flex-col justify-between"
        >
          <div className="font-mono text-[12px] text-zinc-400">{item.labels.join(' · ')}</div>
          <p className="text-2xl font-bold leading-snug text-zinc-100 max-w-[28ch]">{item.tag[lang]}</p>
          <p className="font-mono text-[12px] text-zinc-400">
            {formatoKb(item.kb, lang)} · {item.deps.length ? item.deps.join(', ') : t.compSinDeps}
          </p>
        </div>
      <Pie ruta={ruta} nombre={nombreDe(item, lang)} linea={t.compRefDe} fav={fav} onToggleFav={onToggleFav} t={t} />
    </article>
  )
}

export default function ComponentsView({ t, lang, items, quedan = 0, onVerMas, onClear, favorites, onToggleFav, values }) {
  return (
    <section className="lista">
      <CabezaLista titulo={t.compTitle} sub={t.compSub} seccion="components" lang={lang} t={t} />

      {items.length === 0 ? (
        <EmptyState t={t} onClear={onClear} />
      ) : (
        <>
          <div className="rejilla">
            {items.map((c) => (c.clase === 'referencia' ? (
              <CardRef
                key={c.key}
                t={t} lang={lang} item={c}
                fav={favorites.has(c.key)}
                onToggleFav={() => onToggleFav(c.key)}
              />
            ) : (
              <Card
                key={c.key}
                t={t} lang={lang} item={c} values={values[c.key]}
                fav={favorites.has(c.key)}
                onToggleFav={() => onToggleFav(c.key)}
              />
            )))}
          </div>
          <VerMas quedan={quedan} onMas={onVerMas} etiqueta={t.verMas} />
        </>
      )}
    </section>
  )
}
