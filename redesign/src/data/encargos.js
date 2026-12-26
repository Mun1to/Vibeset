// Los encargos de /start: cosas que se hacen de principio a fin siguiendo la página.
//
// Cada uno es una dirección (`/start/<key>`) con sus pasos, uno cada vez en pantalla.
// Quien los lee no conoce las palabras, así que cada una rara se explica en la misma
// frase la primera vez que sale, y ningún párrafo pasa de treinta palabras.
//
// Lo que caduca (un precio, un plan gratis, dónde está un botón de otra web) lleva su
// fecha en `revisado`, que es la que se enseña. Al volver a comprobarlo se cambia ahí.
//
// Los ejemplos de `data/ejemplos/` son lo que contestó un agente de verdad a la
// petición que se copia en la página, sin retocar: quién fue y qué día está en el pie
// de cada uno. Si se cambia una petición, se repite el ejemplo. Los de `check` son la
// excepción: llevan un fallo puesto, y se dice al pie de cada pieza.
//
// `{nombre}` y compañía son los huecos que rellena quien lee.
export const ENCARGOS = [
  {
    key: 'first-link',
    fecha: '2026-12-26',
    revisado: '2026-12-26',
    probado: ['Claude Sonnet 5.6', 'Claude Haiku 5.5'],

    campos: [
      {
        id: 'nombre',
        es: { rotulo: 'Cómo te llamas', hueco: 'tu nombre', ejemplo: 'Lucía Vega' },
        en: { rotulo: 'Your name', hueco: 'your name', ejemplo: 'Priya Nair' },
      },
      {
        id: 'estudios',
        es: { rotulo: 'Qué acabas de terminar', hueco: 'lo que has terminado', ejemplo: 'DAM, el grado superior de desarrollo de aplicaciones' },
        en: { rotulo: 'What you have just finished', hueco: 'what you have finished', ejemplo: 'a computer science degree' },
      },
      {
        id: 'proyecto',
        es: { rotulo: 'Algo que hayas hecho', hueco: 'algo que hayas hecho', ejemplo: 'una app de Android para apuntar los turnos de una cafetería, mi proyecto final' },
        en: { rotulo: 'Something you have built', hueco: 'something you have built', ejemplo: 'a room booking site for my university library, my final-year project' },
      },
      {
        id: 'contacto',
        es: { rotulo: 'Por dónde te pueden escribir', hueco: 'LinkedIn o correo', ejemplo: 'LinkedIn' },
        en: { rotulo: 'Where people can write to you', hueco: 'LinkedIn or email', ejemplo: 'LinkedIn' },
      },
    ],

    // La petición, en sus cuatro partes. `por` es lo que pasa sin esa parte.
    peticion: [
      {
        id: 'que',
        es: {
          rotulo: 'Qué quieres y para quién',
          texto: 'Hazme una página web para poner su enlace en mi currículum. La va a abrir quien busque a alguien para un primer trabajo, desde el móvil y con prisa.',
          por: 'Sin decir quién la va a abrir, diseña para cualquiera.',
        },
        en: {
          rotulo: 'What you want and who it is for',
          texto: 'Make me a web page I can link to from my CV. Whoever opens it is hiring for a first job, on their phone and in a hurry.',
          por: 'Leave out who will open it and it designs for nobody in particular.',
        },
      },
      {
        id: 'datos',
        es: {
          rotulo: 'Lo que sabe de ti',
          texto: 'Soy {nombre} y acabo de terminar {estudios}.\nHe hecho esto: {proyecto}.\nSe me puede escribir por {contacto}.',
          por: 'Lo que no le cuentes, o lo deja en blanco o se lo inventa.',
        },
        en: {
          rotulo: 'What it knows about you',
          texto: "I'm {nombre} and I've just finished {estudios}.\nI've built this: {proyecto}.\nYou can reach me on {contacto}.",
          por: 'Whatever you do not tell it, it either leaves blank or makes up.',
        },
      },
      {
        id: 'con',
        es: {
          rotulo: 'Con qué se hace',
          texto: 'Todo en un solo archivo, index.html, con el estilo dentro y sin cargar nada de otras webs.',
          por: 'Un solo archivo se abre con doble clic y se sube de una vez.',
        },
        en: {
          rotulo: 'What it is made with',
          texto: 'Everything in one file, index.html, with the styles inside and nothing loaded from other sites.',
          por: 'A single file opens with a double click and uploads in one go.',
        },
      },
      {
        id: 'limites',
        es: {
          rotulo: 'Dónde no puede fallar',
          texto: 'Límites:\n- En un móvil de 360 píxeles de ancho, nada se sale por los lados.\n- No inventes nada sobre mí. Lo que te falte, déjalo entre corchetes y dímelo al final.\n- Ni teléfono ni dirección.\n- Cuando acabes, dime qué has decidido por tu cuenta y qué tengo que comprobar.',
          por: 'Sin límites, Claude Haiku 5.5 le puso a Lucía siete conocimientos que nadie le había dicho.',
        },
        en: {
          rotulo: 'Where it must not fail',
          texto: "Limits:\n- On a phone 360 pixels wide, nothing runs off the sides.\n- Don't make anything up about me. Leave whatever is missing in square brackets and tell me at the end.\n- No phone number and no home address.\n- When you finish, tell me what you decided on your own and what I should check.",
          por: 'Without limits, Claude Haiku 5.5 gave Priya ten skills nobody had mentioned.',
        },
      },
    ],

    es: {
      nombre: 'Ten un enlace para tu currículum',
      metaTitulo: 'Publica gratis la web que te ha hecho la IA',
      metaDesc: 'Ocho pasos para tener una página con tu nombre y tu enlace: la petición que se copia, qué mirar antes de publicarla y cómo subirla gratis.',
      frase: 'Una página con tu nombre y lo que has hecho, publicada gratis en una dirección tuya.',
      necesitas: [
        ['Con qué', 'Los dos primeros pasos, desde el móvil. El resto, con un ordenador.'],
        ['Cuentas', 'La de tu asistente y una en GitHub, donde se guarda y se enseña código.'],
        ['Cuesta', 'Nada, y no se instala nada.'],
      ],
      acabar: 'Ya tengo mi enlace',
      fin: {
        titulo: 'Ya tienes enlace',
        texto: 'Cuando cambies algo, sube otra vez el index.html. La dirección es la misma, así que el currículum no se toca.',
        entrevistaTitulo: 'Si te preguntan por ella en una entrevista',
        entrevista: 'Cuenta qué pediste, qué revisaste y qué cambiaste. Así ven cómo trabajas.',
        ejemplo: '«Le puse de límite que no inventara nada sobre mí: dejó huecos y los rellené yo. La probé a 360 píxeles de ancho antes de publicarla.»',
      },
    },
    en: {
      nombre: 'Get a link for your CV',
      metaTitulo: 'Put the website AI built you online for free',
      metaDesc: 'Eight steps to a page with your name and your own link: the request to copy, what to check before you publish it and how to put it online for free.',
      frase: 'One page with your name and what you have built, online for free at an address of your own.',
      necesitas: [
        ['You need', 'Your phone for the first two steps. A computer for the rest.'],
        ['Accounts', 'One with your assistant and one on GitHub, where people keep and show code.'],
        ['It costs', 'Nothing, and there is nothing to install.'],
      ],
      acabar: 'I have my link',
      fin: {
        titulo: 'You have your link',
        texto: 'When you change something, upload index.html again. The address stays the same, so your CV does not need touching.',
        entrevistaTitulo: 'If they ask about it in an interview',
        entrevista: 'Say what you asked for, what you checked and what you changed. That shows them how you work.',
        ejemplo: '"I told it not to make anything up about me, so it left gaps and I filled them in. I tried it at 360 pixels wide before publishing it."',
      },
    },

    pasos: [
      {
        id: 'decide',
        rellena: 'campos',
        muestra: { tipo: 'huecos', parte: 'datos' },
        es: {
          verbo: 'Decide',
          titulo: 'Decide qué va a decir de ti',
          texto: 'Con cuatro datos, la petición se escribe sola. Vale un trabajo de clase. Lo que pongas se queda en tu navegador.',
        },
        en: {
          verbo: 'Decide',
          titulo: 'Decide what it says about you',
          texto: 'Four details and the request writes itself. Coursework counts. What you type stays in your browser.',
        },
      },
      {
        id: 'pide',
        copia: 'peticion',
        muestra: { tipo: 'peticion' },
        abre: [
          { es: 'Abrir ChatGPT', en: 'Open ChatGPT', url: 'https://chatgpt.com/' },
          { es: 'Abrir Claude', en: 'Open Claude', url: 'https://claude.ai/' },
          { es: 'Abrir Gemini', en: 'Open Gemini', url: 'https://gemini.google.com/' },
        ],
        es: {
          verbo: 'Pide',
          titulo: 'Pídesela a un asistente',
          texto: 'Copia la petición y pégala en el asistente que uses. Si no tienes ninguno, estos tres tienen plan gratis.',
          copiar: 'Copiar la petición',
        },
        en: {
          verbo: 'Ask',
          titulo: 'Ask an assistant for it',
          texto: 'Copy the request and paste it into whichever assistant you use. If you have none, these three have a free plan.',
          copiar: 'Copy the request',
        },
        comprueba: [
          { es: 'Te da un bloque de código que empieza por <!DOCTYPE html>.', en: 'It gives you a block of code that starts with <!DOCTYPE html>.' },
          { es: 'Te dice qué ha decidido por su cuenta y qué tienes que mirar.', en: 'It says what it decided on its own and what you should check.' },
        ],
      },
      {
        id: 'guarda',
        ordenador: true,
        muestra: { tipo: 'telefono', ejemplo: 1, marca: 'huecos' },
        es: {
          verbo: 'Guarda',
          titulo: 'Guárdala y ábrela',
          texto: 'Si tu asistente deja descargar el archivo, descárgalo. Si no, copia el código, pégalo en un editor de texto y guárdalo como index.html.',
          aviso: 'En el Bloc de notas, al guardar, elige «Todos los archivos»: así no le añade .txt al nombre.',
          avisoMac: 'En TextEdit, antes de pegar, elige Formato y «Convertir a texto sin formato».',
          nota: 'Lo que no sabía de Lucía, entre corchetes',
          notaEnlace: 'Este botón aún no lleva a ningún sitio',
          pie: 'Lo que contestó Claude Sonnet 5.6 a esa petición el 26 de diciembre de 2026, con datos de ejemplo.',
        },
        en: {
          verbo: 'Save',
          titulo: 'Save it and open it',
          texto: 'If your assistant lets you download the file, do that. If not, copy the code, paste it into a text editor and save it as index.html.',
          aviso: 'In Notepad, choose "All files" when you save, so it does not add .txt to the name.',
          avisoMac: 'In TextEdit, choose Format and "Make Plain Text" before you paste.',
          nota: 'What it did not know about Priya, in square brackets',
          notaEnlace: 'This button does not go anywhere yet',
          pie: 'What Claude Sonnet 5.6 answered to that request on December 26, 2026, with made-up details.',
        },
        comprueba: [
          { es: 'Con doble clic se abre en el navegador, con tu nombre arriba.', en: 'A double click opens it in your browser, with your name at the top.' },
          { es: 'No dice nada de ti que no le hayas contado.', en: 'It says nothing about you that you did not tell it.' },
          { es: 'Tienes apuntado lo que ha dejado entre corchetes.', en: 'You have noted down what it left in square brackets.' },
        ],
      },
      {
        id: 'mira',
        ordenador: true,
        muestra: { tipo: 'ventana', ejemplo: 1 },
        es: {
          verbo: 'Mira',
          titulo: 'Mírala a lo ancho de un móvil',
          texto: 'Ahí la van a abrir. En Chrome, Edge o Firefox: botón derecho, «Inspeccionar», el icono del móvil y, arriba, 360 de ancho.',
          pie: 'Es la misma página. Llévala a 360 y mira si algo se sale.',
        },
        en: {
          verbo: 'Look',
          titulo: 'Look at it at phone width',
          texto: 'That is where people will open it. In Chrome, Edge or Firefox: right click, "Inspect", the phone icon and, at the top, 360 wide.',
          pie: 'It is the same page. Take it down to 360 and see whether anything runs off.',
        },
        comprueba: [
          { es: 'Nada se sale por la derecha.', en: 'Nothing runs off the right.' },
          { es: 'Se lee sin ampliar.', en: 'You can read it without zooming in.' },
          { es: 'Sin bajar, ya se ve quién eres y cómo escribirte.', en: 'Without scrolling, you can see who you are and how to reach you.' },
        ],
      },
      {
        id: 'corrige',
        rellena: 'falta',
        copia: 'falta',
        muestra: { tipo: 'telefono', ejemplo: 2, antes: 1, marca: 'cambios' },
        es: {
          verbo: 'Corrige',
          titulo: 'Dile lo que falta',
          texto: 'Una línea por cada hueco y por cada cosa que no te convenza. Va en la misma conversación.',
          campo: 'Lo que falta, una cosa por línea',
          ejemplo: 'LinkedIn: linkedin.com/in/lucia-vega-ejemplo\nHecha con Kotlin, Room y Android Studio.\nLa hice sola.',
          hueco: 'una línea por cada hueco',
          mensaje: 'Rellena los huecos con esto y devuélveme el archivo entero:\n{falta}\nEl hueco que no esté aquí, quítalo con su título. Lo demás, déjalo como está.',
          copiar: 'Copiar el mensaje',
          nota: 'Lo que cambió. Lo demás lo dejó como estaba',
          pie: 'Su segunda respuesta, a un mensaje como este. Guarda la tuya encima del index.html de antes.',
        },
        en: {
          verbo: 'Fix',
          titulo: 'Tell it what is missing',
          texto: 'One line for every gap and for anything you are not happy with. It goes in the same chat.',
          campo: 'What is missing, one thing per line',
          ejemplo: 'LinkedIn: linkedin.com/in/priya-nair-example\nBuilt with Python, Django and PostgreSQL.\nI built it on my own.',
          hueco: 'one line for every gap',
          mensaje: "Fill the gaps with this and give me back the whole file:\n{falta}\nRemove any gap that isn't covered here, heading included. Leave everything else as it is.",
          copiar: 'Copy the message',
          nota: 'What it changed. It left the rest alone',
          pie: 'Its second answer, to a message like this one. Save yours over the index.html you had.',
        },
        comprueba: [
          { es: 'Buscas «[» con Ctrl+F y no queda ninguno.', en: 'You search for "[" with Ctrl+F and there are none left.', solo: 'ordenador' },
          { es: 'El botón de contacto abre tu perfil.', en: 'The contact button opens your profile.' },
          { es: 'Lo que ya estaba bien sigue igual.', en: 'Everything that was fine is still the same.' },
        ],
      },
      {
        id: 'crea',
        ordenador: true,
        rellena: 'usuario',
        abre: [
          { es: 'Abrir el formulario', en: 'Open the form', url: 'https://github.com/new?name={usuario}.github.io&visibility=public&owner=%40me', sin: 'https://github.com/new', principal: true },
          { es: 'Crear la cuenta', en: 'Create the account', url: 'https://github.com/signup' },
        ],
        muestra: {
          tipo: 'panel',
          titulo: 'Create a new repository',
          filas: [
            { tipo: 'campo', rotulo: 'Repository name', valor: '{usuario}.github.io', es: 'El nombre: tu usuario y .github.io', en: 'The name: your username and .github.io' },
            { tipo: 'elige', rotulo: 'Visibility', valor: 'Public', es: 'Pública. En el plan gratis, la página solo sale así', en: 'On the free plan, only a public one can be a web page' },
            { tipo: 'activa', rotulo: 'Add README', valor: 'On', es: 'Actívalo: deja la carpeta lista para recibir tu archivo', en: 'Switch it on: it leaves the folder ready for your file' },
            { tipo: 'boton', valor: 'Create repository', es: 'Crear el repositorio, que es como llaman a la carpeta', en: 'A repository is what they call the folder' },
          ],
        },
        es: {
          verbo: 'Crea',
          titulo: 'Crea tu carpeta en GitHub',
          texto: 'Si no tienes cuenta, créala y confirma el correo. Escribe aquí tu usuario y el formulario se abre con el nombre puesto.',
          campo: 'Tu usuario de GitHub',
          ejemplo: 'lucia-vega-ejemplo',
          hueco: 'tu-usuario',
          aviso: 'Será pública: cualquiera puede leer lo que subas, y lo que borres se queda en el historial.',
          noSale: 'Estoy publicando mi página en GitHub Pages desde el navegador y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Create',
          titulo: 'Create your folder on GitHub',
          texto: 'No account yet? Create one and confirm your email. Type your username here and the form opens with the name filled in.',
          campo: 'Your GitHub username',
          ejemplo: 'priya-nair-example',
          hueco: 'your-username',
          aviso: 'It will be public: anyone can read what you upload, and what you delete stays in the history.',
          noSale: 'I am publishing my page on GitHub Pages from the browser and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'Se llama como tu usuario seguido de .github.io, sin mayúsculas.', en: 'It is named after your username followed by .github.io, all in lower case.' },
          { es: 'Al lado del nombre pone Public.', en: 'It says Public next to the name.' },
        ],
      },
      {
        id: 'sube',
        ordenador: true,
        abre: [
          { es: 'Abrir la subida', en: 'Open the upload page', url: 'https://github.com/{usuario}/{usuario}.github.io/upload/main', sin: 'https://github.com/', principal: true },
        ],
        muestra: {
          tipo: 'panel',
          titulo: '{usuario}.github.io',
          filas: [
            { tipo: 'elige', rotulo: 'Add file', valor: 'Upload files', es: 'Añadir archivo y, dentro, subir archivos', en: 'Under "Add file", choose "Upload files"' },
            { tipo: 'suelta', valor: 'index.html', es: 'Arrastra aquí tu archivo', en: 'Drop your file here' },
            { tipo: 'boton', valor: 'Commit changes', es: 'Guardar los cambios', en: 'This is how you save on GitHub' },
          ],
        },
        es: {
          verbo: 'Sube',
          titulo: 'Sube tu index.html',
          texto: 'Se abre la página de subir archivos de tu carpeta. Arrastra el index.html y acaba con el botón verde.',
          noSale: 'Estoy subiendo mi index.html a GitHub desde el navegador y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Upload',
          titulo: 'Upload your index.html',
          texto: 'It opens the upload page of your folder. Drop your index.html there and finish with the green button.',
          noSale: 'I am uploading my index.html to GitHub from the browser and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'En la lista de archivos sale index.html, no index.html.txt.', en: 'The file list shows index.html, not index.html.txt.' },
          { es: 'Está suelto en la lista, fuera de cualquier carpeta.', en: 'It sits in the list itself, not inside another folder.' },
        ],
      },
      {
        id: 'publica',
        ordenador: true,
        copia: 'enlace',
        abre: [
          { es: 'Abrir los ajustes', en: 'Open the settings', url: 'https://github.com/{usuario}/{usuario}.github.io/settings/pages', sin: 'https://github.com/', principal: true },
        ],
        muestra: {
          tipo: 'panel',
          titulo: 'Settings / Pages',
          filas: [
            { tipo: 'elige', rotulo: 'Source', valor: 'Deploy from a branch', es: 'De dónde sale la página', en: 'Where the page comes from' },
            { tipo: 'elige', rotulo: 'Branch', valor: 'main', es: 'Rama: la versión de tu carpeta que se publica. Si ya pone main, está encendida', en: 'The version of your folder that goes live. If it already says main, it is on' },
            { tipo: 'boton', valor: 'Save', es: 'Guardar. Puede tardar diez minutos en salir', en: 'It can take ten minutes to appear' },
          ],
        },
        es: {
          verbo: 'Publica',
          titulo: 'Enciéndela y copia tu enlace',
          texto: 'Se abren los ajustes de tu página: Settings y, dentro, Pages. Déjalos como en el dibujo y tu enlace empieza a funcionar.',
          copiar: 'Copiar mi enlace',
          noSale: 'He activado GitHub Pages en mi repositorio y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Publish',
          titulo: 'Switch it on and copy your link',
          texto: 'It opens the settings of your page: Settings and, inside, Pages. Set them as in the drawing and your link starts working.',
          copiar: 'Copy my link',
          noSale: 'I switched on GitHub Pages in my repository and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'Se abre en tu móvil sin haber entrado en GitHub.', en: 'It opens on your phone without being signed in to GitHub.' },
          { es: 'Está arriba en tu currículum y, dentro del PDF, el enlace se pulsa.', en: 'It sits at the top of your CV and you can tap it inside the PDF.' },
        ],
      },
    ],
  },

  // Cinco piezas que hizo un agente, cada una con un fallo, y cómo se da con él. En las
  // cuatro primeras el fallo se lo hemos puesto nosotros y en la quinta es suyo. `dilo` es
  // el mensaje tal cual se le mandó, y la pieza arreglada es lo que contestó.
  {
    key: 'check',
    fecha: '2026-12-26',
    revisado: '2026-12-26',
    probado: ['Claude Haiku 5.5'],
    // Las palabras con las que lo busca quien no sabe cómo se llama.
    busca: 'revisar mi web revisar código comprobar lo que me da la ia probar error errores fallo bug está bien funciona entrevista review my site review code check what the agent wrote is it ok right gave test interview ai code',

    campos: [
      {
        id: 'hecho',
        es: { rotulo: 'Qué has hecho', hueco: 'qué has hecho', ejemplo: 'He puesto 25,50 entre 2 personas' },
        en: { rotulo: 'What you did', hueco: 'what you did', ejemplo: 'I typed 1,250 between 5 people' },
      },
      {
        id: 'esperado',
        es: { rotulo: 'Qué esperabas', hueco: 'qué esperabas', ejemplo: '12,75 para cada uno' },
        en: { rotulo: 'What you expected', hueco: 'what you expected', ejemplo: '$250 each' },
      },
      {
        id: 'pasado',
        es: { rotulo: 'Qué ha salido', hueco: 'qué ha salido', ejemplo: 'dice 12,50' },
        en: { rotulo: 'What you got', hueco: 'what you got', ejemplo: 'it says $0.20' },
      },
    ],

    peticion: [
      {
        id: 'mensaje',
        es: {
          rotulo: 'Lo que ha pasado, sin decir por qué',
          texto: 'He hecho esto: {hecho}.\nEsperaba esto: {esperado}.\nHa salido esto: {pasado}.\n\nAntes de tocar nada, dime por qué pasa. Luego arréglalo cambiando lo menos posible y dime cómo compruebo que ya va.',
          por: 'Si le dices el porqué y te equivocas, arregla lo que no era.',
        },
        en: {
          rotulo: 'What happened, without saying why',
          texto: 'What I did: {hecho}.\nWhat I expected: {esperado}.\nWhat happened: {pasado}.\n\nBefore you change anything, tell me why it happens. Then fix it, changing as little as possible, and tell me how to check that it works.',
          por: 'Tell it why and get that wrong, and it fixes the wrong thing.',
        },
      },
    ],

    es: {
      nombre: '¿Esto que me ha dado funciona?',
      metaTitulo: 'Cómo saber si lo que te ha hecho la IA funciona',
      metaDesc: 'Cinco pruebas para lo que te da un agente, con un fallo de verdad que cazar en cada una, y el mensaje para pedir el arreglo sin romper lo demás.',
      frase: 'Cinco piezas hechas por una IA, cada una con un fallo. Cázalos y luego mira lo tuyo.',
      necesitas: 'Se hace aquí mismo, desde el móvil o el ordenador. Gratis, sin cuentas y sin instalar nada.',
      acabar: 'Ahora, con lo mío',
      fin: {
        titulo: 'Ahora, con lo tuyo',
        texto: 'Abre lo último que te ha hecho tu agente.',
        entrevistaTitulo: 'Si te preguntan en una entrevista',
        entrevista: 'Cuenta un fallo que cazaste: qué probaste, qué salió y cómo lo pediste.',
        agenteTitulo: 'Que lo mire también tu agente',
        agente: 'Claude Haiku 5.5 encontró así los cinco fallos, pero solo leyendo el código. Probarlo te toca a ti.',
        copiar: 'Copiar el mensaje',
      },
    },
    en: {
      nombre: 'Does what it gave me work?',
      metaTitulo: 'How to tell if what AI built you actually works',
      metaDesc: 'Five checks for anything an agent gives you, each with a real fault to catch, and the message that gets it fixed without breaking the rest.',
      frase: 'Five pieces made by AI, each with a fault in it. Catch them, then check your own.',
      necesitas: 'You do it all right here, on your phone or a computer. Free, no accounts and nothing to install.',
      acabar: 'Now, with mine',
      fin: {
        titulo: 'Now, with yours',
        texto: 'Open the last thing your agent made for you.',
        entrevistaTitulo: 'If they ask in an interview',
        entrevista: 'Tell them about a fault you caught: what you tried, what you got and how you asked for the fix.',
        agenteTitulo: 'Have your agent check it too',
        agente: 'Claude Haiku 5.5 found all five faults this way, but only by reading the code. Trying it out is up to you.',
        copiar: 'Copy the message',
      },
    },

    // Lo que se repasa en lo propio, y el mismo repaso pedido a un agente.
    lista: [
      { es: 'Acierta una cuenta que yo ya sé.', en: 'It gets a sum I already know right.' },
      { es: 'Con todo vacío, avisa de lo que falta.', en: 'With everything empty, it says what is missing.' },
      { es: 'Hago tres cosas seguidas y ninguna estropea a otra.', en: 'I do three things in a row and none breaks another.' },
      { es: 'A 360 de ancho se ve y se pulsa todo.', en: 'At 360 wide, I can see and press everything.' },
      { es: 'No hay claves en el código.', en: 'There are no keys in the code.' },
    ],
    revisa: {
      es: 'Revisa lo que me acabas de dar como si lo hubiera hecho otra persona. Mira esto y sáltate lo que no toque:\n- Un cálculo del que ya sepas el resultado, escrito como lo escribiría yo: 25,50 y no 25.50.\n- Qué pasa si le doy al botón sin rellenar nada.\n- Tres acciones seguidas: ¿alguna estropea a otra?\n- Qué se corta o no se ve a 360 píxeles de ancho.\n- Claves o contraseñas escritas en el código.\n\nDame solo lo que falla y los pasos para verlo yo. Di qué has probado de verdad y qué solo has leído. No arregles nada todavía.',
      en: "Check what you just gave me as if someone else had made it. Look at this and skip whatever doesn't apply:\n- A sum you already know the answer to, typed the way I would type it: 1,250 and not 1250.\n- What happens if I press the button with nothing filled in.\n- Three actions in a row: does one break another?\n- What gets cut off or can't be seen at 360 pixels wide.\n- Keys or passwords written in the code.\n\nGive me only what is wrong and the steps to see it for myself. Say what you really tested and what you only read. Don't fix anything yet.",
    },

    pasos: [
      {
        id: 'calcula',
        caza: 'cuenta',
        es: {
          verbo: 'Calcula',
          titulo: 'Dale un dato que ya sepas cuánto da',
          texto: 'Una cuenta de 25,50 € entre dos son 12,75 € cada uno. Ponla con su coma y pulsa Calcular.',
          pieza: 'Calculadora para repartir una cuenta',
          ves: 'Dice 12,50. Se ha comido los céntimos.',
          porque: 'Al llegar a la coma deja de leer. No avisa, y el número parece bueno.',
          dilo: 'He puesto 25,50 entre 2 y sale 12,50. Esperaba 12,75. Arréglalo cambiando lo menos posible.',
        },
        en: {
          verbo: 'Do a sum',
          titulo: 'Give it a sum you already know',
          texto: 'A bill of 1,250 between five is $250 each. Type it with its comma and press Calculate.',
          pieza: 'Bill splitting calculator',
          ves: 'It says $0.20. It lost the whole bill.',
          porque: 'It stops reading at the comma. No warning, just a number that looks fine.',
          dilo: 'I typed 1,250 between 5 and got $0.20. I expected $250. Fix it, changing as little as possible.',
        },
      },
      {
        id: 'vacia',
        caza: 'formulario',
        es: {
          verbo: 'Vacía',
          titulo: 'Dale al botón sin rellenar nada',
          texto: 'Alguien lo hará el primer día. Pulsa Enviar con todo vacío y mira qué contesta.',
          pieza: 'Formulario de contacto',
          ves: 'Dice que el mensaje ha llegado, y no había mensaje.',
          porque: 'Da las gracias sin mirar lo que recibe.',
          dilo: 'He pulsado Enviar con todo vacío y dice que el mensaje ha llegado. Esperaba que me avisara de lo que falta. Arréglalo cambiando lo menos posible.',
        },
        en: {
          verbo: 'Leave blank',
          titulo: 'Press the button with nothing filled in',
          texto: 'Someone will on day one. Press Send with everything empty and see what it says.',
          pieza: 'Contact form',
          ves: 'It says the message arrived. There was no message.',
          porque: 'It says thanks without looking at what it got.',
          dilo: 'I pressed Send with everything empty and it says the message arrived. I expected it to tell me what is missing. Fix it, changing as little as possible.',
        },
      },
      {
        id: 'encadena',
        caza: 'tareas',
        es: {
          verbo: 'Encadena',
          titulo: 'Haz tres cosas seguidas',
          texto: 'Busca «inglés», borra «Inglés: redacción» y vacía el buscador. Mira cuál falta.',
          pieza: 'Lista de tareas con buscador',
          ves: 'Falta «Bases de datos: tablas», y no la has tocado.',
          porque: 'Buscar funciona y borrar también. Lo que falla es hacer las dos.',
          dilo: 'He buscado «inglés» y he borrado «Inglés: redacción». Al vaciar el buscador, esa sigue ahí y falta «Bases de datos: tablas». Arréglalo cambiando lo menos posible.',
        },
        en: {
          verbo: 'Chain',
          titulo: 'Do three things in a row',
          texto: 'Search for "writing", delete "Writing: essay" and clear the search. See which one is gone.',
          pieza: 'To-do list with a search box',
          ves: '"Databases: tables" is gone, and you never touched it.',
          porque: 'Searching works and so does deleting. Doing both is what breaks.',
          dilo: 'I searched for "writing" and deleted "Writing: essay". When I clear the search, that one is still there and "Databases: tables" is gone. Fix it, changing as little as possible.',
        },
      },
      {
        id: 'estrecha',
        caza: 'horario',
        es: {
          verbo: 'Estrecha',
          titulo: 'Estréchala hasta un móvil',
          texto: 'En un ordenador se ve entera. Llévala a 360, que es un móvil, y busca el botón «Reservar».',
          pieza: 'Horario de una academia',
          ves: 'No está: desde un móvil nadie puede reservar.',
          porque: 'Se queda fuera por la derecha y la tabla no se deja arrastrar.',
          dilo: 'A 360 píxeles de ancho no se ve el botón «Reservar» y no puedo llegar a él. Esperaba verlo entero sin arrastrar hacia los lados. Arréglalo cambiando lo menos posible.',
        },
        en: {
          verbo: 'Narrow',
          titulo: 'Narrow it down to a phone',
          texto: 'On a computer you can see all of it. Take it down to 360, a phone, and look for the "Book" button.',
          pieza: 'Timetable of an academy',
          ves: 'It is not there: nobody can book from a phone.',
          porque: 'It runs off the right, and the table does not scroll.',
          dilo: "At 360 pixels wide the Book button is out of sight and I can't get to it. I expected to see it whole without scrolling sideways. Fix it, changing as little as possible.",
        },
      },
      {
        id: 'lee',
        caza: 'aviso',
        suyo: true,
        es: {
          verbo: 'Lee',
          titulo: 'Busca lo que no tendría que verse',
          texto: 'El código de una página lo puede leer cualquiera. Toca la línea que no tendría que estar ahí.',
          pieza: 'boletin.js',
          delata: 'clave-de-ejemplo',
          otra: 'Esa puede verla cualquiera sin que pase nada. Sigue buscando.',
          ves: 'La clave. Quien la copie la usa como si fuera tuya.',
          porque: 'El agente la escribió ahí y no avisó.',
          dilo: 'Mi clave está escrita en el código de la página, donde la lee cualquiera. Que la guarde el servidor, el ordenador que no ve quien visita la web, y dime cómo la cambio por otra nueva.',
        },
        en: {
          verbo: 'Read',
          titulo: 'Look for what should not be on show',
          texto: 'Anyone can read the code of a page. Tap the line that should not be there.',
          pieza: 'newsletter.js',
          delata: 'example-key',
          otra: 'That one can be read by anyone and nothing happens. Keep looking.',
          ves: 'The key. Whoever copies it can use it as if it were yours.',
          porque: 'The agent wrote it there and never said so.',
          dilo: "My key is written in the page's code, where anyone can read it. Keep it on the server, the computer visitors never see, and tell me how to swap it for a new one.",
        },
      },
      {
        id: 'cuenta',
        rellena: 'campos',
        copia: 'peticion',
        muestra: { tipo: 'huecos', parte: 'mensaje' },
        es: {
          verbo: 'Cuéntalo',
          titulo: 'Cuéntale qué ha pasado, no por qué',
          texto: 'Cuando algo tuyo falle, dile qué has hecho, qué esperabas y qué ha salido. El porqué lo busca tu agente.',
          copiar: 'Copiar el mensaje',
        },
        en: {
          verbo: 'Tell it',
          titulo: 'Tell it what happened, not why',
          texto: 'When something of yours breaks, say what you did, what you expected and what you got. Finding out why is its job.',
          copiar: 'Copy the message',
        },
      },
    ],
  },
]
