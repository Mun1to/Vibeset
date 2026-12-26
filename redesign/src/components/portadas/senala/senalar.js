import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// Señalar con el ratón sin que se encienda todo lo que hay por el camino: cuenta cuando el
// ratón se para encima o cuando lleva un rato dentro, y mientras va hacia la respuesta ese
// rato no corre. Lo último señalado se queda, y lo que se pulsa se queda un momento pase lo
// que pase. Lo que se cierra con el ratón encima no vuelve a encenderse hasta salir y entrar.
const PARADO = 90
const DENTRO = 420
const PULSADO = 1400

function lejosDe(el, e) {
  if (!el) return 0
  const r = el.getBoundingClientRect()
  return Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom))
}

export function useSenalar(alSenalar, respuesta) {
  const r = useRef({ reloj: 0, id: null, desde: 0, hasta: 0, lejos: 0, callada: null })

  const salir = useCallback(() => { clearTimeout(r.current.reloj); r.current.id = null }, [])
  const entrar = useCallback(() => { r.current.callada = null }, [])
  const callar = useCallback((id) => { salir(); r.current.callada = id }, [salir])
  const fijar = useCallback((id) => {
    salir()
    r.current.hasta = performance.now() + PULSADO
    alSenalar(id)
  }, [salir, alSenalar])
  const mover = useCallback((id, e) => {
    const x = r.current
    const ahora = performance.now()
    if (e.pointerType !== 'mouse' || ahora < x.hasta || x.callada === id) return
    const lejos = lejosDe(respuesta?.current, e)
    if (x.id !== id || lejos < x.lejos) { x.id = id; x.desde = ahora }
    x.lejos = lejos
    clearTimeout(x.reloj)
    if (ahora - x.desde > DENTRO) alSenalar(id)
    else x.reloj = setTimeout(() => alSenalar(id), PARADO)
  }, [alSenalar, respuesta])

  useEffect(() => salir, [salir])
  return { mover, entrar, salir, fijar, callar }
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
      return [clave, { x: r.left - p.left, y: r.top - p.top, h: r.height, bajo: r.bottom - p.top }]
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
