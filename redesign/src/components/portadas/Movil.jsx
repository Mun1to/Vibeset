import { useEffect, useRef, useState } from 'react'
import { conAncho } from '../../lib/marco'
import { ANCHO, hastaDonde, medir } from './respuesta'

const FUNDIDO = 260

// Una respuesta. Va en un marco sin permiso para ejecutar nada, con el alto entero de su
// contenido: así, al pasar el dedo por encima, la página de fuera sigue bajando. Si es más
// corta que la pantalla del móvil, `minimo` la alarga para que no quede un hueco debajo.
function Hoja({ html, titulo, alCargar, visible, primera, desdeDe, minimo }) {
  const [geo, setGeo] = useState(null)
  const desde = geo ? desdeDe(geo) : 0
  return (
    <iframe
      title={titulo}
      srcDoc={html}
      sandbox="allow-same-origin"
      tabIndex={-1}
      scrolling="no"
      onLoad={(e) => conAncho(e.currentTarget, ANCHO, (doc) => {
        const medida = medir(doc)
        setGeo(medida)
        alCargar(medida)
      })}
      style={{
        width: ANCHO, height: Math.max(geo?.alto ?? 1000, minimo + desde),
        transform: `translateY(${-desde}px)`,
        opacity: visible ? 1 : 0,
        transition: primera ? undefined : `opacity ${FUNDIDO}ms ease`,
      }}
      className="absolute left-0 top-0 border-0 bg-white"
    />
  )
}

// El móvil dibujado, con la respuesta dentro.
//
// `escala` es a cuánto se ve, `alto` cuánto se enseña y `desdeDe` dice, de cada respuesta,
// cuánto se salta por arriba. Si no se enseña entero (`roto`), abajo lleva la línea con la que
// un plano corta una pieza larga. `suyo` es en el teléfono: la pantalla dibujada es la de
// quien mira, de lado a lado. `alMedir` avisa de dónde ha quedado cada cosa cuando cambia la
// respuesta; los hijos se pintan encima de la pantalla y `alrededor`, por fuera de ella.
export default function Movil({ html, escala: s, alto, desdeDe, roto, suyo, titulo, alMedir, pantalla, alrededor, children }) {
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

  // Lo que se cortaría a media letra se tapa con el fondo de la propia página: por arriba, lo
  // que no se ve entero antes de la tabla, y por abajo, la fila que no cabe.
  const desde = geo ? desdeDe(geo) : 0
  const limite = desde + alto / s
  const cortado = geo?.encima.filter((e) => e.y < desde + 4 && e.aba > desde).at(-1)
  const sobra = geo && geo.cortes.at(-1) > limite ? limite - hastaDonde(geo, limite) : 0
  const tapas = { top: cortado ? (cortado.aba - desde) * s : 0, bottom: sobra * s }

  return (
    <div className={`movil ${roto ? 'movil-roto' : ''} ${suyo ? 'movil-suyo' : ''}`}>
      <div ref={pantalla} className="relative" style={{ width: suyo ? '100%' : Math.round(ANCHO * s), height: alto }}>
        <div className="absolute inset-0 overflow-hidden bg-white">
          <div style={{ transformOrigin: '0 0', transform: `scale(${s})` }}>
            {capas.map((c) => (
              <Hoja
                key={c.id}
                html={c.html}
                titulo={titulo}
                visible={c.id <= (geo?.id ?? 0)}
                primera={c.id === 1}
                desdeDe={desdeDe}
                minimo={s > 0 ? Math.ceil(alto / s) : 0}
                alCargar={(m) => cargada(c.id, m)}
              />
            ))}
          </div>
          {Object.entries(tapas).map(([lado, h]) => h > 1 && (
            <span key={lado} aria-hidden="true" className="absolute inset-x-0" style={{ [lado]: 0, height: h, background: geo.fondo }} />
          ))}
          {children}
        </div>
        {alrededor}
      </div>
      {roto && (
        <span aria-hidden="true" className="rotura">
          <i />
          <svg width="30" height="16" viewBox="0 0 30 16"><path d="M0 8H7L11 1.5L19 14.5L23 8H30" /></svg>
          <i />
        </span>
      )}
    </div>
  )
}
