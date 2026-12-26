// Hace la foto pequeña de cada web de la sección Recursos.
//
//   pnpm fotos                 las que faltan
//   pnpm fotos -- --todas      todas otra vez
//   pnpm fotos -- lucide gsap  solo las que lleven esas palabras
//   pnpm fotos -- --espera …   dándoles más tiempo para pintar
//
// Se guardan en `src/assets/recursos/`, o sea que las sirve nuestro dominio: quien mira la
// página no le pide nada a ochenta sitios ajenos. La ficha enseña la foto si está el
// archivo y, si no, sigue con sus dos letras; no hay ninguna lista que mantener.
//
// Una web que no deja entrar a un programa se queda sin foto. No se intenta colar: el
// script lo cuenta y sigue.
import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { RAIZ, abrir, esperar, repartir, A_LA_VEZ } from './navegador.mjs'
import { RESOURCES } from '../src/data/resources.js'
import { slugNombre } from '../src/lib/rutas.js'

const CARPETA = join(RAIZ, 'src/assets/recursos')
const args = process.argv.slice(2).filter((a) => a !== '--')
const todas = args.includes('--todas')
const lentas = args.includes('--espera') // para las que tardan en pintar
const palabras = args.filter((a) => !a.startsWith('--')).map((a) => a.toLowerCase())

const ANCHO = 1280
const ALTO = 800

const webs = RESOURCES.flatMap((g) => g.items.map((r) => ({ ...r, archivo: join(CARPETA, `${slugNombre(r.name)}.webp`) })))
  .filter((r) => (palabras.length
    ? palabras.some((p) => r.name.toLowerCase().includes(p))
    : todas || !existsSync(r.archivo)))

// Lo que tapa la web de debajo: avisos de cookies, burbujas de chat, ventanas de «suscríbete»
// y anuncios a pantalla completa. Se esconden, no se aceptan: aquí nadie da permiso a nada.
const DESPEJA = `(() => {
  const quita = (el) => el.style.setProperty('display', 'none', 'important')
  const aviso = /cookie|consent|gdpr|privacy|privacidad|newsletter|suscr|subscribe|we value your/i
  const total = innerWidth * innerHeight
  for (const el of document.querySelectorAll('body *')) {
    const e = getComputedStyle(el)
    if (e.position !== 'fixed' && e.position !== 'sticky') continue
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) continue
    const texto = (el.innerText || '').slice(0, 1500) + ' ' + el.id + ' ' + el.className
    if (aviso.test(texto) && r.top > 60) quita(el)
    if (el.tagName === 'IFRAME' && r.width < 480) quita(el)
    // Una ventana abierta encima de todo: tapa media pantalla y va por delante.
    const encima = e.position === 'fixed' && Number(e.zIndex) >= 10 && r.width * r.height > total * 0.3
    if (encima && !el.querySelector('main, nav, header, h1') && e.pointerEvents !== 'none') quita(el)
  }
  for (const d of document.querySelectorAll('dialog[open], [role=dialog], [aria-modal=true]')) quita(d)
  // Los anuncios de MDN, que cambian en cada visita y no son de MDN.
  for (const d of document.querySelectorAll('.page-layout__banner, mdn-placement-top, mdn-placement-hp-main')) quita(d)
  document.documentElement.style.overflow = 'hidden'
})()`

// Lo que pone una web cuando no deja pasar a un programa, cuando está rota o cuando ya no
// es de quien era: nada de eso es una foto de la web.
const CERRADA = /just a moment|attention required|access denied|forbidden|not a robot|verify you are|security (check|verification)|checking your browser|verificaci.n de seguridad|algo sali. mal|something went wrong|domain registration has expired|domain is for sale|(403|404|410|429)\b/i

await mkdir(CARPETA, { recursive: true })
const nav = await abrir({ web: false })
let hechas = 0
const sin = []

await repartir(webs, Array.from({ length: A_LA_VEZ }), async (_, web) => {
  const p = await nav.pestana({ ancho: ANCHO, alto: ALTO })
  try {
    await p.tema('light')
    const { errorText } = await p.enviar('Page.navigate', { url: web.url })
    if (errorText) throw new Error(errorText)
    // Hay webs que no terminan de cargar nunca: se espera a que esté, con un tope.
    for (let i = 0; i < 48; i++) {
      await esperar(250)
      if (await p.ev(`document.readyState === 'complete'`).catch(() => false)) break
    }
    await esperar(lentas ? 9000 : 3500)
    const { titulo, texto } = await p.ev(`({ titulo: document.title, texto: (document.body?.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 260) })`)
    if (CERRADA.test(titulo) || CERRADA.test(texto) || texto.length < 40) throw new Error(`no es la web: ${(titulo || texto).slice(0, 60)}`)
    await p.ev(DESPEJA)
    await esperar(250)
    const { data } = await p.enviar('Page.captureScreenshot', {
      format: 'webp', quality: 72, clip: { x: 0, y: 0, width: ANCHO, height: ALTO, scale: 0.5 },
    })
    await writeFile(web.archivo, Buffer.from(data, 'base64'))
    hechas++
  } catch (e) {
    sin.push(`${web.name}: ${e.message.slice(0, 90)}`)
  } finally {
    await p.cerrar()
  }
})

await nav.cerrar()
console.log(`  ${hechas} de ${webs.length} fotos hechas`)
for (const s of sin) console.log(`  sin foto · ${s}`)
