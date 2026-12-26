import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// Señalar con el ratón sin que se encienda todo lo que hay por el camino: cuenta cuando el
// ratón se para encima o cuando lleva un rato dentro, y mientras va hacia la respuesta ese
// rato no corre. Lo último señalado se queda, y lo que se pulsa se queda un momento pase lo
// que pase.
const PARADO = 90
const DENTRO = 420
const PULSADO = 1400

function lejosDe(el, e) {
  if (!el) return 0
  const r = el.getBoundingClientRect()
  return Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom))
}

export function useSenalar(alSenalar, respuesta) {
  const r = useRef({ reloj: 0, id: null, desde: 0, hasta: 0, lejos: 0 })

  const salir = useCallback(() => { clearTimeout(r.current.reloj); r.current.id = null }, [])
  const fijar = useCallback((id) => {
    salir()
    r.current.hasta = performance.now() + PULSADO
    alSenalar(id)
  }, [salir, alSenalar])
  const mover = useCallback((id, e) => {
    const x = r.current
    const ahora = performance.now()
    if (e.pointerType !== 'mouse' || ahora < x.hasta) return
    const lejos = lejosDe(respuesta?.current, e)
    if (x.id !== id || lejos < x.lejos) { x.id = id; x.desde = ahora }
    x.lejos = lejos
    clearTimeout(x.reloj)
    if (ahora - x.desde > DENTRO) alSenalar(id)
    else x.reloj = setTimeout(() => alSenalar(id), PARADO)
  }, [alSenalar, respuesta])

  useEffect(() => salir, [salir])
  return { mover, salir, fijar }
}

// Dónde está cada cosa del plano, en píxeles desde su esquina. De aquí salen las líneas.
export function useMedidas(depende) {
  const plano = useRef(null)
  const nodos = useRef(new Map())
  const [medidas, setMedidas] = useState({})

  const medir = useCallback(() => {
    const p = plano.current?.getBoundingClientRect()
    if (!p) return
    setMedidas(Object.fromEntries([...nodos.current].map(([clave, el]) => {
      const r = el.getBoundingClientRect()
      return [clave, { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height, der: r.right - p.left, bajo: r.bottom - p.top }]
    })))
  }, [])

  const mira = useRef(null)
  useLayoutEffect(() => {
    medir()
    mira.current = new ResizeObserver(medir)
    mira.current.observe(plano.current)
    for (const el of nodos.current.values()) mira.current.observe(el)
    document.fonts?.ready.then(medir)
    return () => mira.current.disconnect()
  }, [medir, depende])

  const nodo = useCallback((clave) => (el) => {
    if (el) nodos.current.set(clave, el)
    else nodos.current.delete(clave)
  }, [])

  return { plano, nodo, medidas }
}

const medio = (v) => Math.round(v) + 0.5
const entre = (min, v, max) => Math.max(min, Math.min(v, max))
const AIRE = 9

// La línea que va de la tarjeta a lo señalado. Sale por el lado que le pilla de frente y, si
// no están uno encima del otro, da la vuelta por el hueco que hay entre los dos.
export function camino(lado, c, z) {
  if (!c || !z) return null
  if (lado === 'izquierda') return `M${c.x} ${medio(entre(c.y + 14, z.y + z.h / 2, c.bajo - 14))} H${z.der + AIRE}`
  if (lado === 'derecha') return `M${c.der} ${medio(entre(c.y + 14, z.y + z.h / 2, c.bajo - 14))} H${z.x - AIRE}`

  const [sale, llega] = lado === 'arriba' ? [c.y, z.bajo + AIRE] : [c.bajo, z.y - AIRE]
  const desde = Math.max(c.x + 14, z.x)
  const hasta = Math.min(c.der - 14, z.der)
  if (desde <= hasta) return `M${medio(entre(desde, z.x + z.w / 2, hasta))} ${sale} V${llega}`
  const x = medio(z.x > c.der ? c.der - 14 : c.x + 14)
  return `M${x} ${sale} V${medio((sale + llega) / 2)} H${medio(z.x + z.w / 2)} V${llega}`
}
