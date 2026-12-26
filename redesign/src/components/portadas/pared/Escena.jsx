import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { altoDe } from '../../../lib/escena'
import { traerDemos } from './tocada'

const DemoPieza = lazy(traerDemos)

// La demo, montada en la caja para la que está compuesta y ampliada hasta llenar el sitio:
// manda el lado que llega antes, y el otro se lo queda la demo. Las que van como en su página
// (`entera`) nunca se encogen. Se enseña cuando ya ha pintado: hasta entonces se ve la foto,
// que es ella misma quieta.
function Viva({ x, lang, roto, tapada }) {
  const caja = useRef(null)
  const [medida, setMedida] = useState(null)
  const [lista, setLista] = useState(false)

  useLayoutEffect(() => {
    if (!x.ancho) { setMedida({ inset: 0 }); return }
    const sitio = caja.current.parentElement
    const medir = () => {
      const { clientWidth: w, clientHeight: h } = sitio
      if (!w || !h) return
      const zoom = Math.max(Math.min(w / x.ancho, h / (x.alto ?? altoDe(x.ancho))), x.entera ? 1 : 0)
      setMedida({ zoom, width: w / zoom, height: h / zoom })
    }
    medir()
    const mira = new ResizeObserver(medir)
    mira.observe(sitio)
    return () => mira.disconnect()
  }, [x.ancho, x.alto, x.entera])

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
    <div ref={caja} data-demo inert={tapada} className={`pz-viva ${lista ? 'pz-lista' : ''}`} style={medida ?? undefined}>
      {medida && <Suspense fallback={null}><DemoPieza x={x} lang={lang} roto={roto} /></Suspense>}
    </div>
  )
}

// Donde se ve una pieza: su foto, y encima ella misma en marcha cuando se toca. Las que llevan
// su propio scroll siguen tapadas hasta que se pulsan, para no quedarse con la rueda de quien
// va bajando por la página. `alPulsar` avisa a la ficha que la lleva, que puede haber crecido
// y tener que hacerse sitio.
export default function Escena({ x, p, lang, estado, acciones, roto, prisa, alPulsar, className = '' }) {
  const sitio = useRef(null)
  const esDemo = x.tipo === 'demo'
  const viva = esDemo && estado.id === x.id && estado.viva
  const tapada = esDemo && (!viva || (x.rueda && !estado.pulsada))

  const pulsar = () => {
    acciones.pulsar(x.id)
    // El botón se va al llegar la pieza: el foco se queda en su sitio.
    sitio.current.focus({ preventScroll: true })
    alPulsar?.()
  }

  return (
    <div ref={sitio} tabIndex={-1} className={`pz-escena ${className}`}>
      {x.foto && <img src={x.foto} alt="" width="720" height="450" loading={prisa ? 'eager' : 'lazy'} decoding="async" />}
      {x.sinFoto && <p data-demo className="pz-sin">{x.que}</p>}
      {viva && <Viva x={x} lang={lang} roto={roto} tapada={tapada} />}
      {tapada && <button type="button" className="pz-tapa" aria-label={p.pared.probar(x.titulo ?? x.nombre)} onClick={pulsar} />}
    </div>
  )
}
