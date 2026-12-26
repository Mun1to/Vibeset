import { useEffect, useState } from 'react'
import { Cota } from '../Plano'
import Texto from '../Texto'
import { fechaLarga } from '../../lib/fecha'
import { useVentana } from '../../lib/ventana'
import './skill.css'

const PAGINAS = import.meta.glob('../../data/respuestas/planes-*-0.html', { query: '?raw', import: 'default' })

const ANCHO = 390

// Lo que contestó, partido en sus párrafos y en sus puntos numerados. No se cambia ni una
// palabra: cada punto trae lo que pasa, por qué y el arreglo, y aquí va una frase por línea.
function partes(texto) {
  return texto.split('\n\n').map((parrafo) => {
    const n = /^(\d+)\. ([^]*)$/.exec(parrafo)
    if (!n) return { texto: parrafo }
    const [, que, resto] = /^(\*\*.*?\*\*,?[^`]*`[^`]*`\.) ([^]*)$/.exec(n[2])
    const corte = resto.search(/\*\*(Arreglo|Fix):\*\*/)
    const porque = resto.slice(0, corte).trim().split(/(?<=\.) (?=[A-ZÁÉÍÓÚ`])/)
    return { numero: n[1], que, sigue: [...porque, resto.slice(corte)] }
  })
}

// Dónde está, en la página revisada, lo que señala cada punto.
const SENALA = {
  celda: (doc) => doc.querySelector('th').getBoundingClientRect(),
  corte: (doc) => {
    const t = doc.querySelector('table').getBoundingClientRect()
    const der = doc.querySelector('table').parentElement.getBoundingClientRect().right
    return new DOMRect(der - 26, t.top, 26, t.height)
  },
  nota: (doc) => [...doc.querySelectorAll('p')].at(-1).getBoundingClientRect(),
}

// La página que revisó, a 390 píxeles, con una línea por punto que sale a su número.
function Revisada({ html, senala, cual, poner, t }) {
  const [geo, setGeo] = useState({ alto: 0, cajas: [] })
  const { w } = useVentana()
  // En el ordenador se ve entera; en un móvil, hasta donde se ven los dos fallos gordos.
  const s = w < 640 ? (w - 2 * (w < 380 ? 16 : 24) - 52) / ANCHO : w < 1536 ? 0.86 : 1
  const alto = w < 640 ? Math.min(400, geo.alto * s) : geo.alto * s
  return (
    <figure className="sk-pagina">
      <div className="sk-hoja" style={{ width: ANCHO * s, height: alto || 400 }}>
        <div className="sk-recorte">
          <iframe
            title={t.skillPagina}
            srcDoc={html}
            sandbox="allow-same-origin"
            tabIndex={-1}
            scrolling="no"
            style={{ width: ANCHO, height: geo.alto || 900, transform: `scale(${s})` }}
            onLoad={(e) => {
              const doc = e.currentTarget.contentDocument
              setGeo({
                alto: Math.ceil(doc.body.getBoundingClientRect().bottom),
                cajas: senala.map((s) => SENALA[s](doc)),
              })
            }}
          />
        </div>
        {geo.cajas.map((c, i) => {
          if (c.top * s > alto - 20) return null
          const derecha = c.left > ANCHO / 2
          return (
            <div
              key={senala[i]}
              data-activo={cual === i || undefined}
              className={`sk-marca ${derecha ? 'sk-marca-der' : ''}`}
              style={{ left: c.left * s, top: c.top * s, width: c.width * s, height: Math.min(c.height * s, alto - c.top * s), '--fuera': `${(derecha ? ANCHO - c.right : c.left) * s}px` }}
              onPointerEnter={() => poner(i)}
              onPointerLeave={() => poner(null)}
            >
              <span aria-hidden="true">{i + 1}</span>
            </div>
          )
        })}
      </div>
      <figcaption><Cota>{t.skillAncho(ANCHO)}</Cota></figcaption>
    </figure>
  )
}

// Un uso de verdad: lo que se escribe, lo que contesta y la página de la que habla.
export default function EjemploSkill({ ejemplo, lang, t }) {
  const [html, setHtml] = useState(null)
  const [cual, poner] = useState(null)
  const { pagina, senala } = ejemplo
  const { escribes, contesta } = ejemplo[lang]

  useEffect(() => {
    let vivo = true
    PAGINAS[`../../data/respuestas/${pagina}-${lang}-0.html`]?.().then((h) => vivo && setHtml(h))
    return () => { vivo = false }
  }, [pagina, lang])

  let punto = -1
  return (
    <section className="sk-ejemplo">
      <div className="sk-escribes">
        <h2>{t.skillEscribes}</h2>
        <p className="font-mono"><span aria-hidden="true">&gt; </span>{escribes}</p>
      </div>

      {html && <Revisada html={html} senala={senala} cual={cual} poner={poner} t={t} />}

      <div className="sk-contesta">
        <h2>{t.skillContesta}</h2>
        {partes(contesta).map((p) => {
          if (!p.numero) return <p key={p.texto} className="sk-suelto"><Texto texto={p.texto} /></p>
          const i = ++punto
          return (
            <div
              key={p.numero}
              className="sk-punto"
              data-activo={cual === i || undefined}
              onPointerEnter={() => poner(i)}
              onPointerLeave={() => poner(null)}
            >
              <span className="sk-numero">{p.numero}.</span>
              <div>
                <p className="sk-que"><Texto texto={p.que} /></p>
                {p.sigue.map((frase) => <p key={frase}><Texto texto={frase} /></p>)}
              </div>
            </div>
          )
        })}
        <p className="sk-quien">{t.skillQuien(ejemplo.modelo, fechaLarga(ejemplo.fecha, lang))}</p>
      </div>
    </section>
  )
}
