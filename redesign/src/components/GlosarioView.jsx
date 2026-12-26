import { useEffect, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Banda, Canal } from './Plano'
import { GLOSARIO, PALABRAS } from '../data/glosario'
import { TEXTOS } from '../data/i18nDentro'
import { metaDePagina, useMeta } from '../lib/meta'
import { rutaDe } from '../lib/rutas'

// El glosario de /start. En una pantalla ancha, las palabras a la izquierda y la elegida en
// grande a la derecha; en una estrecha, la lista con su renglón y cada una se despliega en
// su sitio.
//
// La palabra elegida va en la dirección (`#commit`), que es como llega quien la busca y como
// se manda a otra persona.
const ANCHA = '(min-width: 80rem)'
const MAS_LARGO = Math.max(...GLOSARIO.grupos.map((g) => g.palabras.length))

function useAncha() {
  const [ancha, setAncha] = useState(() => matchMedia(ANCHA).matches)
  useEffect(() => {
    const consulta = matchMedia(ANCHA)
    const mirar = () => setAncha(consulta.matches)
    consulta.addEventListener('change', mirar)
    return () => consulta.removeEventListener('change', mirar)
  }, [])
  return ancha
}

export default function GlosarioView({ lang }) {
  const t = TEXTOS[lang]
  const d = GLOSARIO[lang]
  const { pathname, hash } = useLocation()
  const irA = useNavigate()
  const ancha = useAncha()
  useMeta({ ...metaDePagina({ vista: 'guia', ficha: GLOSARIO, lang, t }), ruta: pathname })

  const pedida = PALABRAS.find((p) => `#${p.key}` === hash)
  const elegida = pedida ?? PALABRAS[0]
  // En la lista estrecha puede haber varias abiertas a la vez: si al abrir una se cerrara la
  // de arriba, la que acabas de tocar se te escaparía de debajo del dedo.
  const [abiertas, setAbiertas] = useState(() => new Set([elegida.key]))

  // Quien llega con una palabra en la dirección, desde el buscador o desde un enlace, la
  // encuentra abierta y a la vista. Va en el fotograma siguiente porque al cambiar de página
  // la pantalla vuelve arriba, y eso tiene que pasar antes.
  useEffect(() => {
    if (!pedida) return
    setAbiertas((antes) => (antes.has(pedida.key) ? antes : new Set(antes).add(pedida.key)))
    const turno = requestAnimationFrame(() => {
      const fila = document.getElementById(pedida.key)
      const { top } = fila.getBoundingClientRect()
      if (top < 56 || top > window.innerHeight * 0.6) fila.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(turno)
  }, [pedida])

  const pulsar = (key) => {
    setAbiertas((antes) => {
      const ahora = new Set(antes)
      if (!ancha && antes.has(key)) ahora.delete(key)
      else ahora.add(key)
      return ahora
    })
    irA({ hash: key }, { replace: true })
  }

  return (
    <main id="principal" className="flex-1 min-w-0 overflow-clip">
      <Banda>
        <Canal>
          <header className="px-5 sm:px-9 pt-3 pb-8">
            <Link
              to={rutaDe('guia', null, lang)}
              className="inline-flex items-center gap-1.5 min-h-11 text-sm text-tinta-suave hover:text-tinta transition-colors"
            >
              <ArrowLeft size={14} />
              {t.encargoVolver}
            </Link>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-x-9 gap-y-6">
              <div>
                <h1 className="text-3xl sm:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] text-balance">{d.nombre}</h1>
                <p className="mt-3 text-base text-tinta max-xl:max-w-[52ch] text-pretty">{d.frase}</p>
              </div>
              <Link to={rutaDe('guia', 'first-link', lang)} className="boton-1 w-full sm:w-auto">{t.quienEmpezar}</Link>
            </div>
          </header>

          <div className="border-t border-linea xl:grid xl:grid-cols-[minmax(0,14.5rem)_minmax(0,14.5rem)_minmax(0,1fr)]">
            {GLOSARIO.grupos.map((g) => (
              <section key={g.key} data-nav={ancha ? '' : undefined} aria-label={g[lang]} className="max-xl:not-first:border-t xl:border-r border-linea">
                <h2 className="px-5 sm:px-9 xl:px-5 pt-6 pb-3 xl:py-4 text-lg xl:text-sm font-bold xl:font-semibold">{g[lang]}</h2>
                {/* La columna corta se cierra con su línea; la larga ya acaba en la del pie. */}
                <ul className={g.palabras.length < MAS_LARGO ? 'xl:border-b border-linea' : ''}>
                  {g.palabras.map((p) => (
                    <Fila
                      key={p.key} p={p} lang={lang} ancha={ancha}
                      activa={p.key === elegida.key} abierta={abiertas.has(p.key)}
                      alPulsar={() => pulsar(p.key)}
                    />
                  ))}
                </ul>
              </section>
            ))}

            {ancha && (
              <section aria-live="polite" className="bg-panel px-9 py-9">
                <motion.div
                  key={elegida.key}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="sticky top-20"
                >
                  <h3 className="text-[2.5rem] font-extrabold tracking-tight leading-tight">{elegida[lang].palabra}</h3>
                  <p className="mt-2 text-2xl font-medium leading-snug text-balance">{elegida[lang].corto}</p>
                  <Definicion p={elegida} lang={lang} />
                </motion.div>
              </section>
            )}
          </div>
        </Canal>
      </Banda>
    </main>
  )
}

function Fila({ p, lang, ancha, activa, abierta, alPulsar }) {
  const d = p[lang]
  const id = useId()

  if (ancha) {
    return (
      <li id={p.key} className="border-t border-linea">
        <button
          type="button" onClick={alPulsar} aria-current={activa ? 'true' : undefined}
          className={`block w-full min-h-11 px-5 py-2.5 text-left text-sm leading-snug cursor-pointer transition-colors ${
            activa ? 'bg-tinta font-semibold text-zinc-50 dark:text-zinc-950' : 'text-tinta hover:bg-panel'
          }`}
        >
          {d.palabra}
        </button>
      </li>
    )
  }

  return (
    <li id={p.key} className="border-t border-linea scroll-mt-14">
      <button
        type="button" onClick={alPulsar} aria-expanded={abierta} aria-controls={id}
        className="flex w-full items-center gap-4 px-5 sm:px-9 py-3.5 text-left cursor-pointer"
      >
        <span className="flex-1 min-w-0">
          <span className="block text-base font-semibold">{d.palabra}</span>
          <span className="block mt-0.5 text-sm text-tinta text-pretty">{d.corto}</span>
        </span>
        <span aria-hidden="true" className={`cruz-abrir text-tinta-suave ${abierta ? 'abierta' : ''}`} />
      </button>
      <div
        id={id} inert={!abierta}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${abierta ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-5 sm:px-9 pb-7">
            <Definicion p={p} lang={lang} />
          </div>
        </div>
      </div>
    </li>
  )
}

function Definicion({ p, lang }) {
  const d = p[lang]
  const { va } = p
  return (
    <>
      <p className="xl:mt-5 text-base xl:text-lg xl:leading-relaxed text-tinta max-w-[60ch] text-pretty">{d.def}</p>
      <figure className="mt-5 xl:mt-7 max-w-[42rem] border border-linea bg-zinc-50 dark:bg-zinc-950">
        <figcaption className="px-4 xl:px-5 py-2.5 border-b border-linea text-sm text-tinta-fuerte text-pretty">{d.donde}</figcaption>
        <pre className="px-4 xl:px-5 py-3.5 xl:py-5 font-mono text-sm xl:text-base leading-relaxed text-tinta whitespace-pre-wrap [overflow-wrap:anywhere]">
          {d.asi.split('\n').map((linea, i) => (
            <span key={i} className={`block min-h-[1lh] ${linea.startsWith('- ') && esCambio(d.asi) ? 'text-rojo' : linea.startsWith('+ ') ? 'text-esmeralda' : ''}`}>{linea}</span>
          ))}
        </pre>
      </figure>
      {va && (
        <Link to={rutaDe(va.seccion, va.ficha ?? null, lang) + (va.cat ? `?cat=${va.cat}` : '')} className="boton-2 mt-6 w-full sm:w-auto">
          {va[lang]}
        </Link>
      )}
    </>
  )
}

// Un guion abre también las normas de un AGENTS.md: solo es una línea quitada si debajo hay
// otra puesta.
const esCambio = (asi) => /^\+ /m.test(asi)
