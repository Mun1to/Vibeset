import { Link } from 'react-router-dom'
import { DIEZ } from '../data/diezLenguajes'
import { trozosDe } from '../lib/marcado'
import { rutaDe, slugLenguaje } from '../lib/rutas'
import './lenguajes.css'

// Un trozo de código con la numeración de su archivo y las líneas de las que se habla,
// marcadas. Oscuro en los dos temas, como todas las ventanas de código de la web.
export function Codigo({ archivo, desde, marca, texto }) {
  return (
    <figure className="lg-codigo">
      <figcaption>{archivo}</figcaption>
      <pre>
        <code>
          {texto.split('\n').map((linea, i) => {
            const n = desde + i
            const marcada = marca.includes(n)
            const Linea = marcada ? 'mark' : 'span'
            return (
              <Linea key={n} className="lg-linea">
                <span aria-hidden="true" className="lg-numero">{n}</span>
                <span>{linea || ' '}</span>
              </Linea>
            )
          })}
        </code>
      </pre>
    </figure>
  )
}

export const Marcado = ({ texto }) => trozosDe(texto).map((x, i) =>
  x.tipo === 'codigo' ? <code key={i} className="font-mono text-[.9em]">{x.texto}</code> : <span key={i}>{x.texto}</span>)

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
            <Codigo {...d.codigo[lang]} />
            <div className="lg-revisa">
              <p><Marcado texto={d.revisa[lang]} /></p>
              <p className="text-xs text-tinta-suave">{t.diezVeces(veces)}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
