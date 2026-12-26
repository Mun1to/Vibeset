import { EN_REPOSO } from '../data/pared.js'
import { piezaDe } from './piezas.js'

// La pieza de la portada 1, con lo que necesita del catálogo. Se resuelve en el BUILD, como
// `trozos.js` y por lo mismo: al navegador le llega esta ficha y no el catálogo entero. Si deja
// de existir, el build se para y lo dice.
const enReposo = (lang) => {
  const x = piezaDe(EN_REPOSO.seccion, EN_REPOSO.clave, lang)
  if (!x) throw new Error(`la portada enseña ${EN_REPOSO.clave} y ya no está en el catálogo`)
  const { id, clave, tipo, seccion, ruta, nombre, que, luego, peticion, valores, ancho } = x
  return { id, clave, tipo, seccion, ruta, nombre, que, luego, peticion, valores, ancho, ejemplo: EN_REPOSO.ejemplo }
}

export const REPOSO = { es: enReposo('es'), en: enReposo('en') }
