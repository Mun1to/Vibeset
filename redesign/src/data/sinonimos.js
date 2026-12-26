// Cómo lo llama quien no sabe cómo se llama.
//
// Cada grupo son frases que alguien escribiría y las fichas que le sirven, de la que más a
// la que menos. Se escriben en los dos idiomas a la vez, porque quien programa en español
// busca «navbar» y «popup», y se comparan sin tildes, sin mayúsculas y sin las palabras
// que no dicen nada («de», «para», «quiero»): basta con lo que importa de cada frase.
//
// `falta: true` cuando el catálogo no tiene esa pieza y lo de la lista es lo más cercano.
// El buscador lo dice antes de enseñarlo, para que nadie crea que ha encontrado otra cosa.
//
// Las fichas van como `sección/clave`, igual que en el índice de `buscador.js`.
// `pnpm buscador` avisa si alguna deja de existir.
export const SINONIMOS = [
  // Piezas de una página
  {
    dicen: ['acordeón', 'pregunta que se abre al pulsar', 'preguntas frecuentes', 'preguntas y respuestas', 'faq', 'accordion', 'question that opens when you click', 'questions and answers'],
    lleva: ['components/acordeonFaq'],
  },
  {
    dicen: ['desplegable', 'eso que se despliega', 'que se abre y se cierra', 'plegable', 'dropdown', 'collapsible', 'expandable', 'show more'],
    lleva: ['components/acordeonFaq', 'components/menuRamas'],
  },
  {
    dicen: ['menú desplegable', 'submenú', 'menú lateral', 'barra lateral', 'menú con grupos', 'dropdown menu', 'sidebar', 'side menu', 'nested menu', 'tree', 'árbol'],
    lleva: ['components/menuRamas', 'components/headerPildora'],
  },
  {
    dicen: ['menú', 'barra de arriba', 'cabecera', 'navegación', 'menú de navegación', 'navbar', 'header', 'top bar', 'nav', 'navigation'],
    lleva: ['components/headerPildora', 'components/menuRamas', 'concepts/sticky-pin'],
  },
  {
    dicen: ['menú hamburguesa', 'las tres rayitas', 'menú del móvil', 'hamburguesa', 'hamburger menu', 'hamburger', 'mobile menu', 'three lines'],
    lleva: ['components/menuRamas', 'components/headerPildora'],
    falta: true,
  },
  {
    dicen: ['ventana emergente', 'ventana que sale encima', 'cuadro de diálogo', 'aviso que sale', 'popup', 'pop up', 'modal', 'dialog', 'overlay', 'lightbox'],
    lleva: ['resources/shadcn/ui', 'resources/Radix UI', 'resources/daisyUI'],
    falta: true,
  },
  {
    dicen: ['globo de ayuda', 'texto al pasar el ratón', 'tooltip', 'popover', 'hint'],
    lleva: ['resources/Radix UI', 'resources/shadcn/ui'],
    falta: true,
  },
  {
    dicen: ['notificación', 'aviso de guardado', 'mensaje que aparece y se va', 'toast', 'snackbar', 'notification', 'alert'],
    lleva: ['resources/shadcn/ui', 'resources/daisyUI'],
    falta: true,
  },
  {
    dicen: ['carrusel', 'pasar fotos', 'galería de fotos', 'galería de imágenes', 'galería', 'diapositivas', 'carousel', 'slider', 'slideshow', 'photo gallery', 'image gallery', 'gallery', 'swipe'],
    lleva: ['concepts/scroll-snap', 'components/galeriaPaneles', 'components/cintaLogos'],
  },
  {
    dicen: ['formulario', 'formulario de contacto', 'contacto', 'campos', 'campo de texto', 'validar', 'form', 'contact form', 'contact', 'input', 'text field', 'validation'],
    lleva: ['resources/HyperUI', 'resources/shadcn/ui', 'skills/accesibilidad'],
    falta: true,
  },
  {
    dicen: ['login', 'iniciar sesión', 'registro', 'registrarse', 'usuarios', 'cuentas de usuario', 'entrar con contraseña', 'autenticación', 'sign in', 'log in', 'sign up', 'register', 'user accounts', 'authentication', 'auth'],
    lleva: ['resources/shadcn blocks', 'skills/securo', 'components/codigoCasillas'],
    falta: true,
  },
  {
    dicen: ['código que llega por sms', 'código de verificación', 'código en casillas', 'doble factor', 'verificación en dos pasos', 'otp', '2fa', 'verification code', 'one time code', 'pin'],
    lleva: ['components/codigoCasillas'],
  },
  {
    dicen: ['botón', 'botones', 'botón bonito', 'button', 'cta', 'nice button'],
    lleva: ['components/botonCristal', 'components/botonMantener', 'components/botonMecha', 'components/colorDepth', 'resources/CSS Buttons', 'resources/Uiverse'],
  },
  {
    dicen: ['confirmar antes de borrar', '¿seguro?', 'borrar', 'confirmar', 'deshacer', 'evitar borrar sin querer', 'are you sure', 'delete', 'confirm', 'undo'],
    lleva: ['components/botonMantener', 'components/deslizaConfirma', 'components/botonMecha'],
  },
  {
    dicen: ['interruptor', 'pestañas', 'cambiar de vista', 'selector', 'elegir entre opciones', 'mes o semana', 'toggle', 'switch', 'tabs', 'segmented control', 'radio buttons'],
    lleva: ['components/selectorGoma', 'components/headerPildora'],
  },
  {
    dicen: ['cargando', 'pantalla de carga', 'ruedita de carga', 'espera', 'loading', 'loader', 'spinner', 'loading screen', 'placeholder'],
    lleva: ['concepts/skeleton-loaders', 'components/lineaPensando', 'concepts/preloader'],
  },
  {
    dicen: ['barra de progreso', 'progreso', 'pasos', 'cuánto falta', 'progress bar', 'progress', 'steps', 'stepper'],
    lleva: ['components/marcaEstado', 'components/lineaPensando'],
  },
  {
    dicen: ['me gusta', 'corazón', 'favoritos', 'like', 'like button', 'heart', 'favorite'],
    lleva: ['components/corazonLatido'],
  },
  {
    dicen: ['estrellas', 'valoración', 'reseñas', 'opiniones', 'puntuar', 'votar', 'stars', 'rating', 'reviews', 'vote'],
    lleva: ['components/notaAsoma'],
  },
  {
    dicen: ['tarjeta', 'tarjetas', 'ficha de producto', 'card', 'cards', 'product card'],
    lleva: ['components/tarjetaHolo', 'components/cartaMetal', 'resources/HyperUI', 'resources/Flowbite'],
  },
  {
    dicen: ['tabla', 'tablas', 'gráfico', 'gráficas', 'dashboard', 'panel de administración', 'panel de control', 'table', 'chart', 'graph', 'admin panel'],
    lleva: ['resources/shadcn/ui', 'resources/Flowbite'],
    falta: true,
  },
  {
    dicen: ['contador', 'número que sube', 'números que suben', 'cifras', 'estadísticas', 'counter', 'count up', 'animated number', 'numbers going up', 'stats'],
    lleva: ['components/contadorSube'],
  },
  {
    dicen: ['logos de clientes', 'logos que se mueven', 'empresas que confían', 'marcas', 'texto que pasa', 'client logos', 'logo strip', 'moving logos', 'trusted by', 'ticker'],
    lleva: ['components/cintaLogos', 'concepts/marquee'],
  },
  {
    dicen: ['texto animado', 'título animado', 'letras animadas', 'texto que brilla', 'letras que brillan', 'efecto de texto', 'animated text', 'text animation', 'text effect', 'shiny text', 'glowing text'],
    lleva: ['components/textoDestello', 'concepts/kinetic-typography', 'components/focoPalabras', 'components/chromaGlow'],
  },
  {
    dicen: ['fondo', 'fondo animado', 'fondo bonito', 'fondo que se mueve', 'background', 'animated background', 'hero background'],
    lleva: ['components/curvasNivel', 'components/ondasPuntos', 'concepts/aurora-mesh-gradient', 'components/hazLaser', 'resources/fffuel'],
  },
  {
    dicen: ['degradado', 'mezcla de colores', 'gradient', 'color blend'],
    lleva: ['concepts/aurora-mesh-gradient', 'resources/CSS Gradient', 'resources/uiGradients'],
  },
  {
    dicen: ['algo que siga al ratón', 'seguir el ratón', 'efecto del ratón', 'puntero', 'ratón', 'cambiar el cursor', 'follow the mouse', 'mouse effect', 'mouse', 'pointer', 'custom cursor'],
    lleva: ['concepts/custom-cursor-lerp', 'components/miraCursor', 'components/bubble', 'concepts/spotlight-glow'],
  },
  {
    dicen: ['cristal', 'efecto cristal', 'vidrio', 'fondo borroso', 'desenfoque', 'glass', 'glass effect', 'blur', 'frosted glass'],
    lleva: ['concepts/glassmorphism', 'components/botonCristal', 'components/bubble'],
  },
  {
    dicen: ['sombra', 'relieve', 'sombras', 'shadow', 'shadows', 'soft shadow'],
    lleva: ['resources/Shadow Palette', 'concepts/neumorphism', 'components/emboss'],
  },
  {
    dicen: ['3d', 'profundidad', 'efecto 3d', 'objeto 3d', 'tarjeta que se inclina', 'depth', '3d effect', '3d object'],
    lleva: ['concepts/tilt-3d', 'components/dithered', 'components/asciiObject', 'resources/Three.js'],
  },
  {
    dicen: ['calendario', 'elegir una fecha', 'fecha', 'reservar', 'reservas', 'calendar', 'date picker', 'booking'],
    lleva: ['resources/shadcn/ui', 'resources/Flowbite'],
    falta: true,
  },
  {
    dicen: ['barra de búsqueda', 'buscador', 'filtros', 'filtrar', 'casilla', 'paginación', 'migas de pan', 'avatar', 'search bar', 'search box', 'filters', 'checkbox', 'pagination', 'breadcrumbs'],
    lleva: ['resources/shadcn/ui', 'resources/Flowbite', 'resources/HyperUI'],
    falta: true,
  },
  {
    dicen: ['pie de página', 'footer', 'página de precios', 'tabla de precios', 'precios de los planes', 'pricing table', 'pricing page', 'testimonios', 'testimonials'],
    lleva: ['resources/HyperUI', 'resources/Flowbite', 'resources/shadcn blocks'],
    falta: true,
  },

  // Cómo se comporta
  {
    dicen: ['animación al bajar', 'aparecer al bajar', 'que aparezca al bajar', 'animar con el scroll', 'efectos al hacer scroll', 'animación', 'animaciones', 'animar', 'scroll animation', 'animate on scroll', 'appear on scroll', 'fade in', 'animation'],
    lleva: ['concepts/scroll-reveal', 'skills/animar-scroll', 'concepts/scroll-driven-animations', 'concepts/micro-interactions'],
  },
  {
    dicen: ['fondo que va más despacio', 'capas que se mueven', 'sensación de profundidad al bajar', 'parallax', 'layers moving', 'depth on scroll'],
    lleva: ['concepts/parallax', 'components/matrioska'],
  },
  {
    dicen: ['menú que se queda fijo', 'que se quede arriba al bajar', 'cabecera fija', 'fijo arriba', 'sticky header', 'fixed header', 'stay on top', 'stick to the top'],
    lleva: ['concepts/sticky-pin'],
  },
  {
    dicen: ['cambio de página', 'transición entre páginas', 'pasar de una página a otra', 'page transition', 'transition between pages'],
    lleva: ['concepts/page-transitions', 'concepts/view-transitions'],
  },
  {
    dicen: ['modo oscuro', 'modo noche', 'tema oscuro', 'modo claro y oscuro', 'dark mode', 'night mode', 'dark theme', 'light and dark'],
    lleva: ['skills/tema-sin-parpadeo', 'skills/smart-defaults'],
  },
  {
    dicen: ['que se vea bien en el móvil', 'móvil', 'se sale de la pantalla', 'se ve mal en el móvil', 'adaptar al móvil', 'adaptable', 'responsive', 'mobile', 'phone', 'overflows on mobile', 'looks bad on mobile', 'fit the screen'],
    lleva: ['concepts/responsive-mobile-first', 'skills/revisar-responsive', 'concepts/container-queries'],
  },
  {
    dicen: ['va lento', 'va lenta', 'tarda en cargar', 'velocidad', 'rendimiento', 'optimizar', 'que cargue más rápido', 'imágenes que tardan', 'slow', 'performance', 'speed', 'faster', 'load fast', 'slow images', 'optimize'],
    lleva: ['concepts/core-web-vitals', 'concepts/lazy-loading', 'concepts/animate-transform-opacity'],
  },
  {
    dicen: ['accesibilidad', 'lector de pantalla', 'que se use con el teclado', 'contraste', 'no se lee bien', 'que se lea bien', 'letra pequeña', 'accessibility', 'a11y', 'screen reader', 'keyboard navigation', 'contrast', 'hard to read', 'easy to read', 'small text'],
    lleva: ['skills/accesibilidad', 'consejos/contraste-antes-que-color', 'resources/WAVE'],
  },
  {
    dicen: ['idiomas', 'traducir la web', 'web en dos idiomas', 'languages switch', 'translate', 'translation', 'multilingual', 'i18n'],
    lleva: ['skills/smart-defaults', 'skills/siteindex'],
  },

  // Diseño
  {
    dicen: ['letra', 'letras', 'tipografía', 'fuente', 'fuentes', 'tipo de letra', 'font', 'fonts', 'typeface', 'typography'],
    lleva: ['resources/Google Fonts', 'resources/Fontpair', 'concepts/fluid-typography'],
  },
  {
    dicen: ['colores', 'paleta', 'paleta de colores', 'qué colores uso', 'combinar colores', 'colors', 'palette', 'color palette', 'color scheme'],
    lleva: ['resources/Realtime Colors', 'resources/Coolors', 'resources/Color Hunt', 'consejos/contraste-antes-que-color'],
  },
  {
    dicen: ['iconos', 'icono', 'dibujitos', 'icons', 'icon'],
    lleva: ['resources/Lucide', 'resources/Heroicons', 'resources/Tabler Icons'],
  },
  {
    dicen: ['fotos gratis', 'fotos', 'imágenes', 'imágenes gratis', 'ilustraciones', 'dibujos', 'free photos', 'photos', 'images', 'stock photos', 'illustrations'],
    lleva: ['resources/Unsplash', 'resources/Pexels', 'resources/unDraw'],
  },
  {
    dicen: ['pasar un vídeo a gif', 'gif', 'vídeo', 'video to gif', 'video'],
    lleva: ['resources/Ezgif', 'resources/LottieFiles'],
  },
  {
    dicen: ['inspiración', 'ideas de diseño', 'ejemplos de webs', 'webs bonitas', 'inspiration', 'design ideas', 'website examples', 'nice websites'],
    lleva: ['resources/Saaspo', 'resources/Awwwards', 'resources/Dribbble'],
  },
  {
    dicen: ['plantilla', 'plantillas', 'secciones hechas', 'web ya hecha', 'template', 'templates', 'ready made sections', 'blocks'],
    lleva: ['resources/HyperUI', 'resources/Flowbite', 'resources/Cruip', 'resources/shadcn blocks'],
  },
  {
    dicen: ['que no parezca hecha con ia', 'que no parezca de plantilla', 'parece genérica', 'se ve cutre', 'mejorar el diseño', 'does not look ai made', 'does not look like a template', 'looks generic', 'make it look better', 'better design'],
    lleva: ['guia/not-a-template', 'skills/frontlaxweb', 'components/galeriaPaneles', 'concepts/parallax', 'components/cartaMetal', 'components/textoDestello', 'concepts/kinetic-typography', 'resources/Saaspo'],
  },

  // Tareas
  {
    dicen: ['subir mi web', 'publicar', 'publicar mi web', 'poner mi web en internet', 'que la vea la gente', 'alojamiento', 'hosting', 'dominio', 'github pages', 'desplegar', 'compartir mi web', 'deploy', 'publish', 'put my site online', 'host my website', 'ship', 'go live', 'domain', 'share my site'],
    lleva: ['guia/first-link', 'guia/glossary#deploy'],
  },
  {
    dicen: ['primer proyecto', 'por dónde empiezo', 'empezar', 'no sé qué hacer', 'qué hago primero', 'soy nuevo', 'hacer una web', 'crear una web', 'mi web', 'página personal', 'página web', 'first project', 'where do i start', 'getting started', 'beginner', 'build a website', 'personal website', 'my first site'],
    lleva: ['guia/first-link', 'guia/first-agent', 'consejos/proyecto-que-te-importe'],
  },
  {
    dicen: ['portfolio', 'portafolio', 'currículum', 'cv', 'enseñar mis proyectos', 'resume', 'show my work'],
    lleva: ['guia/first-link', 'guia/show-your-project'],
  },
  {
    dicen: ['entrevista', 'entrevista de trabajo', 'buscar trabajo', 'primer trabajo', 'enseñar un proyecto', 'interview', 'job interview', 'first job', 'junior job', 'talk about my project'],
    lleva: ['guia/show-your-project', 'guia/check', 'consejos/explicalo-en-voz-alta'],
  },
  {
    dicen: ['revisar código', 'revisar lo que me ha dado', 'saber si está bien', 'comprobar', 'funciona de verdad', 'entender el código', 'review code', 'check the code', 'is it right', 'does it work', 'understand the code'],
    lleva: ['guia/check', 'skills/revisar-codigo', 'skills/pruebas-que-importan'],
  },
  {
    dicen: ['error', 'errores', 'no funciona', 'no va', 'falla', 'fallo', 'se ha roto', 'bug', 'depurar', 'me da error', 'not working', 'it broke', 'broken', 'debug', 'fix'],
    lleva: ['skills/depurar-de-raiz', 'guia/check', 'consejos/error-entero', 'consejos/reproduce-primero'],
  },
  {
    dicen: ['siempre falla lo mismo', 'no me hace caso', 'repite el mismo error', 'da vueltas', 'keeps failing', 'does not listen', 'going in circles', 'same mistake'],
    lleva: ['consejos/tres-intentos', 'consejos/contexto-corto', 'guia/your-rules'],
  },
  {
    dicen: ['git', 'github', 'control de versiones', 'guardar cambios', 'volver atrás', 'recuperar lo de antes', 'version control', 'save changes', 'go back', 'undo changes'],
    lleva: ['guia/glossary#git', 'skills/commit-limpio', 'consejos/commitea-antes-de-probar'],
  },
  {
    dicen: ['seguridad', 'hackear', 'que no me hackeen', 'agujeros de seguridad', 'proteger', 'security', 'hacked', 'vulnerability', 'secure', 'protect'],
    lleva: ['skills/securo', 'guia/four-holes', 'consejos/nada-de-secretos'],
  },
  {
    dicen: ['contraseña', 'clave', 'api key', 'dónde guardo la clave', 'secretos', 'password', 'secret', 'env file', 'where do i put my key'],
    lleva: ['guia/glossary#api-key', 'skills/securo', 'consejos/nada-de-secretos'],
  },
  {
    dicen: ['pagos', 'cobrar', 'tienda', 'tienda online', 'carrito', 'pasarela de pago', 'stripe', 'payments', 'online store', 'shop', 'cart', 'checkout'],
    lleva: ['skills/galsas', 'skills/securo'],
    falta: true,
  },
  {
    dicen: ['base de datos', 'guardar datos', 'servidor', 'backend', 'database', 'save data', 'server'],
    lleva: ['languages/SQL', 'guia/glossary#api', 'skills/securo'],
    falta: true,
  },
  {
    dicen: ['chatbot', 'chat con ia', 'poner ia en mi web', 'ai chat', 'add ai to my site'],
    lleva: ['components/lineaPensando', 'resources/AI Hero', 'guia/glossary#api-key'],
    falta: true,
  },
  {
    dicen: ['app de móvil', 'aplicación de móvil', 'aplicación móvil', 'android', 'iphone', 'ios', 'mobile app', 'phone app'],
    lleva: ['languages/Kotlin', 'languages/Swift', 'languages/Dart'],
  },
  {
    dicen: ['juego', 'videojuego', 'hacer un juego', 'game', 'video game', 'make a game'],
    lleva: ['languages/GDScript', 'languages/C#', 'languages/Lua'],
  },
  {
    dicen: ['salir en google', 'aparecer en google', 'posicionar', 'que me encuentren', 'seo', 'show up on google', 'rank', 'be found'],
    lleva: ['skills/siteindex', 'concepts/core-web-vitals'],
  },
  {
    dicen: ['mis correos van a spam', 'spam', 'correo', 'emails go to spam', 'email'],
    lleva: ['resources/MXToolbox Email Health', 'resources/Spamhaus'],
  },
  {
    dicen: ['aviso legal', 'cookies', 'privacidad', 'protección de datos', 'licencia', 'es legal', 'legal notice', 'privacy', 'gdpr', 'license', 'is it legal'],
    lleva: ['skills/galsas'],
  },
  {
    dicen: ['pruebas', 'hacer tests', 'tests', 'testing', 'test'],
    lleva: ['skills/pruebas-que-importan', 'consejos/deberia-funcionar'],
  },
  {
    dicen: ['documentar', 'documentación', 'explicar mi proyecto', 'readme', 'documentation', 'docs'],
    lleva: ['skills/readme-vivo'],
  },
  {
    dicen: ['ordenar el código', 'limpiar el código', 'código desordenado', 'refactorizar', 'clean up code', 'messy code', 'refactor'],
    lleva: ['skills/refactor-seguro', 'consejos/borrar-es-avanzar'],
  },

  // Agentes
  {
    dicen: ['agente', 'qué es un agente', 'agente de ia', 'ia', 'inteligencia artificial', 'agent', 'what is an agent', 'ai agent', 'ai', 'artificial intelligence'],
    lleva: ['guia/glossary#agent', 'guia/first-agent', 'resources/Claude Code', 'resources/Grok Build'],
  },
  {
    dicen: ['con qué programo', 'qué programa uso', 'editor', 'editor de código', 'dónde escribo el código', 'vs code', 'ide', 'code editor', 'which tool should i use'],
    lleva: ['guia/first-agent', 'resources/Grok Build', 'resources/GitHub Copilot', 'resources/Claude Code'],
  },
  {
    dicen: ['cómo pedir', 'cómo le pido', 'escribir un buen prompt', 'mejorar el prompt', 'prompt', 'prompts', 'how to ask', 'write a good prompt', 'better prompts'],
    lleva: ['guia/glossary#prompt', 'guia/first-link', 'consejos/cuentale-el-porque', 'consejos/no-tocar', 'skills/plan-antes-de-codigo'],
  },
  {
    dicen: ['agents.md', 'claude.md', 'reglas', 'normas', 'mis normas', 'instrucciones', 'se le olvida', 'que se acuerde', 'rules', 'cursor rules', 'instructions', 'it forgets', 'make it remember', 'memory'],
    lleva: ['guia/your-rules', 'guia/glossary#agents-md', 'consejos/contexto-corto'],
  },
  {
    dicen: ['mcp', 'conectar herramientas', 'servidor mcp', 'conectar con mi agente', 'connect tools', 'mcp server'],
    lleva: ['guia/what-is-mcp', 'guia/glossary#mcp'],
  },
  {
    dicen: ['se lo inventa', 'miente', 'dice que funciona y no', 'makes things up', 'it lies', 'says it works but it does not'],
    lleva: ['guia/glossary#hallucination', 'consejos/no-le-creas-el-arreglado', 'consejos/pide-la-salida'],
  },
  {
    dicen: ['gratis', 'sin pagar', 'cuánto cuesta', 'es gratis', 'free', 'without paying', 'how much does it cost', 'is it free'],
    lleva: ['guia/first-link', 'guia/first-agent', 'resources/Libros gratis'],
  },
  {
    dicen: ['aprender a programar', 'aprender', 'curso', 'cursos', 'tutorial', 'tutoriales', 'learn to code', 'learn', 'course', 'courses', 'tutorials'],
    lleva: ['guia/first-link', 'resources/MDN Web Docs', 'resources/JSCamp', 'consejos/tutorial-que-no-acaba'],
  },
  {
    dicen: ['qué lenguaje aprendo', 'qué lenguaje uso', 'mejor lenguaje', 'which language should i learn', 'best language'],
    lleva: ['languages/JavaScript', 'languages/Python', 'consejos/saltar-de-lenguaje'],
  },
]
