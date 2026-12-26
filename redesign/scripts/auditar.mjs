// Los suelos de diseño de la casa, comprobados sin abrir el navegador a mano.
//
//   pnpm auditar              las secciones, en los dos idiomas y en los dos temas
//   pnpm auditar -- --movil   además a 390 px de ancho
//   pnpm auditar -- --fichas  además todas las fichas y todos los pasos de los encargos
//   pnpm auditar -- --anchos  además, que nada se salga por los lados de 360 a 1920
//   pnpm auditar -- --fichas concepts   solo las direcciones que lleven esa palabra
//   pnpm auditar -- "resources?cat=ai"  una dirección suelta, con lo que lleve detrás
//
// Entera (`--movil --fichas --anchos`) son casi ocho minutos: mientras se trabaja se pide
// solo lo que se ha tocado, y entera se deja corriendo por detrás antes de cerrar.
// El taller de `/kitchen` ya medía casi todo esto, pero solo cuando alguien se acordaba de
// abrirlo, así que nada impedía que un cambio de hoy rompiera lo que se arregló ayer. Esto
// es el mismo auditor, el de `src/kitchen/medir.js`, sin persona delante: sale con código 1
// si algo incumple, o sea que puede ponerse rojo en un hook antes de commitear.
//
// Se mide contra el `dist`, que es lo que ve un visitante, y no contra el servidor de
// desarrollo.
import { readFile } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { A_LA_VEZ, DIST, RAIZ, abrir, esperar, repartir } from './navegador.mjs'
import { ENCARGOS } from '../src/data/encargos.js'

const con = (opcion) => process.argv.includes(opcion)
const palabras = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const ANCHOS = [1920, 1536, 1440, 1366, 1280, 1024, 768, 390, 360]

// Ninguna dirección se lista a mano: salen del sitemap del `dist`, que es lo que el build
// sabe del sitio. Una lista propia se queda corta el día que nace una página, y entonces la
// auditoría sale en verde sin haberla mirado. El 404 se pone aparte porque no está en el
// sitemap y también es una pantalla.
function rutas() {
  const todas = [...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1])
  const esFicha = (r) => r.replace(/^\/en(?=\/|$)/, '').split('/').length > 2
  const secciones = [...todas.filter((r) => !esFicha(r)), '/no-existe', '/en/no-existe']
  if (!con('--fichas')) return secciones
  // Los pasos de un encargo son pantallas distintas dentro de una misma dirección.
  const pasos = ENCARGOS.flatMap((e) => ['', '/en'].flatMap((idioma) =>
    [...e.pasos.map((_, i) => i + 1).slice(1), 'fin'].map((n) => `${idioma}/start/${e.key}?paso=${n}`)))
  return [...secciones, ...todas.filter(esFicha), ...pasos]
}

// El auditor no se reescribe aquí: se lee el MISMO archivo que usa el taller y se le quitan
// los `export` para poder evaluarlo dentro de la página. Copiarlo crearía una segunda
// versión que se arregla sola y deja la buena rota.
const medir = (await readFile(join(RAIZ, 'src/kitchen/medir.js'), 'utf8')).replace(/^export /gm, '')
const SUELOS = `(() => { ${medir}; return auditar(document.body) })()`
const SE_SALE = `(() => { ${medir}; return seSale(document.body) })()`

const explicar = (f) => [
  ...f.contraste.map((c) => `contraste ${c.valor}:1 a ${c.px}px  «${c.que}»`),
  ...f.tactil.map((c) => `pulsable de ${c.w}×${c.h}  «${c.que}»`),
  ...f.letraMinuscula.map((c) => `texto a ${c.px}px  «${c.que}»`),
  ...f.colorEnNavegacion.map((c) => `color en la navegación (${c.prop}: ${c.valor})  «${c.que}»`),
]

async function mirar(p, { w, h, tema, anchos }, ruta) {
  await Promise.all([p.pantalla(w, h), p.tema(tema)])
  await p.ir(ruta)
  const fallos = explicar(await p.ev(SUELOS))
  if (!anchos) return fallos

  // La página ya está cargada, así que se va estrechando la ventana, que es lo que hace quien
  // gira el teléfono o parte la pantalla en dos: además de cada ancho, se prueba el paso.
  for (const ancho of ANCHOS) {
    await p.pantalla(ancho, ancho < 768 ? 844 : 900)
    await p.ev('new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)))')
    await esperar(60)
    for (const x of await p.ev(SE_SALE)) fallos.push(`a ${ancho} se sale ${x.sobra}px  «${x.que}»`)
  }
  return fallos
}

const PASADAS = [
  { w: 1440, h: 900, tema: 'light', nombre: `escritorio, claro${con('--anchos') ? ` y de ${ANCHOS.at(-1)} a ${ANCHOS[0]} de ancho` : ''}`, anchos: con('--anchos') },
  { w: 1440, h: 900, tema: 'dark', nombre: 'escritorio, oscuro' },
  ...(con('--movil') ? [
    { w: 390, h: 844, tema: 'light', nombre: 'móvil, claro' },
    { w: 390, h: 844, tema: 'dark', nombre: 'móvil, oscuro' },
  ] : []),
]

const sueltas = palabras.filter((p) => p.includes('?'))
const RUTAS = sueltas.length
  ? sueltas.map((p) => `/${p}`)
  : rutas().filter((r) => !palabras.length || palabras.some((p) => r.includes(p)))
if (!RUTAS.length) {
  console.log(`  ninguna dirección lleva «${palabras.join('» ni «')}» (¿falta --fichas?)`)
  process.exit(1)
}
const nav = await abrir()
let total = 0
try {
  const pestanas = await Promise.all(Array.from({ length: A_LA_VEZ }, () => nav.pestana()))
  for (const pasada of PASADAS) {
    const resultados = await repartir(RUTAS, pestanas, async (p, ruta) => {
      // Un segundo intento, y solo uno: con varias pestañas a la vez una carga puede pasarse
      // de tiempo, y eso no dice nada de la página.
      try { return await mirar(p, pasada, ruta) } catch { /* otra vez */ }
      try { return await mirar(p, pasada, ruta) } catch (e) { return [`no se pudo mirar: ${e.message}`] }
    })
    const malas = RUTAS.map((ruta, i) => [ruta, resultados[i]]).filter(([, f]) => f.length)
    total += malas.reduce((n, [, f]) => n + f.length, 0)
    console.log(`  ${malas.length ? '✗' : '✓'} ${pasada.nombre}: ${RUTAS.length - malas.length} de ${RUTAS.length} páginas bien`)
    for (const [ruta, fallos] of malas) {
      console.log(`      ${ruta}`)
      for (const f of fallos.slice(0, 12)) console.log(`        ${f}`)
      if (fallos.length > 12) console.log(`        y ${fallos.length - 12} más`)
    }
  }
} finally {
  await nav.cerrar()
}

console.log(total === 0
  ? `\n  los suelos se cumplen en las ${RUTAS.length} páginas`
  : `\n  ${total} incumplimiento(s). Los suelos: contraste 4,5:1 (3:1 en texto grande), pulsables de 24×24, nada por debajo de 12px, cero color en la navegación y nada fuera de la pantalla.`)
process.exit(total === 0 ? 0 : 1)
