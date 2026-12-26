import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ConceptDemo from './ConceptDemo'
import CopiarAgente from './CopiarAgente'
import Comprueba from './Comprueba'
import CodeSample from './CodeSample'
import CopiarEnlace from './CopiarEnlace'
import FavButton from './FavButton'
import VistoEn from './VistoEn'
import Texto from './Texto'
import { FICHAS_CONCEPTO } from '../data/conceptosFicha'
import { CONCEPT_EXAMPLES } from '../data/conceptExamples'
import { CONCEPT_EXAMPLES_EN } from '../data/conceptExamplesEn'
import { nombreDe } from '../lib/nombreDe'
import { rutaDe, slugClave, slugConcepto } from '../lib/rutas'

// La ficha de un concepto, en el orden de quien llega sin saber nada: qué es,
// verlo, llevarse la petición, comprobar lo que le han dado y saber dónde falla. El
// código va plegado porque quien construye con un agente no lo necesita para
// empezar, y quien lo quiere lo tiene a un toque.
//
// En pantalla ancha son dos columnas: a la izquierda lo que se mira y a la derecha
// lo que se hace. Debajo de `xl` los dos envoltorios desaparecen (`contents`) y las
// piezas se ordenan con `order`, igual que en la ficha de una skill.
export default function ConceptDetail({ t, lang, item, vecinos, piezas, fav, onToggleFav }) {
  const slug = slugConcepto(item)
  const extra = FICHAS_CONCEPTO[slug]
  const ejemplos = lang === 'en' ? CONCEPT_EXAMPLES_EN : CONCEPT_EXAMPLES
  const [roto, setRoto] = useState(false)

  const sigue = vecinos(extra.sigue)
  const cerca = extra.cerca.map(vecinos)
  const ruta = (c) => rutaDe('concepts', slugConcepto(c), lang)

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="px-4 min-[380px]:px-6 sm:px-10 py-6 sm:py-10 max-w-3xl xl:max-w-[1500px] mx-auto"
    >
      <Link
        to={rutaDe('concepts', null, lang)}
        className="inline-flex items-center gap-1.5 min-h-11 px-1.5 -mx-1.5 text-sm text-tinta-suave hover:text-tinta transition-colors"
      >
        <ArrowLeft size={14} />
        {t.conBack}
      </Link>

      <div className="flex flex-col xl:grid xl:grid-cols-[minmax(0,1fr)_30rem] xl:gap-x-14 xl:items-start mt-2">
        <div className="contents xl:block xl:min-w-0">
          <div className="order-1">
            {/* Hay nombres que son una sola palabra larguísima (`requestAnimationFrame`): en un
                móvil el título baja un escalón y, si no cabe al lado, los botones van debajo. */}
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">{nombreDe(item, lang)}</h1>
              <div className="flex items-center gap-2 shrink-0">
                <CopiarEnlace t={t} />
                <FavButton active={fav} onClick={onToggleFav} label={t.favoritos} grande />
              </div>
            </div>
            <p className="mt-3 text-base text-tinta max-w-[62ch] text-pretty">{item[lang].what}</p>

            <div className="relative border border-linea mt-6">
              <ConceptDemo nombre={item.name} lang={lang} grande roto={roto} />
            </div>

            {extra.roto && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3">
                <button type="button" aria-pressed={roto} onClick={() => setRoto((v) => !v)} className="boton-2">
                  {roto ? t.rotoVolver : t.rotoVer}
                </button>
                <p role="status" className="text-sm text-tinta flex-1 min-w-[14rem] text-pretty">
                  {roto && <Texto texto={extra.roto[lang]} />}
                </p>
              </div>
            )}
          </div>

          <details className="plegado order-5 mt-8 border-y border-linea">
            <summary className="text-base font-bold">{t.funcionaTitulo}</summary>
            <div className="pb-5 flex flex-col gap-3 text-sm text-tinta max-w-[68ch] text-pretty">
              <p><Texto texto={extra.como[lang]} /></p>
              <p><b className="font-semibold">{t.conceptUse}.</b> {item[lang].use}</p>
            </div>
            <div className="pb-5">
              <CodeSample t={t} bloques={ejemplos[item.name]} />
              <VistoEn dato={item.vistoEn} lang={lang} etiqueta={t.vistoEn} />
            </div>
          </details>

          {/* Una sola ficha destacada, con su demo en marcha: es lo siguiente que hay
              que mirar, no un escaparate. Lo demás va al pie, en una línea. */}
          <section className="order-6 mt-10 grid grid-cols-1 sm:grid-cols-[20rem_minmax(0,1fr)] gap-x-7 gap-y-4 sm:items-center">
            <div className="border border-linea sm:order-first order-last">
              <ConceptDemo key={extra.sigue} nombre={sigue.name} lang={lang} suelta />
            </div>
            <div>
              <h2 className="text-sm text-tinta-suave">{t.sigueTitulo}</h2>
              <Link to={ruta(sigue)} className="inline-flex items-center min-h-11 text-xl font-extrabold tracking-tight text-balance hover:text-acento transition-colors">
                {nombreDe(sigue, lang)}
              </Link>
              <p className="text-sm text-tinta max-w-[52ch] text-pretty">{sigue[lang].what}</p>
            </div>
          </section>
        </div>

        <div className="contents xl:block xl:min-w-0">
          <div className="order-2 mt-8 xl:mt-0">
            <CopiarAgente t={t} texto={item.prompt[lang]} />
            <p data-copiar className="mt-4 text-sm text-tinta text-pretty">{item.prompt[lang]}</p>
          </div>

          <Comprueba
            key={slug}
            t={t} lang={lang} id={`concepts/${slug}`} pasos={extra.comprueba}
            className="order-3 mt-9"
          />

          <div className="order-4 mt-9">
            <h2 className="text-lg font-bold tracking-tight">{t.fallaTitulo}</h2>
            <p className="mt-2 text-sm text-tinta text-pretty"><Texto texto={extra.falla[lang]} /></p>
          </div>
        </div>
      </div>

      <nav aria-label={t.cercaTitulo} className="mt-12 border-t border-linea pt-4 flex flex-col gap-1 xl:flex-row xl:gap-x-14">
        <Vecinos titulo={t.cercaTitulo} enlaces={cerca.map((c) => [ruta(c), nombreDe(c, lang)])} />
        <Vecinos
          titulo={t.piezasTitulo}
          enlaces={piezas(extra.piezas).map((p) => [rutaDe('components', slugClave(p.key), lang), nombreDe(p, lang)])}
        />
      </nav>
    </motion.section>
  )
}

function Vecinos({ titulo, enlaces }) {
  if (!enlaces.length) return null
  return (
    <p className="flex flex-wrap items-baseline gap-x-5 text-sm">
      <span className="text-tinta-suave">{titulo}</span>
      {enlaces.map(([a, nombre]) => (
        <Link key={a} to={a} className="inline-flex items-center min-h-11 font-semibold text-tinta hover:text-acento transition-colors">
          {nombre}
        </Link>
      ))}
    </p>
  )
}
