import { useCallback, useEffect, useRef, useState } from 'react'
import { Ventana } from './Muestras'
import { useAncho, useEjemplo } from './ejemplos'
import { SONDAS, conSonda } from '../../data/caza'
import { fechaLarga } from '../../lib/fecha'
import { useVentana } from '../../lib/ventana'
import '../codigo.css'
import './caza.css'

// Un paso de «¿Esto que me ha dado funciona?»: una pieza que hizo un agente, con un fallo
// dentro, y quien llega la usa hasta que lo ve. No hay nota ni respuesta correcta: la pieza
// avisa cuando el fallo ya está en pantalla y entonces se dice qué era y cómo se pide.
//
// Son tres hijos de la misma rejilla y no dos columnas: en un móvil la pieza va justo
// debajo de lo que hay que hacer, y en un ordenador, al lado.
export default function Caza({ encargo, paso, cabeza, seguir, siguiente, lang, t }) {
  const d = paso[lang]
  const [cazado, setCazado] = useState(false)
  const [arreglada, setArreglada] = useState(false)
  const cazar = useCallback(() => setCazado(true), [])
  const dicho = useRef(null)
  const figura = useRef(null)
  const n = arreglada ? 2 : 1

  // Lo que se cuenta sale debajo de la pieza, que en un móvil puede quedar fuera.
  useEffect(() => {
    if (cazado) dicho.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [cazado])

  // Al cambiar de una a otra hay que volver a usarla, así que se acerca entera.
  const cambiar = () => {
    setArreglada((v) => !v)
    if (figura.current.getBoundingClientRect().top < 56) figura.current.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }

  const Pieza = paso.caza === 'horario' ? Estrecha : paso.caza === 'aviso' ? Codigo : Viva
  return (
    <>
      <div className="px-5 sm:px-9 pt-8 lg:pt-10 min-w-0">{cabeza}</div>

      <div className="px-5 sm:px-9 py-7 lg:py-8 min-w-0 bg-panel max-lg:mt-6 max-lg:border-y lg:border-l border-linea lg:col-start-2 lg:row-start-1 lg:row-span-2">
        <figure ref={figura} className="m-0 scroll-mt-20 lg:sticky lg:top-20">
          <Pieza key={paso.id} encargo={encargo} paso={paso} n={n} primero={encargo.pasos[0] === paso} arreglada={arreglada} onCaza={cazar} lang={lang} t={t} />
          <figcaption className="mt-4 text-sm text-tinta-suave text-center text-pretty">
            {arreglada ? t.cazaBien
              : (paso.suyo ? t.cazaSuyo : t.cazaPuesto)(encargo.probado[0], fechaLarga(encargo.fecha, lang))}
          </figcaption>
          {cazado && (
            <p className="mt-4 text-center">
              <button type="button" aria-pressed={arreglada} onClick={cambiar} className="boton-2">
                {arreglada ? t.encargoAntes : t.encargoDespues}
              </button>
            </p>
          )}
        </figure>
      </div>

      <div className="px-5 sm:px-9 pb-8 lg:pb-10 min-w-0">
        <div role="status">
          {cazado && (
            <div className="entra pt-7">
              <p ref={dicho} className="scroll-mb-28 text-2xl font-extrabold tracking-tight leading-[1.2] text-tinta max-w-[26ch] text-balance">{d.ves}</p>
              <p className="mt-2 text-base text-tinta max-w-[50ch] text-pretty">{d.porque}</p>
              <h3 className="mt-6 text-sm font-semibold text-tinta">{t.cazaDilo}</h3>
              <blockquote className="mt-1.5 pl-4 border-l-[3px] border-tinta text-base text-tinta max-w-[52ch] text-pretty">{d.dilo}</blockquote>
            </div>
          )}
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {!cazado && <button type="button" onClick={cazar} className="boton-2 max-sm:w-full">{t.cazaQue}</button>}
          <button type="button" onClick={seguir} className={`${cazado ? 'boton-1' : 'boton-2'} max-sm:w-full`}>{siguiente}</button>
        </div>
      </div>
    </>
  )
}

// ------------------------------------------------------------ una pieza que se usa

// Lo que mide cada una: así se le pidieron al agente, y a la que no le cabía se le dio más.
const ANCHO = 360
const ALTO = 420
const MAS_ALTAS = { 'cuenta-es': 468 }

// La pieza corre dentro de un marco cerrado: puede ejecutar lo suyo y nada más. No ve la
// página, no guarda nada y no sale a ningún sitio; lo único que se le escucha es «caza».
function Viva({ encargo, paso, n, primero, onCaza, lang }) {
  const alto = MAS_ALTAS[`${paso.caza}-${lang}`] ?? ALTO
  const html = useEjemplo(encargo, lang, `${paso.caza}-${n}`)
  const [caja, w] = useAncho()
  const { h, desde } = useVentana()
  const marco = useRef(null)

  useEffect(() => {
    const oir = (e) => { if (e.source === marco.current?.contentWindow && e.data === 'caza') onCaza() }
    addEventListener('message', oir)
    return () => removeEventListener('message', oir)
  }, [onCaza])

  // En un ordenador, la pieza entera y su botón de debajo sin bajar la página. El primer
  // paso lleva encima la cabecera del encargo.
  const cabe = desde(1024) ? (h - (primero ? 420 : 330)) / alto : 1.15
  const escala = Math.min(w / ANCHO, Math.max(0.9, Math.min(1.4, cabe))) || 1
  return (
    <div ref={caja} data-demo>
      <div className="relative mx-auto overflow-hidden bg-white outline outline-1 outline-tinta" style={{ width: ANCHO * escala, height: alto * escala }}>
        {html && (
          <iframe
            key={n} ref={marco} title={paso[lang].pieza} sandbox="allow-scripts allow-forms"
            srcDoc={n === 1 ? conSonda(html, SONDAS[paso.caza][lang]) : html}
            style={{ width: ANCHO, height: alto, transform: `scale(${escala})` }}
            className="absolute top-0 left-0 max-w-none border-0 bg-white origin-top-left"
          />
        )}
      </div>
    </div>
  )
}

// -------------------------------------------------------------- una que se estrecha

function Estrecha({ encargo, paso, n, onCaza, lang, t }) {
  const html = useEjemplo(encargo, lang, `${paso.caza}-${n}`)
  const mirar = useCallback((ancho) => { if (ancho <= 400) onCaza() }, [onCaza])
  return <Ventana html={html} titulo={paso[lang].pieza} onAncho={mirar} t={t} />
}

// ------------------------------------------------------------------- una que se lee

function Codigo({ encargo, paso, n, arreglada, onCaza, lang }) {
  const d = paso[lang]
  const texto = useEjemplo(encargo, lang, `${paso.caza}-${n}`)
  const [tocada, setTocada] = useState(null)
  const lineas = texto.trimEnd().split('\n')
  const buena = (i) => lineas[i]?.includes(d.delata)
  return (
    <div data-demo>
      <div className="lg-codigo cz-codigo">
        <p className="cz-nombre">{d.pieza}</p>
        <ol>
          {lineas.map((linea, i) => (
            <li key={`${n}-${i}`}>
              <button
                type="button" disabled={arreglada}
                onClick={() => { setTocada(i); if (buena(i)) onCaza() }}
                className={!arreglada && tocada === i ? (buena(i) ? 'cz-esa' : 'cz-otra') : undefined}
              >
                <span aria-hidden="true" className="lg-numero">{i + 1}</span>
                <span>{linea || ' '}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p role="status" className="text-base text-tinta text-center text-pretty">
        {!arreglada && tocada !== null && !buena(tocada) && <span className="block mt-4">{d.otra}</span>}
      </p>
    </div>
  )
}
