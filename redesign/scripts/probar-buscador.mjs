// Prueba el buscador con lo que escribe alguien que no sabe cómo se llama lo que busca.
//
//   pnpm buscador            las búsquedas de `busquedas.json`
//   pnpm buscador "lo que sea"   qué saldría, en los dos idiomas
//
// Una búsqueda acierta cuando, entre las cinco primeras respuestas, sale alguna de las fichas
// de `sirve`. Además puede pedir que no salga una (`nunca`), que se diga que eso no está y lo
// que hay es lo más parecido (`cerca`), que se corrija una errata (`corrige`) o que no haya
// nada (`nada`).
//
// `porNacer` son las páginas que todavía no existen. Mientras una búsqueda solo pueda acabar
// en ellas, se apunta y no cuenta como fallo; en cuanto la página existe, es obligatoria.
import { readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'

// Los datos importan sin extensión, que Vite entiende y Node no.
registerHooks({
  resolve(cual, contexto, seguir) {
    try { return seguir(cual, contexto) } catch (e) {
      if (cual.startsWith('.')) return seguir(`${cual}.js`, contexto)
      throw e
    }
  },
})

const { buscar, construirIndice } = await import('../src/data/buscador.js')
const { SINONIMOS } = await import('../src/data/sinonimos.js')
const PRUEBAS = JSON.parse(readFileSync(new URL('./busquedas.json', import.meta.url), 'utf8'))

// Una palabra del glosario vive dentro de su página: vale con la página.
const paginaDe = (e) => `${e.seccion}/${e.clave}`.replace(/^(guia\/.+)#.*$/, '$1')

const suelta = process.argv.slice(2).filter((a) => a !== '--').join(' ')
if (suelta) {
  for (const lang of ['es', 'en']) {
    const { grupos, cerca, corregida } = buscar(construirIndice(lang), suelta)
    console.log(`\n${lang}${cerca ? ' · no está, esto es lo más parecido' : ''}${corregida ? ` · corregido: ${corregida}` : ''}`)
    for (const g of grupos) console.log(`  ${g.seccion.padEnd(11)} ${g.items.map((i) => i.titulo).join(' | ')}`)
    if (!grupos.length) console.log('  nada')
  }
  process.exit(0)
}

let fallos = 0
const mal = (texto) => { fallos++; console.log(`  MAL  ${texto}`) }

for (const lang of ['es', 'en']) {
  const indice = construirIndice(lang)
  const fichas = new Set(indice.map((e) => `${e.seccion}/${e.clave}`))
  const esperan = []
  let bien = 0

  for (const { q, sirve = [], nunca = [], cerca = false, corrige = '', nada = false } of PRUEBAS[lang]) {
    if (!nada && sirve.every((s) => PRUEBAS.porNacer.includes(s))) { esperan.push(q); continue }
    const sale = buscar(indice, q)
    const salen = sale.grupos.flatMap((g) => g.items).map(paginaDe)
    const antes = fallos
    if (nada && salen.length) mal(`«${q}» no debería dar nada y da ${salen.join(', ')}`)
    if (!nada && !salen.slice(0, 5).some((s) => sirve.includes(s))) mal(`«${q}» da ${salen.slice(0, 5).join(', ') || 'nada'}`)
    if (nunca.some((s) => salen.includes(s))) mal(`«${q}» enseña ${nunca.filter((s) => salen.includes(s)).join(', ')}`)
    if (sale.cerca !== cerca) mal(`«${q}» ${cerca ? 'no avisa de que eso no está' : 'dice que eso no está, y está'}`)
    if (sale.corregida !== corrige) mal(`«${q}» se corrige como «${sale.corregida}» y tenía que ser «${corrige}»`)
    if (fallos === antes) bien++
  }

  // Un sinónimo que lleva a una ficha que ya no existe no da error: deja de encontrar.
  for (const { dicen, lleva } of SINONIMOS) {
    for (const s of lleva) {
      if (!fichas.has(s) && !PRUEBAS.porNacer.includes(s)) mal(`«${dicen[0]}» lleva a ${s}, que no existe`)
    }
  }
  for (const s of PRUEBAS.porNacer) if (fichas.has(s)) mal(`${s} ya existe: quítala de porNacer`)

  console.log(`${lang}: ${bien} de ${PRUEBAS[lang].length - esperan.length} búsquedas bien, entre ${indice.length} fichas` +
    (esperan.length ? `. Esperan a que nazca su página: ${esperan.join(', ')}` : ''))
}

console.log(fallos ? `\n${fallos} fallos` : '\nEl buscador entiende lo que tiene que entender.')
process.exitCode = fallos ? 1 : 0
