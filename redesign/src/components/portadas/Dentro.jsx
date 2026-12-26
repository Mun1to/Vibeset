import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cierre } from './Trozos'
import { TROZO } from './trozo'
import { PORTADAS } from '../../data/portadas'
import { rutaDe } from '../../lib/rutas'

// «Qué hay dentro», igual en las tres portadas: los seis nombres, uno por renglón, y al lado un
// trozo de verdad del que se señala. En el teléfono cada uno lleva su captura pequeña delante.
export default function Dentro({ t, lang }) {
  const [vista, setVista] = useState('concepts')
  const p = PORTADAS[lang]
  return (
    <>
      <section className="dentro">
        <h2 className="sr-only">{p.dentro.titulo}</h2>
        {Object.entries(TROZO).map(([seccion, Trozo]) => (
          <article
            key={seccion}
            className={vista === seccion ? 'dn-vista' : ''}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setVista(seccion)}
            onFocus={() => setVista(seccion)}
          >
            <header>
              <h3><Link to={rutaDe(seccion, null, lang)}>{seccion === 'concepts' ? t.conceptos : t.nav[seccion]}</Link></h3>
              <p>{p.dentro[seccion]}</p>
            </header>
            <div data-demo className="dn-trozo"><Trozo lang={lang} /></div>
          </article>
        ))}
      </section>
      <Cierre t={t} lang={lang} />
    </>
  )
}
