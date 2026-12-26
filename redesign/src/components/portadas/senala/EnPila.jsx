import { useEffect, useRef, useState } from 'react'
import Parte from './piezas'
import Suyo from './Suyo'
import { SENALADAS } from '../../../lib/senaladas'

// En el teléfono las mismas partes van una debajo de otra, cada una con su nombre. Al tocarla
// sale debajo cómo se pide. Son cinco: el brillo del titular necesita un ratón.
const FILAS = ['galeriaPaneles', 'acordeonFaq', 'tarjetaHolo', 'botonCristal', 'cintaLogos']

function Fila({ id, t, p, lang, abierta, abrir }) {
  const cajon = useRef(null)
  useEffect(() => {
    if (!abierta) return undefined
    const reloj = setTimeout(() => cajon.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)
    return () => clearTimeout(reloj)
  }, [abierta])

  return (
    <div className={`c3-fila c3-${id} ${abierta ? 'c3-senalada' : ''}`}>
      <div data-demo className="c3-parte" onClick={() => abrir(id)}><Parte id={id} w={p.senala.web} lang={lang} /></div>
      <div className="c3-pie">
        <button type="button" aria-expanded={abierta} onClick={() => abrir(abierta ? null : id)}>
          <span>{SENALADAS[lang][id].nombre}</span>
          <span className="c3-como">{abierta ? p.senala.cerrar : p.senala.como}</span>
        </button>
        {abierta && <div ref={cajon} className="scroll-mb-4"><Suyo t={t} p={p} lang={lang} clave={id} /></div>}
      </div>
    </div>
  )
}

export default function EnPila({ t, p, lang }) {
  const [abierta, setAbierta] = useState(null)
  return (
    <div className="c3-pila" role="group" aria-label={p.senala.ejemplo}>
      {FILAS.map((id) => <Fila key={id} id={id} t={t} p={p} lang={lang} abierta={abierta === id} abrir={setAbierta} />)}
    </div>
  )
}
