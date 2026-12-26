import { PORTADAS } from '../data/portadas.js'
import { piezaDe } from './piezas.js'

// Las piezas con las que está hecha la web de ejemplo de la portada: cómo se llama cada una,
// su ficha y la petición que se copia. Se resuelve en el BUILD, como `trozos.js`: al navegador
// le llegan estas fichas y no el catálogo entero.
const ficha = (seccion, clave, lang) => {
  const x = piezaDe(seccion, clave, lang)
  if (!x) throw new Error(`la portada enseña ${seccion}/${clave} y ya no está en el catálogo`)
  return x
}

const deUnIdioma = (lang) => Object.fromEntries(Object.keys(PORTADAS[lang].senala.pide).map((clave) => {
  const { nombre, ruta, peticion } = ficha('components', clave, lang)
  return [clave, { nombre, ruta, peticion }]
}))

export const SENALADAS = { es: deUnIdioma('es'), en: deUnIdioma('en') }

// Lo que se enseña en «Qué hay dentro»: algo que todo el mundo ha visto y casi nadie sabe
// nombrar, y una pieza para probar.
const deDentro = (lang) => {
  const concepto = ficha('concepts', 'sticky-pin', lang)
  const { nombre, ruta, que } = ficha('components', 'codigoCasillas', lang)
  return {
    concepto: { demo: concepto.demo, ruta: concepto.ruta, peticion: concepto.peticion.split(/(?<=\.) /)[0] },
    componente: { nombre, ruta, que },
  }
}

export const EN_DENTRO = { es: deDentro('es'), en: deDentro('en') }
