import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Tarjeta from './Tarjeta'
import { Boton, Galeria, Logo, Menu, Preguntas, Titulo } from './piezas'
import { Encuadre, Nudos } from '../../Plano'
import { PORTADAS } from '../../../data/portadas'
import { SENALADAS } from '../../../lib/senaladas'

// En el teléfono la misma web va en una columna y cada parte es una fila que se toca. La
// respuesta sale debajo de lo que has tocado.
const FILAS = {
  headerPildora: Menu,
  textoDestello: Titulo,
  botonCristal: Boton,
  galeriaPaneles: Galeria,
  acordeonFaq: Preguntas,
  asciiObject: Logo,
}

function Fila({ id, t, lang, abierta, abrir, children }) {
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
    <div ref={fila} className={`p3-fila p3-fila-${id}`}>
      <button type="button" className="p3-etiqueta" aria-expanded={abierta} onClick={() => tocar(abierta ? null : id)}>
        {SENALADAS[lang][id].nombre}
      </button>
      <div className="p3-zona" data-demo onClick={() => tocar(id)}>
        {children}
        {abierta && <span className="p3-marcas"><Encuadre tono="border-white" /></span>}
      </div>
      {abierta && <div ref={cajon} className="p3-cajon"><Tarjeta t={t} lang={lang} clave={id} /></div>}
    </div>
  )
}

export default function EnPila({ t, lang, cabeza, children }) {
  const p = PORTADAS[lang].senala
  const w = p.web
  const [abierta, setAbierta] = useState(null)

  return (
    <div className="p3-plano papel-plano">
      <div className="lamina">
        <Nudos />
        {cabeza}
        <p className="p3-pista">{p.toca}</p>
      </div>
      <section className="p3-web p3-pila" aria-label={p.ejemplo}>
        <div className="p3-dentro">
          <span className="p3-marca" data-demo>{w.marca}</span>
          {Object.entries(FILAS).map(([id, Parte]) => (
            <Fila key={id} id={id} t={t} lang={lang} abierta={abierta === id} abrir={setAbierta}>
              <Parte t={t} w={w} />
              {id === 'textoDestello' && <p className="p3-sub">{w.sub}</p>}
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
