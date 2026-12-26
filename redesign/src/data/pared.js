// Lo que cuelga de la pared de la portada antes de buscar nada, en el orden en que se lee.
//
// `titulo` dice qué es con palabras de cualquiera; `llama`, cómo se llama, que es justo lo que
// se lleva quien llega; y `mira`, qué se comprueba cuando el agente la dé hecha. Corto, que en
// su casilla caben dos renglones.
//
// `grande` son dos columnas, y el número es el ancho en píxeles para el que se compone la pieza
// ahí. `sola` es que en un móvil va a todo lo ancho; las demás van de dos en dos y solo con el
// título, así que tiene que entenderse solo. `rota` lleva a la vista el botón que la estropea.
// Con cuatro columnas suman tres filas enteras: si se añade una, que sigan sin huecos.
export const EN_LA_PARED = [
  {
    seccion: 'components', clave: 'acordeonFaq', grande: 640, rota: true,
    es: { titulo: 'Preguntas que se despliegan', llama: 'acordeón', mira: 'Comprueba que no corta el texto.' },
    en: { titulo: 'Questions that unfold', llama: 'an accordion', mira: 'Check that it never cuts the text.' },
  },
  {
    seccion: 'components', clave: 'galeriaPaneles', sola: true,
    es: { titulo: 'Fotos que se abren al tocarlas', llama: 'galería de paneles', mira: 'Comprueba que solo hay una abierta.' },
    en: { titulo: 'Photos that open when touched', llama: 'a panel gallery', mira: 'Check that only one is open at a time.' },
  },
  {
    seccion: 'components', clave: 'notaAsoma',
    es: { titulo: 'Estrellas para poner nota', llama: 'valoración', mira: 'Comprueba que la nota se queda.' },
    en: { titulo: 'Stars to rate something', llama: 'a star rating', mira: 'Check that the score stays.' },
  },
  {
    seccion: 'components', clave: 'codigoCasillas',
    es: { titulo: 'El código que llega por SMS', llama: 'código OTP', mira: 'Comprueba que se pega entero.' },
    en: { titulo: 'The code you get by text', llama: 'an OTP input', mira: 'Check that it pastes all at once.' },
  },
  {
    seccion: 'components', clave: 'hazLaser', grande: 640,
    es: { titulo: 'Un rayo de luz sobre tu botón', llama: 'haz de luz', mira: 'Comprueba que acaba en lo que quieres que se pulse.' },
    en: { titulo: 'A beam of light on your button', llama: 'a light beam', mira: 'Check that it lands on what you want pressed.' },
  },
  {
    seccion: 'components', clave: 'deslizaConfirma',
    es: { titulo: 'Arrastra para confirmar', llama: 'slide to confirm', mira: 'Comprueba que a medias no confirma.' },
    en: { titulo: 'Drag to confirm', llama: 'slide to confirm', mira: 'Check that halfway it confirms nothing.' },
  },
  {
    seccion: 'concepts', clave: 'neumorphism',
    es: { titulo: 'Un botón en relieve', llama: 'neumorfismo', mira: 'Comprueba que se ve con poco brillo.' },
    en: { titulo: 'A button that sticks out', llama: 'neumorphism', mira: 'Check that it shows on a dim screen.' },
  },
  {
    seccion: 'components', clave: 'lineaPensando', sola: true,
    es: { titulo: 'Un agente, mientras trabaja', llama: 'indicador de progreso', mira: 'Comprueba que los segundos se paran al acabar.' },
    en: { titulo: 'An agent while it works', llama: 'a progress indicator', mira: 'Check that the seconds stop when it finishes.' },
  },
  {
    seccion: 'components', clave: 'colorDepth',
    es: { titulo: 'Botones con volumen', llama: 'esqueuomorfismo', mira: 'Comprueba que se lee con poco brillo.' },
    en: { titulo: 'Buttons with depth', llama: 'skeuomorphism', mira: 'Check that it reads on a dim screen.' },
  },
  {
    seccion: 'concepts', clave: 'glassmorphism',
    es: { titulo: 'Una caja de cristal', llama: 'glassmorphism', mira: 'Comprueba que se lee sobre una foto.' },
    en: { titulo: 'A box made of glass', llama: 'glassmorphism', mira: 'Check that it reads over a photo.' },
  },
]

// Lo que asoma de Conceptos y de Componentes en «Qué hay dentro», también con palabras de
// cualquiera. Debajo va su nombre, que sale del catálogo.
export const ASOMAN = {
  concepts: [
    { clave: 'parallax', es: 'El fondo va más despacio que el texto', en: 'The background moves slower than the text' },
    { clave: 'clip-path-and-masks', es: 'Una foto recortada con cualquier forma', en: 'A photo cut into any shape' },
    { clave: 'aurora-mesh-gradient', es: 'Un fondo de colores que se mezclan', en: 'A background of colors that blend' },
    { clave: 'cursor-blend', es: 'Un cursor que invierte los colores', en: 'A cursor that inverts the colors' },
  ],
  components: [
    { clave: 'tarjetaHolo', es: 'Una tarjeta que brilla al moverla', en: 'A card that shines as you move it' },
    { clave: 'cartaMetal', es: 'Una credencial que parece de acero', en: 'A pass that looks like steel' },
    { clave: 'menuRamas', es: 'Un menú con grupos que se abren', en: 'A menu with groups that open' },
    { clave: 'chromaGlow', es: 'Una palabra que brilla como un neón', en: 'A word that glows like neon' },
  ],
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
