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
    trampa: {
      es: 'En casi todos los navegadores trabaja con una copia de la página: no la pongas sobre algo que cambie solo. Y en un móvil no hay ratón, así que todo se tiene que entender sin la gota.',
      en: 'In most browsers it works on a copy of the page: do not put it over something that changes by itself. And a phone has no mouse, so everything must make sense without the drop.',
    },
  },
  cloth: {
    que: {
      es: 'Tu página colgada de una tela que se mueve con el viento.',
      en: 'Your page hanging from a cloth that moves in the wind.',
    },
    trampa: {
      es: 'La tela no para sola: déjala quieta a quien pide menos movimiento en su sistema. Y comprueba que lo que cuelga de ella se lee y se puede pulsar.',
      en: 'The cloth never stops by itself: keep it still for people whose system asks for less motion. And check that what hangs from it can be read and clicked.',
    },
  },
  dithered: {
    que: {
      es: 'Un objeto 3D que gira, pintado solo con puntos de un color.',
      en: 'A spinning 3D object drawn only with dots of one color.',
    },
    trampa: {
      es: 'Trae un modelo 3D y la librería three, que pesan: cárgalo cuando se vaya a ver, no con la página, y pon una imagen fija mientras llega.',
      en: 'It brings a 3D model and the three library, and both are heavy: load it when it is about to be seen, not with the page, and show a still image while it arrives.',
    },
  },
  asciify: {
    que: {
      es: 'Una lupa redonda que convierte en letras lo que tiene debajo.',
      en: 'A round lens that turns whatever is under it into letters.',
    },
    trampa: {
      es: 'La lupa sigue al ratón y en un móvil no hay: todo el texto se tiene que leer sin ella.',
      en: 'The lens follows the mouse and phones do not have one: all the text must be readable without it.',
    },
  },
  peel: {
    que: {
      es: 'La esquina de la página se despega como una pegatina.',
      en: 'The corner of the page peels off like a sticker.',
    },
    trampa: {
      es: 'A lo que asoma debajo se tiene que poder llegar también sin ratón: pon un enlace normal que lleve al mismo sitio.',
      en: 'What shows underneath must also be reachable without a mouse: add a normal link that goes to the same place.',
    },
  },
  bend: {
    que: {
      es: 'Al bajar, la página se dobla por arriba y por abajo, como si envolviera un cubo.',
      en: 'As you scroll, the page folds at the top and bottom, as if wrapped around a cube.',
    },
    trampa: {
      es: 'Se dobla dentro de su propia caja: que no se quede con la rueda del ratón del resto de la página. Y en el móvil, mejor plana.',
      en: 'It folds inside its own box: it must not take over the mouse wheel for the rest of the page. On a phone, better flat.',
    },
  },
  asciiObject: {
    que: {
      es: 'Un objeto 3D que gira, dibujado con letras.',
      en: 'A spinning 3D object drawn with letters.',
    },
    trampa: {
      es: 'Trae la librería three, que pesa: cárgalo cuando se vaya a ver, no con la página. Y como gira solo, ponle un botón para pararlo.',
      en: 'It brings the three library, which is heavy: load it when it is about to be seen, not with the page. And since it spins by itself, give it a stop button.',
    },
  },
  laser: {
    que: {
      es: 'Un rayo va imprimiendo la página según bajas.',
      en: 'A beam prints the page as you scroll down.',
    },
    trampa: {
      es: 'Lo que el rayo todavía no ha impreso tiene que estar ya en el HTML, o un buscador y un lector de pantalla no lo encuentran nunca.',
      en: 'What the beam has not printed yet must already be in the HTML, or a search engine and a screen reader will never find it.',
    },
  },
  particleScroll: {
    que: {
      es: 'La página se deshace en arena por abajo y se rehace al llegar a ella.',
      en: 'The page falls apart into sand at the bottom and comes back as you reach it.',
    },
    trampa: {
      es: 'Lo que está deshecho en arena tiene que seguir siendo texto en el HTML, y un enlace que lleve a esa parte tiene que funcionar.',
      en: 'What has fallen apart into sand must still be text in the HTML, and a link that jumps to that part must work.',
    },
  },
  chromaGlow: {
    que: {
      es: 'Una palabra que brilla como un neón, con los bordes de colores.',
      en: 'A word that glows like neon, with colored edges.',
    },
    trampa: {
      es: 'La palabra es un dibujo: ponla también como texto, para quien no la ve y para los buscadores.',
      en: 'The word is a drawing: add it as text too, for people who cannot see it and for search engines.',
    },
  },
  emboss: {
    que: {
      es: 'Una palabra en relieve sobre una pared, con su luz y su sombra.',
      en: 'A word in relief on a wall, with its own light and shadow.',
    },
    trampa: {
      es: 'La palabra es un dibujo del mismo color que la pared: comprueba que se lee y ponla también como texto.',
      en: 'The word is a drawing in the same color as the wall: check that it can be read, and add it as text too.',
    },
  },
  colorDepth: {
    que: {
      es: 'Un botón en diez materiales: cristal, metal, cojín…',
      en: 'One button in ten materials: glass, metal, cushion…',
    },
    trampa: {
      es: 'En el naranja, la letra blanca no llega al contraste mínimo: oscurece el botón o la letra.',
      en: 'On the orange one, white text does not reach the minimum contrast: darken the button or the text.',
    },
  },
  headerPildora: {
    que: {
      es: 'El menú de arriba de una web, con un fondo que viaja hasta el enlace que señalas.',
      en: 'The menu at the top of a site, with a background that travels to the link you point at.',
    },
    trampa: {
      es: 'Hay un solo fondo que viaja, no uno por enlace. Y se mueve también al recorrer el menú con el tabulador.',
      en: 'There is a single background that travels, not one per link. It also moves when you go through the menu with the tab key.',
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
    trampa: {
      es: 'La respuesta está siempre en el HTML, también cerrada, para que la encuentre un buscador. Y el alto no se pone a ojo: una respuesta larga se ve entera.',
      en: 'The answer is always in the HTML, even when it is closed, so a search engine can find it. And the height is never guessed: a long answer shows in full.',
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
    trampa: {
      es: 'A quien pide menos movimiento le queda un fundido, no una pantalla en blanco. Y cada capa se puede leer antes de que pase.',
      en: 'People who ask for less motion get a fade, not a blank screen. And each layer can be read before it goes by.',
    },
  },
  textoDestello: {
    que: {
      es: 'Un brillo que cruza las letras de un texto.',
      en: 'A glint that sweeps across the letters of a text.',
    },
    trampa: {
      es: 'El degradado se repite: si no, el texto desaparece cuando el brillo se aparta. Se lee también con el brillo quieto.',
      en: 'The gradient repeats: if it does not, the text disappears when the glint moves away. It can be read with the glint still, too.',
    },
  },
  contadorSube: {
    que: {
      es: 'Un número que sube hasta su cifra cuando aparece en la pantalla.',
      en: 'A number that counts up to its value when it comes on screen.',
    },
    trampa: {
      es: 'El número final está en el HTML desde el principio y ya ocupa su sitio: lo de los lados no se mueve mientras sube.',
      en: 'The final number is in the HTML from the start and already takes its space: what is beside it does not move while it counts.',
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
    trampa: {
      es: 'La frase sigue siendo texto normal y se puede seleccionar entera. El marco mide cada palabra: prueba con la frase partida en dos líneas.',
      en: 'The sentence is still normal text and can be selected whole. The frame measures each word: try it with the sentence broken into two lines.',
    },
  },
  panelFichas: {
    que: {
      es: 'Un cartel de aeropuerto cuyas letras giran hasta formar la palabra.',
      en: 'An airport board whose letters flip until they spell the word.',
    },
    trampa: {
      es: 'La palabra está en el HTML como texto, además de en las fichas. Y como cambia sola, lleva un botón para pararla.',
      en: 'The word is in the HTML as text, as well as on the flaps. And since it changes by itself, it has a stop button.',
    },
  },
  textoOrbita: {
    que: {
      es: 'Una frase que da vueltas en círculo, como la de un sello.',
      en: 'A phrase that goes round in a circle, like the one on a stamp.',
    },
    trampa: {
      es: 'No se nota dónde acaba la frase y dónde vuelve a empezar, tampoco si la cambio por otra más larga. Y se puede parar.',
      en: 'You cannot tell where the phrase ends and starts again, not even if I change it for a longer one. And it can be stopped.',
    },
  },
  textoCae: {
    que: {
      es: 'Las palabras de una frase se sueltan, caen y se amontonan.',
      en: 'The words of a sentence come loose, fall and pile up.',
    },
    trampa: {
      es: 'Antes de caer es un párrafo normal, que se puede leer y seleccionar. Y se suelta también con un botón.',
      en: 'Before it falls it is a normal paragraph you can read and select. And it can be let go with a button too.',
    },
  },
  marcaEstado: {
    que: {
      es: 'Un dibujo que dice cómo va un paso: pendiente, en marcha, hecho o con fallo.',
      en: 'A small drawing that says how a step is going: waiting, running, done or failed.',
    },
    trampa: {
      es: 'El estado se dice también con una palabra, no solo con el color o con el dibujo.',
      en: 'The state is also said with a word, not only with a color or a drawing.',
    },
  },
  botonMantener: {
    que: {
      es: 'Un botón que hay que mantener pulsado para borrar o pagar.',
      en: 'A button you have to hold down to delete or to pay.',
    },
    trampa: {
      es: 'Un toque corto explica que hay que mantener, en vez de no hacer nada. Y hay otra forma de confirmar para quien no puede dejar el dedo quieto.',
      en: 'A short tap explains that you have to hold, instead of doing nothing. And there is another way to confirm for people who cannot keep a finger still.',
    },
  },
  deslizaConfirma: {
    que: {
      es: 'Una barra que arrastras hasta el final para confirmar.',
      en: 'A bar you drag to the end to confirm.',
    },
    trampa: {
      es: 'No dice «hecho» hasta que el servidor contesta. Y se puede usar con las flechas del teclado.',
      en: 'It does not say "done" until the server answers. And it can be used with the arrow keys.',
    },
  },
  corazonLatido: {
    que: {
      es: 'El corazón de «me gusta», con su latido y su número.',
      en: 'The like heart, with its beat and its count.',
    },
    trampa: {
      es: 'No guarda nada por su cuenta: conéctalo a donde se tenga que guardar. Y es un botón de verdad, que dice si está marcado.',
      en: 'It saves nothing by itself: connect it to wherever it has to be saved. And it is a real button that says whether it is on.',
    },
  },
  notaAsoma: {
    que: {
      es: 'Una nota del 1 al 5 que dice con una palabra lo que vas a poner.',
      en: 'A rating from 1 to 5 that tells you in a word what you are about to give.',
    },
    trampa: {
      es: 'Por debajo son botones de radio, así que la nota se elige también con las flechas del teclado. En el móvil, la palabra sale al tocar.',
      en: 'Underneath they are radio buttons, so the rating can be picked with the arrow keys too. On a phone, the word shows on tap.',
    },
  },
  codigoCasillas: {
    que: {
      es: 'Las seis casillas donde se escribe el código que llega por correo o por SMS.',
      en: 'The six boxes where you type the code sent by email or by text.',
    },
    trampa: {
      es: 'Es un solo campo de texto dibujado como seis casillas: así se pega el código entero y el móvil lo rellena solo. Pruébalo pegando «123 456».',
      en: 'It is a single text field drawn as six boxes: that is how the whole code can be pasted and how a phone fills it in. Test it by pasting "123 456".',
    },
  },
  menuRamas: {
    que: {
      es: 'Un menú con grupos que se abren y enseñan sus opciones colgando de una línea.',
      en: 'A menu with groups that open to show their options hanging from a line.',
    },
    trampa: {
      es: 'Cada opción es un enlace de verdad. Y a lo que está plegado no se llega con el tabulador.',
      en: 'Every option is a real link. And the tab key does not reach what is folded away.',
    },
  },
  selectorGoma: {
    que: {
      es: 'Un selector de dos a cuatro opciones, con una pieza que se estira al cambiar.',
      en: 'A switch between two to four options, with a piece that stretches as it moves.',
    },
    trampa: {
      es: 'La opción elegida se lee sobre la pieza que se mueve, en claro y en oscuro. Y se cambia también con las flechas del teclado.',
      en: 'The chosen option can be read on top of the piece that moves, in light and dark. And it can be changed with the arrow keys too.',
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
    trampa: {
      es: 'Enseña los pasos que yo le pase, no se inventa ninguno. Y al terminar, los segundos se quedan quietos.',
      en: 'It shows the steps I give it and makes none up. And when it finishes, the seconds stop.',
    },
  },
  botonMecha: {
    que: {
      es: 'Un botón que espera unos segundos antes de actuar, por si te arrepientes.',
      en: 'A button that waits a few seconds before acting, in case you change your mind.',
    },
    trampa: {
      es: 'La acción se hace cuando acaba la cuenta, no al pulsar: si ya se ha hecho, el botón de deshacer miente.',
      en: 'The action happens when the countdown ends, not on the click: if it has already happened, the undo button lies.',
    },
  },
  cintaLogos: {
    que: {
      es: 'Una fila de logos que pasa sin parar y que se puede detener.',
      en: 'A row of logos that keeps moving and can be paused.',
    },
    trampa: {
      es: 'Se puede parar. La lista va repetida las veces que hagan falta para que no quede un hueco, y solo la primera copia existe para el teclado y para un lector de pantalla.',
      en: 'It can be stopped. The list is repeated as many times as needed so no gap shows, and only the first copy exists for the keyboard and for a screen reader.',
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
    trampa: {
      es: 'El brillo no tapa nada: el botón de dentro se puede pulsar. En un móvil no hay ratón, así que quieta también tiene que quedar bien.',
      en: 'The shine covers nothing: the button inside can be clicked. A phone has no mouse, so it must look right standing still too.',
    },
  },
  galeriaPaneles: {
    que: {
      es: 'Una fila de paneles: pulsas uno y se ensancha para enseñar lo que lleva.',
      en: 'A row of panels: press one and it widens to show what is inside.',
    },
    trampa: {
      es: 'Siempre hay un panel abierto y cada cabecera es un botón. Las fotos son mías: no las pidas a otra web.',
      en: 'There is always one panel open and every header is a button. The photos are mine: do not load them from another site.',
    },
  },
  cartaMetal: {
    que: {
      es: 'Una tarjeta que parece de acero y refleja la luz al moverse.',
      en: 'A card that looks like steel and reflects the light as it moves.',
    },
    trampa: {
      es: 'El texto es oscuro y el metal se queda claro en todo el recorrido: comprueba que se lee también cuando pasa el reflejo.',
      en: 'The text is dark and the metal stays light all along: check that it can still be read when the reflection goes by.',
    },
  },
  miraCursor: {
    que: {
      es: 'Dos líneas que siguen al ratón y encuadran lo que señalas.',
      en: 'Two lines that follow the mouse and frame what you point at.',
    },
    trampa: {
      es: 'Es un adorno del ratón y en un móvil no sale: nada puede depender de él. Y no esconde el cursor normal.',
      en: 'It is decoration for the mouse and does not show on a phone: nothing can depend on it. And it does not hide the normal cursor.',
    },
  },
  botonCristal: {
    que: {
      es: 'Un botón que parece de cristal y brilla por donde pasas el ratón.',
      en: 'A button that looks like glass and shines where the mouse goes.',
    },
    trampa: {
      es: 'La etiqueta se lee también donde cae la luz. Y es un botón de verdad, que responde a Intro y a la barra espaciadora.',
      en: 'The label can be read where the light falls too. And it is a real button that answers to Enter and the space bar.',
    },
  },
  resplandorAscii: {
    que: {
      es: 'Un fondo de letras que se iluminan y se desordenan al pasar por encima.',
      en: 'A background of letters that light up and scramble as you pass over them.',
    },
    trampa: {
      es: 'Es un fondo: el texto va encima, aparte, y se tiene que leer sobre la zona más clara. Detrás de un párrafo, apágalo.',
      en: 'It is a background: the text goes on top, separately, and must be readable over the brightest part. Behind a paragraph, switch it off.',
    },
  },
  ondasPuntos: {
    que: {
      es: 'Un título hecho de puntos que se mueven como una ola.',
      en: 'A title made of dots that move like a wave.',
    },
    trampa: {
      es: 'El título es un dibujo: ponlo también como texto, para quien no lo ve y para los buscadores.',
      en: 'The title is a drawing: add it as text too, for people who cannot see it and for search engines.',
    },
  },
  mallaElastica: {
    que: {
      es: 'Un texto que puedes agarrar y estirar como una goma.',
      en: 'A text you can grab and stretch like rubber.',
    },
    trampa: {
      es: 'El título es un dibujo que se puede estirar: ponlo también como texto. Y al arrastrarlo en un móvil, la página no se tiene que mover.',
      en: 'The title is a drawing you can stretch: add it as text too. And when you drag it on a phone, the page must not move.',
    },
  },
  curvasNivel: {
    que: {
      es: 'Un fondo de líneas que recuerda a un mapa de montaña.',
      en: 'A background of lines that looks like a mountain map.',
    },
    trampa: {
      es: 'Es un fondo: el texto va encima y se tiene que leer sobre las líneas. Si el navegador no puede dibujarlo, queda un color liso y la página sigue bien.',
      en: 'It is a background: the text goes on top and must be readable over the lines. If the browser cannot draw it, a plain color stays and the page still works.',
    },
  },
  hazLaser: {
    que: {
      es: 'Un rayo de luz con niebla que cae sobre lo importante.',
      en: 'A beam of light with mist that falls on what matters.',
    },
    trampa: {
      es: 'El rayo apunta a lo que importa de la página. Y el texto se lee también donde cae la luz.',
      en: 'The beam points at what matters on the page. And the text can be read where the light falls too.',
    },
  },
  pinturaMetal: {
    que: {
      es: 'Tu logo o una palabra, en metal líquido.',
      en: 'Your logo or a word, in liquid metal.',
    },
    trampa: {
      es: 'El dibujo lleva el nombre de mi logo, para quien no lo ve. Y si el navegador no puede pintarlo, queda el logo normal.',
      en: 'The drawing carries the name of my logo, for people who cannot see it. And if the browser cannot paint it, the normal logo stays.',
    },
  },
}
