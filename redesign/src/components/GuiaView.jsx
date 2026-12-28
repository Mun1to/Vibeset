import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { NIVELES, NIVEL_POR_DEFECTO, PASOS, leToca } from '../data/guia'
import { CASOS } from '../data/casos'
import { ENCARGOS } from '../data/encargos'
import { TEXTOS } from '../data/i18nDentro'
import { leerAvance } from '../lib/encargo'
import { trozosDe } from '../lib/marcado'
import { rutaDe, slugLenguaje } from '../lib/rutas'
import { Nudos } from './Plano'
import { Pagina } from './encargo/Muestras'
import { useAncho, useEjemplo } from './encargo/ejemplos'
import './guia.css'

// La puerta: dices cómo llegas y sale delante el encargo que más te sirve, enseñando con
// qué se acaba. Lo que se lee va debajo y plegado, para cuando haga falta.
//
// El test de lenguajes vive DENTRO, en el bloque que habla de con qué escribir,
// que es el único sitio donde su respuesta significa algo. Suelto en la barra
// contestaba una pregunta que nadie se estaba haciendo todavía.
const Quiz = lazy(() => import('./Quiz'))

function Texto({ texto }) {
  return trozosDe(texto).map((t, i) =>
    t.tipo === 'fuerte' ? <b key={i} className="font-semibold text-tinta-fuerte">{t.texto}</b>
      : t.tipo === 'codigo' ? <code key={i} className="font-mono text-[0.92em] rounded-[6px] bg-zinc-200/60 dark:bg-zinc-800 px-1.5 py-0.5">{t.texto}</code>
      : <span key={i}>{t.texto}</span>
  )
}

// Con qué se acaba el encargo, en pequeño: la página de verdad que contestó el agente. La
// calculadora va casi a su tamaño y las webs, a tamaño de ordenador; ninguna se corta a medias.
function Vista({ encargo, lang, delante }) {
  const html = useEjemplo(encargo, lang, encargo.acabada)
  const [caja, w] = useAncho()
  // La de delante enseña hasta el primer proyecto, que en estrecho ocupa más renglones.
  const h = delante ? (w < 400 ? 480 : 430) : 300
  const cabe = encargo.key === 'check'
  // La que no parece de plantilla es una frase y un botón: se enseña con un ancho en el que
  // caben los dos enteros en los dos idiomas, centrada en su propio color.
  const lema = encargo.key === 'not-a-template'
  const escala = cabe ? Math.min(0.92, w / 360) : lema ? Math.min((w - 32) / 640, h / 560) : delante ? 0.75 : h / 900
  const ancho = cabe ? 360 : lema ? 640 : w / escala
  return (
    <div ref={caja} className="gu-vista" style={{ height: h }} aria-hidden="true" data-demo>
      {html && w > 0 && (
        <div style={{ position: 'absolute', inset: 0, marginInline: 'auto', width: ancho * escala }}>
          <Pagina key={ancho} html={html} titulo={encargo[lang].nombre} ancho={ancho} alto={lema ? h / escala : 900} escala={escala} corta={h / escala - 12} />
        </div>
      )}
    </div>
  )
}

// Una terminal de cuatro renglones: lo que se pide, lo que contesta, lo que sale bien y lo que
// sale mal, cada uno por su primera letra.
const TONOS = { '>': 'gu-pide', '✓': 'gu-bien', '✗': 'gu-mal', '#': 'gu-titulo', '·': 'gu-callado' }
function Terminal({ lineas, className = '' }) {
  return (
    <div className={`gu-terminal ${className}`} aria-hidden="true" data-demo>
      {lineas.map((l, i) => <p key={i} className={TONOS[l[0]]}>{l}</p>)}
    </div>
  )
}

// Los dos encargos que no acaban en una página enseñan otra cosa: el archivo de normas que te
// llevas y lo que hace un agente cuando se le pide algo.
const AGENTE = {
  es: ['> Crea en esta carpeta una página con mi nombre y lo que sé hacer', '· Voy a crear un archivo. No toco nada más.', '✓ Creado index.html', 'Ábrelo con doble clic.'],
  en: ['> Create a page in this folder with my name and what I can do', '· I will create one file and touch nothing else.', '✓ Created index.html', 'Double-click to open it.'],
}
const NORMAS = {
  es: ['Los textos, en español.', 'No añadas librerías sin preguntarme.', 'Pruébala en el móvil antes de decir que está.'],
  en: ['Keep every text in English.', 'Ask me before adding a library.', 'Try it on a phone before you say it is done.'],
}

function Otra({ cual, lang }) {
  if (cual === 'first-agent') return <Terminal lineas={AGENTE[lang]} className="gu-vista gu-agente" />
  return (
    <div className="gu-vista gu-normas" aria-hidden="true" data-demo>
      <b>AGENTS.md</b>
      <ul>{NORMAS[lang].map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  )
}

function Encargo({ encargo, lang, t, delante }) {
  const [hechos, setHechos] = useState(0)
  useEffect(() => setHechos(leerAvance(encargo.key).hechos.length), [encargo.key])
  const total = encargo.pasos.length
  const d = encargo[lang]
  return (
    <article className={delante ? 'gu-encargo gu-delante' : 'gu-encargo'}>
      <div>
        <h2>{d.nombre}</h2>
        <p>{d.frase}</p>
        <div className="gu-pie">
          <Link to={rutaDe('guia', encargo.key, lang)} className={delante ? 'boton-1' : 'boton-2'} aria-label={`${t.encargoEmpezar}: ${d.nombre}`}>
            {!hechos ? t.encargoEmpezar : hechos < total ? t.encargoPorDonde(hechos + 1) : t.encargoVerlo}
          </Link>
          <span>{t.encargoCuantos(total)}</span>
        </div>
      </div>
      {encargo.acabada ? <Vista encargo={encargo} lang={lang} delante={delante} /> : <Otra cual={encargo.key} lang={lang} />}
    </article>
  )
}

export default function GuiaView({ lang }) {
  const t = TEXTOS[lang]
  const [params, setParams] = useSearchParams()
  const irA = useNavigate()
  const [quizOpen, setQuizOpen] = useState(false)

  // El nivel viaja en la dirección, como la categoría de las secciones: así se
  // puede compartir «la guía para quien no ha programado nunca» y el botón de
  // atrás hace lo que tiene que hacer. Un nivel inventado en la URL no rompe
  // nada, se cae al de por defecto.
  const pedido = params.get('nivel')
  const nivel = NIVELES.some((n) => n.key === pedido) ? pedido : NIVEL_POR_DEFECTO
  const elNivel = NIVELES.find((n) => n.key === nivel)

  const cambiarNivel = (key) => {
    const p = new URLSearchParams(params)
    if (key === NIVEL_POR_DEFECTO) p.delete('nivel'); else p.set('nivel', key)
    setParams(p, { replace: true })
  }

  const verFicha = (name) => irA(rutaDe('languages', slugLenguaje(name), lang))

  const delante = ENCARGOS.find((e) => e.key === elNivel.encargo)

  return (
    <div className="gu">
      <section className="gu-puerta papel-plano">
        <div className="gu-canal" aria-hidden="true"><Nudos /></div>
        <div className="gu-ancho">
          <h1>{t.guiaTitle}</h1>
          <p className="gu-sub">{t.guiaSub}</p>
          <div className="gu-niveles" role="group" aria-label={t.guiaNivelRotulo} data-nav>
            {NIVELES.map((n) => (
              <button key={n.key} type="button" onClick={() => cambiarNivel(n.key)} aria-pressed={n.key === nivel}>{n[lang].nombre}</button>
            ))}
          </div>
          <p className="gu-dice" role="status">{elNivel[lang].pie}</p>
          <Encargo key={delante.key} encargo={delante} lang={lang} t={t} delante />
          <p className="gu-otros">{t.encargosOtros}</p>
          <div className="gu-mas">
            {ENCARGOS.filter((e) => e !== delante).map((e) => <Encargo key={e.key} encargo={e} lang={lang} t={t} />)}
          </div>
        </div>
      </section>

      <section className="gu-casos">
        <h2>{t.guiaCasos}</h2>
        <ul>
          {CASOS.map((c) => (
            <li key={c.key}>
              <Link to={rutaDe('guia', c.key, lang)}>
                <Terminal lineas={c[lang].muestra} />
                <h3>{c[lang].nombre} <ArrowRight size={22} aria-hidden="true" /></h3>
                <p>{c[lang].frase}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="gu-leer">
        {/* Plegado entero: diez renglones iguales eran media página de gris. */}
        <details>
        <summary className="gu-abre">
          <h2>{t.guiaLeer}</h2>
          <span>{t.guiaLeerCuantas(PASOS.length)}</span>
          <Plus size={26} aria-hidden="true" />
        </summary>
        <ol>
        {PASOS.map((paso) => {
          const d = paso[lang] ?? paso.es
          return (
            <li key={paso.key}>
              {/* Lo que no es de tu nivel no se esconde, se marca. Esconderlo castiga a
                  quien elige mal el nivel: se pierde cosas y ni siquiera sabe que existen. */}
              <details>
                <summary>
                  <h3>{d.titulo}</h3>
                  {!leToca(paso, nivel) && <span>{t.guiaSaltable}</span>}
                  <Plus size={20} aria-hidden="true" />
                </summary>
              <div className="gu-dentro">
                <p className="text-base text-tinta max-w-[62ch] mb-4">
                  <Texto texto={d.texto} />
                </p>

                {d.texto2 && (
                  <p className="text-base text-tinta max-w-[62ch] mb-4">
                    <Texto texto={d.texto2} />
                  </p>
                )}

                {d.glosario && (
                  <dl className="mb-4 max-w-[68ch]">
                    {d.glosario.map((g) => (
                      <div key={g.palabra} className="border-t border-linea py-2.5 sm:flex sm:gap-5">
                        <dt className="font-semibold text-sm text-tinta-fuerte sm:w-36 sm:shrink-0">{g.palabra}</dt>
                        <dd className="text-sm text-tinta-suave m-0">{g.def}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {d.lista && (
                  <ul className="mb-4 max-w-[68ch] flex flex-col">
                    {d.lista.map((x, j) => (
                      <li key={j} className="text-base text-tinta border-t border-linea py-3">
                        <Texto texto={x} />
                      </li>
                    ))}
                  </ul>
                )}

                {d.aviso && (
                  <p className="relative text-sm text-tinta-suave max-w-[68ch] border-l-2 border-linea-viva pl-4 py-1 mb-4">
                    {d.aviso}
                  </p>
                )}

                {paso.test && (
                  <div className="lamina gu-test">
                    <p className="text-base font-semibold mb-1">{t.guiaTestTitulo}</p>
                    <p className="text-sm text-tinta-suave mb-4">{t.guiaTestSub}</p>
                    <button
                      onClick={() => setQuizOpen(true)}
                      className="boton-2"
                    >
                      {t.guiaTestBtn}
                    </button>
                  </div>
                )}

                {d.enlaces?.length > 0 && (
                  <ul className="flex flex-col gap-1.5">
                    {d.enlaces.map((e) => (
                      <li key={e.texto}>
                        <Link
                          to={rutaDe(e.seccion, e.ficha ?? null, lang) + (e.cat ? `?cat=${e.cat}` : '')}
                          className="pulsable group inline-flex items-baseline gap-1.5 text-sm font-semibold text-tinta-fuerte border-b border-linea-viva hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 pb-0.5"
                        >
                          {e.texto}
                          <ArrowUpRight size={13} className="shrink-0 self-center" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              </details>
            </li>
          )
        })}
        </ol>
        </details>
      </section>

      {quizOpen && (
        <Suspense fallback={null}>
          <Quiz t={t} lang={lang} open onClose={() => setQuizOpen(false)} onSeeLanguage={verFicha} />
        </Suspense>
      )}
    </div>
  )
}
