import { useEffect, useRef } from 'react'
import { AGENTES } from '../../data/portada'

// Una cinta curva con los agentes. No va sola: la mueve quien baja la página.
const OLA = 'M-80 118 C 300 20 560 20 860 84 S 1400 150 1680 40'
export default function Cinta({ titulo }) {
  const caja = useRef(null)
  const texto = useRef(null)
  useEffect(() => {
    let pide = 0
    const mover = () => { pide = 0; texto.current?.setAttribute('startOffset', `${-60 - (1 - caja.current.getBoundingClientRect().top / innerHeight) * 420}`) }
    const alBajar = () => { pide ||= requestAnimationFrame(mover) }
    mover()
    addEventListener('scroll', alBajar, { passive: true })
    return () => { removeEventListener('scroll', alBajar); cancelAnimationFrame(pide) }
  }, [])
  const fila = `${AGENTES.join('   ·   ')}   ·   `
  return (
    <section ref={caja} className="po-cinta" aria-label={`${titulo}: ${AGENTES.join(', ')}`}>
      <h2>{titulo}</h2>
      <svg viewBox="0 0 1600 180" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <path d={OLA} className="po-banda" />
        <path id="po-ola" d={OLA} fill="none" transform="translate(0 11)" />
        <text><textPath ref={texto} href="#po-ola" startOffset="-60">{fila.repeat(4)}</textPath></text>
      </svg>
    </section>
  )
}
