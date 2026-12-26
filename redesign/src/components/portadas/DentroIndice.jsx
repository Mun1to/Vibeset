import { useState } from 'react'
import { Cierre, Rotulo } from './Trozos'
import { TROZO } from './trozo'
import { PORTADAS } from '../../data/portadas'

// «Qué hay dentro» de la portada 3: los seis nombres en grande y, al lado, un trozo del que se
// señala. En el teléfono, cada uno con el suyo debajo.
export default function DentroIndice({ t, lang }) {
  const [vista, setVista] = useState('concepts')
  return (
    <>
      <section className="dentro en-indice">
        <h2 className="sr-only">{PORTADAS[lang].dentro.titulo}</h2>
        {Object.entries(TROZO).map(([seccion, Trozo]) => (
          <article
            key={seccion}
            className={vista === seccion ? 'en-vista' : ''}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setVista(seccion)}
            onFocus={() => setVista(seccion)}
          >
            <Rotulo seccion={seccion} t={t} lang={lang} />
            <Trozo lang={lang} />
          </article>
        ))}
      </section>
      <Cierre t={t} lang={lang} />
    </>
  )
}
