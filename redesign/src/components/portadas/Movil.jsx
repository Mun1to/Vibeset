import { useEffect, useRef, useState } from 'react'
import { Cota } from '../Plano'

// El ancho de un móvil de los de ahora, en píxeles de CSS. La respuesta del agente se
// pinta a ese ancho de verdad y luego se escala, para que falle igual que en la mano.
export const ANCHO = 390

const FUNDIDO = 260

const caja = (r) => ({ x: r.left, y: r.top, w: r.width, h: r.height, der: r.right, aba: r.bottom })

// Dónde está cada cosa de la que se habla, en píxeles de la página del agente.
function medir(doc) {
  const tabla = doc.querySelector('table')
  const [cabecera, precio] = tabla.querySelectorAll('tr')
  const columnas = [...cabecera.children].map((c) => caja(c.getBoundingClientRect()))
  let marco = tabla.parentElement
  const recorta = (e) => /auto|scroll|hidden/.test(doc.defaultView.getComputedStyle(e).overflowX)
  while (marco !== doc.body && !recorta(marco)) marco = marco.parentElement
  const corte = marco === doc.body ? ANCHO : marco.getBoundingClientRect().right
  return {
    alto: Math.ceil(doc.body.getBoundingClientRect().bottom),
    titulo: caja(doc.querySelector('h1').getBoundingClientRect()),
    tabla: caja(tabla.getBoundingClientRect()),
    precio: caja(precio.getBoundingClientRect()),
    columnas,
    corte,
    // De la tercera columna, lo que asoma: es la que decide si caben los tres planes.
    fuera: Math.max(0, Math.round(columnas[3].der - corte)),
  }
}

// Una respuesta. Va en un marco sin permiso para ejecutar nada, con el alto entero de su
// contenido: así, al pasar el dedo por encima, la página de fuera sigue bajando. Si es más
// corta que la pantalla del móvil, `minimo` la alarga para que no quede un hueco debajo.
function Hoja({ html, titulo, alCargar, visible, primera, desdeDe, minimo }) {
  const [alto, setAlto] = useState(1000)
  const [desde, setDesde] = useState(0)
  return (
    <iframe
      title={titulo}
      srcDoc={html}
      sandbox="allow-same-origin"
      tabIndex={-1}
      scrolling="no"
      onLoad={(e) => {
        const geo = medir(e.currentTarget.contentDocument)
        setAlto(geo.alto)
        setDesde(desdeDe(geo))
        alCargar(geo)
      }}
      style={{
        width: ANCHO, height: Math.max(alto, minimo + desde),
        transform: `translateY(${-desde}px)`,
        opacity: visible ? 1 : 0,
        transition: primera ? undefined : `opacity ${FUNDIDO}ms ease`,
      }}
      className="absolute left-0 top-0 border-0 bg-white"
    />
  )
}

// Lo que se queda fuera del móvil: la misma tabla, sin recortar, en gris y a la derecha.
const RADIOGRAFIA = '<style>html,body{width:390px;box-sizing:border-box;overflow:visible!important;background:none!important}body *{overflow:visible!important}</style>'

function Sombra({ html, geo, s, alto, desde }) {
  const ancho = (geo.tabla.der - ANCHO) * s
  return (
    <div
      aria-hidden="true"
      className="absolute overflow-hidden border border-dashed border-tinta-suave border-l-0"
      style={{
        left: '100%', width: ancho,
        top: (geo.tabla.y - desde) * s,
        height: Math.min(geo.tabla.h * s, alto - (geo.tabla.y - desde) * s),
      }}
    >
      <iframe
        title=""
        srcDoc={html.replace('</head>', `${RADIOGRAFIA}</head>`)}
        sandbox=""
        tabIndex={-1}
        scrolling="no"
        className="pointer-events-none absolute border-0 grayscale opacity-45"
        style={{
          width: 900, height: geo.alto,
          transformOrigin: '0 0',
          transform: `scale(${s}) translate(${-ANCHO}px, ${-geo.tabla.y}px)`,
        }}
      />
    </div>
  )
}

// El móvil dibujado, con la respuesta dentro.
//
// `escala` es a cuánto se ve, `alto` cuánto se enseña y `desdeDe` dice, de cada respuesta,
// cuánto se salta por arriba. Si no va `entero`, se corta por abajo con una línea de
// rotura, como en un plano. `alMedir` avisa de dónde ha quedado cada cosa cuando cambia la
// respuesta, y los hijos se pintan encima de la pantalla.
export default function Movil({ html, clave, escala: s, alto, desdeDe, entero, textos, alMedir, pantalla, children }) {
  const [capas, setCapas] = useState([])
  const [geo, setGeo] = useState(null)
  const vista = useRef(0)
  const n = useRef(0)

  // Dos capas como mucho: la que se está viendo y la que entra. La que entra aparece por
  // encima cuando ya está pintada, así no hay ni un instante en blanco.
  useEffect(() => {
    if (!html) return
    const id = ++n.current
    setCapas((v) => [...v.filter((c) => c.id === vista.current), { id, html }])
  }, [html])

  const cargada = (id, medida) => {
    if (id !== n.current) return
    vista.current = id
    setGeo({ ...medida, id })
    alMedir(medida)
    setTimeout(() => { if (id === n.current) setCapas((v) => v.filter((c) => c.id === id)) }, FUNDIDO)
  }

  const falta = geo?.fuera > 0
  const desde = geo ? desdeDe(geo) : 0
  const w = Math.round(ANCHO * s)

  return (
    <div className={`movil ${entero ? '' : 'movil-roto'}`}>
      <div ref={pantalla} className="relative" style={{ width: w, height: alto }}>
        <div className="absolute inset-0 overflow-hidden bg-white">
          <div style={{ transformOrigin: '0 0', transform: `scale(${s})` }}>
            {capas.map((c) => (
              <Hoja
                key={c.id}
                html={c.html}
                titulo={textos.movil}
                visible={c.id <= (geo?.id ?? 0)}
                primera={c.id === 1}
                desdeDe={desdeDe}
                minimo={s > 0 ? Math.ceil(alto / s) : 0}
                alCargar={(m) => cargada(c.id, m)}
              />
            ))}
          </div>
          {children}
        </div>

        {entero && falta && (
          <div key={clave} className="asoma absolute inset-0">
            <Sombra html={html} geo={geo} s={s} alto={alto} desde={desde} />
            <Cota
              className="absolute"
              style={{
                left: '100%', width: (geo.tabla.der - ANCHO) * s,
                top: Math.min(alto, (geo.tabla.aba - desde) * s) + 8,
              }}
            >
              {textos.fuera}
            </Cota>
          </div>
        )}
      </div>

      {!entero && w > 0 && (
        <svg aria-hidden="true" className="rotura" width={w + 18} height="16">
          <path d={`M0 8.5H${w / 2 - 6}l4 -6l8 12l4 -6H${w + 18}`} />
        </svg>
      )}
    </div>
  )
}
