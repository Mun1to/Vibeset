import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Banda, Canal } from './Plano'
import { casoDe, readmeDe } from '../data/casos'
import { TEXTOS } from '../data/i18nDentro'
import { useCopiar } from '../lib/copiar'
import { metaDePagina, useMeta } from '../lib/meta'
import { rutaDe } from '../lib/rutas'

// Las páginas de casos de /start. Cada una es un titular, una frase y UNA pieza que se toca.

const PIEZAS = { 'four-holes': Agujeros, 'fake-attack': Ataque, 'show-your-project': Ensena, 'what-is-mcp': Mcp }

const MONO = 'font-mono text-sm sm:text-base leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]'
const PESTANA = (activa) =>
  `min-h-11 py-2 text-left text-lg sm:text-xl font-bold tracking-tight border-b-2 cursor-pointer transition-colors ${
    activa ? 'border-tinta text-tinta' : 'border-transparent text-tinta-suave hover:text-tinta'
  }`

export default function CasoView({ lang, slug }) {
  const t = TEXTOS[lang]
  const caso = casoDe(slug)
  const d = caso[lang]
  const { pathname } = useLocation()
  useMeta({ ...metaDePagina({ vista: 'guia', ficha: caso, lang, t }), ruta: pathname })
  const Pieza = PIEZAS[slug]

  return (
    <main id="principal" className="flex-1 min-w-0 overflow-clip">
      <Banda>
        <Canal>
          <header className="px-5 sm:px-9 pt-3 pb-9">
            <Link
              to={rutaDe('guia', null, lang)}
              className="inline-flex items-center gap-1.5 min-h-11 text-sm text-tinta-suave hover:text-tinta transition-colors"
            >
              <ArrowLeft size={14} />
              {t.encargoVolver}
            </Link>
            <h1 className="titulo-seccion mt-2">{d.nombre}</h1>
            <p className="mt-4 text-xl sm:text-2xl font-medium leading-snug max-w-[34ch] text-balance">{d.frase}</p>
          </header>

          <Pieza key={lang} caso={caso} lang={lang} />

          <footer className="border-t border-linea px-5 sm:px-9 py-7">
            {d.nota && <p className="text-base text-tinta max-w-[60ch] text-pretty">{d.nota}</p>}
            <ul className="mt-3">
              {caso.fuentes.map((f) => (
                <li key={f.es}>
                  <a href={f.url} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-11 text-sm text-acento underline underline-offset-4">{f[lang]}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-tinta-suave">{t.casoFirma(caso.revisado)}</p>
          </footer>
        </Canal>
      </Banda>
    </main>
  )
}

function Copiar({ texto, rotulo, lang, clase = 'boton-2' }) {
  const [estado, copiar] = useCopiar()
  const t = TEXTOS[lang]
  return (
    <button type="button" onClick={() => copiar(texto)} className={`${clase} w-full sm:w-auto cursor-pointer`}>
      {estado === 'hecho' ? t.casoCopiado : estado === 'fallo' ? t.casoNoCopiado : rotulo}
    </button>
  )
}

// Se elige un agujero, se ve lo que hace un desconocido y lo que recibe, y se cierra.
function Agujeros({ caso, lang }) {
  const d = caso[lang]
  const [elegido, setElegido] = useState(caso.agujeros[0].key)
  const [cerrados, setCerrados] = useState(() => new Set())
  const a = caso.agujeros.find((x) => x.key === elegido)
  const cerrado = cerrados.has(a.key)
  const cambiar = () => setCerrados((antes) => {
    const ahora = new Set(antes)
    if (!ahora.delete(a.key)) ahora.add(a.key)
    return ahora
  })

  return (
    <div className="border-t border-linea lg:grid lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
      <div className="px-5 sm:px-9 py-6 lg:border-r border-linea">
        <ul>
          {caso.agujeros.map((x) => (
            <li key={x.key}>
              <button type="button" aria-pressed={x.key === elegido} onClick={() => setElegido(x.key)} className={`w-full ${PESTANA(x.key === elegido)}`}>
                {x[lang].nombre}
                {cerrados.has(x.key) && <span aria-hidden="true" className="ml-2 text-esmeralda">✓</span>}
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="mt-4 text-base tabular-nums text-tinta-suave">{d.cuenta(cerrados.size)}</p>
      </div>

      <div className="min-w-0 px-5 sm:px-9 py-7 max-lg:border-t border-linea">
        <h2 className="text-base font-semibold text-tinta-suave">{d.entra}</h2>
        <pre className={`mt-2 min-h-[3lh] ${MONO}`}>{a[lang].ataque}</pre>
        <h2 className="mt-7 text-base font-semibold text-tinta-suave">{d.sale}</h2>
        <pre aria-live="polite" className={`mt-2 min-h-[4lh] border-l-4 pl-4 ${MONO} ${cerrado ? 'border-esmeralda text-esmeralda' : 'border-rojo text-rojo'}`}>
          {cerrado ? a[lang].cerrado : a[lang].abierto}
        </pre>
        <button type="button" onClick={cambiar} className={`mt-6 w-full sm:w-auto cursor-pointer ${cerrado ? 'boton-2' : 'boton-1'}`}>
          {cerrado ? d.abrir : d.cerrar}
        </button>
        <h2 className="mt-10 text-base font-semibold text-tinta-suave">{d.pideRotulo}</h2>
        <p className="mt-2 mb-4 text-lg leading-relaxed max-w-[56ch] text-pretty">{a[lang].pide}</p>
        <Copiar texto={a[lang].pide} rotulo={TEXTOS[lang].casoCopiar} lang={lang} />
      </div>
    </div>
  )
}

// El bucle, a la velocidad a la que ocurrió. Con el arreglo puesto, el contador se para.
const POR_SEGUNDO = 3.5

function Ataque({ caso, lang }) {
  const d = caso[lang]
  const [arreglado, setArreglado] = useState(false)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (arreglado) return
    const reloj = setInterval(() => setN((x) => x + 1), 1000 / POR_SEGUNDO)
    return () => clearInterval(reloj)
  }, [arreglado])

  const lineas = Array.from({ length: 5 }, (_, i) => n - 4 + i)

  return (
    <div className="border-t border-linea">
      <div className="px-5 sm:px-9 py-8 lg:grid lg:grid-cols-2 lg:gap-9">
        <div>
          <p className={`text-[5.5rem] sm:text-[8rem] leading-none font-extrabold tracking-tighter tabular-nums ${arreglado ? 'text-esmeralda' : 'text-rojo'}`}>{n}</p>
          <p className="mt-2 text-base text-tinta-suave">{d.contador}</p>
          <p aria-live="polite" className="mt-6 text-xl leading-snug max-w-[34ch] min-h-[3lh] text-pretty">{arreglado ? d.arreglado : d.roto}</p>
          <button type="button" onClick={() => setArreglado(!arreglado)} className={`mt-5 w-full sm:w-auto cursor-pointer ${arreglado ? 'boton-2' : 'boton-1'}`}>
            {arreglado ? d.romper : d.arreglar}
          </button>
        </div>
        <pre aria-hidden="true" className={`max-lg:mt-8 self-center ${MONO}`}>
          {lineas.map((i) => (
            <span key={i} className={`block min-h-[1lh] ${i < 0 ? 'invisible' : ''}`}>{`GET /api/mcp  →  200`}</span>
          ))}
          <span className={`block min-h-[1lh] ${arreglado ? 'text-esmeralda font-bold' : 'invisible'}`}>{`GET /api/mcp  →  405`}</span>
        </pre>
      </div>
      <dl className="border-t border-linea grid grid-cols-3">
        {d.datos.map(([cifra, que]) => (
          <div key={que} className="flex flex-col-reverse justify-end px-3 sm:px-9 py-6 not-first:border-l border-linea">
            <dt className="text-sm sm:text-base text-tinta-suave">{que}</dt>
            <dd className="text-3xl sm:text-5xl font-extrabold tracking-tight">{cifra}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-linea px-5 sm:px-9 py-8 text-2xl font-semibold leading-snug text-balance">{d.leccion}</p>
    </div>
  )
}

// Cuatro preguntas a un lado y el README que se va escribiendo al otro.
function Ensena({ caso, lang }) {
  const d = caso[lang]
  const [valores, setValores] = useState({})
  const texto = readmeDe(caso, valores, lang)
  const faltan = caso.campos.some((c) => !valores[c.key]?.trim())

  return (
    <div className="border-t border-linea lg:grid lg:grid-cols-2">
      <div className="px-5 sm:px-9 py-7 lg:border-r border-linea">
        {caso.campos.map((c) => (
          <label key={c.key} className="block not-first:mt-6">
            <span className="block mb-2 text-lg font-semibold leading-snug">{c[lang].rotulo}</span>
            <textarea
              className="campo resize-none [field-sizing:content] min-h-[5.5rem]"
              placeholder={c[lang].hueco}
              value={valores[c.key] ?? ''}
              onChange={(e) => setValores({ ...valores, [c.key]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <div className="min-w-0 bg-panel px-5 sm:px-9 py-7 max-lg:border-t border-linea">
        <div className="lg:sticky lg:top-20">
          <pre className={MONO}>{texto}</pre>
          {faltan && <p className="mt-5 text-base text-tinta-suave">{d.falta}</p>}
          <div className="mt-5"><Copiar texto={texto} rotulo={d.copiar} lang={lang} clase="boton-1" /></div>
        </div>
      </div>
    </div>
  )
}

// Con un espacio de sangría: con dos, en un móvil las fechas se partían a media cifra.
const bonito = (x) => JSON.stringify(x, null, 1)

// Tres peticiones de verdad: la guardada se ve siempre y, si se quiere, se manda otra vez.
function Mcp({ caso, lang }) {
  const d = caso[lang]
  const [paso, setPaso] = useState(caso.pasos[0].key)
  const [vivo, setVivo] = useState(null)
  const [agente, setAgente] = useState(caso.agentes[0].key)
  const p = caso.pasos.find((x) => x.key === paso)
  const a = caso.agentes.find((x) => x.key === agente)
  const deEste = vivo?.paso === paso ? vivo : null

  const enviar = async () => {
    const turno = paso
    setVivo({ paso: turno, estado: 'va' })
    try {
      const r = await fetch('/api/mcp', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
        body: JSON.stringify(p.manda),
        signal: AbortSignal.timeout(8000),
      })
      const json = await r.json()
      // Lo mismo que se guarda, sin las partes largas, para que se lea de un vistazo.
      if (json.result?.instructions) delete json.result.instructions
      if (json.result?.tools) json.result.tools = json.result.tools.map(({ name }) => ({ name }))
      if (json.result?.content) delete json.result.content
      setVivo({ paso: turno, estado: 'ok', json })
    } catch {
      setVivo({ paso: turno, estado: 'fallo' })
    }
  }

  return (
    <>
      <div className="border-t border-linea px-5 sm:px-9 py-7">
        <div className="flex flex-wrap gap-x-7 gap-y-1">
          {caso.pasos.map((x) => (
            <button key={x.key} type="button" aria-pressed={x.key === paso} onClick={() => setPaso(x.key)} className={PESTANA(x.key === paso)}>
              {x[lang].nombre}
            </button>
          ))}
        </div>
        <p className="mt-5 text-xl leading-snug max-w-[44ch] text-pretty">{p[lang].dice}</p>
        <div className="mt-6 grid gap-7 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-tinta-suave">{d.manda}</h2>
            <pre className={`mt-2 ${MONO}`}>{bonito(p.manda)}</pre>
          </div>
          <div className="min-w-0 border-l-4 border-acento pl-4">
            <h2 className="text-base font-semibold text-tinta-suave">{d.contesta}</h2>
            <pre aria-live="polite" className={`mt-2 ${MONO}`}>{bonito(deEste?.json ?? p.contesta)}</pre>
          </div>
        </div>
        <button type="button" onClick={enviar} disabled={deEste?.estado === 'va'} className="boton-1 mt-7 w-full sm:w-auto cursor-pointer">
          {deEste?.estado === 'va' ? d.enviando : d.enviar}
        </button>
        <p role="status" className="mt-3 min-h-[1lh] text-base text-tinta-suave">
          {deEste?.estado === 'ok' ? d.vivo : deEste?.estado === 'fallo' ? d.fallo : ''}
        </p>
      </div>

      <div className="border-t border-linea px-5 sm:px-9 py-8">
        <h2 className="text-3xl font-extrabold tracking-tight">{d.conecta}</h2>
        <div className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
          {caso.agentes.map((x) => (
            <button key={x.key} type="button" aria-pressed={x.key === agente} onClick={() => setAgente(x.key)} className={PESTANA(x.key === agente)}>
              {x.nombre}
            </button>
          ))}
        </div>
        <p className="mt-5 text-base max-w-[56ch] text-pretty">{a[lang]}</p>
        <pre className={`mt-3 mb-5 ${MONO}`}>{a.codigo}</pre>
        <Copiar key={a.key} texto={a.codigo} rotulo={TEXTOS[lang].casoCopiar} lang={lang} />
        <p className="mt-3">
          <a href={a.url} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-11 text-sm text-acento underline underline-offset-4">{d.doc}</a>
        </p>
      </div>
    </>
  )
}
