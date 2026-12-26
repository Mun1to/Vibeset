import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, X } from 'lucide-react'
import { entreComillas } from '../../../data/portadas'
import { useCopiar } from '../../../lib/copiar'
import { SENALADAS } from '../../../lib/senaladas'

function Suyo({ p, lang, clave, cerrar }) {
  const w = p.senala
  const [estado, copiar] = useCopiar()
  const [copiada, setCopiada] = useState(false)
  const { nombre, ruta, peticion } = SENALADAS[lang][clave]

  return (
    <>
      <div className="p3-dicho">
        <p className="p3-suyo">{nombre}</p>
        <p role="status">
          {estado === 'fallo' ? p.pared.noCopia : copiada ? p.copia.agenteDonde : <>{w.pidelo} {entreComillas(w.pide[clave], lang)}</>}
        </p>
        <p className="text-tinta-fuerte">{w.comprueba(w.mira[clave])}</p>
      </div>
      <div className="p3-botones">
        <button type="button" className="p3-copiar" onClick={async () => { if (await copiar(peticion)) setCopiada(true) }}>
          {copiada ? <Check key={estado} size={18} className="shrink-0 brinca" /> : <Copy size={18} className="shrink-0" />}
          {copiada ? p.copia.agenteCopiado : p.pared.copiar}
        </button>
        <Link to={ruta} className="boton-2 p3-ver">{w.ficha}</Link>
        <button type="button" className="p3-cerrar" aria-label={w.cerrar} onClick={cerrar}><X size={22} /></button>
      </div>
    </>
  )
}

// Lo que sale al señalar una parte: cómo se llama, cómo se pide y qué hay que mirar cuando el
// agente la dé hecha. Siempre en el mismo sitio, del mismo ancho y en el mismo orden, y con un
// pico hacia la parte de la que habla.
export default function Franja({ ref, clave, onKeyDown, ...resto }) {
  return (
    <div ref={ref} className={`p3-franja p3-de-${clave}`} onKeyDown={onKeyDown}>
      <Suyo key={clave} clave={clave} {...resto} />
    </div>
  )
}
