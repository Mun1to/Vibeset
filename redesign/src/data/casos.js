// Los cuatro casos de `/start`: páginas que no son un encargo, cada una con una sola pieza
// que se toca. Las pintan `CasoView` y el HTML que se sirve, así que el texto vive aquí.
//
// Cada dato lleva su enlace en `fuentes` o dice que lo medimos nosotros. La respuesta del
// servidor MCP está copiada de una petición de verdad del día de `revisado`.

const MCP_URL = 'https://vibeset.dev/api/mcp'

export const CASOS = [
  {
    key: 'four-holes',
    fecha: '2026-12-28',
    revisado: '2026-12-28',
    busca: 'seguridad security rls supabase rate limit api key clave staging agujeros holes',
    agujeros: [
      {
        key: 'base',
        es: {
          nombre: 'La base de datos abierta',
          ataque: 'GET /rest/v1/users?select=email\n(con la clave pública de tu web)',
          abierto: '200\nana@example.com\nluis@example.com\n… y todos los demás',
          cerrado: '200\n[]\nCada persona ve solo lo suyo',
          pide: 'Activa RLS en todas las tablas y prueba con un usuario sin permisos que no puede leer datos de otro. Enséñame la prueba.',
        },
        en: {
          nombre: 'The open database',
          ataque: 'GET /rest/v1/users?select=email\n(with the public key from your site)',
          abierto: '200\nana@example.com\nluis@example.com\n… and everyone else',
          cerrado: '200\n[]\nEach person only sees their own rows',
          pide: 'Turn on RLS for every table and test with a user without permission that they cannot read anyone else’s data. Show me the test.',
        },
      },
      {
        key: 'pruebas',
        es: {
          nombre: 'La web de pruebas pública',
          ataque: 'GET https://staging.tuweb.example/admin\n(la dirección se adivina)',
          abierto: '200\nEntra y ve los datos con los que probabas',
          cerrado: '401\nPide usuario y contraseña',
          pide: 'Busca todas las direcciones de pruebas de este proyecto, ponles contraseña y usa solo datos inventados. Dime cómo lo has comprobado.',
        },
        en: {
          nombre: 'The public staging site',
          ataque: 'GET https://staging.yoursite.example/admin\n(the address is easy to guess)',
          abierto: '200\nThey get in and see your test data',
          cerrado: '401\nIt asks for a user and password',
          pide: 'Find every test or preview address of this project, put a password on it and use made-up data only. Tell me how you checked.',
        },
      },
      {
        key: 'freno',
        es: {
          nombre: 'El login sin límite',
          ataque: 'POST /login\n(un programa prueba miles de contraseñas)',
          abierto: '401, 401, 401, 401, 401…\nNada lo para hasta que acierta',
          cerrado: '429 Too Many Requests\nDespués de unos pocos intentos, a esperar',
          pide: 'Pon un límite de intentos en el login, en los formularios y en cada dirección delicada. Lanza una prueba que demuestre que corta.',
        },
        en: {
          nombre: 'The login with no limit',
          ataque: 'POST /login\n(a script tries thousands of passwords)',
          abierto: '401, 401, 401, 401, 401…\nNothing stops it until one works',
          cerrado: '429 Too Many Requests\nAfter a few tries, it has to wait',
          pide: 'Add an attempt limit to the login, the forms and every sensitive address. Run a test that proves it blocks.',
        },
      },
      {
        key: 'clave',
        es: {
          nombre: 'La clave en la página',
          ataque: 'Clic derecho, «Ver código fuente»\ny buscar «sk-»',
          abierto: 'const apiKey = "sk-…"\nAhora la clave es de quien la lea',
          cerrado: 'fetch("/api/chat")\nLa clave se queda en tu servidor',
          pide: 'Busca claves secretas en el código que llega al navegador. Muévelas al servidor y dime cuáles tengo que cambiar porque ya estuvieron a la vista.',
        },
        en: {
          nombre: 'The key inside the page',
          ataque: 'Right click, “View page source”\nand search for “sk-”',
          abierto: 'const apiKey = "sk-…"\nThe key now belongs to whoever reads it',
          cerrado: 'fetch("/api/chat")\nThe key stays on your server',
          pide: 'Look for secret keys in the code sent to the browser. Move them to the server and tell me which ones to replace because they were already exposed.',
        },
      },
    ],
    fuentes: [
      { es: 'Supabase: seguridad por filas (RLS)', en: 'Supabase: Row Level Security', url: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
      { es: 'Cloudflare: direcciones de prueba y quién las ve', en: 'Cloudflare: preview deployments and who sees them', url: 'https://developers.cloudflare.com/pages/configuration/preview-deployments/' },
      { es: 'OWASP: consumo sin límite', en: 'OWASP: unrestricted resource consumption', url: 'https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/' },
      { es: 'Vite: qué variables acaban en el navegador', en: 'Vite: which variables end up in the browser', url: 'https://vite.dev/guide/env-and-mode' },
    ],
    es: {
      nombre: 'Los cuatro agujeros',
      metaTitulo: 'Los 4 agujeros de una app hecha con IA, y cómo cerrarlos',
      metaDesc: 'Base de datos abierta, web de pruebas pública, login sin límite y claves a la vista. Míralos pasar y copia qué pedirle a tu agente.',
      frase: 'Tu app funciona. Ahora mírala como la mira un desconocido.',
      muestra: ['> GET /users?select=email', '✗ ana@example.com', '✗ luis@example.com', '✗ … y todos los demás'],
      entra: 'Lo que hace el desconocido',
      sale: 'Lo que le contesta tu app',
      cerrar: 'Cerrar el agujero',
      abrir: 'Volver a abrirlo',
      cuenta: (n) => `${n} de 4 cerrados`,
      pideRotulo: 'Pídele esto a tu agente',
      nota: 'Los ejemplos son inventados. Los cuatro fallos son los que revisamos antes de publicar.',
    },
    en: {
      nombre: 'The four holes',
      metaTitulo: 'The 4 holes in an AI-built app, and how to close them',
      metaDesc: 'Open database, public staging site, login with no limit and exposed keys. Watch each one happen and copy what to ask your agent.',
      frase: 'Your app works. Now look at it the way a stranger does.',
      muestra: ['> GET /users?select=email', '✗ ana@example.com', '✗ luis@example.com', '✗ … and everyone else'],
      entra: 'What the stranger does',
      sale: 'What your app answers',
      cerrar: 'Close the hole',
      abrir: 'Open it again',
      cuenta: (n) => `${n} of 4 closed`,
      pideRotulo: 'Ask your agent for this',
      nota: 'The examples are made up. These are the four faults we check before publishing.',
    },
  },
  {
    key: 'fake-attack',
    fecha: '2026-12-28',
    revisado: '2026-12-28',
    busca: 'ataque attack trafico traffic 405 bucle loop peticiones requests mcp',
    fuentes: [
      { es: 'Especificación de MCP: qué contestar a ese GET', en: 'MCP specification: how to answer that GET', url: 'https://modelcontextprotocol.io/specification/2025-06-18/basic/transports' },
      { es: 'El código del arreglo, en nuestro repositorio', en: 'The fix, in our repository', url: 'https://github.com/Mun1to/Vibeset/blob/main/redesign/functions/api/mcp.js' },
    ],
    es: {
      nombre: 'El ataque que no era',
      metaTitulo: '117.764 peticiones que parecían un ataque y eran nuestro código',
      metaDesc: 'Un servidor MCP que contestaba 200 donde debía decir 405 puso a una máquina en bucle. Míralo girar y arréglalo.',
      frase: '117.764 peticiones en nueve horas. Parecía un ataque. Era una línea nuestra.',
      muestra: ['> GET /api/mcp   200', '> GET /api/mcp   200', '> GET /api/mcp   200', '✗ 3,5 por segundo'],
      contador: 'peticiones desde que has abierto la página, a la velocidad real',
      arreglar: 'Poner el arreglo',
      romper: 'Volver al fallo',
      roto: 'El cliente pedía escuchar. Contestábamos «todo bien» y colgábamos. Volvía a llamar al instante.',
      arreglado: 'Ahora contestamos «aquí no hay nada que escuchar». El cliente deja de volver.',
      datos: [['3,5', 'por segundo'], ['1', 'sola máquina'], ['405', 'la respuesta que faltaba']],
      leccion: 'Antes de bloquear a nadie, mira qué pide, desde cuántos sitios y qué le contestas.',
      nota: 'Medido por nosotros el 31 de agosto de 2026.',
    },
    en: {
      nombre: 'The attack that wasn’t',
      metaTitulo: '117,764 requests that looked like an attack and were our code',
      metaDesc: 'An MCP server answered 200 where it had to say 405 and sent one machine into a loop. Watch it spin, then fix it.',
      frase: '117,764 requests in nine hours. It looked like an attack. It was one of our lines.',
      muestra: ['> GET /api/mcp   200', '> GET /api/mcp   200', '> GET /api/mcp   200', '✗ 3.5 a second'],
      contador: 'requests since you opened this page, at the real speed',
      arreglar: 'Apply the fix',
      romper: 'Bring the fault back',
      roto: 'The client asked to listen. We said “all good” and hung up. It called back at once.',
      arreglado: 'Now we answer “there is nothing to listen to here”. The client stops coming back.',
      datos: [['3.5', 'a second'], ['1', 'single machine'], ['405', 'the answer we were missing']],
      leccion: 'Before you block anyone, check what they ask for, from how many places and what you answer.',
      nota: 'Measured by us on 31 August 2026.',
    },
  },
  {
    key: 'show-your-project',
    fecha: '2026-12-28',
    revisado: '2026-12-28',
    busca: 'portfolio readme entrevista interview enseñar show proyecto project copiado copied cv',
    campos: [
      {
        key: 'quien',
        es: { rotulo: '¿Qué problema quita, y a quién?', hueco: 'Mi vecina apuntaba los turnos en papel y se le pisaban', titulo: 'El problema' },
        en: { rotulo: 'What problem does it remove, and for whom?', hueco: 'My neighbour kept bookings on paper and they clashed', titulo: 'The problem' },
      },
      {
        key: 'decision',
        es: { rotulo: '¿Qué decidiste tú y qué descartaste?', hueco: 'Sin cuentas: un enlace por cliente. Descarté el login', titulo: 'Lo que decidí' },
        en: { rotulo: 'What did you decide, and what did you drop?', hueco: 'No accounts, one link per customer. I dropped the login', titulo: 'What I decided' },
      },
      {
        key: 'prueba',
        es: { rotulo: '¿Qué has comprobado tú?', hueco: 'Reservé dos veces la misma hora y la segunda no entró', titulo: 'Lo que comprobé' },
        en: { rotulo: 'What did you check yourself?', hueco: 'I booked the same hour twice and the second one failed', titulo: 'What I checked' },
      },
      {
        key: 'ia',
        es: { rotulo: '¿Qué hizo la IA?', hueco: 'El agente escribió la primera versión. Yo la probé y la corregí', titulo: 'Cómo usé la IA' },
        en: { rotulo: 'What did the AI do?', hueco: 'The agent wrote the first version. I tested and fixed it', titulo: 'How I used AI' },
      },
    ],
    fuentes: [
      { es: 'GitHub: para qué sirve el README', en: 'GitHub: what a README is for', url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes' },
      { es: 'Así contamos nosotros qué hizo la IA en este repositorio', en: 'How we say what AI did in this repository', url: 'https://github.com/Mun1to/Vibeset/blob/main/AI-AUDIT.md' },
    ],
    es: {
      nombre: 'Enseña tu proyecto',
      metaTitulo: 'Cómo enseñar un proyecto hecho con IA sin que parezca copiado',
      metaDesc: 'Contesta cuatro preguntas y mira cómo tu README deja de sonar a plantilla. Lo que decidiste y comprobaste es lo tuyo.',
      frase: 'Lo que no se copia es lo que decidiste y lo que comprobaste.',
      muestra: ['# Lo que decidí', 'Un enlace por cliente, sin login', '# Lo que comprobé', '✓ No entran dos a la misma hora'],
      vacio: '# Mi app\nUna aplicación moderna, potente y fácil de usar, creada con IA.',
      falta: 'Contesta las cuatro y esa frase desaparece.',
      titulo: '# Lo que enseño',
      copiar: 'Copiar mi README',
      nota: 'Lo que escribas se queda en tu navegador.',
    },
    en: {
      nombre: 'Show your project',
      metaTitulo: 'How to show an AI-built project without it looking copied',
      metaDesc: 'Answer four questions and watch your README stop sounding like a template. What you decided and checked is yours.',
      frase: 'What nobody can copy is what you decided and what you checked.',
      muestra: ['# What I decided', 'One link per customer, no login', '# What I checked', '✓ No two bookings at the same hour'],
      vacio: '# My app\nA modern, powerful and easy to use application, built with AI.',
      falta: 'Answer all four and that sentence goes away.',
      titulo: '# What I am showing',
      copiar: 'Copy my README',
      nota: 'What you type stays in your browser.',
    },
  },
  {
    key: 'what-is-mcp',
    fecha: '2026-12-28',
    revisado: '2026-12-28',
    busca: 'mcp model context protocol conectar connect claude code codex cursor vs code servidor server',
    url: MCP_URL,
    pasos: [
      {
        key: 'saludo',
        manda: { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'you', version: '1.0' } } },
        contesta: { jsonrpc: '2.0', id: 1, result: { protocolVersion: '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'vibeset', version: '0.1.0' } } },
        es: { nombre: 'Saludar', dice: 'Tu agente se presenta. El servidor dice quién es y qué sabe hacer.' },
        en: { nombre: 'Say hello', dice: 'Your agent introduces itself. The server says who it is and what it can do.' },
      },
      {
        key: 'lista',
        manda: { jsonrpc: '2.0', id: 2, method: 'tools/list' },
        contesta: { jsonrpc: '2.0', id: 2, result: { tools: [{ name: 'search' }, { name: 'get_item' }, { name: 'list_registries' }, { name: 'search_icons' }] } },
        es: { nombre: 'Preguntar qué hay', dice: 'Pide la lista de herramientas. Cada una es una acción que puede usar.' },
        en: { nombre: 'Ask what there is', dice: 'It asks for the list of tools. Each one is an action it can use.' },
      },
      {
        key: 'buscar',
        manda: { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'search', arguments: { query: 'button', tipo: 'component', lang: 'en', limit: 2 } } },
        contesta: { jsonrpc: '2.0', id: 3, result: { structuredContent: { results: [{ id: 'component:colorDepth', description: 'ten materials for one button' }, { id: 'component:botonMantener', description: 'confirmed by holding it down, no dialog in between' }], count: 2 } } },
        es: { nombre: 'Usar una', dice: 'Busca botones en nuestro catálogo y recibe datos que puede leer.' },
        en: { nombre: 'Use one', dice: 'It searches our catalogue for buttons and gets data it can read.' },
      },
    ],
    agentes: [
      { key: 'claude', nombre: 'Claude Code', codigo: `claude mcp add --transport http vibeset ${MCP_URL}`, url: 'https://code.claude.com/docs/en/mcp', es: 'En la terminal:', en: 'In the terminal:' },
      { key: 'codex', nombre: 'Codex', codigo: `codex mcp add vibeset --url ${MCP_URL}`, url: 'https://learn.chatgpt.com/docs/extend/mcp?surface=cli', es: 'En la terminal:', en: 'In the terminal:' },
      { key: 'cursor', nombre: 'Cursor', codigo: `{\n  "mcpServers": {\n    "vibeset": { "url": "${MCP_URL}" }\n  }\n}`, url: 'https://cursor.com/docs/context/mcp', es: 'En el archivo ~/.cursor/mcp.json:', en: 'In the file ~/.cursor/mcp.json:' },
      { key: 'vscode', nombre: 'VS Code', codigo: MCP_URL, url: 'https://code.visualstudio.com/docs/agent-customization/mcp-servers', es: 'Abre «Chat: Open Customizations», MCP Servers, Add Server, HTTP, y pega:', en: 'Open “Chat: Open Customizations”, MCP Servers, Add Server, HTTP, then paste:' },
    ],
    fuentes: [
      { es: 'Qué es MCP, en su especificación', en: 'What MCP is, in its specification', url: 'https://modelcontextprotocol.io/specification/2025-06-18/basic/transports' },
      { es: 'Las respuestas son las de nuestro servidor el 28 de diciembre de 2026, recortadas', en: 'The answers are from our server on 28 December 2026, shortened', url: 'https://github.com/Mun1to/Vibeset/blob/main/MCP.md' },
    ],
    es: {
      nombre: 'Qué es MCP',
      metaTitulo: 'Qué es MCP, viendo una petición de verdad',
      metaDesc: 'MCP es el enchufe por el que tu agente usa herramientas de fuera. Mira lo que se manda y se contesta, y conéctalo.',
      frase: 'MCP es el enchufe por el que tu agente usa herramientas de fuera. Esto es lo que se dicen.',
      muestra: ['> tools/list', '✓ search', '✓ get_item', '✓ search_icons'],
      manda: 'Tu agente manda',
      contesta: 'Vibeset contesta',
      enviar: 'Enviarla ahora desde aquí',
      enviando: 'Enviando…',
      vivo: 'Recién contestado por el servidor.',
      fallo: 'Desde aquí no ha salido. Arriba queda la respuesta guardada.',
      conecta: 'Conéctalo a tu agente',
      nota: 'JSON es la forma de escribir datos que usan los dos lados. Nuestro servidor solo deja leer.',
      doc: 'Cómo lo explica su documentación',
    },
    en: {
      nombre: 'What MCP is',
      metaTitulo: 'What MCP is, seen through a real request',
      metaDesc: 'MCP is the socket your agent uses to reach outside tools. See what is sent and answered, then connect it.',
      frase: 'MCP is the socket your agent uses to reach outside tools. This is what they say to each other.',
      muestra: ['> tools/list', '✓ search', '✓ get_item', '✓ search_icons'],
      manda: 'Your agent sends',
      contesta: 'Vibeset answers',
      enviar: 'Send it now from here',
      enviando: 'Sending…',
      vivo: 'Just answered by the server.',
      fallo: 'It did not get through from here. The saved answer is above.',
      conecta: 'Connect it to your agent',
      nota: 'JSON is the way both sides write data. Our server is read only.',
      doc: 'How its documentation explains it',
    },
  },
]

export const casoDe = (key) => CASOS.find((c) => c.key === key)

// El README que sale de lo que se ha contestado: lo vacío no aparece.
export function readmeDe(caso, valores, lang) {
  const puestos = caso.campos.filter((c) => valores[c.key]?.trim())
  if (!puestos.length) return caso[lang].vacio
  const partes = puestos.map((c) => `## ${c[lang].titulo}\n${valores[c.key].trim()}`)
  return [caso[lang].titulo, ...(puestos.length < caso.campos.length ? [caso[lang].vacio.split('\n')[1]] : []), ...partes].join('\n\n')
}
