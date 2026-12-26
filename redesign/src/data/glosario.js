// Las palabras que se dan por sabidas al trabajar con agentes, en `/start/glossary`.
//
// Cada una se explica tres veces, de menos a más. `corto` se entiende solo y cabe en un
// renglón: es el que sale en el buscador, así que quien pregunta «qué es un agente» lee la
// respuesta sin abrir nada. `def` cuenta lo demás en dos frases. Y `asi` enseña cómo se ve
// de verdad, con `donde` encima diciendo dónde te lo vas a encontrar.
//
// Los ejemplos se comprueban antes de escribirlos: el de «token» está cortado por el
// contador de OpenAI (o200k), y lo que contesta GitHub en «API» es lo que contesta.
//
// `key` es el ancla de la palabra (`/start/glossary#agent`) y va en inglés, como el resto
// de las direcciones. `va` es la página del sitio donde esa palabra se usa.
export const GLOSARIO = {
  key: 'glossary',
  es: {
    nombre: 'Las palabras que nadie te explica',
    frase: 'Las que un agente da por sabidas, cada una en un renglón y con un ejemplo de verdad.',
    metaTitulo: 'Qué es un agente de IA, un prompt, MCP o un commit',
    metaDesc: 'Las palabras que se dan por sabidas al trabajar con agentes de IA. Cada una explicada en un renglón y con un ejemplo de cómo se ve de verdad.',
  },
  en: {
    nombre: 'The words nobody explains',
    frase: 'The ones an agent takes for granted, each in one line and with a real example.',
    metaTitulo: 'What is an AI agent, a prompt, MCP or a commit',
    metaDesc: 'The words people take for granted when working with AI agents. Each one explained in a single line, with an example of what it really looks like.',
  },

  grupos: [
    {
      key: 'agents',
      es: 'De trabajar con agentes',
      en: 'Working with agents',
      palabras: [
        {
          key: 'agent',
          es: {
            palabra: 'Agente',
            corto: 'Una IA que además escribe los archivos de tu proyecto.',
            def: 'Le pides algo, mira tu proyecto, escribe, lo prueba y vuelve a mirar hasta que cree que ha terminado. Un chat normal solo te contesta con texto.',
            donde: 'Lo que ves mientras trabaja',
            asi: '> Pon un botón de contacto\nLeo index.html\nCambio index.html\nAbro la página y pulso el botón\nListo. El botón abre tu correo.',
          },
          en: {
            palabra: 'Agent',
            corto: 'An AI that also writes the files in your project.',
            def: 'You ask for something and it looks at your project, writes, tries it and looks again until it thinks it is done. A normal chat only answers with text.',
            donde: 'What you see while it works',
            asi: '> Add a contact button\nReading index.html\nEditing index.html\nOpening the page, pressing the button\nDone. The button opens your email.',
          },
        },
        {
          key: 'prompt',
          es: {
            palabra: 'Petición (prompt)',
            corto: 'Lo que le escribes para pedirle algo.',
            def: 'Una buena dice qué quieres, dónde y qué no hay que tocar. Cada ficha de Conceptos trae la suya, lista para copiar.',
            donde: 'Una corta y completa',
            asi: 'Pon un botón de contacto debajo del título. Que abra el correo y se vea entero en el móvil. No toques nada más.',
          },
          en: {
            palabra: 'Prompt',
            corto: 'What you write to ask it for something.',
            def: 'A good one says what you want, where, and what must stay as it is. Every entry in Concepts has its own, ready to copy.',
            donde: 'A short, complete one',
            asi: 'Add a contact button under the title. It should open my email and fit on a phone. Do not change anything else.',
          },
          va: { seccion: 'concepts', es: 'Ver cómo se pide cada cosa', en: 'See how to ask for each thing' },
        },
        {
          key: 'vibe-coding',
          es: {
            palabra: 'Vibe coding',
            corto: 'Construir una web o una app pidiéndosela a una IA.',
            def: 'Tú describes lo que quieres y el agente escribe el código. Tu parte es saber pedirlo y comprobar que hace lo que debe.',
            donde: 'Una vuelta entera',
            asi: '1. Dices qué quieres\n2. El agente lo escribe\n3. Lo abres y lo pruebas\n4. Le dices qué falla',
          },
          en: {
            palabra: 'Vibe coding',
            corto: 'Building a site or an app by asking an AI for it.',
            def: 'You describe what you want and the agent writes the code. Your part is knowing how to ask and checking that it does what it should.',
            donde: 'One full round',
            asi: '1. You say what you want\n2. The agent writes it\n3. You open it and try it\n4. You say what is wrong',
          },
          va: { seccion: 'guia', ficha: 'first-link', es: 'Dar tu primera vuelta', en: 'Go for your first round' },
        },
        {
          key: 'model',
          es: {
            palabra: 'Modelo',
            corto: 'El motor que escribe las respuestas.',
            def: 'Por sí solo ni recuerda lo de ayer ni toca tus archivos. Los hay rápidos y baratos, y otros más lentos que aciertan más.',
            donde: 'Los más conocidos, y quién los hace',
            asi: 'Claude    Anthropic\nGPT       OpenAI\nGemini    Google\nLlama     Meta',
          },
          en: {
            palabra: 'Model',
            corto: 'The engine that writes the answers.',
            def: 'On its own it neither remembers yesterday nor touches your files. Some are fast and cheap, others are slower and right more often.',
            donde: 'The best known, and who makes them',
            asi: 'Claude    Anthropic\nGPT       OpenAI\nGemini    Google\nLlama     Meta',
          },
        },
        {
          key: 'context',
          es: {
            palabra: 'Contexto',
            corto: 'Todo lo que el agente tiene delante ahora mismo.',
            def: 'Son tus mensajes, los archivos que ha leído y lo que le han contestado los comandos. Lo que no está ahí, para él no existe: si importa, díselo.',
            donde: 'Lo que tiene delante al arreglar un botón',
            asi: 'Lo que le has escrito hoy\nindex.html, entero\nestilos.css, del 1 al 40\nEl error que dio la página',
          },
          en: {
            palabra: 'Context',
            corto: 'Everything the agent has in front of it right now.',
            def: 'Your messages, the files it has read and what the commands answered. Whatever is not there does not exist for it: if it matters, say it.',
            donde: 'What it sees while fixing a button',
            asi: 'What you wrote today\nindex.html, all of it\nstyles.css, lines 1 to 40\nThe error the page gave',
          },
        },
        {
          key: 'context-window',
          es: {
            palabra: 'Ventana de contexto',
            corto: 'Cuánto le cabe delante de una vez.',
            def: 'Cuando se llena, lo más viejo se resume o se cae. Por eso, en una conversación larguísima, olvida lo que le dijiste al principio.',
            donde: 'Una conversación que dura toda la tarde',
            asi: 'Mensajes 1 a 40    en un resumen\nMensajes 41 a 78   enteros\nLo que escribas    aún cabe',
          },
          en: {
            palabra: 'Context window',
            corto: 'How much fits in front of it at once.',
            def: 'When it fills up, the oldest part gets summarized or dropped. That is why, in a very long conversation, it forgets what you said at the start.',
            donde: 'A conversation that lasts all afternoon',
            asi: 'Messages 1 to 40    summarized\nMessages 41 to 78   in full\nWhat you type       still fits',
          },
        },
        {
          key: 'token',
          es: {
            palabra: 'Token',
            corto: 'El trocito de texto con el que se cuenta y se cobra.',
            def: 'Suele ser una palabra o un pedazo de ella. En tokens se miden la ventana de contexto y, si pagas por uso, el precio.',
            donde: 'Una frase cortada en sus siete tokens',
            asi: 'Qu | iero | un | acorde | ón | de | preguntas',
          },
          en: {
            palabra: 'Token',
            corto: 'The bit of text used to count and to charge.',
            def: 'It is usually a word or a piece of one. The context window is measured in tokens and, if you pay by use, so is the price.',
            donde: 'A sentence cut into its five tokens',
            asi: 'Add | a | collaps | ible | sidebar',
          },
        },
        {
          key: 'tool',
          es: {
            palabra: 'Herramienta',
            corto: 'Cada cosa que un agente puede hacer.',
            def: 'Leer un archivo es una y ejecutar un comando es otra. El modelo la pide, el programa la ejecuta y le cuenta qué ha salido.',
            donde: 'Las que traen casi todos',
            asi: 'Leer un archivo\nCambiar un archivo\nEjecutar un comando\nBuscar en la web',
          },
          en: {
            palabra: 'Tool',
            corto: 'Each thing an agent is able to do.',
            def: 'Reading a file is one and running a command is another. The model asks for it, the program runs it and reports back.',
            donde: 'The ones nearly all of them have',
            asi: 'Read a file\nEdit a file\nRun a command\nSearch the web',
          },
        },
        {
          key: 'client',
          es: {
            palabra: 'Cliente',
            corto: 'El programa donde hablas con el agente.',
            def: 'Puede ser una web, una extensión de tu editor o una ventana de terminal. El mismo modelo se usa desde programas distintos.',
            donde: 'Tres sitios donde usar Claude',
            asi: 'claude.ai      en el navegador\nClaude Code    en la terminal\nCursor         en un editor',
          },
          en: {
            palabra: 'Client',
            corto: 'The program where you talk to the agent.',
            def: 'It can be a website, an extension for your editor or a terminal window. The same model is used from different programs.',
            donde: 'Three places to use Claude',
            asi: 'claude.ai      in the browser\nClaude Code    in the terminal\nCursor         in an editor',
          },
          va: { seccion: 'resources', cat: 'agente', es: 'Ver programas con agente', en: 'See programs with an agent' },
        },
        {
          key: 'harness',
          es: {
            palabra: 'Harness',
            corto: 'Lo que envuelve al modelo y le deja trabajar.',
            def: 'Le ofrece las herramientas, ejecuta lo que pide, le devuelve el resultado y decide cuándo parar. Con eso, un modelo que solo escribe pasa a ser un agente.',
            donde: 'Quién hace qué en una vuelta',
            asi: 'Modelo     pide leer index.html\nHarness    lo lee y se lo da\nModelo     pide cambiar una línea\nHarness    la cambia',
          },
          en: {
            palabra: 'Harness',
            corto: 'What wraps the model and lets it work.',
            def: 'It offers the tools, runs what the model asks for, hands back the result and decides when to stop. That is how a model that only writes becomes an agent.',
            donde: 'Who does what in one round',
            asi: 'Model      asks to read index.html\nHarness    reads it, hands it over\nModel      asks to change a line\nHarness    changes it',
          },
        },
        {
          key: 'system-prompt',
          es: {
            palabra: 'Prompt de sistema',
            corto: 'Las instrucciones que recibe antes que las tuyas.',
            def: 'Las escribe quien hace el programa y casi nunca las ves. Deciden cómo se comporta mientras tú no digas otra cosa.',
            donde: 'Uno muy corto',
            asi: 'Eres un ayudante que programa. Contesta en el idioma de quien te escribe. Antes de borrar un archivo, pregunta.',
          },
          en: {
            palabra: 'System prompt',
            corto: 'The instructions it gets before yours.',
            def: 'Whoever makes the program writes them and you hardly ever see them. They decide how it behaves until you say otherwise.',
            donde: 'A very short one',
            asi: 'You are an assistant that writes code. Answer in the language of the person writing. Ask before you delete a file.',
          },
        },
        {
          key: 'agents-md',
          es: {
            palabra: 'AGENTS.md',
            corto: 'El archivo donde escribes tus normas una sola vez.',
            def: 'Va en la carpeta principal del proyecto y casi todos los agentes lo leen solos antes de empezar. Así no repites en cada conversación cómo quieres las cosas.',
            donde: 'AGENTS.md',
            asi: '# Mi web\n- Los textos, en español.\n- No instales nada sin preguntarme.\n- Para probarla: pnpm dev',
          },
          en: {
            palabra: 'AGENTS.md',
            corto: 'The file where you write your rules just once.',
            def: 'It goes in the main folder of the project and nearly every agent reads it before starting. That way you do not repeat yourself in every conversation.',
            donde: 'AGENTS.md',
            asi: '# My site\n- Keep the copy in plain English.\n- Do not install anything without asking.\n- To try it: pnpm dev',
          },
        },
        {
          key: 'skill',
          es: {
            palabra: 'Skill',
            corto: 'Un manual que el agente lee cuando toca ese tema.',
            def: 'Se lo das una vez y lo usa siempre que hace falta, sin que se lo vuelvas a explicar. Aquí hay una sección entera.',
            donde: 'SKILL.md, por dentro',
            asi: 'name: commit-limpio\ndescription: Úsalo cada vez que se vaya a commitear.\n\nLee el diff completo antes de escribir.',
          },
          en: {
            palabra: 'Skill',
            corto: 'A manual the agent reads when that topic comes up.',
            def: 'You give it once and it uses it whenever it is needed, without you explaining it again. There is a whole section of them here.',
            donde: 'Inside a SKILL.md',
            asi: 'name: clean-commit\ndescription: Use it every time you are about to commit.\n\nRead the whole diff before writing.',
          },
          va: { seccion: 'skills', es: 'Ver las skills', en: 'See the skills' },
        },
        {
          key: 'mcp',
          es: {
            palabra: 'MCP',
            corto: 'La forma común de darle herramientas de fuera.',
            def: 'La herramienta se prepara una vez y sirve para casi todos los agentes. Sin MCP, cada programa tendría que inventarse su propia manera de conectarla.',
            donde: 'Lo que se suele conectar',
            asi: 'Tu base de datos\nTu lista de tareas\nUn navegador\nUn catálogo como este',
          },
          en: {
            palabra: 'MCP',
            corto: 'The common way to give it outside tools.',
            def: 'The tool is set up once and works with nearly every agent. Without MCP, each program would have to invent its own way of connecting it.',
            donde: 'What people usually connect',
            asi: 'Your database\nYour task list\nA browser\nA catalog like this one',
          },
        },
        {
          key: 'hallucination',
          es: {
            palabra: 'Alucinación',
            corto: 'Cuando se inventa algo con total seguridad.',
            def: 'Puede ser una función que no existe o un dato que no ha mirado. Les pasa a todos los modelos, así que comprueba lo que te importe.',
            donde: 'Lo último de una lista: la primera no existe en JavaScript',
            asi: '- lista.last()\n+ lista.at(-1)',
          },
          en: {
            palabra: 'Hallucination',
            corto: 'When it makes something up with total confidence.',
            def: 'It can be a function that does not exist or a fact it never looked up. It happens to every model, so check whatever matters to you.',
            donde: 'The last item of a list: the first one does not exist in JavaScript',
            asi: '- list.last()\n+ list.at(-1)',
          },
        },
      ],
    },
    {
      key: 'projects',
      es: 'De cualquier proyecto',
      en: 'In any project',
      palabras: [
        {
          key: 'repository',
          es: {
            palabra: 'Repositorio',
            corto: 'La carpeta de tu proyecto, con memoria de cada cambio.',
            def: 'Guarda todas las versiones y te deja volver a cualquiera. Casi todo el mundo lo llama «repo».',
            donde: 'Uno pequeño, por dentro',
            asi: 'mi-web/\n  .git/        la memoria\n  index.html\n  estilos.css\n  README.md',
          },
          en: {
            palabra: 'Repository',
            corto: 'Your project folder, with a memory of every change.',
            def: 'It keeps every version and lets you go back to any of them. Almost everyone calls it a "repo".',
            donde: 'Inside a small one',
            asi: 'my-site/\n  .git/        the memory\n  index.html\n  styles.css\n  README.md',
          },
        },
        {
          key: 'git',
          es: {
            palabra: 'Git',
            corto: 'El programa que guarda los cambios de tu proyecto.',
            def: 'Funciona en tu ordenador, sin internet. GitHub es una web donde se suben esos proyectos para compartirlos o trabajar en grupo.',
            donde: 'Mirar qué ha cambiado y guardarlo',
            asi: 'git status\ngit add index.html\ngit commit -m "Pone el botón"',
          },
          en: {
            palabra: 'Git',
            corto: 'The program that saves the changes in your project.',
            def: 'It works on your computer, with no internet. GitHub is a website where people upload those projects to share them or work together.',
            donde: 'See what has changed and save it',
            asi: 'git status\ngit add index.html\ngit commit -m "Add the button"',
          },
        },
        {
          key: 'commit',
          es: {
            palabra: 'Commit',
            corto: 'Una foto de tu proyecto, con una frase que dice qué cambió.',
            def: 'Es el punto al que puedes volver cuando algo se rompa. Haz uno cada vez que algo funcione.',
            donde: 'Tres seguidos, el último arriba',
            asi: 'a41f0c2  Pone el botón de contacto\n7be90d1  Arregla el menú en el móvil\n19c3e58  Primera versión',
          },
          en: {
            palabra: 'Commit',
            corto: 'A snapshot of your project, with a line saying what changed.',
            def: 'It is the point you can go back to when something breaks. Make one every time something works.',
            donde: 'Three in a row, the last one on top',
            asi: 'a41f0c2  Add the contact button\n7be90d1  Fix the menu on phones\n19c3e58  First version',
          },
          va: { seccion: 'skills', ficha: 'commit-limpio', es: 'Que tu agente los haga bien', en: 'Get your agent to do them right' },
        },
        {
          key: 'branch',
          es: {
            palabra: 'Rama',
            corto: 'Una copia de trabajo para probar sin romper lo que va.',
            def: 'Cuando sale bien, se junta con la principal. Si sale mal, se borra y no ha pasado nada.',
            donde: 'Abrir una y volver a la principal',
            asi: 'git switch -c prueba-menu\ngit switch main',
          },
          en: {
            palabra: 'Branch',
            corto: 'A working copy where you can try things safely.',
            def: 'When it goes well, you merge it into the main one. If it goes wrong, you delete it and nothing has happened.',
            donde: 'Open one and go back to the main one',
            asi: 'git switch -c try-menu\ngit switch main',
          },
        },
        {
          key: 'diff',
          es: {
            palabra: 'Diff',
            corto: 'Lo que ha cambiado, línea por línea.',
            def: 'Lo que se quita lleva un menos y lo que se añade, un más. Es lo que hay que leer antes de aceptar lo que ha hecho un agente.',
            donde: 'Un enlace vacío que ahora abre el correo',
            asi: '- <a href="#">Contacto</a>\n+ <a href="mailto:hola@example.com">Contacto</a>',
          },
          en: {
            palabra: 'Diff',
            corto: 'What has changed, line by line.',
            def: 'What goes away has a minus and what is added, a plus. It is what you have to read before accepting an agent\'s work.',
            donde: 'An empty link that now opens an email',
            asi: '- <a href="#">Contact</a>\n+ <a href="mailto:hello@example.com">Contact</a>',
          },
          va: { seccion: 'skills', ficha: 'revisar-codigo', es: 'Que un agente revise el tuyo', en: 'Have an agent review yours' },
        },
        {
          key: 'terminal',
          es: {
            palabra: 'Terminal',
            corto: 'La ventana donde se escriben órdenes en vez de pulsar botones.',
            def: 'Muchos agentes trabajan ahí. Al principio impone, pero para empezar bastan tres o cuatro órdenes y el propio agente te las dice.',
            donde: 'Escribes lo primero y te contesta lo demás',
            asi: '$ pnpm dev\nVITE ready in 412 ms\nLocal: http://localhost:5173/',
          },
          en: {
            palabra: 'Terminal',
            corto: 'The window where you type commands instead of pressing buttons.',
            def: 'Many agents work there. It looks scary at first, but three or four commands are enough to start and the agent itself tells you which.',
            donde: 'You type the first line and it answers the rest',
            asi: '$ pnpm dev\nVITE ready in 412 ms\nLocal: http://localhost:5173/',
          },
        },
        {
          key: 'dependency',
          es: {
            palabra: 'Dependencia',
            corto: 'Código de otra persona que tu proyecto usa.',
            def: 'Te ahorra meses y mete en tu proyecto los fallos de otro. Antes de aceptar una, mira quién la mantiene y cuándo la tocaron por última vez.',
            donde: 'package.json',
            asi: '"dependencies": {\n  "react": "^19.2.8",\n  "lucide-react": "^1.30.0"\n}',
          },
          en: {
            palabra: 'Dependency',
            corto: 'Someone else\'s code that your project uses.',
            def: 'It saves you months and brings someone else\'s bugs into your project. Before accepting one the agent suggests, check who maintains it and when it was last touched.',
            donde: 'package.json',
            asi: '"dependencies": {\n  "react": "^19.2.8",\n  "lucide-react": "^1.30.0"\n}',
          },
        },
        {
          key: 'framework',
          es: {
            palabra: 'Framework',
            corto: 'Un esqueleto ya montado sobre el que construyes.',
            def: 'Trae tomadas las decisiones aburridas. Te ahorra semanas y, a cambio, te ata a su forma de hacer las cosas.',
            donde: 'Algunos, y en qué lenguaje se escriben',
            asi: 'Next.js    JavaScript\nVue        JavaScript\nDjango     Python\nLaravel    PHP',
          },
          en: {
            palabra: 'Framework',
            corto: 'A ready-made skeleton you build on.',
            def: 'The boring decisions come already made. It saves you weeks and, in return, ties you to its way of doing things.',
            donde: 'Some of them, and the language they use',
            asi: 'Next.js    JavaScript\nVue        JavaScript\nDjango     Python\nLaravel    PHP',
          },
        },
        {
          key: 'api',
          es: {
            palabra: 'API',
            corto: 'La puerta por la que un programa habla con otro.',
            def: 'Cuando una web enseña el tiempo o cobra con tarjeta, casi siempre se lo pide a otra empresa por su API.',
            donde: 'Preguntarle a GitHub por un usuario, y su respuesta',
            asi: 'GET https://api.github.com/users/octocat\n\n{ "name": "The Octocat",\n  "location": "San Francisco" }',
          },
          en: {
            palabra: 'API',
            corto: 'The door one program uses to talk to another.',
            def: 'When a site shows the weather or takes a card payment, it is almost always asking another company through its API.',
            donde: 'Asking GitHub about a user, and its answer',
            asi: 'GET https://api.github.com/users/octocat\n\n{ "name": "The Octocat",\n  "location": "San Francisco" }',
          },
        },
        {
          key: 'api-key',
          es: {
            palabra: 'Clave de API',
            corto: 'La contraseña con la que tu programa entra en otro.',
            def: 'Quien la tenga gasta en tu nombre. No se escribe dentro del código ni se sube a GitHub y, si se te escapa, se cambia por otra.',
            donde: '.env, un archivo que no sale de tu ordenador',
            asi: 'CLAVE_DEL_TIEMPO=aquí va la tuya',
          },
          en: {
            palabra: 'API key',
            corto: 'The password your program uses to get into another one.',
            def: 'Whoever has it spends in your name. It does not go inside the code or up to GitHub and, if it gets out, you replace it with a new one.',
            donde: '.env, a file that never leaves your computer',
            asi: 'WEATHER_KEY=yours goes here',
          },
          va: { seccion: 'skills', ficha: 'securo', es: 'Buscar si se te ha escapado una', en: 'Check whether one has leaked' },
        },
        {
          key: 'deploy',
          es: {
            palabra: 'Desplegar',
            corto: 'Poner tu web donde cualquiera pueda abrirla.',
            def: 'También se dice «subirla» o «publicarla». Hay sitios gratis para empezar y suele tardar un par de minutos.',
            donde: 'Lo que mandas cuando ya está',
            asi: 'https://tu-usuario.github.io',
          },
          en: {
            palabra: 'Deploy',
            corto: 'Putting your site where anyone can open it.',
            def: 'People also say "publish" or "ship". There are free places to start with and it usually takes a couple of minutes.',
            donde: 'What you send once it is up',
            asi: 'https://your-username.github.io',
          },
          va: { seccion: 'guia', ficha: 'first-link', es: 'Publicar tu primera página', en: 'Publish your first page' },
        },
        {
          key: 'local-production',
          es: {
            palabra: 'Local y producción',
            corto: 'Tu ordenador, y el sitio donde lo ve la gente.',
            def: 'En local puedes romper lo que quieras. Que algo funcione ahí no asegura que funcione publicado, así que se mira en los dos.',
            donde: 'La misma web, dos direcciones',
            asi: 'http://localhost:5173\nsolo la abres tú\n\nhttps://tu-usuario.github.io\nla abre cualquiera',
          },
          en: {
            palabra: 'Local and production',
            corto: 'Your computer, and the place where people see it.',
            def: 'Locally you can break whatever you like. Something working there does not mean it works once published, so you look at both.',
            donde: 'The same site, two addresses',
            asi: 'http://localhost:5173\nonly you can open it\n\nhttps://your-username.github.io\nanyone can open it',
          },
        },
      ],
    },
  ],
}

export const PALABRAS = GLOSARIO.grupos.flatMap((g) => g.palabras)

// Las de un grupo tal como las pinta la guía: la palabra y todo lo que se dice de ella.
export const palabrasDelGrupo = (grupo, lang) =>
  GLOSARIO.grupos.find((g) => g.key === grupo).palabras
    .map(({ [lang]: d }) => ({ palabra: d.palabra, def: `${d.corto} ${d.def}` }))
