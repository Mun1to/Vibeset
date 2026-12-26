import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, X } from 'lucide-react'
import { entreComillas } from '../../../data/portadas'
import { useCopiar } from '../../../lib/copiar'
import { SENALADAS } from '../../../lib/senaladas'

// Lo que sale pegado a la parte que se señala: cómo se llama, cómo se pide y qué hay que
// mirar cuando el agente la dé hecha. A las de la derecha les sale del revés, para que el
// nombre quede siempre en su columna.
export default function Franja({ ref, p, lang, clave, derecha, cerrar }) {
  const w = p.senala
  const [estado, copiar] = useCopiar()
  const [copiada, setCopiada] = useState(false)
  const { nombre, ruta, peticion } = SENALADAS[lang][clave]

  return (
    <div ref={ref} className={`p3-franja ${derecha ? 'p3-a-la-derecha' : ''}`}>
      <div className="p3-dicho">
        <p><b>{nombre}.</b> <span role="status">{copiada ? p.copia.agenteDonde : w.pidelo}</span></p>
        <p>{estado === 'fallo' ? p.pared.noCopia : entreComillas(w.pide[clave], lang)}</p>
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
    </div>
  )
}
