// Lo que la ficha de un componente añade a lo del catálogo. La clave es la suya (`key`).
//
// `que` dice qué es en una frase, con las palabras de quien no sabe cómo se llama. Es lo
// que enseña el buscador debajo del nombre.
//
// `trampa` es lo que se le escapa a un agente si no se le dice, y va dentro de la petición.
//
// `comprueba` es lo que se mira cuando el agente la da hecha. Cada una se HACE y se ve en la
// pantalla, sin herramientas; al menos una vale desde un móvil, y la que necesita ratón o
// teclado lleva `solo: 'ordenador'`. Son verdad en la pieza de aquí: si se cambia la pieza, se
// vuelven a mirar.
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
    comprueba: [
      { es: 'En el móvil no sale la gota: todo se lee y se pulsa igual.', en: 'On a phone the drop does not show: everything still reads and responds.' },
      { solo: 'ordenador', es: 'Pasa la gota por encima de un enlace y púlsalo: funciona.', en: 'Move the drop over a link and click it: it works.' },
    ],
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
    comprueba: [
      { es: 'Pulsa un botón de los que cuelgan de la tela: responde.', en: 'Press a button that hangs from the cloth: it responds.' },
      { es: 'Activa «reducir movimiento» en los ajustes del móvil y recarga: la tela se queda quieta.', en: 'Turn on "reduce motion" in your phone settings and reload: the cloth stays still.' },
    ],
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
    comprueba: [
      { es: 'Recarga con los datos del móvil: el texto sale antes que el objeto.', en: 'Reload on mobile data: the text shows up before the object.' },
      { es: 'Mientras llega, en su sitio hay una imagen quieta y no un hueco.', en: 'While it loads there is a still image in its place, not a gap.' },
    ],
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
    comprueba: [
      { es: 'En el móvil no sale la lupa: todo el texto se lee sin ella.', en: 'On a phone the lens does not show: all the text reads without it.' },
      { solo: 'ordenador', es: 'Aparta el ratón: la página vuelve a quedar como estaba.', en: 'Move the mouse away: the page goes back to how it was.' },
    ],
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
    comprueba: [
      { es: 'En el móvil, busca el enlace que lleva a lo que hay debajo y púlsalo: llega.', en: 'On your phone, find the link to what is underneath and press it: it gets there.' },
      { es: 'Despega la esquina: no tapa nada que haga falta leer.', en: 'Peel the corner: it covers nothing you need to read.' },
    ],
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
    comprueba: [
      { es: 'En el móvil, baja con el dedo por encima: la página sigue bajando.', en: 'On your phone, scroll with your finger over it: the page keeps going.' },
      { solo: 'ordenador', es: 'Baja con la rueda hasta dejarla atrás: no te quedas atrapado dentro.', en: 'Scroll past it with the wheel: you do not get stuck inside.' },
    ],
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
    comprueba: [
      { es: 'Pulsa el botón de parar: el objeto se queda quieto.', en: 'Press the stop button: the object stays still.' },
      { es: 'Recarga con los datos del móvil: el texto sale antes que el objeto.', en: 'Reload on mobile data: the text shows up before the object.' },
    ],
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
    comprueba: [
      { es: 'Antes de bajar, busca con el navegador una palabra del final: la encuentra.', en: 'Before scrolling, use the browser to find a word near the end: it is there.' },
      { es: 'Baja de golpe hasta el final: se lee todo.', en: 'Flick down to the end: all of it reads.' },
    ],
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
    comprueba: [
      { es: 'Pulsa un enlace que lleve a la parte de abajo: llega y se lee.', en: 'Press a link that jumps to the lower part: it gets there and it reads.' },
      { es: 'Antes de bajar, busca con el navegador una palabra del final: la encuentra.', en: 'Before scrolling, use the browser to find a word near the end: it is there.' },
    ],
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
    comprueba: [
      { es: 'Mírala en el móvil: la palabra cabe entera de lado a lado.', en: 'Look at it on your phone: the whole word fits from side to side.' },
      { es: 'Búscala con el navegador: la encuentra, así que también está como texto.', en: 'Search for it with the browser: it finds it, so the word is there as text too.' },
    ],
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
    comprueba: [
      { es: 'Baja el brillo del móvil: la palabra se sigue leyendo.', en: 'Turn down the brightness on your phone: the word still reads.' },
      { es: 'Búscala con el navegador: la encuentra, así que también está como texto.', en: 'Search for it with the browser: it finds it, so the word is there as text too.' },
    ],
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
    comprueba: [
      { es: 'Baja el brillo del móvil: la letra del botón se sigue leyendo.', en: 'Turn down the brightness on your phone: the text on the button still reads.' },
      { es: 'Púlsalo: tiene que hacer lo que pone.', en: 'Press it: it has to do what it says.' },
    ],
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
    comprueba: [
      { solo: 'ordenador', es: 'Recorre el menú deprisa con el ratón: solo hay un fondo encendido.', en: 'Sweep across the menu with the mouse: only one background is lit.' },
      { es: 'En el móvil, pulsa cada enlace: caben todos y llevan donde dicen.', en: 'On your phone, press every link: they all fit and go where they say.' },
    ],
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
    comprueba: [
      { es: 'Abre la respuesta más larga: se lee hasta el final.', en: 'Open the longest answer: it reads to the end.' },
      { es: 'Abre otra: la de antes se cierra sola.', en: 'Open another one: the one before closes by itself.' },
      { solo: 'ordenador', es: 'Llega a una pregunta con el tabulador y pulsa Intro: se abre.', en: 'Reach a question with the tab key and press Enter: it opens.' },
    ],
    roto: {
      es: 'Aquí la respuesta tiene un alto fijo: las largas no caben y se cortan a media línea.',
      en: 'Here the answer has a fixed height: long ones do not fit and get cut halfway through a line.',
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
    comprueba: [
      { es: 'Baja despacio: cada capa se puede leer antes de que pase.', en: 'Scroll slowly: you can read every layer before it goes by.' },
      { es: 'Activa «reducir movimiento» en los ajustes del móvil y recarga: sigue estando todo, con un fundido.', en: 'Turn on "reduce motion" in your phone settings and reload: it is all still there, with a fade.' },
    ],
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
    comprueba: [
      { es: 'Espera a que pase el brillo: el texto se sigue leyendo.', en: 'Wait for the shine to go by: the text still reads.' },
      { es: 'Míralo en el móvil: la frase entera se lee sin tocar nada.', en: 'Look at it on your phone: the whole sentence reads without touching anything.' },
    ],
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
    comprueba: [
      { es: 'Recarga y mira lo que tiene a los lados: no se mueve mientras sube.', en: 'Reload and watch what sits next to it: it does not move while it counts.' },
      { es: 'Espera a que pare: es tu cifra, exacta.', en: 'Wait for it to stop: it is your figure, exactly.' },
    ],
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
    comprueba: [
      { es: 'Mírala en el móvil, partida en dos líneas: el marco cae en cada palabra.', en: 'Look at it on your phone, split over two lines: the frame lands on each word.' },
      { es: 'Mantén el dedo sobre la frase: se selecciona como cualquier texto.', en: 'Hold your finger on the sentence: it selects like any text.' },
    ],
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
    comprueba: [
      { es: 'Pulsa el botón de pausa: deja de cambiar.', en: 'Press the pause button: it stops changing.' },
      { es: 'Mírala en el móvil: la palabra más larga cabe entera.', en: 'Look at it on your phone: the longest word fits.' },
    ],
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
    comprueba: [
      { es: 'Sigue la frase una vuelta entera: no hay huecos ni letras montadas.', en: 'Follow the sentence all the way round: no gaps and no letters on top of each other.' },
      { es: 'Pulsa el botón de parar: se queda quieta.', en: 'Press the stop button: it stays still.' },
    ],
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
    comprueba: [
      { es: 'Suelta las palabras con el botón: caen y se quedan dentro de la caja.', en: 'Drop the words with the button: they fall and stay inside the box.' },
      { es: 'Antes de soltarlas, mantén el dedo sobre la frase: se selecciona como cualquier texto.', en: 'Before dropping them, hold your finger on the sentence: it selects like any text.' },
    ],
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
    comprueba: [
      { es: 'Tapa los dibujos con el dedo: las palabras ya dicen cómo va.', en: 'Cover the drawings with your finger: the words already say how it is going.' },
      { es: 'Haz que falle un paso: te dice cuál.', en: 'Make a step fail: it tells you which one.' },
    ],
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
    comprueba: [
      { es: 'Dale un toque corto: te explica que hay que mantenerlo.', en: 'Give it a short tap: it explains that you have to hold it.' },
      { es: 'Suelta a mitad: no se hace nada.', en: 'Let go halfway: nothing is done.' },
    ],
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
    comprueba: [
      { es: 'Suelta a mitad de camino: vuelve al principio y no confirma.', en: 'Let go halfway: it goes back to the start and confirms nothing.' },
      { es: 'Pon el móvil en modo avión y desliza: dice que ha fallado, no «hecho».', en: 'Put your phone in airplane mode and slide: it says it failed, not "done".' },
      { solo: 'ordenador', es: 'Llega con el tabulador y usa las flechas: también confirma.', en: 'Reach it with the tab key and use the arrows: it confirms too.' },
    ],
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
    comprueba: [
      { es: 'Púlsalo dos veces: el número sube uno y vuelve a bajar.', en: 'Press it twice: the number goes up by one and back down.' },
      { es: 'Márcalo y recarga la página: sigue marcado.', en: 'Mark it and reload the page: it is still marked.' },
    ],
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
    comprueba: [
      { es: 'Toca la cuarta estrella: sale su palabra y la nota se queda puesta.', en: 'Tap the fourth star: its word shows up and the score stays.' },
      { solo: 'ordenador', es: 'Cambia la nota con las flechas del teclado.', en: 'Change the score with the arrow keys.' },
    ],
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
    comprueba: [
      { es: 'Copia «123 456» y pégalo: se rellenan las seis casillas.', en: 'Copy "123 456" and paste it: all six boxes fill in.' },
      { es: 'Tócalo en el móvil: sale el teclado de números.', en: 'Tap it on your phone: the number keypad comes up.' },
    ],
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
    comprueba: [
      { es: 'Abre un grupo y pulsa una opción: te lleva a su página.', en: 'Open a group and press an option: it takes you to its page.' },
      { solo: 'ordenador', es: 'Cierra un grupo y pasa con el tabulador: no se para en lo que está escondido.', en: 'Close a group and press tab: it does not stop on what is hidden.' },
    ],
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
    comprueba: [
      { es: 'Elige cada opción: su letra se lee encima de la pieza.', en: 'Pick each option: you can read its text on top of the moving piece.' },
      { es: 'Pon el móvil en oscuro y repítelo.', en: 'Switch your phone to dark mode and do it again.' },
    ],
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
    comprueba: [
      { es: 'Ábrela: los pasos que salen son los tuyos y no hay ninguno inventado.', en: 'Open it: the steps it shows are yours and none is made up.' },
      { es: 'Espera a que acabe: los segundos se paran.', en: 'Wait for it to finish: the seconds stop.' },
    ],
  },
  revealEscalonado: {
    que: {
      es: 'Al bajar, las partes de un bloque aparecen una detrás de otra.',
      en: 'As you scroll, the parts of a block appear one after another.',
    },
    trampa: {
      es: 'Si el texto empieza escondido desde el CSS y el guion falla, la página queda en blanco: se esconde solo cuando el guion ya ha arrancado.',
      en: 'If the text starts hidden from the CSS and the script fails, the page stays blank: hide it only once the script has started.',
    },
    comprueba: [
      { es: 'Baja hasta el bloque: las partes entran en orden, de una en una.', en: 'Scroll to the block: the parts come in in order, one at a time.' },
      { solo: 'ordenador', es: 'Ve con el tabulador a un botón del bloque: se ve en cuanto recibe el foco.', en: 'Tab to a button inside the block: it shows as soon as it gets focus.' },
    ],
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
    comprueba: [
      { es: 'Púlsalo y arrepiéntete antes de que acabe la cuenta: no se hace nada.', en: 'Press it and change your mind before the count ends: nothing is done.' },
      { es: 'Púlsalo y espera: se hace justo al acabar.', en: 'Press it and wait: it happens right when the count ends.' },
    ],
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
    comprueba: [
      { es: 'Mírala dar dos vueltas: no queda ningún hueco.', en: 'Watch it go round twice: there is never a gap.' },
      { es: 'Pulsa el botón de parar: se queda quieta.', en: 'Press the stop button: it stays still.' },
    ],
    roto: {
      es: 'La lista está puesta una sola vez. Espera a que acabe de pasar: queda un hueco vacío y vuelve a empezar de golpe.',
      en: 'The list is there only once. Wait until it has gone past: it leaves an empty gap and then starts again with a jump.',
    },
  },
  tarjetaHolo: {
    que: {
      es: 'Una tarjeta que se inclina y brilla hacia donde la señalas.',
      en: 'A card that tilts and shines towards where you point.',
    },
    trampa: {
      es: 'El brillo no tapa nada: el botón de dentro se puede pulsar. En un móvil no hay ratón, así que quieta también tiene que quedar bien.',
      en: 'The shine covers nothing: the button inside can be clicked. A phone has no mouse, so it must look right standing still too.',
    },
    comprueba: [
      { es: 'Mírala en el móvil sin tocarla: se lee todo.', en: 'Look at it on your phone without touching it: all of it reads.' },
      { es: 'Pulsa el botón de dentro con el brillo encima: responde.', en: 'Press the button inside while the shine is on it: it responds.' },
    ],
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
    comprueba: [
      { es: 'Toca otra foto: se abre, y la de antes se cierra.', en: 'Tap another photo: it opens, and the one before closes.' },
      { es: 'Toca la que ya está abierta: sigue abierta.', en: 'Tap the one that is open: it stays open.' },
    ],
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
    comprueba: [
      { es: 'Pasa el dedo por encima: el texto se lee también donde cae el reflejo.', en: 'Move your finger over it: the text still reads where the light lands.' },
      { es: 'Mírala en el móvil: cabe entera y los datos son los tuyos.', en: 'Look at it on your phone: it fits and the details are yours.' },
    ],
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
    comprueba: [
      { es: 'En el móvil no sale: todo se usa igual sin ella.', en: 'On a phone it does not show: everything works the same without it.' },
      { solo: 'ordenador', es: 'Muévete por la página: el puntero normal se sigue viendo.', en: 'Move around the page: you can still see the normal pointer.' },
    ],
  },
  botonCristal: {
    que: {
      es: 'Un botón que parece de cristal y brilla por donde lo señalas.',
      en: 'A button that looks like glass and shines where you point.',
    },
    trampa: {
      es: 'La etiqueta se lee también donde cae la luz. Y es un botón de verdad, que responde a Intro y a la barra espaciadora.',
      en: 'The label can be read where the light falls too. And it is a real button that answers to Enter and the space bar.',
    },
    comprueba: [
      { es: 'Púlsalo: tiene que hacer lo que pone.', en: 'Press it: it has to do what it says.' },
      { solo: 'ordenador', es: 'Pon el ratón justo encima de la letra: se sigue leyendo.', en: 'Put the mouse right on top of the text: it still reads.' },
    ],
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
    comprueba: [
      { es: 'Baja el brillo del móvil: el texto de encima se sigue leyendo.', en: 'Turn down the brightness on your phone: the text on top still reads.' },
      { es: 'Activa «reducir movimiento» en los ajustes del móvil y recarga: el fondo se mueve mucho menos.', en: 'Turn on "reduce motion" in your phone settings and reload: the background moves much less.' },
    ],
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
    comprueba: [
      { es: 'Mírala en el móvil: la palabra se reconoce y cabe entera.', en: 'Look at it on your phone: you can make out the word and it fits.' },
      { es: 'Activa «reducir movimiento» en los ajustes del móvil y recarga: los puntos se mueven mucho menos.', en: 'Turn on "reduce motion" in your phone settings and reload: the dots move much less.' },
    ],
  },
  mallaElastica: {
    que: {
      es: 'Un texto que puedes agarrar y estirar como una goma.',
      en: 'A text you can grab and stretch like rubber.',
    },
    trampa: {
      es: 'El título es un dibujo que se puede estirar: ponlo también como texto. Y en un móvil, quien baja por la página con el dedo encima tiene que poder seguir bajando.',
      en: 'The title is a drawing you can stretch: add it as text too. And on a phone, anyone scrolling with a finger over it must be able to keep going.',
    },
    comprueba: [
      { es: 'Estira la palabra de lado con el dedo: se deforma y vuelve a su sitio.', en: 'Stretch the word sideways with your finger: it bends and goes back.' },
      { es: 'Baja por la página empezando con el dedo encima: la página baja.', en: 'Scroll the page starting with your finger on top of it: the page scrolls.' },
    ],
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
    comprueba: [
      { es: 'Baja el brillo del móvil: el texto de encima se sigue leyendo.', en: 'Turn down the brightness on your phone: the text on top still reads.' },
      { es: 'Activa «reducir movimiento» en los ajustes del móvil y recarga: las líneas se mueven mucho menos.', en: 'Turn on "reduce motion" in your phone settings and reload: the lines move much less.' },
    ],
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
    comprueba: [
      { es: 'Mira dónde acaba el rayo: en lo que quieres que se pulse.', en: 'Look at where the beam lands: on the thing you want people to press.' },
      { es: 'Baja el brillo del móvil: el texto que hay bajo la luz se sigue leyendo.', en: 'Turn down the brightness on your phone: the text under the light still reads.' },
    ],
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
    comprueba: [
      { es: 'Mírala en el móvil: es tu logo y se reconoce.', en: 'Look at it on your phone: it is your logo and you can tell.' },
      { es: 'Ponla al lado del logo normal: la forma es la misma.', en: 'Put it next to your normal logo: the shape is the same.' },
    ],
  },
}
