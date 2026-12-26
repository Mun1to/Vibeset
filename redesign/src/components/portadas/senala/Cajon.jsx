import { Link } from 'react-router-dom'
import CopiarAgente from '../../CopiarAgente'
import { entreComillas } from '../../../data/portadas'
import { SENALADAS } from '../../../lib/senaladas'

// En el teléfono, lo que sale debajo de la parte que has tocado: cómo se llama, cómo se pide
// y qué hay que mirar cuando el agente la dé hecha.
export default function Cajon({ t, p, lang, clave }) {
  const w = p.senala
  const { nombre, ruta, peticion, luego } = SENALADAS[lang][clave]
  return (
    <div className="p3-cajon-dentro">
      <p role="status" className="p3-suyo">{w.seLlama(nombre)}</p>
      <p className="p3-pide">{w.pidelo} {entreComillas(w.pide[clave], lang)}</p>
      <p className="p3-pide text-tinta-fuerte">{p.pared.luego(luego)}</p>
      <CopiarAgente
        t={{ ...t, ...p.copia }}
        texto={peticion}
        etiqueta={p.pared.copiar}
        enlace={() => new URL(ruta, window.location.origin).href}
        clase="p3-copiar"
        className="mt-3.5"
      >
        <Link to={ruta} className="boton-2 p3-ver">{w.ficha}</Link>
      </CopiarAgente>
    </div>
  )
}
