import { useCallback, useEffect, useRef, useState } from 'react'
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
// catálogo y sin un rótulo encima. Se señala una parte, se enmarca y sale su nombre, cómo se
// pide y su ficha: en ordenador, al lado; en el teléfono, en una hoja al pie de la pantalla que
// se va al acabarse la web.

export default function PortadaSenala({ t, lang }) {
  const p = PORTADAS[lang]
  const w = p.senala
  const plano = useVentana().desde(1024)
  const [activa, setActiva] = useState(null)
  const seccion = useRef(null)
  const cajon = useRef(null)
  const senalar = useCallback((id) => setActiva(id), [])
  const { mover, entrar, salir, fijar } = useSenalar(senalar, cajon)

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

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section ref={seccion} className="c3">
          <Cartel p={p} t={t} lang={lang} className="c3-cabeza" />
          <div className="c3-web" role="group" aria-label={w.ejemplo}>
            {!plano && <p className="c3-barra">{w.ejemploTocar}</p>}
            <div data-demo>{zona('headerPildora')}</div>
            <div data-demo className="c3-foto">
              {zona('textoDestello')}
              {zona('botonCristal')}
            </div>
            <div data-demo className="c3-tramo">{zona('galeriaPaneles')}</div>
          </div>
          {activa
            ? <Suyo key={activa} ref={cajon} t={t} p={p} lang={lang} clave={activa} cerrar={plano ? null : () => setActiva(null)} />
            : plano && <p className="c3-invita">{w.invita}</p>}
          <p role="status" className="sr-only">{activa && SENALADAS[lang][activa].nombre}</p>
        </section>
        <Dentro t={t} lang={lang} />
      </div>
    </div>
  )
}
