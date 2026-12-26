import { CONCEPTS } from '../data/concepts.js'
import { FICHAS_COMPONENTE } from '../data/componentesFicha.js'
import { COMPONENT_ITEMS } from '../data/components.js'
import { SKILL_ITEMS } from '../data/skills.js'
import { EJEMPLOS_SKILL } from '../data/skillsEjemplo.js'
import { PRIMERAS, RESOURCES } from '../data/resources.js'
import { CONSEJOS } from '../data/consejos.js'
import { DIEZ } from '../data/diezLenguajes.js'
import { nombreDe } from './nombreDe.js'
import { slugClave, slugConcepto, slugLenguaje } from './rutas.js'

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

// Cómo empieza una petición, hasta los dos puntos: el resto se lee en su ficha.
const primera = (texto) => (texto.match(/^[\s\S]*?\.(?=\s|$)/)?.[0] ?? texto).replace(/:\s[\s\S]*$/, '…')

const CONCEPTO = 'Glassmorphism'
const COMPONENTE = 'acordeonFaq'
const SKILL = 'revisar-responsive'
const FRASES = ['no-le-creas-el-arreglado', 'copia-y-entiende', 'commitea-antes-de-probar', 'movil-primero-de-verdad']
const LENGUAJE = 'SQL'

function deUnIdioma(lang) {
  const concepto = uno(CONCEPTS.flatMap((g) => g.items), (c) => c.name === CONCEPTO, CONCEPTO)
  const componente = uno(COMPONENT_ITEMS, (c) => c.key === COMPONENTE, COMPONENTE)
  const skill = uno(SKILL_ITEMS, (s) => s.key === SKILL, SKILL)
  const lenguaje = uno(DIEZ, (l) => l.nombre === LENGUAJE, LENGUAJE)
  const webs = RESOURCES.flatMap((g) => g.items)
  const ejemplo = EJEMPLOS_SKILL[SKILL]
  return {
    concepto: {
      clave: CONCEPTO, nombre: nombreDe(concepto, lang), slug: slugConcepto(concepto),
      que: concepto[lang].what, peticion: primera(concepto.prompt[lang]),
    },
    componente: {
      nombre: nombreDe(componente, lang), slug: slugClave(COMPONENTE), que: FICHAS_COMPONENTE[COMPONENTE].que[lang],
    },
    skill: {
      nombre: skill[lang].label, slug: slugClave(SKILL), modelo: ejemplo.modelo, fecha: ejemplo.fecha,
      pagina: ejemplo.pagina, senala: ejemplo.senala, escribes: ejemplo[lang].escribes,
      // Solo los fallos que encontró, que son los renglones numerados de su respuesta.
      contesta: ejemplo[lang].contesta.split('\n').filter((x) => /^\d+\. /.test(x)).map((x) => x.replace(/^\d+\. /, '')),
    },
    lenguaje: {
      nombre: lenguaje.nombre, slug: slugLenguaje(lenguaje.nombre), sirve: lenguaje.sirve[lang],
      revisa: lenguaje.revisa[lang], codigo: lenguaje.codigo[lang],
    },
    recursos: PRIMERAS.slice(0, 4).map((x) => ({
      nombre: x.web, url: uno(webs, (r) => r.name === x.web, x.web).url, que: x[lang],
    })),
    consejos: FRASES.map((id) => {
      const c = uno(CONSEJOS, (x) => x.id === id, id)
      return { id, grupo: c.grupo, texto: c[lang] }
    }),
  }
}

export const TROZOS = { es: deUnIdioma('es'), en: deUnIdioma('en') }
