// Las cuatro piezas de la pared de la portada antes de buscar nada: la ancha y las tres de su
// derecha, de arriba abajo. `llama` es cómo se llama, que es lo que sale al tocarla.
//
// `grande` es la ancha, y el número, el ancho en píxeles para el que se compone ahí.
export const EN_LA_PARED = [
  { seccion: 'components', clave: 'hazLaser', grande: 640, es: { llama: 'haz de luz' }, en: { llama: 'a light beam' } },
  { seccion: 'components', clave: 'notaAsoma', es: { llama: 'valoración' }, en: { llama: 'a star rating' } },
  { seccion: 'components', clave: 'galeriaPaneles', es: { llama: 'galería de paneles' }, en: { llama: 'a panel gallery' } },
  { seccion: 'components', clave: 'codigoCasillas', es: { llama: 'código OTP' }, en: { llama: 'an OTP input' } },
]

// Las que llenan su foto de lado a lado: en una casilla de otra forma se recortan en vez de
// dejar una franja a cada lado. Las demás van sobre su propio fondo, que es liso.
export const LLENAN = [
  'galeriaPaneles', 'hazLaser', 'acordeonFaq', 'colorDepth', 'emboss', 'chromaGlow', 'curvasNivel', 'ondasPuntos', 'resplandorAscii',
  'headerPildora', 'glassmorphism', 'neumorphism', 'parallax', 'noise-grain', 'page-transitions', 'aurora-mesh-gradient', 'cursor-blend',
]

// Estas solo se ven con una función experimental del navegador o al pasarles el ratón: en
// una foto salen en negro. En la pared van con su frase escrita.
export const SIN_FOTO = ['bubble', 'cloth', 'asciify', 'peel', 'bend', 'laser', 'particleScroll']

// Las que se recorren por dentro con la rueda. No cobran vida al pasarles el ratón, solo al
// pulsarlas: si no, quien está bajando la página se queda atrapado en la primera que pisa.
export const CON_RUEDA = [
  'matrioska', 'bend', 'laser', 'particleScroll',
  'smooth-scroll', 'parallax', 'scroll-snap', 'scroll-driven-animations', 'scroll-reveal',
  'sticky-pin', 'horizontal-scroll', 'scrollytelling', 'lazy-loading',
]
