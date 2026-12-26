// Las tres colecciones de Conceptos y Componentes, para quien llega sin saber por cuál
// empezar. Van arriba de la lista y viajan en la dirección (`?para=primera`). Los conceptos
// se nombran por su dirección y los componentes por su clave.
export const COLECCIONES = [
  {
    key: 'primera',
    es: 'Para tu primera web', en: 'For your first website',
    concepts: ['responsive-mobile-first', 'sticky-pin', 'fluid-typography', 'lazy-loading', 'skeleton-loaders', 'micro-interactions', 'scroll-reveal'],
    components: ['headerPildora', 'acordeonFaq', 'selectorGoma', 'contadorSube', 'cintaLogos'],
  },
  {
    key: 'rompa',
    es: 'Para que tu agente no rompa nada', en: 'So your agent breaks nothing',
    concepts: ['core-web-vitals', 'prefers-reduced-motion', 'progressive-enhancement', 'debounce-and-throttle', 'will-change', 'requestanimationframe', 'cascade-layers', 'animate-transform-opacity'],
    components: ['codigoCasillas', 'botonMantener', 'deslizaConfirma', 'marcaEstado', 'lineaPensando', 'menuRamas', 'botonMecha'],
  },
  {
    key: 'plantilla',
    es: 'Para que no parezca de plantilla', en: 'So it does not look like a template',
    concepts: ['parallax', 'marquee', 'kinetic-typography', 'noise-grain', 'clip-path-and-masks', 'view-transitions', 'scroll-driven-animations'],
    components: ['textoDestello', 'textoOrbita', 'tarjetaHolo', 'galeriaPaneles', 'cartaMetal', 'matrioska', 'resplandorAscii'],
  },
]
