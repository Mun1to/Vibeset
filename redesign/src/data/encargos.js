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
// `{nombre}` y compañía son los huecos que rellena quien lee. Un campo con `opciones` no se
// escribe, se elige, y lo que viaja a la petición es el `texto` de la elegida.
export const ENCARGOS = [
  {
    key: 'first-link',
    acabada: 2,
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
      nombre: 'Haz tu primera web',
      metaTitulo: 'Publica gratis la web que te ha hecho la IA',
      metaDesc: 'Ocho pasos para tener una página con tu nombre y tu enlace: la petición que se copia, qué mirar antes de publicarla y cómo subirla gratis.',
      frase: 'Una página con tu nombre y lo que has hecho, publicada gratis. Tú decides, la IA la escribe y aquí te llevamos paso a paso.',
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
      nombre: 'Build your first website',
      metaTitulo: 'Put the website AI built you online for free',
      metaDesc: 'Eight steps to a page with your name and your own link: the request to copy, what to check before you publish it and how to put it online for free.',
      frase: 'One page with your name and what you have built, online for free. You decide, the AI writes it, and we take you step by step.',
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
          texto: 'Si tu asistente deja descargar el archivo, descárgalo. Si no, copia el código, pégalo en el Bloc de notas (en Mac, TextEdit) y guárdalo como index.html.',
          aviso: 'En el Bloc de notas, al guardar, elige «Todos los archivos»: así no le añade .txt al nombre.',
          avisoMac: 'En TextEdit, antes de pegar, elige Formato y «Convertir a texto sin formato».',
          nota: 'Lo que no sabía de Lucía, entre corchetes',
          notaEnlace: 'Este botón aún no lleva a ningún sitio',
          pie: 'Lo que contestó Claude Sonnet 5.6 a esa petición el 26 de diciembre de 2026, con datos de ejemplo.',
        },
        en: {
          verbo: 'Save',
          titulo: 'Save it and open it',
          texto: 'If your assistant lets you download the file, do that. If not, copy the code, paste it into Notepad (TextEdit on a Mac) and save it as index.html.',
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
          texto: 'Una línea por cada hueco o cosa que no te convenza, en la misma conversación. Lo que te devuelva, pégalo encima de tu index.html y guarda.',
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
          texto: 'One line for every gap or anything you dislike, in the same chat. Paste what it gives back over your index.html and save.',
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
    acabada: 'cuenta-1',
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

  // Tres webs que pidió cualquiera y una que solo podía pedir una persona. Las tres de
  // `webs` son respuestas enteras de Claude Haiku 5.5 a «Hazme una web para una panadería.
  // Que quede moderna y bonita»; se guarda de cada una lo que se enseña. La del final es
  // del mismo modelo, el mismo día, con la petición de esta página.
  {
    key: 'not-a-template',
    acabada: 2,
    fecha: '2026-12-26',
    revisado: '2026-12-26',
    probado: ['Claude Haiku 5.5', 'Claude Sonnet 5.6'],
    busca: 'plantilla genérica parece hecha con ia se nota todas iguales diseño bonito original propio personalidad estilo color letra tipografía slop template generic looks ai made design unique style colour font',

    campos: [
      {
        id: 'que',
        es: { rotulo: 'Qué es, dónde está y quién lo lleva', hueco: 'qué es y dónde está', ejemplo: 'un taller de bicis en el barrio de Delicias, en Zaragoza, que lleva Nuria ella sola' },
        en: { rotulo: 'What it is, where it is and who runs it', hueco: 'what it is and where', ejemplo: 'a bike repair shop in Headingley, Leeds, that Maya runs on her own' },
      },
      {
        id: 'dato',
        es: { rotulo: 'Una frase que nadie más pueda decir', hueco: 'tu frase', ejemplo: 'Si dejas la bici antes de las 11, la tienes esa misma tarde. Un pinchazo, 9 €' },
        en: { rotulo: 'A sentence nobody else can say', hueco: 'your sentence', ejemplo: 'Drop your bike off before 11 and you get it back that evening. A puncture is £9' },
      },
      {
        id: 'accion',
        es: { rotulo: 'Qué tiene que acabar haciendo quien entra', hueco: 'qué hace quien entra', ejemplo: 'mandar una foto de la bici por WhatsApp' },
        en: { rotulo: 'What visitors should end up doing', hueco: 'what visitors do', ejemplo: 'send a photo of the bike on WhatsApp' },
      },
      {
        id: 'orden',
        es: { rotulo: 'Lo primero que se ve', hueco: 'lo que tú elijas' },
        en: { rotulo: 'The first thing people see', hueco: 'whatever you choose' },
        opciones: [
          {
            key: 'dato',
            es: { nombre: 'Mi frase, enorme', texto: 'mi frase, todo lo grande que quepa entera en la pantalla con su botón debajo' },
            en: { nombre: 'My sentence, huge', texto: 'my sentence, as big as it can go and still fit on the screen whole with its button below' },
          },
          {
            key: 'lista',
            es: { nombre: 'Una lista', texto: 'una sola lista de arriba abajo, con renglones grandes separados por rayas gruesas' },
            en: { nombre: 'A list', texto: 'one single list from top to bottom, with big rows split by thick rules' },
          },
          {
            key: 'boton',
            es: { nombre: 'El botón', texto: 'el botón, tan grande que ocupa media pantalla, y encima una sola frase' },
            en: { nombre: 'The button', texto: 'the button, so big it takes up half the screen, with a single sentence above it' },
          },
        ],
      },
      {
        id: 'color',
        es: { rotulo: 'El color de algo que exista', hueco: 'tu color', propio: ['fondo {color}, letra blanca y el botón al revés, y ninguno más', 'fondo {color}, letra negra y el botón al revés, y ninguno más'] },
        en: { rotulo: 'The colour of something real', hueco: 'your colour', propio: ['background {color}, white type and the button the other way round, and no other colour', 'background {color}, black type and the button the other way round, and no other colour'] },
        opciones: [
          {
            key: 'nota',
            es: { nombre: 'Nota adhesiva', texto: 'amarillo de nota adhesiva de fondo y tinta negra, y ninguno más' },
            en: { nombre: 'Sticky note', texto: 'sticky-note yellow background and black ink, and no other colour' },
          },
          {
            key: 'mono',
            es: { nombre: 'Mono de trabajo', texto: 'azul de mono de trabajo de fondo, letra blanca y amarillo solo en el botón' },
            en: { nombre: 'Boiler suit', texto: 'boiler-suit blue background, white type and yellow only on the button' },
          },
          {
            key: 'cartel',
            es: { nombre: 'Cartel pintado', texto: 'fondo crema, letra marrón muy oscura y rojo de cartel pintado solo en el botón' },
            en: { nombre: 'Painted sign', texto: 'cream background, very dark brown type and painted-sign red only on the button' },
          },
          {
            key: 'pizarra',
            es: { nombre: 'Pizarra', texto: 'verde de pizarra de fondo, letra color tiza y rosa claro solo en el botón' },
            en: { nombre: 'Blackboard', texto: 'blackboard green background, chalk-coloured type and light pink only on the button' },
          },
        ],
      },
      {
        id: 'letra',
        es: { rotulo: 'La letra', hueco: 'tu letra' },
        en: { rotulo: 'The type', hueco: 'your type' },
        opciones: [
          {
            key: 'cartel',
            es: { nombre: 'De cartel', texto: 'de cartel, estrecha y muy gorda (Impact o parecida)' },
            en: { nombre: 'Poster', texto: 'poster type, narrow and very heavy (Impact or similar)' },
          },
          {
            key: 'libro',
            es: { nombre: 'De libro', texto: 'de libro, con remates (Georgia o parecida)' },
            en: { nombre: 'Book', texto: 'book type, with serifs (Georgia or similar)' },
          },
          {
            key: 'sistema',
            es: { nombre: 'La del móvil', texto: 'la del propio aparato, sin adornos' },
            en: { nombre: "The phone's own", texto: "the device's own type, with no frills" },
          },
        ],
      },
    ],

    peticion: [
      {
        id: 'que',
        es: {
          rotulo: 'Qué es y para qué se entra',
          texto: 'Hazme una web para {que}.\nQuien entra tiene que acabar haciendo esto: {accion}. Un solo botón, para eso.',
          por: 'Sin esto, pone dos botones y no manda ninguno.',
        },
        en: {
          rotulo: 'What it is and why people come',
          texto: 'Make me a website for {que}.\nWhoever visits should end up doing this: {accion}. One button, for that.',
          por: 'Leave this out and it adds two buttons, with neither in charge.',
        },
      },
      {
        id: 'dato',
        es: {
          rotulo: 'Tu frase',
          texto: 'Mi frase, que nadie más puede decir, con estas palabras: «{dato}».',
          por: 'Si no se la das, escribe una que vale para cualquiera.',
        },
        en: {
          rotulo: 'Your sentence',
          texto: 'My sentence, which nobody else can say, in these words: "{dato}".',
          por: 'Without yours, it writes one that fits anybody.',
        },
      },
      {
        id: 'cara',
        es: {
          rotulo: 'Tus tres decisiones',
          texto: 'Cómo se ve:\n- Lo primero que se ve: {orden}.\n- Color: {color}.\n- Letra: {letra}.\nUsa las tres decisiones en toda la página, hasta el pie.',
          por: '«Moderna y bonita» no decide nada: elige ella.',
        },
        en: {
          rotulo: 'Your three decisions',
          texto: 'How it looks:\n- The first thing people see: {orden}.\n- Colour: {color}.\n- Type: {letra}.\nUse all three choices on the whole page, down to the footer.',
          por: '"Modern and beautiful" decides nothing, so the AI does.',
        },
      },
      {
        id: 'limites',
        es: {
          rotulo: 'Lo que no quieres',
          texto: 'No quiero:\n- Titular a dos colores, tarjetas iguales con icono ni luces de color en el fondo.\n- Cifras, opiniones, años de experiencia ni servicios que yo no te haya dado. Lo que te falte, entre corchetes.\n\nTodo en un solo archivo, index.html, sin cargar nada de otras webs. A 360 píxeles de ancho, nada se sale por los lados.',
          por: 'Es lo que se repetía en las tres del primer paso.',
        },
        en: {
          rotulo: 'What you do not want',
          texto: 'I do not want:\n- A two-colour headline, matching cards with icons or coloured glows in the background.\n- Numbers, reviews, years of experience or services I have not given you. Put whatever is missing in square brackets.\n\nEverything in one file, index.html, loading nothing from other sites. At 360 pixels wide, nothing runs off the sides.',
          por: 'It is what all three sites in the first step had in common.',
        },
      },
    ],

    // Para pasárselo a una web ya hecha, y el mensaje para que ayude el agente. Se probó con
    // la del taller de bicis: señaló las frases de folleto y las cifras, y no escribió nada.
    lista: [
      { es: 'Sin el nombre, se sabe de quién es.', en: 'With the name covered, you can tell whose it is.' },
      { es: 'Todas las cifras son de verdad.', en: 'Every number is true.' },
      { es: 'Manda un solo botón.', en: 'One button is in charge.' },
      { es: 'El color y la letra siguen hasta el pie.', en: 'The colour and the type carry on down to the footer.' },
      { es: 'A 360 de ancho se lee entera.', en: 'At 360 wide you can read all of it.' },
    ],
    revisa: {
      es: 'Esta es mi web. Dime qué trozos podrían estar igual en la web de otro: frases, cifras, bloques y colores. De cada uno, copia el trozo y hazme la pregunta que necesitas para que solo pueda ser mío. No escribas nada por mí ni cambies nada todavía.',
      en: "This is my website. Tell me which parts could sit unchanged on somebody else's site: sentences, numbers, blocks and colours. For each one, copy the part and ask me the question you need answered so that it can only be mine. Do not write anything for me or change anything yet.",
    },

    es: {
      nombre: 'Que no se note hecha en cinco minutos',
      metaTitulo: 'Que tu web no parezca hecha con IA',
      metaDesc: 'Le pedimos tres webs distintas a una IA y las tres tienen el mismo titular, los mismos botones y cifras inventadas. Cinco pasos para que la tuya sea tuya.',
      frase: 'Si no le dices cómo la quieres, la IA te hace la web de todo el mundo. Aquí decides tú.',
      necesitas: 'Con el asistente que uses: Claude, ChatGPT y Gemini tenían plan gratis el {fecha}. Vale el móvil y no se instala nada.',
      acabar: 'Ya está quitado',
      fin: {
        titulo: 'Ahora, tápale el nombre',
        texto: 'Si aún se sabe de quién es, ya no parece de plantilla.',
        agenteTitulo: 'Que te pregunte tu agente',
        agente: 'Señala lo que valdría para cualquiera y te hace las preguntas. Las respuestas solo las tienes tú.',
        copiar: 'Copiar el mensaje',
        entrevistaTitulo: 'Si te preguntan en una entrevista',
        entrevista: 'Cuenta una decisión y su porqué: de dónde sale el color, o qué quitaste.',
      },
    },
    en: {
      nombre: 'Make it look like yours, not a template',
      metaTitulo: 'How to stop your website looking AI-made',
      metaDesc: 'We asked an AI for three different websites and all three came back with the same headline, the same buttons and made-up numbers. Five steps to make yours yours.',
      frase: "Don't say how you want it and the AI makes everyone's website. Here, you decide.",
      necesitas: 'Use any assistant: Claude, ChatGPT and Gemini had a free plan on {fecha}. Your phone will do, and there is nothing to install.',
      acabar: 'I have taken it out',
      fin: {
        titulo: 'Now cover up the name',
        texto: 'If you can still tell whose it is, it no longer looks like a template.',
        agenteTitulo: 'Let your agent ask you',
        agente: 'It points at what would fit anybody and asks the questions. Only you have the answers.',
        copiar: 'Copy the message',
        entrevistaTitulo: 'If they ask in an interview',
        entrevista: 'Tell them one decision and the reason: where the colour comes from, or what you took out.',
      },
    },

    pasos: [
      {
        id: 'repite',
        toca: 'repite',
        webs: [
          { id: 'bicis', es: 'Taller de bicis', en: 'Bike repair shop' },
          { id: 'guitarra', es: 'Profesor de guitarra', en: 'Guitar teacher' },
          { id: 'pan', es: 'Panadería', en: 'Bakery' },
        ],
        senas: [
          {
            id: 'titular',
            es: { rotulo: 'Titular', dice: 'Media frase en otro color, en las tres. Y una frase que vale para el de al lado.' },
            en: { rotulo: 'Headline', dice: 'Half a sentence in another colour, all three times. And a line that fits the shop next door.' },
          },
          {
            id: 'botones',
            es: { rotulo: 'Botones', dice: 'Uno relleno y otro con borde. Si mandan dos, no manda ninguno.' },
            en: { rotulo: 'Buttons', dice: 'One filled, one outlined. When two are in charge, neither is.' },
          },
          {
            id: 'cifras',
            es: { rotulo: 'Cifras', dice: 'Nadie se las dio: se las ha inventado. Si las publicas, quien miente eres tú.' },
            en: { rotulo: 'Numbers', dice: 'Nobody gave it those: it made them up. Publish them and the one lying is you.' },
          },
          {
            id: 'tarjetas',
            es: { rotulo: 'Tarjetas', dice: 'Un dibujito, un título y dos renglones. Y otra igual, y otra.' },
            en: { rotulo: 'Cards', dice: 'A little picture, a title and two lines. Then another one, and another.' },
          },
        ],
        es: {
          verbo: 'Reconoce',
          titulo: 'Tres webs con la misma cara',
          texto: 'Le pedimos a una IA tres webs «modernas y bonitas»: para un taller, un profesor y una panadería. Toca cada palabra y mira las tres.',
          pie: (modelo, fecha) => `Las hizo ${modelo} el ${fecha}, con la misma frase. Lo que ves está sin retocar.`,
        },
        en: {
          verbo: 'Spot it',
          titulo: 'Three websites, one face',
          texto: 'We asked an AI for three "modern and beautiful" websites: a bike shop, a teacher and a bakery. Tap each word and look at all three.',
          pie: (modelo, fecha) => `${modelo} made them on ${fecha}, from the same sentence. What you see is untouched.`,
        },
      },
      {
        id: 'cuenta',
        rellena: 'campos',
        muestra: { tipo: 'huecos', parte: ['que', 'dato'] },
        es: {
          verbo: 'Cuenta',
          titulo: 'Escribe lo que solo puedes decir tú',
          texto: 'Un precio, una hora, un nombre. Si la frase vale para la web de otro, todavía no es la tuya.',
        },
        en: {
          verbo: 'Tell it',
          titulo: 'Write what only you can say',
          texto: "A price, a time, a name. If the sentence fits somebody else's site, it is not yours yet.",
        },
      },
      {
        id: 'elige',
        toca: 'elige',
        es: {
          verbo: 'Elige',
          titulo: 'Decide tres cosas antes que la IA',
          texto: 'Lo que no decidas lo pone ella, y pone lo de siempre.',
          pie: 'Un boceto con tus palabras, o con las del taller de bicis si aún no has escrito nada.',
          propio: 'El de algo tuyo',
        },
        en: {
          verbo: 'Choose',
          titulo: 'Decide three things before the AI does',
          texto: 'Whatever you leave open, it fills in, and it fills it in the usual way.',
          pie: "A sketch with your words, or with the bike shop's if you have not written anything yet.",
          propio: 'Something of yours',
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
          titulo: 'Pídela con lo que has decidido',
          texto: 'Copia la petición y pégala en tu asistente. Si ya tienes la web hecha, pega también su código.',
          aviso: 'Guarda el código que te dé como index.html, con el Bloc de notas (en Mac, TextEdit), y ábrelo con doble clic.',
          copiar: 'Copiar la petición',
        },
        en: {
          verbo: 'Ask',
          titulo: 'Ask for it with what you decided',
          texto: 'Copy the request and paste it into your assistant. If the site already exists, paste its code as well.',
          aviso: 'Save the code it gives you as index.html, using Notepad (TextEdit on a Mac), and open it with a double click.',
          copiar: 'Copy the request',
        },
        comprueba: [
          { es: 'Tu frase sale con tus palabras.', en: 'Your sentence is there, in your words.' },
          { es: 'El botón se ve sin bajar.', en: 'You can see the button without scrolling.' },
          { es: 'No hay ninguna cifra que no le hayas dado.', en: 'There is no number you did not give it.' },
        ],
      },
      {
        id: 'quita',
        rellena: 'falta',
        copia: 'falta',
        muestra: { tipo: 'compara', antes: 'bicis', ejemplo: 2 },
        es: {
          verbo: 'Quita',
          titulo: 'Quita lo que valdría para otro',
          texto: 'Lee la tuya entera. Lo que podría estar igual en otra web, fuera. Y rellena los corchetes que haya dejado.',
          campo: 'Lo que cambias, una cosa por línea',
          ejemplo: 'Se llama Taller Nuria y está en la calle Ejemplo, 12.\nEl WhatsApp es el 600 000 000.\nAbre de lunes a viernes, de 9 a 14 y de 17 a 20.\nQuita el teléfono: con el WhatsApp basta.',
          hueco: 'una línea por cada cambio',
          mensaje: 'Cambia esto y deja lo demás como está:\n{falta}\nLo que te pida quitar, no lo sustituyas por nada. Devuélveme el archivo entero.',
          copiar: 'Copiar el mensaje',
          antes: 'Sin decidir nada',
          despues: 'Decidiendo tú',
          pie: 'El mismo taller, la misma IA y el mismo día. Solo cambia lo que se le pidió.',
        },
        en: {
          verbo: 'Take out',
          titulo: 'Take out what would fit anybody',
          texto: 'Read yours from top to bottom. Whatever could sit on another site, out. And fill in the brackets it left.',
          campo: 'What you are changing, one thing per line',
          ejemplo: "It's called Maya's Bikes and it's at 12 Example Street.\nThe WhatsApp number is 07700 900123.\nIt's open Monday to Friday, 9 to 5.\nTake the phone line out: WhatsApp is enough.",
          hueco: 'one line for every change',
          mensaje: 'Change this and leave everything else as it is:\n{falta}\nWhatever I ask you to take out, do not replace it with anything. Give me back the whole file.',
          copiar: 'Copy the message',
          antes: 'Nothing decided',
          despues: 'You decide',
          pie: 'The same shop, the same AI and the same day. Only the request is different.',
        },
      },
    ],
  },

  // El AGENTS.md se escribe solo mientras se rellenan los huecos, así que la «petición» de
  // este encargo es el archivo entero. Dónde lo lee cada agente, comprobado en la
  // documentación de cada uno.
  {
    key: 'your-rules',
    fecha: '2026-12-28',
    revisado: '2026-12-28',
    probado: ['Claude Haiku 5.5'],
    busca: 'agents.md claude.md normas reglas instrucciones siempre repito se olvida no se acuerda rules instructions keeps forgetting repeat memory convenciones',

    campos: [
      {
        id: 'proyecto',
        es: { rotulo: 'Qué es tu proyecto', hueco: 'qué es tu proyecto', ejemplo: 'Una app de Android en Kotlin para apuntar los turnos de una cafetería' },
        en: { rotulo: 'What your project is', hueco: 'what your project is', ejemplo: 'A room booking site for a university library, in Python with Django' },
      },
      {
        id: 'una',
        es: { rotulo: 'Algo que le repites', hueco: 'una norma tuya', ejemplo: 'Los textos de la pantalla, en español y dentro de strings.xml' },
        en: { rotulo: 'Something you keep repeating', hueco: 'a rule of yours', ejemplo: 'Show every date as day, month, year' },
      },
      {
        id: 'otra',
        es: { rotulo: 'Otra cosa que le repites', hueco: 'otra norma tuya', ejemplo: 'No añadas librerías sin preguntarme' },
        en: { rotulo: 'Another thing you keep repeating', hueco: 'another rule', ejemplo: "Don't add packages without asking me" },
      },
      {
        id: 'prueba',
        es: { rotulo: 'Cómo se prueba', hueco: 'cómo se prueba', ejemplo: 'abrirla en el emulador y apuntar un turno de mentira' },
        en: { rotulo: 'How you try it out', hueco: 'how you try it', ejemplo: 'run python manage.py test' },
      },
    ],

    peticion: [
      {
        id: 'que',
        es: { rotulo: 'Qué es', texto: '# Mi proyecto\n{proyecto}.', por: 'Sin esto, adivina qué está tocando.' },
        en: { rotulo: 'What it is', texto: '# My project\n{proyecto}.', por: 'Without this, it guesses what it is working on.' },
      },
      {
        id: 'normas',
        es: { rotulo: 'Tus normas', texto: '## Normas\n- {una}.\n- {otra}.', por: 'Cada una se puede mirar y decir sí o no. «Escribe buen código» no sirve.' },
        en: { rotulo: 'Your rules', texto: '## Rules\n- {una}.\n- {otra}.', por: 'You can check each one with a yes or a no. "Write good code" is no use.' },
      },
      {
        id: 'prueba',
        es: { rotulo: 'Cómo se prueba', texto: '## Antes de decir que está hecho\n- Pruébalo así: {prueba}.\n- Dime qué has probado y qué no.', por: 'Sin esto, «ya funciona» puede ser que solo lo ha leído.' },
        en: { rotulo: 'How to try it', texto: '## Before you say it is done\n- Try it like this: {prueba}.\n- Tell me what you tested and what you did not.', por: 'Without this, "it works" may mean it only read the code.' },
      },
      {
        id: 'limites',
        es: { rotulo: 'Lo que no se hace sin ti', texto: '## Nunca sin preguntarme\n- Borrar archivos o datos.\n- Escribir claves o contraseñas en el código.', por: 'Deshacer un borrado cuesta mucho más que contestar una pregunta.' },
        en: { rotulo: 'What needs your yes', texto: '## Never without asking me\n- Delete files or data.\n- Write keys or passwords into the code.', por: 'Undoing a delete costs far more than answering one question.' },
      },
    ],

    lista: [
      { es: 'Cada norma se puede mirar y decir sí o no.', en: 'You can answer yes or no to each rule.' },
      { es: 'Ninguna contradice a otra.', en: 'No rule contradicts another.' },
      { es: 'Todas han hecho falta alguna vez.', en: 'Every rule has been needed at least once.' },
      { es: 'No hay claves ni datos de nadie.', en: 'There are no keys and nobody\'s personal details.' },
      { es: 'Se lee entero en un minuto.', en: 'You can read all of it in a minute.' },
    ],
    revisa: {
      es: 'Lee el AGENTS.md de este proyecto. Dime qué normas no se pueden comprobar, cuáles se contradicen y cuáles sobran porque el código ya lo deja claro. No cambies nada todavía.',
      en: "Read this project's AGENTS.md. Tell me which rules can't be checked, which contradict each other and which are not needed because the code already makes them clear. Don't change anything yet.",
    },

    es: {
      nombre: 'Que no se le olviden tus normas',
      metaTitulo: 'AGENTS.md: que la IA no olvide cómo quieres las cosas',
      metaDesc: 'Cinco pasos para escribir tu AGENTS.md, ponerlo donde lo lee cada agente, comprobar que lo lee y añadir una línea cuando corriges dos veces.',
      frase: 'Tu agente empieza cada chat desde cero. Escríbele tus normas una vez y deja de repetirlas.',
      necesitas: 'Un proyecto tuyo y un agente, que es una IA que lee y cambia archivos. Gratis y sin cuentas nuevas. Comprobado el {fecha}.',
      acabar: 'Ya lo lee',
      fin: {
        titulo: 'Ahora, repásalo',
        texto: 'Un archivo de normas se queda viejo. Míralo cuando algo cambie.',
        agenteTitulo: 'Que lo critique tu agente',
        agente: 'Te señala lo que no sirve. Decides tú qué se quita.',
        copiar: 'Copiar el mensaje',
        entrevistaTitulo: 'Si te preguntan en una entrevista',
        entrevista: 'Cuenta una norma, el fallo que la trajo y cómo compruebas que la cumple.',
      },
    },
    en: {
      nombre: 'Make your rules stick',
      metaTitulo: 'AGENTS.md: stop your AI forgetting how you work',
      metaDesc: 'Five steps to write your AGENTS.md, put it where each agent reads it, check that it does, and add a line when you correct it twice.',
      frase: 'Your agent starts every chat from zero. Write your rules down once and stop repeating them.',
      necesitas: 'A project of yours and an agent, an AI that reads and changes files. Free, with no new accounts. Checked on {fecha}.',
      acabar: 'It reads it',
      fin: {
        titulo: 'Now, go over it',
        texto: 'A rules file goes out of date. Look at it when something changes.',
        agenteTitulo: 'Let your agent criticise it',
        agente: 'It points at what is no use. You decide what goes.',
        copiar: 'Copy the message',
        entrevistaTitulo: 'If they ask in an interview',
        entrevista: 'Tell them one rule, the mistake that caused it and how you check it is followed.',
      },
    },

    pasos: [
      {
        id: 'anota',
        rellena: 'campos',
        muestra: { tipo: 'archivo', archivo: 'AGENTS.md' },
        es: {
          verbo: 'Anota',
          titulo: 'Apunta lo que le repites',
          texto: 'Piensa en tu último chat: ¿qué tuviste que decirle otra vez? Escríbelo y mira cómo se hace el archivo.',
        },
        en: {
          verbo: 'Note',
          titulo: 'Write down what you keep repeating',
          texto: 'Think of your last chat: what did you have to say again? Type it and watch the file take shape.',
        },
      },
      {
        id: 'copia',
        copia: 'peticion',
        muestra: { tipo: 'peticion' },
        es: {
          verbo: 'Copia',
          titulo: 'Léelo y cópialo',
          texto: 'Esto es tu AGENTS.md, un archivo de texto con tus normas. Léelo entero antes de copiarlo.',
          copiar: 'Copiar mi AGENTS.md',
        },
        en: {
          verbo: 'Copy',
          titulo: 'Read it and copy it',
          texto: 'This is your AGENTS.md, a text file with your rules. Read all of it before you copy it.',
          copiar: 'Copy my AGENTS.md',
        },
        comprueba: [
          { es: 'No queda nada entre corchetes.', en: 'Nothing is left in square brackets.' },
          { es: 'Entiendes cada línea.', en: 'You understand every line.' },
        ],
      },
      {
        id: 'guarda',
        ordenador: true,
        abre: [
          { es: 'Guía de Claude Code', en: 'Claude Code guide', url: 'https://code.claude.com/docs/en/memory' },
          { es: 'Guía de Codex', en: 'Codex guide', url: 'https://learn.chatgpt.com/docs/agent-configuration/agents-md' },
          { es: 'Guía de VS Code', en: 'VS Code guide', url: 'https://code.visualstudio.com/docs/copilot/customization/custom-instructions' },
        ],
        muestra: {
          tipo: 'panel',
          titulo: 'AGENTS.md',
          filas: [
            { tipo: 'campo', rotulo: 'Copilot (VS Code)', valor: 'AGENTS.md', es: 'En la carpeta principal del proyecto', en: 'In the main folder of the project' },
            { tipo: 'campo', rotulo: 'Codex', valor: 'AGENTS.md', es: 'El mismo sitio', en: 'The same place' },
            { tipo: 'campo', rotulo: 'Claude Code', valor: 'AGENTS.md', es: 'El mismo sitio, si no hay un CLAUDE.md. Versión 2.1.277 o nueva', en: 'The same place, if there is no CLAUDE.md. Version 2.1.277 or newer' },
            { tipo: 'campo', rotulo: 'ChatGPT, Claude, Gemini', valor: 'Ctrl + V', es: 'En el navegador no lee tus archivos: pégalo en cada chat', en: 'In the browser they cannot read your files: paste it into each chat' },
          ],
        },
        es: {
          verbo: 'Guarda',
          titulo: 'Ponlo donde lo busca',
          texto: 'Abre el Bloc de notas (en Mac, TextEdit), pega y guarda como AGENTS.md en la carpeta principal de tu proyecto.',
          aviso: 'En el Bloc de notas, elige «Todos los archivos» al guardar: así no queda como AGENTS.md.txt.',
          avisoMac: 'En TextEdit, antes de pegar, elige Formato y «Convertir a texto sin formato».',
        },
        en: {
          verbo: 'Save',
          titulo: 'Put it where it looks',
          texto: 'Open Notepad (TextEdit on a Mac), paste and save it as AGENTS.md in the main folder of your project.',
          aviso: 'In Notepad, choose "All files" when you save, so it does not end up as AGENTS.md.txt.',
          avisoMac: 'In TextEdit, choose Format and "Make Plain Text" before you paste.',
        },
        comprueba: [
          { es: 'El nombre es AGENTS.md, con mayúsculas y sin .txt.', en: 'The name is AGENTS.md, in capitals, with no .txt.' },
          { es: 'Está junto a la primera carpeta del código, no dentro.', en: 'It sits next to your first code folder, not inside it.' },
        ],
      },
      {
        id: 'comprueba',
        ordenador: true,
        copia: 'falta',
        muestra: { tipo: 'archivo', archivo: 'AGENTS.md' },
        es: {
          verbo: 'Comprueba',
          titulo: 'Mira que lo lee',
          texto: 'Abre un chat nuevo con tu agente en esa carpeta y pregúntale. Si no lo cita, no lo está leyendo.',
          aviso: 'Si Claude Code no lo cita, crea al lado un archivo CLAUDE.md con una sola línea: @AGENTS.md',
          mensaje: 'Antes de hacer nada: ¿qué normas tienes para este proyecto? Cópialas tal cual y dime de qué archivo las sacas.',
          copiar: 'Copiar la pregunta',
          noSale: 'He puesto un AGENTS.md en mi proyecto y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Check',
          titulo: 'See that it reads it',
          texto: 'Open a new chat with your agent in that folder and ask. If it does not quote the file, it is not reading it.',
          mensaje: 'Before you do anything: what rules do you have for this project? Copy them word for word and tell me which file they come from.',
          copiar: 'Copy the question',
          aviso: 'If Claude Code does not quote it, add a CLAUDE.md file next to it with a single line: @AGENTS.md',
          noSale: 'I put an AGENTS.md in my project and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'Cita tus normas, no unas parecidas.', en: 'It quotes your rules, not similar ones.' },
          { es: 'Nombra el archivo AGENTS.md.', en: 'It names the file AGENTS.md.' },
        ],
      },
      {
        id: 'anade',
        rellena: 'falta',
        copia: 'falta',
        muestra: { tipo: 'archivo', archivo: 'AGENTS.md' },
        es: {
          verbo: 'Añade',
          titulo: 'La segunda vez, a la lista',
          texto: 'Cuando corrijas lo mismo dos veces, ya es una norma. Escríbela y que la añada.',
          campo: 'Normas nuevas, una por línea',
          ejemplo: 'Los botones, con el texto en infinitivo\nCada cambio, con su commit',
          hueco: 'una línea por cada norma nueva',
          mensaje: 'Añade estas líneas a AGENTS.md, en «Normas», sin cambiar lo demás:\n{falta}\nSi no puedes cambiar archivos, devuélveme el archivo entero.',
          copiar: 'Copiar el mensaje',
        },
        en: {
          verbo: 'Add',
          titulo: 'Second time, onto the list',
          texto: 'When you correct the same thing twice, it is a rule. Write it down and have it added.',
          campo: 'New rules, one per line',
          ejemplo: 'Button labels start with a verb\nOne commit for each change',
          hueco: 'one line for each new rule',
          mensaje: 'Add these lines to AGENTS.md, under "Rules", without changing anything else:\n{falta}\nIf you cannot change files, give me back the whole file.',
          copiar: 'Copy the message',
        },
        comprueba: [
          { es: 'La línea nueva está en el archivo.', en: 'The new line is in the file.' },
          { es: 'No ha cambiado ninguna otra.', en: 'No other line has changed.' },
        ],
      },
    ],
  },

  // El paso de antes: del chat a un agente en el ordenador. La bienvenida de VS Code es una
  // captura de vscode.dev sin cuenta; lo demás va dibujado. El ejemplo es de Claude Haiku 5.5.
  {
    key: 'first-agent',
    fecha: '2026-12-28',
    revisado: '2026-12-28',
    probado: ['Claude Haiku 5.5'],
    busca: 'primer agente instalar vs code visual studio copilot gratis pasar del chat al agente first agent install free copilot agent mode',

    campos: [
      {
        id: 'que',
        es: { rotulo: 'Qué quieres que haga primero', hueco: 'qué quieres que haga', ejemplo: 'una página con mi nombre, Lucía, y tres cosas que sé hacer: Kotlin, SQL y Git' },
        en: { rotulo: 'What you want it to do first', hueco: 'what you want it to do', ejemplo: 'a page with my name, Priya, and three things I can do: Python, SQL and Git' },
      },
    ],

    peticion: [
      {
        id: 'que',
        es: { rotulo: 'Qué quieres', texto: 'Crea en esta carpeta un archivo index.html: {que}.', por: 'Un archivo y un resultado que puedes abrir: así ves si ha cumplido.' },
        en: { rotulo: 'What you want', texto: 'Create a file called index.html in this folder: {que}.', por: 'One file and a result you can open, so you can see if it delivered.' },
      },
      {
        id: 'avisa',
        es: { rotulo: 'Que avise antes', texto: 'Antes de escribirlo, dime en dos líneas qué vas a hacer.', por: 'Si te ha entendido mal, lo ves antes de que toque nada.' },
        en: { rotulo: 'Say it first', texto: 'Before you write it, tell me in two lines what you are going to do.', por: 'If it got you wrong, you see it before it touches anything.' },
      },
      {
        id: 'limites',
        es: { rotulo: 'Los límites', texto: 'Límites:\n- No borres ni cambies ningún otro archivo.\n- No instales nada ni uses la terminal.\n- No inventes datos míos: lo que falte, entre corchetes.\n- Al acabar, dime cómo lo abro.', por: 'Un agente puede ejecutar órdenes en tu ordenador. El primer día, que no lo haga.' },
        en: { rotulo: 'The limits', texto: "Limits:\n- Don't delete or change any other file.\n- Don't install anything or use the terminal.\n- Don't make up details about me: put anything missing in square brackets.\n- When you finish, tell me how to open it.", por: 'An agent can run commands on your computer. On day one, it should not.' },
      },
    ],

    es: {
      nombre: 'Tu primer agente',
      metaTitulo: 'Tu primer agente de IA gratis, en VS Code',
      metaDesc: 'Seis pasos para pasar del chat a un agente que crea archivos en tu ordenador: VS Code y Copilot Free, con qué mirar y qué hacer si falla.',
      frase: 'El chat te contesta. Un agente, además, crea y cambia archivos en tu ordenador. Aquí estrenas uno.',
      necesitas: 'Un ordenador y una cuenta de GitHub, Google o Apple. Copilot Free: 0 USD, sin tarjeta, con uso limitado. Comprobado el {fecha}.',
      acabar: 'Ya tengo agente',
      fin: {
        titulo: 'Ya trabaja en tu carpeta',
        texto: 'Pídele una cosa pequeña cada vez y mírala antes de pedir la siguiente.',
        agenteTitulo: 'Que te explique lo que ha hecho',
        agente: 'Si no entiendes lo que ha escrito, pregúntaselo antes de quedártelo.',
        copiar: 'Copiar el mensaje',
        entrevistaTitulo: 'Si te preguntan en una entrevista',
        entrevista: 'Cuenta qué límites le pusiste y qué revisaste antes de quedarte el cambio.',
      },
    },
    en: {
      nombre: 'Your first agent',
      metaTitulo: 'Your first AI agent, free, in VS Code',
      metaDesc: 'Six steps from chat to an agent that creates files on your computer: VS Code and Copilot Free, what to check and what to do if it fails.',
      frase: 'A chat answers you. An agent also creates and changes files on your computer. Here you try one.',
      necesitas: 'A computer and a GitHub, Google or Apple account. Copilot Free: 0 USD, no card, with limited use. Checked on {fecha}.',
      acabar: 'I have an agent',
      fin: {
        titulo: 'It is working in your folder',
        texto: 'Ask for one small thing at a time and look at it before you ask for the next.',
        agenteTitulo: 'Have it explain what it did',
        agente: 'If you do not understand what it wrote, ask before you keep it.',
        copiar: 'Copy the message',
        entrevistaTitulo: 'If they ask in an interview',
        entrevista: 'Say what limits you gave it and what you checked before keeping the change.',
      },
    },

    lista: [
      { es: 'El agente solo ve la carpeta que le he dado.', en: 'The agent only sees the folder I gave it.' },
      { es: 'Leo lo que pide hacer antes de aceptarlo.', en: 'I read what it asks to do before I accept.' },
      { es: 'Abro el resultado antes de quedármelo.', en: 'I open the result before I keep it.' },
    ],
    revisa: {
      es: 'Explícame en cinco líneas, con palabras llanas, qué has creado o cambiado y cómo lo compruebo yo. No toques nada.',
      en: "Explain in five plain lines what you created or changed and how I can check it myself. Don't touch anything.",
    },

    pasos: [
      {
        id: 'instala',
        ordenador: true,
        abre: [{ es: 'Descargar VS Code', en: 'Download VS Code', url: 'https://code.visualstudio.com/download', principal: true }],
        muestra: {
          tipo: 'panel',
          titulo: 'Download VS Code',
          filas: [
            { tipo: 'boton', color: '#0067b8', valor: 'Windows', es: 'Pulsa Windows, abre lo que se descarga y sigue los pasos', en: 'Press Windows, open the download and follow the steps' },
            { tipo: 'boton', color: '#0067b8', valor: 'Mac', es: 'Pulsa Mac y arrastra el programa a la carpeta Aplicaciones', en: 'Press Mac and drag the program into the Applications folder' },
          ],
        },
        es: {
          verbo: 'Instala',
          titulo: 'Instala VS Code',
          texto: 'Es un editor: un programa para abrir y escribir código. Si ya lo tienes, ábrelo y pasa al paso 2.',
          noSale: 'Estoy instalando VS Code y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Install',
          titulo: 'Install VS Code',
          texto: 'It is an editor: a program to open and write code. If you have it already, open it and go to step 2.',
          noSale: 'I am installing VS Code and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'VS Code se abre.', en: 'VS Code opens.' },
        ],
      },
      {
        id: 'entra',
        ordenador: true,
        abre: [
          { es: 'Ver el plan gratis', en: 'See the free plan', url: 'https://github.com/features/copilot/plans' },
          { es: 'Crear cuenta', en: 'Create account', url: 'https://github.com/signup' },
        ],
        muestra: {
          tipo: 'panel',
          titulo: 'Visual Studio Code',
          filas: [
            { tipo: 'elige', rotulo: 'Accounts', valor: 'Sign in to use GitHub Copilot', es: 'El muñeco de abajo a la izquierda', en: 'The person icon, bottom left' },
            { tipo: 'elige', rotulo: 'Sign in', valor: 'GitHub', es: 'O Google, o Apple. Se termina en el navegador', en: 'Or Google, or Apple. You finish in the browser' },
          ],
        },
        es: {
          verbo: 'Entra',
          titulo: 'Entra en Copilot gratis',
          texto: 'Copilot es la IA de GitHub. Necesitas una cuenta tuya. El plan gratis da 2.000 autocompletados al mes y poco uso del agente.',
          aviso: 'En el plan gratis, GitHub puede usar tus datos para mejorar. Se apaga en los ajustes de Copilot de tu cuenta.',
          noSale: 'Estoy entrando en Copilot desde VS Code y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Sign in',
          titulo: 'Sign in to Copilot for free',
          texto: 'Copilot is the AI from GitHub. You need your own account. The free plan has 2,000 completions a month and limited agent use.',
          aviso: 'On the free plan, GitHub can use your data to improve. You can turn that off in your Copilot settings.',
          noSale: 'I am signing in to Copilot from VS Code and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'El icono de Copilot, abajo a la derecha, sale activo.', en: 'The Copilot icon, bottom right, shows as active.' },
          { es: 'Si no, actualiza VS Code y ciérralo y ábrelo.', en: 'If not, update VS Code, then close and reopen it.' },
        ],
      },
      {
        id: 'abre',
        ordenador: true,
        muestra: { tipo: 'captura' },
        es: {
          verbo: 'Abre',
          titulo: 'Dale una carpeta vacía',
          texto: 'Crea una carpeta nueva. En VS Code, «Archivo» y «Abrir carpeta». Si pregunta si confías en ella, di que sí.',
          aviso: 'Menús en inglés: «File» y «Open Folder». El agente solo debe ver esa carpeta, así que no abras la de tus cosas.',
          pie: 'La bienvenida de VS Code en su versión de navegador, sin cuenta, el 28 de diciembre de 2026. La del programa se parece mucho.',
          noSale: 'Estoy abriendo una carpeta en VS Code y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Open',
          titulo: 'Give it an empty folder',
          texto: 'Make a new folder. In VS Code, choose "File" and "Open Folder". If it asks whether you trust it, say yes.',
          aviso: 'The agent should only see that folder, so do not open the one with your own things in it.',
          pie: 'The welcome screen of VS Code in its browser version, with no account, on December 28, 2026. The installed one looks much the same.',
          noSale: 'I am opening a folder in VS Code and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'El nombre de tu carpeta sale a la izquierda.', en: 'Your folder name shows on the left.' },
          { es: 'Arriba no pone «Modo restringido».', en: 'It does not say "Restricted Mode" at the top.' },
        ],
      },
      {
        id: 'decide',
        rellena: 'campos',
        muestra: { tipo: 'huecos', parte: 'que' },
        es: {
          verbo: 'Decide',
          titulo: 'Decide qué le pides',
          texto: 'Algo pequeño que se pueda abrir y mirar. Escríbelo y la petición se completa sola.',
        },
        en: {
          verbo: 'Decide',
          titulo: 'Decide what to ask for',
          texto: 'Something small that you can open and look at. Type it and the request completes itself.',
        },
      },
      {
        id: 'pide',
        ordenador: true,
        copia: 'peticion',
        muestra: { tipo: 'peticion' },
        es: {
          verbo: 'Pide',
          titulo: 'Pídeselo en modo agente',
          texto: 'Abre el chat con Ctrl+Alt+I. Debajo de donde escribes, elige «Agent». Pega la petición y envía.',
          aviso: 'En Mac, Ctrl+Cmd+I. Si pide permiso para hacer algo, léelo antes de aceptar.',
          copiar: 'Copiar la petición',
          noSale: 'Estoy usando el modo agente de Copilot en VS Code y esto no me sale:\n{lista}\nDime qué miro primero, de una en una.',
        },
        en: {
          verbo: 'Ask',
          titulo: 'Ask in agent mode',
          texto: 'Open the chat with Ctrl+Alt+I. Under the box you type in, choose "Agent". Paste the request and send.',
          aviso: 'On a Mac, Ctrl+Cmd+I. If it asks permission to do something, read it before you accept.',
          copiar: 'Copy the request',
          noSale: 'I am using Copilot agent mode in VS Code and this does not work:\n{lista}\nTell me what to check first, one thing at a time.',
        },
        comprueba: [
          { es: 'Te dice qué va a hacer antes de hacerlo.', en: 'It says what it will do before doing it.' },
          { es: 'Aparece index.html en la lista de la izquierda.', en: 'index.html appears in the list on the left.' },
          { es: 'No avisa de que has gastado el cupo del mes.', en: 'It does not say you have used up this month.' },
        ],
      },
      {
        id: 'mira',
        ordenador: true,
        muestra: { tipo: 'telefono', ejemplo: 1, marca: 'huecos' },
        es: {
          verbo: 'Mira',
          titulo: 'Míralo antes de quedártelo',
          nota: 'Lo que no sabía de Lucía, entre corchetes',
          texto: 'Haz doble clic en index.html desde tu carpeta. Si te vale, pulsa «Keep», quedarse; si no, «Undo», deshacer.',
          pie: 'Lo que contestó Claude Haiku 5.5 a esta petición el 28 de diciembre de 2026, con datos de ejemplo. El tuyo saldrá distinto.',
        },
        en: {
          verbo: 'Look',
          titulo: 'Look before you keep it',
          nota: 'It wrote only what you told it',
          texto:'Double-click index.html in your folder. If it will do, press "Keep". If not, press "Undo".',
          pie: 'What Claude Haiku 5.5 answered to this request on December 28, 2026, with made-up details. Yours will look different.',
        },
        comprueba: [
          { es: 'Se abre y dice lo que pediste.', en: 'It opens and says what you asked for.' },
          { es: 'No inventa nada sobre ti.', en: 'It makes nothing up about you.' },
          { es: 'En la carpeta no hay archivos que no pediste.', en: 'There are no files in the folder that you did not ask for.' },
        ],
      },
    ],
  },
]
