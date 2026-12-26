import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import CopiarAgente from '../../CopiarAgente'
import { entreComillas } from '../../../data/portadas'
import { SENALADAS } from '../../../lib/senaladas'

// Lo que sale al señalar una parte: cómo se llama, cómo se pide, qué se comprueba, el botón que
// se lleva la petición entera y su ficha. `cerrar`, en el teléfono, donde tapa parte de la web.
export default function Suyo({ ref, t, p, lang, clave, cerrar }) {
  const w = p.senala
  const { nombre, ruta, peticion, luego, conRaton } = SENALADAS[lang][clave]
  return (
    <div ref={ref} tabIndex={-1} className="c3-suyo entra">
      <h2>{nombre}</h2>
      {cerrar && <button type="button" onClick={cerrar} aria-label={w.cerrar} className="c3-cerrar"><X size={24} /></button>}
      <p>{entreComillas(w.pide[clave], lang)}</p>
      <p><b>{p.copia.compruebalo}</b> {cerrar ? luego : conRaton ?? luego}</p>
      <CopiarAgente
        t={{ ...t, ...p.copia }}
        texto={peticion}
        etiqueta={p.pared.copiar}
        enlace={() => new URL(ruta, window.location.origin).href}
        clase="c-negro"
      >
        <Link to={ruta} className="c3-ficha">{w.ficha}</Link>
      </CopiarAgente>
    </div>
  )
}
