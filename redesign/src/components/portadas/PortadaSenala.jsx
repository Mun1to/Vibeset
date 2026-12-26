import { useEffect, useRef, useState } from 'react'
import Cartel from './Cartel'
import Dentro from './Dentro'
import Parte from './senala/piezas'
import Suyo from './senala/Suyo'
import { useSenalar } from './senala/senalar'
import { Nudos } from '../Plano'
import { PORTADAS } from '../../data/portadas'
import { recordado, recordar } from '../../lib/recuerdo'
import { SENALADAS } from '../../lib/senaladas'
import { useVentana } from '../../lib/ventana'
import './cara.css'
import './senala.css'

// Portada 3, «Señala y te digo cómo se llama». Una web de ejemplo entera, hecha con piezas del
// catálogo y sin un rótulo encima. Se señala una parte, se enmarca y sale su nombre, cómo se
// pide y su ficha: en ordenador, al lado; en el teléfono, en una hoja al pie de la pantalla que
// se va al acabarse la web.

export default function PortadaSenala({ t, lang }) {
  const p = PORTADAS[lang]
  const w = p.senala
  const plano = useVentana().desde(1024)
  const [activa, setActiva] = useState(() => recordado('senalada'))
  const seccion = useRef(null)
  const cajon = useRef(null)
  const conTeclas = useRef(false)
  const { mover, salir, fijar } = useSenalar(setActiva, cajon)
  useEffect(() => recordar('senalada', activa), [activa])

  // Con teclado: al elegir una parte el foco va a la respuesta, y al cerrarla vuelve a la parte.
  const elegir = (id, teclado) => { conTeclas.current = teclado; fijar(id) }
  useEffect(() => {
    if (!conTeclas.current || !activa) return
    conTeclas.current = false
    cajon.current.focus({ preventScroll: true })
  }, [activa])
  const cerrar = () => {
    const parte = seccion.current.querySelector(`[data-parte="${activa}"]`)
    ;(parte.matches('[tabindex]') ? parte : parte.querySelector('a, button')).focus({ preventScroll: true })
    setActiva(null)
  }

  // En el teléfono la hoja puede tapar lo que se ha tocado: se sube hasta que se vea.
  useEffect(() => {
    if (plano || !activa) return undefined
    const parte = seccion.current.querySelector(`[data-parte="${activa}"]`).getBoundingClientRect()
    const tapado = parte.bottom + 14 - cajon.current.getBoundingClientRect().top
    if (tapado > 0) window.scrollBy({ top: tapado, behavior: 'smooth' })
    return undefined
  }, [activa, plano])

  const zona = (id) => (
    <div
      data-parte={id}
      className={`c3-parte c3-${id} ${activa === id ? 'c3-senalada' : ''}`}
      {...(id === 'textoDestello' && {
        role: 'button', tabIndex: 0, 'aria-label': `${w.web.titulo.join(' ')} ${SENALADAS[lang][id].nombre}`,
        onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(id, true) } },
      })}
      onPointerMove={plano ? (e) => mover(id, e) : undefined}
      onPointerLeave={salir}
      onClick={(e) => elegir(id, e.detail === 0)}
    >
      <Parte id={id} w={w.web} />
    </div>
  )

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section ref={seccion} className="c3" onKeyDown={(e) => { if (e.key === 'Escape' && activa) cerrar() }}>
          <Cartel p={p} t={t} lang={lang} className="c3-cabeza" />
          <div className="c3-web" role="group" aria-label={plano ? w.ejemplo : w.ejemploTocar}>
            <p className="c3-barra">{plano ? w.ejemplo : w.ejemploTocar}</p>
            <div data-demo>{zona('headerPildora')}</div>
            <div data-demo className="c3-foto">
              {zona('textoDestello')}
              {zona('botonCristal')}
            </div>
            <div data-demo className="c3-tramo">{zona('galeriaPaneles')}</div>
          </div>
          {activa
            ? <Suyo key={activa} ref={cajon} t={t} p={p} lang={lang} clave={activa} cerrar={plano ? null : cerrar} />
            : plano && <p className="c3-invita">{w.invita}</p>}
          <p role="status" className="sr-only">{activa && SENALADAS[lang][activa].nombre}</p>
        </section>
        <Dentro t={t} lang={lang} />
      </div>
    </div>
  )
}
