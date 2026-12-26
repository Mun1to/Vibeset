import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, X } from 'lucide-react'
import { entreComillas } from '../../../data/portadas'
import { useCopiar } from '../../../lib/copiar'
import { SENALADAS } from '../../../lib/senaladas'

// La franja que hay entre el titular y la web de ejemplo. En reposo dice qué se hace, y al
// señalar una parte dice cómo se llama, cómo se pide y qué hay que mirar cuando el agente la
// dé hecha. Mide siempre lo mismo, así que nada tapa la web ni la empuja.
export default function Franja({ p, lang, clave, nodo, cerrar }) {
  const w = p.senala
  const [estado, copiar] = useCopiar()
  const [copiada, setCopiada] = useState(null)
  // Al cambiar de parte o cerrar, la próxima vez vuelve a leerse la petición.
  if (copiada && copiada !== clave) setCopiada(null)
  const x = clave && SENALADAS[lang][clave]
  const pide = x && `${w.pidelo} ${entreComillas(w.pide[clave], lang)}`
  const dicho = estado === 'fallo' ? p.pared.noCopia
    : copiada === clave ? `${p.copia.agenteCopiado}. ${p.copia.agenteDonde}` : pide

  return (
    <div ref={nodo} className="p3-franja">
      <p role="status" className="sr-only">{x ? `${x.nombre}. ${dicho}` : ''}</p>
      {!x ? (
        <div className="p3-reposo">
          <p className="p3-pista">{w.pista}</p>
          <p className="p3-pide">{w.pistaSub}</p>
        </div>
      ) : (
        <div key={clave} className="p3-respuesta">
          <p className="p3-suyo">{x.nombre}</p>
          <div className="p3-pide">
            <p>{dicho}</p>
            <p className="text-tinta-fuerte">{p.pared.luego(x.luego)}</p>
          </div>
          <div className="p3-botones">
            <button type="button" className="p3-copiar" onClick={async () => { if (await copiar(x.peticion)) setCopiada(clave) }}>
              {copiada === clave ? <Check key={estado} size={18} className="shrink-0 brinca" /> : <Copy size={18} className="shrink-0" />}
              {copiada === clave ? p.copia.agenteCopiado : p.pared.copiar}
            </button>
            <Link to={x.ruta} className="boton-2 p3-ver">{w.ficha}</Link>
            <button type="button" className="p3-cerrar" aria-label={w.cerrar} onClick={cerrar}><X size={22} /></button>
          </div>
        </div>
      )}
    </div>
  )
}
