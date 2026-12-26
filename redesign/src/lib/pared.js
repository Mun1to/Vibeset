import { ASOMAN, EN_LA_PARED } from '../data/pared.js'
import { piezaDe } from './piezas.js'

// La pared de la portada y lo que asoma en «Qué hay dentro», con todo lo que necesitan del
// catálogo. Se resuelve en el BUILD, como `trozos.js` y por lo mismo: al navegador le llegan
// estas fichas y no el catálogo entero. Si una deja de existir, el build se para y lo dice.
const ficha = (seccion, clave, lang) => {
  const x = piezaDe(seccion, clave, lang)
  if (!x) throw new Error(`la pared de la portada enseña ${seccion}/${clave} y ya no está en el catálogo`)
  return x
}

const deUnIdioma = (lang) => EN_LA_PARED.map(({ seccion, clave, grande, sola, rota, [lang]: suyo }) => {
  // Lo de los resultados se queda aquí: en la portada no se usa y pesaría.
  const { comprueba: _comprueba, roto, luego: _luego, que: _que, ...x } = ficha(seccion, clave, lang)
  return { ...x, grande, sola, rota: rota && roto, ...suyo }
})

export const PARED = { es: deUnIdioma('es'), en: deUnIdioma('en') }

export const ASOMA = Object.fromEntries(['es', 'en'].map((lang) => [
  lang,
  Object.fromEntries(Object.entries(ASOMAN).map(([seccion, claves]) => [
    seccion,
    claves.map(({ clave, [lang]: titulo }) => {
      const { id, ruta, nombre } = ficha(seccion, clave, lang)
      return { id, ruta, nombre, titulo }
    }),
  ])),
]))
