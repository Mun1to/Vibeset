// Lo que la ficha de un concepto añade a su petición: dónde falla y cómo se
// comprueba que ha salido bien. La clave es la dirección de la ficha
// (`slugConcepto` en lib/rutas.js).
//
// Las comprobaciones siguen tres reglas:
//   1. Cada una es algo que se HACE y se mira en la pantalla, nunca «revisa el
//      código» ni «debería funcionar».
//   2. Al menos una se puede hacer con el móvil en la mano.
//   3. La que necesita ratón, teclado o las herramientas del navegador lleva
//      `solo: 'ordenador'`, y la página lo dice al lado.
//
// `roto` lo llevan las fichas que se pueden estropear a propósito (el botón «Míralo
// roto»): dice qué se ha cambiado y qué hay que hacer para verlo fallar. El fallo de
// verdad está en su demo, en `components/conceptDemos/`.
//
// `sigue` es la ficha que se enseña al acabar y `cerca` las demás, para el pie.
// `piezas` son claves de componentes donde esa técnica se ve usada.

export const FICHAS_CONCEPTO = {
  'smooth-scroll': {
    falla: {
      es: 'Los enlaces que llevan a una parte de la misma página dejan de llegar, o se paran antes de tiempo. Y en un móvil modesto la inercia se nota como retraso.',
      en: 'Links that jump to a part of the same page stop getting there, or stop short. And on a modest phone the inertia feels like lag.',
    },
    como: {
      es: 'En cada fotograma la página recorre una parte de lo que le falta para llegar. Por eso arranca deprisa y frena sola. El navegador ya trae una versión sencilla, `scroll-behavior: smooth`, que solo suaviza los enlaces que llevan a otra parte de la página.',
      en: 'On every frame the page covers a share of the distance left. That is why it starts fast and slows down by itself. Browsers also ship a simple version, `scroll-behavior: smooth`, which only smooths links that jump within the page.',
    },
    comprueba: [
      { es: 'Pulsa un enlace del menú que baje a una sección: tiene que pararse justo en ella.', en: 'Press a menu link that goes down to a section: it has to stop right on it.' },
      { es: 'En el móvil, baja de golpe y frena con el dedo: la página se para donde tú la paras.', en: 'On your phone, flick down and stop it with your finger: the page stops where you stop it.' },
      { solo: 'ordenador', es: 'Baja con la barra espaciadora y con las flechas: también se mueve.', en: 'Scroll with the space bar and the arrow keys: it moves too.' },
    ],
    sigue: 'scroll-reveal',
    cerca: ['sticky-pin', 'parallax'],
    piezas: ['matrioska'],
  },
  parallax: {
    falla: {
      es: 'Se mueve demasiado: el fondo deja un hueco en blanco arriba o abajo, o el texto acaba encima de una zona donde no se lee.',
      en: 'It moves too far: the background leaves a blank gap at the top or bottom, or the text ends up over an area where you cannot read it.',
    },
    como: {
      es: 'Cada capa lee cuánto has bajado y se mueve solo una parte: la de delante, todo; la del fondo, un tercio. Se mueve con `transform` porque el navegador puede hacerlo sin volver a colocar el resto de la página.',
      en: 'Each layer reads how far you have scrolled and moves only a share of it: the front one all of it, the back one a third. It moves with `transform` because the browser can do that without laying out the rest of the page again.',
    },
    comprueba: [
      { es: 'Baja despacio hasta el final de la sección: no asoma ningún hueco sin fondo.', en: 'Scroll slowly to the end of the section: no gap without background shows up.' },
      { es: 'Para a mitad de camino: el texto se sigue leyendo sobre lo que haya detrás.', en: 'Stop halfway: the text is still readable over whatever is behind it.' },
      { es: 'Haz lo mismo en el móvil. Si va a tirones, pide que ahí se quede quieto.', en: 'Do the same on your phone. If it stutters, ask for it to stay still there.' },
    ],
    sigue: 'scroll-driven-animations',
    cerca: ['sticky-pin', 'smooth-scroll'],
    piezas: ['matrioska'],
  },
  'scroll-snap': {
    falla: {
      es: 'Con «mandatory», si una sección es más alta que la pantalla no hay forma de leer el final: la página te lleva a la siguiente.',
      en: 'With "mandatory", if a section is taller than the screen there is no way to read the end: the page pulls you to the next one.',
    },
    como: {
      es: 'Son dos líneas de CSS y nada de JavaScript. `scroll-snap-type` va en la caja que se desplaza y dice en qué dirección encaja. `scroll-snap-align` va en cada elemento y dice por dónde se agarra.',
      en: 'It takes two lines of CSS and no JavaScript. `scroll-snap-type` goes on the box that scrolls and says in which direction it snaps. `scroll-snap-align` goes on each item and says which edge it holds on to.',
    },
    comprueba: [
      { es: 'Gira el móvil: ¿puedes leer cada sección hasta el final?', en: 'Turn your phone sideways: can you read every section to the end?' },
      { es: 'Agranda la letra en los ajustes del móvil: nada se queda fuera sin poder bajar hasta ello.', en: 'Make the text bigger in your phone settings: nothing is left out of reach.' },
      { solo: 'ordenador', es: 'Pasa de una sección a otra con las flechas del teclado.', en: 'Move from one section to the next with the arrow keys.' },
    ],
    sigue: 'horizontal-scroll',
    cerca: ['sticky-pin', 'scrollytelling'],
    piezas: ['galeriaPaneles'],
  },
  'scroll-driven-animations': {
    falla: {
      es: 'En un navegador que no la tiene, el elemento puede quedarse invisible o a medias, porque su aspecto final solo llega con la animación.',
      en: 'In a browser that lacks it, the element can stay invisible or half way, because its final look only arrives with the animation.',
    },
    como: {
      es: 'Una animación normal avanza con el reloj. Con `animation-timeline` avanza con el scroll, y lo hace el navegador sin una línea de JavaScript. Algunos navegadores todavía no lo traen, así que la página tiene que verse bien sin ella.',
      en: 'A normal animation runs on the clock. With `animation-timeline` it runs on the scroll, and the browser does it without a line of JavaScript. Some browsers still lack it, so the page has to look right without it.',
    },
    comprueba: [
      { es: 'Abre la página en otro navegador: el contenido se ve aunque no se mueva.', en: 'Open the page in another browser: the content shows even if nothing moves.' },
      { es: 'Baja y sube varias veces: la animación va y vuelve contigo, sin saltos.', en: 'Scroll down and up a few times: the animation goes back and forth with you, with no jumps.' },
      { es: 'En el móvil, baja deprisa: nada aparece tarde ni parpadea.', en: 'On your phone, scroll fast: nothing shows up late or flickers.' },
    ],
    sigue: 'scroll-reveal',
    cerca: ['parallax', 'progressive-enhancement'],
    piezas: ['bend', 'laser'],
  },
  'scroll-reveal': {
    falla: {
      es: 'El texto empieza escondido y, si el JavaScript falla o tarda, no aparece nunca. Ni tú ni un buscador lo veis.',
      en: 'The text starts hidden and, if the JavaScript fails or is slow, it never shows up. Neither you nor a search engine can see it.',
    },
    roto: {
      es: 'Baja dentro del recuadro: los bloques están, pero no salen. El CSS los esconde y el script que los enseña no ha corrido.',
      en: 'Scroll inside the box: the blocks are there, but they never show. The CSS hides them and the script that reveals them did not run.',
    },
    como: {
      es: 'El navegador avisa cuando un bloque entra en la pantalla (se llama `IntersectionObserver`) y entonces se le quita la clase que lo escondía. Lo seguro es esconderlo desde JavaScript y no desde el CSS: así, si el script no llega, el texto se lee igual.',
      en: 'The browser tells you when a block enters the screen (it is called `IntersectionObserver`) and then the class that hid it comes off. The safe way is to hide it from JavaScript and not from the CSS: if the script never arrives, the text still reads.',
    },
    comprueba: [
      { es: 'Baja deprisa hasta el final: ningún bloque sigue en blanco.', en: 'Scroll fast to the bottom: no block is still blank.' },
      { es: 'En el móvil, baja y vuelve a subir: lo que ya salió no se esconde otra vez.', en: 'On your phone, scroll down and back up: what already appeared does not hide again.' },
      { solo: 'ordenador', es: 'Apaga el JavaScript en las herramientas del navegador y recarga: el texto está.', en: 'Turn JavaScript off in the browser tools and reload: the text is there.' },
    ],
    sigue: 'progressive-enhancement',
    cerca: ['scroll-driven-animations', 'kinetic-typography'],
    piezas: ['laser', 'particleScroll'],
  },
  'sticky-pin': {
    falla: {
      es: 'No se pega y no da ningún error: algún contenedor de fuera lleva `overflow: hidden` y lo anula.',
      en: 'It does not stick and gives no error: some outer container has `overflow: hidden` and cancels it.',
    },
    roto: {
      es: 'Baja dentro del recuadro: la cabecera se va con lo demás. Solo cambia un `overflow: hidden` en el contenedor de fuera.',
      en: 'Scroll inside the box: the header leaves with everything else. The only change is an `overflow: hidden` on the outer container.',
    },
    como: {
      es: '`position: sticky` se comporta como un elemento normal hasta que llega al borde que le digas con `top`, y ahí se pega. Se suelta cuando se acaba la caja que lo contiene.',
      en: '`position: sticky` behaves like a normal element until it reaches the edge you set with `top`, and there it sticks. It lets go when the box that contains it ends.',
    },
    comprueba: [
      { es: 'Baja por la página: se queda pegado y se suelta donde acaba su bloque.', en: 'Scroll down the page: it sticks, and lets go where its block ends.' },
      { es: 'En el móvil, mira cuánto tapa. Si pasa de un tercio de la pantalla, sobra.', en: 'On your phone, look at how much it covers. Over a third of the screen is too much.' },
      { es: 'Pulsa un enlace que baje a una sección: la cabecera no tapa el título.', en: 'Press a link that goes down to a section: the header does not cover the title.' },
    ],
    sigue: 'responsive-mobile-first',
    cerca: ['scrollytelling', 'horizontal-scroll'],
    piezas: ['headerPildora', 'matrioska'],
  },
  'horizontal-scroll': {
    falla: {
      es: 'Se queda con tu rueda: quieres seguir bajando y estás atrapado en la tira. En el móvil ni siquiera se entiende qué hay que hacer.',
      en: 'It takes over your wheel: you want to keep going down and you are stuck in the strip. On a phone it is not even clear what to do.',
    },
    como: {
      es: 'Una sección muy alta deja pegada a la pantalla una fila ancha. Según recorres ese alto, la fila se mueve hacia la izquierda la misma proporción. Cuando se acaba, la página sigue bajando.',
      en: 'A very tall section keeps a wide row stuck to the screen. As you travel that height, the row moves left in the same proportion. When it runs out, the page keeps scrolling down.',
    },
    comprueba: [
      { es: 'Baja sin pararte: cuando la tira se acaba, la página sigue bajando.', en: 'Scroll without stopping: when the strip ends, the page keeps going down.' },
      { es: 'En el móvil, arrastra hacia un lado: se mueve, y se nota que hay más.', en: 'On your phone, swipe sideways: it moves, and you can tell there is more.' },
      { solo: 'ordenador', es: 'Llega a la última tarjeta solo con el tabulador.', en: 'Reach the last card using only the Tab key.' },
    ],
    sigue: 'scroll-snap',
    cerca: ['sticky-pin', 'marquee'],
    piezas: ['galeriaPaneles'],
  },
  marquee: {
    falla: {
      es: 'Se nota el corte cada vez que la cinta vuelve a empezar, o queda un hueco en una pantalla ancha porque faltan copias.',
      en: 'You can see the cut every time the ribbon starts over, or a gap opens on a wide screen because there are not enough copies.',
    },
    como: {
      es: 'El contenido está dos veces seguidas. La tira se mueve justo la mitad de su ancho y vuelve a empezar: como la segunda mitad es igual que la primera, el salto no se ve.',
      en: 'The content is there twice in a row. The strip moves exactly half its width and starts again: since the second half matches the first, you never see the jump.',
    },
    comprueba: [
      { es: 'Mira una vuelta entera: no se nota dónde empieza.', en: 'Watch one full loop: you cannot tell where it starts.' },
      { es: 'Tócala en el móvil, o pon el ratón encima: se para y se puede leer.', en: 'Tap it on your phone, or hover over it: it stops and you can read it.' },
      { solo: 'ordenador', es: 'Ensancha la ventana al máximo: no queda ningún hueco.', en: 'Stretch the window as wide as it goes: there is no gap.' },
    ],
    sigue: 'prefers-reduced-motion',
    cerca: ['horizontal-scroll', 'animate-transform-opacity'],
    piezas: ['cintaLogos', 'textoOrbita'],
  },
  scrollytelling: {
    falla: {
      es: 'Los pasos solo se entienden con el dibujo delante, y en el móvil el dibujo tapa el texto o se queda fuera.',
      en: 'The steps only make sense with the picture in view, and on a phone the picture covers the text or falls off the screen.',
    },
    como: {
      es: 'El dibujo se queda pegado y el texto va pasando por delante. Cada párrafo, al llegar al centro de la pantalla, dice en qué paso está la historia, y el dibujo se pone en ese paso.',
      en: 'The picture stays pinned while the text passes by. When a paragraph reaches the middle of the screen it says which step the story is on, and the picture moves to that step.',
    },
    comprueba: [
      { es: 'En el móvil, baja paso a paso: cada texto y su dibujo se ven a la vez.', en: 'On your phone, go step by step: each text and its picture show at the same time.' },
      { es: 'Lee solo los textos, sin mirar el dibujo: la historia se entiende.', en: 'Read only the texts, without looking at the picture: the story makes sense.' },
      { es: 'Vuelve a subir: el dibujo va hacia atrás contigo.', en: 'Scroll back up: the picture goes back with you.' },
    ],
    sigue: 'sticky-pin',
    cerca: ['scroll-driven-animations', 'horizontal-scroll'],
    piezas: ['matrioska', 'bend'],
  },
  'page-transitions': {
    falla: {
      es: 'Si la página siguiente tarda, la transición se queda congelada, y el botón de atrás puede enseñar la pantalla que no es.',
      en: 'If the next page is slow the transition freezes, and the back button can show the wrong screen.',
    },
    como: {
      es: 'El navegador hace una foto de la página vieja y otra de la nueva, y mezcla las dos. Se activa con una línea de CSS, `@view-transition`, y el navegador que no la conoce cambia de página como siempre.',
      en: 'The browser takes a picture of the old page and one of the new page and blends them. One line of CSS, `@view-transition`, turns it on, and a browser that does not know it changes page as usual.',
    },
    comprueba: [
      { es: 'Cambia de página tres veces seguidas y deprisa: acabas en la última que pulsaste.', en: 'Change page three times in a row, fast: you end up on the last one you pressed.' },
      { es: 'Usa el botón de atrás: vuelves a la página y a la altura donde estabas.', en: 'Use the back button: you return to the page and the spot you were at.' },
      { es: 'En el móvil, prueba con mala cobertura: la página cambia aunque no haya animación.', en: 'On your phone, try it with bad signal: the page still changes, animation or not.' },
    ],
    sigue: 'view-transitions',
    cerca: ['progressive-enhancement', 'preloader'],
    piezas: ['peel'],
  },
  'tilt-3d': {
    falla: {
      es: 'Con demasiado giro el texto se deforma y marea. Y en un móvil no hay ratón: ese código se carga para nada.',
      en: 'Too much tilt bends the text and makes people dizzy. And a phone has no mouse: that code loads for nothing.',
    },
    como: {
      es: 'Se mira en qué punto de la tarjeta está el ratón y se gira unos grados en cada eje con `rotateX` y `rotateY`. La profundidad la pone `perspective`, que va en la caja de fuera.',
      en: 'It checks where on the card the mouse is and turns it a few degrees on each axis with `rotateX` and `rotateY`. The depth comes from `perspective`, which goes on the outer box.',
    },
    comprueba: [
      { es: 'En el móvil, toca la tarjeta: se ve recta y el enlace funciona a la primera.', en: 'On your phone, tap the card: it stays flat and the link works on the first try.' },
      { solo: 'ordenador', es: 'Pasa el ratón por las cuatro esquinas: el texto se lee siempre.', en: 'Move the mouse over all four corners: the text is always readable.' },
      { solo: 'ordenador', es: 'Saca el ratón de golpe: vuelve a su sitio sin dar un tirón.', en: 'Pull the mouse away quickly: it returns to its place without a jerk.' },
    ],
    sigue: 'spotlight-glow',
    cerca: ['magnetic-hover', 'animate-transform-opacity'],
    piezas: ['tarjetaHolo', 'cartaMetal'],
  },
  'magnetic-hover': {
    falla: {
      es: 'El botón se escapa justo cuando vas a pulsarlo, porque se mueve la zona que se pulsa y no solo el dibujo.',
      en: 'The button slips away just as you go to press it, because the clickable area moves along with the drawing.',
    },
    como: {
      es: 'Se mide la distancia entre el ratón y el centro del botón, y el botón se desplaza una parte de ella. Al alejarte vuelve a su sitio con una transición.',
      en: 'It measures the distance between the mouse and the center of the button, and the button moves a share of it. When you leave, a transition brings it back.',
    },
    comprueba: [
      { es: 'En el móvil, tócalo: está quieto y funciona a la primera.', en: 'On your phone, tap it: it stays put and works on the first try.' },
      { solo: 'ordenador', es: 'Pulsa cerca del borde del botón: responde igual que en el centro.', en: 'Click near the edge of the button: it responds just like the center.' },
      { solo: 'ordenador', es: 'Llega con el tabulador y pulsa Intro: se ve que está elegido y funciona.', en: 'Reach it with Tab and press Enter: you can see it is selected, and it works.' },
    ],
    sigue: 'micro-interactions',
    cerca: ['tilt-3d', 'custom-cursor-lerp'],
    piezas: ['botonCristal', 'selectorGoma'],
  },
  'custom-cursor-lerp': {
    falla: {
      es: 'Esconde el cursor del sistema y, si el código falla, la persona se queda sin cursor.',
      en: 'It hides the system cursor and, if the code fails, the person is left with no cursor at all.',
    },
    como: {
      es: 'En cada fotograma el círculo recorre un trozo de lo que le falta para alcanzar al ratón. A esa cuenta se le llama «lerp», de interpolación lineal, y es la misma que usa el scroll con inercia.',
      en: 'On every frame the circle covers a share of the distance left to the mouse. That sum is called a lerp, short for linear interpolation, and it is the same one smooth scrolling uses.',
    },
    comprueba: [
      { es: 'Ábrela en el móvil: no aparece ningún punto suelto.', en: 'Open it on your phone: there is no stray dot.' },
      { solo: 'ordenador', es: 'Mueve el ratón deprisa: el punto llega enseguida, sin arrastrarse detrás.', en: 'Move the mouse fast: the dot arrives right away, without trailing behind.' },
      { solo: 'ordenador', es: 'Pasa por encima de un campo de texto: se nota que ahí se escribe.', en: 'Move over a text field: you can tell that is where you type.' },
    ],
    sigue: 'cursor-blend',
    cerca: ['magnetic-hover', 'requestanimationframe'],
    piezas: ['miraCursor', 'bubble'],
  },
  'micro-interactions': {
    falla: {
      es: 'Solo cambia al pasar el ratón: con el teclado no sabes dónde estás y en el móvil no notas que has pulsado.',
      en: 'It only changes on hover: with a keyboard you do not know where you are, and on a phone you cannot tell you pressed.',
    },
    roto: {
      es: 'Púlsalo dos veces seguidas. Tarda más de un segundo sin decir nada, así que la segunda vez deshace la primera.',
      en: 'Press it twice in a row. It takes over a second and says nothing, so the second press undoes the first.',
    },
    como: {
      es: 'El CSS ya sabe en qué estado está un botón: con el ratón encima (`:hover`), elegido con el teclado (`:focus-visible`) o pulsado (`:active`). Se escribe cómo se ve en cada uno y una transición corta entre ellos.',
      en: 'CSS already knows what state a button is in: under the mouse (`:hover`), picked with the keyboard (`:focus-visible`) or pressed (`:active`). You write how it looks in each one and a short transition between them.',
    },
    comprueba: [
      { es: 'En el móvil, toca cada botón: algo cambia en el momento de tocarlo.', en: 'On your phone, tap every button: something changes the moment you touch it.' },
      { es: 'Pulsa dos veces seguidas el botón de enviar: no se envía dos veces.', en: 'Press the send button twice in a row: it does not send twice.' },
      { solo: 'ordenador', es: 'Recorre la página con el tabulador: siempre se ve cuál está elegido.', en: 'Go through the page with Tab: you can always see which one is selected.' },
    ],
    sigue: 'skeleton-loaders',
    cerca: ['magnetic-hover', 'has'],
    piezas: ['marcaEstado', 'corazonLatido', 'botonMantener'],
  },
  'cursor-blend': {
    falla: {
      es: 'Un `filter` en un contenedor de fuera anula la mezcla, y sobre un gris medio el texto desaparece debajo del cursor.',
      en: 'A `filter` on an outer container cancels the blend, and over a mid gray the text vanishes under the cursor.',
    },
    como: {
      es: 'El círculo es blanco y lleva `mix-blend-mode: difference`, que resta su color al de abajo. Blanco menos negro da blanco, y blanco menos blanco da negro.',
      en: 'The circle is white and carries `mix-blend-mode: difference`, which subtracts its color from the one below. White minus black gives white, and white minus white gives black.',
    },
    comprueba: [
      { es: 'Ábrela en el móvil: no queda ningún círculo flotando.', en: 'Open it on your phone: no circle is left floating.' },
      { solo: 'ordenador', es: 'Pasa el cursor por un texto, una foto y un botón: se lee lo que hay debajo.', en: 'Move the cursor over a text, a photo and a button: you can read what is underneath.' },
      { solo: 'ordenador', es: 'Pon el sistema en tema oscuro y repite.', en: 'Switch the system to dark theme and repeat.' },
    ],
    sigue: 'spotlight-glow',
    cerca: ['custom-cursor-lerp', 'glassmorphism'],
    piezas: ['asciify', 'miraCursor'],
  },
  'spotlight-glow': {
    falla: {
      es: 'El brillo va por delante del contenido: tapa el texto o se queda con los clics.',
      en: 'The glow sits in front of the content: it covers the text or swallows the clicks.',
    },
    como: {
      es: 'JavaScript solo apunta dónde está el ratón en dos variables de CSS. El resto lo hace un degradado redondo que se pinta justo en ese punto.',
      en: 'JavaScript only writes where the mouse is into two CSS variables. The rest is a round gradient painted at that point.',
    },
    comprueba: [
      { es: 'Pulsa un enlace de dentro de la tarjeta: funciona.', en: 'Press a link inside the card: it works.' },
      { es: 'En el móvil, la tarjeta se ve bien sin el brillo.', en: 'On your phone, the card looks right without the glow.' },
      { solo: 'ordenador', es: 'Pasa el ratón por encima del texto: se lee igual con brillo y sin él.', en: 'Move the mouse over the text: it reads the same with the glow and without it.' },
    ],
    sigue: 'tilt-3d',
    cerca: ['cursor-blend', 'color-mix'],
    piezas: ['botonCristal', 'tarjetaHolo'],
  },
  glassmorphism: {
    falla: {
      es: 'El texto no se lee cuando por detrás pasa algo claro, y en un móvil modesto el desenfoque va a tirones.',
      en: 'The text is unreadable when something light passes behind it, and on a modest phone the blur stutters.',
    },
    como: {
      es: '`backdrop-filter: blur()` desenfoca solo lo que queda detrás del panel. Encima va un color casi transparente, y de él depende que el texto se lea.',
      en: '`backdrop-filter: blur()` blurs only what sits behind the panel. On top goes a nearly transparent color, and whether the text can be read depends on it.',
    },
    comprueba: [
      { es: 'Baja hasta que pase una foto por detrás: el texto se sigue leyendo.', en: 'Scroll until a photo passes behind it: the text is still readable.' },
      { es: 'En el móvil, baja y sube seguido: no va a tirones.', en: 'On your phone, scroll up and down without stopping: it does not stutter.' },
      { es: 'Abre un menú o un aviso que salga de dentro del panel: se ve entero.', en: 'Open a menu or a dialog that comes from inside the panel: you see all of it.' },
    ],
    sigue: 'noise-grain',
    cerca: ['aurora-mesh-gradient', 'neumorphism'],
    piezas: ['botonCristal', 'bubble'],
  },
  neumorphism: {
    falla: {
      es: 'Todo tiene el mismo color, así que un botón y un adorno se parecen demasiado. Con el sol en la pantalla no se ve nada.',
      en: 'Everything is the same color, so a button and a decoration look too much alike. With sun on the screen you see nothing.',
    },
    como: {
      es: 'El botón tiene el mismo color que el fondo y dos sombras: una oscura abajo a la derecha y otra clara arriba a la izquierda. Al pulsarlo pasan adentro con `inset` y parece que se hunde.',
      en: 'The button is the same color as the background and has two shadows: a dark one at the bottom right and a light one at the top left. When pressed, `inset` moves them inside and it seems to sink.',
    },
    comprueba: [
      { es: 'Baja el brillo del móvil a la mitad: sigues viendo qué se puede pulsar.', en: 'Lower your phone brightness by half: you can still see what can be pressed.' },
      { es: 'Enséñaselo a alguien y pídele que pulse el botón: lo encuentra sin ayuda.', en: 'Show it to someone and ask them to press the button: they find it without help.' },
      { solo: 'ordenador', es: 'Recorre los controles con el tabulador: se ve cuál está elegido.', en: 'Go through the controls with Tab: you can see which one is selected.' },
    ],
    sigue: 'color-mix',
    cerca: ['glassmorphism', 'micro-interactions'],
    piezas: ['colorDepth', 'emboss'],
  },
  'aurora-mesh-gradient': {
    falla: {
      es: 'Se mueve demasiado, le quita la atención al texto y calienta el móvil, porque repinta la pantalla entera.',
      en: 'It moves too much, takes attention away from the text and heats up the phone, because it repaints the whole screen.',
    },
    como: {
      es: 'Son tres o cuatro degradados redondos, grandes y desenfocados, puestos unos sobre otros. Se mueven con `transform`, cada uno a su ritmo, para que el dibujo nunca se repita.',
      en: 'Three or four large, blurred round gradients stacked on each other. They move with `transform`, each at its own pace, so the picture never repeats.',
    },
    comprueba: [
      { es: 'Lee el titular mientras el fondo se mueve: se lee bien en todo el recorrido.', en: 'Read the headline while the background moves: it is readable the whole way.' },
      { es: 'Déjala abierta un minuto en el móvil: ni se calienta ni va lenta.', en: 'Leave it open for a minute on your phone: it does not heat up or slow down.' },
      { es: 'Mira los bordes de la pantalla: no se ve ningún corte de color.', en: 'Look at the edges of the screen: there is no visible cut in the color.' },
    ],
    sigue: 'noise-grain',
    cerca: ['animate-transform-opacity', 'glassmorphism'],
    piezas: ['resplandorAscii', 'hazLaser'],
  },
  'clip-path-and-masks': {
    falla: {
      es: 'La forma corta algo que hacía falta: la última letra de un título, o el borde que enseña qué botón está elegido.',
      en: 'The shape cuts off something you needed: the last letter of a title, or the outline that shows which button is selected.',
    },
    como: {
      es: '`clip-path` dibuja una forma con puntos y esconde todo lo que queda fuera. Si las dos formas tienen los mismos puntos, el navegador sabe pasar de una a otra. `mask` hace lo mismo con una imagen y admite bordes suaves.',
      en: '`clip-path` draws a shape with points and hides everything outside it. If two shapes have the same number of points, the browser can move from one to the other. `mask` does it with an image and allows soft edges.',
    },
    comprueba: [
      { es: 'Gira el móvil: el recorte se adapta y no deja huecos.', en: 'Turn your phone: the cut adapts and leaves no gaps.' },
      { solo: 'ordenador', es: 'Estrecha la ventana poco a poco: la forma no corta ninguna palabra.', en: 'Narrow the window little by little: the shape never cuts a word.' },
      { solo: 'ordenador', es: 'Recorre los botones con el tabulador: el borde del elegido se ve entero.', en: 'Go through the buttons with Tab: the outline of the selected one shows in full.' },
    ],
    sigue: 'kinetic-typography',
    cerca: ['scroll-reveal', 'noise-grain'],
    piezas: ['laser', 'peel'],
  },
  'view-transitions': {
    falla: {
      es: 'Dos elementos con el mismo nombre a la vez cancelan la transición entera, sin avisar.',
      en: 'Two elements sharing a name at the same time cancel the whole transition, with no warning.',
    },
    como: {
      es: 'Le dices al navegador «voy a cambiar esto» con `document.startViewTransition()`. Él hace una foto de antes y otra de después, y anima el paso entre las dos. Las piezas que comparten `view-transition-name` viajan de un sitio al otro.',
      en: 'You tell the browser "I am about to change this" with `document.startViewTransition()`. It takes a picture before and one after, and animates between them. Pieces that share a `view-transition-name` travel from one place to the other.',
    },
    comprueba: [
      { es: 'Cambia de un estado a otro varias veces seguidas: no se queda a medias.', en: 'Switch between the two states several times in a row: it never gets stuck half way.' },
      { es: 'Ábrela en otro navegador: aunque no haya animación, el cambio se hace.', en: 'Open it in another browser: even with no animation, the change happens.' },
      { es: 'En el móvil, haz el cambio y toca algo enseguida: responde.', en: 'On your phone, trigger the change and tap something right after: it responds.' },
    ],
    sigue: 'page-transitions',
    cerca: ['progressive-enhancement', 'micro-interactions'],
    piezas: ['selectorGoma'],
  },
  'skeleton-loaders': {
    falla: {
      es: 'El esqueleto no mide lo mismo que lo que llega, y al cargar todo pega un salto. O se queda para siempre cuando la carga falla.',
      en: 'The skeleton is not the same size as what arrives, so everything jumps when it loads. Or it stays forever when loading fails.',
    },
    roto: {
      es: 'El esqueleto es una raya y lo que llega es una ficha: fíjate en el salto al cargar.',
      en: 'The skeleton is a thin bar and what arrives is a whole card: watch the jump when it loads.',
    },
    como: {
      es: 'Se pinta la misma caja, con el mismo tamaño, y dentro barras grises donde irá el texto. Cuando llegan los datos se cambia una por otra. Como miden igual, nada se mueve.',
      en: 'You paint the same box at the same size, with gray bars where the text will go. When the data arrives, one replaces the other. Since they measure the same, nothing moves.',
    },
    comprueba: [
      { es: 'Pon el móvil en modo avión y vuelve a cargar los datos: sale un aviso, y no un esqueleto eterno.', en: 'Put your phone in airplane mode and reload the data: you get a message, and not an endless skeleton.' },
      { es: 'Mira la forma: se parece a lo que aparece después.', en: 'Look at the shape: it resembles what shows up afterwards.' },
      { solo: 'ordenador', es: 'Recarga con la red en «3G lenta»: cuando llega el contenido, nada cambia de sitio.', en: 'Reload with the network set to "Slow 3G": when the content arrives, nothing moves.' },
    ],
    sigue: 'lazy-loading',
    cerca: ['preloader', 'core-web-vitals'],
    piezas: ['lineaPensando', 'marcaEstado'],
  },
  'kinetic-typography': {
    falla: {
      es: 'Un lector de pantalla lo lee letra a letra, y en una pantalla estrecha las palabras se parten por donde no toca.',
      en: 'A screen reader spells it letter by letter, and on a narrow screen words break in the wrong place.',
    },
    como: {
      es: 'El texto se parte en letras y cada una lleva la misma animación con un poco más de retraso que la anterior. Para quien usa un lector de pantalla, la frase entera va aparte en `aria-label`.',
      en: 'The text is split into letters, and each one runs the same animation slightly later than the one before. For people using a screen reader, the whole sentence goes in an `aria-label`.',
    },
    comprueba: [
      { es: 'En el móvil, mira el titular ya quieto: ninguna palabra está partida en dos.', en: 'On your phone, look at the headline once it is still: no word is split in two.' },
      { es: 'Recarga y cuenta: en un segundo ya se puede leer entero.', en: 'Reload and count: within a second you can read all of it.' },
      { solo: 'ordenador', es: 'Selecciona el titular y cópialo: sale la frase entera.', en: 'Select the headline and copy it: you get the whole sentence.' },
    ],
    sigue: 'fluid-typography',
    cerca: ['scroll-reveal', 'marquee'],
    piezas: ['focoPalabras', 'panelFichas', 'textoCae'],
  },
  'noise-grain': {
    falla: {
      es: 'Se pone por encima del contenido: el texto pierde nitidez y a veces los botones dejan de responder.',
      en: 'It sits on top of the content: the text loses sharpness and sometimes the buttons stop responding.',
    },
    como: {
      es: 'Un filtro del propio navegador, `feTurbulence`, dibuja el grano sin descargar ninguna imagen. Se pone encima de todo, casi transparente y sin que moleste al pulsar.',
      en: 'A filter built into the browser, `feTurbulence`, draws the grain without downloading any image. It sits on top of everything, almost transparent, and lets clicks through.',
    },
    comprueba: [
      { es: 'Acércate a un texto pequeño: las letras siguen limpias.', en: 'Get close to some small text: the letters are still clean.' },
      { es: 'Pulsa los botones que quedan debajo del grano: funcionan.', en: 'Press the buttons under the grain: they work.' },
      { es: 'En el móvil, baja y sube seguido: va igual de suave que sin el grano.', en: 'On your phone, scroll up and down: it is as smooth as without the grain.' },
    ],
    sigue: 'aurora-mesh-gradient',
    cerca: ['glassmorphism', 'clip-path-and-masks'],
    piezas: ['dithered', 'cartaMetal'],
  },
  preloader: {
    falla: {
      es: 'Si falla una sola imagen, la pantalla de carga no se quita nunca y nadie llega a ver tu web.',
      en: 'If a single image fails, the loading screen never goes away and nobody gets to see your site.',
    },
    como: {
      es: 'Una capa tapa la página hasta que el navegador avisa de que ha terminado de cargar. Lleva siempre un límite de tiempo: si algo no llega, se quita igual.',
      en: 'A layer covers the page until the browser says it has finished loading. It always carries a time limit: if something never arrives, it goes away anyway.',
    },
    comprueba: [
      { es: 'En el móvil con datos, cuenta hasta que puedas leer algo: si pasas de tres, sobra.', en: 'On your phone with mobile data, count until you can read something: past three, drop it.' },
      { es: 'Entra por segunda vez: no vuelve a hacerte esperar.', en: 'Visit a second time: it does not make you wait again.' },
      { solo: 'ordenador', es: 'Recarga con la red en «3G lenta»: la pantalla se va en dos o tres segundos como mucho.', en: 'Reload with the network set to "Slow 3G": the screen is gone within two or three seconds.' },
    ],
    sigue: 'skeleton-loaders',
    cerca: ['core-web-vitals', 'progressive-enhancement'],
    piezas: ['lineaPensando'],
  },
  'animate-transform-opacity': {
    falla: {
      es: 'En tu ordenador va perfecto y en un móvil va a tirones, porque cada paso obliga a recolocar la página entera.',
      en: 'It is perfect on your computer and stutters on a phone, because every step forces the whole page to be laid out again.',
    },
    como: {
      es: 'Si cambias `left`, `width` o `margin`, el navegador tiene que volver a colocar toda la página en cada fotograma. Con `transform` y `opacity` mueve una imagen ya pintada, y de eso se encarga la tarjeta gráfica.',
      en: 'If you change `left`, `width` or `margin`, the browser has to lay out the whole page again on every frame. With `transform` and `opacity` it moves a picture that is already painted, and the graphics card takes care of it.',
    },
    comprueba: [
      { es: 'Ábrela en el móvil más viejo que tengas a mano: el movimiento va suave.', en: 'Open it on the oldest phone you can find: the movement is smooth.' },
      { es: 'Mientras algo se mueve, mira lo de alrededor: nada cambia de sitio.', en: 'While something moves, look around it: nothing else shifts.' },
      { es: 'Pide al agente la lista de propiedades que anima: solo salen transform y opacity.', en: 'Ask the agent for the list of properties it animates: only transform and opacity come back.' },
    ],
    sigue: 'will-change',
    cerca: ['requestanimationframe', 'core-web-vitals'],
    piezas: ['cintaLogos', 'contadorSube'],
  },
  'will-change': {
    falla: {
      es: 'El agente lo pone en todo «por si acaso», y el móvil se queda sin memoria gráfica y va peor que antes.',
      en: 'The agent puts it on everything "just in case", and the phone runs out of graphics memory and does worse than before.',
    },
    como: {
      es: '`will-change: transform` hace que el navegador guarde ese elemento en una capa aparte. Se pone justo antes de animar y se quita al acabar.',
      en: '`will-change: transform` makes the browser keep that element in a layer of its own. You add it right before the animation and remove it when it ends.',
    },
    comprueba: [
      { es: 'Ábrela en el móvil antes y después del cambio: si no notas mejora, quítalo.', en: 'Open it on your phone before and after the change: if you notice no improvement, remove it.' },
      { es: 'Busca `will-change` en tu código: sale en uno o dos sitios, nunca en veinte.', en: 'Search your code for `will-change`: it shows up in one or two places, never in twenty.' },
      { solo: 'ordenador', es: 'Cuando la animación acaba, mira el elemento en el inspector: la propiedad ya no está.', en: 'When the animation ends, look at the element in the inspector: the property is gone.' },
    ],
    sigue: 'animate-transform-opacity',
    cerca: ['core-web-vitals', 'parallax'],
    piezas: ['cloth'],
  },
  'core-web-vitals': {
    falla: {
      es: 'El agente dice «optimizado» sin haber medido nada. O mide en tu ordenador, que es mucho más rápido que el móvil de quien te visita.',
      en: 'The agent says "optimized" without measuring anything. Or it measures on your computer, which is far faster than your visitor\'s phone.',
    },
    como: {
      es: 'LCP es cuánto tarda en salir lo más grande de la pantalla, y lo bueno es menos de 2,5 segundos. INP, cuánto tarda en responder cuando tocas algo: menos de 200 milisegundos. CLS, cuánto se mueve la página mientras carga: menos de 0,1.',
      en: 'LCP is how long the biggest thing on the screen takes to appear, and good is under 2.5 seconds. INP is how long it takes to answer when you touch something: under 200 milliseconds. CLS is how much the page moves while it loads: under 0.1.',
    },
    comprueba: [
      { es: 'Pasa tu dirección por PageSpeed Insights y mira la pestaña de móvil.', en: 'Run your address through PageSpeed Insights and look at the mobile tab.' },
      { es: 'En el móvil, entra con datos: mientras carga, nada se mueve bajo tu dedo.', en: 'On your phone, visit it on mobile data: nothing moves under your finger while it loads.' },
      { es: 'Guarda la cifra de antes y la de después. Sin las dos no sabes si ha mejorado.', en: 'Keep the number from before and the one from after. Without both you do not know if it got better.' },
    ],
    sigue: 'lazy-loading',
    cerca: ['animate-transform-opacity', 'skeleton-loaders'],
    piezas: ['cintaLogos'],
  },
  'prefers-reduced-motion': {
    falla: {
      es: 'El agente apaga todas las animaciones y la web se queda muerta, o solo las de CSS y deja las de JavaScript en marcha.',
      en: 'The agent turns every animation off and the site goes dead, or only the CSS ones and leaves the JavaScript ones running.',
    },
    como: {
      es: 'Es un ajuste del sistema que el navegador le cuenta al CSS. Con `@media (prefers-reduced-motion: reduce)` escribes qué cambia para esas personas: menos recorrido, o un simple fundido.',
      en: 'It is a system setting that the browser passes on to the CSS. With `@media (prefers-reduced-motion: reduce)` you write what changes for them: less travel, or a plain fade.',
    },
    comprueba: [
      { es: 'Activa «reducir movimiento» en los ajustes del móvil y recarga: se van los desplazamientos grandes.', en: 'Turn on "reduce motion" in your phone settings and reload: the big movements are gone.' },
      { es: 'Con esa opción puesta, pulsa botones y abre menús: todo sigue respondiendo.', en: 'With that option on, press buttons and open menus: everything still responds.' },
      { es: 'Quita la opción y recarga: las animaciones vuelven.', en: 'Turn the option off and reload: the animations are back.' },
    ],
    sigue: 'animate-transform-opacity',
    cerca: ['marquee', 'parallax'],
    piezas: ['textoOrbita', 'contadorSube'],
  },
  'progressive-enhancement': {
    falla: {
      es: 'Todo se pinta con JavaScript: si un archivo no llega, quien entra ve una página en blanco.',
      en: 'Everything is drawn with JavaScript: if one file does not arrive, visitors see a blank page.',
    },
    como: {
      es: 'La página se escribe con HTML que ya funciona: enlaces y formularios de verdad. Luego el CSS y el JavaScript la mejoran, y cada mejora pregunta antes si el navegador la tiene, con `@supports`.',
      en: 'The page is written in HTML that already works: real links and real forms. Then CSS and JavaScript improve it, and each improvement asks first whether the browser has it, with `@supports`.',
    },
    comprueba: [
      { es: 'En el móvil, entra con mala cobertura: el texto sale antes que los adornos.', en: 'On your phone, visit it with bad signal: the text shows up before the decorations.' },
      { es: 'Abre un enlace del menú en otra pestaña: sale su página, y no una vacía.', en: 'Open a menu link in a new tab: you get its page, and not an empty one.' },
      { solo: 'ordenador', es: 'Apaga el JavaScript y recarga: se lee el texto y el menú lleva a sitios.', en: 'Turn JavaScript off and reload: you can read the text and the menu goes places.' },
    ],
    sigue: 'scroll-reveal',
    cerca: ['view-transitions', 'core-web-vitals'],
    piezas: ['acordeonFaq'],
  },
  'responsive-mobile-first': {
    falla: {
      es: 'Queda bien en el ancho que probó el agente y en los demás se sale por la derecha. Casi siempre es una tabla, una imagen o un ancho fijo.',
      en: 'It looks right at the width the agent tried and spills off the right side at the others. It is almost always a table, an image or a fixed width.',
    },
    roto: {
      es: 'Tres columnas de ancho fijo. En «escritorio» se ve perfecto y en «móvil» se quedan fuera dos de los tres apartados.',
      en: 'Three fixed-width columns. On "desktop" it looks perfect, and on "phone" two of the three sections are cut off.',
    },
    como: {
      es: 'Primero se escribe la versión estrecha, de una columna. Después, con `@media (min-width: 700px)`, se añade lo que cambia cuando hay sitio. Así el móvil recibe lo sencillo y la pantalla grande, lo de más.',
      en: 'You write the narrow version first, in one column. Then, with `@media (min-width: 700px)`, you add what changes when there is room. The phone gets the simple version and the large screen gets the extras.',
    },
    comprueba: [
      { es: 'En el móvil, intenta mover la página hacia los lados: no se mueve.', en: 'On your phone, try to drag the page sideways: it does not move.' },
      { es: 'Gira el móvil: ¿se sale algo?', en: 'Turn your phone: does anything spill out?' },
      { es: 'Toca todos los botones con el pulgar: ninguno queda pegado a otro.', en: 'Tap every button with your thumb: none of them is stuck to another.' },
    ],
    sigue: 'fluid-typography',
    cerca: ['container-queries', 'sticky-pin'],
    piezas: ['headerPildora'],
  },
  'lazy-loading': {
    falla: {
      es: 'También retrasa la primera imagen, la que todo el mundo ve al entrar, y la página parece más lenta que antes.',
      en: 'It delays the first image too, the one everybody sees on arrival, and the page feels slower than before.',
    },
    roto: {
      es: 'Las fotos no dicen cuánto miden: se piden las cuatro a la vez y cada una empuja lo que estabas leyendo.',
      en: 'The photos do not say how big they are: all four are requested at once, and each one pushes what you were reading.',
    },
    como: {
      es: 'Basta con `loading="lazy"` en la etiqueta de la imagen. Hay que escribir también su ancho y su alto: con eso el navegador le guarda el hueco y el texto no salta cuando llega.',
      en: '`loading="lazy"` on the image tag is enough. You also have to write its width and height: with them the browser keeps the space and the text does not jump when it arrives.',
    },
    comprueba: [
      { es: 'Recarga y mira arriba: la imagen principal sale enseguida.', en: 'Reload and look at the top: the main image shows up right away.' },
      { es: 'En el móvil, baja deprisa: las fotos llegan y el texto no salta.', en: 'On your phone, scroll fast: the photos arrive and the text does not jump.' },
      { solo: 'ordenador', es: 'Abre la pestaña Red y recarga: las fotos del final no se descargan hasta que bajas.', en: 'Open the Network tab and reload: the photos at the bottom do not download until you scroll.' },
    ],
    sigue: 'core-web-vitals',
    cerca: ['skeleton-loaders', 'responsive-mobile-first'],
    piezas: ['galeriaPaneles'],
  },
  'debounce-and-throttle': {
    falla: {
      es: 'El agente elige el que no toca: con debounce al bajar la página todo reacciona tarde, y con throttle en un buscador sigues mandando peticiones de más.',
      en: 'The agent picks the wrong one: with debounce on scroll everything reacts late, and with throttle in a search box you keep sending extra requests.',
    },
    como: {
      es: '«Debounce» espera a que pares y entonces actúa una vez. «Throttle» deja pasar una vez cada cierto tiempo y descarta el resto. El primero va bien para escribir y el segundo, para el scroll.',
      en: 'Debounce waits until you stop and then acts once. Throttle lets one through every so often and drops the rest. The first suits typing and the second suits scrolling.',
    },
    comprueba: [
      { es: 'En el móvil, escribe y para: el resultado llega en menos de medio segundo.', en: 'On your phone, type and stop: the result arrives in under half a second.' },
      { es: 'Escribe, borra y escribe otra cosa: el resultado es el de lo último.', en: 'Type, delete and type something else: the result matches the last thing you typed.' },
      { solo: 'ordenador', es: 'Escribe rápido con la pestaña Red abierta: sale una petición, y no una por letra.', en: 'Type fast with the Network tab open: one request goes out, and not one per letter.' },
    ],
    sigue: 'requestanimationframe',
    cerca: ['core-web-vitals', 'micro-interactions'],
    piezas: ['codigoCasillas'],
  },
  requestanimationframe: {
    falla: {
      es: 'Va el doble de rápido en una pantalla de 120 Hz, y sigue gastando batería cuando ya no se ve.',
      en: 'It runs twice as fast on a 120 Hz screen, and keeps draining the battery when it is no longer visible.',
    },
    como: {
      es: 'La mayoría de las pantallas pintan 60 veces por segundo. `requestAnimationFrame` te llama justo antes de cada vez, y se para solo si cambias de pestaña. Un `setInterval` no sabe nada de eso y se salta fotogramas.',
      en: 'Most screens paint 60 times a second. `requestAnimationFrame` calls you right before each one, and pauses by itself when you switch tabs. A `setInterval` knows nothing about that and drops frames.',
    },
    comprueba: [
      { es: 'Mira la animación en el ordenador y en el móvil: dura lo mismo en los dos.', en: 'Watch the animation on your computer and on your phone: it lasts the same on both.' },
      { es: 'Cambia de pestaña un minuto y vuelve: sigue donde tocaba, sin pegar un salto.', en: 'Switch tabs for a minute and come back: it carries on where it should, with no jump.' },
      { solo: 'ordenador', es: 'Quita de la pantalla la parte que la lleva: el panel de rendimiento se queda en calma.', en: 'Remove the part that runs it: the performance panel goes quiet.' },
    ],
    sigue: 'animate-transform-opacity',
    cerca: ['debounce-and-throttle', 'custom-cursor-lerp'],
    piezas: ['mallaElastica', 'textoCae'],
  },
  'container-queries': {
    falla: {
      es: 'El agente se olvida de declarar el contenedor y no pasa nada, o usa `size` y la pieza se aplasta hasta desaparecer.',
      en: 'The agent forgets to declare the container and nothing happens, or uses `size` and the piece collapses until it disappears.',
    },
    como: {
      es: 'Se marca la caja de fuera con `container-type: inline-size`. A partir de ahí, `@container (min-width: 260px)` pregunta por el ancho de esa caja, igual que `@media` pregunta por el de la pantalla.',
      en: 'You mark the outer box with `container-type: inline-size`. From then on, `@container (min-width: 260px)` asks about the width of that box, just as `@media` asks about the screen.',
    },
    comprueba: [
      { es: 'Pon la misma pieza en una columna estrecha y en una ancha: cada una se coloca a su manera.', en: 'Put the same piece in a narrow column and in a wide one: each arranges itself its own way.' },
      { es: 'Gira el móvil: la pieza cambia sin cortarse.', en: 'Turn your phone: the piece changes without being cut off.' },
      { es: 'Mete un texto el doble de largo: la caja crece con él.', en: 'Put in a text twice as long: the box grows with it.' },
    ],
    sigue: 'subgrid',
    cerca: ['responsive-mobile-first', 'fluid-typography'],
    piezas: ['contadorSube'],
  },
  'fluid-typography': {
    falla: {
      es: 'Con `vw` a secas la letra no crece cuando alguien amplía la página, y es justo quien más lo necesita.',
      en: 'With plain `vw` the text does not grow when someone zooms in, and that is the person who needs it most.',
    },
    roto: {
      es: 'El tamaño está escrito a mano para una pantalla ancha. En cuanto la caja se estrecha, el titular se sale.',
      en: 'The size was typed in for a wide screen. As soon as the box gets narrow, the headline spills out.',
    },
    como: {
      es: '`clamp()` recibe tres tamaños: el más pequeño que aceptas, uno que depende del ancho y el más grande. El del medio lleva siempre algo en `rem`, para que la letra también crezca cuando alguien amplía la página.',
      en: '`clamp()` takes three sizes: the smallest you accept, one that depends on the width, and the largest. The middle one always carries something in `rem`, so the text also grows when someone zooms in.',
    },
    comprueba: [
      { es: 'Mira el titular en el móvil: cabe sin partir palabras.', en: 'Look at the headline on your phone: it fits without breaking words.' },
      { solo: 'ordenador', es: 'Amplía la página al 200 %: la letra crece.', en: 'Zoom the page to 200%: the text grows.' },
      { solo: 'ordenador', es: 'Estrecha y ensancha la ventana: la letra cambia poco a poco, sin saltos.', en: 'Narrow and widen the window: the text changes little by little, with no jumps.' },
    ],
    sigue: 'responsive-mobile-first',
    cerca: ['kinetic-typography', 'container-queries'],
    piezas: ['emboss'],
  },
  has: {
    falla: {
      es: 'Un selector demasiado amplio cambia cosas en toda la página, lejos de lo que pediste.',
      en: 'A selector that is too broad changes things all over the page, far from what you asked for.',
    },
    como: {
      es: 'Hasta hace poco el CSS solo sabía mirar hacia dentro: de la caja a lo que contiene. `:has()` mira al revés, y `li:has(input:checked)` quiere decir «el elemento de la lista que tenga una casilla marcada».',
      en: 'Until recently CSS could only look inward, from the box to its contents. `:has()` looks the other way: `li:has(input:checked)` means "the list item that has a ticked box".',
    },
    comprueba: [
      { es: 'Cambia lo de dentro (marca la casilla, escribe en el campo): cambia solo ese bloque.', en: 'Change what is inside (tick the box, type in the field): only that block changes.' },
      { es: 'Mira el resto de la página mientras tanto: no cambia nada más.', en: 'Watch the rest of the page meanwhile: nothing else changes.' },
      { es: 'Repítelo en el móvil: responde al momento.', en: 'Repeat it on your phone: it responds right away.' },
    ],
    sigue: 'cascade-layers',
    cerca: ['micro-interactions', 'container-queries'],
    piezas: ['menuRamas'],
  },
  'cascade-layers': {
    falla: {
      es: 'Queda CSS fuera de las capas y gana a todo lo demás, así que parece que las capas no hacen nada.',
      en: 'Some CSS is left outside the layers and beats everything else, so it looks like the layers do nothing.',
    },
    como: {
      es: 'Con `@layer` pones nombre a cada grupo y escribes su orden una vez. El último de la lista gana, sea cual sea el selector. Lo que se queda sin grupo gana a todos, y eso suele sorprender.',
      en: 'With `@layer` you name each group and write their order once. The last one in the list wins, whatever the selector. Anything left without a group beats them all, which usually comes as a surprise.',
    },
    comprueba: [
      { es: 'Compara la página de antes y la de después: se ven iguales.', en: 'Compare the page before and after: they look the same.' },
      { es: 'En el móvil, repasa menú, botones y formularios: ninguno ha perdido su estilo.', en: 'On your phone, go over the menu, buttons and forms: none has lost its style.' },
      { es: 'Pide la lista de reglas que han quedado fuera de toda capa: está vacía o cada una tiene su motivo.', en: 'Ask for the list of rules left outside every layer: it is empty, or each one has a reason.' },
    ],
    sigue: 'has',
    cerca: ['color-mix', 'logical-properties'],
    piezas: [],
  },
  'color-mix': {
    falla: {
      es: 'Los tonos salen solos y nadie mide si el texto se lee encima de ellos.',
      en: 'The shades come out on their own and nobody checks whether text is readable on them.',
    },
    como: {
      es: '`color-mix(in oklab, blue 70%, white)` da siete partes de azul y tres de blanco. `oklab` es la forma de mezclar: con esa los tonos intermedios salen limpios, y con otras se ensucian.',
      en: '`color-mix(in oklab, blue 70%, white)` gives seven parts blue and three parts white. `oklab` is the way of mixing: with it the in-between shades stay clean, and with others they turn muddy.',
    },
    comprueba: [
      { es: 'Pon el móvil al sol, o baja el brillo: el texto de los botones se sigue leyendo.', en: 'Take your phone into the sun, or lower the brightness: the button text is still readable.' },
      { es: 'Cambia el color base por otro: los demás tonos cambian con él.', en: 'Swap the base color for another: the other shades change with it.' },
      { es: 'Pon el sistema en tema oscuro: ningún botón desaparece.', en: 'Switch the system to dark theme: no button disappears.' },
    ],
    sigue: 'micro-interactions',
    cerca: ['cascade-layers', 'neumorphism'],
    piezas: ['colorDepth'],
  },
  subgrid: {
    falla: {
      es: 'Funciona con tres tarjetas iguales y se rompe en cuanto una trae el texto el doble de largo.',
      en: 'It works with three identical cards and breaks as soon as one has a text twice as long.',
    },
    como: {
      es: 'Las tarjetas están en una cuadrícula y cada una tiene dentro la suya. Con `grid-template-rows: subgrid` la de dentro usa las filas de la de fuera, así que los títulos miden lo mismo en todas y los botones se alinean.',
      en: 'The cards sit in a grid and each one has its own inside. With `grid-template-rows: subgrid` the inner one uses the rows of the outer one, so the titles take the same height in all of them and the buttons line up.',
    },
    comprueba: [
      { es: 'Escribe un título larguísimo en una sola tarjeta: los pies siguen alineados.', en: 'Write a very long title in just one card: the footers stay aligned.' },
      { es: 'En el móvil, con las tarjetas en una columna, no quedan huecos raros.', en: 'On your phone, with the cards in one column, there are no odd gaps.' },
      { es: 'Quita la imagen de una tarjeta: las demás no se mueven.', en: 'Remove the image from one card: the others do not move.' },
    ],
    sigue: 'container-queries',
    cerca: ['responsive-mobile-first', 'logical-properties'],
    piezas: [],
  },
  'logical-properties': {
    falla: {
      es: 'Se queda a medias: los márgenes se dan la vuelta, y las posiciones, las sombras y las flechas siguen igual.',
      en: 'It stops half way: the margins flip, while positions, shadows and arrows stay as they were.',
    },
    como: {
      es: 'En lugar de `margin-left` se escribe `margin-inline-start`. En español el principio está a la izquierda y en árabe a la derecha, y el navegador lo cambia solo cuando la página dice `dir="rtl"`.',
      en: 'Instead of `margin-left` you write `margin-inline-start`. In English the start is on the left and in Arabic on the right, and the browser swaps it by itself when the page says `dir="rtl"`.',
    },
    comprueba: [
      { es: 'En el móvil, repasa las flechas y los iconos con dirección: apuntan hacia donde toca.', en: 'On your phone, go over arrows and icons that point somewhere: they point the right way.' },
      { solo: 'ordenador', es: 'Añade `dir="rtl"` a la etiqueta html: el menú y los márgenes cambian de lado.', en: 'Add `dir="rtl"` to the html tag: the menu and the margins switch sides.' },
      { solo: 'ordenador', es: 'Quítalo otra vez: la página queda igual que antes del cambio.', en: 'Take it off again: the page looks just as it did before the change.' },
    ],
    sigue: 'responsive-mobile-first',
    cerca: ['subgrid', 'cascade-layers'],
    piezas: [],
  },
}
