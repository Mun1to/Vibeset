import { EN_LA_PARED } from '../data/pared.js'
import { piezaDe } from './piezas.js'

// La pared de la portada, con todo lo que necesita del catálogo. Se resuelve en el BUILD, como `trozos.js` y por lo mismo: al navegador le llegan
// estas fichas y no el catálogo entero. Si una deja de existir, el build se para y lo dice.
const ficha = (seccion, clave, lang) => {
  const x = piezaDe(seccion, clave, lang)
  if (!x) throw new Error(`la pared de la portada enseña ${seccion}/${clave} y ya no está en el catálogo`)
  return x
}

const deUnIdioma = (lang) => EN_LA_PARED.map(({ seccion, clave, grande, [lang]: suyo }) => {
  // Lo de los resultados se queda aquí: en la portada no se usa y pesaría.
  const { comprueba: _comprueba, roto: _roto, luego: _luego, que: _que, ...x } = ficha(seccion, clave, lang)
  return { ...x, grande, ...suyo }
})

export const PARED = { es: deUnIdioma('es'), en: deUnIdioma('en') }
