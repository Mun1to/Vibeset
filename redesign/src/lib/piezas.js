import { COMPONENT_ITEMS } from '../data/components.js'
import { FICHAS_COMPONENTE } from '../data/componentesFicha.js'
import { CONCEPTS } from '../data/concepts.js'
import { FICHAS_CONCEPTO } from '../data/conceptosFicha.js'
import { CON_RUEDA, SIN_FOTO } from '../data/pared.js'
import { escenaDe } from './escena.js'
import { nombreDe } from './nombreDe.js'
import { peticionComponente } from './peticiones.js'
import { rutaDe, slugClave, slugConcepto } from './rutas.js'

// Una pieza del catálogo tal como la necesita la portada: cómo se llama, qué es en una
// frase, con qué se monta viva, qué se lleva «Copiar para tu agente» y qué hay que
// comprobar cuando el agente la dé hecha. `luego` es lo primero que se comprueba, y se elige
// lo que se pueda hacer desde un móvil; `conRaton`, lo que solo se ve en un ordenador, si lo hay.
const primeraFrase = (texto) => texto.split(/(?<=[.!?]) /)[0]

const paraComprobar = ({ comprueba, roto }, lang) => ({
  comprueba: comprueba.map((c) => ({ texto: c[lang], solo: c.solo })),
  luego: (comprueba.find((c) => !c.solo) ?? comprueba[0])[lang],
  conRaton: comprueba.find((c) => c.solo === 'ordenador')?.[lang],
  roto: roto?.[lang],
})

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
      ...paraComprobar(FICHAS_COMPONENTE[clave], lang),
    }
  }
  const c = CONCEPTS.flatMap((g) => g.items).find((x) => slugConcepto(x) === clave)
  return c && {
    ...comun(seccion, clave, clave, lang),
    nombre: nombreDe(c, lang), que: primeraFrase(c[lang].what),
    peticion: c.prompt[lang], demo: c.name,
    ...paraComprobar(FICHAS_CONCEPTO[clave], lang),
  }
}
