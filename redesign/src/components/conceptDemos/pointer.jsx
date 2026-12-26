import { useEffect, useRef, useState } from 'react'
import { textoDe } from './texto'
import { escalaDe } from './escala'

// Demos del grupo "Puntero y micro-interacciones". Todas usan pointer events,
// así que funcionan igual con ratón y con el dedo.

// La pista de cada demo: con ratón se mueve el cursor y con el dedo se arrastra. La
// elige el CSS según el aparato, así que un portátil con pantalla táctil ve la suya.
function Pista({ raton, dedo, ...resto }) {
  return (
    <span {...resto}>
      <span className="cd-raton">{raton}</span>
      <span className="cd-dedo">{dedo}</span>
    </span>
  )
}

// Posición del puntero dentro de la caja, en 0..1. Se escribe con rAF.
function usePuntero(ref, alSalir = { x: 0.5, y: 0.5 }) {
  const [pos, setPos] = useState(alSalir)
  const [dentro, setDentro] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    let ultima = alSalir
    const escribir = () => { raf = 0; setPos(ultima) }
    const pedir = () => { if (!raf) raf = requestAnimationFrame(escribir) }
    const mover = (e) => {
      const r = el.getBoundingClientRect()
      ultima = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
      pedir()
    }
    const entrar = () => setDentro(true)
    const salir = () => { setDentro(false); ultima = alSalir; pedir() }
    el.addEventListener('pointermove', mover, { passive: true })
    el.addEventListener('pointerenter', entrar)
    el.addEventListener('pointerleave', salir)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', mover)
      el.removeEventListener('pointerenter', entrar)
      el.removeEventListener('pointerleave', salir)
    }
  }, [ref])

  return [pos, dentro]
}

export function Tilt3D({ lang }) {
  const t = textoDe(lang)
  const ref = useRef(null)
  const [{ x, y }, dentro] = usePuntero(ref)
  return (
    <div ref={ref} className="cd-box cd-puntero grid place-items-center" style={{ perspective: '700px' }}>
      <div
        className="cd-tilt cd-card w-[130px] h-[86px] grid place-items-center font-bold text-blue-300"
        style={{
          transform: `rotateY(${(x - 0.5) * 26}deg) rotateX(${-(y - 0.5) * 26}deg) scale(${dentro ? 1.05 : 1})`,
          boxShadow: dentro ? '0 14px 30px rgba(0,0,0,.5)' : 'none',
        }}
      >
        3D
      </div>
      <Pista className="cd-hint" raton={t.mueveCursor} dedo={t.arrastraDedo} />
    </div>
  )
}

export function HoverMagnetico({ lang }) {
  const t = textoDe(lang)
  const ref = useRef(null)
  const botonRef = useRef(null)
  const [d, setD] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const caja = ref.current
    const boton = botonRef.current
    if (!caja || !boton) return
    let raf = 0
    let dest = { x: 0, y: 0 }
    const escribir = () => { raf = 0; setD(dest) }
    const pedir = () => { if (!raf) raf = requestAnimationFrame(escribir) }
    const mover = (e) => {
      const r = boton.getBoundingClientRect()
      const dx = e.clientX - r.left - r.width / 2
      const dy = e.clientY - r.top - r.height / 2
      // Solo tira cuando el cursor está cerca: si no, el botón persigue siempre.
      const escala = escalaDe(caja)
      const fuerza = Math.hypot(dx, dy) < 110 * escala ? 0.32 / escala : 0
      dest = { x: dx * fuerza, y: dy * fuerza }
      pedir()
    }
    const salir = () => { dest = { x: 0, y: 0 }; pedir() }
    caja.addEventListener('pointermove', mover, { passive: true })
    caja.addEventListener('pointerleave', salir)
    return () => {
      cancelAnimationFrame(raf)
      caja.removeEventListener('pointermove', mover)
      caja.removeEventListener('pointerleave', salir)
    }
  }, [])

  return (
    <div ref={ref} className="cd-box cd-puntero grid place-items-center">
      <div
        ref={botonRef}
        className="cd-magnet cd-card px-5 py-2.5 font-bold text-blue-300"
        style={{ translate: `${d.x}px ${d.y}px` }}
      >
        {t.acercate}
      </div>
      <span className="cd-hint">{t.botonTeBusca}</span>
    </div>
  )
}

export function CursorLerp({ lang }) {
  const t = textoDe(lang)
  const ref = useRef(null)
  const puntoRef = useRef(null)
  const estelaRef = useRef(null)

  useEffect(() => {
    const caja = ref.current
    const punto = puntoRef.current
    const estela = estelaRef.current
    if (!caja || !punto || !estela) return
    let raf = 0
    // Quietos debajo de la frase hasta que alguien mueve algo: si no se ven, la caja
    // parece vacía y nadie sabe qué tiene que mover.
    let mx = caja.offsetWidth / 2, my = caja.offsetHeight * 0.72, ex = mx, ey = my

    const mover = (e) => {
      const r = caja.getBoundingClientRect()
      const escala = escalaDe(caja)
      mx = (e.clientX - r.left) / escala
      my = (e.clientY - r.top) / escala
      punto.style.transform = `translate(${mx - 11}px, ${my - 11}px)`
    }
    punto.style.transform = `translate(${mx - 11}px, ${my - 11}px)`
    const bucle = () => {
      ex += (mx - ex) * 0.12   // persigue sin llegar nunca del todo
      ey += (my - ey) * 0.12
      estela.style.transform = `translate(${ex - 17}px, ${ey - 17}px)`
      raf = requestAnimationFrame(bucle)
    }
    caja.addEventListener('pointermove', mover, { passive: true })
    raf = requestAnimationFrame(bucle)
    return () => {
      cancelAnimationFrame(raf)
      caja.removeEventListener('pointermove', mover)
    }
  }, [])

  return (
    <div ref={ref} className="cd-box cd-puntero grid justify-items-center pt-9 !content-start cursor-none">
      <span className="font-mono text-[11px] text-zinc-400">{t.circuloTarde}</span>
      <div ref={estelaRef} className="cd-dot left-0 top-0" style={{ width: 34, height: 34, border: '1px solid #60a5fa' }} />
      <div ref={puntoRef} className="cd-dot left-0 top-0" style={{ background: '#60a5fa' }} />
    </div>
  )
}

// Rota: funciona, pero tarda más de un segundo y mientras tanto no dice nada. Quien
// pulsa otra vez porque cree que no ha ido deja el botón como estaba.
export function MicroInteracciones({ lang, roto = false }) {
  const t = textoDe(lang)
  const [me, setMe] = useState(false)
  const [veces, setVeces] = useState(0)
  const relojes = useRef([])
  useEffect(() => () => relojes.current.forEach(clearTimeout), [])

  const pulsar = () => {
    const cambiar = () => setMe((v) => !v)
    if (!roto) return cambiar()
    setVeces((n) => n + 1)
    relojes.current.push(setTimeout(cambiar, 1300))
  }

  return (
    <div className="cd-box grid place-items-center gap-3">
      <button
        className={`cd-card px-4 py-2 font-bold text-blue-300 ${roto ? '' : 'cd-micro'}`}
        onClick={pulsar}
        style={me ? { background: '#2563eb', color: '#fff', borderColor: '#2563eb' } : undefined}
      >
        {me ? t.meGustaOk : t.meGusta}
      </button>
      {roto
        ? <span className="cd-nota">{t.hasPulsado(veces)}</span>
        : <Pista className="cd-nota" raton={t.hoverPulsaSuelta} dedo={t.pulsaSuelta} />}
    </div>
  )
}

export function CursorBlend({ lang }) {
  const t = textoDe(lang)
  const ref = useRef(null)
  const [{ x, y }, dentro] = usePuntero(ref)
  return (
    <div ref={ref} className="cd-box cd-puntero grid place-items-center overflow-hidden cursor-none" style={{ background: '#e4e4e7' }}>
      <div className="font-extrabold text-2xl tracking-tight" style={{ color: '#09090b' }}>{t.invertido}</div>
      {/* left/top en % van sobre la caja; el % de translate iba sobre el propio
          círculo, así que se movía 54px como mucho y no salía de la esquina */}
      <div
        className="cd-dot cd-blend"
        style={{ width: 54, height: 54,
                 left: `${x * 100}%`, top: `${y * 100}%`,
                 transform: 'translate(-50%, -50%)',
                 opacity: dentro ? 1 : 0.35,
                 transition: 'opacity .2s' }}
      />
      <Pista className="cd-hint" style={{ color: '#52525b', textShadow: 'none' }} raton={t.pasaleEncima} dedo={t.arrastraDedo} />
    </div>
  )
}

export function Spotlight({ lang }) {
  const t = textoDe(lang)
  const ref = useRef(null)
  const [{ x, y }, dentro] = usePuntero(ref)
  return (
    <div ref={ref} className="cd-box cd-puntero grid place-items-center">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(180px circle at ${x * 100}% ${y * 100}%, rgba(59,130,246,.42), transparent 65%)`,
          opacity: dentro ? 1 : 0.5,
          transition: 'opacity .25s',
        }}
      />
      <div className="cd-card relative px-5 py-3 font-bold text-blue-200">{t.luzTeSigue}</div>
      <Pista className="cd-hint" raton={t.mueveCursor} dedo={t.arrastraDedo} />
    </div>
  )
}

export const DEMOS = {
  'Tilt 3D': Tilt3D,
  'Hover magnético': HoverMagnetico,
  'Cursor personalizado (lerp)': CursorLerp,
  'Micro-interacciones': MicroInteracciones,
  'Cursor blend': CursorBlend,
  'Spotlight / glow': Spotlight,
}
