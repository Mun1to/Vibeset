import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import Dentro from './Dentro'
import Elegida from './pared/Elegida'
import { traerDemos, useTocada } from './pared/tocada'
import { Nudos } from '../Plano'
import { PORTADAS, entreComillas } from '../../data/portadas'
import { REPOSO } from '../../lib/pared'
import { useVentana } from '../../lib/ventana'
import './cara.css'
import './pared.css'

// Portada 1, «Escribe lo que quieres». La caja es lo grande, y debajo hay una sola pieza, con
// su nombre y lo que se copia para el agente: de entrada, uno de los ejemplos ya contestado. Al
// escribir, esa pieza pasa a ser la que sirve.

// La que se ve al entrar está en marcha desde el principio: es una lista de preguntas, que no
// hace nada hasta que se pulsa una. Se monta cuando el navegador se queda libre.
const EN_MARCHA = { id: REPOSO.es.id, viva: true, pulsada: true }
const NADA = { tocar() {}, soltar() {}, pulsar() {} }
const PARADA = { id: null }

function useLibre() {
  const [libre, setLibre] = useState(false)
  useEffect(() => {
    const [pedir, dejar] = window.requestIdleCallback ? [requestIdleCallback, cancelIdleCallback] : [(f) => setTimeout(f, 400), clearTimeout]
    const id = pedir(() => setLibre(true), { timeout: 1500 })
    return () => dejar(id)
  }, [])
  return libre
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

export default function PortadaPared({ t, lang }) {
  const p = PORTADAS[lang]
  const w = p.pared
  const v = useVentana()
  const { key } = useLocation()
  const [estado, acciones] = useTocada()
  const libre = useLibre()

  const [escrito, setEscrito] = useState(enLaDireccion)
  const [deEjemplo, setDeEjemplo] = useState(false)
  const [cuenta, setCuenta] = useState('')
  const campo = useRef(null)
  const caja = useRef(null)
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

  // En el teléfono la caja sube hasta la barra, para que se vea lo que va saliendo.
  const subir = (ms) => { if (!v.desde(1024)) setTimeout(() => caja.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }), ms) }
  const poner = (texto, ejemplo = false) => {
    setDeEjemplo(ejemplo)
    setEscrito(texto)
    if (estado.id) acciones.soltar(estado.id)
    if (ejemplo) subir(60)
  }
  const borrar = () => { poner(''); campo.current.focus() }
  const teclas = (e) => {
    if (e.key === 'Escape' && escrito) { e.preventDefault(); borrar() }
    if (e.key === 'Enter' && !v.desde(1024)) campo.current.blur()
  }

  const x = REPOSO[lang]
  const reposo = <Elegida p={p} lang={lang} estado={libre ? EN_MARCHA : PARADA} acciones={NADA} x={{ ...x, clase: w.ejemploSeLlama(w.ejemplos[x.ejemplo]) }} />

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section className="c1" onPointerEnter={() => { traerResultados(); traerDemos() }}>
          <div className="cartel c1-dicho">
            <h1>{p.titular}</h1>
            <p className="cartel-para">{p.para} <br />{p.gratis}.</p>

            <div ref={caja} className="c1-busca">
              <label htmlFor="c1-campo" className="sr-only">{w.pregunta}</label>
              <Search aria-hidden="true" />
              <input
                ref={campo}
                id="c1-campo"
                type="text"
                placeholder={w.pregunta}
                autoComplete="off"
                spellCheck="false"
                enterKeyHint="search"
                maxLength={120}
                value={escrito}
                onChange={(e) => poner(e.target.value)}
                onFocus={() => { traerResultados(); subir(260) }}
                onKeyDown={teclas}
              />
              {escrito && <button type="button" onClick={borrar} aria-label={w.borrar} className="c1-borrar"><X size={26} /></button>}
            </div>
            <div className="c1-bajo">
              {!escrito && (
                <ul aria-label={w.porEjemplo}>
                  {w.ejemplos.map((e) => <li key={e}><button type="button" onClick={() => poner(e, true)}>{entreComillas(e, lang)}</button></li>)}
                </ul>
              )}
              <p role="status">{busca ? cuenta || w.buscando : ''}</p>
            </div>
          </div>

          {busca ? (
            <Suspense fallback={reposo}>
              <Resultados q={q} t={t} p={p} lang={lang} estado={estado} acciones={acciones} enSeguida={deEjemplo} alContar={alContar} reposo={reposo} />
            </Suspense>
          ) : reposo}
        </section>
        <Dentro t={t} lang={lang} />
      </div>
    </div>
  )
}
