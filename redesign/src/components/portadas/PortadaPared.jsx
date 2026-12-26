import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import DentroFilas from './DentroFilas'
import Dicho from './Dicho'
import Empezar from './Empezar'
import Pieza from './pared/Pieza'
import { traerDemos, useTocada } from './pared/tocada'
import { LogoVivo } from './Trozos'
import { Nudos } from '../Plano'
import { PORTADAS, entreComillas } from '../../data/portadas'
import { PARED } from '../../lib/pared'
import { useEsOscuro } from '../../lib/tema'
import { useVentana } from '../../lib/ventana'
import './portadas.css'
import './pared.css'

// Portada 1, «Escribe lo que quieres». Una caja y una pared de piezas del catálogo: están
// quietas hasta que se tocan, y al escribir la pared se queda con lo que sirve.

const FOTOS = import.meta.glob(
  '../../assets/piezas/{es,en}/{components-curvas-nivel-grande,components-nota-asoma,concepts-neumorphism,components-acordeon-faq,components-color-depth,components-tarjeta-holo-grande,components-linea-pensando,components-desliza-confirma}.webp',
  { eager: true, query: '?url&no-inline', import: 'default' },
)
const fotoDe = (x, lang) => FOTOS[`../../assets/piezas/${lang}/${x.id}${x.grande ? '-grande' : ''}.webp`]

const traerResultados = () => import('./pared/Resultados')
const Resultados = lazy(traerResultados)

// Las de casilla sencilla van de dos en dos para que en el móvil compartan renglón. Al tocar
// una, la pareja se abre: esa arriba y a todo lo ancho, y la otra debajo.
function enParejas(piezas) {
  const sale = []
  for (const x of piezas) {
    const ultima = sale.at(-1)
    if (x.grande || x.logo) sale.push(x)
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
  const oscuro = useEsOscuro()
  const v = useVentana()
  const [estado, acciones] = useTocada()

  const [escrito, setEscrito] = useState('')
  const [deEjemplo, setDeEjemplo] = useState(false)
  const [cuenta, setCuenta] = useState('')
  const campo = useRef(null)
  const fila = useRef(null)
  const q = useDeferredValue(escrito).trim()
  const busca = q.length > 1

  const alContar = useCallback((texto) => setCuenta(texto), [])
  useEffect(() => { if (!busca) setCuenta('') }, [busca])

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
    if (v.w < 1024) setTimeout(() => fila.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 260)
  }
  const teclas = (e) => {
    if (e.key === 'Escape' && escrito) { e.preventDefault(); borrar() }
    if (e.key === 'Enter' && v.w < 1024) campo.current.blur()
  }

  const ficha = (x, primera) => (
    <Pieza
      key={x.id}
      x={x}
      p={p}
      lang={lang}
      etiqueta={w.copiar}
      foto={fotoDe(x, lang)}
      estado={estado}
      acciones={acciones}
      conFrase
      amplia={x.grande}
      prisa={x === PARED[lang][0]}
      dentro={x.logo && <LogoVivo t={t} color={oscuro ? '#fafafa' : '#18181b'} className="pz-logo" />}
      className={`pz-${x.clave} ${x.grande ? 'pz-grande' : x.logo ? 'pz-alta' : ''} ${primera ? 'pz-delante' : ''}`}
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
            {!escrito && (
              <div className="p1-ejemplos">
                <p>{w.porEjemplo}</p>
                <ul>
                  {w.ejemplos.map((e) => (
                    <li key={e}><button type="button" onClick={() => poner(e, true)}>{entreComillas(e, lang)}</button></li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <p role="status" className="p1-pista">{busca ? cuenta || w.buscando : w.pista}</p>

          <div onPointerEnter={traerDemos}>
            {busca ? (
              <Suspense fallback={pared}>
                <Resultados
                  q={q} t={t} p={p} lang={lang} estado={estado} acciones={acciones}
                  enSeguida={deEjemplo} alContar={alContar}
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
