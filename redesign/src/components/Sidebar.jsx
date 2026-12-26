import { Search, Star, ArrowLeftRight, X } from 'lucide-react'

// El contenido de los filtros vive aparte de la barra lateral porque hace falta
// dos veces: pegado a la izquierda en pantalla ancha y dentro del panel de
// filtros en móvil, donde la barra lateral no cabe.
export function PanelFiltros({ t, searchPh, query, setQuery, categories, activeCat, setActiveCat, extraGroup, onElegir }) {
  return (
    <>
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-tinta-suave" />
        {/* El marcador de posición desaparece al escribir, así que no vale como
            nombre: era el único campo del sitio sin uno. */}
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchPh}
          aria-label={searchPh}
          /* El hueco de la derecha solo se reserva cuando hay equis que poner:
             con él siempre puesto, «Filtrar herramientas…» se comía los puntos
             suspensivos contra el borde. */
          className={`w-full rounded-[10px] bg-panel border border-linea pl-8 py-2 text-sm text-tinta-fuerte placeholder:text-tinta-suave outline-none focus:border-blue-500 ${query ? 'pr-8' : 'pr-3'}`}
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-tinta-suave hover:text-tinta cursor-pointer"
            aria-label={t.ariaClearSearch}
          >
            <X size={13} />
          </button>
        )}
      </div>

      <div>
        <div className="text-sm font-semibold text-tinta px-3 mb-1.5">
          {t.categorias}
        </div>
        <div className="flex flex-col gap-0.5">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => { setActiveCat(c.key); onElegir?.() }}
              // La categoría elegida se marca en TINTA, no en el acento. En esta
              // casa el color clasifica dentro del contenido (el tono de un
              // lenguaje, el fondo de una tarjeta de consejo) y en una lista de
              // navegación no clasifica nada, así que solo lo gasta. Aquí manda
              // el peso de la letra y el fondo, que es lo que ya hace el header.
              className={`pulsable flex items-center justify-between gap-2 px-3 py-1.5 rounded-[9px] text-sm cursor-pointer text-left ${
                activeCat === c.key
                  ? 'bg-zinc-100 dark:bg-zinc-900 text-tinta font-semibold'
                  : 'text-tinta-suave hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              <span className="text-left leading-snug">{c.label}</span>
              {/* La cuenta de la categoría elegida sube un nivel de tinta, y no
                  es estética: sobre el gris que marca el activo, `tinta-suave`
                  da 4,46:1 y se queda por debajo del aprobado. Es el mismo
                  descuido que tenía el buscador, y sale del mismo sitio: ese
                  gris solo cumple sobre el fondo base. */}
              <span className={`font-mono text-xs shrink-0 ${activeCat === c.key ? 'text-tinta-fuerte' : 'text-tinta-suave'}`}>{c.count}</span>
            </button>
          ))}
        </div>
      </div>

      {extraGroup && (
        <div>
          <div className="text-sm font-semibold text-tinta px-3 mb-1.5">
            {t.tuSeleccion}
          </div>
          <div className="flex flex-col gap-0.5">
            <button
              onClick={() => { extraGroup.onToggleFavOnly(); onElegir?.() }}
              className={`pulsable flex items-center gap-2 px-3 py-1.5 rounded-[9px] text-sm cursor-pointer ${
                extraGroup.showFavOnly
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-300 font-semibold'
                  : 'text-tinta-suave hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              <Star size={14} fill={extraGroup.showFavOnly ? 'currentColor' : 'none'} /> {t.favoritos}
              <span className="ml-auto font-mono text-xs text-tinta-suave">{extraGroup.favCount}</span>
            </button>
            {extraGroup.compareCount != null && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-[9px] text-sm text-tinta-suave">
                <ArrowLeftRight size={14} /> {t.comparar}
                <span className="ml-auto font-mono text-xs text-tinta-suave">{extraGroup.compareCount}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default function Sidebar(props) {
  return (
    <aside className="hidden lg:flex flex-col gap-6 w-[268px] shrink-0 border-r border-linea px-4 py-6 sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto">
      <PanelFiltros {...props} />
    </aside>
  )
}
