import { Link } from 'react-router-dom'
import { objeto } from './objetos'
import { CARAS } from '../../data/caras'
import { rutaDe } from '../../lib/rutas'

// Las seis secciones como seis piezas de color: la primera, la más grande. Cada una es su
// objeto, su nombre y tres palabras.
const PIEZAS = [
  ['components', 'boton'], ['concepts', 'onda'], ['skills', 'cartucho'],
  ['resources', 'caja'], ['consejos', 'bombilla'], ['languages', 'llaves'],
]

export default function Dentro({ t, lang }) {
  const c = CARAS[lang].dentro
  return (
    <section id="dentro" className="ca-dentro">
      <h2>{c.titulo}</h2>
      <div className="ca-piezas">
        {PIEZAS.map(([seccion, foto]) => (
          <Link key={seccion} to={rutaDe(seccion, null, lang)} className={`ca-pieza ca-${seccion}`}>
            <span className="ca-nombre">{seccion === 'concepts' ? t.conceptos : t.nav[seccion]}</span>
            <span className="ca-dice">{c[seccion]}</span>
            <img src={objeto(foto)} alt="" loading="lazy" />
          </Link>
        ))}
      </div>
    </section>
  )
}
