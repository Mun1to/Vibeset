import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { Encuadre } from '../../Plano'
import { useCopiar } from '../../../lib/copiar'
import { altoDe } from '../../../lib/escena'
import { seMueve, traerDemos } from './tocada'

const DemoPieza = lazy(traerDemos)

// La demo, montada en la caja para la que está compuesta y ampliada hasta llenar el sitio.
// Se enseña cuando ya ha pintado: hasta entonces se ve la foto, que es ella misma quieta.
function Viva({ x, lang }) {
  const caja = useRef(null)
  const [{ zoom, alto }, setMedida] = useState({ zoom: 0 })
  const [lista, setLista] = useState(false)

  useLayoutEffect(() => {
    const sitio = caja.current.parentElement
    const medir = () => {
      const z = x.ancho ? sitio.clientWidth / x.ancho : 1
      // Donde la casilla es más alta que la caja de la demo, la demo crece con ella.
      setMedida({ zoom: z, alto: x.ancho ? Math.max(altoDe(x.ancho), sitio.clientHeight / z) : undefined })
    }
    medir()
    const mira = new ResizeObserver(medir)
    mira.observe(sitio)
    return () => mira.disconnect()
  }, [x.ancho])

  useEffect(() => {
    const el = caja.current
    let reloj = 0
    const mirar = () => {
      if (!el.querySelector('canvas') && el.querySelectorAll('*').length < 5) return
      mira.disconnect()
      reloj = setTimeout(() => setLista(true), 90)
    }
    const mira = new MutationObserver(mirar)
    mira.observe(el, { childList: true, subtree: true })
    mirar()
    return () => { mira.disconnect(); clearTimeout(reloj) }
  }, [])

  return (
    <div
      ref={caja}
      data-demo
      className={`pz-viva ${lista ? 'pz-lista' : ''}`}
      style={x.ancho ? { width: x.ancho, height: alto, zoom: zoom || undefined } : { inset: 0 }}
    >
      {zoom > 0 && <Suspense fallback={null}><DemoPieza x={x} lang={lang} /></Suspense>}
    </div>
  )
}

// «Copiar para tu agente», y al copiar, dónde se pega. En un aparato que se toca ofrece
// además el enlace de la ficha para seguir en el ordenador.
export function Llevar({ p, etiqueta, texto, ruta, activa = true, className = '' }) {
  const [estado, copiar] = useCopiar()
  const [enlace, copiarEnlace] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  useEffect(() => { if (!activa) setCopiado(false) }, [activa])
  const { agenteCopiado, agenteDonde, agenteManual, enlaceCopiado, ordenadorCopiar } = p.copia

  return (
    <div className={`pz-llevar ${className}`}>
      <button type="button" className="pz-copiar" onClick={async () => { if (await copiar(texto)) setCopiado(true) }}>
        {copiado ? <Check key={estado} size={18} className="shrink-0 brinca" /> : <Copy size={18} className="shrink-0" />}
        <span role="status">
          {estado === 'fallo' ? agenteManual : copiado ? `${agenteCopiado}. ${agenteDonde}` : etiqueta}
        </span>
      </button>
      {copiado && ruta && (
        <button
          type="button"
          className="solo-tactil pz-enlace"
          onClick={() => copiarEnlace(new URL(ruta, window.location.origin).href)}
        >
          {enlace === 'hecho' ? enlaceCopiado : ordenadorCopiar}
        </button>
      )}
    </div>
  )
}

const Nombre = ({ x, children }) => (x.url
  ? <a href={x.url} target="_blank" rel="noopener" className="pz-nombre">{children}<ArrowUpRight size={15} className="shrink-0 text-tinta-suave" /></a>
  : <Link to={x.ruta} className="pz-nombre">{children}</Link>)

// Una ficha de la pared: su foto, que cobra vida al tocarla, su nombre, que lleva a su
// página, y lo que se copia para el agente. Las amplias llevan el botón en el pie, y a las
// demás les sale debajo. Lo que no se ve (una skill, un consejo) enseña su frase en grande.
// `dentro` cambia la foto por otra cosa (el logo).
export default function Pieza({
  x, p, lang, etiqueta, foto, estado, acciones, dentro, conFrase = false, prisa = false, amplia = false,
  traer = false, className = '',
}) {
  const caja = useRef(null)
  const escenario = useRef(null)
  const tocada = estado.id === x.id
  const esDemo = x.tipo === 'demo' && !dentro

  // `traer`: que se vea entera, con su botón, bajando lo justo.
  useEffect(() => {
    if (traer) caja.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [traer, x.id])

  const alMover = (e) => { if (seMueve(e)) acciones.tocar(x.id, !x.rueda) }
  const esSuyo = (el) => caja.current.contains(el)
  const alSalir = (e) => { if (e.pointerType === 'mouse' && !esSuyo(document.activeElement)) acciones.soltar(x.id) }
  const alPerderElFoco = (e) => { if (!esSuyo(e.relatedTarget) && !caja.current.matches(':hover')) acciones.soltar(x.id) }
  const alPulsar = () => {
    acciones.pulsar(x.id)
    escenario.current.focus({ preventScroll: true })
    // La ficha crece al tocarla: que el botón de copiar no se quede por debajo de la pantalla.
    setTimeout(() => caja.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)
  }

  const llevar = x.peticion && <Llevar p={p} etiqueta={etiqueta} texto={x.peticion} ruta={x.ruta} activa={tocada} />

  return (
    <article
      ref={caja}
      className={`pz pz-${x.tipo} ${amplia ? 'pz-amplia' : ''} ${tocada ? 'pz-tocada' : ''} ${className}`}
      onPointerMove={alMover}
      onPointerLeave={alSalir}
      onFocus={() => acciones.tocar(x.id, false, 0)}
      onBlur={alPerderElFoco}
    >
      {x.tipo === 'texto' ? !amplia && <p className="pz-cartel">{x.que}</p> : (
        <div ref={escenario} tabIndex={-1} className="pz-escena">
          {dentro || (foto
            ? <img src={foto} alt="" width="720" height="450" loading={prisa ? 'eager' : 'lazy'} decoding="async" />
            : <p data-demo className="pz-sin">{x.que}</p>)}
          {esDemo && tocada && estado.viva
            ? <Viva x={x} lang={lang} />
            : esDemo && <button type="button" className="pz-tapa" aria-label={p.pared.probar(x.nombre)} onClick={alPulsar} />}
        </div>
      )}
      <div className="pz-pie">
        <Nombre x={x}>{x.nombre}</Nombre>
        {conFrase && <p className="pz-que">{x.que}</p>}
        {amplia && llevar}
      </div>
      {!amplia && llevar}
      {tocada && <Encuadre />}
    </article>
  )
}
