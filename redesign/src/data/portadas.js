// Los textos de la portada. Van aparte de `i18n.js` porque la barra y el pie viajan en
// todas las páginas y esto solo hace falta en una.

// Entre comillas, con las que se usan en cada idioma.
export const entreComillas = (texto, lang) => (lang === 'es' ? `«${texto}»` : `"${texto}"`)

export const PORTADAS = {
  es: {
    titular: 'Aprende a construir con agentes de\u00a0IA y a saber si lo que te dan está bien.',
    sub: 'Un agente es una IA que además cambia tus archivos.',
    gratis: 'Gratis, sin cuenta y sin rastreo',
    copia: {
      agenteCopiado: 'Copiada',
      agenteDonde: 'Pégala en el asistente que uses.',
      agenteManual: 'Tu navegador no deja copiar desde aquí: selecciona el texto y cópialo a mano.',
      enlaceCopiado: 'Enlace copiado',
      ordenadorCopiar: 'Copiar el enlace para seguir en el ordenador',
    },
    dentro: {
      titulo: 'Qué hay dentro',
      concepts: 'Cómo se llama lo que quieres, funcionando, y cómo se lo pides a tu agente.',
      components: 'Piezas que ya funcionan. Las pruebas y te las llevas.',
      skills: 'Manuales que tu agente lee antes de empezar. Escribes una línea y te contesta esto:',
      resources: 'Las webs que vas a abrir el primer mes.',
      consejos: 'Frases cortas de quien ya se ha equivocado.',
      languages: 'Para qué sirve cada uno y qué revisar si lo escribe tu agente.',
      seLlama: (n) => `Ese panel de cristal se llama ${n.toLowerCase()}`,
    },
    preguntas: [
      { q: '¿Cuesta algo?', a: 'No. Ni cuenta, ni plan de pago, ni nadie siguiéndote.' },
      { q: '¿Tengo que instalar algo?', a: 'Para el primer encargo, no: basta con un asistente en el navegador.' },
      { q: '¿Aprendo o solo copio?', a: 'Copias la petición y compruebas tú lo que te dan. Lo segundo es lo que se aprende.' },
      { q: '¿Quién lo hace?', a: 'Munir Torres, con los mismos agentes que aquí se aprende a manejar.' },
    ],
    cierre: {
      frase: 'Esta web se hace igual: con agentes, y comprobando lo que dan.',
      boton: 'Ver quién la hace y cómo',
    },

    pared: {
      pregunta: '¿Qué quieres hacer?',
      ejemplos: ['que se vea bien en el móvil', 'una pregunta que se abre', 'que no parezca de plantilla'],
      pista: 'Toca una pieza: cobra vida y te la puedes llevar.',
      copiar: 'Copiar para tu agente',
      borrar: 'Borrar lo escrito',
      buscando: 'Buscando…',
      probar: (n) => `Probar ${n}`,
      noEsEsto: '¿No es esto?',
      preguntar: 'Pregúntaselo a tu agente',
      preguntarSub: 'Copia lo que has escrito convertido en una pregunta. Te dirá cómo se llama y qué opciones tienes.',
      preguntarBoton: 'Copiar la pregunta',
      consejo: 'Consejo',
    },

    peticion: {
      base: 'Hazme una tabla para comparar los tres planes de mi academia.',
      archivo: 'Dámelo en un solo archivo HTML.',
      ayuda: 'Así contestó un agente. Falla en tres cosas: enciende la frase que las arregla.',
      frases: [
        {
          clave: 'a',
          mal: 'El tercer plan no se ve.',
          bien: 'Ahora se ven los tres.',
          frase: 'Que los tres planes se vean a la vez en el móvil, sin deslizar de lado.',
        },
        {
          clave: 'b',
          mal: 'En la primera casilla pone algo y no se lee.',
          bien: 'Ahora se lee.',
          frase: 'Que se lea todo, también la primera casilla de la cabecera.',
        },
        {
          clave: 'c',
          mal: 'Los precios se los ha inventado.',
          bien: 'Ahora te deja el hueco.',
          frase: 'Nada inventado: pon [corchetes] en los precios y los datos que no te he dado.',
        },
      ],
      copiar: 'Copiar esta petición',
      abrir: 'Abrir su archivo',
      movil: 'Lo que contestó el agente, visto en un móvil',
      fuera: 'Se queda fuera',
      sin: 'Contestó Claude Haiku 5.5 el 26 de diciembre de 2026. Lo pedimos 26 veces sin esas frases: en ninguna caben los tres planes.',
      con: 'Contestó Claude Haiku 5.5 el 26 de diciembre de 2026. Lo pedimos 24 veces con las tres frases: las 24 salieron bien.',
    },
  },

  en: {
    titular: 'Learn to build with AI\u00a0agents and tell if what they give you is any good.',
    sub: 'An agent is an AI that also changes your files.',
    gratis: 'Free, no account, no tracking',
    copia: {
      agenteCopiado: 'Copied',
      agenteDonde: 'Paste it into the assistant you use.',
      agenteManual: 'Your browser does not allow copying from here: select the text and copy it by hand.',
      enlaceCopiado: 'Link copied',
      ordenadorCopiar: 'Copy the link to carry on at your computer',
    },
    dentro: {
      titulo: "What's inside",
      concepts: 'What the thing you want is called, working, and how to ask your agent for it.',
      components: 'Pieces that already work. Try them and take them with you.',
      skills: 'Manuals your agent reads before it starts. You type one line and it answers this:',
      resources: 'The sites you will open in your first month.',
      consejos: 'Short lines from people who already got it wrong.',
      languages: 'What each one is for, and what to check when your agent writes it.',
      seLlama: (n) => `That glass panel is called ${n.toLowerCase()}`,
    },
    preguntas: [
      { q: 'Does it cost anything?', a: 'No. No account, no paid plan and nobody tracking you.' },
      { q: 'Do I have to install anything?', a: 'Not for the first task: an assistant in your browser is enough.' },
      { q: 'Will I learn or just copy?', a: 'You copy the request, then check what you got yourself. The second part is what you learn.' },
      { q: 'Who makes this?', a: 'Munir Torres, with the same agents you learn to work with here.' },
    ],
    cierre: {
      frase: 'This site is made the same way: with agents, checking what they hand back.',
      boton: 'See who makes it and how',
    },

    pared: {
      pregunta: 'What do you want to do?',
      ejemplos: ['look good on a phone', 'a question that opens', 'not look like a template'],
      pista: 'Touch a piece: it comes alive and you can take it with you.',
      copiar: 'Copy for your agent',
      borrar: 'Clear what you typed',
      buscando: 'Searching…',
      probar: (n) => `Try ${n}`,
      noEsEsto: 'Not this?',
      preguntar: 'Ask your agent',
      preguntarSub: 'Copy what you typed, turned into a question. It will tell you what it is called and what your options are.',
      preguntarBoton: 'Copy the question',
      consejo: 'Tip',
    },

    peticion: {
      base: 'Make me a table to compare the three plans at my language school.',
      archivo: 'Give it to me as a single HTML file.',
      ayuda: 'An agent gave us this, with three things wrong. Switch on the lines that fix them.',
      frases: [
        {
          clave: 'a',
          mal: 'You cannot see the third plan.',
          bien: 'Now you can see all three.',
          frase: 'All three plans must fit on a phone at once, with no sideways scrolling.',
        },
        {
          clave: 'b',
          mal: 'The first cell says something you cannot read.',
          bien: 'Now you can read it.',
          frase: 'Everything must be readable, including the first cell of the header.',
        },
        {
          clave: 'c',
          mal: 'It made the prices up.',
          bien: 'Now it leaves you the gap.',
          frase: 'Nothing made up: put [brackets] for any price or fact I have not given you.',
        },
      ],
      copiar: 'Copy this request',
      abrir: 'Open its file',
      movil: 'What the agent answered, seen on a phone',
      fuera: 'Cut off',
      sin: 'Answered by Claude Haiku 5.5 on 26 December 2026. We asked 26 times without those lines: the three plans never fit.',
      con: 'Answered by Claude Haiku 5.5 on 26 December 2026. We asked 24 times with all three lines: all 24 came out right.',
    },
  },
}
