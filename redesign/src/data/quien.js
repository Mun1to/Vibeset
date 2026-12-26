// Quién hace esto y cómo se comprueba: lo que se lee en `/about`.
//
// La primera fila es quién; las demás, algo que la web promete y, al lado, dónde lo
// puede mirar por su cuenta quien no se fíe. Si una promesa deja de ser verdad, se quita
// de aquí: lo que no se puede comprobar no va en esta página.
const REPO = 'https://github.com/Mun1to/Vibeset'

export const AUTOR = { nombre: 'Munir Torres', url: 'https://munito.dev' }

export const PROMESAS = [
  {
    key: 'quien',
    url: AUTOR.url,
    es: {
      titulo: 'Lo hace Munir Torres',
      texto: 'Con agentes de IA, los mismos que aquí se aprende a manejar. Gratis, sin cuenta y sin plan de pago.',
      boton: 'Más cosas de Munir',
    },
    en: {
      titulo: 'Munir Torres makes it',
      texto: 'With AI agents, the same ones you learn to work with here. Free, no account, no paid plan.',
      boton: 'More from Munir',
    },
  },
  {
    key: 'encargos',
    // El único destino de dentro: una respuesta de verdad, tal como la dio el agente.
    encargo: 'first-link', paso: 3,
    es: {
      titulo: 'Los encargos se hacen antes de publicarlos',
      texto: 'Cada petición se lanza a un agente que no sabe nada de esta web. Lo que contesta se enseña sin retocar, con el modelo y el día.',
      boton: 'Ver una respuesta',
    },
    en: {
      titulo: 'Every task is done before it goes up',
      texto: 'Each request goes to an agent that knows nothing about this site. What it answers is shown untouched, with the model and the date.',
      boton: 'See an answer',
    },
  },
  {
    key: 'programas',
    url: `${REPO}/tree/main/redesign/scripts`,
    es: {
      titulo: 'Tres programas la revisan',
      texto: 'Uno busca cada técnica en la web que la usa. Otro abre cada enlace. El tercero mide contraste, letra y botones en todas las páginas.',
      boton: 'Ver los programas',
    },
    en: {
      titulo: 'Three programs go over it',
      texto: 'One looks for each technique on the site said to use it. Another opens every link. The third measures contrast, type and buttons on every page.',
      boton: 'See the programs',
    },
  },
  {
    key: 'rastreo',
    url: `${REPO}/blob/main/AI-AUDIT.md`,
    es: {
      titulo: 'Nadie te sigue',
      texto: 'Ni cookies, ni analítica, ni cuenta. Lo que escribes y lo que marcas se queda en tu navegador.',
      boton: 'Audítalo con tu IA',
    },
    en: {
      titulo: 'Nobody tracks you',
      texto: 'No cookies, no analytics, no account. What you type and what you tick stays in your browser.',
      boton: 'Audit it with your AI',
    },
  },
  {
    key: 'licencias',
    url: `${REPO}/blob/main/LICENSING.md`,
    es: {
      titulo: 'Lo de otros lleva su nombre',
      texto: 'Cada componente ajeno dice de quién es, con su licencia y el enlace al original.',
      boton: 'Ver las licencias',
    },
    en: {
      titulo: "Other people's work carries their name",
      texto: 'Every component that is not ours says who made it, with its license and a link to the original.',
      boton: 'See the licenses',
    },
  },
  {
    key: 'fallos',
    url: `${REPO}/issues/new/choose`,
    es: {
      titulo: 'Los fallos se corrigen a la vista',
      texto: 'Si algo está mal o ha caducado, dilo en GitHub. Cada cambio queda ahí, con su fecha.',
      boton: 'Avisar de un fallo',
    },
    en: {
      titulo: 'Mistakes get fixed in the open',
      texto: 'If something is wrong or out of date, say so on GitHub. Every change is there, with its date.',
      boton: 'Report a mistake',
    },
  },
]
