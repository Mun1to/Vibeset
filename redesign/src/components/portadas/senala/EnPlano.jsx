import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import Franja from './Franja'
import Parte from './piezas'
import { useMedidas, useSenalar } from './senalar'
import { Encuadre, Nudos } from '../../Plano'
import { PORTADAS } from '../../../data/portadas'
import { useVentana } from '../../../lib/ventana'

const medio = (v) => Math.round(v) + 0.5
// La línea baja de la franja por el pasillo que hay a la izquierda de cada marca y dobla hasta
// ella: por ahí no hay nada escrito, así que no cruza ni pisa ningún texto.
const PASILLO = 11
const camino = (franja, m) => `M${medio(m.x - PASILLO)} ${franja.bajo} V${medio(m.y + m.h / 2)} H${m.x}`

export default function EnPlano({ lang, cabeza, children }) {
  const p = PORTADAS[lang]
  const w = p.senala
  // Con la primera pregunta abierta se entiende antes lo que es, si hay sitio para ella.
  const abierta = useVentana().alta(860) ? 0 : null

  const [activa, setActiva] = useState(null)
  const respuesta = useRef(null)
  const puesta = useRef(null)
  const volviendo = useRef(false)
  const { plano, nodo, medidas: m } = useMedidas(lang)
  const { mover, entrar, salir, fijar, callar } = useSenalar(setActiva, respuesta)

  const refs = useMemo(() => Object.fromEntries([...Object.keys(w.partes), 'franja'].map((id) => [id, nodo(id)])), [nodo, w])
  const refFranja = useCallback((el) => { respuesta.current = el; refs.franja(el) }, [refs])

  const cerrar = useCallback(() => {
    // Con el teclado, al cerrar se vuelve a la marca de la que se venía, sin abrirla otra vez.
    if (respuesta.current?.contains(document.activeElement)) {
      volviendo.current = true
      plano.current.querySelector('.p3-senalada .p3-mas')?.focus({ preventScroll: true })
      volviendo.current = false
    }
    puesta.current = null
    callar(activa)
    setActiva(null)
  }, [activa, callar, plano])

  // Se quita con Escape y pulsando en cualquier otro sitio.
  useEffect(() => {
    if (!activa) return undefined
    const tecla = (e) => { if (e.key === 'Escape') cerrar() }
    const fuera = (e) => { if (!e.target.closest('.p3-zona, .p3-franja')) cerrar() }
    document.addEventListener('keydown', tecla)
    document.addEventListener('pointerdown', fuera)
    return () => { document.removeEventListener('keydown', tecla); document.removeEventListener('pointerdown', fuera) }
  }, [activa, cerrar])

  const pulsar = (e, id) => {
    e.stopPropagation()
    if (activa === id && puesta.current === id) { cerrar(); return }
    puesta.current = id
    fijar(id)
    // Con el teclado no hay nada que señalar: se va derecho a lo que se copia.
    if (!e.detail) requestAnimationFrame(() => respuesta.current?.querySelector('button')?.focus())
  }

  // Una parte de la web de ejemplo, con su marca al margen. Señalarla con el ratón enseña su
  // nombre en la franja; pulsarla lo deja puesto, y pulsar otra vez su marca lo quita.
  const zona = (id, mas) => {
    const suya = activa === id
    return (
      <div
        data-demo
        className={`p3-zona p3-${id} ${suya ? 'p3-senalada' : ''}`}
        onPointerEnter={entrar}
        onPointerMove={(e) => mover(id, e)}
        onPointerLeave={salir}
        onClick={() => { puesta.current = id; fijar(id) }}
        onFocus={(e) => { if (!volviendo.current && e.target.matches(':focus-visible')) fijar(id) }}
      >
        <button ref={refs[id]} type="button" className="p3-mas" aria-pressed={suya} aria-label={w.preguntar(w.partes[id])} onClick={(e) => pulsar(e, id)}>
          <Plus size={18} aria-hidden="true" />
        </button>
        <Parte id={id} w={w.web} lang={lang} {...mas} />
        {suya && <span className="p3-marcas"><Encuadre tono="border-white" /></span>}
      </div>
    )
  }

  return (
    <div ref={plano} className="p3-plano papel-plano">
      <div className="lamina">
        <Nudos />
        {cabeza}
        <Franja p={p} lang={lang} clave={activa} nodo={refFranja} cerrar={cerrar} />
      </div>

      <section className="p3-web" aria-label={w.ejemplo}>
        <div className="p3-dentro">
          <p className="p3-marca" data-demo>{w.web.nombre}</p>
          {zona('botonCristal')}
          <div className="p3-texto">
            {zona('textoDestello')}
            <p className="p3-sub" data-demo>{w.web.sub}</p>
          </div>
          {zona('tarjetaHolo')}
          {zona('galeriaPaneles')}
          {zona('acordeonFaq', { abierta })}
          {zona('cintaLogos')}
        </div>
      </section>

      <div className="lamina">
        <Nudos />
        {children}
      </div>

      <svg aria-hidden="true" className="p3-lineas">
        {m.franja && m[activa] && <path key={activa} d={camino(m.franja, m[activa])} pathLength="1" className="p3-hilo" />}
      </svg>
    </div>
  )
}
