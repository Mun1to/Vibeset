import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import Cajon from './Cajon'
import Parte from './piezas'
import { Encuadre, Nudos } from '../../Plano'
import { PORTADAS } from '../../../data/portadas'

// En el teléfono la misma web va en una columna y cada parte lleva encima, en palabras
// llanas, lo que es. Se toca y debajo sale cómo se llama. Son cinco: el brillo del titular
// necesita un ratón.
const FILAS = ['galeriaPaneles', 'acordeonFaq', 'tarjetaHolo', 'cintaLogos', 'botonCristal']

function Fila({ id, t, p, lang, abierta, abrir, children }) {
  const w = p.senala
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
        <span>{w.partes[id]}<span className="sr-only">. </span></span>
        {abierta ? <X size={22} aria-label={w.cerrar} /> : <span className="p3-como">{w.como}</span>}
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
  const w = p.senala
  const [abierta, setAbierta] = useState(null)

  useEffect(() => {
    if (!abierta) return undefined
    const tecla = (e) => { if (e.key === 'Escape') setAbierta(null) }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [abierta])

  return (
    <div className="p3-plano papel-plano">
      <div className="lamina">
        <Nudos />
        {cabeza}
        <p className="p3-pista">{w.toca}</p>
      </div>
      <section className="p3-web" aria-label={w.ejemplo}>
        <div className="p3-dentro">
          <div data-demo>
            <p className="p3-marca"><b>{w.web.nombre}</b> <span>{w.marca}</span></p>
            <Parte id="textoDestello" w={w.web} />
            <p className="p3-sub">{w.web.sub}</p>
          </div>
          {FILAS.map((id) => (
            <Fila key={id} id={id} t={t} p={p} lang={lang} abierta={abierta === id} abrir={setAbierta}>
              <Parte id={id} w={w.web} lang={lang} />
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
