// Lo que la ficha de un componente añade a lo del catálogo. La clave es la suya (`key`).
//
// `que` dice qué es en una frase, con las palabras de quien no sabe cómo se llama. Es lo
// que enseña el buscador debajo del nombre.
//
// `roto` lo llevan las cinco piezas de «Para tu primera web»: dice qué se ha estropeado y
// qué hay que hacer para verlo. Cada fallo es el que sale solo cuando se le pide la pieza a
// un agente sin más, y se provoca desde fuera (`propios/demos/roto.css`), para que el
// código que alguien se copia no lleve dentro una versión mala.
export const FICHAS_COMPONENTE = {
  bubble: {
    que: {
      es: 'Una gota de cristal sigue al ratón y deforma lo que hay debajo.',
      en: 'A glass drop follows the mouse and bends what is underneath.',
    },
  },
  cloth: {
    que: {
      es: 'Tu página colgada de una tela que se mueve con el viento.',
      en: 'Your page hanging from a cloth that moves in the wind.',
    },
  },
  dithered: {
    que: {
      es: 'Un objeto 3D que gira, pintado solo con puntos de un color.',
      en: 'A spinning 3D object drawn only with dots of one color.',
    },
  },
  asciify: {
    que: {
      es: 'Una lupa redonda que convierte en letras lo que tiene debajo.',
      en: 'A round lens that turns whatever is under it into letters.',
    },
  },
  peel: {
    que: {
      es: 'La esquina de la página se despega como una pegatina.',
      en: 'The corner of the page peels off like a sticker.',
    },
  },
  bend: {
    que: {
      es: 'Al bajar, la página se dobla por arriba y por abajo, como si envolviera un cubo.',
      en: 'As you scroll, the page folds at the top and bottom, as if wrapped around a cube.',
    },
  },
  asciiObject: {
    que: {
      es: 'Un objeto 3D que gira, dibujado con letras.',
      en: 'A spinning 3D object drawn with letters.',
    },
  },
  laser: {
    que: {
      es: 'Un rayo va imprimiendo la página según bajas.',
      en: 'A beam prints the page as you scroll down.',
    },
  },
  particleScroll: {
    que: {
      es: 'La página se deshace en arena por abajo y se rehace al llegar a ella.',
      en: 'The page falls apart into sand at the bottom and comes back as you reach it.',
    },
  },
  chromaGlow: {
    que: {
      es: 'Una palabra que brilla como un neón, con los bordes de colores.',
      en: 'A word that glows like neon, with colored edges.',
    },
  },
  emboss: {
    que: {
      es: 'Una palabra en relieve sobre una pared, con su luz y su sombra.',
      en: 'A word in relief on a wall, with its own light and shadow.',
    },
  },
  colorDepth: {
    que: {
      es: 'Un botón en diez materiales: cristal, metal, cojín…',
      en: 'One button in ten materials: glass, metal, cushion…',
    },
  },
  headerPildora: {
    que: {
      es: 'El menú de arriba de una web, con un fondo que viaja hasta el enlace que señalas.',
      en: 'The menu at the top of a site, with a background that travels to the link you point at.',
    },
    roto: {
      es: 'Cada enlace enciende su propio fondo. Recorre el menú deprisa y se quedan varios encendidos a la vez: ya no se sabe en cuál estás.',
      en: 'Each link lights up its own background. Sweep across the menu quickly and several stay lit at once: you can no longer tell which one you are on.',
    },
  },
  acordeonFaq: {
    que: {
      es: 'Una lista de preguntas: pulsas una y se despliega su respuesta.',
      en: 'A list of questions: press one and its answer unfolds.',
    },
    roto: {
      es: 'La respuesta tiene un alto puesto a ojo. La primera es más larga que ese hueco y se corta a mitad de renglón.',
      en: 'The answer has a height somebody guessed. The first one is longer than that gap and gets cut halfway through a line.',
    },
  },
  matrioska: {
    que: {
      es: 'Al bajar te metes hacia dentro de la página, capa tras capa.',
      en: 'As you scroll you move into the page, layer after layer.',
    },
  },
  textoDestello: {
    que: {
      es: 'Un brillo que cruza las letras de un texto.',
      en: 'A glint that sweeps across the letters of a text.',
    },
  },
  contadorSube: {
    que: {
      es: 'Un número que sube hasta su cifra cuando aparece en la pantalla.',
      en: 'A number that counts up to its value when it comes on screen.',
    },
    roto: {
      es: 'Cada cifra ocupa un ancho distinto y nadie le ha guardado el sitio. Mira los rótulos de los lados: se mueven mientras sube.',
      en: 'Every digit takes a different width and nothing holds its place. Watch the labels at the sides: they move while it counts.',
    },
  },
  focoPalabras: {
    que: {
      es: 'Una frase que se enfoca palabra a palabra.',
      en: 'A sentence that comes into focus word by word.',
    },
  },
  panelFichas: {
    que: {
      es: 'Un cartel de aeropuerto cuyas letras giran hasta formar la palabra.',
      en: 'An airport board whose letters flip until they spell the word.',
    },
  },
  textoOrbita: {
    que: {
      es: 'Una frase que da vueltas en círculo, como la de un sello.',
      en: 'A phrase that goes round in a circle, like the one on a stamp.',
    },
  },
  textoCae: {
    que: {
      es: 'Las palabras de una frase se sueltan, caen y se amontonan.',
      en: 'The words of a sentence come loose, fall and pile up.',
    },
  },
  marcaEstado: {
    que: {
      es: 'Un dibujo que dice cómo va un paso: pendiente, en marcha, hecho o con fallo.',
      en: 'A small drawing that says how a step is going: waiting, running, done or failed.',
    },
  },
  botonMantener: {
    que: {
      es: 'Un botón que hay que mantener pulsado para borrar o pagar.',
      en: 'A button you have to hold down to delete or to pay.',
    },
  },
  deslizaConfirma: {
    que: {
      es: 'Una barra que arrastras hasta el final para confirmar.',
      en: 'A bar you drag to the end to confirm.',
    },
  },
  corazonLatido: {
    que: {
      es: 'El corazón de «me gusta», con su latido y su número.',
      en: 'The like heart, with its beat and its count.',
    },
  },
  notaAsoma: {
    que: {
      es: 'Una nota del 1 al 5 que dice con una palabra lo que vas a poner.',
      en: 'A rating from 1 to 5 that tells you in a word what you are about to give.',
    },
  },
  codigoCasillas: {
    que: {
      es: 'Las seis casillas donde se escribe el código que llega por correo o por SMS.',
      en: 'The six boxes where you type the code sent by email or by text.',
    },
  },
  menuRamas: {
    que: {
      es: 'Un menú con grupos que se abren y enseñan sus opciones colgando de una línea.',
      en: 'A menu with groups that open to show their options hanging from a line.',
    },
  },
  selectorGoma: {
    que: {
      es: 'Un selector de dos a cuatro opciones, con una pieza que se estira al cambiar.',
      en: 'A switch between two to four options, with a piece that stretches as it moves.',
    },
    roto: {
      es: 'La pieza que marca la opción es blanca y su letra también, así que la elegida no se lee. Pasa mucho al poner una web en oscuro.',
      en: 'The piece that marks the option is white and so is its text, so you cannot read the one you picked. It happens a lot when a site goes dark.',
    },
  },
  lineaPensando: {
    que: {
      es: 'Lo que se ve mientras un agente trabaja: qué está haciendo y cuánto lleva.',
      en: 'What you see while an agent works: what it is doing and for how long.',
    },
  },
  botonMecha: {
    que: {
      es: 'Un botón que espera unos segundos antes de actuar, por si te arrepientes.',
      en: 'A button that waits a few seconds before acting, in case you change your mind.',
    },
  },
  cintaLogos: {
    que: {
      es: 'Una fila de logos que pasa sin parar y que se puede detener.',
      en: 'A row of logos that keeps moving and can be paused.',
    },
    roto: {
      es: 'La lista está puesta una sola vez. Espera a que acabe de pasar: queda un hueco vacío y vuelve a empezar de golpe.',
      en: 'The list is there only once. Wait until it has gone past: it leaves an empty gap and then starts again with a jump.',
    },
  },
  tarjetaHolo: {
    que: {
      es: 'Una tarjeta que se inclina y brilla según dónde pongas el ratón.',
      en: 'A card that tilts and shines depending on where you put the mouse.',
    },
  },
  galeriaPaneles: {
    que: {
      es: 'Una fila de paneles: pulsas uno y se ensancha para enseñar lo que lleva.',
      en: 'A row of panels: press one and it widens to show what is inside.',
    },
  },
  cartaMetal: {
    que: {
      es: 'Una tarjeta que parece de acero y refleja la luz al moverse.',
      en: 'A card that looks like steel and reflects the light as it moves.',
    },
  },
  miraCursor: {
    que: {
      es: 'Dos líneas que siguen al ratón y encuadran lo que señalas.',
      en: 'Two lines that follow the mouse and frame what you point at.',
    },
  },
  botonCristal: {
    que: {
      es: 'Un botón que parece de cristal y brilla por donde pasas el ratón.',
      en: 'A button that looks like glass and shines where the mouse goes.',
    },
  },
  resplandorAscii: {
    que: {
      es: 'Un fondo de letras que se iluminan y se desordenan al pasar por encima.',
      en: 'A background of letters that light up and scramble as you pass over them.',
    },
  },
  ondasPuntos: {
    que: {
      es: 'Un título hecho de puntos que se mueven como una ola.',
      en: 'A title made of dots that move like a wave.',
    },
  },
  mallaElastica: {
    que: {
      es: 'Un texto que puedes agarrar y estirar como una goma.',
      en: 'A text you can grab and stretch like rubber.',
    },
  },
  curvasNivel: {
    que: {
      es: 'Un fondo de líneas que recuerda a un mapa de montaña.',
      en: 'A background of lines that looks like a mountain map.',
    },
  },
  hazLaser: {
    que: {
      es: 'Un rayo de luz con niebla que cae sobre lo importante.',
      en: 'A beam of light with mist that falls on what matters.',
    },
  },
  pinturaMetal: {
    que: {
      es: 'Tu logo o una palabra, en metal líquido.',
      en: 'Your logo or a word, in liquid metal.',
    },
  },
}
