import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Cara from './Cara'
import { objeto } from './objetos'
import { CARAS } from '../../data/caras'
import { rutaDe } from '../../lib/rutas'

// Cara 3. Alguien que te pregunta qué quieres hacer y tres puertas grandes. Mira a donde
// miras tú, y al acercarte a una puerta dice qué hay detrás.
const PUERTAS = [
  ['web', 'ventana', (l) => rutaDe('guia', 'first-link', l)],
  ['copiar', 'corazon', (l) => rutaDe('components', null, l)],
  ['mirar', 'lupa', (l) => rutaDe('guia', 'check', l)],
]

export default function Amigo({ t, lang }) {
  const c = CARAS[lang].amigo
  const [cual, setCual] = useState(null)
  const bicho = useRef(null)

  useEffect(() => {
    const el = bicho.current
    const mira = (e) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.45)
      const d = Math.hypot(dx, dy) || 1
      const f = Math.min(1, d / 260)
      el.style.setProperty('--mx', (dx / d * f).toFixed(3))
      el.style.setProperty('--my', (dy / d * f).toFixed(3))
    }
    window.addEventListener('pointermove', mira)
    return () => window.removeEventListener('pointermove', mira)
  }, [])

  return (
    <Cara nombre="amigo" t={t} lang={lang}>
      <section className="am-escena">
        <h1>{c.titulo}</h1>
        <div className="am-medio">
          <div ref={bicho} aria-hidden="true" className={`am-bicho${cual ? ' am-contento' : ''}`}>
            <img src={objeto('cuerpo')} alt="" />
            <span className="am-ojo"><i /></span>
            <span className="am-ojo am-otro"><i /></span>
            <span className="am-boca" />
          </div>
          <p key={cual ?? 'hola'} className="am-dice">{cual ? c.puertas[cual][1] : c.saluda}</p>
        </div>
        <div className="am-puertas" onPointerLeave={() => setCual(null)}>
          {PUERTAS.map(([id, foto, ruta]) => (
            <Link key={id} to={ruta(lang)} className={`am-puerta am-${id}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setCual(id)} onFocus={() => setCual(id)} onBlur={() => setCual(null)}>
              <img src={objeto(foto)} alt="" />
              <span>{c.puertas[id][0]}</span>
            </Link>
          ))}
        </div>
      </section>
    </Cara>
  )
}
