import { HERO_PILLS } from '../data/languages'
import { PEDIDO } from '../data/diezLenguajes'
import { fechaLarga } from '../lib/fecha'

// Encabezado de la sección. Con `diez` presenta los diez de arriba, que no llevan filtros;
// al buscar o filtrar vuelve a ser el de la lista entera.
export default function LanguagesHeader({ t, lang, filter, onFiltrar, total, shown, diez }) {
  const activo = (f) => {
    if (f.type === 'all') return filter.type === 'all'
    if (f.type === 'cat') return filter.type === 'cat' && filter.value === f.value
    if (f.type === 'fame') return filter.type === 'fame' && filter.value === f.value
    if (f.type === 'recent') return filter.type === 'recent'
    return false
  }

  return (
    <section className="px-6 sm:px-10 pt-12 pb-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-2">
        <h1 className="text-3xl font-extrabold tracking-tight">{t.gridTitle}</h1>
        <span className="font-mono text-xs text-tinta-suave shrink-0 ml-auto">{diez ? t.deTotal(total) : t.gridSub(shown, total)}</span>
      </div>
      {diez ? (
        <>
          <p className="text-tinta-fuerte max-w-[62ch] text-pretty">{t.diezSub}</p>
          <p className="mt-2 text-sm text-tinta-suave max-w-[70ch] text-pretty">{t.diezQuien(PEDIDO.modelos.join(t.y), fechaLarga(PEDIDO.fecha, lang))}</p>
        </>
      ) : <p className="text-tinta-suave mb-6 max-w-2xl">{t.langsSub(total)}</p>}

      {/* `data-nav` no es decoración: es lo que el kitchen sink busca para saber
          qué es una lista de navegación. Estos filtros se quedaron fuera del
          barrido justo por no llevarlo, y siguieron pintados de color mientras
          el resto del sitio ya se había limpiado. */}
      {!diez && <div data-nav className="flex flex-wrap items-center gap-5 pt-5 border-t border-linea">
        {HERO_PILLS.map((p) => (
          <button
            key={p.label[lang]}
            onClick={() => onFiltrar(p.key)}
            /* El area pulsable llega a 24px de alto sin que la letra cambie: el
               relleno crece y el margen negativo lo devuelve, asi la linea de
               abajo sigue pegada al texto. */
            className={`font-mono text-sm inline-flex items-center min-h-6 pt-1 pb-0.5 border-b cursor-pointer transition-colors ${
              activo(p.filter)
                ? 'text-tinta font-bold border-tinta'
                : 'text-tinta-suave border-transparent hover:text-tinta-fuerte'
            }`}
          >
            {p.label[lang]}
          </button>
        ))}
      </div>}
    </section>
  )
}
