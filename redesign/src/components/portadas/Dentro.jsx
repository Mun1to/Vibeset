import { Cierre, Rotulo } from './Trozos'
import { TROZO } from './trozo'
import { PORTADAS } from '../../data/portadas'

// «Qué hay dentro» de las portadas 1 y 2. En la 1 es una rejilla, como la pared; en la 2,
// mitad y mitad.
export default function Dentro({ t, lang, forma }) {
  return (
    <>
      <section className={`dentro ${forma}`}>
        <h2 className="sr-only">{PORTADAS[lang].dentro.titulo}</h2>
        {Object.entries(TROZO).map(([seccion, Trozo]) => (
          <article key={seccion}>
            <Rotulo seccion={seccion} t={t} lang={lang} />
            <Trozo lang={lang} />
          </article>
        ))}
      </section>
      <Cierre t={t} lang={lang} />
    </>
  )
}
