import { Link } from 'react-router-dom'
import { Componente, Concepto, Consejos, Lenguaje, LogoVivo, Recursos, Rotulo, Skill } from './Trozos'
import { PORTADAS } from '../../data/portadas'
import { rutaDe } from '../../lib/rutas'
import { useEsOscuro } from '../../lib/tema'

// «Qué hay dentro» de la portada 2: tres franjas de dos, y la línea del medio cambia de
// lado en cada una. Van juntas las que ocupan lo mismo de alto. Abajo del todo, el logo.
const FRANJAS = [
  [['concepts', Concepto], ['components', Componente]],
  [['skills', Skill], ['languages', Lenguaje]],
  [['resources', Recursos], ['consejos', Consejos]],
]

export default function DentroFranjas({ t, lang }) {
  const p = PORTADAS[lang]
  const oscuro = useEsOscuro()
  return (
    <section className="d2">
      <h2 className="d2-titulo">{p.dentro.titulo}</h2>
      {FRANJAS.map((franja, i) => (
        <div key={franja[0][0]} className={`d2-franja ${i % 2 ? 'd2-vuelta' : ''}`}>
          {franja.map(([seccion, Trozo]) => (
            <article key={seccion} className={`d2-lado d2-${seccion}`}>
              <Rotulo seccion={seccion} t={t} lang={lang} />
              <Trozo lang={lang} />
            </article>
          ))}
        </div>
      ))}
      <div className="d2-cierre">
        <LogoVivo t={t} color={oscuro ? '#fafafa' : '#18181b'} className="d2-logo" />
        <div>
          <p className="text-xl lg:text-2xl font-semibold leading-snug text-tinta text-balance">{p.cierre.frase}</p>
          <Link to={rutaDe('about', null, lang)} className="boton-2 mt-5">{p.cierre.boton}</Link>
        </div>
      </div>
    </section>
  )
}
