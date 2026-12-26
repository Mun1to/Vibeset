// La pieza que enseña la portada 1 antes de buscar nada, y los píxeles para los que se compone
// ahí: es más ancha y más baja que en el catálogo.
export const EN_REPOSO = { seccion: 'components', clave: 'curvasNivel', grande: [720, 380] }

// Las que llenan su foto de lado a lado: en una casilla de otra forma se recortan en vez de
// dejar una franja a cada lado. Las demás van sobre su propio fondo, que es liso.
export const LLENAN = [
  'galeriaPaneles', 'hazLaser', 'acordeonFaq', 'colorDepth', 'emboss', 'chromaGlow', 'curvasNivel', 'ondasPuntos', 'resplandorAscii',
  'headerPildora', 'glassmorphism', 'neumorphism', 'parallax', 'noise-grain', 'page-transitions', 'aurora-mesh-gradient', 'cursor-blend',
]

// Estas solo se ven con una función experimental del navegador o al pasarles el ratón: en
// una foto salen en negro. En la portada van con su frase escrita.
export const SIN_FOTO = ['bubble', 'cloth', 'asciify', 'peel', 'bend', 'laser', 'particleScroll']

// Las que se recorren por dentro con la rueda. No cobran vida al pasarles el ratón, solo al
// pulsarlas: si no, quien está bajando la página se queda atrapado en la primera que pisa.
export const CON_RUEDA = [
  'matrioska', 'bend', 'laser', 'particleScroll',
  'smooth-scroll', 'parallax', 'scroll-snap', 'scroll-driven-animations', 'scroll-reveal',
  'sticky-pin', 'horizontal-scroll', 'scrollytelling', 'lazy-loading',
]
