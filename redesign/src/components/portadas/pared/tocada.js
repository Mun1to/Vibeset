import { useEffect, useRef, useState } from 'react'

// Las demos pesan, así que se traen cuando el ratón entra en la pared y no antes.
export const traerDemos = () => import('./DemoPieza')

// Cuál de todas las fichas de la pared está tocada. Solo una, y por tanto una sola demo viva.
//
// El ratón la toca si se para un momento encima, no con cruzarla: quien baja por la página
// pasa por varias. Y al irse queda un rato, para que se pueda ir y volver.
const AL_ENTRAR = 140
const AL_SALIR = 400

// `pulsada` es que se ha pulsado de verdad, no solo pasado por encima: hasta entonces las que
// llevan su propio scroll se ven en marcha, pero la rueda sigue moviendo la página.
const NINGUNA = { id: null, viva: false, pulsada: false }

// La que se pulsa se apunta en esta entrada del historial: al volver de su ficha sigue abierta.
const apuntada = () => window.history.state?.pieza
const apuntar = (pieza) => { if (apuntada() !== pieza) window.history.replaceState({ ...window.history.state, pieza }, '') }

// Dónde está el ratón. Con la rueda, la página pasa por debajo de un ratón quieto y el
// navegador avisa igual que si se moviera: si no se mira que haya cambiado de sitio, las
// piezas se van encendiendo solas al bajar.
const raton = { x: 0, y: 0 }
export const seMueve = (e) => e.pointerType === 'mouse' && (e.clientX !== raton.x || e.clientY !== raton.y)

export function useTocada() {
  const [estado, setEstado] = useState(() => (apuntada() ? { id: apuntada(), viva: true, pulsada: true } : NINGUNA))
  const espera = useRef({})
  useEffect(() => {
    const seguir = (e) => { raton.x = e.clientX; raton.y = e.clientY }
    window.addEventListener('pointermove', seguir, { passive: true })
    return () => { window.removeEventListener('pointermove', seguir); clearTimeout(espera.current.reloj); espera.current = {} }
  }, [])

  const [acciones] = useState(() => {
    // Lo que ya está pedido sigue contando: el ratón avisa con cada píxel que se mueve.
    const luego = (clave, ms, que) => {
      if (espera.current.clave === clave) return
      clearTimeout(espera.current.reloj)
      espera.current = { clave, reloj: setTimeout(() => { espera.current = {}; que() }, ms) }
    }
    return {
      tocar: (id, viva, ms = AL_ENTRAR) => luego(`toca ${id}`, ms, () => {
        if (apuntada() !== id) apuntar(undefined)
        setEstado((e) => (e.id === id && (e.viva || !viva) ? e : { id, viva, pulsada: false }))
      }),
      soltar: (id) => luego(`suelta ${id}`, AL_SALIR, () => {
        if (apuntada() === id) apuntar(undefined)
        setEstado((e) => (e.id === id ? NINGUNA : e))
      }),
      pulsar: (id) => { clearTimeout(espera.current.reloj); espera.current = {}; apuntar(id); setEstado({ id, viva: true, pulsada: true }) },
    }
  })
  return [estado, acciones]
}
