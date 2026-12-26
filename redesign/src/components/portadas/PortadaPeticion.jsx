import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check, SquareArrowOutUpRight } from 'lucide-react'
import Movil from './Movil'
import Dicho from './Dicho'
import Empezar from './Empezar'
import DentroFranjas from './DentroFranjas'
import CopiarAgente from '../CopiarAgente'
import { Nudos } from '../Plano'
import { ANCHO, hastaDonde } from './respuesta'
import { useVentana } from '../../lib/ventana'
import { PORTADAS, entreComillas } from '../../data/portadas'
import './portadas.css'

// Portada 2, «Monta la petición». Una respuesta de verdad con tres fallos, marcados con su
// número como en un plano, y las tres frases que los arreglan. Al encender una, un trazo
// corre de la frase a lo que ha cambiado, lo rodea y se va; el cerco se queda.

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

// Lo que se llevan en un teléfono el contorno del móvil dibujado y el aire de sus lados.
const BORDES = 30

// Al volver atrás o recargar, las frases siguen como se dejaron. Dura lo que la pestaña.
const CLAVE = 'vibeset-peticion'
const recordadas = () => {
  try { return [...(sessionStorage.getItem(CLAVE) ?? '')].filter((k) => 'abc'.includes(k)) } catch { return [] }
}
const recordar = (puestas) => {
  try { sessionStorage.setItem(CLAVE, puestas.join('')) } catch { /* sin almacenamiento */ }
}
const medio = (v) => Math.round(v) + 0.5

// En qué rectángulo de la respuesta está cada fallo, en píxeles de la página del agente: la
// tabla entera, que no cabe; la primera casilla, que no se lee; y la fila de los precios.
function sitios({ tabla, precio, columnas, corte }, hasta) {
  const der = Math.min(tabla.der, corte)
  return {
    a: { x: tabla.x, y: tabla.y, w: der - tabla.x, h: Math.min(tabla.aba, hasta) - tabla.y },
    b: { x: columnas[0].x, y: columnas[0].y, w: columnas[0].w, h: columnas[0].h },
    c: { x: tabla.x, y: precio.y, w: der - tabla.x, h: precio.h },
  }
}

// Sale del interruptor, sube por el hueco que queda antes del móvil y, sin levantar la mano,
// rodea lo suyo.
function Trazo({ fila, pantalla: p, zona: z, dado }) {
  const [izq, der, arr, aba] = [z.left, z.left + z.width, z.top, z.top + z.height].map((v, i) => medio((i < 2 ? p.x : p.y) + v))
  const y = medio(p.y + z.top + z.height / 2)
  return (
    <g className={dado ? 'trazo trazo-dado' : 'trazo'}>
      <path className="cable" pathLength="1" d={`M${medio(fila.der)} ${medio(fila.y)}H${medio(p.x - 36)}V${y}H${izq}`} />
      <path className="cerco" pathLength="1" d={`M${izq} ${y}V${arr}H${der}V${aba}H${izq}V${y}`} />
    </g>
  )
}

// El número con el que se casan el fallo y su frase. Arreglado, lo dice.
const Marca = ({ n, hecha, ...resto }) => (
  <span aria-hidden="true" className={`marca ${hecha ? 'marca-hecha' : ''}`} {...resto}>
    {hecha ? <Check size={20} strokeWidth={2.75} className="brinca" /> : n}
  </span>
)

// Cada fila dice el fallo y la frase que lo arregla. En el teléfono la frase sale al tocarlo;
// lo que no se ve se sigue leyendo en voz alta.
function Fila({ n, f, lang, encendida, alPulsar, alSenalar, refFila }) {
  return (
    <button
      ref={refFila}
      type="button"
      role="switch"
      aria-checked={encendida}
      onClick={alPulsar}
      onPointerEnter={(e) => e.pointerType === 'mouse' && alSenalar(f.clave)}
      onPointerLeave={() => alSenalar(null)}
      className="fila-frase"
    >
      <Marca n={n} hecha={encendida} />
      <span className="min-w-0">
        <span className="fila-mal">{encendida ? f.bien : f.mal}</span>
        <span className={`fila-frase-suya ${encendida ? '' : 'max-lg:sr-only'}`}>{entreComillas(f.frase, lang)}</span>
      </span>
      <span aria-hidden="true" className="interruptor"><span /></span>
    </button>
  )
}

export default function PortadaPeticion({ t, lang }) {
  const p = PORTADAS[lang]
  const q = p.peticion
  const respuestas = useRespuestas(lang)
  const v = useVentana()
  const ancho = v.desde(1024)
  const suyo = !v.desde(480)

  const [puestas, setPuestas] = useState(recordadas)
  const [ultima, setUltima] = useState(null)
  const [senalada, setSenalada] = useState(null)
  const clave = q.frases.map((f) => f.clave).filter((k) => puestas.includes(k)).join('') || '0'
  const html = respuestas?.[clave]

  // A tamaño real o casi, para que la letra de la respuesta se lea como en la mano. Lo que no
  // quepa de alto se corta; en el teléfono se enseña la tabla, que es donde están los fallos.
  const libre = v.h - 56 - (v.h < 800 ? 84 : 118)
  const s = ancho ? entre(0.94, libre / 800, 1.1) : suyo ? (v.w - BORDES) / ANCHO : 1
  const alto = Math.round(ancho ? Math.min(libre, 844 * s) : entre(196, v.h * 0.28, 330))
  const roto = alto / s < 740

  const tablero = useRef(null)
  const pantalla = useRef(null)
  const filas = useRef({})
  const [geo, setGeo] = useState(null)
  const [sitio, setSitio] = useState(null)
  // Cuánto se salta por arriba para que lo último que cabe quede justo en el borde de abajo.
  // En ordenador, como mucho el margen de la página; en el teléfono se puede empezar por la
  // tabla, dejándole encima sitio a los números.
  const desdeDe = (g) => {
    const ver = alto / s
    const tope = Math.max(0, ancho ? g.encima[0].y - 16 : g.tabla.y - 30)
    return entre(0, hastaDonde(g, tope + ver) - ver, tope)
  }
  const desde = geo ? desdeDe(geo) : 0

  const colocar = useCallback(() => {
    const t0 = tablero.current?.getBoundingClientRect()
    const pan = pantalla.current?.getBoundingClientRect()
    if (!t0 || !pan) return
    setSitio({
      pantalla: { x: pan.left - t0.left, y: pan.top - t0.top },
      filas: Object.fromEntries(q.frases.map(({ clave: k }) => {
        const r = filas.current[k]?.getBoundingClientRect()
        return [k, r && { der: r.right - t0.left, y: r.top - t0.top + r.height / 2 }]
      })),
    })
  }, [q])

  useLayoutEffect(() => {
    colocar()
    const ro = new ResizeObserver(colocar)
    ro.observe(tablero.current)
    document.fonts?.ready.then(colocar)
    return () => ro.disconnect()
  }, [colocar, s, alto, geo])

  useEffect(() => recordar(puestas), [puestas])

  const pulsar = (k) => {
    setUltima(k)
    setSenalada(null)
    setPuestas((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]))
    // Si el móvil dibujado ha quedado por encima de lo que se ve, se acerca.
    if (!ancho) pantalla.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  // Los sitios, ya en píxeles del móvil dibujado.
  const zonas = geo ? Object.entries(sitios(geo, hastaDonde(geo, desde + alto / s))).map(([k, z]) => ({
    k, caja: { left: z.x * s, top: (z.y - desde) * s, width: z.w * s, height: z.h * s },
  })) : []
  const cajaDe = (k) => zonas.find((z) => z.k === k)?.caja
  const numero = (k) => q.frases.findIndex((f) => f.clave === k) + 1

  // En ordenador los números van sobre el borde del móvil, a la altura de lo que señalan. En
  // el teléfono el borde es el de la pantalla, así que se ponen en los huecos de la tabla. Al
  // arreglar un fallo su número se quita, que ya no hay nada que señalar.
  const lado = 24
  const enElBorde = ancho || !suyo
  const marcaDe = (k) => {
    const c = cajaDe(k)
    if (enElBorde) {
      const y = cajaDe(k === 'c' ? 'c' : 'b')
      return { top: y.top + (y.height - lado) / 2, [k === 'a' ? 'right' : 'left']: -8 - lado / 2 }
    }
    if (k === 'c') return { top: c.top + (c.height - lado) / 2, right: 0 }
    return { top: c.top - lado - 2, [k === 'a' ? 'right' : 'left']: Math.max(0, Math.round(c.left)) }
  }

  // Lo último que se ha arreglado y lo que se está señalando con el ratón.
  const trazos = ancho && sitio ? [puestas.includes(ultima) && ultima, senalada].filter((k, i, x) => k && x.indexOf(k) === i && sitio.filas[k] && cajaDe(k)) : []
  const encendidas = q.frases.filter((f) => puestas.includes(f.clave)).map((f) => `- ${f.frase}`)
  const texto = [`${q.base} ${q.archivo}`, ...(encendidas.length ? ['', ...encendidas] : [])].join('\n')
  const todas = puestas.length === q.frases.length

  const abrir = () => {
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
    window.open(url, '_blank', 'noopener')
    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section ref={tablero} className="p2" style={{ '--s': s }}>
          {trazos.length > 0 && (
            <svg aria-hidden="true" className="trazos">
              {trazos.map((k) => {
                const dado = k === ultima && k !== senalada
                return <Trazo key={dado ? `${k}${clave}` : `${k}-senalada`} fila={sitio.filas[k]} pantalla={sitio.pantalla} zona={cajaDe(k)} dado={dado} />
              })}
            </svg>
          )}

          <header className="p2-cabeza">
            <Dicho p={p} sinAgente />
            <Empezar t={t} lang={lang} gratis={p.gratis} className="mt-1 lg:mt-5" />
          </header>

          <div className="p2-pedido">
            <p className="p2-intro">{q.intro} <b>{entreComillas(q.base, lang)}</b></p>
            <div role="status">
              <h2 className="p2-quedan">{q.quedan[q.frases.length - puestas.length]}</h2>
              <p className="text-tinta-fuerte">{todas ? (ancho ? q.hecho : q.hechoMovil) : ancho ? q.ayuda : q.ayudaMovil}</p>
            </div>
          </div>

          <div className="p2-movil">
            <Movil
              html={html}
              escala={s}
              alto={alto}
              desdeDe={desdeDe}
              roto={roto}
              suyo={suyo}
              titulo={q.movil}
              alMedir={setGeo}
              pantalla={pantalla}
              alrededor={geo && (
                <>
                  {!suyo && (
                    <span
                      aria-hidden="true"
                      onClick={() => pulsar('a')}
                      className={`fuera ${geo.fuera > 0 ? '' : 'fuera-no'}`}
                      style={{ top: Math.round(cajaDe('b').top + cajaDe('b').height / 2), '--sobra': `${Math.round((geo.tabla.der - geo.corte) * s)}px` }}
                    >
                      <span>{q.fuera}</span>
                    </span>
                  )}
                  {zonas.filter(({ k }) => !puestas.includes(k)).map(({ k }) => (
                    <Marca
                      key={k}
                      n={numero(k)}
                      style={marcaDe(k)}
                      onClick={() => pulsar(k)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setSenalada(k)}
                      onPointerLeave={() => setSenalada(null)}
                    />
                  ))}
                </>
              )}
            >
              {/* También se toca el fallo mismo. Es otro camino a los interruptores de al lado,
                  que son los que se manejan con teclado y los que se leen en voz alta. */}
              {zonas.map(({ k, caja }) => (
                <span
                  key={k}
                  aria-hidden="true"
                  onClick={() => pulsar(k)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setSenalada(k)}
                  onPointerLeave={() => setSenalada(null)}
                  className={`zona ${!ancho && ultima === k && puestas.includes(k) ? 'zona-dada' : ''}`}
                  style={caja}
                />
              ))}
            </Movil>
          </div>

          <div className="p2-frases">
            <div className="border-t border-linea">
              {q.frases.map((f, i) => (
                <Fila
                  key={f.clave}
                  n={i + 1}
                  f={f}
                  lang={lang}
                  encendida={puestas.includes(f.clave)}
                  alPulsar={() => pulsar(f.clave)}
                  alSenalar={setSenalada}
                  refFila={(el) => { filas.current[f.clave] = el }}
                />
              ))}
            </div>

            {!ancho && puestas.includes('c') && <p className="mt-4 font-semibold text-tinta">{q.hecho}</p>}
            <CopiarAgente t={p.copia} texto={texto} etiqueta={q.copiar} clase={`boton-2 max-sm:w-full ${puestas.length === q.frases.length ? 'border-tinta bg-tinta text-[var(--v-suelo)] hover:bg-tinta' : ''}`} className="mt-4">
              <button type="button" onClick={abrir} disabled={!html} className="boton-2 max-sm:w-full">
                <SquareArrowOutUpRight size={16} />
                {q.abrir}
              </button>
            </CopiarAgente>
            <p className="p2-dato">{q.dato}</p>
          </div>
        </section>
        <DentroFranjas t={t} lang={lang} />
      </div>
    </div>
  )
}
