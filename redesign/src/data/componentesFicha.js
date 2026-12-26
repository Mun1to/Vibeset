// Lo que la ficha de un componente añade a lo del catálogo. La clave es la suya (`key`).
//
// `roto` lo llevan las cinco piezas de «Para tu primera web»: dice qué se ha estropeado y
// qué hay que hacer para verlo. Cada fallo es el que sale solo cuando se le pide la pieza a
// un agente sin más, y se provoca desde fuera (`propios/demos/roto.css`), para que el
// código que alguien se copia no lleve dentro una versión mala.
export const FICHAS_COMPONENTE = {
  headerPildora: {
    roto: {
      es: 'Cada enlace enciende su propio fondo. Recorre el menú deprisa y se quedan varios encendidos a la vez: ya no se sabe en cuál estás.',
      en: 'Each link lights up its own background. Sweep across the menu quickly and several stay lit at once: you can no longer tell which one you are on.',
    },
  },
  acordeonFaq: {
    roto: {
      es: 'La respuesta tiene un alto puesto a ojo. La primera es más larga que ese hueco y se corta a mitad de renglón.',
      en: 'The answer has a height somebody guessed. The first one is longer than that gap and gets cut halfway through a line.',
    },
  },
  selectorGoma: {
    roto: {
      es: 'La pieza que marca la opción es blanca y su letra también, así que la elegida no se lee. Pasa mucho al poner una web en oscuro.',
      en: 'The piece that marks the option is white and so is its text, so you cannot read the one you picked. It happens a lot when a site goes dark.',
    },
  },
  contadorSube: {
    roto: {
      es: 'Cada cifra ocupa un ancho distinto y nadie le ha guardado el sitio. Mira los rótulos de los lados: se mueven mientras sube.',
      en: 'Every digit takes a different width and nothing holds its place. Watch the labels at the sides: they move while it counts.',
    },
  },
  cintaLogos: {
    roto: {
      es: 'La lista está puesta una sola vez. Espera a que acabe de pasar: queda un hueco vacío y vuelve a empezar de golpe.',
      en: 'The list is there only once. Wait until it has gone past: it leaves an empty gap and then starts again with a jump.',
    },
  },
}
