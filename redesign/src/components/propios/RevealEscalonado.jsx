import { Children, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useGain } from './movimiento'
import './RevealEscalonado.css'

// Las piezas de un grupo entran una detrás de otra cuando el grupo asoma. Código PROPIO.
//
//   1. Se esconden solo cuando hay JavaScript corriendo (la clase se pone al montar): si el
//      guion no llega, el texto se lee entero.
//   2. Un solo IntersectionObserver para todo el grupo, no uno por pieza.
//   3. Con el teclado, lo que recibe el foco se enseña ya, sin esperar su turno.
//   4. Con el dial de movimiento a cero no se desplazan: solo aparecen.
export default function RevealEscalonado({
  children,
  paso = 0.09,
  recorrido = 26,
  duracion = 0.8,
  repetir = false,
  gain = 1,
  className = '',
}) {
  const g = useGain(gain)
  const raiz = useRef(null)
  const [listo, setListo] = useState(false)
  const [dentro, setDentro] = useState(false)

  // Antes de pintar, para que no se vean un instante y desaparezcan.
  useLayoutEffect(() => {
    if (typeof IntersectionObserver !== 'undefined') setListo(true)
  }, [])

  useEffect(() => {
    const el = raiz.current
    if (!el || !listo) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setDentro(true)
      else if (repetir) setDentro(false)
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [listo, repetir])

  return (
    <div
      ref={raiz}
      className={`re ${listo ? 're-listo' : ''} ${dentro ? 're-dentro' : ''} ${className}`}
      style={{ '--re-paso': `${paso}s`, '--re-recorrido': `${recorrido * g}px`, '--re-dura': `${duracion}s` }}
    >
      {Children.map(children, (hijo, i) => (
        <div className="re-pieza" style={{ '--re-i': i }}>{hijo}</div>
      ))}
    </div>
  )
}
