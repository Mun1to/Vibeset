// Hace la foto quieta de cada pieza del catálogo que se mueve: los componentes y las demos
// de los conceptos. Es lo que se ve en la pared de la portada hasta que alguien la toca.
//
//   pnpm build && pnpm fotos:piezas                 las que faltan
//   pnpm fotos:piezas -- --todas                    todas otra vez
//   pnpm fotos:piezas -- acordeon-faq parallax      solo las que lleven esas palabras
//
// Sale del `dist`, o sea de la web compilada, en los dos idiomas, porque las piezas llevan
// texto. Se guarda en `src/assets/piezas/<idioma>/` con el nombre de su dirección.
//
// Todas se retratan en la caja para la que se componen (`src/lib/escena.js`): así, cuando
// la pieza de verdad se pone encima de su foto, no cambia nada de sitio.
//
// Las tres de los ejemplos de la portada 1 (`DE_LOS_EJEMPLOS`) dejan además otra más limpia en
// `src/assets/ejemplos/<idioma>/`: ahí se ven pequeñas y su letra no se leería.
import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { RAIZ, abrir, esperar, repartir, A_LA_VEZ } from './navegador.mjs'
import { COMPONENT_ITEMS } from '../src/data/components.js'
import { CONCEPTS } from '../src/data/concepts.js'
import { DE_LOS_EJEMPLOS, SIN_FOTO } from '../src/data/pared.js'
import { altoDe, escenaDe } from '../src/lib/escena.js'
import { nombreDe } from '../src/lib/nombreDe.js'
import { rutaDe, slugClave, slugConcepto } from '../src/lib/rutas.js'

const CARPETA = join(RAIZ, 'src/assets/piezas')
const LIMPIAS = join(RAIZ, 'src/assets/ejemplos')
const args = process.argv.slice(2).filter((a) => a !== '--')
const todas = args.includes('--todas')
const palabras = args.filter((a) => !a.startsWith('--'))

// Lo que hay que hacerle a alguna para que la foto cuente lo que es: bajar un poco por
// dentro, dejarla sola con el ratón fuera o darle tiempo a acabar. La que mide lo que se
// mueve esta página contaría también lo que movemos aquí para retratarla: con un clic justo
// antes, el navegador lo da por cosa de quien mira y no lo suma.
const APARTE = {
  // Con el ratón encima, el rayo va al ratón y no a su botón.
  hazLaser: { sinRaton: true },
  matrioska: { rueda: 260 },
  chromaGlow: { sinRaton: true },
  panelFichas: { espera: 3900 },
  textoCae: { sinRaton: true },
  acordeonFaq: { sinRaton: true },
  'core-web-vitals': { clic: true },
}

// Qué se le quita y qué trozo se queda, en partes de la caja.
const ENTERA = { x: 0, y: 0, lado: 1 }
const LIMPIA = {
  galeriaPaneles: { fuera: '.gp-cabecera, .gp-cuerpo' },
  'responsive-mobile-first': { trozo: { x: 0.215, y: 0.125, lado: 0.57 } },
}

const sueltas = ['es', 'en'].flatMap((lang) => [
  ...COMPONENT_ITEMS.filter((c) => !SIN_FOTO.includes(c.key)).map((c) => ({
    lang, clave: c.key, tipo: 'components', nombre: slugClave(c.key),
    ruta: `${rutaDe('components', null, lang)}?cat=${c.group}`,
    demo: `main [data-demo][aria-label="${nombreDe(c, lang)}"]`,
  })),
  ...CONCEPTS.flatMap((g) => g.items).map((c) => ({
    lang, clave: slugConcepto(c), tipo: 'concepts', nombre: slugConcepto(c),
    ruta: rutaDe('concepts', slugConcepto(c), lang),
    demo: 'main [data-demo]',
  })),
])

const piezas = sueltas.map((p) => {
  const ancho = escenaDe(p.clave)
  return { ...p, ancho, alto: altoDe(ancho), detalle: 720 / ancho }
}).flatMap((p) => {
  const id = `${p.tipo}-${p.nombre}`
  const normal = { ...p, archivo: join(CARPETA, p.lang, `${id}.webp`), trozo: ENTERA }
  if (!DE_LOS_EJEMPLOS.includes(id)) return [normal]
  const { fuera, trozo = ENTERA } = LIMPIA[p.clave] ?? {}
  return [normal, { ...p, archivo: join(LIMPIAS, p.lang, `${id}.webp`), fuera, trozo, detalle: p.detalle / trozo.lado }]
})
  .filter((p) => (palabras.length ? palabras.some((x) => p.archivo.includes(x)) : todas || !existsSync(p.archivo)))

// La caja con la medida de la escena, pegada arriba a la izquierda y sin nada encima.
const enSuCaja = (demo, ancho, alto) => `(async () => {
  const d = document.querySelector(${JSON.stringify(demo)})
  if (!d) return null
  for (let x = d.parentElement; x; x = x.parentElement) { x.style.transform = 'none'; x.style.contain = 'none' }
  d.style.cssText += ';position:fixed;left:0;top:0;zoom:1;border:0;z-index:999;margin:0;width:${ancho}px;height:${alto}px'
  const caja = d.querySelector('.cd-box')
  if (caja) caja.style.height = '${alto}px'
  scrollTo(0, 0)
  await new Promise((ok) => setTimeout(ok, 900))
  const r = d.getBoundingClientRect()
  return { x: r.x, y: r.y, w: r.width, h: r.height, baja: scrollY }
})()`

await Promise.all(['es', 'en'].flatMap((lang) => [CARPETA, LIMPIAS].map((c) => mkdir(join(c, lang), { recursive: true }))))
const nav = await abrir()
let hechas = 0
const sin = []

await repartir(piezas, Array.from({ length: Math.min(3, A_LA_VEZ) }), async (_, pieza) => {
  const { rueda = 0, sinRaton = false, clic = false, espera = 2200 } = APARTE[pieza.clave] ?? {}
  const p = await nav.pestana({ ancho: 1080, alto: 900 })
  try {
    await p.enviar('Emulation.setDeviceMetricsOverride', {
      width: 1080, height: 900, deviceScaleFactor: pieza.detalle, mobile: false,
    })
    await p.ir(pieza.ruta)
    if (clic) for (const type of ['mousePressed', 'mouseReleased']) await p.enviar('Input.dispatchMouseEvent', { type, x: 4, y: 400, button: 'left', clickCount: 1 })
    const caja = await p.ev(enSuCaja(pieza.demo, pieza.ancho, pieza.alto))
    if (!caja?.w) throw new Error('no se ve la demo')
    const raton = (type, fx, fy, mas = {}) => p.enviar('Input.dispatchMouseEvent', { type, x: caja.x + caja.w * fx, y: caja.y + caja.h * fy, ...mas })
    // Muchas no enseñan nada hasta que pasa el ratón: se cruza la pieza y se deja dentro.
    if (!sinRaton) for (let i = 0; i <= 12; i++) { await raton('mouseMoved', 0.2 + i * 0.03, 0.35 + i * 0.012); await esperar(40) }
    if (rueda) await raton('mouseWheel', 0.5, 0.5, { deltaX: 0, deltaY: rueda })
    await esperar(espera)
    if (pieza.fuera) await p.ev(`document.querySelector(${JSON.stringify(pieza.demo)}).querySelectorAll(${JSON.stringify(pieza.fuera)}).forEach((x) => { x.style.visibility = 'hidden' })`)
    // A píxel entero: con medio píxel de más, la última fila es lo que hay detrás de la demo.
    const { x, y, lado } = pieza.trozo
    const alto = Math.floor(caja.h * lado * pieza.detalle + 0.01) / pieza.detalle
    const { data } = await p.enviar('Page.captureScreenshot', {
      format: 'webp', quality: 74, clip: { x: caja.x + caja.w * x, y: caja.y + caja.baja + caja.h * y, width: caja.w * lado, height: alto, scale: 1 },
    })
    await writeFile(pieza.archivo, Buffer.from(data, 'base64'))
    hechas++
  } catch (e) {
    sin.push(`${pieza.lang} ${pieza.nombre}: ${e.message.slice(0, 90)}`)
  } finally {
    await p.cerrar()
  }
})

await nav.cerrar()
console.log(`  ${hechas} de ${piezas.length} fotos hechas`)
for (const s of sin) console.log(`  sin foto · ${s}`)
