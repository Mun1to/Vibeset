import { Link } from 'react-router-dom'
import CopiarAgente from '../../CopiarAgente'
import { PORTADAS, entreComillas } from '../../../data/portadas'
import { SENALADAS } from '../../../lib/senaladas'

// La respuesta: cómo se llama lo que has señalado, cómo se pide y dónde está su ficha.
export default function Tarjeta({ t, lang, clave, nodo }) {
  const p = PORTADAS[lang]
  const { nombre, ruta, peticion } = SENALADAS[lang][clave]

  return (
    <div ref={nodo} className="p3-tarjeta">
      <div key={clave} className="p3-respuesta">
        <p className="p3-suyo" role="status">{nombre}</p>
        <p className="p3-pide">{p.senala.pidelo} <span className="text-tinta">{entreComillas(p.senala.pide[clave], lang)}</span></p>
        <CopiarAgente
          t={{ ...t, ...p.copia }}
          texto={peticion}
          etiqueta={p.pared.copiar}
          enlace={() => new URL(ruta, window.location.origin).href}
          clase="boton-2 p3-copiar"
          className="mt-3.5"
        >
          <Link to={ruta} className="boton-2 p3-ver">{p.senala.ficha}</Link>
        </CopiarAgente>
      </div>
    </div>
  )
}
