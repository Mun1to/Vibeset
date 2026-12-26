import { useCallback, useEffect, useRef, useState } from 'react'
import Franja from './Franja'
import Parte from './piezas'
import { useSenalar } from './senalar'
import { Encuadre, Nudos } from '../../Plano'
import { PORTADAS } from '../../../data/portadas'
import { useVentana } from '../../../lib/ventana'

export default function EnPlano({ lang, cabeza, children }) {
  const p = PORTADAS[lang]
  const w = p.senala
  // Con la primera pregunta abierta se entiende antes lo que es, si hay sitio para ella.
  const abierta = useVentana().alta(860) ? 0 : null

  const [activa, setActiva] = useState(null)
  const web = useRef(null)
  const respuesta = useRef(null)
  const volviendo = useRef(false)
  const { mover, entrar, salir, fijar, callar } = useSenalar(setActiva, respuesta)

  const cerrar = useCallback(() => {
    // Con el teclado, al cerrar se vuelve a la parte de la que se venía, sin abrirla otra vez.
    if (respuesta.current?.contains(document.activeElement)) {
      volviendo.current = true
      web.current.querySelector('.p3-senalada .p3-pregunta')?.focus({ preventScroll: true })
      volviendo.current = false
    }
    callar(activa)
    setActiva(null)
  }, [activa, callar])

  // Se quita con Escape y pulsando en cualquier otro sitio.
  useEffect(() => {
    if (!activa) return undefined
    const tecla = (e) => { if (e.key === 'Escape') cerrar() }
    const fuera = (e) => { if (!e.target.closest('.p3-zona, .p3-franja')) cerrar() }
    document.addEventListener('keydown', tecla)
    document.addEventListener('pointerdown', fuera)
    return () => { document.removeEventListener('keydown', tecla); document.removeEventListener('pointerdown', fuera) }
  }, [activa, cerrar])

  // La respuesta se pinta en medio de la web, pero con el tabulador va detrás de la parte de la
  // que habla: al salir de ella se sigue por donde se iba.
  const tabular = (e) => {
    if (e.key !== 'Tab') return
    const suyos = [...respuesta.current.querySelectorAll('a, button')]
    if (e.target !== (e.shiftKey ? suyos[0] : suyos.at(-1))) return
    const parte = web.current.querySelector('.p3-senalada .p3-pregunta')
    const todos = [...web.current.parentElement.querySelectorAll('a, button')].filter((x) => x.offsetParent && !suyos.includes(x))
    const sigue = e.shiftKey ? parte : todos[todos.indexOf(parte) + 1]
    if (!sigue) return
    e.preventDefault()
    sigue.focus()
  }

  // Una parte de la web de ejemplo. Señalarla con el ratón enseña su nombre y pulsarla lo deja
  // puesto. Detrás lleva un botón de su tamaño, que es por donde se llega con el teclado.
  const zona = (id, mas) => {
    const suya = activa === id
    return (
      <div
        data-demo
        className={`p3-zona p3-${id} ${suya ? 'p3-senalada' : ''}`}
        onPointerEnter={entrar}
        onPointerMove={(e) => mover(id, e)}
        onPointerLeave={salir}
        onClick={() => fijar(id)}
        onFocus={(e) => { if (!volviendo.current && e.target.matches(':focus-visible')) fijar(id) }}
      >
        <button
          type="button"
          className="p3-pregunta"
          aria-pressed={suya}
          aria-label={w.preguntar(w.partes[id])}
          onClick={(e) => { if (!e.detail) requestAnimationFrame(() => respuesta.current?.querySelector('button')?.focus()) }}
        />
        <div className="p3-pieza"><Parte id={id} w={w.web} lang={lang} {...mas} /></div>
        {suya && <span className="p3-marcas"><Encuadre tono="border-white" /></span>}
      </div>
    )
  }

  // Entre las dos mitades de la web hay una franja nuestra. Dice qué se hace y, al señalar una
  // parte, lo que era la respuesta: pegada a las de arriba y a las de abajo, sin mover nada.
  return (
    <div className="p3-plano papel-plano">
      <div className="lamina">
        <Nudos />
        {cabeza}
      </div>

      <section ref={web} className="p3-web" aria-label={w.ejemplo}>
        <div className="p3-dentro">
          <p className="p3-marca" data-demo><b>{w.web.nombre}</b> <span>{w.marca}</span></p>
          <div className="p3-texto">
            {zona('textoDestello')}
            <div className="p3-accion-suya">
              {zona('botonCristal')}
              <p className="p3-sub" data-demo>{w.web.sub}</p>
            </div>
          </div>
          {zona('tarjetaHolo')}
          {activa
            ? <Franja ref={respuesta} p={p} lang={lang} clave={activa} cerrar={cerrar} onKeyDown={tabular} />
            : <p className="p3-franja p3-pista">{w.pista}</p>}
          {zona('galeriaPaneles')}
          {zona('acordeonFaq', { abierta })}
        </div>
      </section>

      <div className="lamina">
        <Nudos />
        {children}
      </div>
    </div>
  )
}
