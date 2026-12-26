import { useLayoutEffect, useRef, useState } from 'react'
import Parte from './piezas'
import Suyo from './Suyo'
import { useSenalar } from './senalar'
import { SENALADAS } from '../../../lib/senaladas'

// En ordenador: la web en medio y los nombres a los lados, cada uno a la altura de su parte y
// con su línea hasta ella. Siempre hay una señalada, así que se ve de entrada qué pasa.
const LADOS = { izq: ['botonCristal', 'galeriaPaneles'], der: ['tarjetaHolo', 'acordeonFaq'] }

export default function EnPlano({ t, p, lang }) {
  const w = p.senala
  const [activa, setActiva] = useState('acordeonFaq')
  const [altos, setAltos] = useState({})
  const plano = useRef(null)
  const suyo = useRef(null)
  const { mover, entrar, salir, fijar } = useSenalar(setActiva, suyo)

  // A qué altura sale la línea de cada parte y cuánto le falta para llegar a ella. La de abajo
  // baja lo que haga falta para que a la de arriba le quepa lo suyo.
  useLayoutEffect(() => {
    const medir = () => {
      const marco = plano.current.getBoundingClientRect()
      const web = plano.current.querySelector('.c3-web').getBoundingClientRect()
      const aire = window.innerHeight < 800 ? 142 : 222
      setAltos(Object.fromEntries(Object.entries(LADOS).flatMap(([lado, ids]) => {
        let antes = -aire
        return ids.map((id) => {
          const r = plano.current.querySelector(`[data-parte="${id}"]`).getBoundingClientRect()
          const abajo = Math.min(r.bottom, marco.bottom) - marco.top - 12
          const y = Math.round(Math.min(Math.max(r.top - marco.top + Math.min(r.height / 2, 44), antes + aire), abajo))
          antes = y
          return [[id, { y, entra: Math.round(lado === 'izq' ? r.left - web.left : web.right - r.right) }]]
        }).flat()
      })))
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(plano.current)
    document.fonts?.ready.then(medir)
    return () => ro.disconnect()
  }, [lang])

  const zona = (id) => (
    <div
      data-demo
      data-parte={id}
      className={`c3-parte c3-${id} ${activa === id ? 'c3-senalada' : ''}`}
      onPointerEnter={entrar}
      onPointerMove={(e) => mover(id, e)}
      onPointerLeave={salir}
      onClick={() => fijar(id)}
      onFocus={(e) => e.target.matches(':focus-visible') && fijar(id)}
    >
      <Parte id={id} w={w.web} lang={lang} abierta={0} />
    </div>
  )

  const nombres = (lado) => LADOS[lado].map((id) => altos[id] && (
    <div
      key={id}
      ref={activa === id ? suyo : null}
      className={`c3-nombre c3-al-${lado} ${activa === id ? 'c3-dicho' : ''}`}
      style={{ top: altos[id].y, '--entra': `${altos[id].entra}px` }}
    >
      <button type="button" aria-pressed={activa === id} onClick={() => fijar(id)} onPointerEnter={(e) => e.pointerType === 'mouse' && fijar(id)}>
        {SENALADAS[lang][id].nombre}
      </button>
      {activa === id && <Suyo t={t} p={p} lang={lang} clave={id} />}
    </div>
  ))

  return (
    <div ref={plano} className="c3-plano">
      {nombres('izq')}
      <div className="c3-web" role="group" aria-label={w.ejemplo}>
        <p className="c3-barra">{w.ejemplo}</p>
        <div className="c3-dentro">
          <div data-demo className="c3-saludo">
            <Parte id="textoDestello" w={w.web} />
            {zona('botonCristal')}
          </div>
          {zona('tarjetaHolo')}
          {zona('galeriaPaneles')}
          {zona('acordeonFaq')}
        </div>
      </div>
      {nombres('der')}
    </div>
  )
}
