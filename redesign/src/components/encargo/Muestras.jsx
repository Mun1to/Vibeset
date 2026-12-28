import { useEffect, useId, useRef, useState } from 'react'
import { animate } from 'framer-motion'
import { Cota } from '../Plano'
import { huecosDe, rellenar, trozosDePlantilla, valoresDe } from '../../lib/encargo'
import { conAncho, corteLimpio } from '../../lib/marco'
import { useAncho, useEjemplo } from './ejemplos'
import { Archivo, Captura } from './Piezas'

// Lo que tiene que salir en cada paso de un encargo, al lado de lo que hay que hacer.

// Una página a su ancho de verdad, reducida para que quepa. Sin guiones y sin poder
// pulsarse: sus enlaces llevan a perfiles que no existen.
// Con `corta`, la página se enseña hasta ese alto como mucho, sin partir nada, y lo que sobra
// se rellena con su propio fondo.
export function Pagina({ html, titulo, ancho, alto, escala, onCarga, corta }) {
  const alCargar = (e) => {
    const marco = e.currentTarget
    if (onCarga) conAncho(marco, ancho, onCarga)
    if (corta) conAncho(marco, ancho, (doc) => {
      const vista = doc.defaultView
      const fondo = [doc.body, doc.documentElement].map((x) => vista.getComputedStyle(x).backgroundColor).find((c) => c !== 'rgba(0, 0, 0, 0)')
      marco.style.clipPath = `inset(0 0 calc(100% - ${corteLimpio(doc, corta)}px) 0)`
      ;(marco.closest('.gu-vista') ?? marco.parentElement).style.background = fondo ?? '#fff'
    })
  }
  return (
    <iframe
      srcDoc={html}
      title={titulo}
      tabIndex={-1}
      sandbox="allow-same-origin"
      onLoad={alCargar}
      style={{ width: ancho, height: alto, transform: `scale(${escala})` }}
      className="absolute top-0 left-0 max-w-none border-0 bg-white origin-top-left pointer-events-none"
    />
  )
}

// ------------------------------------------------------------------ la petición

// La parte de la petición que habla de ti, escribiéndose mientras rellenas.
function Huecos({ encargo, muestra, campos, lang, t }) {
  const partes = [muestra.parte].flat().map((id) => encargo.peticion.find((p) => p.id === id)[lang].texto)
  const huecos = huecosDe(encargo, lang)
  const valores = valoresDe(encargo, campos, lang)
  return (
    <figure className="m-0">
      <figcaption className="text-sm text-tinta-suave">{t.encargoAsi}</figcaption>
      <div className="mt-4 flex flex-col gap-4 text-lg leading-[1.5] text-tinta break-words">
        {partes.join('\n').split('\n').map((linea) => (
          <p key={linea}>
            {trozosDePlantilla(linea, valores, huecos).map((x, i) =>
              !x.id ? <span key={i}>{x.texto}</span>
                : <span key={i} className={x.lleno ? 'border-b-2 border-tinta' : 'border-b border-dashed border-tinta-suave text-tinta-suave'}>{x.texto}</span>
            )}
          </p>
        ))}
      </div>
    </figure>
  )
}

// La petición entera con sus cuatro partes nombradas al margen. Al señalar una se lee
// qué pasa cuando falta.
function Peticion({ encargo, campos, lang }) {
  const [cual, setCual] = useState('limites')
  const huecos = huecosDe(encargo, lang)
  const valores = valoresDe(encargo, campos, lang)
  return (
    <ol className="flex flex-col">
      {encargo.peticion.map((p) => {
        const d = p[lang]
        const activa = p.id === cual
        return (
          <li
            key={p.id}
            onMouseEnter={() => setCual(p.id)}
            className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_11rem] gap-x-5 pb-5"
          >
            <div className={`max-sm:order-last sm:border-r pl-0 sm:pr-5 transition-colors ${activa ? 'border-tinta' : 'border-linea-viva'}`}>
              <p data-copiar className="text-sm text-tinta whitespace-pre-line text-pretty">
                {rellenar(d.texto, valores, huecos)}
              </p>
            </div>
            <div className="max-sm:pb-1">
              <button
                type="button"
                onClick={() => setCual(p.id)}
                aria-expanded={activa}
                className={`block min-h-6 text-left text-sm cursor-pointer transition-colors ${activa ? 'font-bold text-tinta' : 'font-medium text-tinta-suave hover:text-tinta'}`}
              >
                {d.rotulo}
              </button>
              {/* Al lado se guarda su sitio aunque no se lea, para que señalar otra parte
                  no empuje las de abajo. En un móvil van una debajo de otra y se abre. */}
              <p className={`mt-1 text-sm text-tinta-suave text-pretty ${activa ? '' : 'max-sm:hidden sm:invisible'}`}>{d.por}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

// ------------------------------------------------------------------- el teléfono

const textosDe = (doc) => {
  const paseo = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT)
  const nodos = []
  while (paseo.nextNode()) if (paseo.currentNode.data.trim()) nodos.push(paseo.currentNode)
  return nodos
}

const cajaDe = (r) => ({ x: r.left, y: r.top, w: r.width, h: r.height })

// Dónde están los huecos que dejó el agente: los corchetes del texto, por un lado, y los
// enlaces que todavía no llevan a ningún sitio, por otro.
function cajasDeHuecos(doc) {
  const cajas = []
  for (const nodo of textosDe(doc)) {
    for (const m of nodo.data.matchAll(/\[[^\]]+\]/g)) {
      const trozo = doc.createRange()
      trozo.setStart(nodo, m.index)
      trozo.setEnd(nodo, m.index + m[0].length)
      cajas.push(cajaDe(trozo.getBoundingClientRect()))
    }
  }
  const enlaces = [...doc.querySelectorAll('a[href^="["]')].map((a) => cajaDe(a.getBoundingClientRect()))
  return [cajas, enlaces]
}

// Y qué cambió de una respuesta a la siguiente: los textos que antes no estaban y los
// enlaces que ahora llevan a otro sitio.
function cajasDeCambios(doc, htmlAntes) {
  const antes = new DOMParser().parseFromString(htmlAntes, 'text/html')
  const textos = new Set(textosDe(antes).map((n) => n.data.trim()))
  const destinos = new Set([...antes.querySelectorAll('a')].map((a) => a.getAttribute('href')))
  const cajas = []
  for (const nodo of textosDe(doc)) {
    if (textos.has(nodo.data.trim())) continue
    const trozo = doc.createRange()
    trozo.selectNodeContents(nodo)
    cajas.push(cajaDe(trozo.getBoundingClientRect()))
  }
  for (const a of doc.querySelectorAll('a')) {
    if (!destinos.has(a.getAttribute('href'))) cajas.push(cajaDe(a.getBoundingClientRect()))
  }
  return cajas
}

const MOVIL = 360

// Las marcas que comparten nota: un marco alrededor de cada una y, si hay sitio al lado,
// una línea hasta la llave donde se lee qué son. El tramo de dentro va siempre en tinta
// oscura, que la página de ejemplo es blanca en los dos temas.
function Marcas({ cajas, nota, escala, sitio }) {
  if (cajas.length === 0) return null
  const medio = (c) => (c.y + c.h / 2) * escala
  const arriba = Math.min(...cajas.map(medio))
  const abajo = Math.max(...cajas.map(medio))
  // Si hay otra marca más a la derecha en el mismo renglón, la línea sale de esa: si no,
  // cruzaría por encima de lo que la otra está señalando.
  const ultima = (c) => !cajas.some((o) => o.x > c.x && Math.abs(o.y - c.y) < c.h)
  return (
    <>
      {cajas.map((c, i) => (
        <span key={i} aria-hidden="true">
          <span
            className="absolute border-[1.5px] border-zinc-900"
            style={{ left: c.x * escala - 4, top: c.y * escala - 2, width: c.w * escala + 8, height: c.h * escala + 4 }}
          />
          {sitio > 0 && ultima(c) && (
            <>
              <span className="absolute h-px bg-zinc-900" style={{ top: medio(c), left: (c.x + c.w) * escala + 4, right: 0 }} />
              <span className="absolute h-px w-5 bg-tinta" style={{ top: medio(c), left: '100%' }} />
            </>
          )}
        </span>
      ))}
      {sitio > 0 && (
        <>
          <span aria-hidden="true" className="absolute w-px bg-tinta" style={{ left: 'calc(100% + 1.25rem)', top: arriba, height: abajo - arriba + 1 }} />
          <p
            className="absolute -translate-y-1/2 text-sm font-semibold text-tinta text-pretty"
            style={{ left: 'calc(100% + 2rem)', top: (arriba + abajo) / 2, width: sitio }}
          >
            {nota}
          </p>
        </>
      )}
    </>
  )
}

// La página en un móvil de 360, con lo que importa señalado y unido a su nota.
function Telefono({ encargo, muestra, paso, lang, t }) {
  const [antes, setAntes] = useState(false)
  const html = useEjemplo(encargo, lang, antes ? muestra.antes : muestra.ejemplo)
  const otro = useEjemplo(encargo, lang, muestra.antes ?? muestra.ejemplo)
  const [caja, w] = useAncho()
  const [medida, setMedida] = useState({ alto: 800, cajas: [], enlaces: [] })

  const alLado = w >= 430
  const escala = Math.min(0.75, (alLado ? w - 170 : w) / MOVIL) || 0.75
  const huecos = muestra.marca === 'huecos' || antes

  const medir = (doc) => {
    if (!doc?.body) return
    const [cajas, enlaces] = huecos ? cajasDeHuecos(doc) : [cajasDeCambios(doc, otro), []]
    setMedida({ alto: Math.max(700, Math.ceil(doc.body.getBoundingClientRect().height)), cajas, enlaces })
  }

  const ancho = MOVIL * escala
  const sitio = alLado ? w - ancho - 32 : 0
  const { nota, notaEnlace } = (antes ? encargo.pasos.find((p) => p.muestra.marca === 'huecos') : paso)[lang]

  return (
    <figure ref={caja} className="m-0">
      <div style={{ width: ancho }} className={alLado ? '' : 'mx-auto'}>
        <Cota>{MOVIL} px</Cota>
        <div className="relative mt-2 outline outline-1 outline-tinta" style={{ height: medida.alto * escala }}>
          <div className="absolute inset-0 overflow-hidden bg-white">
            {html && otro && (
              <Pagina
                key={antes ? 'antes' : 'ahora'}
                html={html} titulo={encargo[lang].nombre}
                ancho={MOVIL} alto={medida.alto} escala={escala} onCarga={medir}
              />
            )}
          </div>
          <Marcas cajas={medida.cajas} nota={nota} escala={escala} sitio={sitio} />
          {alLado && <Marcas cajas={medida.enlaces} nota={notaEnlace} escala={escala} sitio={sitio} />}
        </div>
      </div>

      {!alLado && <p className="mt-4 text-sm font-semibold text-tinta text-center text-pretty">{nota}</p>}

      <figcaption className="mt-4 text-sm text-tinta-suave text-pretty">{paso[lang].pie}</figcaption>
      {muestra.antes && (
        <button type="button" aria-pressed={antes} onClick={() => setAntes((v) => !v)} className="boton-2 mt-4">
          {antes ? t.encargoDespues : t.encargoAntes}
        </button>
      )}
    </figure>
  )
}

// ------------------------------------------------------------ la ventana que cede

const ANCHOS = [[360, 'encargoMovil'], [768, 'encargoTableta'], [1280, 'encargoOrdenadorAncho']]
const MIN = 320
const MAX = 1280

// La misma página con el ancho en la mano: es la comprobación que casi nadie hace y la
// que decide si se puede leer donde se va a leer. El mando va encima de la ventana, que
// al estrecharse crece hacia abajo, y así no se mueve mientras se arrastra.
export function Ventana({ html, titulo, pie, onAncho, t }) {
  const [caja, w] = useAncho()
  const [ancho, setAncho] = useState(MAX)
  const id = useId()
  const viaje = useRef(null)
  const escala = Math.min(1, w / ancho) || 1
  const bajo = Math.min(300, w * 0.62)
  const alto = bajo + (420 - bajo) * (MAX - ancho) / (MAX - MIN)

  useEffect(() => () => viaje.current?.stop(), [])
  useEffect(() => { onAncho?.(ancho) }, [ancho, onAncho])
  const llevar = (hasta) => {
    viaje.current?.stop()
    viaje.current = animate(ancho, hasta, { duration: 0.45, ease: [0.2, 0.8, 0.2, 1], onUpdate: (v) => setAncho(Math.round(v)) })
  }

  return (
    <figure className="m-0">
      {pie && <figcaption className="mb-3 text-sm text-tinta text-pretty">{pie}</figcaption>}
      <label htmlFor={id} className="sr-only">{t.encargoAncho}</label>
      <input
        id={id} type="range" min={MIN} max={MAX} value={ancho}
        onChange={(e) => { viaje.current?.stop(); setAncho(Number(e.target.value)) }}
        className="deslizador"
      />
      <div className="flex justify-between gap-2">
        {ANCHOS.map(([px, nombre]) => (
          <button
            key={px} type="button" onClick={() => llevar(px)} aria-pressed={ancho === px}
            className={`min-h-11 text-sm cursor-pointer border-b-[3px] transition-colors ${ancho === px ? 'font-bold text-tinta border-tinta' : 'font-medium text-tinta-suave border-transparent hover:text-tinta'}`}
          >
            {t[nombre]} {px}
          </button>
        ))}
      </div>
      <div ref={caja} className="mt-5 lg:min-h-[28rem]">
        <div style={{ width: ancho * escala || '100%' }} className="mx-auto">
          <Cota>{ancho} px</Cota>
          <div className="relative mt-2 overflow-hidden bg-white outline outline-1 outline-tinta" style={{ height: alto }}>
            {html && w > 0 && (
              <Pagina html={html} titulo={titulo} ancho={ancho} alto={alto / escala} escala={escala} />
            )}
          </div>
        </div>
      </div>
    </figure>
  )
}

function VentanaDelPaso({ encargo, muestra, paso, lang, t }) {
  const html = useEjemplo(encargo, lang, muestra.ejemplo)
  return <Ventana html={html} titulo={encargo[lang].nombre} pie={paso[lang].pie} t={t} />
}

// ------------------------------------------------------------------ una sobre otra

// En un teléfono, la de siempre abre con un dibujo: se baja hasta donde dice algo.
const alTitular = (doc) => {
  const el = doc.querySelector('[data-cebo=titular]')
  if (el) doc.defaultView.scrollTo(0, el.getBoundingClientRect().top + doc.defaultView.scrollY - 60)
}

// Dos páginas en el mismo sitio y una raya que se arrastra: a la izquierda se ve la primera
// y a la derecha, la segunda. Vale el dedo encima, el mando de debajo o sus dos nombres.
export function Compara({ encargo, muestra, paso, lang, t }) {
  const antes = useEjemplo(encargo, lang, muestra.antes)
  const despues = useEjemplo(encargo, lang, muestra.ejemplo)
  const [caja, w] = useAncho()
  const [corte, setCorte] = useState(50)
  const viaje = useRef(null)
  const d = paso[lang]
  // Con sitio, como en un ordenador; en un móvil, como en un móvil.
  const ancho = w >= 460 ? 1280 : MOVIL
  const escala = w / ancho || 1
  const alto = ancho === MOVIL ? 560 : 800

  useEffect(() => () => viaje.current?.stop(), [])
  const llevar = (hasta) => {
    viaje.current?.stop()
    viaje.current = animate(corte, hasta, { duration: 0.6, ease: [0.2, 0.8, 0.2, 1], onUpdate: setCorte })
  }
  const seguirDedo = (e) => {
    if (e.type === 'pointermove' && !e.buttons) return
    viaje.current?.stop()
    const { left, width } = e.currentTarget.getBoundingClientRect()
    setCorte(Math.max(0, Math.min(100, ((e.clientX - left) / width) * 100)))
  }

  return (
    <figure className="m-0">
      <div
        ref={caja} data-demo onPointerDown={seguirDedo} onPointerMove={seguirDedo}
        className="relative overflow-hidden bg-white outline outline-1 outline-tinta cursor-ew-resize select-none touch-pan-y"
        style={{ height: alto * escala }}
      >
        {despues && w > 0 && <Pagina html={despues} titulo={d.despues} ancho={ancho} alto={alto} escala={escala} />}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - corte}% 0 0)` }}>
          {antes && w > 0 && <Pagina key={ancho} html={antes} titulo={d.antes} ancho={ancho} alto={alto} escala={escala} onCarga={ancho === MOVIL ? alTitular : undefined} />}
        </div>
        <span aria-hidden="true" className="absolute inset-y-0 w-1 -ml-0.5 bg-white border-x border-zinc-950 pointer-events-none" style={{ left: `${corte}%` }} />
      </div>
      <input
        type="range" min={0} max={100} value={Math.round(corte)} aria-label={t.comparaMando}
        onChange={(e) => { viaje.current?.stop(); setCorte(Number(e.target.value)) }}
        className="deslizador mt-2"
      />
      <div className="flex justify-between gap-4">
        {[[100, d.antes], [0, d.despues]].map(([hasta, nombre]) => (
          <button
            key={hasta} type="button" aria-pressed={Math.round(corte) === hasta} onClick={() => llevar(hasta)}
            className={`min-h-11 text-base cursor-pointer border-b-[3px] transition-colors ${Math.round(corte) === hasta ? 'font-bold text-tinta border-tinta' : 'font-medium text-tinta-fuerte border-transparent hover:text-tinta'}`}
          >
            {nombre}
          </button>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-tinta-suave text-pretty">{d.pie}</figcaption>
    </figure>
  )
}

// ----------------------------------------------------------- los paneles de fuera

const Baja = () => (
  <svg aria-hidden="true" viewBox="0 0 10 6" className="w-2.5 h-1.5 shrink-0"><path d="M0 0h10L5 6z" fill="currentColor" /></svg>
)

// Cada mando de la otra web, dibujado con sus palabras. El botón es de verdad: lleva al
// mismo sitio que el del paso, que lo que parece un botón tiene que hacer algo.
function Mando({ fila, valor, destino }) {
  if (fila.tipo === 'boton') {
    return (
      <a href={destino} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-10 px-4 text-sm font-semibold text-white hover:brightness-90" style={{ background: fila.color ?? '#1a7f37' }}>
        {valor}
      </a>
    )
  }
  if (fila.tipo === 'suelta') {
    return <span className="grid place-items-center min-h-20 border border-dashed border-tinta-suave text-sm font-semibold text-tinta">{valor}</span>
  }
  return (
    <>
      <span className="block text-sm font-semibold text-tinta">{fila.rotulo}</span>
      {fila.tipo === 'campo' && (
        <span className="block mt-1.5 px-3 py-2 border border-linea-viva text-sm text-tinta break-all">{valor}</span>
      )}
      {fila.tipo === 'elige' && (
        <span className="inline-flex items-center gap-2.5 mt-1.5 px-3 py-2 border border-linea-viva text-sm text-tinta">{valor}<Baja /></span>
      )}
      {fila.tipo === 'activa' && (
        <span className="inline-flex items-center gap-2.5 mt-1.5 text-sm text-tinta">
          <span aria-hidden="true" className="flex justify-end w-11 h-6 p-1 bg-tinta"><span className="w-4 h-4 bg-panel" /></span>
          {valor}
        </span>
      )}
    </>
  )
}

function Panel({ muestra, usuario, destino, lang }) {
  const poner = (x) => x.replaceAll('{usuario}', usuario)
  return (
    <figure className="m-0">
      <ol className="flex flex-col">
        <li className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_12.5rem]">
          <p className="px-5 py-3 border border-b-0 border-linea-viva text-sm font-bold text-tinta break-all">{poner(muestra.titulo)}</p>
        </li>
        {muestra.filas.map((f, i) => (
          <li key={i} className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_12.5rem]">
            <div className={`px-5 py-4 border-x border-t border-linea-viva max-sm:pb-2 ${i === muestra.filas.length - 1 ? 'sm:border-b' : ''}`}>
              <Mando fila={f} valor={poner(f.valor)} destino={destino} />
            </div>
            <p className={`flex items-center max-sm:border-x max-sm:border-linea-viva max-sm:px-5 max-sm:pb-4 text-sm text-tinta-fuerte text-pretty ${i === muestra.filas.length - 1 ? 'max-sm:border-b' : ''}`}>
              <span aria-hidden="true" className="hidden sm:block shrink-0 w-6 h-px mr-3 bg-tinta" />
              <span>{f[lang]}</span>
            </p>
          </li>
        ))}
      </ol>
    </figure>
  )
}

// La página ya publicada, con la dirección de quien la ha hecho.
export function Navegador({ encargo, ejemplo, usuario, lang, corta }) {
  const html = useEjemplo(encargo, lang, ejemplo)
  const [caja, w] = useAncho()
  // Con `corta` se ve hasta el primer proyecto, a tres cuartos de su tamaño.
  const escala = corta ? 0.75 : 1
  const alto = corta ? (w < 400 ? 480 : 430) : 480
  return (
    <figure className="m-0 outline outline-1 outline-tinta">
      <p className="px-4 py-2.5 border-b border-tinta text-sm font-semibold text-tinta break-all">https://{usuario}.github.io</p>
      <div ref={caja} className="relative overflow-hidden bg-white" style={{ height: alto }}>
        {html && w > 0 && <Pagina key={w} html={html} titulo={encargo[lang].nombre} ancho={w / escala} alto={corta ? 900 : alto} escala={escala} corta={corta && alto / escala - 12} />}
      </div>
    </figure>
  )
}

const TIPOS = {
  huecos: Huecos, peticion: Peticion, telefono: Telefono, ventana: VentanaDelPaso, compara: Compara, panel: Panel,
  archivo: Archivo, captura: Captura,
}

export default function Muestra(props) {
  const Tipo = TIPOS[props.muestra.tipo]
  return <Tipo {...props} />
}
