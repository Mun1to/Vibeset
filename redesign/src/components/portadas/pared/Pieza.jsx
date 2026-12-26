import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Escena from './Escena'
import { Encuadre } from '../../Plano'
import { useCopiar } from '../../../lib/copiar'
import { seMueve } from './tocada'

// El enlace de la ficha, para seguir en el ordenador. Solo en un aparato que se toca.
export function AlOrdenador({ p, ruta }) {
  const [estado, copiar] = useCopiar()
  return (
    <button
      type="button"
      className="solo-tactil pz-enlace"
      onClick={() => copiar(new URL(ruta, window.location.origin).href)}
    >
      {estado === 'hecho' ? p.copia.enlaceCopiado : p.copia.ordenadorCopiar}
    </button>
  )
}

// «Copiar para tu agente». Al copiar, el botón se convierte en lo que toca hacer: dónde se
// pega y qué se comprueba cuando el agente la dé hecha.
function Llevar({ p, x, activa }) {
  const w = p.pared
  const [estado, copiar] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  useEffect(() => { if (!activa) setCopiado(false) }, [activa])
  const dicho = estado === 'fallo' ? w.noCopia
    : copiado ? `${p.copia.agenteCopiado}. ${p.copia.agenteDonde} ${x.luego ? w.luego(x.luego) : ''}` : ''

  return (
    <div className="pz-llevar">
      <button
        type="button"
        className={`pz-copiar ${dicho ? 'pz-dicho' : ''}`}
        onClick={async () => { if (await copiar(x.peticion)) setCopiado(true) }}
      >
        {copiado ? <Check key={estado} size={18} className="shrink-0 brinca" /> : <Copy size={18} className="shrink-0" />}
        <span>{dicho || w.copiar}</span>
      </button>
      <p role="status" className="sr-only">{dicho}</p>
      {copiado && <AlOrdenador p={p} ruta={x.ruta} />}
    </div>
  )
}

export const Nombre = ({ x, className = 'pz-nombre' }) => (x.url
  ? <a href={x.url} target="_blank" rel="noopener" className={className}>{x.nombre} <ArrowUpRight size={16} className="inline text-tinta-suave" /></a>
  : <Link to={x.ruta} className={className}>{x.titulo ?? x.nombre}</Link>)

// Una ficha de la pared: su foto, que cobra vida al tocarla, su nombre, que lleva a su
// página, y qué es. Al tocarla, en el sitio de esa frase sale lo que se copia para el agente,
// así que nada se mueve ni se monta encima de la de al lado. Lo que no se ve (una skill, un
// consejo) enseña su frase en grande, y toda la ficha lleva a su página.
export default function Pieza({ x, p, lang, estado, acciones, prisa = false, className = '' }) {
  const caja = useRef(null)
  const tocada = estado.id === x.id

  const alMover = (e) => { if (seMueve(e)) acciones.tocar(x.id, true) }
  const esSuyo = (el) => caja.current.contains(el)
  const alSalir = (e) => { if (e.pointerType === 'mouse' && !esSuyo(document.activeElement)) acciones.soltar(x.id) }
  const alPerderElFoco = (e) => { if (!esSuyo(e.relatedTarget) && !caja.current.matches(':hover')) acciones.soltar(x.id) }
  // En el teléfono la ficha crece al tocarla: que lo de copiar no se quede fuera de la pantalla.
  const alPulsar = () => setTimeout(() => caja.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)

  return (
    <article
      ref={caja}
      className={`pz pz-${x.tipo} ${tocada ? 'pz-tocada' : ''} ${className}`}
      onPointerMove={alMover}
      onPointerLeave={alSalir}
      onFocus={() => acciones.tocar(x.id, false, 0)}
      onBlur={alPerderElFoco}
    >
      {x.tipo === 'texto'
        ? <p className="pz-cartel">{x.que}</p>
        : <Escena x={x} p={p} lang={lang} estado={estado} acciones={acciones} prisa={prisa} alPulsar={alPulsar} />}
      <div className="pz-pie">
        <Nombre x={x} />
        <div className={`pz-zona ${x.peticion ? 'pz-se-copia' : ''}`}>
          <p className="pz-que">{x.tipo === 'texto' ? x.clase : x.que}</p>
          {x.peticion && <Llevar p={p} x={x} activa={tocada} />}
        </div>
      </div>
      {tocada && <Encuadre />}
    </article>
  )
}
