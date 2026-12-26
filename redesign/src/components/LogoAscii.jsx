import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { ABAJO, CENTRO, FILAS_DE_LA_CAJA, LOGO_QUIETO } from './logoQuieto'

// El respaldo para los navegadores que no pueden dibujar WebGL en un worker.
const AsciiObject = lazy(() => import('./canvasui/AsciiObject'))

const OPCIONES = {
  cellSize: 7,
  scale: 3.6,
  autoRotate: true,
  autoRotateSpeed: 1.2,
  colored: false,
  background: '',
  highlight: '#2563eb',
}

const EVENTOS_PUNTERO = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']

const datosDelPuntero = (e) => ({
  pointerId: e.pointerId,
  pointerType: e.pointerType,
  button: e.button,
  buttons: e.buttons,
  clientX: e.clientX,
  clientY: e.clientY,
  pageX: e.pageX,
  pageY: e.pageY,
  ctrlKey: e.ctrlKey,
  metaKey: e.metaKey,
  shiftKey: e.shiftKey,
})

const pideCalma = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// El primer instante del logo, en letras de verdad. Va en el atributo y lo pinta el CSS
// (`.logo-quieto`) para que esas letras no sean texto de la página: ni se seleccionan, ni
// las lee en voz alta un lector de pantalla, ni salen en un buscador.
const QUIETO = {
  '--filas': FILAS_DE_LA_CAJA,
  '--abajo': ABAJO,
  '--centro': CENTRO,
}

const puedeIrEnHilo = () => typeof Worker === 'function'
  && typeof OffscreenCanvas === 'function'
  && typeof HTMLCanvasElement.prototype.transferControlToOffscreen === 'function'

// El logo giratorio de la portada, dibujado fuera del hilo principal (ver
// `logoAscii.worker.js`). El canvas se crea aquí y no en el JSX porque un canvas solo se
// puede transferir una vez, y React monta los efectos dos veces en desarrollo.
//
// Se mueve solo, así que se puede parar: quien pide menos movimiento en su sistema se lo
// encuentra ya parado, y puede ponerlo en marcha si quiere.
export default function LogoAscii({ color, t }) {
  const caja = useRef(null)
  const hilo = useRef(null)
  const colorInicial = useRef(color)
  const [parado, setParado] = useState(pideCalma)
  const [estado, setEstado] = useState(() => (puedeIrEnHilo() ? 'cargando' : 'respaldo'))
  const enHilo = useRef(estado !== 'respaldo')

  useEffect(() => {
    if (!enHilo.current) return undefined

    const lienzo = document.createElement('canvas')
    // `pan-y`: el dedo que pasa por encima baja la página, y el que va de lado gira el logo.
    lienzo.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;opacity:0;transition:opacity 400ms ease'
    caja.current.append(lienzo)

    const trabajador = new Worker(new URL('./logoAscii.worker.js', import.meta.url), { type: 'module' })
    hilo.current = trabajador

    const medida = () => ({
      ancho: lienzo.clientWidth,
      alto: lienzo.clientHeight,
      dpr: window.devicePixelRatio || 1,
    })
    const tamano = new ResizeObserver(() => trabajador.postMessage({ tipo: 'tamano', ...medida() }))
    const vista = new IntersectionObserver((entradas) => {
      trabajador.postMessage({ tipo: 'visible', visible: entradas[entradas.length - 1].isIntersecting })
    })
    const alPuntero = (e) => {
      if (e.type === 'pointerdown') lienzo.setPointerCapture(e.pointerId)
      else if (!lienzo.hasPointerCapture(e.pointerId) && e.type === 'pointermove') return
      trabajador.postMessage({ tipo: 'puntero', evento: e.type, datos: datosDelPuntero(e) })
    }
    const sinMenu = (e) => e.preventDefault()

    const soltar = () => {
      tamano.disconnect()
      vista.disconnect()
      EVENTOS_PUNTERO.forEach((tipo) => lienzo.removeEventListener(tipo, alPuntero))
      lienzo.removeEventListener('contextmenu', sinMenu)
      trabajador.terminate()
      lienzo.remove()
      hilo.current = null
    }
    const alRespaldo = () => {
      soltar()
      setEstado('respaldo')
    }

    trabajador.onerror = alRespaldo
    trabajador.onmessage = ({ data }) => {
      if (data.tipo === 'listo') {
        lienzo.style.opacity = '1'
        setEstado('listo')
      } else if (data.tipo === 'fallo') alRespaldo()
      else if (data.tipo === 'cursor') lienzo.style.cursor = data.valor
    }

    const transferido = lienzo.transferControlToOffscreen()
    trabajador.postMessage({
      tipo: 'iniciar',
      lienzo: transferido,
      opciones: { ...OPCIONES, color: colorInicial.current },
      ...medida(),
    }, [transferido])

    tamano.observe(lienzo)
    vista.observe(lienzo)
    EVENTOS_PUNTERO.forEach((tipo) => lienzo.addEventListener(tipo, alPuntero))
    lienzo.addEventListener('contextmenu', sinMenu)

    return soltar
  }, [])

  // El color sigue al tema del sistema también con la portada abierta.
  useEffect(() => {
    hilo.current?.postMessage({ tipo: 'opciones', opciones: { color } })
  }, [color])

  useEffect(() => {
    hilo.current?.postMessage({ tipo: 'pausa', parado })
  }, [parado])

  const quieto = (
    <div
      aria-hidden="true"
      className={`logo-quieto ${estado === 'listo' ? 'opacity-0' : ''}`}
      data-dibujo={LOGO_QUIETO}
      style={QUIETO}
    />
  )

  return (
    <div className="logo-caja">
      <div className="logo-marco">
        {estado === 'respaldo' ? (
          <Suspense fallback={quieto}>
            <AsciiObject
              {...OPCIONES}
              autoRotate={!parado}
              floatSpeed={parado ? 0 : 2}
              src="/brand/logo-blanco.svg"
              color={color}
              style={{ position: 'absolute', inset: 0 }}
            />
          </Suspense>
        ) : (
          <>
            {quieto}
            <div ref={caja} className="absolute inset-0" />
          </>
        )}
      </div>
      {estado !== 'cargando' && (
        <button
          type="button"
          onClick={() => setParado((v) => !v)}
          aria-label={parado ? t.logoMover : t.logoParar}
          title={parado ? t.logoMover : t.logoParar}
          className="absolute right-0 bottom-0 grid place-items-center size-9 pointer-coarse:size-12 text-tinta-suave hover:text-tinta transition-colors cursor-pointer"
        >
          {parado ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  )
}
