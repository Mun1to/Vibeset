import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import Dentro from './Dentro'
import { traerDemos, useTocada } from './pared/tocada'
import { Nudos } from '../Plano'
import { DE_LOS_EJEMPLOS } from '../../data/pared'
import { PORTADAS, entreComillas } from '../../data/portadas'
import { useVentana } from '../../lib/ventana'
import './cara.css'
import './pared.css'

// Portada 1, «Escribe lo que quieres». La caja es lo grande, y debajo, tres ejemplos con la foto
// de lo que contestan. Al escribir o al pulsar uno sale una sola pieza, con su nombre y lo que
// se copia para el agente.

const FOTOS = import.meta.glob(
  '../../assets/piezas/{es,en}/{concepts-responsive-mobile-first,components-acordeon-faq,components-galeria-paneles}.webp',
  { eager: true, query: '?url&no-inline', import: 'default' },
)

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

  const ejemplos = (
    <ul aria-label={w.porEjemplo} className="c1-ejemplos">
      {w.ejemplos.map((e, i) => (
        <li key={e}>
          <button type="button" onClick={(ev) => { poner(e, true); if (!ev.detail) campo.current.focus() }}>
            <img src={FOTOS[`../../assets/piezas/${lang}/${DE_LOS_EJEMPLOS[i]}.webp`]} alt="" width="720" height="450" decoding="async" />
            {entreComillas(e, lang)}
          </button>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section className={`c1 ${busca ? '' : 'c1-reposo'}`} onPointerEnter={() => { traerResultados(); traerDemos() }}>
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
            <p role="status" className="c1-cuenta">{busca ? cuenta || w.buscando : ''}</p>
          </div>

          {busca ? (
            <Suspense fallback={ejemplos}>
              <Resultados q={q} t={t} p={p} lang={lang} estado={estado} acciones={acciones} enSeguida={deEjemplo} alContar={alContar} reposo={ejemplos} />
            </Suspense>
          ) : ejemplos}
        </section>
        <Dentro t={t} lang={lang} />
      </div>
    </div>
  )
}
