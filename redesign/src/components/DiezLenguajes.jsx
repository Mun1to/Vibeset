import { Link } from 'react-router-dom'
import { DIEZ } from '../data/diezLenguajes'
import CodigoMarcado from './CodigoMarcado'
import Texto from './Texto'
import { rutaDe, slugLenguaje } from '../lib/rutas'
import './lenguajes.css'

// Los diez que más vas a ver, cada uno con lo que contestó el agente y qué revisarle.
export default function DiezLenguajes({ t, lang }) {
  return (
    <div className="lg-diez">
      {DIEZ.map((d) => {
        const veces = d.veces[lang]
        return (
          <article key={d.nombre} className="lg-uno">
            <header>
              <h2><Link to={rutaDe('languages', slugLenguaje(d.nombre), lang)}>{d.nombre}</Link></h2>
              <p>{d.sirve[lang]}</p>
            </header>
            <CodigoMarcado {...d.codigo[lang]} />
            <div className="lg-revisa">
              <p><Texto texto={d.revisa[lang]} /></p>
              <p className="text-xs text-tinta-suave">{t.diezVeces(veces)}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
