import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SquareArrowOutUpRight } from 'lucide-react'
import Movil, { ANCHO } from './Movil'
import Dicho from './Dicho'
import Empezar from './Empezar'
import DentroFranjas from './DentroFranjas'
import CopiarAgente from '../CopiarAgente'
import { Nudos } from '../Plano'
import { useVentana } from '../../lib/ventana'
import { PORTADAS, entreComillas } from '../../data/portadas'
import './portadas.css'

// Portada 2, «Monta la petición». Una respuesta de verdad con tres fallos, y las tres
// frases que los arreglan: al encender una, un cable va de la frase a lo que cambia.

const RESPUESTAS = {
  es: () => import('../../data/respuestas/es'),
  en: () => import('../../data/respuestas/en'),
}

function useRespuestas(lang) {
  const [todas, setTodas] = useState({})
  useEffect(() => {
    let vivo = true
    RESPUESTAS[lang]().then((m) => { if (vivo) setTodas({ [lang]: m.default }) })
    return () => { vivo = false }
  }, [lang])
  return todas[lang]
}

const entre = (min, v, max) => Math.max(min, Math.min(v, max))
const medio = (v) => Math.round(v) + 0.5

// En qué rectángulo de la respuesta está cada fallo, en píxeles de la página del agente.
// El primero, con la tabla cortada, no está en ningún sitio: es lo que se queda fuera.
function sitios(geo) {
  const { tabla, precio, columnas, corte } = geo
  const der = Math.min(tabla.der, corte)
  return {
    a: geo.fuera > 0
      ? null
      : { x: columnas[3].x, y: tabla.y, w: columnas[3].w, h: tabla.h },
    b: { x: columnas[0].x, y: columnas[0].y, w: columnas[0].w, h: columnas[0].h },
    c: { x: tabla.x, y: precio.y, w: der - tabla.x, h: precio.h },
  }
}

// En ordenador, los tres cables salen del final de cada fila y suben por su propio carril:
// la primera por el de dentro y la última por el de fuera, que es lo que hace que no se
// crucen nunca. En el móvil las filas van debajo de la pieza y solo se dibuja el de la
// última que has tocado, por el margen.
function trazos({ filas, pantalla: p, geo, s, desde, ancho }) {
  if (filas.some((f) => !f)) return {}
  const donde = sitios(geo)
  const y = (v) => medio(p.y + (v - desde) * s)
  const x = (v) => p.x + v * s
  const alto = (z) => y(z.y + z.h / 2)
  const cab = y(geo.columnas[3].y + geo.columnas[3].h / 2)

  if (!ancho) {
    const [a, b, c] = filas.map((f) => medio(f.y))
    const izq = medio(p.x - 14)
    const der = medio(p.x + p.w + 14)
    return {
      a: `M${filas[0].der} ${a} H${der} V${cab} H${x(Math.min(geo.corte, geo.tabla.der))}`,
      b: `M${filas[1].izq} ${b} H${izq} V${alto(donde.b)} H${x(donde.b.x)}`,
      c: `M${filas[2].izq} ${c} H${izq} V${alto(donde.c)} H${x(donde.c.x)}`,
    }
  }

  const izq = filas[0].der
  const carril = (n) => medio(izq + ((p.x - izq - 9) * n) / 4)
  const [a, b, c] = filas.map((f) => medio(f.y))
  const punta = geo.fuera > 0
    ? `H${medio(x(ANCHO) + ((geo.tabla.der - ANCHO) * s) / 2)} V${y(geo.tabla.y)}`
    : `H${medio(p.x + p.w + 30)} V${cab} H${x(geo.columnas[3].der)}`
  return {
    a: `M${izq} ${a} H${carril(1)} V${medio(p.y - 34)} ${punta}`,
    b: `M${izq} ${b} H${carril(2)} V${alto(donde.b)} H${x(donde.b.x)}`,
    c: `M${izq} ${c} H${carril(3)} V${alto(donde.c)} H${x(donde.c.x)}`,
  }
}

// En ordenador cada fila enseña el fallo y su frase. En el móvil caben de uno en uno: el fallo
// y, al tocarlo, la frase que lo arregla. Lo que no se ve se sigue leyendo en voz alta.
function Fila({ f, lang, encendida, alPulsar, refFila }) {
  return (
    <button
      ref={refFila}
      type="button"
      role="switch"
      aria-checked={encendida}
      onClick={alPulsar}
      className="fila-frase"
    >
      <span aria-hidden="true" className="interruptor"><span /></span>
      <span className="min-w-0">
        <span className={`fila-mal ${encendida ? 'max-lg:sr-only' : ''}`}>{encendida ? f.bien : f.mal}</span>
        <span className={`fila-frase-suya ${encendida ? 'font-semibold' : 'font-medium max-lg:sr-only'}`}>{entreComillas(f.frase, lang)}</span>
      </span>
    </button>
  )
}

export default function PortadaPeticion({ t, lang }) {
  const p = PORTADAS[lang]
  const q = p.peticion
  const respuestas = useRespuestas(lang)
  const v = useVentana()
  const ancho = v.w >= 1024

  const [puestas, setPuestas] = useState([])
  const [ultima, setUltima] = useState(null)
  const clave = q.frases.map((f) => f.clave).filter((k) => puestas.includes(k)).join('') || '0'
  const html = respuestas?.[clave]

  // En ordenador el móvil se lleva el alto que deja la ventana, para verlo entero sin
  // bajar. En el teléfono se corta por abajo: lo que se enseña está en lo de arriba.
  const s = ancho
    ? entre(0.6, Math.min((v.h - 56 - 178) / 690, (v.w * 0.21) / ANCHO), 1.04)
    : (Math.min(v.w, 560) - 32 - 28 - 18) / ANCHO
  const alto = Math.round(ancho ? 690 * s : entre(172, v.h * 0.26, 260))

  const tablero = useRef(null)
  const pantalla = useRef(null)
  const filas = useRef({})
  const [geo, setGeo] = useState(null)
  const [sitio, setSitio] = useState(null)
  // En el teléfono se va derecho a la tabla, que es donde están los tres fallos.
  const desdeDe = (g) => Math.max(0, ancho ? g.titulo.y - 34 : g.tabla.y - 16)
  const desde = geo ? desdeDe(geo) : 0

  const colocar = useCallback(() => {
    const t0 = tablero.current?.getBoundingClientRect()
    const pan = pantalla.current?.getBoundingClientRect()
    if (!t0 || !pan) return
    setSitio({
      pantalla: { x: pan.left - t0.left, y: pan.top - t0.top, w: pan.width, h: pan.height },
      filas: q.frases.map((f) => {
        const r = filas.current[f.clave]?.getBoundingClientRect()
        return r && { izq: r.left - t0.left, der: r.right - t0.left, y: r.top - t0.top + r.height / 2 }
      }),
    })
  }, [q])

  useLayoutEffect(() => {
    colocar()
    const ro = new ResizeObserver(colocar)
    ro.observe(tablero.current)
    document.fonts?.ready.then(colocar)
    return () => ro.disconnect()
  }, [colocar, s, alto, geo])

  const pulsar = (k) => {
    setUltima(k)
    setPuestas((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]))
  }

  const cables = sitio && geo ? trazos({ ...sitio, geo, s, desde, ancho }) : {}
  const zonas = geo ? sitios(geo) : {}
  const encendidas = q.frases.filter((f) => puestas.includes(f.clave)).map((f) => `- ${f.frase}`)
  const texto = [`${q.base} ${q.archivo}`, ...(encendidas.length ? ['', ...encendidas] : [])].join('\n')

  const abrir = () => {
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
    window.open(url, '_blank', 'noopener')
    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <div className="p2-alto">
        <section ref={tablero} className="p2" style={{ '--s': s }}>
          <svg aria-hidden="true" className="cables">
            {q.frases.map(({ clave: k }) => cables[k] && (ancho || (ultima === k && puestas.includes(k))) && (
              <g key={k}>
                {ancho && <path d={cables[k]} className="cable" />}
                <path
                  key={`${k}${clave}`}
                  d={cables[k]}
                  pathLength="1"
                  className={`cable cable-vivo ${puestas.includes(k) ? 'dado' : ''} ${ultima === k ? 'corre' : ''}`}
                />
              </g>
            ))}
          </svg>

          <header className="p2-cabeza">
            <Dicho p={p} />
            <Empezar t={t} lang={lang} gratis={p.gratis} className="mt-1 lg:mt-5" />
          </header>

          <div className="p2-pedido">
            <p className="text-base lg:text-xl font-semibold leading-snug text-tinta text-balance">{entreComillas(q.base, lang)}</p>
            <p className="mt-1.5 text-sm text-tinta-fuerte text-pretty">{ancho ? q.ayuda : q.ayudaMovil}</p>
          </div>

          <div className="p2-movil">
            <Movil
              html={html}
              clave={clave}
              escala={s}
              alto={alto}
              desdeDe={desdeDe}
              entero={ancho}
              textos={q}
              alMedir={setGeo}
              alTocarFuera={() => pulsar('a')}
              pantalla={pantalla}
            >
              {/* También se toca el fallo mismo. Es otro camino a los interruptores de al lado,
                  que son los que se manejan con teclado y los que se leen en voz alta. */}
              {Object.entries(zonas).map(([k, z]) => z && (
                <span
                  key={k}
                  aria-hidden="true"
                  onClick={() => pulsar(k)}
                  className={`zona ${puestas.includes(k) ? 'zona-dada' : ''}`}
                  style={{ left: z.x * s, top: (z.y - desde) * s, width: z.w * s, height: z.h * s }}
                />
              ))}
            </Movil>
            {ancho && <p className="p2-dato" aria-live="polite">{puestas.length === 3 ? q.con : q.sin}</p>}
          </div>

          <div className="p2-frases">
            <div className="border-t border-linea">
              {q.frases.map((f) => (
                <Fila
                  key={f.clave}
                  f={f}
                  lang={lang}
                  encendida={puestas.includes(f.clave)}
                  alPulsar={() => pulsar(f.clave)}
                  refFila={(el) => { filas.current[f.clave] = el }}
                />
              ))}
            </div>

            <CopiarAgente t={p.copia} texto={texto} etiqueta={q.copiar} clase="boton-2 max-sm:w-full" className="mt-4">
              <button type="button" onClick={abrir} disabled={!html} className="boton-2 max-sm:w-full">
                <SquareArrowOutUpRight size={16} />
                {q.abrir}
              </button>
            </CopiarAgente>
            {!ancho && <p className="mt-4 text-sm text-tinta-fuerte text-pretty">{puestas.length === 3 ? q.con : q.sin}</p>}
          </div>
        </section>
        </div>
        <DentroFranjas t={t} lang={lang} />
      </div>
    </div>
  )
}
