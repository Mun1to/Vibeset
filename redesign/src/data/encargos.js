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
// de cada uno. Si se cambia una petición, se repite el ejemplo.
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
]
