import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy } from 'lucide-react'
import Escena from './Escena'
import { seMueve } from './tocada'
import { LLENAN } from '../../../data/pared'
import { useCopiar } from '../../../lib/copiar'

// El enlace de la ficha, para seguir en el ordenador. Solo en un aparato que se toca.
function AlOrdenador({ p, ruta }) {
  const [estado, copiar] = useCopiar()
  return (
    <button type="button" className="solo-tactil cs-enlace" onClick={() => copiar(new URL(ruta, window.location.origin).href)}>
      {estado === 'hecho' ? p.copia.enlaceCopiado : p.copia.ordenadorCopiar}
    </button>
  )
}

const Nombre = ({ x, children }) => (x.url
  ? <a href={x.url} target="_blank" rel="noopener" className="cs-nombre">{children}</a>
  : <Link to={x.ruta} className="cs-nombre">{children}</Link>)

// Una casilla de la pared: la pieza y nada más. Al tocarla cobra vida y sale abajo cómo se
// llama y lo que se copia para el agente. `conNombre`, las que salen al buscar: su nombre está
// siempre. Lo que no se ve (una skill, un lenguaje) lleva su nombre en grande y va a su página.
export default function Casilla({ x, sitio, p, lang, estado, acciones, prisa = false, conNombre = false }) {
  const w = p.pared
  const caja = useRef(null)
  const tocada = estado.id === x.id
  const [salio, copiar] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  useEffect(() => { if (!tocada) setCopiado(false) }, [tocada])

  const esSuyo = (el) => caja.current.contains(el)
  const alSalir = (e) => { if (e.pointerType === 'mouse' && !esSuyo(document.activeElement)) acciones.soltar(x.id) }
  const alPerderElFoco = (e) => { if (!esSuyo(e.relatedTarget) && !caja.current.matches(':hover')) acciones.soltar(x.id) }

  if (x.tipo === 'texto') {
    return (
      <article className={`cs cs-texto cs-${sitio}`}>
        <Nombre x={x}>{x.nombre}</Nombre>
        <p>{x.clase}</p>
      </article>
    )
  }

  const dice = salio === 'fallo' ? w.noCopia : copiado ? `${p.copia.agenteCopiado}. ${p.copia.agenteDonde}` : ''
  return (
    <article
      ref={caja}
      data-pieza={x.id}
      className={`cs cs-${sitio} ${tocada ? 'cs-tocada' : ''} ${conNombre ? 'cs-con-nombre' : ''} ${LLENAN.includes(x.clave) || x.tipo === 'web' ? 'cs-llena' : ''} ${x.tipo === 'web' ? 'cs-web' : ''}`}
      onPointerMove={(e) => { if (seMueve(e)) acciones.tocar(x.id, true) }}
      onPointerLeave={alSalir}
      onFocus={() => acciones.tocar(x.id, false, 0)}
      onBlur={alPerderElFoco}
    >
      <Escena x={x} p={p} lang={lang} estado={estado} acciones={acciones} prisa={prisa} />
      <div className="cs-banda">
        <p role="status">{dice || <Nombre x={x}>{x.llama ? `${w.seLlama} ${x.llama}` : x.nombre}</Nombre>}</p>
        {x.peticion && (
          <button type="button" className="cs-copiar" onClick={async () => { if (await copiar(x.peticion)) setCopiado(true) }}>
            {copiado ? <Check key={salio} size={18} className="brinca" /> : <Copy size={18} />}
            {w.copiar}
          </button>
        )}
        {copiado && <AlOrdenador p={p} ruta={x.ruta} />}
      </div>
    </article>
  )
}
