import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Cajon from './Cajon'
import Parte from './piezas'
import { Encuadre, Nudos } from '../../Plano'
import { PORTADAS } from '../../../data/portadas'

// En el teléfono la misma web va en una columna y cada parte lleva encima, en palabras
// llanas, lo que es. Se toca y debajo sale cómo se llama. Son cinco: el brillo del titular
// necesita un ratón.
const FILAS = ['galeriaPaneles', 'acordeonFaq', 'tarjetaHolo', 'cintaLogos', 'botonCristal']

function Fila({ id, t, p, lang, abierta, abrir, children }) {
  const fila = useRef(null)
  const cajon = useRef(null)
  const donde = useRef(null)

  // Al abrir una se cierra la de antes, que puede estar más arriba: lo que se acaba de tocar
  // se queda donde estaba el dedo.
  const tocar = (quien) => { donde.current = fila.current.getBoundingClientRect().top; abrir(quien) }
  useLayoutEffect(() => {
    if (donde.current === null) return
    window.scrollBy({ top: fila.current.getBoundingClientRect().top - donde.current, behavior: 'instant' })
    donde.current = null
  }, [abierta])

  useEffect(() => {
    if (!abierta) return undefined
    const reloj = setTimeout(() => cajon.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)
    return () => clearTimeout(reloj)
  }, [abierta])

  return (
    <div ref={fila} className={`p3-fila p3-${id} ${abierta ? 'p3-senalada' : ''}`}>
      <button type="button" className="p3-etiqueta" aria-expanded={abierta} onClick={() => tocar(abierta ? null : id)}>
        {p.senala.partes[id]}
        <span aria-hidden="true" className={`cruz-abrir ${abierta ? 'abierta' : ''}`} />
      </button>
      <div className="p3-zona" data-demo onClick={() => tocar(id)}>
        {children}
        {abierta && <span className="p3-marcas"><Encuadre tono="border-white" /></span>}
      </div>
      {abierta && <div ref={cajon} className="p3-cajon"><Cajon t={t} p={p} lang={lang} clave={id} /></div>}
    </div>
  )
}

export default function EnPila({ t, lang, cabeza, children }) {
  const p = PORTADAS[lang]
  const w = p.senala.web
  const [abierta, setAbierta] = useState(null)

  return (
    <div className="p3-plano papel-plano">
      <div className="lamina">
        <Nudos />
        {cabeza}
        <p className="p3-pista">{p.senala.toca}</p>
      </div>
      <section className="p3-web" aria-label={p.senala.ejemplo}>
        <div className="p3-dentro">
          <div data-demo>
            <p className="p3-marca">{w.nombre}</p>
            <Parte id="textoDestello" w={w} />
            <p className="p3-sub">{w.sub}</p>
          </div>
          {FILAS.map((id) => (
            <Fila key={id} id={id} t={t} p={p} lang={lang} abierta={abierta === id} abrir={setAbierta}>
              <Parte id={id} w={w} lang={lang} />
            </Fila>
          ))}
        </div>
      </section>
      <div className="lamina">
        <Nudos />
        {children}
      </div>
    </div>
  )
}
