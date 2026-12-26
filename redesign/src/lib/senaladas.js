import { PORTADAS } from '../data/portadas.js'
import { piezaDe } from './piezas.js'

// Las piezas con las que está hecha la web de ejemplo de la portada: cómo se llama cada una,
// su ficha, la petición que se copia y qué se comprueba. Se resuelve en el BUILD, como `trozos.js`: al navegador
// le llegan estas fichas y no el catálogo entero.
const ficha = (seccion, clave, lang) => {
  const x = piezaDe(seccion, clave, lang)
  if (!x) throw new Error(`la portada enseña ${seccion}/${clave} y ya no está en el catálogo`)
  return x
}

const deUnIdioma = (lang) => Object.fromEntries(Object.keys(PORTADAS[lang].senala.pide).map((clave) => {
  const { nombre, ruta, peticion, luego, conRaton } = ficha('components', clave, lang)
  return [clave, { nombre, ruta, peticion, luego, conRaton }]
}))

export const SENALADAS = { es: deUnIdioma('es'), en: deUnIdioma('en') }
