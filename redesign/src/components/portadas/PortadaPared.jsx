import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import DentroFilas from './DentroFilas'
import Dicho from './Dicho'
import Empezar from './Empezar'
import Pieza from './pared/Pieza'
import { traerDemos, useTocada } from './pared/tocada'
import { Nudos } from '../Plano'
import { PORTADAS, entreComillas } from '../../data/portadas'
import { altoDe } from '../../lib/escena'
import { PARED } from '../../lib/pared'
import { useVentana } from '../../lib/ventana'
import './portadas.css'
import './pared.css'

// Portada 1, «Escribe lo que quieres». Una caja y una pared de piezas del catálogo: están
// quietas hasta que se tocan, y al escribir la pared se queda con lo que sirve.

const FOTOS = import.meta.glob(
  '../../assets/piezas/{es,en}/{components-galeria-paneles,components-nota-asoma,concepts-glassmorphism,components-desliza-confirma,components-codigo-casillas,concepts-neumorphism,components-haz-laser,components-haz-laser-grande,components-color-depth,components-linea-pensando}.webp',
  { eager: true, query: '?url&no-inline', import: 'default' },
)

// Las grandes llevan su foto y su medida, que en el teléfono, con una sola columna, no hacen falta.
const colgada = (x, lang, anchas) => {
  const grande = x.grande && anchas
  return {
    ...x,
    ...(grande && { ancho: x.grande, alto: altoDe(x.grande, true) }),
    foto: FOTOS[`../../assets/piezas/${lang}/${x.id}${grande ? '-grande' : ''}.webp`],
  }
}

const traerResultados = () => import('./pared/Resultados')
const Resultados = lazy(traerResultados)

// Lo que se busca va en la dirección: así, al volver de una ficha, la búsqueda sigue ahí. Se
// escribe por debajo del router, que si no repintaría la página entera con cada palabra.
const enLaDireccion = () => new URLSearchParams(window.location.search).get('q') ?? ''
function apuntar(texto) {
  const url = new URL(window.location.href)
  if (texto) url.searchParams.set('q', texto)
  else url.searchParams.delete('q')
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url)
}

// Las que no son `grande` ni van `sola` se juntan de dos en dos, y en el móvil comparten
// renglón. Al tocar una, la pareja se abre: esa arriba y a todo lo ancho, y la otra debajo.
function enParejas(piezas) {
  const sale = []
  for (const x of piezas) {
    const ultima = sale.at(-1)
    if (x.grande || x.sola) sale.push(x)
    else if (Array.isArray(ultima) && ultima.length === 1) ultima.push(x)
    else sale.push([x])
  }
  return sale
}

function Pareja({ piezas, tocada, children }) {
  const [abierta, setAbierta] = useState(null)
  if (piezas.some((x) => x.id === tocada) && tocada !== abierta) setAbierta(tocada)
  return <div className={`pareja ${abierta ? 'pareja-abierta' : ''}`}>{piezas.map((x) => children(x, x.id === abierta))}</div>
}

export default function PortadaPared({ t, lang }) {
  const p = PORTADAS[lang]
  const w = p.pared
  const v = useVentana()
  const { key } = useLocation()
  const [estado, acciones] = useTocada()

  const [escrito, setEscrito] = useState(enLaDireccion)
  const [deEjemplo, setDeEjemplo] = useState(false)
  const [cuenta, setCuenta] = useState('')
  const campo = useRef(null)
  const fila = useRef(null)
  const q = useDeferredValue(escrito).trim()
  const busca = q.length > 1

  const alContar = useCallback((texto) => setCuenta(texto), [])
  useEffect(() => { if (!busca) setCuenta('') }, [busca])

  // Al pulsar el logo de la barra estando aquí se vuelve a empezar.
  const entrada = useRef(key)
  useEffect(() => {
    if (entrada.current === key) return
    entrada.current = key
    setEscrito(enLaDireccion())
  }, [key])

  useEffect(() => {
    const reloj = setTimeout(() => apuntar(busca ? q : ''), deEjemplo ? 0 : 400)
    return () => clearTimeout(reloj)
  }, [q, busca, deEjemplo])

  const poner = (texto, ejemplo = false) => {
    setDeEjemplo(ejemplo)
    setEscrito(texto)
    // Lo que estaba tocado es de la pared de antes.
    if (estado.id) acciones.soltar(estado.id)
  }
  const borrar = () => { poner(''); campo.current.focus() }

  // En el teléfono el teclado se come media pantalla: la caja sube hasta la barra para que
  // lo que va saliendo quede a la vista.
  const alEnfocar = () => {
    traerResultados()
    if (!v.desde(1024)) setTimeout(() => fila.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 260)
  }
  // Al pulsar un ejemplo, si lo que sale no cabe entero. En ordenador sube la pregunta hasta la
  // barra, que así el titular no se queda partido por la mitad.
  const ancha = v.desde(1024)
  const traer = useCallback((panel) => {
    if (panel.getBoundingClientRect().bottom < window.innerHeight - 8) return
    if (ancha) fila.current.scrollIntoView({ block: 'start', behavior: 'smooth' })
    else panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [ancha])
  const teclas = (e) => {
    if (e.key === 'Escape' && escrito) { e.preventDefault(); borrar() }
    if (e.key === 'Enter' && !v.desde(1024)) campo.current.blur()
  }

  const ficha = (x, primera) => (
    <Pieza
      key={x.id}
      x={colgada(x, lang, v.desde(640))}
      p={p}
      lang={lang}
      estado={estado}
      acciones={acciones}
      prisa={PARED[lang].indexOf(x) < 3}
      className={`${x.grande ? 'pz-grande' : ''} ${primera ? 'pz-delante' : ''}`}
    />
  )

  const pared = (
    <div className="pared">
      {enParejas(PARED[lang]).map((x) => (Array.isArray(x)
        ? <Pareja key={x[0].id} piezas={x} tocada={estado.id}>{ficha}</Pareja>
        : ficha(x)))}
    </div>
  )

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section className="p1">
          <header className="p1-cabeza">
            <div className="p1-dicho">
              <Dicho p={p} />
            </div>
            <Empezar t={t} lang={lang} gratis={p.gratis} className="p1-empezar" />
          </header>

          <div ref={fila} className="p1-pregunta" onPointerEnter={() => { traerResultados(); traerDemos() }}>
            <div className="p1-caja">
              <Search aria-hidden="true" className="p1-lupa" />
              <label htmlFor="p1-campo">{w.pregunta}</label>
              <input
                ref={campo}
                id="p1-campo"
                type="text"
                placeholder={w.escribe}
                autoComplete="off"
                spellCheck="false"
                enterKeyHint="search"
                maxLength={120}
                value={escrito}
                onChange={(e) => poner(e.target.value)}
                onFocus={alEnfocar}
                onKeyDown={teclas}
              />
              {escrito && (
                <button type="button" onClick={borrar} aria-label={w.borrar} className="p1-borrar"><X size={24} /></button>
              )}
            </div>
            <div className="p1-bajo">
              {!escrito && (
                <ul aria-label={w.porEjemplo} className="p1-ejemplos">
                  <li aria-hidden="true" className="max-lg:hidden">{w.porEjemplo}</li>
                  {w.ejemplos.map((e) => (
                    <li key={e}><button type="button" onClick={() => poner(e, true)}>{entreComillas(e, lang)}</button></li>
                  ))}
                </ul>
              )}
              <p role="status" className="p1-pista">
                {busca ? cuenta || w.buscando : v.desde(1024) ? w.pista : w.pistaMovil}
              </p>
            </div>
          </div>

          <div onPointerEnter={traerDemos}>
            {busca ? (
              <Suspense fallback={pared}>
                <Resultados
                  q={q} t={t} p={p} lang={lang} estado={estado} acciones={acciones}
                  enSeguida={deEjemplo} traer={traer} alContar={alContar}
                >
                  {pared}
                </Resultados>
              </Suspense>
            ) : pared}
          </div>
        </section>
        <DentroFilas t={t} lang={lang} />
      </div>
    </div>
  )
}
