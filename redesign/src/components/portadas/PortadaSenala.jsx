import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Cartel from './Cartel'
import Dentro from './Dentro'
import Parte from './senala/piezas'
import Suyo from './senala/Suyo'
import { useSenalar } from './senala/senalar'
import { Nudos } from '../Plano'
import { PORTADAS } from '../../data/portadas'
import { SENALADAS } from '../../lib/senaladas'
import { useVentana } from '../../lib/ventana'
import './cara.css'
import './senala.css'

// Portada 3, «Señala y te digo cómo se llama». Una web de ejemplo entera, hecha con piezas del
// catálogo y sin un rótulo encima. Se señala una parte y sale su nombre, cómo se pide y su
// ficha: en ordenador al lado, con la línea que va de una cosa a la otra; en el teléfono,
// justo debajo de lo que se ha tocado.

// La línea del plano: sale de debajo del nombre, sube por el borde de la web y entra hasta la
// parte señalada. Se mide, porque las dos puntas se mueven con la ventana y con los textos.
function useLinea(seccion, activa, plano) {
  const [linea, setLinea] = useState(null)
  useLayoutEffect(() => {
    if (!plano) { setLinea(null); return undefined }
    const medir = () => {
      const s = seccion.current.getBoundingClientRect()
      const web = seccion.current.querySelector('.c3-web').getBoundingClientRect()
      const parte = seccion.current.querySelector(`[data-parte="${activa}"]`).getBoundingClientRect()
      const nombre = seccion.current.querySelector('.c3-suyo h2').getBoundingClientRect()
      setLinea({
        x0: nombre.left - s.left, y0: nombre.bottom - s.top + 5, xb: web.left - s.left,
        y1: (parte.top + parte.bottom) / 2 - s.top, x1: parte.left - s.left - 6,
      })
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(seccion.current)
    ro.observe(seccion.current.querySelector('.c3-suyo'))
    document.fonts?.ready.then(medir)
    return () => ro.disconnect()
  }, [seccion, activa, plano])
  return linea
}

export default function PortadaSenala({ t, lang }) {
  const p = PORTADAS[lang]
  const w = p.senala
  const plano = useVentana().desde(1024)
  const [tocada, setTocada] = useState(null)
  // En ordenador siempre hay una señalada: se ve de entrada qué pasa.
  const activa = tocada ?? (plano ? 'galeriaPaneles' : null)
  const seccion = useRef(null)
  const cajon = useRef(null)
  const linea = useLinea(seccion, activa, plano)
  const senalar = useCallback((id) => setTocada(id), [])
  const { mover, entrar, salir, fijar } = useSenalar(senalar, cajon)

  // En el teléfono lo que sale puede quedar por debajo de la pantalla: se acerca.
  useEffect(() => {
    if (plano || !activa) return undefined
    const reloj = setTimeout(() => cajon.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)
    return () => clearTimeout(reloj)
  }, [activa, plano])

  const zona = (id) => (
    <div
      data-parte={id}
      className={`c3-parte c3-${id} ${activa === id ? 'c3-senalada' : ''}`}
      {...(id === 'textoDestello' && {
        role: 'button', tabIndex: 0, 'aria-label': `${w.web.titulo.join(' ')} ${SENALADAS[lang][id].nombre}`,
        onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fijar(id) } },
      })}
      onPointerEnter={entrar}
      onPointerMove={plano ? (e) => mover(id, e) : undefined}
      onPointerLeave={salir}
      onClick={() => fijar(id)}
      onFocus={(e) => e.target.matches(':focus-visible') && fijar(id)}
    >
      <Parte id={id} w={w.web} />
    </div>
  )
  const suyo = activa && <Suyo key={activa} ref={cajon} t={t} p={p} lang={lang} clave={activa} cerrar={plano ? null : () => setTocada(null)} />
  const debajoDe = (...ids) => !plano && ids.includes(activa) && suyo

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section ref={seccion} className="c3">
          <Cartel p={p} t={t} lang={lang} className="c3-cabeza" />
          <div className="c3-web" role="group" aria-label={plano ? w.ejemplo : w.ejemploTocar}>
            <p className="c3-barra">{plano ? w.ejemplo : w.ejemploTocar}</p>
            <div data-demo>{zona('headerPildora')}</div>
            {debajoDe('headerPildora')}
            <div data-demo className="c3-foto">
              {zona('textoDestello')}
              {zona('botonCristal')}
            </div>
            {debajoDe('textoDestello', 'botonCristal')}
            <div data-demo className="c3-tramo c3-crece">{zona('galeriaPaneles')}</div>
            {debajoDe('galeriaPaneles')}
            <div data-demo className="c3-tramo">{zona('acordeonFaq')}</div>
            {debajoDe('acordeonFaq')}
          </div>
          {plano && suyo}
          <p role="status" className="sr-only">{tocada && SENALADAS[lang][tocada].nombre}</p>
          {linea && (
            <svg key={`linea-${activa}`} aria-hidden="true" className="c3-linea">
              <path className="c3-fuera" d={`M${linea.x0} ${linea.y0}H${linea.xb - 1}V${linea.y1}`} />
              <path className="c3-encima" d={`M${linea.xb} ${linea.y1}H${linea.x1}`} />
            </svg>
          )}
        </section>
        <Dentro t={t} lang={lang} />
      </div>
    </div>
  )
}
