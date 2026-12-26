import { CONCEPTS } from '../data/concepts.js'
import { SKILL_ITEMS } from '../data/skills.js'
import { EJEMPLOS_SKILL } from '../data/skillsEjemplo.js'
import { PRIMERAS, RESOURCES } from '../data/resources.js'
import { CONSEJOS } from '../data/consejos.js'
import { DIEZ } from '../data/diezLenguajes.js'

// Lo que enseña la portada de cada sección: un trozo de verdad, sacado del catálogo.
//
// Se resuelve en el BUILD, igual que `portada.js` y por lo mismo: aquí se importa el
// catálogo entero y al navegador solo le llegan estas fichas (ver `trozosEnBuild` en
// vite.config.js). Si alguna deja de existir, el build se para y lo dice.
const uno = (lista, casa, que) => {
  const x = lista.find(casa)
  if (!x) throw new Error(`la portada enseña ${que} y ya no está en el catálogo`)
  return x
}

const CONCEPTO = 'Responsive / mobile-first'
const SKILL = 'revisar-responsive'
const FRASE = 'no-le-creas-el-arreglado'
const LENGUAJE = 'SQL'

function deUnIdioma(lang) {
  uno(CONCEPTS.flatMap((g) => g.items), (c) => c.name === CONCEPTO, CONCEPTO)
  uno(SKILL_ITEMS, (s) => s.key === SKILL, SKILL)
  const lenguaje = uno(DIEZ, (l) => l.nombre === LENGUAJE, LENGUAJE)
  const webs = RESOURCES.flatMap((g) => g.items)
  const consejo = uno(CONSEJOS, (x) => x.id === FRASE, FRASE)
  const ejemplo = EJEMPLOS_SKILL[SKILL][lang]
  return {
    concepto: CONCEPTO,
    // Lo que se le escribe y lo primero que encontró, tal como lo contestó. En qué línea está
    // se lee en su ficha.
    skill: {
      escribes: ejemplo.escribes,
      encontro: `${ejemplo.contesta.match(/^1\. \*\*(.+?)\*\*/m)[1].replace(/ \([^)]*\)$/, '').replace(/\.$/, '')}.`,
    },
    codigo: lenguaje.codigo[lang],
    recursos: PRIMERAS.slice(0, 4).map((x) => ({ nombre: x.web, url: uno(webs, (r) => r.name === x.web, x.web).url })),
    consejo: { grupo: consejo.grupo, texto: consejo[lang] },
  }
}

export const TROZOS = { es: deUnIdioma('es'), en: deUnIdioma('en') }
