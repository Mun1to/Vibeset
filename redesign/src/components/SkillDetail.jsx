import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react'
import CodeBlock from './CodeBlock'
import CopiarAgente from './CopiarAgente'
import EjemploSkill from './skill/EjemploSkill'
import Texto from './Texto'
import FavButton from './FavButton'
import CopiarEnlace from './CopiarEnlace'
import { authorOf, hasOwnRepo, MERCADO, repoLabel, repoOf, skillFile, skillPath, skillPeticion, slugOf } from '../data/skills'
import { EJEMPLOS_SKILL } from '../data/skillsEjemplo'
import { useCopiar } from '../lib/copiar'
import { rutaDe } from '../lib/rutas'

const DOCS = 'https://code.claude.com/docs/en/skills'

// Qué hace cada campo del frontmatter que aparece en estas skills. Tomado de la
// referencia oficial, resumido en una línea.
const CAMPOS = {
  name: {
    es: 'Nombre con el que se lista la skill. Por defecto, el de la carpeta.',
    en: 'Name the skill is listed under. Defaults to the folder name.',
  },
  description: {
    es: 'Qué hace y cuándo usarla. Es lo único que el agente lee para decidir si la carga.',
    en: 'What it does and when to use it. The only thing the agent reads to decide whether to load it.',
  },
  'allowed-tools': {
    es: 'Herramientas que puede usar sin pedir permiso durante ese turno.',
    en: 'Tools it may use without asking permission during that turn.',
  },
  'disallowed-tools': {
    es: 'Herramientas que se le retiran mientras la skill está activa.',
    en: 'Tools removed from its reach while the skill is active.',
  },
  'disable-model-invocation': {
    es: 'Impide que el agente la lance por su cuenta: solo se activa si la escribes tú.',
    en: 'Stops the agent from firing it on its own: it only runs when you type it.',
  },
  'argument-hint': {
    es: 'Pista de los argumentos que espera, para el autocompletado.',
    en: 'Hint about the arguments it expects, shown while autocompleting.',
  },
}

// Cuántas líneas del archivo se enseñan de entrada: hay skills de trescientas.
const LINEAS = 42

// Un comando para pegar, con su botón. Van sueltos y no juntos porque Claude Code lee el
// primero y toma lo que venga detrás como si fuera parte de él.
function Orden({ t, texto }) {
  const [estado, copiar] = useCopiar()
  return (
    <button type="button" data-copiar onClick={() => copiar(texto)} className="mt-1.5 flex w-full min-h-12 items-center gap-3 border border-linea-viva bg-panel px-3.5 text-left cursor-pointer hover:border-tinta transition-colors">
      <code className="min-w-0 flex-1 font-mono text-[13px] break-words">{texto}</code>
      {estado === 'hecho' ? <Check size={16} className="text-esmeralda brinca shrink-0" /> : <Copy size={16} className="shrink-0" />}
      <span className="sr-only">{t.compCopy}</span>
    </button>
  )
}

// La ficha de una skill, en el orden de quien no ha usado ninguna: qué hace, cómo se pone, un
// uso de verdad (lo que se escribe y lo que contesta) y el archivo entero.
export default function SkillDetail({ t, lang, item, fav, onToggleFav }) {
  const d = item[lang]
  const slug = slugOf(item, lang)
  const campos = ['name', 'description', ...(item.extra || []).map(([k]) => k)]
  const autor = authorOf(item)
  const ejemplo = EJEMPLOS_SKILL[item.key]
  const archivo = skillFile(item, lang)
  const lineas = archivo.split('\n')
  const [entero, setEntero] = useState(lineas.length <= LINEAS + 8)

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="px-4 min-[380px]:px-6 sm:px-10 py-6 sm:py-10 max-w-3xl lg:max-w-[1500px] mx-auto"
    >
      <Link
        to={rutaDe('skills', null, lang)}
        className="inline-flex items-center gap-1.5 min-h-11 px-1.5 -mx-1.5 text-sm text-tinta-suave hover:text-tinta transition-colors"
      >
        <ArrowLeft size={14} />
        {t.skillBack}
      </Link>

      <div className="mt-2 grid grid-cols-1 items-start gap-x-14 gap-y-7 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">{d.label}</h1>
            <div className="flex items-center gap-2 shrink-0">
              <CopiarEnlace t={t} />
              <FavButton active={fav} onClick={onToggleFav} label={t.favoritos} grande />
            </div>
          </div>
          <p className="mt-3 text-base sm:text-lg text-tinta max-w-[62ch] text-pretty">{d.what}</p>
          <p className="mt-2 text-sm text-tinta-fuerte max-w-[68ch] text-pretty">{d.when}</p>
        </div>

        {item.plugin ? (
          <ol className="flex flex-col gap-4 text-sm text-tinta">
            {[`/plugin marketplace add ${MERCADO}`, `/plugin install ${item.plugin}`].map((orden, i) => (
              <li key={orden}>
                <p>{i + 1}. {t.skillPega[i]}</p>
                <Orden t={t} texto={orden} />
              </li>
            ))}
            <li>3. <Texto texto={t.skillLlama(slug)} /></li>
          </ol>
        ) : (
          <div>
            <CopiarAgente t={t} texto={skillPeticion(item, lang)} />
            <p className="mt-3 text-sm text-tinta text-pretty"><Texto texto={t.skillLaCrea(slug)} /></p>
          </div>
        )}
      </div>

      {ejemplo && <div className="mt-9 border-t border-linea pt-8 lg:mt-14 lg:pt-12"><EjemploSkill ejemplo={ejemplo} lang={lang} t={t} /></div>}

      <section className="mt-12 border-t border-linea pt-8 grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-[25rem_minmax(0,1fr)]">
        <div>
          <h2 className="text-xl font-bold tracking-tight">{t.skillArchivo}</h2>
          <p className="mt-3 text-base text-tinta text-pretty break-words"><Texto texto={t.skillMano(skillPath(item, 'proyecto', lang), skillPath(item, 'personal', lang))} /></p>

          <details className="plegado mt-7 border-y border-linea">
            <summary className="text-sm font-bold">{t.skillFields}</summary>
            <dl className="pb-5 flex flex-col gap-3 text-sm">
              {campos.map((c) => (
                <div key={c}>
                  <dt className="font-mono text-[13px] text-tinta">{c}</dt>
                  <dd className="text-tinta-fuerte text-pretty">{CAMPOS[c] ? CAMPOS[c][lang] : ''}</dd>
                </div>
              ))}
              <a href={DOCS} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 min-h-11 font-semibold text-tinta hover:text-acento transition-colors">
                {t.skillDocs}
                <ArrowUpRight size={14} />
              </a>
            </dl>
          </details>

          <p className="mt-4 flex flex-wrap items-center gap-x-4 text-sm text-tinta-suave">
            <span>
              {t.skillBy}{' '}
              <a href={autor.url} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-11 font-semibold text-tinta hover:text-acento transition-colors">{autor.name}</a>
            </span>
            <a
              href={repoOf(item)}
              target="_blank"
              rel="noreferrer"
              title={hasOwnRepo(item) ? t.skillOwnRepo : t.skillInThisRepo}
              className="inline-flex items-center gap-1 min-h-11 text-tinta-fuerte hover:text-acento transition-colors"
            >
              {repoLabel(item)}
              <ArrowUpRight size={13} />
            </a>
          </p>
        </div>

        <div className="min-w-0">
          <CodeBlock t={t} title="SKILL.md" code={entero ? archivo : lineas.slice(0, LINEAS).join('\n')} copia={archivo} />
          {!entero && (
            <button type="button" className="boton-2 mt-3 max-sm:w-full" onClick={() => setEntero(true)}>
              {t.skillEntero(lineas.length - LINEAS)}
            </button>
          )}
        </div>
      </section>
    </motion.section>
  )
}
