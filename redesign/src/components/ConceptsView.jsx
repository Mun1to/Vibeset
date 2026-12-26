import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import EmptyState from './EmptyState'
import FavButton from './FavButton'
import { CONCEPT_EXAMPLES } from '../data/conceptExamples'
import { CONCEPT_EXAMPLES_EN } from '../data/conceptExamplesEn'
import ConceptDemo from './ConceptDemo'
import CodeSample from './CodeSample'
import VerMas from './VerMas'
import { Encuadre, Reticula } from './Plano'
import VistoEn from './VistoEn'
import PromptPieza from './PromptPieza'
import { usePaginado, recortarGrupos } from '../lib/paginar'
import { nombreDe } from '../lib/nombreDe'
import { rutaDe, slugConcepto } from '../lib/rutas'

export default function ConceptsView({ t, lang, groups, onClear, favorites, onToggleFav }) {
  const total = groups.reduce((n, g) => n + g.items.length, 0)
  // El nombre del concepto es la clave interna (favoritos, ejemplos): solo
  // unos pocos cambian al traducirse, y esos traen nameEn y tagEn.
  const ejemplos = lang === 'en' ? CONCEPT_EXAMPLES_EN : CONCEPT_EXAMPLES

  // Cada ficha trae demo viva y bloque de codigo, asi que nueve ya llenan
  // varias pantallas. Sin esto la vista medía 24.072 px en un móvil.
  const { corte, quedan, verMas } = usePaginado(total, 9)
  const gruposEnPantalla = recortarGrupos(groups, corte)

  // La rejilla usa el ancho que haya, como ya hacía la de Lenguajes: estaba
  // capada a 1024px y en una pantalla ancha sobraba media página a la derecha.
  // El tope solo entra en monitores enormes, para que la tarjeta no crezca sin
  // final; la tercera columna, cuando cabe con el código cómodo.
  return (
    <section className="px-6 sm:px-10 py-12 max-w-[1800px] mx-auto">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-2">
        <h1 className="text-3xl font-extrabold tracking-tight">{t.conceptsTitle}</h1>
        <span className="font-mono text-xs text-tinta-suave shrink-0 ml-auto">{t.deTotal(total)}</span>
      </div>
      <p className="text-tinta-suave mb-10 max-w-2xl">{t.conceptsSub}</p>

      {groups.length === 0 ? (
        <EmptyState t={t} onClear={onClear} />
      ) : (
        <div className="flex flex-col gap-9">
          {gruposEnPantalla.map((group) => (
            <div key={group.key} className="scroll-mt-20">
              <h2 className="text-[12px] font-bold uppercase tracking-wider text-tinta-suave mb-3">
                {group.label[lang]}
              </h2>
              <Reticula cols="sm:grid-cols-2 2xl:grid-cols-3">
                {group.items.map((c, i) => (
                  <motion.div
                    key={c.name}
                    // Solo opacidad: dentro de la retícula, un desplazamiento de
                    // entrada abre y cierra la línea de 1px que separa las fichas, y
                    // la rejilla entera parece temblar mientras carga.
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: Math.min((i % 6) * 0.03, 0.2) }}
                    className="relative bg-panel border border-linea p-4"
                  >
                    <Encuadre suave />
                    <div className="flex max-[22rem]:flex-wrap items-center gap-2 mb-1.5">
                      <h3 className="font-bold text-sm text-tinta min-w-0 flex-1 max-[22rem]:basis-full">
                        <Link
                          to={rutaDe('concepts', slugConcepto(c), lang)}
                          className="inline-flex items-center min-h-6 hover:text-acento transition-colors"
                        >
                          {nombreDe(c, lang)}
                        </Link>
                      </h3>
                      <span className="font-mono text-[12px] shrink-0" style={{ color: group.color }}>
                        {lang === 'en' && c.tagEn ? c.tagEn : c.tag}
                      </span>
                      <FavButton active={favorites.has(c.name)} onClick={() => onToggleFav(c.name)} label={t.favoritos} />
                    </div>
                    <p className="text-sm text-tinta-suave leading-relaxed">{c[lang].what}</p>
                    <p className="text-xs text-tinta-suave mt-2">
                      <b className="text-tinta-suave">{t.conceptUse}:</b> {c[lang].use}
                    </p>
                    <VistoEn dato={c.vistoEn} lang={lang} etiqueta={t.vistoEn} />
                    {/* El orden de la ficha es el del que llega sin saber nada:
                        qué es, dónde se usa de verdad, verlo funcionando, cómo
                        pedirlo y, por último, el código. El prompt estuvo un rato
                        antes de la demo y se leía al revés: te decían cómo pedir
                        algo que todavía no habías visto. */}
                    <ConceptDemo nombre={c.name} etiqueta={t.conceptDemo} lang={lang} />
                    <PromptPieza
                      prompt={c.prompt} lang={lang}
                      etiqueta={t.conceptPrompt} copiar={t.compCopy} copiado={t.compCopied}
                    />
                    <CodeSample t={t} etiqueta={t.conceptExample} bloques={ejemplos[c.name]} />
                  </motion.div>
                ))}
              </Reticula>
            </div>
          ))}
          <VerMas quedan={quedan} onMas={verMas} etiqueta={t.verMas} />
        </div>
      )}
    </section>
  )
}
