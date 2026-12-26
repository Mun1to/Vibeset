import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MoveHorizontal } from 'lucide-react'
import Cara from './Cara'
import { CARAS } from '../../data/caras'
import { rutaDe } from '../../lib/rutas'

// Cara 2. Dos webs de verdad, hechas por la misma IA el mismo día, a pantalla completa y
// partidas por una ola que se arrastra. El titular va debajo, en la lámina.
const WEBS = import.meta.glob('../../data/ejemplos/ola-*.html', { query: '?raw', import: 'default' })

function useWebs(lang) {
  const [webs, setWebs] = useState(null)
  useEffect(() => {
    let vivo = true
    Promise.all(['antes', 'despues'].map((n) => WEBS[`../../data/ejemplos/ola-${n}-${lang}.html`]())).then((w) => { if (vivo) setWebs(w) })
    return () => { vivo = false }
  }, [lang])
  return webs
}

// La ola: de arriba abajo, con más curva cuanto más deprisa se mueve.
const curva = (x, W, H, a, fase) => {
  const n = 28
  let d = ''
  for (let i = 0; i <= n; i++) {
    const y = (i / n) * H
    const px = Math.max(-40, Math.min(W + 40, x + Math.sin(i / n * Math.PI * 2.6 + fase) * a))
    d += `${i ? 'L' : 'M'}${px.toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

export default function Ola({ t, lang }) {
  const c = CARAS[lang]
  const webs = useWebs(lang)
  const escena = useRef(null)
  const capa = useRef(null)
  const linea = useRef(null)
  const tope = useRef(null)
  const mando = useRef(null)
  const mover = useRef(() => {})

  useEffect(() => {
    const caja = escena.current
    const calma = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = caja.clientWidth
    let H = caja.clientHeight
    let meta = 0.5
    const ancha = W >= 768
    // En un teléfono dos medias webs no se leen: se ve la de siempre y la ola trae la buena.
    let x = calma ? (ancha ? 0.5 : 0) : ancha ? 0.12 : 1.05
    let v = 0
    let fase = 0
    let vivo = 0
    let cogida = false

    // Las dos páginas, enteras y centradas: con sitio, como en un ordenador; si no, como en un
    // teléfono. Lo que sobra a los lados es del color de cada una.
    const encaja = () => {
      const alto = H - 84
      const s = W >= 768 ? alto / 700 : 0.74
      caja.style.setProperty('--pw', `${W >= 768 ? 1280 : W / s}px`)
      caja.style.setProperty('--ph', `${alto / s}px`)
      caja.style.setProperty('--s', s)
    }
    const pinta = () => {
      const a = Math.min(W * 0.05, 46) + Math.min(60, Math.abs(v) * W * 1.4)
      const d = curva(x * W, W, H, a, fase)
      caja.dataset.lado = x > 0.5 ? 'izq' : 'der'
      linea.current.setAttribute('d', d)
      capa.current.style.clipPath = `path('${d} L${W + 80} ${H} L${W + 80} 0 Z')`
      const en = x * W + Math.sin(0.55 * Math.PI * 2.6 + fase) * a
      tope.current.style.transform = `translate(${Math.max(30, Math.min(W - 30, en)).toFixed(1)}px, ${(H * 0.55).toFixed(1)}px) translate(-50%, -50%)`
    }
    const paso = () => {
      v = (v + (meta - x) * 0.018) * 0.87
      x += v
      fase += Math.abs(v) * 9
      pinta()
      vivo = Math.abs(v) + Math.abs(meta - x) > 0.0004 ? requestAnimationFrame(paso) : 0
    }
    const ir = (n) => { meta = Math.max(0, Math.min(1, n)); mando.current.value = Math.round(meta * 100); if (!vivo) vivo = requestAnimationFrame(paso) }
    mover.current = ir
    const con = (e) => ir((e.clientX - caja.getBoundingClientRect().left) / W)
    const baja = (e) => { cogida = true; con(e) }
    const mueve = (e) => { if (e.pointerType === 'mouse' || cogida) { clearTimeout(entra); con(e) } }
    const suelta = () => { cogida = false }
    const mide = new ResizeObserver(() => { W = caja.clientWidth; H = caja.clientHeight; encaja(); pinta() })
    mide.observe(caja)
    caja.addEventListener('pointerdown', baja)
    caja.addEventListener('pointermove', mueve)
    window.addEventListener('pointerup', suelta)
    window.addEventListener('pointercancel', suelta)
    encaja()
    pinta()
    const entra = setTimeout(() => ir(ancha ? 0.5 : 0), ancha || calma ? 0 : 1500)
    return () => {
      clearTimeout(entra)
      cancelAnimationFrame(vivo)
      mide.disconnect()
      caja.removeEventListener('pointerdown', baja)
      caja.removeEventListener('pointermove', mueve)
      window.removeEventListener('pointerup', suelta)
      window.removeEventListener('pointercancel', suelta)
    }
  }, [])

  return (
    <Cara nombre="ola" t={t} lang={lang}>
      <section ref={escena} className="ol-escena">
        <div aria-hidden="true" className="ol-web ol-mala">{webs && <iframe srcDoc={webs[0]} title="" tabIndex={-1} sandbox="" />}</div>
        <div aria-hidden="true" ref={capa} className="ol-web ol-buena">{webs && <iframe srcDoc={webs[1]} title="" tabIndex={-1} sandbox="" />}</div>
        <svg aria-hidden="true" className="ol-linea"><path ref={linea} /></svg>
        <span aria-hidden="true" ref={tope} className="ol-tope"><MoveHorizontal size={26} strokeWidth={2.6} /></span>
        <p className="ol-dicho ol-izq">{c.ola.antes}</p>
        <p className="ol-dicho ol-der">{c.ola.despues}</p>
        <input ref={mando} type="range" min={0} max={100} defaultValue={50} aria-label={c.ola.mando} onChange={(e) => mover.current(e.target.value / 100)} className="ol-mando" />
      </section>
      <section className="ol-lamina">
        <h1>{c.ola.titulo}</h1>
        <Link to={rutaDe('guia', 'first-link', lang)} className="ca-boton">{c.empezar}</Link>
      </section>
    </Cara>
  )
}
