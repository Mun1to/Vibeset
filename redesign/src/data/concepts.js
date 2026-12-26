// Generado desde el index.html de producción — 41 conceptos reales
export const CONCEPTS = [
 {
  "key": "scroll",
  "color": "var(--tono-indigo)",
  "label": {
   "es": "Scroll interactivo",
   "en": "Interactive scroll"
  },
  "items": [
   {
    "name": "Smooth scroll",
    "tag": "Lenis",
    "es": {
     "what": "La página baja con un poco de inercia en vez de ir a golpes de rueda.",
     "use": "Páginas que se recorren despacio, como un portfolio o la presentación de un producto."
    },
    "en": {
     "what": "The page glides a little as you scroll instead of moving in steps.",
     "use": "Pages meant to be read slowly, like a portfolio or a product story."
    },
    "prompt": {
     "es": "Añade smooth scroll con Lenis a esta página. Instálalo, arráncalo en el punto de entrada y engancha su bucle a requestAnimationFrame. No toques el CSS de scroll-behavior ni rompas los enlaces de ancla: comprueba que un enlace a #seccion sigue llevando ahí. Respeta prefers-reduced-motion apagando la inercia.",
     "en": "Add Lenis smooth scroll to this page. Install it, start it at the entry point and hook its loop to requestAnimationFrame. Do not touch scroll-behavior in CSS and do not break anchor links: check that a link to #section still gets there. Respect prefers-reduced-motion by turning the inertia off."
    },
    "vistoEn": {
     "sitio": "lenis.darkroom.engineering",
     "url": "https://lenis.darkroom.engineering",
     "prueba": "lenis",
     "visto": "2026-08-21",
     "es": "la web de la propia librería, movida con Lenis",
     "en": "the library home page, running on Lenis"
    }
   },
   {
    "name": "Parallax",
    "tag": "CSS · JS",
    "es": {
     "what": "El fondo se mueve más despacio que el texto al bajar, y eso da profundidad.",
     "use": "La primera pantalla de una web con una foto grande, o una historia que se cuenta bajando."
    },
    "en": {
     "what": "The background moves slower than the text as you scroll, which gives depth.",
     "use": "The opening screen of a site with a large photo, or a story told while scrolling."
    },
    "prompt": {
     "es": "Haz que el fondo de esta sección se mueva más lento que el contenido al hacer scroll. Usa transform: translate3d y nunca top ni background-position, que fuerzan recálculo. Que la amplitud sea de pocos píxeles, no de media pantalla, y que se apague con prefers-reduced-motion.",
     "en": "Make this section background move slower than the content on scroll. Use transform: translate3d, never top or background-position, which force a relayout. Keep the amplitude to a few pixels, not half the screen, and turn it off under prefers-reduced-motion."
    }
   },
   {
    "name": "Scroll Snap",
    "tag": "CSS",
    "es": {
     "what": "Al soltar el dedo, la página o la fila de fotos se coloca sola en la siguiente.",
     "use": "Carruseles, galerías y presentaciones que se pasan pantalla a pantalla."
    },
    "en": {
     "what": "When you let go, the page or the row of photos settles on the next one by itself.",
     "use": "Carousels, galleries and slideshows you move through one screen at a time."
    },
    "prompt": {
     "es": "Convierte estas secciones en diapositivas que encajen al hacer scroll, con CSS puro: scroll-snap-type en el contenedor y scroll-snap-align en cada hija. Usa proximity y no mandatory si el contenido de una sección puede ser más alto que la pantalla, porque si no se queda gente sin poder leer el final.",
     "en": "Turn these sections into slides that snap on scroll, in plain CSS: scroll-snap-type on the container and scroll-snap-align on each child. Use proximity rather than mandatory if a section can be taller than the screen, otherwise people cannot reach the bottom of it."
    },
    "vistoEn": {
     "sitio": "stripe.com",
     "url": "https://stripe.com",
     "prueba": "scroll-snap-type",
     "visto": "2026-08-21",
     "es": "los carruseles de su portada encajan con scroll-snap",
     "en": "its homepage carousels snap with scroll-snap"
    }
   },
   {
    "name": "Scroll-driven animations",
    "tag": "CSS scroll()/view()",
    "es": {
     "what": "Una animación que avanza cuando bajas y retrocede cuando subes.",
     "use": "La barra que enseña cuánto te queda de un artículo, o piezas que entran al bajar."
    },
    "en": {
     "what": "An animation that moves forward as you scroll down and back as you scroll up.",
     "use": "The bar that shows how much of an article is left, or pieces that slide in as you scroll."
    },
    "prompt": {
     "es": "Ata esta animación al progreso del scroll con CSS nativo: animation-timeline con scroll() o view(), sin JavaScript. Deja una alternativa para los navegadores que no lo soportan con @supports (animation-timeline: view()), y que sin soporte el elemento se vea igual pero quieto.",
     "en": "Tie this animation to scroll progress with native CSS: animation-timeline with scroll() or view(), no JavaScript. Leave a fallback for browsers without support using @supports (animation-timeline: view()), and make sure the element still looks right, just static, when unsupported."
    },
    "vistoEn": {
     "sitio": "stripe.com",
     "url": "https://stripe.com",
     "prueba": "animation-timeline",
     "visto": "2026-08-21",
     "es": "anima con animation-timeline, sin JavaScript de scroll",
     "en": "animates with animation-timeline, no scroll JavaScript"
    }
   },
   {
    "name": "Scroll reveal",
    "tag": "IntersectionObserver",
    "es": {
     "what": "Los bloques van apareciendo según llegas a ellos al bajar.",
     "use": "Dar ritmo a una página larga. Con un par de sitios basta: si todo aparece, cansa."
    },
    "en": {
     "what": "Blocks fade in as you reach them.",
     "use": "Giving a long page some rhythm. A couple of places are enough: when everything fades in, it gets tiring."
    },
    "vistoEn": {
     "sitio": "awwwards.com",
     "url": "https://www.awwwards.com",
     "prueba": "IntersectionObserver",
     "visto": "2026-08-21",
     "es": "las tarjetas aparecen al entrar en pantalla, con IntersectionObserver y no con un listener de scroll",
     "en": "cards appear as they enter the viewport, with IntersectionObserver rather than a scroll listener"
    },
    "prompt": {
     "es": "Haz que estos bloques aparezcan al entrar en pantalla, con IntersectionObserver y no con un listener de scroll. Que cada elemento se anime una sola vez y luego deje de observarse. Importante: el contenido tiene que estar en el HTML y visible por defecto, y que la animación solo lo esconda si hay JavaScript, para que no desaparezca en un buscador.",
     "en": "Make these blocks appear as they enter the viewport, with IntersectionObserver rather than a scroll listener. Animate each element once and then stop observing it. Important: the content must be in the HTML and visible by default, with the animation hiding it only when JavaScript runs, so it never disappears for a crawler."
    }
   },
   {
    "name": "Sticky / Pin",
    "tag": "CSS · GSAP",
    "es": {
     "what": "Una parte se queda quieta en la pantalla mientras lo demás sigue bajando.",
     "use": "La cabecera de una web, el índice de un artículo o el título de una tabla larga."
    },
    "en": {
     "what": "One part stays put on the screen while everything else keeps scrolling.",
     "use": "A site header, the index of an article or the header row of a long table."
    },
    "prompt": {
     "es": "Deja esta columna pegada mientras la de al lado sigue subiendo, con position: sticky y top. Antes de dar por hecho que funciona, comprueba que ningún ancestro tiene overflow hidden, auto o scroll: es lo que rompe sticky el noventa por ciento de las veces, y encima no da ningún error.",
     "en": "Pin this column while the one next to it keeps scrolling, using position: sticky and top. Before assuming it works, check that no ancestor has overflow hidden, auto or scroll: that is what breaks sticky nine times out of ten, and it fails silently."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": "position:sticky",
     "visto": "2026-08-21",
     "es": "once elementos que se quedan pegados al bajar",
     "en": "eleven elements that stick as you scroll"
    }
   },
   {
    "name": "Horizontal scroll",
    "tag": "GSAP",
    "es": {
     "what": "Bajas con la rueda y el contenido avanza hacia un lado.",
     "use": "Una línea de tiempo o una galería con pocas piezas. Para leer, mejor hacia abajo."
    },
    "en": {
     "what": "You scroll down and the content moves sideways.",
     "use": "A timeline or a gallery with a few pieces. For reading, stick to scrolling down."
    },
    "prompt": {
     "es": "Convierte esta sección en un desplazamiento lateral movido por el scroll vertical. Que el contenedor se quede pegado y las tarjetas se muevan con transform. Deja salida: cuando la tira se acaba, la página tiene que seguir bajando con normalidad, y en móvil vale más un carrusel con scroll-snap que secuestrar el scroll.",
     "en": "Turn this section into a sideways move driven by vertical scroll. Pin the container and shift the cards with transform. Leave an exit: when the strip ends the page must keep scrolling normally, and on mobile a scroll-snap carousel beats hijacking the scroll."
    }
   },
   {
    "name": "Marquee",
    "tag": "CSS · JS",
    "es": {
     "what": "Una tira de logos o de texto que pasa sin parar, de un lado a otro.",
     "use": "Logos de clientes o de las herramientas que usas. Nunca algo que haya que leer con calma."
    },
    "en": {
     "what": "A strip of logos or text that keeps sliding past.",
     "use": "Client logos or the tools you use. Never something people need to read carefully."
    },
    "prompt": {
     "es": "Monta una cinta de logos que corra en bucle sin cortes. Duplica el contenido y anima el conjunto con transform: translateX en un @keyframes lineal, que es lo que hace que el salto no se vea. Que se pare al pasar el ratón por encima y con prefers-reduced-motion. Nada de la etiqueta marquee, que está muerta.",
     "en": "Build a logo strip that loops with no visible seam. Duplicate the content and animate the whole set with transform: translateX in a linear @keyframes, which is what hides the jump. Pause it on hover and under prefers-reduced-motion. Do not use the marquee tag, it is dead."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": "marquee",
     "visto": "2026-08-21",
     "es": "la tira de logos que no para de correr",
     "en": "the logo strip that never stops moving"
    }
   },
   {
    "name": "Scrollytelling",
    "tag": "JS",
    "es": {
     "what": "Una historia que avanza al bajar: el texto cambia y el dibujo cambia con él.",
     "use": "Explicar un proceso paso a paso o enseñar datos que necesitan contexto."
    },
    "en": {
     "what": "A story that moves as you scroll: the text changes and the picture changes with it.",
     "use": "Explaining a process step by step, or showing data that needs context."
    },
    "prompt": {
     "es": "Monta una historia guiada por el scroll: una visual que se queda fija a un lado y pasos de texto al otro que la van cambiando. Detecta el paso activo con IntersectionObserver. Cada paso tiene que entenderse leído solo, sin la visual, porque es lo que va a ver quien llegue desde un buscador o con el JavaScript caído.",
     "en": "Build a scroll-driven story: one visual pinned to one side and text steps on the other that change it. Detect the active step with IntersectionObserver. Every step has to make sense read on its own, without the visual, because that is what a crawler or a broken-JavaScript visitor gets."
    }
   },
   {
    "name": "Page transitions",
    "tag": "View Transitions · barba.js",
    "es": {
     "what": "Al cambiar de página, una se convierte en la otra en vez de dar un corte.",
     "use": "Webs donde se salta mucho entre pantallas parecidas, como un catálogo y sus fichas."
    },
    "en": {
     "what": "When you change page, one turns into the other instead of cutting.",
     "use": "Sites where people jump a lot between similar screens, like a catalog and its pages."
    },
    "prompt": {
     "es": "Añade una transición al navegar entre páginas con la View Transitions API del navegador, no con una librería. Envuelve el cambio en document.startViewTransition y comprueba antes que existe. Sin soporte, la navegación tiene que seguir siendo instantánea y correcta: la transición es un extra, nunca un requisito.",
     "en": "Add a transition between pages with the browser View Transitions API, not a library. Wrap the change in document.startViewTransition and check it exists first. Without support, navigation must stay instant and correct: the transition is a bonus, never a requirement."
    }
   }
  ]
 },
 {
  "key": "pointer",
  "color": "var(--tono-violeta)",
  "label": {
   "es": "Puntero y micro-interacciones",
   "en": "Pointer & micro-interactions"
  },
  "items": [
   {
    "name": "Tilt 3D",
    "tag": "JS · CSS",
    "es": {
     "what": "La tarjeta se inclina hacia donde está el ratón, como si la sujetaras.",
     "use": "Una pieza suelta que quieras destacar: un producto, una entrada, una foto de perfil."
    },
    "en": {
     "what": "The card tilts toward the mouse, as if you were holding it.",
     "use": "A single piece you want to stand out: a product, a ticket, a profile photo."
    },
    "prompt": {
     "es": "Haz que esta tarjeta se incline en 3D siguiendo al ratón. El contenedor lleva perspective y la tarjeta rotateX y rotateY calculados desde la posición del cursor dentro de ella. Suaviza el retorno al salir y limita el giro a unos 8 grados: más que eso marea y deforma el texto. En táctil no lo montes, que no hay cursor y el listener solo gasta.",
     "en": "Make this card tilt in 3D following the mouse. The container gets perspective and the card rotateX/rotateY computed from the cursor position inside it. Ease it back on leave and cap the tilt around 8 degrees: more than that is dizzying and warps the text. Do not mount it on touch, where there is no cursor and the listener is pure waste."
    }
   },
   {
    "name": "Hover magnético",
    "nameEn": "Magnetic hover",
    "tag": "JS",
    "es": {
     "what": "El botón se mueve un poco hacia el ratón cuando te acercas.",
     "use": "El botón principal de una página, y solo ese. En un móvil no existe."
    },
    "en": {
     "what": "The button leans toward the mouse when you get close.",
     "use": "The main button of a page, and only that one. It does not exist on a phone."
    },
    "prompt": {
     "es": "Haz que este botón se acerque un poco al cursor cuando el ratón ronda cerca. Calcula la distancia al centro y muévelo con transform, como mucho unos 10px, volviendo a su sitio al salir. El área de detección puede ser mayor que el botón, pero el ÁREA PULSABLE no se mueve con él: si el botón huye del dedo, no lo pulsa nadie.",
     "en": "Make this button drift toward the cursor when the mouse comes close. Compute the distance to its center and move it with transform, 10px at most, easing back on leave. The detection area can be larger than the button, but the CLICKABLE area must not move with it: a button that runs away never gets pressed."
    }
   },
   {
    "name": "Cursor personalizado (lerp)",
    "nameEn": "Custom cursor (lerp)",
    "tag": "JS",
    "es": {
     "what": "Un círculo que sigue al ratón con un poco de retraso, en lugar de la flecha.",
     "use": "Un portfolio con mucha personalidad. En una web de trabajo estorba."
    },
    "en": {
     "what": "A circle that follows the mouse with a slight delay, in place of the arrow.",
     "use": "A portfolio with a lot of personality. On a working site it gets in the way."
    },
    "prompt": {
     "es": "Sustituye el cursor por un punto que lo sigue con retardo, interpolando su posición en cada frame con requestAnimationFrame. Ojo con tres cosas: esconder el cursor del sistema deja sin pistas a quien no ve bien, así que hazlo solo en punteros finos con @media (pointer: fine); no lo montes en táctil; y déjalo desactivado con prefers-reduced-motion.",
     "en": "Replace the cursor with a dot that trails it, interpolating its position each frame with requestAnimationFrame. Watch three things: hiding the system cursor removes affordances for people with low vision, so only do it under @media (pointer: fine); do not mount it on touch; and switch it off under prefers-reduced-motion."
    }
   },
   {
    "name": "Micro-interacciones",
    "nameEn": "Micro-interactions",
    "tag": "CSS",
    "es": {
     "what": "Cada cosa que tocas te responde al momento: cambia de color, se hunde o avisa.",
     "use": "Todos los botones, enlaces y campos de un formulario. Es lo que más se nota cuando falta."
    },
    "en": {
     "what": "Everything you touch answers right away: it changes color, sinks or tells you.",
     "use": "Every button, link and form field. It is the thing people notice most when it is missing."
    },
    "prompt": {
     "es": "Dale respuesta a estos controles al pasar por encima, al enfocarlos y al pulsarlos: un cambio pequeño de escala, color o sombra, con su propia curva de easing y no la de fábrica. Que el estado de FOCO se vea tanto como el de hover, porque quien navega con teclado solo tiene ese. Nada por encima de 200ms: una micro-interacción lenta se siente como lag.",
     "en": "Give these controls a response on hover, focus and press: a small change of scale, color or shadow, with its own easing curve rather than the default. Make the FOCUS state as visible as the hover one, because keyboard users only get that one. Nothing over 200ms: a slow micro-interaction reads as lag."
    },
    "vistoEn": {
     "sitio": "apple.com",
     "url": "https://www.apple.com",
     "prueba": "cubic-bezier",
     "visto": "2026-08-21",
     "es": "cada transición lleva su curva a medida, no la de fabrica",
     "en": "every transition carries its own curve, not the default one"
    }
   },
   {
    "name": "Cursor blend",
    "tag": "mix-blend-mode",
    "es": {
     "what": "El cursor invierte los colores de lo que tiene debajo.",
     "use": "Titulares grandes en blanco y negro. Sobre fotos o textos pequeños cuesta leer."
    },
    "en": {
     "what": "The cursor inverts the colors of whatever is underneath.",
     "use": "Big black and white headlines. Over photos or small text it is hard to read."
    },
    "prompt": {
     "es": "Haz que este cursor a medida invierta el color de lo que tiene debajo, con mix-blend-mode: difference. Comprueba antes que ningún ancestro tenga un backdrop-filter ni un filter, porque cualquiera de los dos crea un contexto de apilado y el blend deja de ver el fondo. Y mira que el texto siga legible por debajo, que es lo que se rompe con esto.",
     "en": "Make this custom cursor invert whatever is under it, with mix-blend-mode: difference. Check first that no ancestor has a backdrop-filter or a filter: either one creates a stacking context and the blend stops seeing the background. And check the text underneath stays readable, which is what this usually breaks."
    }
   },
   {
    "name": "Spotlight / glow",
    "tag": "radial-gradient · JS",
    "es": {
     "what": "Una luz suave que sigue al ratón por dentro de una tarjeta.",
     "use": "Tarjetas sobre fondo oscuro que se puedan pulsar."
    },
    "en": {
     "what": "A soft light that follows the mouse inside a card.",
     "use": "Cards on a dark background that can be clicked."
    },
    "prompt": {
     "es": "Que estas tarjetas enciendan un resplandor que sigue al cursor. Guarda la posición del ratón en dos variables CSS desde JavaScript y pinta el brillo con un radial-gradient que las use, así el trabajo por frame es escribir dos números y no recalcular estilos. Un solo listener en el contenedor, no uno por tarjeta. El brillo va detrás del contenido y con pointer-events: none.",
     "en": "Make these cards light up a glow that follows the cursor. Store the mouse position in two CSS variables from JavaScript and paint the glow with a radial-gradient that reads them, so the per-frame work is writing two numbers instead of recomputing styles. One listener on the container, not one per card. The glow sits behind the content with pointer-events: none."
    }
   }
  ]
 },
 {
  "key": "visual",
  "color": "var(--tono-cian)",
  "label": {
   "es": "Estética y efectos",
   "en": "Aesthetics & effects"
  },
  "items": [
   {
    "name": "Glassmorphism",
    "tag": "backdrop-filter",
    "es": {
     "what": "Un panel de cristal esmerilado: deja pasar el color de detrás, pero borroso.",
     "use": "Barras y menús que flotan encima de una foto o de la propia página."
    },
    "en": {
     "what": "A frosted glass panel: it lets the color behind through, but blurred.",
     "use": "Bars and menus that float over a photo or over the page itself."
    },
    "prompt": {
     "es": "Dale a este panel aspecto de cristal esmerilado: fondo semitransparente y backdrop-filter con blur y algo de saturate. Dos avisos que cambian el resultado: backdrop-filter crea contexto de apilado, así que si dentro hay algo con position: fixed dejará de cubrir la pantalla; y el texto encima de un fondo que se mueve tiene que seguir cumpliendo 4,5:1, así que sube la opacidad hasta que lo cumpla.",
     "en": "Give this panel a frosted-glass look: semi-transparent background plus backdrop-filter with blur and a touch of saturate. Two warnings that change the outcome: backdrop-filter creates a stacking context, so anything position: fixed inside it stops covering the viewport; and text over a moving backdrop still has to clear 4.5:1, so raise the opacity until it does."
    },
    "vistoEn": {
     "sitio": "tailwindcss.com",
     "url": "https://tailwindcss.com",
     "prueba": "backdrop-filter",
     "visto": "2026-08-21",
     "es": "las capas translúcidas de su interfaz",
     "en": "the translucent layers in its interface"
    }
   },
   {
    "name": "Neumorphism",
    "tag": "box-shadow",
    "es": {
     "what": "Botones que parecen moldeados en el propio fondo, con una sombra clara y otra oscura.",
     "use": "Un mando suelto o un reproductor. En una página con texto se lee mal."
    },
    "en": {
     "what": "Buttons that look molded out of the background, with a light shadow and a dark one.",
     "use": "A single control or a music player. On a page with text it reads badly."
    },
    "prompt": {
     "es": "Dale a estos controles el relieve de neumorfismo, con dos box-shadow (una clara arriba a la izquierda y una oscura abajo a la derecha) del MISMO color que el fondo. Antes de aceptarlo, mide el contraste: este estilo suele dejar los bordes por debajo de 3:1 y entonces no se ve dónde se puede pulsar. Si no llega, añade un borde o un cambio de fondo al enfocarlo.",
     "en": "Give these controls the neumorphic relief, with two box-shadows (a light one top-left, a dark one bottom-right) in the SAME color as the background. Before accepting it, measure the contrast: this style usually leaves edges under 3:1 and then nobody can tell what is pressable. If it falls short, add a border or a background change on focus."
    }
   },
   {
    "name": "Aurora / mesh gradient",
    "tag": "CSS",
    "es": {
     "what": "Un fondo de manchas de color muy difusas que se mueven despacio.",
     "use": "Detrás de un titular corto. Es de lo primero que pone una IA, así que úsalo con un motivo."
    },
    "en": {
     "what": "A background of very soft color blobs that drift slowly.",
     "use": "Behind a short headline. It is one of the first things an AI reaches for, so have a reason."
    },
    "prompt": {
     "es": "Monta un fondo de aurora: varios radial-gradient de colores superpuestos y desenfocados, animándose despacio. Hazlo con CSS y transform, sin canvas y sin imágenes. Anima solo transform y opacity, nunca background-position, que repinta toda la superficie. Que el ciclo dure decenas de segundos y se pare con prefers-reduced-motion.",
     "en": "Build an aurora background: several overlapping, blurred radial-gradients drifting slowly. Do it in CSS with transform, no canvas and no images. Animate transform and opacity only, never background-position, which repaints the whole surface. Make the cycle tens of seconds long and stop it under prefers-reduced-motion."
    },
    "vistoEn": {
     "sitio": "astro.build",
     "url": "https://astro.build",
     "prueba": "radial-gradient",
     "visto": "2026-08-21",
     "es": "el fondo son gradientes superpuestos, no una imagen",
     "en": "the background is stacked gradients, not an image"
    }
   },
   {
    "name": "Clip-path y máscaras",
    "nameEn": "Clip-path and masks",
    "tag": "CSS",
    "es": {
     "what": "Recortar una foto o un bloque con cualquier forma: un círculo, una flecha, una diagonal.",
     "use": "Separar secciones con una diagonal o destapar una imagen al entrar."
    },
    "en": {
     "what": "Cutting a photo or a block into any shape: a circle, an arrow, a diagonal.",
     "use": "Splitting sections with a diagonal or uncovering an image as it comes in."
    },
    "prompt": {
     "es": "Recorta esta sección con una forma usando clip-path, o difumina su borde con mask-image y un gradiente. Dos cosas: lo recortado sigue existiendo para un lector de pantalla, así que si sobra de verdad quítalo del DOM y no solo de la vista; y clip-path corta también el foco visible de los controles que queden en el borde, así que déjales margen.",
     "en": "Crop this section into a shape with clip-path, or fade its edge with mask-image and a gradient. Two things: clipped content still exists for a screen reader, so if it is truly redundant remove it from the DOM and not just from view; and clip-path also cuts the focus ring of any control near the edge, so leave them room."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": "mask-image",
     "visto": "2026-08-21",
     "es": "recorta y difumina bordes con máscaras CSS, sin imágenes",
     "en": "crops and fades edges with CSS masks, no images"
    }
   },
   {
    "name": "View Transitions",
    "tag": "CSS/JS API",
    "es": {
     "what": "Una pieza cambia de sitio y de tamaño a la vista, en vez de desaparecer y volver a salir.",
     "use": "Abrir una foto desde una lista, o pasar de lista a cuadrícula."
    },
    "en": {
     "what": "A piece changes place and size in plain sight, instead of vanishing and coming back.",
     "use": "Opening a photo from a list, or switching between list and grid."
    },
    "prompt": {
     "es": "Anima el cambio entre estos dos estados con la View Transitions API: envuelve la actualización del DOM en document.startViewTransition y comprueba antes que existe. Para que un elemento viaje de un estado a otro dale el mismo view-transition-name en los dos, y que ese nombre sea ÚNICO en la página: dos elementos con el mismo nombre a la vez cancelan la transición entera.",
     "en": "Animate the change between these two states with the View Transitions API: wrap the DOM update in document.startViewTransition and check it exists first. To make an element travel between states give it the same view-transition-name in both, and keep that name UNIQUE on the page: two elements sharing one at the same time cancel the whole transition."
    },
    "vistoEn": {
     "sitio": "astro.build",
     "url": "https://astro.build",
     "prueba": "view-transition",
     "visto": "2026-08-21",
     "es": "el paso entre páginas lo hace la API del navegador",
     "en": "page-to-page transitions handled by the browser API"
    }
   },
   {
    "name": "Skeleton loaders",
    "tag": "CSS",
    "es": {
     "what": "Bloques grises con la forma de lo que va a llegar, mientras carga.",
     "use": "Listas y fichas que tardan más de un segundo. Si tardan menos, solo parpadean."
    },
    "en": {
     "what": "Gray blocks in the shape of what is coming, while it loads.",
     "use": "Lists and cards that take over a second. If they take less, it only flickers."
    },
    "prompt": {
     "es": "Mientras carga, enseña un esqueleto con la forma de lo que va a venir, no un spinner: bloques del tamaño real del título, del texto y de la imagen. Dame las dos versiones, la fija y la del brillo que recorre, y usa la fija cuando haya muchos bloques a la vez, porque cada uno animado es una capa que el navegador repinta sin parar. Que ocupe EXACTAMENTE el mismo espacio que el contenido final, porque si no el salto al llegar cuenta como CLS. Apaga el brillo en prefers-reduced-motion, y márcalo con aria-hidden más un aria-busy en el contenedor.",
     "en": "While loading, show a skeleton shaped like what is coming, not a spinner: blocks the real size of the title, the text and the image. Give me both versions, the flat one and the one with a shimmer running across, and use the flat one when many blocks show at once, because each animated one is a layer the browser repaints nonstop. Make it take EXACTLY the same space as the final content, otherwise the jump when it arrives counts as CLS. Turn the shimmer off under prefers-reduced-motion, and mark it aria-hidden with aria-busy on the container."
    },
    "vistoEn": {
     "sitio": "github.com",
     "url": "https://github.com",
     "prueba": "skeleton",
     "visto": "2026-08-21",
     "es": "el hueco de lo que carga tiene la forma de lo que va a venir",
     "en": "loading gaps keep the shape of what is coming"
    }
   },
   {
    "name": "Tipografía cinética",
    "nameEn": "Kinetic typography",
    "tag": "GSAP SplitText",
    "es": {
     "what": "Un titular que entra letra a letra o palabra a palabra.",
     "use": "Un titular corto, una vez, al entrar. En un párrafo solo estorba."
    },
    "en": {
     "what": "A headline that comes in letter by letter or word by word.",
     "use": "One short headline, once, on arrival. In a paragraph it only gets in the way."
    },
    "vistoEn": {
     "sitio": "gsap.com",
     "url": "https://gsap.com",
     "prueba": "tf-assets/SplitText",
     "visto": "2026-08-21",
     "es": "su propia portada carga SplitText, el plugin que parte el texto en letras",
     "en": "its own home page loads SplitText, the plugin that splits text into letters"
    },
    "prompt": {
     "es": "Anima este titular letra a letra al entrar. Parte el texto en spans y desplázalos con un pequeño retardo escalonado. Importante para que no se rompa nada: el titular tiene que seguir siendo UNA frase para quien la escuche, así que pon el texto completo en un aria-label del contenedor y aria-hidden en los trozos. Sin JavaScript, el titular se ve entero y quieto.",
     "en": "Animate this heading letter by letter on entry. Split the text into spans and stagger their movement. Important so nothing breaks: the heading must still be ONE sentence for anyone listening, so put the full text in an aria-label on the container and aria-hidden on the pieces. With no JavaScript, the heading shows whole and static."
    }
   },
   {
    "name": "Noise / grain",
    "tag": "SVG · CSS",
    "es": {
     "what": "Un grano muy fino por encima del color, como el de una foto antigua.",
     "use": "Degradados grandes: tapa las rayas que se ven en algunas pantallas."
    },
    "en": {
     "what": "A very fine grain over the color, like an old photo.",
     "use": "Large gradients: it hides the bands you can see on some screens."
    },
    "prompt": {
     "es": "Añade una capa de grano sutil sobre este fondo para quitarle el aspecto plástico. Genera la textura con un SVG de feTurbulence embebido como data URI, no con una imagen que haya que descargar. Ponla en un pseudoelemento con pointer-events: none, opacidad muy baja (0.03 a 0.06) y por debajo del contenido: si el texto pierde nitidez, te has pasado.",
     "en": "Add a subtle grain layer over this background to take the plastic out of it. Generate the texture with an inline SVG feTurbulence as a data URI, not an image you have to download. Put it on a pseudo-element with pointer-events: none, very low opacity (0.03 to 0.06) and under the content: if the text loses sharpness, you overdid it."
    },
    "vistoEn": {
     "sitio": "linear.app",
     "url": "https://linear.app",
     "prueba": "grain",
     "visto": "2026-08-21",
     "es": "una capa de grano encima del color para quitarle el plástico",
     "en": "a grain layer over the color to take the plastic out"
    }
   },
   {
    "name": "Preloader",
    "tag": "JS",
    "es": {
     "what": "Una pantalla que espera a que la web esté lista antes de enseñarla.",
     "use": "Casi nunca. Solo cuando sin una pieza pesada, como un 3D o un juego, no hay nada que ver."
    },
    "en": {
     "what": "A screen that waits for the site to be ready before showing it.",
     "use": "Almost never. Only when there is nothing to see without a heavy piece, like a 3D scene or a game."
    },
    "prompt": {
     "es": "Monta una pantalla de carga inicial que se va cuando la página está lista. Y ponle un techo de tiempo: si a los dos segundos no ha terminado, se quita igual. Un preloader sin límite convierte cualquier fallo de red en una pantalla en blanco eterna. Que el contenido esté en el HTML detrás, no dentro del preloader, para que un buscador lo lea aunque el JavaScript no corra.",
     "en": "Build an initial loading screen that leaves when the page is ready. Give it a hard time cap: if it has not finished in two seconds, it goes anyway. A preloader with no limit turns any network hiccup into a permanently blank page. Keep the content in the HTML behind it, not inside the preloader, so a crawler reads it even if the JavaScript never runs."
    }
   }
  ]
 },
 {
  "key": "perf",
  "color": "var(--tono-esmeralda)",
  "label": {
   "es": "Rendimiento y buenas prácticas",
   "en": "Performance & best practices"
  },
  "items": [
   {
    "name": "Animar transform/opacity",
    "nameEn": "Animate transform/opacity",
    "tag": "GPU",
    "es": {
     "what": "Mover y desvanecer las cosas de la forma que no frena la página.",
     "use": "Cualquier animación. Es lo primero que hay que mirar si algo va a tirones."
    },
    "en": {
     "what": "Moving and fading things in the way that does not slow the page down.",
     "use": "Any animation. It is the first thing to check when something stutters."
    },
    "prompt": {
     "es": "Revisa las animaciones de este archivo y pásalas a transform y opacity. Cualquier cosa que anime top, left, width, height o margin obliga al navegador a recalcular la maquetación en cada frame; el mismo movimiento con translate no toca la maquetación. Enséñame qué has cambiado y por qué, y comprueba en el panel de rendimiento que ya no hay recálculos por frame.",
     "en": "Go through the animations in this file and move them to transform and opacity. Anything animating top, left, width, height or margin forces a layout recalculation every frame; the same movement with translate touches no layout at all. Show me what you changed and why, and check in the performance panel that there are no per-frame recalculations left."
    },
    "vistoEn": {
     "sitio": "apple.com",
     "url": "https://www.apple.com",
     "prueba": "transform:translate",
     "visto": "2026-08-21",
     "es": "mueve con transform y no con top o left, que obliga a recalcular",
     "en": "moves with transform, never top or left, which forces a relayout"
    }
   },
   {
    "name": "will-change",
    "tag": "CSS",
    "es": {
     "what": "Avisar al navegador de que algo se va a mover, para que lo prepare antes.",
     "use": "Una animación que da un tirón solo al empezar. Puesto en todo, gasta memoria y va peor."
    },
    "en": {
     "what": "Telling the browser that something is about to move, so it gets ready.",
     "use": "An animation that only stutters at the start. Put on everything, it eats memory and makes things worse."
    },
    "prompt": {
     "es": "Avisa al navegador de lo que va a moverse en este elemento con will-change, y quítalo cuando la animación termine. La regla que se salta todo el mundo: will-change permanente en muchos elementos crea una capa de composición por cada uno y se come la memoria de vídeo, sobre todo en móvil. Es una pista para un momento concreto, no un atributo que se deja puesto.",
     "en": "Tell the browser what is about to move on this element with will-change, and remove it when the animation ends. The rule everyone skips: a permanent will-change on many elements creates one compositing layer each and eats video memory, especially on mobile. It is a hint for a specific moment, not an attribute you leave on."
    },
    "vistoEn": {
     "sitio": "framer.com",
     "url": "https://www.framer.com",
     "prueba": "will-change",
     "visto": "2026-08-21",
     "es": "avisa al navegador de lo que va a moverse, 258 veces en su portada",
     "en": "warns the browser what is about to move, 258 times on its home page"
    }
   },
   {
    "name": "Core Web Vitals",
    "tag": "Métrica",
    "tagEn": "Metric",
    "es": {
     "what": "Las tres notas con las que Google mide si tu web es rápida y no da saltos.",
     "use": "Antes de publicar y cada vez que añades algo pesado. Se miran gratis en PageSpeed Insights."
    },
    "en": {
     "what": "The three scores Google uses to tell whether your site is fast and steady.",
     "use": "Before you publish and every time you add something heavy. PageSpeed Insights shows them for free."
    },
    "prompt": {
     "es": "Mide los Core Web Vitals de esta página y arréglalos por orden de impacto. Para el LCP, encuentra qué elemento es el más grande de la primera pantalla y dale fetchpriority=\"high\", quitándole cualquier lazy loading. Para el CLS, reserva sitio con width y height o aspect-ratio en imágenes, iframes y anuncios. Dime los números antes y después, no solo lo que cambiaste.",
     "en": "Measure this page's Core Web Vitals and fix them in order of impact. For LCP, find which element is the largest in the first viewport and give it fetchpriority=\"high\", removing any lazy loading from it. For CLS, reserve space with width and height or aspect-ratio on images, iframes and ads. Give me the numbers before and after, not just what you changed."
    },
    "vistoEn": {
     "sitio": "developer.mozilla.org",
     "url": "https://developer.mozilla.org",
     "prueba": "fetchpriority",
     "visto": "2026-08-21",
     "es": "marca qué imagen carga primero para no hundir el LCP",
     "en": "flags which image loads first so the LCP does not suffer"
    }
   },
   {
    "name": "prefers-reduced-motion",
    "tag": "CSS media",
    "es": {
     "what": "Respetar a quien ha pedido en su móvil u ordenador que las cosas se muevan menos.",
     "use": "Siempre que haya animaciones: a algunas personas el movimiento las marea de verdad."
    },
    "en": {
     "what": "Respecting people who have asked their phone or computer for less movement.",
     "use": "Whenever there are animations: movement makes some people properly dizzy."
    },
    "prompt": {
     "es": "Repasa este proyecto y respeta prefers-reduced-motion en todas las animaciones, las de CSS y las de JavaScript. Reducir NO es apagarlo todo y dejar la interfaz muerta: los cambios de opacidad y los fundidos cortos se quedan; lo que se quita es el desplazamiento grande, el parallax, el zoom y el giro, que son los que marean de verdad.",
     "en": "Go through this project and respect prefers-reduced-motion in every animation, CSS and JavaScript alike. Reducing is NOT killing everything and leaving a dead interface: opacity changes and short fades stay; what goes is large movement, parallax, zoom and spin, which are the ones that actually make people sick."
    },
    "vistoEn": {
     "sitio": "stripe.com",
     "url": "https://stripe.com",
     "prueba": "prefers-reduced-motion",
     "visto": "2026-08-21",
     "es": "ciento diez reglas que respetan a quien pide menos movimiento",
     "en": "a hundred and ten rules honoring reduced motion"
    }
   },
   {
    "name": "Progressive enhancement",
    "tag": "Método",
    "tagEn": "Method",
    "es": {
     "what": "Primero lo que tiene que funcionar siempre, y encima lo bonito.",
     "use": "Todo lo que no puede fallar: leer, pedir cita, comprar, enviar un formulario."
    },
    "en": {
     "what": "First what always has to work, and the nice part on top.",
     "use": "Everything that cannot fail: reading, booking, buying, sending a form."
    },
    "prompt": {
     "es": "Comprueba qué queda de esta página con el JavaScript desactivado y arregla lo que se caiga. El contenido y la navegación tienen que funcionar sin JavaScript; los efectos van encima. En concreto: nada de texto que solo exista tras montar, los enlaces son etiquetas <a> con su href de verdad y los formularios tienen action y method. Dime qué se rompía antes de tocarlo.",
     "en": "Check what is left of this page with JavaScript disabled and fix whatever falls over. Content and navigation must work without JavaScript; effects go on top. Specifically: no text that only exists after mounting, links are real <a> tags with a real href, and forms have action and method. Tell me what was broken before you touched it."
    },
    "vistoEn": {
     "sitio": "apple.com",
     "url": "https://www.apple.com",
     "prueba": "noscript",
     "visto": "2026-08-21",
     "es": "la página sigue diciendo algo con el JavaScript apagado",
     "en": "the page still says something with JavaScript off"
    }
   },
   {
    "name": "Responsive / mobile-first",
    "tag": "CSS",
    "es": {
     "what": "Una web que se coloca bien en cualquier pantalla, empezando por el móvil.",
     "use": "Todas las webs: quien abra el enlace de tu currículum lo hará muchas veces desde el móvil."
    },
    "en": {
     "what": "A site that fits any screen, starting with the phone.",
     "use": "Every site: whoever opens the link in your CV will often do it from a phone."
    },
    "prompt": {
     "es": "Pasa este CSS a mobile-first: los estilos base son los del móvil y las media queries solo añaden hacia arriba con min-width. Comprueba a 320px de ancho, que es donde se rompe todo, y que ningún bloque desborde en horizontal. Para las imágenes, srcset con varios tamaños y sizes: servir la de escritorio a un móvil es la forma más habitual de hundir el LCP.",
     "en": "Convert this CSS to mobile-first: base styles are the mobile ones and media queries only add upward with min-width. Test at 320px wide, which is where everything breaks, and make sure no block overflows horizontally. For images, srcset with several sizes plus sizes: serving the desktop one to a phone is the most common way to sink the LCP."
    },
    "vistoEn": {
     "sitio": "framer.com",
     "url": "https://www.framer.com",
     "prueba": "srcset",
     "visto": "2026-08-21",
     "es": "sirve una imagen distinta según el ancho de la pantalla",
     "en": "serves a different image depending on screen width"
    }
   },
   {
    "name": "Lazy loading",
    "tag": "loading=\"lazy\"",
    "es": {
     "what": "Las fotos se descargan cuando te acercas a ellas, en vez de todas al entrar.",
     "use": "Páginas con muchas imágenes. La primera, la que se ve al entrar, nunca."
    },
    "en": {
     "what": "Photos download as you get close to them, instead of all at once.",
     "use": "Pages with many images. Never the first one, the one you see on arrival."
    },
    "prompt": {
     "es": "Pon loading=\"lazy\" en las imágenes y los iframes de esta página, pero NO en los de la primera pantalla: la imagen principal cargada de forma perezosa retrasa el LCP, que es justo lo contrario de lo que se busca. Añade width y height a todas para que reserven su sitio, y decoding=\"async\" a las que no sean críticas.",
     "en": "Add loading=\"lazy\" to the images and iframes on this page, but NOT to the ones in the first viewport: lazy-loading the hero image delays the LCP, which is the opposite of the point. Give them all width and height so they reserve their space, and decoding=\"async\" on the non-critical ones."
    },
    "vistoEn": {
     "sitio": "clerk.com",
     "url": "https://clerk.com",
     "prueba": "loading=\"lazy\"",
     "visto": "2026-08-21",
     "es": "noventa y siete imágenes que esperan a hacer falta",
     "en": "ninety-seven images that wait until needed"
    }
   },
   {
    "name": "Debounce y throttle",
    "nameEn": "Debounce and throttle",
    "tag": "JS",
    "es": {
     "what": "Evitar que algo se ejecute cien veces mientras escribes o bajas por la página.",
     "use": "Un buscador que pregunta a un servidor, o algo que depende del scroll."
    },
    "en": {
     "what": "Stopping something from running a hundred times while you type or scroll.",
     "use": "A search box that asks a server, or anything that depends on scrolling."
    },
    "prompt": {
     "es": "Limita cuántas veces se ejecuta esto en un evento que dispara sin parar, y elige bien cuál de los dos: DEBOUNCE si solo importa el final (una búsqueda mientras se escribe, un resize); THROTTLE si hace falta ir viendo el progreso (scroll, movimiento del ratón). Y si es scroll o movimiento, lo que quieres casi seguro es requestAnimationFrame en vez de un temporizador.",
     "en": "Limit how often this runs on an event that fires constantly, and pick the right one: DEBOUNCE if only the end matters (a search-as-you-type, a resize); THROTTLE if you need to see the progress (scroll, pointer move). And if it is scroll or pointer, what you almost certainly want is requestAnimationFrame rather than a timer."
    }
   },
   {
    "name": "requestAnimationFrame",
    "tag": "JS",
    "es": {
     "what": "Hacer que una animación de JavaScript vaya al mismo ritmo que la pantalla.",
     "use": "Animaciones que calculas a mano, como algo que sigue al ratón. Para lo demás basta el CSS."
    },
    "en": {
     "what": "Making a JavaScript animation move at the same pace as the screen.",
     "use": "Animations you compute by hand, like something that follows the mouse. For the rest, CSS is enough."
    },
    "prompt": {
     "es": "Mueve esta animación a requestAnimationFrame, para que corra sincronizada con el refresco de la pantalla en vez de con un setInterval. Calcula el avance con el tiempo que llega en el callback y no con un incremento fijo, o irá al doble de velocidad en una pantalla de 120Hz. Cancela el bucle al desmontar con cancelAnimationFrame, que si no sigue corriendo invisible.",
     "en": "Move this animation to requestAnimationFrame, so it runs in sync with the screen refresh instead of a setInterval. Compute progress from the timestamp the callback receives, not a fixed increment, or it runs twice as fast on a 120Hz display. Cancel the loop on unmount with cancelAnimationFrame, otherwise it keeps running invisibly."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": "requestAnimationFrame",
     "visto": "2026-08-21",
     "es": "engancha sus animaciones al reloj del navegador",
     "en": "hooks its animations to the browser frame clock"
    }
   }
  ]
 },
 {
  "key": "cssmod",
  "color": "var(--tono-rosa)",
  "label": {
   "es": "CSS moderno",
   "en": "Modern CSS"
  },
  "items": [
   {
    "name": "Container queries",
    "tag": "@container",
    "es": {
     "what": "Una pieza que se coloca según el hueco que tiene, aunque la pantalla sea la misma.",
     "use": "Una tarjeta que a veces va en una columna estrecha y a veces a todo lo ancho."
    },
    "en": {
     "what": "A piece that arranges itself by the space it has, even on the same screen.",
     "use": "A card that sometimes sits in a narrow column and sometimes takes the full width."
    },
    "prompt": {
     "es": "Haz que este componente se adapte al ancho de SU CONTENEDOR y no al de la ventana, con container queries. Declara container-type: inline-size en el padre y usa @container en el hijo. Ojo con container-type: size, que exige alto explícito y colapsa el elemento; para casi todo lo que quieres, inline-size es el correcto.",
     "en": "Make this component adapt to the width of ITS CONTAINER rather than the viewport, with container queries. Declare container-type: inline-size on the parent and use @container on the child. Careful with container-type: size, which demands an explicit height and collapses the element; for almost everything you want, inline-size is the right one."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": "@container",
     "visto": "2026-08-21",
     "es": "su CSS lleva noventa y seis consultas de contenedor",
     "en": "its CSS carries ninety-six container queries"
    }
   },
   {
    "name": "Fluid typography",
    "tag": "clamp()",
    "es": {
     "what": "La letra crece poco a poco con la pantalla, sin saltos.",
     "use": "Titulares: el mismo tamaño no vale para un móvil y para un monitor."
    },
    "en": {
     "what": "Text that grows little by little with the screen, with no jumps.",
     "use": "Headlines: one size does not suit both a phone and a monitor."
    },
    "prompt": {
     "es": "Pasa esta escala tipográfica a tamaños fluidos con clamp(), para que crezca sola entre el móvil y el escritorio sin saltos por breakpoint. Usa una unidad relativa en la parte que escala (rem con vw) y no vw a secas, porque con vw puro el texto deja de responder al zoom del navegador y eso incumple accesibilidad. Comprueba que a 200% de zoom sigue creciendo.",
     "en": "Move this type scale to fluid sizes with clamp(), so it grows on its own between mobile and desktop with no breakpoint jumps. Use a relative unit in the scaling part (rem plus vw) rather than bare vw, because with pure vw the text stops responding to browser zoom, which fails accessibility. Check it still grows at 200% zoom."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": "clamp(",
     "visto": "2026-08-21",
     "es": "los tamaños se calculan con clamp, sin saltos",
     "en": "sizes are computed with clamp, no jumps"
    }
   },
   {
    "name": ":has()",
    "tag": "CSS",
    "es": {
     "what": "Cambiar el aspecto de una caja según lo que lleva dentro.",
     "use": "Una fila que se marca al tocar su casilla, o un formulario que avisa si falta algo."
    },
    "en": {
     "what": "Changing how a box looks depending on what is inside it.",
     "use": "A row that lights up when you tick its box, or a form that shows something is missing."
    },
    "prompt": {
     "es": "Usa :has() para estilar este elemento según lo que contiene, en vez de añadir una clase desde JavaScript. Sirve para el padre de un input inválido, la tarjeta que lleva imagen o el formulario con un campo enfocado. Dos avisos: :has() no es perezoso y un selector muy amplio se evalúa mucho, así que acótalo; y comprueba que sin soporte la página sigue siendo usable.",
     "en": "Use :has() to style this element based on what it contains, instead of adding a class from JavaScript. Good for the parent of an invalid input, the card that has an image, the form with a focused field. Two warnings: :has() is not lazy and a very broad selector gets evaluated a lot, so scope it; and check the page stays usable without support."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": ":has(",
     "visto": "2026-08-21",
     "es": "lo usa más de cien veces para reaccionar al hijo",
     "en": "used over a hundred times to react to a child"
    }
   },
   {
    "name": "Cascade layers",
    "tag": "@layer",
    "es": {
     "what": "Decidir qué reglas de CSS mandan sobre otras, por grupos y por escrito.",
     "use": "Cuando el CSS ya es grande, o cuando mezclas el tuyo con el de una librería."
    },
    "en": {
     "what": "Deciding which CSS rules win over others, in groups and in writing.",
     "use": "When the CSS has grown large, or when you mix yours with a library's."
    },
    "prompt": {
     "es": "Organiza este CSS en capas con @layer para acabar con la guerra de especificidad. Declara el orden de las capas UNA vez y al principio (reset, base, componentes, utilidades), porque ese orden es lo que manda y no dónde esté escrita cada regla. Y ten claro que lo que queda FUERA de toda capa gana a todo lo que está dentro, que es justo al revés de lo que parece.",
     "en": "Organize this CSS into layers with @layer to end the specificity war. Declare the layer order ONCE and up front (reset, base, components, utilities), because that order is what wins, not where each rule is written. And know that anything OUTSIDE every layer beats everything inside one, which is the opposite of what it looks like."
    },
    "vistoEn": {
     "sitio": "stripe.com",
     "url": "https://stripe.com",
     "prueba": "@layer",
     "visto": "2026-08-21",
     "es": "ordena su CSS en capas en vez de pelear con la especificidad",
     "en": "orders its CSS in layers instead of fighting specificity"
    }
   },
   {
    "name": "color-mix()",
    "tag": "CSS",
    "es": {
     "what": "Mezclar dos colores con una línea de CSS, sin abrir un programa de diseño.",
     "use": "Sacar de tu color principal el tono del botón pulsado o el de un fondo suave."
    },
    "en": {
     "what": "Mixing two colors with one line of CSS, without opening a design tool.",
     "use": "Getting the pressed button shade or a soft background out of your main color."
    },
    "prompt": {
     "es": "Genera estos tonos con color-mix() en vez de escribir cada hex a mano: el hover, el borde y el estado desactivado salen del color base mezclado con el fondo o con transparent. Trabaja en oklch y no en srgb, que en srgb las mezclas pasan por grises sucios. Al terminar comprueba el contraste, que un tono derivado puede quedarse por debajo de 4,5:1 sin que se note.",
     "en": "Generate these shades with color-mix() instead of hand-writing every hex: hover, border and disabled all come from the base color mixed with the background or with transparent. Work in oklch rather than srgb, because in srgb the mixes go through muddy greys. When you are done check the contrast: a derived shade can land under 4.5:1 without anyone noticing."
    },
    "vistoEn": {
     "sitio": "tailwindcss.com",
     "url": "https://tailwindcss.com",
     "prueba": "color-mix(",
     "visto": "2026-08-21",
     "es": "más de mil colores mezclados en su hoja de estilos",
     "en": "over a thousand mixed colors in its stylesheet"
    }
   },
   {
    "name": "Subgrid",
    "tag": "CSS grid",
    "es": {
     "what": "Que las partes de varias tarjetas queden a la misma altura aunque unas lleven más texto.",
     "use": "Una fila de tarjetas con título, texto y botón, como una tabla de precios."
    },
    "en": {
     "what": "Lining up the parts of several cards even when some have more text.",
     "use": "A row of cards with a title, text and a button, like a pricing table."
    },
    "prompt": {
     "es": "Alinea estas tarjetas entre sí con subgrid, para que sus títulos, textos y pies queden en la misma línea aunque tengan distinto contenido. La tarjeta declara grid-template-rows: subgrid y ocupa varias filas del padre con grid-row: span N. Es la forma de arreglarlo sin alturas fijas ni JavaScript midiendo, que es como se hacía antes y se rompía siempre.",
     "en": "Line these cards up with subgrid, so their titles, bodies and footers sit on the same lines even with different content. The card declares grid-template-rows: subgrid and spans several parent rows with grid-row: span N. This is how you fix it without fixed heights or JavaScript measuring, which is how it used to be done and always broke."
    },
    "vistoEn": {
     "sitio": "vercel.com",
     "url": "https://vercel.com",
     "prueba": "subgrid",
     "visto": "2026-08-21",
     "es": "rejillas hijas alineadas con la de su padre",
     "en": "child grids lining up with their parent"
    }
   },
   {
    "name": "Logical properties",
    "tag": "CSS",
    "es": {
     "what": "Decir «al empezar la línea» en vez de «a la izquierda», para que valga en cualquier idioma.",
     "use": "Una web que se va a traducir a idiomas que se escriben de derecha a izquierda, como el árabe."
    },
    "en": {
     "what": "Saying \"at the start of the line\" instead of \"on the left\", so it works in any language.",
     "use": "A site that will be translated into languages written right to left, like Arabic."
    },
    "prompt": {
     "es": "Cambia en este CSS las propiedades físicas por las lógicas: margin-inline en vez de margin-left y margin-right, padding-block en vez de top y bottom, inset-inline-start en vez de left. Con eso la maquetación se da la vuelta sola en árabe o hebreo sin escribir una regla aparte. Empieza por los espaciados y los bordes, que es donde está el noventa por ciento.",
     "en": "Swap the physical properties in this CSS for logical ones: margin-inline instead of margin-left and margin-right, padding-block instead of top and bottom, inset-inline-start instead of left. With that the layout flips itself for Arabic or Hebrew with no separate rules. Start with spacing and borders, which is where ninety percent of it lives."
    },
    "vistoEn": {
     "sitio": "stripe.com",
     "url": "https://stripe.com",
     "prueba": "margin-inline",
     "visto": "2026-08-21",
     "es": "márgenes en lógico, para que el sitio pueda girar de dirección",
     "en": "logical margins, so the site can flip direction"
    }
   }
  ]
 }
]
