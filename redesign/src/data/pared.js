// Lo que cuelga de la pared de la portada antes de buscar nada, en el orden en que se lee.
//
// `grande` son dos columnas por dos filas, y el número es el ancho en píxeles para el que se
// compone la pieza ahí. Con `entera` va como en su ficha, y si no, como en la tarjeta de su
// sección. Se mezclan las que cualquiera reconoce de una web (unas preguntas, unas estrellas)
// con las que no se esperan, y todas responden al ratón y al dedo.
//
// La del logo es la única que se mueve sola, y no es una foto: es el componente «ASCII
// Object» del catálogo con nuestro logo dentro.
//
// `es` y `en` dicen qué es con palabras de cualquiera, para quien no conoce el nombre. En un
// móvil van dos por renglón: que quepan en 30 letras. Sin ellas se pone la frase de su ficha.
export const EN_LA_PARED = [
  { seccion: 'components', clave: 'curvasNivel', grande: 800, entera: true },
  { seccion: 'components', clave: 'notaAsoma', es: 'Estrellas para puntuar', en: 'Stars to rate something' },
  { seccion: 'concepts', clave: 'neumorphism', es: 'Botones en relieve', en: 'Buttons that look molded' },
  { seccion: 'components', clave: 'asciiObject', logo: true, es: 'Nuestro logo, hecho con letras', en: 'Our logo, made of letters' },
  { seccion: 'components', clave: 'acordeonFaq', es: 'Preguntas que se despliegan', en: 'Questions that unfold' },
  { seccion: 'components', clave: 'colorDepth', es: 'Un botón en diez materiales', en: 'One button, ten materials' },
  { seccion: 'components', clave: 'tarjetaHolo', grande: 480 },
  { seccion: 'components', clave: 'lineaPensando', es: 'Un agente, mientras trabaja', en: 'An agent while it works' },
  { seccion: 'components', clave: 'deslizaConfirma', es: 'Arrastra para confirmar', en: 'Drag to confirm' },
]

// Lo que asoma de Conceptos y de Componentes en «Qué hay dentro».
export const ASOMAN = {
  concepts: ['parallax', 'glassmorphism', 'aurora-mesh-gradient', 'cursor-blend'],
  components: ['hazLaser', 'cartaMetal', 'menuRamas', 'chromaGlow'],
}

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
