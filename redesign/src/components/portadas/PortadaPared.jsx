import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import Dentro from './Dentro'
import Casilla from './pared/Casilla'
import { traerDemos, useTocada } from './pared/tocada'
import { Nudos } from '../Plano'
import { PORTADAS, entreComillas } from '../../data/portadas'
import { altoDe } from '../../lib/escena'
import { PARED } from '../../lib/pared'
import { useVentana } from '../../lib/ventana'
import './cara.css'
import './pared.css'

// Portada 1, «Escribe lo que quieres». La página es la pared: una rejilla de piezas del
// catálogo, quietas hasta que se tocan, y en la casilla grande lo que se dice y la caja. Al
// escribir, las casillas se quedan con lo que sirve.

const FOTOS = import.meta.glob(
  '../../assets/piezas/{es,en}/{components-galeria-paneles,components-nota-asoma,components-codigo-casillas,components-haz-laser,components-haz-laser-grande}.webp',
  { eager: true, query: '?url&no-inline', import: 'default' },
)

// La ancha lleva su foto y su medida, que en el teléfono, con una sola columna, no hacen falta.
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

  const comun = { p, lang, estado, acciones }
  const pared = PARED[lang].map((x, i) => (
    <Casilla key={x.id} {...comun} x={colgada(x, lang, v.desde(640))} sitio={'cabd'[i]} prisa={i < 2} />
  ))

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section className="c1" onPointerEnter={() => { traerResultados(); traerDemos() }}>
          <div className="cartel c1-dicho">
            <h1>{p.titular}</h1>
            <p className="cartel-para">{p.para}<br />{p.gratis}.</p>

            <div ref={caja} className="c1-busca">
              <label htmlFor="c1-campo" className="sr-only">{w.pregunta}</label>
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
            <Suspense fallback={pared}>
              <Resultados q={q} t={t} {...comun} enSeguida={deEjemplo} alContar={alContar} pared={pared} />
            </Suspense>
          ) : pared}
        </section>
        <Dentro t={t} lang={lang} forma="en-rejilla" />
      </div>
    </div>
  )
}
