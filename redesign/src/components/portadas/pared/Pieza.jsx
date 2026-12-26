import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Escena from './Escena'
import Preguntas from './Preguntas'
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
// frase dice dónde se pega. La primera se puede estropear, y entonces la frase dice qué ha
// fallado. Lo que no se ve (una skill, un consejo) enseña su frase en grande, y todo ello lleva
// a su página.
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

  // Lo que dice, y lo que dirá al copiarla o al estropearla. Van en el mismo sitio, con uno a la
  // vista, para que la ficha ya mida lo que va a medir.
  const dice = x.llama ? <>{w.seLlama} <b>{x.llama}</b>. {x.mira}</> : x.tipo === 'texto' ? x.clase : x.que
  const tras = w.tras(x.mira ?? x.luego)
  const falla = salio === 'fallo'
  const ve = copiado || falla ? 'tras' : roto ? 'rota' : 'dice'
  const frases = { dice, ...(x.peticion && { tras: falla ? w.noCopia : tras }), ...(x.rota && { rota: x.rota }) }
  const romper = (si) => { setRoto(si); setCopiado(false); acciones.pulsar(x.id); alPulsar() }

  return (
    <article
      ref={caja}
      data-pieza={x.id}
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
            ? <Preguntas items={w.preguntas} roto={roto} romper={romper} pide={w.pide} t={I18N[lang]} alPulsar={() => { if (!tocada) { acciones.pulsar(x.id); alPulsar() } }} />
            : <Escena x={x} p={p} lang={lang} estado={estado} acciones={acciones} prisa={prisa} alPulsar={alPulsar} />}
        {tocada && <Encuadre />}
      </div>
      <div className="pz-pie">
        <div className="pz-dice">
          <Nombre x={x} />
          <p className="pz-que">
            {Object.entries(frases).map(([k, frase]) => <span key={k} className={k === ve ? '' : 'invisible'}>{frase}</span>)}
          </p>
        </div>
        {x.peticion && (
          <div className="pz-llevar">
            <button type="button" className="pz-copiar" onClick={async () => { if (await copiar(x.peticion)) setCopiado(true) }}>
              {copiado ? <Check key={salio} size={18} className="shrink-0 brinca" /> : <Copy size={18} className="shrink-0" />}
              {copiado ? p.copia.agenteCopiado : w.copiar}
            </button>
            <p role="status" className="sr-only">{falla ? w.noCopia : copiado ? `${p.copia.agenteCopiado}. ${tras}` : roto ? x.rota : ''}</p>
            {copiado && <AlOrdenador p={p} ruta={x.ruta} />}
          </div>
        )}
      </div>
    </article>
  )
}
