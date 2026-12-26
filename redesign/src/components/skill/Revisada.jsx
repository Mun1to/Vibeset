import { useEffect, useState } from 'react'
import { Cota } from '../Plano'
import './skill.css'

const PAGINAS = import.meta.glob('../../data/respuestas/planes-*-0.html', { query: '?raw', import: 'default' })

const ANCHO = 390

// Dónde está, en la página revisada, lo que señala cada punto de la respuesta.
const SENALA = {
  celda: (doc) => doc.querySelector('th').getBoundingClientRect(),
  corte: (doc) => {
    const t = doc.querySelector('table').getBoundingClientRect()
    const der = doc.querySelector('table').parentElement.getBoundingClientRect().right
    return new DOMRect(der - 26, t.top, 26, t.height)
  },
  nota: (doc) => [...doc.querySelectorAll('p')].at(-1).getBoundingClientRect(),
}

// La página que revisó la skill, a 390 píxeles, con una línea por punto que sale a su número.
// `escala` es a cuánto se ve y `tope`, hasta qué alto se enseña.
export default function Revisada({ ejemplo, lang, escala: s, tope = Infinity, cual, poner, titulo, cota }) {
  const { pagina, senala } = ejemplo
  const [html, setHtml] = useState(null)
  const [geo, setGeo] = useState({ alto: 0, cajas: [] })

  useEffect(() => {
    let vivo = true
    PAGINAS[`../../data/respuestas/${pagina}-${lang}-0.html`]?.().then((h) => vivo && setHtml(h))
    return () => { vivo = false }
  }, [pagina, lang])

  if (!html) return null
  const alto = Math.min(tope, geo.alto * s)
  return (
    <figure className="sk-pagina">
      <div className="sk-hoja" style={{ width: ANCHO * s, height: alto || Math.min(tope, 400) }}>
        <div className="sk-recorte">
          <iframe
            title={titulo}
            srcDoc={html}
            sandbox="allow-same-origin"
            tabIndex={-1}
            scrolling="no"
            style={{ width: ANCHO, height: geo.alto || 900, transform: `scale(${s})` }}
            onLoad={(e) => {
              const doc = e.currentTarget.contentDocument
              setGeo({
                alto: Math.ceil(doc.body.getBoundingClientRect().bottom),
                cajas: senala.map((x) => SENALA[x](doc)),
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
              onPointerEnter={() => poner?.(i)}
              onPointerLeave={() => poner?.(null)}
            >
              <span aria-hidden="true">{i + 1}</span>
            </div>
          )
        })}
      </div>
      <figcaption><Cota>{cota(ANCHO)}</Cota></figcaption>
    </figure>
  )
}
