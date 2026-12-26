import { Link } from 'react-router-dom'
import CopiarAgente from '../../CopiarAgente'
import { entreComillas } from '../../../data/portadas'
import { SENALADAS } from '../../../lib/senaladas'

// Lo que sale debajo del nombre de la parte señalada: cómo se pide, el botón que se lleva la
// petición entera y su ficha.
export default function Suyo({ t, p, lang, clave }) {
  const w = p.senala
  const { ruta, peticion } = SENALADAS[lang][clave]
  return (
    <div className="c3-suyo entra">
      <p>{entreComillas(w.pide[clave], lang)}</p>
      <CopiarAgente
        t={{ ...t, ...p.copia }}
        texto={peticion}
        etiqueta={p.pared.copiar}
        enlace={() => new URL(ruta, window.location.origin).href}
        clase="c3-copiar"
      />
      <Link to={ruta} className="c3-ficha">{w.ficha}</Link>
    </div>
  )
}
