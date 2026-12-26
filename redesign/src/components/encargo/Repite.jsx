import { useEffect, useRef, useState } from 'react'
import TresPartes from './TresPartes'
import { useAncho, useEjemplo } from './ejemplos'
import { fechaLarga } from '../../lib/fecha'
import { useVentana } from '../../lib/ventana'

// Tres webs que hizo el mismo agente para tres oficios distintos, y lo que se repite en
// las tres. Se toca una palabra y las tres se van solas hasta ese trozo: no hace falta
// explicar que son la misma, se ve.
export default function Repite({ encargo, paso, cabeza, seguir, siguiente, lang }) {
  const [cual, setCual] = useState(paso.senas[0].id)
  const { h, desde } = useVentana()
  // Los tres trozos y su frase, a la vez en la pantalla de un ordenador.
  const alto = desde(1024) ? Math.max(84, Math.min(158, (h - 590) / 3)) : 132

  return (
    <TresPartes
      cabeza={cabeza}
      pieza={
        <figure className="m-0">
          <div role="group" aria-label={paso[lang].titulo} className="grid grid-cols-4">
            {paso.senas.map((s) => (
              <button
                key={s.id} type="button" aria-pressed={s.id === cual} onClick={() => setCual(s.id)}
                className={`min-h-12 text-sm sm:text-base cursor-pointer border-b-[3px] transition-colors ${s.id === cual ? 'font-bold text-tinta border-tinta' : 'font-medium text-tinta-suave border-linea hover:text-tinta'}`}
              >
                {s[lang].rotulo}
              </button>
            ))}
          </div>
          <p role="status" className="mt-3 min-h-[3.2em] text-base text-tinta text-pretty">
            {paso.senas.find((s) => s.id === cual)[lang].dice}
          </p>
          <div data-demo>
            {paso.webs.map((web) => (
              <Recorte key={web.id} encargo={encargo} web={web} cual={cual} alto={alto} lang={lang} />
            ))}
          </div>
          <figcaption className="mt-3 text-sm text-tinta-suave text-pretty">
            {paso[lang].pie(encargo.probado[0], fechaLarga(encargo.fecha, lang))}
          </figcaption>
        </figure>
      }
      mandos={<button type="button" onClick={seguir} className="boton-1 mt-8 max-sm:w-full">{siguiente}</button>}
    />
  )
}

// Un trozo de una página, por debajo de 1:1 solo lo justo para que quepa lo que se señala.
// La página está entera dentro y es ella la que baja hasta su sitio.
const MINIMO = 440

function Recorte({ encargo, web, cual, alto, lang }) {
  const html = useEjemplo(encargo, lang, web.id)
  const [caja, w] = useAncho()
  const marco = useRef(null)
  const [listo, setListo] = useState(false)
  const visto = useRef(false)
  const ancho = Math.max(MINIMO, w)
  const escala = w / ancho || 1
  const suyo = alto / escala

  useEffect(() => {
    const doc = marco.current?.contentDocument
    const el = listo && doc?.querySelector(`[data-cebo="${cual}"]`)
    if (!el) return
    const { top, height } = el.getBoundingClientRect()
    // Lo que no cabe entero se enseña por arriba, que es donde se reconoce.
    const hueco = Math.max(14, (suyo - height) / 2)
    // La primera vez aparece ya en su sitio; después se ve cómo va.
    const quieto = !visto.current || matchMedia('(prefers-reduced-motion: reduce)').matches
    visto.current = true
    doc.defaultView.scrollTo({ top: doc.defaultView.scrollY + top - hueco, behavior: quieto ? 'instant' : 'smooth' })
  }, [cual, listo, suyo, ancho])

  return (
    <div className="mt-3">
      <p className="mb-1 text-sm font-semibold text-tinta">{web[lang]}</p>
      <div ref={caja} className="relative overflow-hidden bg-white outline outline-1 outline-tinta" style={{ height: alto }}>
        {html && w > 0 && (
          <iframe
            ref={marco} srcDoc={html} title={web[lang]} tabIndex={-1} sandbox="allow-same-origin"
            onLoad={() => setListo(true)}
            style={{ width: ancho, height: suyo, transform: `scale(${escala})` }}
            className="absolute top-0 left-0 max-w-none border-0 bg-white origin-top-left pointer-events-none"
          />
        )}
      </div>
    </div>
  )
}
