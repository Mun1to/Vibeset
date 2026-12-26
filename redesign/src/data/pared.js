// Lo que cuelga de la pared de la portada antes de buscar nada, en el orden en que se lee.
//
// `titulo` dice qué es con palabras de cualquiera, y `que`, cómo se llama y para qué sirve:
// quien llega todavía no conoce los nombres, y es justo lo que se lleva. En un móvil van dos
// por renglón y solo con el título, así que tiene que entenderse solo.
//
// `grande` son dos columnas por dos filas, y el número es el ancho en píxeles para el que se
// compone la pieza ahí. Todas se entienden de un vistazo y responden al dedo.
export const EN_LA_PARED = [
  {
    seccion: 'components', clave: 'galeriaPaneles', grande: 640,
    es: { titulo: 'Fotos que se abren al tocarlas', que: 'Se llama galería de paneles. Va bien para enseñar tus proyectos.' },
    en: { titulo: 'Photos that open when you touch them', que: 'It is called a panel gallery. Good for showing your projects.' },
  },
  {
    seccion: 'components', clave: 'acordeonFaq',
    es: { titulo: 'Preguntas que se despliegan', que: 'Se llama acordeón. Pulsas una y sale su respuesta.' },
    en: { titulo: 'Questions that unfold', que: 'It is called an accordion. Press one and its answer comes out.' },
  },
  {
    seccion: 'components', clave: 'notaAsoma',
    es: { titulo: 'Estrellas para poner nota', que: 'Se llama valoración. Te dice con una palabra lo que vas a poner.' },
    en: { titulo: 'Stars to rate something', que: 'It is called a star rating. One word says what you are about to give.' },
  },
  {
    seccion: 'concepts', clave: 'glassmorphism',
    es: { titulo: 'Una caja de cristal', que: 'Se llama glassmorphism. Se ve borroso lo que tiene detrás.' },
    en: { titulo: 'A box made of glass', que: 'It is called glassmorphism. What is behind it looks blurred.' },
  },
  {
    seccion: 'components', clave: 'deslizaConfirma',
    es: { titulo: 'Arrastra para confirmar', que: 'Se llama slide to confirm. Nadie borra nada sin querer.' },
    en: { titulo: 'Drag to confirm', que: 'It is called slide to confirm. Nobody deletes anything by accident.' },
  },
  {
    seccion: 'components', clave: 'codigoCasillas',
    es: { titulo: 'El código que llega por SMS', que: 'Se llama código OTP. Se pega entero de una vez.' },
    en: { titulo: 'The code you get by text', que: 'It is called an OTP input. You paste the whole code at once.' },
  },
  {
    seccion: 'concepts', clave: 'neumorphism',
    es: { titulo: 'Un botón en relieve', que: 'Se llama neumorfismo. Lo pulsas y se hunde.' },
    en: { titulo: 'A button that sticks out', que: 'It is called neumorphism. Press it and it sinks.' },
  },
  {
    seccion: 'components', clave: 'hazLaser', grande: 640,
    es: { titulo: 'Un rayo de luz sobre tu botón', que: 'Se llama haz de luz. Lleva la vista a lo que quieres que se pulse.' },
    en: { titulo: 'A beam of light on your button', que: 'It is called a light beam. It takes the eye to what you want pressed.' },
  },
  {
    seccion: 'components', clave: 'colorDepth',
    es: { titulo: 'Botones con volumen', que: 'De cristal, de metal o de cojín: lo eliges en su página.' },
    en: { titulo: 'Buttons with depth', que: 'Glass, metal or cushion: you pick it on its page.' },
  },
  {
    seccion: 'components', clave: 'lineaPensando',
    es: { titulo: 'Un agente, mientras trabaja', que: 'Se llama indicador de progreso. Dice qué hace y cuánto lleva.' },
    en: { titulo: 'An agent while it works', que: 'It is called a progress indicator. It says what it does and for how long.' },
  },
]

// Lo que asoma de Conceptos y de Componentes en «Qué hay dentro».
export const ASOMAN = {
  concepts: ['parallax', 'clip-path-and-masks', 'aurora-mesh-gradient', 'cursor-blend'],
  components: ['tarjetaHolo', 'cartaMetal', 'menuRamas', 'chromaGlow'],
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
