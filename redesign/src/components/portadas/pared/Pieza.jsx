import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Escena from './Escena'
import Preguntas from './Preguntas'
import MiraloRoto from '../../MiraloRoto'
import { Encuadre } from '../../Plano'
import { I18N } from '../../../data/i18n'
import { useCopiar } from '../../../lib/copiar'
import { seMueve } from './tocada'

// El enlace de la ficha, para seguir en el ordenador. Solo en un aparato que se toca. Sale
// debajo del botón que se acaba de pulsar: si ahí ya no se ve, se acerca.
export function AlOrdenador({ p, ruta }) {
  const [estado, copiar] = useCopiar()
  const boton = useRef(null)
  useEffect(() => { boton.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [])
  return (
    <button
      ref={boton}
      type="button"
      className="solo-tactil pz-enlace"
      onClick={() => copiar(new URL(ruta, window.location.origin).href)}
    >
      {estado === 'hecho' ? p.copia.enlaceCopiado : p.copia.ordenadorCopiar}
    </button>
  )
}

export const Nombre = ({ x, className = 'pz-nombre' }) => (x.url
  ? <a href={x.url} target="_blank" rel="noopener" className={className}>{x.nombre} <ArrowUpRight size={16} className="inline text-tinta-suave" /></a>
  : <Link to={x.ruta} className={className}>{x.titulo ?? x.nombre}</Link>)

// Una pieza de la pared, suelta: su foto, que cobra vida al tocarla, su nombre, que lleva a su
// página, cómo se llama y qué se comprueba. Al tocarla sale lo que se copia para el agente en
// el aire que hay hasta la fila siguiente, así que nada se mueve ni se tapa, y al copiarlo la
// frase dice dónde se pega. La primera lleva además a la vista el botón que la estropea. Lo que
// no se ve (una skill, un consejo) enseña su frase en grande, y todo ello lleva a su página.
export default function Pieza({ x, p, lang, estado, acciones, prisa = false, className = '' }) {
  const w = p.pared
  const caja = useRef(null)
  const tocada = estado.id === x.id
  const [salio, copiar] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  const [roto, setRoto] = useState(false)
  useEffect(() => { if (!tocada) setCopiado(false) }, [tocada])

  const alMover = (e) => { if (seMueve(e)) acciones.tocar(x.id, true) }
  const esSuyo = (el) => caja.current.contains(el)
  const alSalir = (e) => { if (e.pointerType === 'mouse' && !esSuyo(document.activeElement)) acciones.soltar(x.id) }
  const alPerderElFoco = (e) => { if (!esSuyo(e.relatedTarget) && !caja.current.matches(':hover')) acciones.soltar(x.id) }
  // En el teléfono la ficha crece al tocarla: que lo de copiar no se quede fuera de la pantalla.
  const alPulsar = () => setTimeout(() => caja.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)

  // Lo que dice, y lo que dirá al copiarla. Van los dos en el mismo sitio, con uno escondido,
  // para que la ficha ya mida lo que va a medir.
  const dice = x.llama ? <>{w.seLlama} <b>{x.llama}</b>. {x.mira}</> : x.tipo === 'texto' ? x.clase : x.que
  const tras = w.tras(x.mira ?? x.luego)
  const cambia = copiado || salio === 'fallo'

  return (
    <article
      ref={caja}
      className={`pz pz-${x.tipo} ${tocada ? 'pz-tocada' : ''} ${className}`}
      onPointerMove={alMover}
      onPointerLeave={alSalir}
      onFocus={() => acciones.tocar(x.id, false, 0)}
      onBlur={alPerderElFoco}
    >
      <div className="pz-foto">
        {x.tipo === 'texto'
          ? <p className="pz-escena pz-cartel">{x.que}</p>
          : x.rota
            ? <Preguntas items={w.preguntas} roto={roto} alPulsar={() => { if (!tocada) { acciones.pulsar(x.id); alPulsar() } }} />
            : <Escena x={x} p={p} lang={lang} estado={estado} acciones={acciones} prisa={prisa} alPulsar={alPulsar} />}
        {tocada && <Encuadre />}
      </div>
      <div className="pz-pie">
        <div className="pz-dice">
          <Nombre x={x} />
          <p className={`pz-que ${cambia ? 'pz-cambia' : ''}`}>
            <span>{dice}</span>
            {x.peticion && <span>{salio === 'fallo' ? w.noCopia : tras}</span>}
          </p>
        </div>
        {x.rota && (
          <div className="pz-rota">
            <MiraloRoto roto={roto} poner={(si) => { setRoto(si); acciones.pulsar(x.id); alPulsar() }} texto={x.rota} t={I18N[lang]} />
          </div>
        )}
        {x.peticion && (
          <div className="pz-llevar">
            <button type="button" className="pz-copiar" onClick={async () => { if (await copiar(x.peticion)) setCopiado(true) }}>
              {copiado ? <Check key={salio} size={18} className="shrink-0 brinca" /> : <Copy size={18} className="shrink-0" />}
              {copiado ? p.copia.agenteCopiado : w.copiar}
            </button>
            <p role="status" className="sr-only">{salio === 'fallo' ? w.noCopia : copiado ? `${p.copia.agenteCopiado}. ${tras}` : ''}</p>
            {copiado && <AlOrdenador p={p} ruta={x.ruta} />}
          </div>
        )}
      </div>
    </article>
  )
}
