import { COMPONENT_ITEMS } from '../data/components.js'
import { FICHAS_COMPONENTE } from '../data/componentesFicha.js'
import { CONCEPTS } from '../data/concepts.js'
import { CON_RUEDA, SIN_FOTO } from '../data/pared.js'
import { escenaDe } from './escena.js'
import { nombreDe } from './nombreDe.js'
import { peticionComponente } from './peticiones.js'
import { rutaDe, slugClave, slugConcepto } from './rutas.js'

// Una pieza del catálogo tal como la necesita la pared de la portada: cómo se llama, qué es
// en una frase, con qué se monta viva y qué se lleva «Copiar para tu agente».
const primeraFrase = (texto) => texto.split(/(?<=[.!?]) /)[0]

const comun = (seccion, clave, slug, lang) => ({
  seccion, clave, tipo: 'demo',
  id: `${seccion}-${slug}`,
  ruta: rutaDe(seccion, slug, lang),
  ancho: escenaDe(clave),
  rueda: CON_RUEDA.includes(clave),
  sinFoto: SIN_FOTO.includes(clave),
})

export function piezaDe(seccion, clave, lang) {
  if (seccion === 'components') {
    const c = COMPONENT_ITEMS.find((x) => x.key === clave)
    return c && {
      ...comun(seccion, clave, slugClave(clave), lang),
      nombre: nombreDe(c, lang), que: FICHAS_COMPONENTE[clave].que[lang],
      peticion: peticionComponente(c, lang), valores: c.defaults,
    }
  }
  const c = CONCEPTS.flatMap((g) => g.items).find((x) => slugConcepto(x) === clave)
  return c && {
    ...comun(seccion, clave, clave, lang),
    nombre: nombreDe(c, lang), que: primeraFrase(c[lang].what),
    peticion: c.prompt[lang], demo: c.name,
  }
}
