import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import ComponentDemo from './ComponentDemo'
import ControlPanel from './ControlPanel'
import CodeBlock from './CodeBlock'
import FavButton from './FavButton'
import CopiarAgente from './CopiarAgente'
import CopiarEnlace from './CopiarEnlace'
import Comprueba from './Comprueba'
import MiraloRoto from './MiraloRoto'
import useHtmlInCanvas from '../hooks/useHtmlInCanvas'
import { Bloque } from './ComponentRef'
import { COMPONENT_ITEMS, usageSnippet, nombreDe, originalDe, etiquetasDe } from '../data/components'
import { CONCEPTS } from '../data/concepts'
import { FICHAS_CONCEPTO } from '../data/conceptosFicha'
import { FICHAS_COMPONENTE } from '../data/componentesFicha'
import { peticionComponente } from '../lib/peticiones'
import { rutaDe, slugClave, slugConcepto } from '../lib/rutas'
import './propios/demos/roto.css'

export default function ComponentDetail({ t, lang, item, values, onChange, onReset, fav, onToggleFav }) {
  const htmlInCanvas = useHtmlInCanvas()
  const needsHtmlInCanvas = item.labels?.includes('html-in-canvas')
  const original = originalDe(item)
  const { que, comprueba, roto: textoRoto } = FICHAS_COMPONENTE[item.key]
  // La siguiente de su mismo grupo, dando la vuelta al llegar al final.
  const grupo = COMPONENT_ITEMS.filter((c) => c.group === item.group && c.clase !== 'referencia')
  const sigue = grupo[(grupo.indexOf(item) + 1) % grupo.length]
  const conceptos = CONCEPTS.flatMap((g) => g.items).filter((c) => FICHAS_CONCEPTO[slugConcepto(c)]?.piezas.includes(item.key))
  const [roto, setRoto] = useState(false)

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="px-6 sm:px-10 py-10 max-w-3xl xl:max-w-[1500px] mx-auto"
    >
      <Link
        to={rutaDe('components', null, lang)}
        className="inline-flex items-center gap-1.5 min-h-6 px-1.5 -mx-1.5 text-sm text-tinta-suave hover:text-tinta transition-colors mb-6"
      >
        <ArrowLeft size={14} />
        {t.compBack}
      </Link>

      {/* El orden es el de la ficha de un concepto: qué es, verlo, llevárselo y comprobar lo que
          te han dado. En pantalla ancha, a la izquierda lo que se mira y a la derecha lo que
          se hace; debajo de xl los envoltorios desaparecen y ordena `order`. */}
      <div className="flex flex-col xl:grid xl:grid-cols-[minmax(0,1fr)_30rem] xl:gap-x-14 xl:items-start">
        <div className="contents xl:block xl:min-w-0">
          <div className="order-1">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
              <h1 className="titulo-ficha">{nombreDe(item, lang)}</h1>
              <div className="flex items-center gap-2 shrink-0">
                <CopiarEnlace t={t} />
                <FavButton active={fav} onClick={onToggleFav} label={t.favoritos} grande />
              </div>
            </div>
            <p className="mt-3 text-lg text-tinta max-w-[54ch] text-pretty">{que[lang]}</p>

            {/* `data-demo`: el escenario es contenido del catálogo y no interfaz de Vibeset, como en la
                tarjeta de la sección; el auditor lo salta (src/kitchen/medir.js). */}
            <div
              data-demo
              data-roto={roto ? item.key : undefined}
              className="relative h-[420px] min-[1500px]:h-[540px] overflow-hidden rounded-[20px] bg-zinc-950 border border-linea-viva mt-6"
            >
              {/* Al estropearla o arreglarla la demo empieza de cero, que es como se ve el cambio
                  en las que se mueven solas. */}
              <ComponentDemo key={roto ? 'roto' : 'sano'} item={item} values={values} lang={lang} t={t} />
            </div>
            {textoRoto && <MiraloRoto roto={roto} poner={setRoto} texto={textoRoto[lang]} t={t} />}
            {needsHtmlInCanvas && !htmlInCanvas && (
              <p className="text-sm text-tinta-suave mt-2.5 max-w-2xl">{t.compHicWarn}</p>
            )}
          </div>

          <div className="lamina order-4 mx-0 mt-6 mb-0 px-5 py-4">
            <ControlPanel
              t={t} lang={lang} controls={item.controls} values={values}
              onChange={onChange} onReset={onReset}
            />
          </div>

          <details className="plegado order-5 mt-8 border-y border-linea">
            <summary className="text-base font-bold">{t.funcionaTitulo}</summary>
            <div className="pb-6 flex flex-col gap-4 max-w-[68ch]">
              <p className="text-base text-tinta text-pretty">{item.desc[lang]}</p>
              {item.clase === 'receta' && <p className="text-base text-tinta">{t.compReceta}</p>}
              <CodeBlock t={t} title={t.compUsage} code={usageSnippet(item, values)} />
              {item.install && <CodeBlock t={t} title={t.compInstall} code={item.install} />}
              <p className="text-sm text-tinta-suave">
                {etiquetasDe(item, lang).join(', ')}
                {item.deps?.length > 0 && <>. {t.compDeps} <span className="font-mono text-tinta-fuerte">{item.deps.join(', ')}</span></>}
              </p>
            </div>
          </details>

          {/* Si esta pieza hace algo parecido a una de React Bits, aquí va lo que vimos
              de la suya. No es un crédito (no se ha copiado nada) sino información: quien
              prefiera el original sabe qué cuesta, con qué ojo mirarlo y cómo se instala. */}
          {original && (
            <details className="plegado order-6 border-b border-linea">
              <summary className="text-base font-bold">{t.compOriginalTitulo(original.name)}</summary>
              <div className="pb-6 flex flex-col gap-5 max-w-[68ch]">
                <p className="text-base text-tinta text-pretty">{t.compOriginalNota(original.name)}</p>
                <Bloque titulo={t.compCuando}>{original.cuando[lang]}</Bloque>
                <Bloque titulo={t.compCuidado}>{original.cuidado[lang]}</Bloque>
                <Bloque titulo={t.compA11y} nota={t.compA11yNota}>{original.a11y[lang]}</Bloque>
                <CodeBlock t={t} title={t.compInstall} code={original.install} />
                <p className="text-sm text-tinta-suave">{t.compVariantes}</p>
                <a href={original.url} target="_blank" rel="noreferrer" className="boton-2 self-start">
                  {t.compRefVer}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </details>
          )}
        </div>

        <div className="contents xl:block xl:min-w-0 xl:sticky xl:top-[81px]">
          <div className="order-2 mt-8 xl:mt-0">
            <CopiarAgente t={t} texto={peticionComponente(item, lang)} />
            <details className="falta-hace mt-2">
              <summary>{t.verPeticion}</summary>
              <p data-copiar className="text-base text-tinta whitespace-pre-line [overflow-wrap:anywhere]">{peticionComponente(item, lang)}</p>
            </details>
          </div>

          <Comprueba t={t} lang={lang} id={`components/${slugClave(item.key)}`} pasos={comprueba} className="order-3 mt-8" />

          <section className="order-7 mt-9 text-base">
            <h2 className="text-sm text-tinta-suave">{t.sigueTitulo}</h2>
            <Link to={rutaDe('components', slugClave(sigue.key), lang)} className="inline-flex items-center min-h-11 text-xl font-extrabold tracking-tight hover:text-acento transition-colors">
              {nombreDe(sigue, lang)}
            </Link>
            <p className="text-tinta text-pretty">{FICHAS_COMPONENTE[sigue.key].que[lang]}</p>
            {conceptos.length > 0 && (
              <p className="mt-5 flex flex-wrap items-baseline gap-x-5">
                <span className="text-sm text-tinta-suave">{t.tecnicasTitulo}</span>
                {conceptos.map((c) => (
                  <Link key={c.name} to={rutaDe('concepts', slugConcepto(c), lang)} className="inline-flex items-center min-h-11 font-semibold text-tinta hover:text-acento transition-colors">{nombreDe(c, lang)}</Link>
                ))}
              </p>
            )}
          </section>
        </div>
      </div>

      {/* Crédito al pie: discreto, pero con el enlace exacto de donde salió. Una
          pieza de la casa no tiene autor externo al que acreditar, así que lo que
          se enlaza es su archivo, que es lo útil: el código entero, sin registro
          de por medio. */}
      {item.origin === 'propio' && item.component && (
        <div className="mt-12 pt-5 border-t border-linea/60">
          <a
            href={`https://github.com/Mun1to/Vibeset/blob/main/redesign/src/components/propios/${item.component}.jsx`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-6 font-mono text-[12px] text-tinta-suave hover:text-tinta transition-colors break-all"
          >
            {t.compCodigo} · MIT
          </a>
        </div>
      )}

      {item.url && (
        <div className="mt-12 pt-5 border-t border-linea/60">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-6 font-mono text-[12px] text-tinta-suave hover:text-tinta transition-colors break-all"
          >
            {t.compCredit} {item.url.replace('https://', '')}
          </a>
        </div>
      )}
    </motion.section>
  )
}
