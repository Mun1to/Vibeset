import { piezaDe } from './piezas.js'
import { SKILL_ITEMS } from '../data/skills.js'
import { CONSEJOS } from '../data/consejos.js'
import { LANGUAGES } from '../data/languages.js'

// Lo que la portada enseña del catálogo: las piezas de su ventana, una skill, un consejo y
// los lenguajes. Se resuelve en el BUILD, como `portada.js`: al navegador le llega esto y no
// el catálogo entero.
const PIEZAS = ['curvasNivel', 'galeriaPaneles', 'tarjetaHolo', 'hazLaser', 'ondasPuntos', 'pinturaMetal']
const SKILL = 'revisar-responsive'
const CONSEJO = 'deberia-funcionar'

const exigir = (x, que) => { if (!x) throw new Error(`la portada enseña ${que} y ya no está en el catálogo`); return x }

const deUnIdioma = (lang) => ({
  piezas: PIEZAS.map((clave) => {
    const { nombre, ruta, que, peticion, valores } = exigir(piezaDe('components', clave, lang), clave)
    return { clave, nombre, ruta, que, peticion, valores }
  }),
  skill: (() => {
    const s = exigir(SKILL_ITEMS.find((x) => x.key === SKILL), SKILL)
    return { nombre: lang === 'en' ? s.nameEn : s.name, que: s[lang].what }
  })(),
  consejo: exigir(CONSEJOS.find((c) => c.id === CONSEJO), CONSEJO)[lang],
})

export const VITRINA = { es: deUnIdioma('es'), en: deUnIdioma('en') }
export const LENGUAJES = LANGUAGES.map((l) => l.name)
