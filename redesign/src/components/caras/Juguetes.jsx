import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Cara from './Cara'
import { objeto } from './objetos'
import { CARAS } from '../../data/caras'
import { rutaDe } from '../../lib/rutas'

// Cara 1. Una caja de juguetes: lo que se usa para hacer una web, en blando y suelto. Se
// aparta al pasar, se agarra, se lanza y vuelve a su sitio. En reposo no se mueve nada.
//
// Cada uno: x e y en tanto por ciento de la pantalla, ancho en la unidad de abajo y giro. La
// segunda terna es la del teléfono.
const COSAS = [
  ['ventana', 14, 32, 25, -6, 24, 21, 40],
  ['corazon', 85, 28, 18, 10, 80, 21, 30],
  ['boton', 86, 72, 22, -4, 73, 81, 42],
  ['interruptor', 11, 72, 18, -8, 24, 78, 36],
  ['bombilla', 27, 75, 11, -14, 0, 0, 0],
  ['bocadillo', 70, 77, 12, 6, 0, 0, 0],
]
export default function Juguetes({ t, lang }) {
  const c = CARAS[lang]
  const escena = useRef(null)

  useEffect(() => {
    const caja = escena.current
    const nodos = [...caja.querySelectorAll('.ju')]
    const calma = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.25 : 1
    const cosas = nodos.map((el, i) => ({ el, x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, s: calma < 1 ? 1 : 0, vs: 0, sale: performance.now() + 90 * i }))
    const raton = { x: -9999, y: -9999 }
    let mano = null
    let vivo = 0
    let antes = 0

    const paso = (ahora) => {
      const dt = Math.min(2, (ahora - antes) / 16.7 || 1)
      antes = ahora
      let quieto = true
      for (const k of cosas) {
        const { el } = k
        if (mano?.k !== k) {
          let fx = -k.x * 0.035
          let fy = -k.y * 0.035
          const dx = el.offsetLeft + k.x - raton.x
          const dy = el.offsetTop + k.y - raton.y
          const d = Math.hypot(dx, dy) || 1
          const radio = el.offsetWidth * 0.95
          if (d < radio && !mano) { const f = (1 - d / radio) * 3.4 * calma; fx += (dx / d) * f; fy += (dy / d) * f }
          k.vx = (k.vx + fx * dt) * 0.88 ** dt
          k.vy = (k.vy + fy * dt) * 0.88 ** dt
          k.x += k.vx * dt
          k.y += k.vy * dt
        }
        k.vr = (k.vr + (k.vx * 0.5 - k.r) * 0.09 * dt) * 0.82 ** dt
        k.r += k.vr * dt
        const meta = ahora < k.sale ? 0 : mano?.k === k ? 1.08 : 1
        k.vs = (k.vs + (meta - k.s) * 0.12 * dt) * 0.74 ** dt
        k.s += k.vs * dt
        el.style.transform = `translate(-50%, -50%) translate3d(${k.x.toFixed(1)}px, ${k.y.toFixed(1)}px, 0) rotate(${k.r.toFixed(2)}deg) scale(${k.s.toFixed(3)})`
        if (Math.abs(k.vx) + Math.abs(k.vy) + Math.abs(k.vr) > 0.03 || Math.abs(k.s - meta) + Math.abs(k.vs) > 0.002 || ahora < k.sale) quieto = false
      }
      vivo = quieto && !mano ? 0 : requestAnimationFrame(paso)
    }
    const despierta = () => { if (!vivo) { antes = performance.now(); vivo = requestAnimationFrame(paso) } }

    const donde = (e) => { const r = caja.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
    const mueve = (e) => {
      const [x, y] = donde(e)
      if (mano?.id === e.pointerId) {
        const { k } = mano
        const nx = mano.x0 + x - mano.px
        const ny = mano.y0 + y - mano.py
        k.vx = k.vx * 0.5 + (nx - k.x) * 0.5
        k.vy = k.vy * 0.5 + (ny - k.y) * 0.5
        k.x = nx
        k.y = ny
      }
      if (e.pointerType === 'mouse') { raton.x = x; raton.y = y }
      despierta()
    }
    const baja = (e) => {
      const el = e.target.closest('.ju')
      if (!el) return
      const k = cosas[nodos.indexOf(el)]
      const [px, py] = donde(e)
      mano = { k, id: e.pointerId, px, py, x0: k.x, y0: k.y }
      k.vs -= 0.09
      el.setPointerCapture(e.pointerId)
      despierta()
    }
    const suelta = () => { mano = null; despierta() }
    const fuera = () => { raton.x = -9999; despierta() }
    caja.addEventListener('pointermove', mueve)
    caja.addEventListener('pointerdown', baja)
    caja.addEventListener('pointerleave', fuera)
    window.addEventListener('pointerup', suelta)
    window.addEventListener('pointercancel', suelta)
    despierta()
    return () => {
      cancelAnimationFrame(vivo)
      caja.removeEventListener('pointermove', mueve)
      caja.removeEventListener('pointerdown', baja)
      caja.removeEventListener('pointerleave', fuera)
      window.removeEventListener('pointerup', suelta)
      window.removeEventListener('pointercancel', suelta)
    }
  }, [])

  return (
    <Cara nombre="juguetes" t={t} lang={lang}>
      <section ref={escena} className="ju-escena">
        <div className="ju-centro">
          <h1>{c.juguetes.titulo}</h1>
          <p>{c.juguetes.linea}</p>
          <Link to={rutaDe('guia', 'first-link', lang)} className="ca-boton">{c.empezar}</Link>
        </div>
        {COSAS.map(([cosa, x, y, w, giro, mx, my, mw]) => (
          <span key={cosa} aria-hidden="true" className="ju" style={{ '--x': `${x}%`, '--y': `${y}%`, '--w': w, '--mx': `${mx}%`, '--my': `${my}%`, '--mw': mw, '--giro': `${giro}deg` }}>
            <img src={objeto(cosa)} alt="" draggable={false} />
          </span>
        ))}
      </section>
    </Cara>
  )
}
