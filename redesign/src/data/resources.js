// El catálogo de recursos. Nació volcado del index.html vanilla, pero desde el
// 2026-08-20 se edita a mano aquí: ese HTML ya no se sirve y no es la fuente.
// El orden de los grupos es el que se ve en pantalla.

// Las cinco para empezar: todas gratis y sin cuenta, y con lo que vas a hacer en cada una.
export const PRIMERAS = [
  { web: 'MDN Web Docs', es: 'Para mirar cómo se hace algo. Es la chuleta de toda la web, y está en español.', en: 'For looking up how something is done. The reference for the whole web.' },
  { web: 'Realtime Colors', es: 'Para elegir colores y letra viéndolos puestos.', en: 'For picking colors and fonts while seeing them in place.' },
  { web: 'Lucide', es: 'Para los iconos de cualquier proyecto.', en: 'For the icons in any project.' },
  { web: 'HyperUI', es: 'Para copiar una pieza ya hecha.', en: 'For copying a piece that is already made.' },
  { web: 'PageSpeed Insights', es: 'Para saber qué va lento en tu web.', en: 'For finding out what is slow on your site.' },
]

export const RESOURCES = [
 {
  "key": "ai",
  "dot": "var(--tono-violeta)",
  "label": {
   "es": "Generadores de UI con IA",
   "en": "AI UI generators"
  },
  "items": [
   {
    "name": "21st.dev",
    "url": "https://21st.dev",
    "es": "Componentes y pantallas reales para tu agente",
    "en": "Components and real screens for your agent",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "v0",
    "url": "https://v0.app",
    "es": "Genera interfaces desde un prompt (Vercel)",
    "en": "Generate UIs from a prompt (Vercel)",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "bolt.new",
    "url": "https://bolt.new",
    "es": "Crea apps full-stack con IA",
    "en": "Build full-stack apps with AI",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "Lovable",
    "url": "https://lovable.dev",
    "es": "Apps web completas desde texto",
    "en": "Full web apps from text",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "Framer AI",
    "url": "https://www.framer.com",
    "es": "Webs con diseño asistido por IA",
    "en": "Websites with AI-assisted design",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "Relume",
    "url": "https://www.relume.ai",
    "es": "Webs de marketing sencillas hechas con IA",
    "en": "Simple marketing sites built with AI",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "Refero Styles",
    "url": "https://styles.refero.design",
    "es": "Sistemas de diseño de webs reales, en formato que lee tu agente",
    "en": "Design systems from real products, in a format your agent reads",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "agente",
  "dot": "var(--tono-verde)",
  "label": {
   "es": "Herramientas de agente",
   "en": "Agent tooling"
  },
  "items": [
   {
    "name": "autoskills",
    "url": "https://autoskills.sh",
    "es": "Mira tu proyecto, ve con qué está hecho e instala las skills que le pegan",
    "en": "Reads your project, sees what it is built with and installs the skills that fit",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Claude Code",
    "url": "https://claude.com/product/claude-code",
    "es": "El agente de Anthropic en tu terminal: lee el proyecto entero y edita los archivos",
    "en": "Anthropic's agent in your terminal: reads the whole project and edits the files",
    "dinero": "pago",
    "cuenta": true
   },
   {
    "name": "Grok Build",
    "url": "https://grok.com/product/build",
    "es": "Antes Cursor: editor de código con el agente dentro",
    "en": "Formerly Cursor: code editor with the agent built in",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "GitHub Copilot",
    "url": "https://github.com/features/copilot",
    "es": "El agente que se mete dentro del VS Code que ya tienes",
    "en": "The agent that plugs into the VS Code you already have",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "Cline",
    "url": "https://cline.bot",
    "es": "Agente libre para VS Code: el modelo lo pones tú",
    "en": "Open source VS Code agent: you bring the model",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Aider",
    "url": "https://aider.chat",
    "es": "Agente de terminal que trabaja sobre tu repositorio y commitea solo",
    "en": "Terminal agent that works on your repo and commits by itself",
    "dinero": "parte",
    "cuenta": false
   }
  ]
 },
 {
  "key": "blocks",
  "dot": "var(--tono-indigo)",
  "label": {
   "es": "Secciones y bloques",
   "en": "Sections & blocks"
  },
  "items": [
   {
    "name": "shadcn blocks",
    "url": "https://ui.shadcn.com/blocks",
    "es": "Secciones y pantallas para copiar en React",
    "en": "React sections and screens to copy",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Magic UI",
    "url": "https://magicui.design",
    "es": "Componentes animados para landings",
    "en": "Animated components for landings",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Aceternity UI",
    "url": "https://ui.aceternity.com",
    "es": "Efectos y secciones llamativas",
    "en": "Flashy effects & sections",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "React Bits",
    "url": "https://www.reactbits.dev",
    "es": "Animaciones y componentes React",
    "en": "React animations & components",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Preline",
    "url": "https://preline.co",
    "es": "Bloques Tailwind listos",
    "en": "Ready-made Tailwind blocks",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Flowbite",
    "url": "https://flowbite.com",
    "es": "Componentes y secciones Tailwind",
    "en": "Tailwind components & sections",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Cruip",
    "url": "https://cruip.com",
    "es": "Plantillas de landing modernas",
    "en": "Modern landing templates",
    "dinero": "parte",
    "cuenta": false
   }
  ]
 },
 {
  "key": "css",
  "dot": "var(--tono-cian)",
  "label": {
   "es": "Frameworks CSS",
   "en": "CSS frameworks"
  },
  "items": [
   {
    "name": "Tailwind CSS",
    "url": "https://tailwindcss.com",
    "es": "CSS utilitario, el estándar actual",
    "en": "Utility-first CSS, today's standard",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Bootstrap",
    "url": "https://getbootstrap.com",
    "es": "Componentes y grid clásicos",
    "en": "Classic components & grid",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Bulma",
    "url": "https://bulma.io",
    "es": "Framework CSS basado en Flexbox",
    "en": "Flexbox-based CSS framework",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Pico.css",
    "url": "https://picocss.com",
    "es": "CSS mínimo sin clases, ya sin mantenimiento",
    "en": "Minimal classless CSS, no longer maintained",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Open Props",
    "url": "https://open-props.style",
    "es": "Variables CSS listas para usar",
    "en": "Ready-to-use CSS variables",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "ui",
  "dot": "var(--tono-azul)",
  "label": {
   "es": "Componentes y librerías UI",
   "en": "UI components"
  },
  "items": [
   {
    "name": "shadcn/ui",
    "url": "https://ui.shadcn.com",
    "es": "Componentes copia-pega (React)",
    "en": "Copy-paste components (React)",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "daisyUI",
    "url": "https://daisyui.com",
    "es": "Componentes para Tailwind",
    "en": "Components for Tailwind",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Material UI",
    "url": "https://mui.com",
    "es": "Material Design en React",
    "en": "Material Design for React",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Radix UI",
    "url": "https://www.radix-ui.com",
    "es": "Primitivas accesibles sin estilo",
    "en": "Unstyled accessible primitives",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "HyperUI",
    "url": "https://www.hyperui.dev",
    "es": "Componentes Tailwind gratis",
    "en": "Free Tailwind components",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Unlumen UI",
    "url": "https://ui.unlumen.com",
    "es": "Componentes React con documentación y primitivas",
    "en": "React components with docs and primitives",
    "dinero": "parte",
    "cuenta": false
   }
  ]
 },
 {
  "key": "buttons",
  "dot": "var(--tono-rosa)",
  "label": {
   "es": "Botones y efectos",
   "en": "Buttons & effects"
  },
  "items": [
   {
    "name": "Uiverse",
    "url": "https://uiverse.io",
    "es": "Botones y efectos de la comunidad",
    "en": "Community buttons & effects",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "CSS Buttons",
    "url": "https://getcssscan.com/css-buttons-examples",
    "es": "Botones CSS listos para copiar",
    "en": "Ready-to-copy CSS buttons",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Animista",
    "url": "https://animista.net",
    "es": "Generador de animaciones CSS",
    "en": "CSS animation generator",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Hover.css",
    "url": "https://ianlunn.github.io/Hover/",
    "es": "Efectos hover; de pago si tu web es comercial",
    "en": "Hover effects; paid for commercial use",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Neumorphism.io",
    "url": "https://neumorphism.io",
    "es": "Generador de sombras suaves",
    "en": "Soft shadow generator",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "anim",
  "dot": "var(--tono-esmeralda)",
  "label": {
   "es": "Animación y movimiento",
   "en": "Animation & motion"
  },
  "items": [
   {
    "name": "GSAP",
    "url": "https://gsap.com",
    "es": "Animaciones JS profesionales",
    "en": "Pro JS animations",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Motion",
    "url": "https://motion.dev",
    "es": "Animaciones para React y JavaScript",
    "en": "Animations for React and JavaScript",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Animate.css",
    "url": "https://animate.style",
    "es": "Animaciones CSS listas",
    "en": "Ready CSS animations",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Tailwind Animations",
    "url": "https://tailwind-animations.com",
    "es": "Animaciones listas como clases de Tailwind, sin configurar nada",
    "en": "Ready-made animations as Tailwind classes, zero config",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "AOS",
    "url": "https://michalsnik.github.io/aos/",
    "es": "Animar al hacer scroll",
    "en": "Animate on scroll",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "LottieFiles",
    "url": "https://lottiefiles.com",
    "es": "Animaciones vectoriales JSON",
    "en": "JSON vector animations",
    "dinero": "parte",
    "cuenta": true
   },
   {
    "name": "Three.js",
    "url": "https://threejs.org",
    "es": "Gráficos y 3D en la web",
    "en": "Web graphics & 3D",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Ezgif",
    "url": "https://ezgif.com/video-to-jpg",
    "es": "Parte un vídeo en fotogramas para animarlo con el scroll",
    "en": "Splits a video into frames to scrub it with scroll",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "icons",
  "dot": "var(--tono-naranja)",
  "label": {
   "es": "Iconos",
   "en": "Icons"
  },
  "items": [
   {
    "name": "Lucide",
    "url": "https://lucide.dev",
    "es": "Iconos SVG limpios y abiertos",
    "en": "Clean open-source SVG icons",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Heroicons",
    "url": "https://heroicons.com",
    "es": "Iconos del equipo de Tailwind",
    "en": "Icons by the Tailwind team",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Font Awesome",
    "url": "https://fontawesome.com",
    "es": "La mayor biblioteca de iconos",
    "en": "The largest icon library",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Tabler Icons",
    "url": "https://tabler.io/icons",
    "es": "Más de 5000 iconos SVG",
    "en": "5000+ SVG icons",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Phosphor Icons",
    "url": "https://phosphoricons.com",
    "es": "Iconos flexibles y consistentes",
    "en": "Flexible, consistent icons",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "color",
  "dot": "var(--tono-rojo)",
  "label": {
   "es": "Color y gradientes",
   "en": "Color & gradients"
  },
  "items": [
   {
    "name": "Coolors",
    "url": "https://coolors.co",
    "es": "Generador de paletas de color",
    "en": "Color palette generator",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Color Hunt",
    "url": "https://colorhunt.co",
    "es": "Paletas de color curadas",
    "en": "Curated color palettes",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Realtime Colors",
    "url": "https://www.realtimecolors.com",
    "es": "Prueba paletas en una web real",
    "en": "Test palettes on a real site",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "uiGradients",
    "url": "https://uigradients.com",
    "es": "Gradientes listos para copiar",
    "en": "Ready-to-copy gradients",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "CSS Gradient",
    "url": "https://cssgradient.io",
    "es": "Generador de gradientes CSS",
    "en": "CSS gradient generator",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "bg",
  "dot": "var(--tono-purpura)",
  "label": {
   "es": "Fondos y formas",
   "en": "Backgrounds & shapes"
  },
  "items": [
   {
    "name": "fffuel",
    "url": "https://fffuel.co",
    "es": "Genera fondos y ondas en SVG",
    "en": "Make SVG backgrounds and waves",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Hero Patterns",
    "url": "https://heropatterns.com",
    "es": "Patrones SVG repetibles",
    "en": "Repeatable SVG patterns",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Get Waves",
    "url": "https://getwaves.io",
    "es": "Generador de ondas SVG",
    "en": "SVG wave generator",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Shadow Palette",
    "url": "https://www.joshwcomeau.com/shadow-palette/",
    "es": "Genera sombras CSS suaves por capas",
    "en": "Make soft layered CSS shadows",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Super Designer",
    "url": "https://superdesigner.co/tools/css-backgrounds",
    "es": "Fondos con patrones hechos solo con CSS",
    "en": "Pattern backgrounds in pure CSS",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "type",
  "dot": "var(--tono-cielo)",
  "label": {
   "es": "Tipografía",
   "en": "Typography"
  },
  "items": [
   {
    "name": "Google Fonts",
    "url": "https://fonts.google.com",
    "es": "Fuentes web gratuitas",
    "en": "Free web fonts",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Fontpair",
    "url": "https://fontpair.co",
    "es": "Combinaciones de fuentes",
    "en": "Font pairings",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Type Scale",
    "url": "https://typescale.com",
    "es": "Prueba tamaños de letra; copiar el CSS es de pago",
    "en": "Try type sizes; copying the CSS is paid",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "Fontjoy",
    "url": "https://fontjoy.com",
    "es": "Emparejar fuentes con IA",
    "en": "Pair fonts with AI",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Modern Font Stacks",
    "url": "https://modernfontstacks.com",
    "es": "Fuentes del sistema: letra sin descargar nada",
    "en": "System font stacks: nothing to download",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "img",
  "dot": "var(--tono-lima)",
  "label": {
   "es": "Ilustraciones e imágenes",
   "en": "Illustrations & images"
  },
  "items": [
   {
    "name": "unDraw",
    "url": "https://undraw.co",
    "es": "Ilustraciones SVG gratis",
    "en": "Free SVG illustrations",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Storyset",
    "url": "https://storyset.com",
    "es": "Ilustraciones que puedes retocar, citando al autor",
    "en": "Editable illustrations, with attribution",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Unsplash",
    "url": "https://unsplash.com",
    "es": "Fotos gratuitas de alta calidad",
    "en": "Free high-quality photos",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Pexels",
    "url": "https://www.pexels.com",
    "es": "Fotos y vídeos gratis",
    "en": "Free photos & videos",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "DrawKit",
    "url": "https://www.drawkit.com",
    "es": "Ilustraciones y recursos",
    "en": "Illustrations & assets",
    "dinero": "parte",
    "cuenta": false
   }
  ]
 },
 {
  "key": "inspiracion",
  "dot": "var(--tono-fucsia)",
  "label": {
   "es": "Inspiración",
   "en": "Inspiration"
  },
  "items": [
   {
    "name": "Awwwards",
    "url": "https://www.awwwards.com",
    "es": "Inspiración de webs premiadas",
    "en": "Award-winning web inspiration",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Dribbble",
    "url": "https://dribbble.com",
    "es": "Inspiración de diseño UI",
    "en": "UI design inspiration",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "CodePen",
    "url": "https://codepen.io",
    "es": "Demos y experimentos front",
    "en": "Front-end demos & experiments",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "CollectUI",
    "url": "https://collectui.com",
    "es": "Interfaces nuevas cada día, elegidas a mano",
    "en": "Hand-picked interface designs, daily",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Saaspo",
    "url": "https://saaspo.com/industry/ai-saas-websites-inspiration",
    "es": "Landings de productos de IA, para robar ideas",
    "en": "AI product landing pages, to steal ideas from",
    "dinero": "parte",
    "cuenta": false
   }
  ]
 },
 {
  "key": "learn",
  "dot": "var(--tono-ambar)",
  "label": {
   "es": "Aprender",
   "en": "Learn"
  },
  "items": [
   {
    "name": "MDN Web Docs",
    "url": "https://developer.mozilla.org",
    "es": "La referencia de la web",
    "en": "The web reference docs",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "CSS-Tricks",
    "url": "https://css-tricks.com",
    "es": "Guías y trucos de CSS",
    "en": "CSS guides & tricks",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "roadmap.sh",
    "url": "https://roadmap.sh",
    "es": "Qué estudiar y en qué orden, por oficio",
    "en": "What to learn and in what order, by role",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "AI Hero",
    "url": "https://www.aihero.dev",
    "es": "Cursos y tutoriales para programar con IA",
    "en": "Courses and tutorials for building with AI",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "100 proyectos de JavaScript",
    "url": "https://javascript100.dev",
    "es": "Cien proyectos para practicar, con su código y su vídeo",
    "en": "A hundred projects to practice, with code and video (Spanish)",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Libros gratis",
    "url": "https://librosgratis.dev",
    "es": "Libros de programación gratis, en español",
    "en": "Free programming books, in Spanish",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "Aprendiendo React",
    "url": "https://github.com/midudev/aprendiendo-react",
    "es": "Curso de React proyecto a proyecto, ya archivado",
    "en": "React course by projects, now archived (Spanish)",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "JSCamp",
    "url": "https://jscamp.dev",
    "es": "Bootcamp gratis de JavaScript full-stack, con ejercicios",
    "en": "Free full-stack JavaScript bootcamp, with exercises (Spanish)",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 },
 {
  "key": "comprobar",
  "dot": "var(--tono-turquesa)",
  "label": {
   "es": "Antes de lanzar",
   "en": "Before you ship"
  },
  "items": [
   {
    "name": "Spamhaus",
    "url": "https://www.spamhaus.org",
    "es": "Mira si tu dominio o tu IP están en listas de spam",
    "en": "Check if your domain or IP is on a spam blocklist",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "MXToolbox Email Health",
    "url": "https://mxtoolbox.com/emailhealth",
    "es": "Revisa el correo del dominio: MX, SPF, DMARC y listas negras (1 análisis gratis al día)",
    "en": "Audits a domain email setup: MX, SPF, DMARC and blocklists (1 free check a day)",
    "dinero": "parte",
    "cuenta": false
   },
   {
    "name": "PageSpeed Insights",
    "url": "https://pagespeed.web.dev",
    "es": "Mide la velocidad de tu web y dice qué arreglar",
    "en": "Measures your site speed and says what to fix",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "WAVE",
    "url": "https://wave.webaim.org",
    "es": "Busca fallos de accesibilidad en tu web",
    "en": "Finds accessibility errors on your page",
    "dinero": "gratis",
    "cuenta": false
   },
   {
    "name": "MDN HTTP Observatory",
    "url": "https://developer.mozilla.org/en-US/observatory",
    "es": "Revisa las cabeceras de seguridad de tu web",
    "en": "Checks your site security headers",
    "dinero": "gratis",
    "cuenta": false
   }
  ]
 }
]
