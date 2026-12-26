import { rutaDe } from './rutas.js'

// Los enlaces del pie, por grupos. Los pintan la web (`Pie.jsx`) y el HTML que se sirve
// (`contenidoEstatico.js`), y por eso viven aquí: así dicen lo mismo.
const REPO = 'https://github.com/Mun1to/Vibeset'
const CATALOGO = ['concepts', 'components', 'skills', 'resources', 'consejos', 'languages']

export const gruposDelPie = (t, lang) => [
  {
    nombre: t.pieEmpezar,
    enlaces: [
      [t.pieEncargo, rutaDe('guia', 'first-link', lang)],
      [t.guiaTitle, rutaDe('guia', null, lang)],
      [t.piePalabras, rutaDe('guia', 'glossary', lang)],
      // La página del propio servidor, que cuenta cómo se conecta.
      [t.pieMcp, '/api/mcp', 'fuera'],
    ],
  },
  {
    nombre: t.pieCatalogo,
    enlaces: CATALOGO.map((k) => [k === 'concepts' ? t.conceptos : t.nav[k], rutaDe(k, null, lang)]),
  },
  {
    nombre: t.pieTitulo,
    enlaces: [
      [t.nav.about, rutaDe('about', null, lang)],
      [t.pieCodigo, REPO, 'fuera'],
      // Al elegir plantilla, no al documento: el documento explica cómo se aporta,
      // y lo que hace falta es un sitio donde aportar.
      [t.pieAportar, `${REPO}/issues/new/choose`, 'fuera'],
      [t.pieLicencia, `${REPO}/blob/main/LICENSING.md`, 'fuera'],
      [t.pieAuditar, `${REPO}/blob/main/AI-AUDIT.md`, 'fuera'],
    ],
  },
]
