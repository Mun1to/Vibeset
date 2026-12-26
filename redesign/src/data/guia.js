// La guía de orientación: qué es esto, qué necesitas y por dónde se entra al
// catálogo. No es un curso y no se estudia: se lee de una sentada y cada bloque
// termina mandándote a la parte de Vibeset que resuelve eso.
//
// El NIVEL no esconde bloques, los marca. Esconder castiga a quien elige mal el
// nivel: se pierde cosas y ni siquiera sabe que existen. Marcando, cualquiera ve
// el camino entero y de un vistazo sabe cuál es su trozo.
//
// Los enlaces internos se escriben con `seccion` y, si hace falta, `cat`, que es
// el filtro por categoría que ya entiende cada vista (`?cat=`). Así este archivo
// no sabe nada de rutas ni de idiomas: eso lo pone el componente.
import { palabrasDelGrupo } from './glosario.js'

export const NIVELES = [
  {
    key: 'cero',
    encargo: 'first-link',
    es: { nombre: 'No he programado nunca', pie: 'Vas a tener algo tuyo publicado antes de entender todo lo que pasa por dentro. Lo demás se aprende construyendo.' },
    en: { nombre: 'I have never written code', pie: 'You will have something of yours online before you understand everything under the hood. The rest you learn by building.' },
  },
  {
    key: 'recien',
    encargo: 'first-link',
    es: { nombre: 'Acabo de terminar DAW, DAM, la carrera o un bootcamp', pie: 'Sabes programar, pero nadie te ha enseñado a trabajar con una IA. Sal de aquí con una web tuya para el currículum.' },
    en: { nombre: 'I just finished a degree or a bootcamp', pie: 'You can code, but nobody taught you to work with an AI. Leave here with a site of your own for your CV.' },
  },
  {
    key: 'algo',
    encargo: 'not-a-template',
    es: { nombre: 'He tocado algo', pie: 'Ya has copiado código de internet. Ahora toca decidir tú y que la IA lo escriba.' },
    en: { nombre: 'I have dabbled', pie: 'You have copied code off the internet. Now you make the decisions and the AI writes it.' },
  },
  {
    key: 'pro',
    encargo: 'check',
    es: { nombre: 'Ya programo', pie: 'Tu trabajo pasa a ser decidir, revisar y probar. Empieza cazando fallos en lo que da una IA.' },
    en: { nombre: 'I already code', pie: 'Your job becomes deciding, reviewing and testing. Start by catching bugs in what an AI hands you.' },
  },
]

export const NIVEL_POR_DEFECTO = 'recien'

// Quien acaba de estudiar se salta lo mismo que quien ha tocado algo.
export const leToca = (paso, nivel) => paso.para.includes(nivel === 'recien' ? 'algo' : nivel)

export const PASOS = [
  {
    key: 'que-es',
    para: ['cero', 'algo', 'pro'],
    es: {
      titulo: 'Qué es esto del vibe coding',
      texto: 'Construir describiendo lo que quieres, y dejar que un modelo escriba el código. Lo que **no** es: dejar de saber. Es saber otra cosa, y esa otra cosa es todo lo que viene debajo: qué pides, cómo compruebas que hace lo que dijiste, y dónde miras cuando no lo hace.',
      aviso: 'El agente nunca dice «no sé». Dice algo con mucha seguridad, y a veces está mal. Esa es la única regla que de verdad hay que interiorizar.',
      enlaces: [
        { seccion: 'consejos', cat: 'agente', texto: 'Los consejos de trabajar con un agente' },
      ],
    },
    en: {
      titulo: 'What vibe coding actually is',
      texto: 'Building by describing what you want, and letting a model write the code. What it is **not**: giving up on knowing things. It is knowing different things, and those things are everything below: what you ask for, how you check it does what you said, and where you look when it does not.',
      aviso: 'The agent never says "I do not know". It says something with total confidence, and sometimes it is wrong. That is the one rule you actually have to internalize.',
      enlaces: [
        { seccion: 'consejos', cat: 'agente', texto: 'Tips for working with an agent' },
      ],
    },
  },

  {
    key: 'kit',
    para: ['cero', 'algo'],
    es: {
      titulo: 'Lo que necesitas el primer día',
      texto: 'Un sitio donde escribir con un agente dentro, una cuenta, y una carpeta para tu proyecto. Nada más. No hace falta comprar nada para empezar, ni instalar diez cosas, ni elegir bien a la primera: cambiar de herramienta más adelante cuesta una tarde.',
      aviso: 'Elige una y quédate una semana con ella. Probar cinco el primer día es la forma más rápida de no empezar ninguna.',
      enlaces: [
        { seccion: 'resources', cat: 'agente', texto: 'Editores y agentes para escribir código' },
        { seccion: 'resources', cat: 'learn', texto: 'Dónde aprender lo que te falte' },
      ],
    },
    en: {
      titulo: 'What you need on day one',
      texto: 'Somewhere to write with an agent inside it, an account, and a folder for your project. That is all. You do not need to buy anything to start, install ten things, or pick right the first time: switching tools later costs you an afternoon.',
      aviso: 'Pick one and stay with it for a week. Trying five on day one is the fastest way to never start any of them.',
      enlaces: [
        { seccion: 'resources', cat: 'agente', texto: 'Editors and agents to write code with' },
        { seccion: 'resources', cat: 'learn', texto: 'Where to learn whatever you are missing' },
      ],
    },
  },

  {
    key: 'palabras',
    para: ['cero'],
    es: {
      titulo: 'Las palabras que todo el mundo usa sin explicártelas',
      texto: 'No son conceptos difíciles, es vocabulario. Con estas entiendes casi cualquier respuesta que te dé un agente.',
      glosario: palabrasDelGrupo('projects', 'es'),
      enlaces: [
        { seccion: 'guia', ficha: 'glossary', texto: 'Cada palabra, con un ejemplo' },
        { seccion: 'consejos', cat: 'empezar', texto: 'Consejos para los primeros días' },
      ],
    },
    en: {
      titulo: 'The words everyone uses without explaining them',
      texto: 'These are not hard concepts, they are vocabulary. With these you can follow almost any answer an agent gives you.',
      glosario: palabrasDelGrupo('projects', 'en'),
      enlaces: [
        { seccion: 'guia', ficha: 'glossary', texto: 'Every word, with an example' },
        { seccion: 'consejos', cat: 'empezar', texto: 'Tips for the first few days' },
      ],
    },
  },

  {
    key: 'vocabulario-agentes',
    para: ['cero', 'algo', 'pro'],
    es: {
      titulo: 'El vocabulario de los agentes',
      texto: 'Este oficio tiene tres años y ya tiene su jerga. No la sabe nadie por haber programado mucho antes, así que aquí va entera y sin misterio.',
      glosario: palabrasDelGrupo('agents', 'es'),
      enlaces: [
        { seccion: 'guia', ficha: 'glossary', texto: 'Cada palabra, con un ejemplo' },
        { seccion: 'skills', texto: 'Las skills del catálogo' },
        { seccion: 'resources', cat: 'agente', texto: 'Editores y agentes' },
      ],
    },
    en: {
      titulo: 'The vocabulary of agents',
      texto: 'This craft is three years old and already has its own jargon. Nobody knows it from having programmed a lot before, so here it is in full and with no mystery.',
      glosario: palabrasDelGrupo('agents', 'en'),
      enlaces: [
        { seccion: 'guia', ficha: 'glossary', texto: 'Every word, with an example' },
        { seccion: 'skills', texto: 'The skills in the catalog' },
        { seccion: 'resources', cat: 'agente', texto: 'Editors and agents' },
      ],
    },
  },

  {
    key: 'pedir',
    para: ['cero', 'algo', 'pro'],
    es: {
      titulo: 'Cómo se le pide algo a un agente',
      texto: 'Un buen encargo lleva tres cosas: **qué quieres**, **con qué** se hace, y **la trampa concreta** que se salta quien no la nombra. Las dos primeras las escribe cualquiera; la tercera es la que separa un resultado que funciona de uno que parece que funciona.',
      aviso: 'Cuéntale también el porqué. Un agente que sabe para qué es algo toma mejores decisiones en los diez detalles que no le has dicho.',
      enlaces: [
        { seccion: 'concepts', texto: 'Las técnicas web, cada una con su prompt hecho' },
        { seccion: 'skills', texto: 'Skills: manuales que tu agente lee antes de trabajar' },
      ],
    },
    en: {
      titulo: 'How to ask an agent for something',
      texto: 'A good request has three parts: **what you want**, **what to build it with**, and **the specific trap** that anyone who does not name it walks into. The first two are easy; the third is what separates a result that works from one that looks like it works.',
      aviso: 'Tell it the why as well. An agent that knows what something is for makes better calls on the ten details you did not mention.',
      enlaces: [
        { seccion: 'concepts', texto: 'Web techniques, each with its prompt written out' },
        { seccion: 'skills', texto: 'Skills: manuals your agent reads before it works' },
      ],
    },
  },

  {
    key: 'reglas',
    para: ['cero', 'algo', 'pro'],
    es: {
      titulo: 'Tus reglas y tu estructura, escritas una vez',
      texto: 'Un agente empieza **cada conversación desde cero**: no se acuerda de lo que decidisteis ayer. Si le explicas en cada chat cómo quieres las cosas, pagas ese peaje todos los días y el resultado cambia según el día. Se arregla escribiéndolo **una sola vez** en un archivo en la raíz del proyecto, que el agente lee solo antes de trabajar: `AGENTS.md` es el nombre estándar y ya lo leen casi todas las herramientas.',
      texto2: 'La estructura hace lo mismo sin que la escribas: un agente decide dónde va un archivo nuevo mirando dónde están los demás. En un proyecto ordenado acierta; en uno desordenado desordena más, y cada encargo lo empeora un poco.',
      aviso: 'Reglas cortas y comprobables. «Los textos van en `src/i18n`, nunca dentro del componente» sirve; «escribe código de calidad» no dice nada. Y cuando tengas que corregir lo mismo dos veces, esa corrección ya es una regla: escríbela ahí en vez de volver a decirla.',
      enlaces: [
        { seccion: 'skills', texto: 'Skills: reglas empaquetadas que tu agente lee solo' },
        { seccion: 'consejos', cat: 'agente', texto: 'Consejos de trabajo con un agente' },
      ],
    },
    en: {
      titulo: 'Your rules and your structure, written down once',
      texto: 'An agent starts **every conversation from scratch**: it does not remember what you two decided yesterday. If you explain how you like things in every chat, you pay that toll daily and the result changes from day to day. You fix it by writing it **once** in a file at the root of the project that the agent reads before it works: `AGENTS.md` is the standard name and nearly every tool reads it already.',
      texto2: 'Structure does the same job without you writing anything: an agent decides where a new file goes by looking at where the others are. In a tidy project it gets it right; in a messy one it adds to the mess, and every request makes it slightly worse.',
      aviso: 'Short, checkable rules. "Copy lives in `src/i18n`, never inside the component" works; "write quality code" says nothing. And when you have to correct the same thing twice, that correction is already a rule: write it down instead of saying it again.',
      enlaces: [
        { seccion: 'skills', texto: 'Skills: packaged rules your agent reads on its own' },
        { seccion: 'consejos', cat: 'agente', texto: 'Tips for working with an agent' },
      ],
    },
  },

  {
    key: 'bucle',
    para: ['cero', 'algo', 'pro'],
    es: {
      titulo: 'El bucle: pedir, mirar, corregir',
      texto: 'Pide una cosa pequeña, **ejecútala y mírala en la pantalla**, y solo entonces pide la siguiente. Que compile no quiere decir que haga lo que pediste, y «debería funcionar» no es «funciona». Este bucle es el trabajo entero, y quien se lo salta acaba con doscientas líneas que nadie ha visto correr.',
      lista: [
        '**Un cambio cada vez, y probado antes de pedir el siguiente.** Es más lento en la primera hora y más rápido el resto del día, porque cuando algo se rompe sabes exactamente qué lo rompió.',
        '**Guarda antes de pedir algo grande.** Un commit es tu botón de deshacer: sin él, «vuelve a como estaba» es una conversación en vez de un comando.',
        '**Dile qué no tocar.** Sin fronteras, un agente reescribe media pantalla para arreglar un botón.',
        '**Lee lo que ha cambiado antes de aceptarlo.** Si es tan grande que no puedes leerlo, el problema fue el encargo, no el cambio.',
        '**Si algo falla dos veces igual, deja de ajustar detalles.** A la tercera el problema ya no es tu línea de código: es el enfoque, la librería o la herramienta. Cambia de camino, no de decimal.',
        '**Lo que tengas que corregir dos veces, escríbelo en tus reglas.** Lo que hagas a mano tres veces, automatízalo.',
      ],
      aviso: 'Pide de poco en poco. Un encargo enorme te devuelve un cambio enorme que no puedes revisar, y revisarlo es tu parte del trato.',
      enlaces: [
        { seccion: 'consejos', cat: 'empezar', texto: 'Consejos de empezar' },
        { seccion: 'consejos', cat: 'oficio', texto: 'Consejos de oficio' },
      ],
    },
    en: {
      titulo: 'The loop: ask, look, fix',
      texto: 'Ask for one small thing, **run it and look at the screen**, and only then ask for the next one. Compiling does not mean it does what you asked, and "it should work" is not "it works". This loop is the whole job, and skipping it leaves you with two hundred lines nobody has ever seen run.',
      lista: [
        '**One change at a time, tested before you ask for the next.** Slower for the first hour and faster for the rest of the day, because when something breaks you know exactly what broke it.',
        '**Save before asking for anything big.** A commit is your undo button: without it, "put it back how it was" is a conversation instead of a command.',
        '**Tell it what not to touch.** With no fences, an agent rewrites half the screen to fix one button.',
        '**Read what changed before you accept it.** If it is too big to read, the problem was the request, not the change.',
        '**If something fails the same way twice, stop tweaking details.** By the third try the problem is not your line of code: it is the approach, the library or the tool. Change roads, not decimals.',
        '**Whatever you have to correct twice, write into your rules.** Whatever you do by hand three times, automate.',
      ],
      aviso: 'Ask in small pieces. A huge request gives you a huge change you cannot review, and reviewing it is your side of the deal.',
      enlaces: [
        { seccion: 'consejos', cat: 'empezar', texto: 'Getting started tips' },
        { seccion: 'consejos', cat: 'oficio', texto: 'Craft tips' },
      ],
    },
  },

  {
    key: 'rompe',
    para: ['cero', 'algo', 'pro'],
    es: {
      titulo: 'Dónde se rompe esto',
      texto: 'Los errores caros de este oficio no son de sintaxis, son de confianza. Estos cuatro se llevan casi todos los sustos: **aceptar cambios sin leerlos**, **dejar una clave escrita dentro del código**, **arrastrar dependencias que nadie ha mirado** y **no versionar**, que es trabajar sin red y sin manera de volver atrás.',
      aviso: 'Una clave que llega a un repositorio público se da por robada aunque la borres al minuto: queda en el historial y hay robots buscándolas. Se cambia, no se esconde.',
      enlaces: [
        { seccion: 'consejos', cat: 'git', texto: 'Consejos de Git y control de versiones' },
        { seccion: 'resources', cat: 'comprobar', texto: 'Qué revisar antes de publicar' },
      ],
    },
    en: {
      titulo: 'Where this breaks',
      texto: 'The expensive mistakes here are not about syntax, they are about trust. These four cause almost every disaster: **accepting changes without reading them**, **leaving a key written inside the code**, **pulling in dependencies nobody has looked at**, and **not using version control**, which is working without a net and no way back.',
      aviso: 'A key that reaches a public repository is stolen even if you delete it a minute later: it stays in the history and there are bots hunting for them. You rotate it, you do not hide it.',
      enlaces: [
        { seccion: 'consejos', cat: 'git', texto: 'Git and version control tips' },
        { seccion: 'resources', cat: 'comprobar', texto: 'What to check before you ship' },
      ],
    },
  },

  {
    key: 'lenguaje',
    para: ['cero', 'algo'],
    // El test de lenguajes se pinta aqui dentro, que es el unico sitio donde su
    // respuesta significa algo. Va en la raiz y no dentro de cada idioma: es
    // una pieza de la pagina, no un texto.
    test: true,
    es: {
      titulo: 'Con qué lo escribes',
      texto: 'Con un agente delante, el lenguaje pesa menos de lo que pesaba: no vas a escribir la mayor parte tú. Pero sigue decidiendo dónde corre lo que hagas, qué librerías tienes a mano y con quién puedes pedir ayuda cuando te atasques.',
      enlaces: [
        { seccion: 'languages', texto: 'Los cien lenguajes, con ficha comparable' },
      ],
    },
    en: {
      titulo: 'What you write it in',
      texto: 'With an agent in front of you the language matters less than it used to: you are not going to type most of it. But it still decides where your thing runs, which libraries you have at hand, and who can help you when you get stuck.',
      enlaces: [
        { seccion: 'languages', texto: 'A hundred languages, with comparable profiles' },
      ],
    },
  },

  {
    key: 'lejos',
    para: ['algo', 'pro'],
    es: {
      titulo: 'Cuando quieras que se note',
      texto: 'Lo de arriba te deja construyendo. Lo de aquí es lo que separa una web que funciona de una que además apetece usar: técnicas que sabes pedir, piezas que puedes copiar, y manuales que tu agente lee para hacerlo bien sin que se lo expliques cada vez.',
      enlaces: [
        { seccion: 'concepts', texto: 'Técnicas de diseño web, con demo y prompt' },
        { seccion: 'components', texto: 'Componentes vivos que puedes copiar' },
        { seccion: 'skills', texto: 'Skills para tu agente' },
      ],
    },
    en: {
      titulo: 'When you want it to show',
      texto: 'Everything above gets you building. This part is what separates a site that works from one you actually enjoy using: techniques you know how to ask for, pieces you can copy, and manuals your agent reads so it gets it right without you explaining every time.',
      enlaces: [
        { seccion: 'concepts', texto: 'Web design techniques, with demo and prompt' },
        { seccion: 'components', texto: 'Live components you can copy' },
        { seccion: 'skills', texto: 'Skills for your agent' },
      ],
    },
  },
]
