import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import Movil from './Movil'
import Cartel from './Cartel'
import Dentro from './Dentro'
import CopiarAgente from '../CopiarAgente'
import { Nudos } from '../Plano'
import { ANCHO, hastaDonde } from './respuesta'
import { useVentana } from '../../lib/ventana'
import { PORTADAS } from '../../data/portadas'
import './cara.css'

// Portada 2, «Monta la petición». Una respuesta de verdad con tres fallos, y se arreglan de
// uno en uno: se ve qué falla, se pulsa lo que hay que pedir y cambia delante de ti.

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

// Cuánto se queda a la vista lo que acaba de cambiar antes de pasar al siguiente fallo.
const LEER = 1700

// Al volver atrás o recargar se sigue por donde se iba. Dura lo que la pestaña.
const CLAVE = 'vibeset-peticion'
const recordado = (tope) => {
  try { return entre(0, Number(sessionStorage.getItem(CLAVE)) || 0, tope) } catch { return 0 }
}

// De la respuesta se enseña la tabla: lo que lleva encima se salta.
const desdeDe = (geo) => Math.max(0, geo.tabla.y - 16)

// Dónde está cada fallo, en píxeles de la página del agente: la tabla, que no cabe; la primera
// casilla, que no se lee; y la fila de los precios.
function sitios({ tabla, precio, columnas, corte }, hasta) {
  const der = Math.min(tabla.der, corte)
  return {
    a: { x: tabla.x, y: tabla.y, w: der - tabla.x, h: Math.min(tabla.aba, hasta) - tabla.y },
    b: { x: columnas[0].x, y: columnas[0].y, w: columnas[0].w, h: columnas[0].h },
    c: { x: tabla.x, y: precio.y, w: der - tabla.x, h: precio.h },
  }
}

export default function PortadaPeticion({ t, lang }) {
  const p = PORTADAS[lang]
  const q = p.peticion
  const total = q.frases.length
  const respuestas = useRespuestas(lang)
  const ancho = useVentana().desde(1024)

  const [paso, setPaso] = useState(() => recordado(total))
  const [dicho, setDicho] = useState(false)
  const [geo, setGeo] = useState(null)
  const [caja, setCaja] = useState({ w: 0, h: 0 })
  const bloque = useRef(null)
  const pantalla = useRef(null)
  const siguiente = useRef(null)
  const conFoco = useRef(false)

  useLayoutEffect(() => {
    const mira = () => setCaja({ w: bloque.current.clientWidth, h: bloque.current.clientHeight })
    mira()
    const ro = new ResizeObserver(mira)
    ro.observe(bloque.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => { try { sessionStorage.setItem(CLAVE, paso) } catch { /* sin almacenamiento */ } }, [paso])
  useEffect(() => {
    if (!dicho) return
    const id = setTimeout(() => setDicho(false), LEER)
    return () => clearTimeout(id)
  }, [dicho, paso])
  // Cuando lo pulsado se va, el foco pasa al botón que viene, salvo que ya esté en otro sitio.
  useEffect(() => {
    if (dicho || !conFoco.current) return
    conFoco.current = false
    if (document.activeElement === document.body) siguiente.current.querySelector('button').focus({ preventScroll: true })
  }, [dicho, paso])

  // En ordenador el móvil dibujado se ve entero, con aire debajo; en el teléfono llega hasta el
  // borde del bloque y sigue por detrás.
  const arriba = ancho ? 92 : 54
  const s = caja.w ? entre(0.5, (caja.w - (ancho ? 170 : 40)) / ANCHO, 1.28) : 0
  const alto = Math.max(caja.h - arriba - (ancho ? 44 + 36 : 22), 120)
  const desde = geo ? desdeDe(geo) : 0

  const fin = paso === total
  const ahora = q.frases[dicho ? paso - 1 : paso]
  const clave = q.frases.slice(0, paso).map((f) => f.clave).join('') || '0'
  const texto = [`${q.base} ${q.archivo}`, '', ...q.frases.map((f) => `- ${f.frase}`)].join('\n')
  const zona = geo && !dicho && !fin && s > 0 && sitios(geo, hastaDonde(geo, desde + alto / s))[ahora.clave]

  const pedir = () => {
    if (dicho) return
    conFoco.current = true
    setPaso(paso + 1)
    setDicho(true)
  }
  const otraVez = () => { conFoco.current = true; setPaso(0) }

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section className="c2">
          <Cartel p={p} t={t} lang={lang} className="c2-cabeza" />

          <div ref={bloque} className="c2-bloque">
            <p className="c2-pedido">{q.pedido}</p>
            <Movil
              html={respuestas?.[clave]} escala={s} alto={alto} desdeDe={desdeDe} roto={false} suyo={!ancho}
              titulo={q.movil} alMedir={setGeo} pantalla={pantalla}
            >
              {zona && (
                <span
                  key={ahora.clave} aria-hidden="true" className={`c2-cerco c2-cerco-${ahora.clave}`}
                  style={{ left: zona.x * s, top: (zona.y - desde) * s, width: zona.w * s, height: zona.h * s }}
                />
              )}
            </Movil>
          </div>

          <div ref={siguiente} className="c2-juego">
            <div role="status">
              <div key={`${paso}${dicho}`} className="entra">
                {fin && !dicho ? <p className="c2-dice">{q.fin}</p> : (
                  <>
                    <p className="c2-cuenta">{q.cuenta(dicho ? paso : paso + 1, total)}</p>
                    <p className="c2-dice">
                      {dicho && <Check aria-hidden="true" strokeWidth={3} className="brinca" />}
                      {dicho ? ahora.bien : ahora.mal}
                    </p>
                  </>
                )}
              </div>
            </div>
            {fin && !dicho ? (<>
              <CopiarAgente t={p.copia} texto={texto} etiqueta={q.copiar} clase="c-negro" className="mt-5">
                <button type="button" onClick={otraVez} className="boton-2 c2-otra">
                  <RotateCcw size={16} />{q.otra}
                </button>
              </CopiarAgente>
              <p className="c2-dato">{q.dato}</p>
            </>) : (
              <button type="button" onClick={pedir} disabled={!respuestas} aria-disabled={dicho} className={`c-negro mt-5 ${dicho ? 'c-espera' : ''}`}>
                {ahora.pide}
              </button>
            )}
          </div>
        </section>
        <Dentro t={t} lang={lang} />
      </div>
    </div>
  )
}
