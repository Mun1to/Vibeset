// Prueba de humo: que la web haga lo que promete, contra el `dist` de verdad.
//
//   pnpm humo              todo
//   pnpm humo encargo      solo los grupos cuyo nombre lleva esa palabra
//
// Existe por el reparto de peso del 2026-08-21: el catálogo y sus datos se separaron de la
// portada y ahora llegan con `lazy()` al pisar una sección. Es un cambio que no rompe la
// compilación cuando se estropea; se rompe en el navegador y en silencio, así que hace falta
// algo que lo mire.
//
// Es hermano de `pnpm auditar`: aquel mira si la web se VE bien, este si FUNCIONA.
//
// Cada grupo corre en su propia pestaña, con su propio almacenamiento, y varios a la vez:
// ninguno puede contar con lo que haya hecho otro.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { A_LA_VEZ, RAIZ, abrir, esperar, repartir } from './navegador.mjs'
import { COMPONENT_ITEMS, originalDe } from '../src/data/components.js'
import { CONCEPTS } from '../src/data/concepts.js'
import { FICHAS_CONCEPTO } from '../src/data/conceptosFicha.js'
import { FICHAS_COMPONENTE } from '../src/data/componentesFicha.js'
import { DIEZ } from '../src/data/diezLenguajes.js'
import { COLECCIONES } from '../src/data/colecciones.js'
import { ENCARGOS } from '../src/data/encargos.js'
import { GLOSARIO, PALABRAS } from '../src/data/glosario.js'
import { CASOS } from '../src/data/casos.js'
import { I18N } from '../src/data/i18n.js'
import { TEXTOS } from '../src/data/i18nDentro.js'
import { LANGUAGES } from '../src/data/languages.js'
import { PORTADA } from '../src/data/portada.js'
import { PROMESAS } from '../src/data/quien.js'
import { empaquetar } from '../src/lib/encargo.js'
import { SONDAS, conSonda } from '../src/data/caza.js'
import { VITRINA } from '../src/lib/vitrina.js'
import { nombreDe } from '../src/lib/nombreDe.js'
import { slugClave, slugConcepto } from '../src/lib/rutas.js'

const GRUPOS = []
const grupo = (nombre, prueba) => GRUPOS.push({ nombre, prueba })
const J = JSON.stringify
const CONCEPTOS = CONCEPTS.flatMap((g) => g.items)
const enTrozos = (lista, n) => Array.from({ length: Math.ceil(lista.length / n) }, (_, i) => lista.slice(i * n, i * n + n))

for (const lang of ['es', 'en']) {
  grupo(`portada (${lang})`, async ({ ir, ev, copiado, comprobar }) => {
    const p = PORTADA[lang]
    const { piezas } = VITRINA[lang]
    await ir(lang === 'en' ? '/en' : '/')
    await esperar(800)
    comprobar('dice para qué es', (await ev(`document.querySelector('h1').textContent.trim()`)) === p.titulo.join(' '))
    comprobar('el botón de la barra espera a que el grande se vaya', await ev(`!document.querySelector('header .boton-barra')`))
    const vacias = []
    for (const [i, x] of piezas.entries()) {
      await ev(`document.querySelectorAll('.po-pestanas button')[${i}].click()`)
      await esperar(900)
      if (!await ev(`document.querySelector('.po-escena > *')?.getBoundingClientRect().height > 200`)) vacias.push(x.clave)
    }
    comprobar('las piezas de la ventana se montan', vacias.length === 0, vacias.join(' '))
    await ev(`document.querySelector('.po-pie button').click()`)
    await esperar(200)
    comprobar('se copia la petición de la que se ve', (await copiado()) === piezas.at(-1).peticion)

    await ev(`document.querySelector('.po-hueco').scrollIntoView({ block: 'center' })`)
    await esperar(1500)
    comprobar('y al bajar sale en la barra', await ev(`!!document.querySelector('header .boton-barra')`))
    const dice = () => ev(`document.querySelector('.po-prueba [role=status]').textContent`)
    comprobar('la calculadora de la IA avisa del fallo', (await dice()) === p.cuenta.dice[0])
    await ev(`document.querySelectorAll('.po-dos button')[1].click()`)
    await esperar(300)
    comprobar('y la arreglada, de que está bien', (await dice()) === p.cuenta.dice[1])
  })
}

grupo('logo de la portada', async ({ ir, ev, comprobar }) => {
  for (const ruta of ['/', '/en']) {
    await ir(ruta)
    const caja = await ev(`new Promise((ok) => {
      scrollTo(0, 1e6)
      const mira = (quedan) => {
        const r = document.querySelector('.po-logo')?.getBoundingClientRect()
        if (r || !quedan) ok(r ? [Math.round(r.width), Math.round(r.height)] : [0, 0])
        else setTimeout(mira, 100, quedan - 1)
      }
      mira(40)
    })`)
    comprobar(`${ruta} tiene su logo`, caja[0] > 150 && caja[1] > 150, caja.join('x'))
  }
})

grupo('lenguajes', async ({ ir, ev, comprobar }) => {
  await ir('/languages')
  const diez = await ev(`document.querySelectorAll('.lg-uno pre').length`)
  comprobar('los diez de delante enseñan su código', diez === DIEZ.length, `${diez}`)
  await ev(`[...document.querySelectorAll('main button')].find((b) => b.textContent.trim() === ${J(TEXTOS.es.diezResto(LANGUAGES.length - DIEZ.length))})?.click()`)
  await esperar(300)
  const fichas = await ev(`document.querySelectorAll('#grid article').length`)
  comprobar('el botón saca los demás, de 24 en 24', fichas === 24, `${fichas}`)
  comprobar('la lateral tiene categorías', await ev(`document.querySelectorAll('aside button').length > 5`))
  await ir('/languages?cat=movil')
  const conFiltro = await ev(`document.querySelectorAll('#grid article').length`)
  comprobar('filtra por categoría desde la dirección', conFiltro === 7, `${conFiltro} fichas de móvil`)
  await ir('/languages/rust')
  comprobar('ficha de Rust: h1', await ev(`document.querySelector('h1')?.textContent.trim()`) === 'Rust')
  comprobar('ficha de Rust: título de pestaña', (await ev('document.title')).startsWith('Rust'), await ev('document.title'))
})

grupo('secciones', async ({ ir, ev, comprobar }) => {
  for (const [ruta, sel, min] of [
    ['/resources', 'main a[target="_blank"]', 20],
    ['/concepts', 'main .tarjeta', 18],
    ['/components', 'main a[href*="/components/"]', 5],
    ['/skills', 'main .tarjeta', 18],
    ['/tips', 'main .cursor-pointer, main .consejo, main figure', 3],
  ]) {
    await ir(ruta)
    const cuantos = await ev(`document.querySelectorAll(${J(sel)}).length`)
    comprobar(`${ruta} pinta contenido`, cuantos >= min, `${cuantos} elementos`)
  }
})

// Dónde se pinta el aviso de «aquí no hay nada»: centrado en su hueco y con el pie al final
// de la ventana. Pegado a la izquierda y con el pie a media pantalla llegó a pasar, y no lo
// dice ninguna otra comprobación porque el texto y el estado son los correctos.
grupo('lo que no existe', async ({ ir, ev, comprobar }) => {
  const rutas = ['/inventado', '/languages/no-existe', '/concepts/no-existe', '/components/no-existe', '/skills/no-existe', '/start/no-existe', '/about/no-existe', '/en/start/no-existe']
  for (const ruta of rutas) {
    await ir(ruta)
    const g = await ev(`(() => {
      const s = document.querySelector('#principal section'); const p = document.querySelector('footer')
      if (!s || !p) return null
      const a = s.getBoundingClientRect(); const b = p.getBoundingClientRect()
      return { texto: [${J(TEXTOS.es.noHayTitulo)}, ${J(TEXTOS.en.noHayTitulo)}].includes(s.querySelector('h1').textContent), descentrado: Math.round(Math.abs(a.left + a.width / 2 - document.documentElement.clientWidth / 2)), pieSobra: Math.max(0, Math.round(innerHeight - b.bottom)) }
    })()`)
    comprobar(`${ruta} es un 404 centrado y con el pie al final`, !!g && g.texto && g.descentrado <= 2 && g.pieSobra <= 2, J(g))
  }
})

// En una skill larga, lo que dice dónde va el archivo se queda a la vista mientras se lee
// entero. Dejó de hacerlo cuando `main` llevaba `overflow-hidden`, que rompe
// `position: sticky`, y se iba pantallas arriba.
grupo('skill larga', async ({ ir, ev, comprobar }) => {
  await ir('/skills/criteria')
  await ev(`[...document.querySelectorAll('main button')].find((b) => /^Ver las \\d+ líneas/.test(b.textContent.trim()))?.click()`)
  await esperar(200)
  const carril = await ev(`(async () => { const h = [...document.querySelectorAll('main h2')].find((x) => x.textContent === ${J(TEXTOS.es.skillArchivo)}); if (!h) return null; scrollTo(0, h.getBoundingClientRect().top + 1500); await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))); const b = h.parentElement.getBoundingClientRect(); return { top: Math.round(b.top), abajo: Math.round(b.bottom), vh: innerHeight } })()`)
  comprobar('lo de al lado se queda a la vista al bajar', !!carril && carril.top >= 0 && carril.top <= 100 && carril.abajo <= carril.vh, J(carril))
})

// Los mandos de la ficha los lee un lector de pantalla: cada campo con su nombre, y el
// interruptor con su rol y su estado. Las auditorías de contraste y de tamaño no lo ven,
// porque no miran el árbol de accesibilidad: un `select` sin nombre y un botón que hacía de
// interruptor sin decir si estaba activado pasaron meses sin que nada se pusiera rojo.
grupo('mandos de una ficha', async ({ ir, ev, comprobar }) => {
  await ir('/components/cloth')
  const sinNombre = await ev(`[...document.querySelectorAll('main select, main input')].filter((e) => !e.getAttribute('aria-label') && !(e.labels && e.labels.length)).length`)
  comprobar('cada campo tiene nombre', sinNombre === 0, `${sinNombre} sin nombre`)
  await ir('/components/contador-sube')
  const interruptor = await ev(`(async () => { const b = document.querySelector('main [role=switch]'); if (!b) return null; const antes = b.getAttribute('aria-checked'); b.click(); await new Promise((ok) => setTimeout(ok, 150)); return { antes, despues: b.getAttribute('aria-checked') } })()`)
  comprobar('el interruptor anuncia su estado', !!interruptor && interruptor.antes !== interruptor.despues && ['true', 'false'].includes(interruptor.antes), J(interruptor))
  // La región `status` dentro de un botón no cuenta para su nombre: el botón de «Pensando» se
  // quedaba sin él para un lector de pantalla. La frase va dentro como texto y el anuncio, fuera.
  await ir('/components/linea-pensando')
  const lp = await ev(`(() => { const b = document.querySelector('main .lp-cabecera'); const s = document.querySelector('main .lp-sr[role=status]'); return b && s ? { dentro: !!b.querySelector('[role=status]'), nombre: b.innerText.trim().length > 0, anuncio: s.textContent.length > 0 } : null })()`)
  comprobar('línea de pensando: el botón tiene nombre y el anuncio va fuera', !!lp && !lp.dentro && lp.nombre && lp.anuncio, J(lp))
})

// La paleta. Lo que encuentra cada búsqueda lo mira `pnpm buscador`; aquí, que se abra, que
// diga lo que tiene que decir y que lleve a la ficha.
for (const lang of ['es', 'en']) {
  grupo(`buscador (${lang})`, async ({ ir, ev, enviar, escribir, copiado, comprobar }) => {
    const t = I18N[lang]
    const casa = lang === 'en' ? '/en' : ''
    const salen = () => ev(`[...document.querySelectorAll('[role=dialog] [role=option]')].map((o) => o.querySelector('span span').textContent)`)
    const aviso = () => ev(`document.querySelector('[role=dialog] [role=status]').textContent`)
    const abrirPaleta = async () => {
      await ev(`document.querySelector('header button[aria-haspopup="dialog"]').click()`)
      await esperar(200)
    }
    // El índice llega la primera vez que se abre, así que se insiste hasta que conteste.
    const busca = async (texto, listo) => {
      await escribir('[role=dialog] input', texto)
      let ultimo
      for (let i = 0; i < 40; i++) {
        await esperar(75)
        ultimo = await salen()
        if (listo(ultimo)) break
      }
      return ultimo
    }
    const [despliega, ficha, nada, parecido, cercano, errata, buena] = lang === 'es'
      ? ['eso que se despliega', 'Acordeón de preguntas', 'ruletas de premios', 'formulario de contacto', 'shadcn/ui', 'carrousel', 'carrusel']
      : ['that thing that expands', 'FAQ accordion', 'prize wheel', 'contact form', 'shadcn/ui', 'carosel', 'carousel']

    await ir(`${casa}/`)
    await abrirPaleta()
    const dichas = await busca(despliega, (s) => s.length > 0)
    comprobar('entiende lo dicho con palabras de la calle', dichas[0] === ficha, J(dichas))

    const cerca = await busca(parecido, (s) => s.includes(cercano))
    comprobar('sin ficha exacta, dice que es lo más cercano', cerca.includes(cercano) && await aviso() === t.buscarCerca(''), J([cerca, await aviso()]))

    await busca(errata, (s) => !s.includes(cercano) && s.length > 0)
    comprobar('una errata se corrige y se dice', await aviso() === t.buscarCorregida(buena), await aviso())

    const salidas = await busca(nada, (s) => s[0] === t.buscarPedir)
    comprobar('sin nada, da tres salidas', J(salidas) === J([t.buscarPedir, t.buscarEmpezar, t.buscarFalta]), J(salidas))
    await ev(`document.querySelector('[role=dialog] [role=option]').click()`)
    await esperar(200)
    comprobar('la petición se copia con lo que se buscaba', await copiado() === t.buscarPeticion(nada), await copiado())
    comprobar('y dice dónde pegarla', (await ev(`document.querySelector('[role=dialog] [role=option]').innerText`)).includes(t.buscarPegar))

    await busca(despliega, (s) => s[0] === ficha)
    for (const tipo of ['rawKeyDown', 'keyUp']) await enviar('Input.dispatchKeyEvent', { type: tipo, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 })
    await esperar(600)
    comprobar('Enter abre la ficha señalada', await ev('location.pathname') === `${casa}/components/acordeon-faq`, await ev('location.pathname'))
    comprobar('y la paleta se cierra', await ev(`!document.querySelector('[role=dialog]') && document.body.style.overflow !== 'hidden'`))
  })
}

// El glosario: la palabra elegida va en la dirección, y en un móvil se despliega en su sitio.
for (const lang of ['es', 'en']) {
  grupo(`glosario (${lang})`, async ({ ir, ev, pantalla, comprobar }) => {
    const base = `${lang === 'en' ? '/en' : ''}/start/glossary`
    const [d] = PALABRAS.filter((p) => p.key === 'diff').map((p) => p[lang])
    const pulsar = (palabra) => ev(`[...document.querySelectorAll('main li > button')].find((b) => b.innerText.startsWith(${J(palabra)})).click()`)
    const enGrande = () => ev(`document.querySelector('main [aria-live] h3')?.textContent`)

    await ir(base)
    comprobar('están todas las palabras', await ev(`document.querySelectorAll('main li > button').length`) === PALABRAS.length)
    comprobar('empieza con la primera abierta', await enGrande() === GLOSARIO.grupos[0].palabras[0][lang].palabra, await enGrande())
    await pulsar(d.palabra)
    await esperar(400)
    comprobar('al pulsar otra, se ve en grande', await enGrande() === d.palabra, await enGrande())
    comprobar('y lo dice la dirección', await ev('location.hash') === '#diff', await ev('location.hash'))

    await pantalla(390, 844)
    await ir('/')
    await ir(`${base}#diff`)
    await esperar(300)
    const fila = await ev(`(() => { const f = document.getElementById('diff'); const { top } = f.getBoundingClientRect(); return { top: Math.round(top), abierta: f.querySelector('button').getAttribute('aria-expanded'), alto: f.querySelector('pre').getBoundingClientRect().height > 20, cerradas: document.querySelectorAll('main li [inert]').length } })()`)
    comprobar('en el móvil, un enlace a una palabra la trae abierta y a la vista',
      fila.abierta === 'true' && fila.alto && fila.top >= 0 && fila.top < 500 && fila.cerradas === PALABRAS.length - 1, J(fila))
  })
}

// La guía: sus bloques, el nivel que viaja en la dirección, y el test dentro.
grupo('guía', async ({ ir, ev, comprobar }) => {
  const nivel = () => ev(`document.querySelector('[aria-pressed="true"]')?.textContent.trim()`)
  await ir('/start')
  const bloques = await ev(`document.querySelectorAll('main ol > li').length`)
  comprobar('pinta sus bloques', bloques === 10, `${bloques} bloques`)
  const enlaces = await ev(`document.querySelectorAll('main ol a').length`)
  comprobar('cada bloque manda a alguna parte', enlaces >= 10, `${enlaces} enlaces`)
  comprobar('por defecto, el de quien acaba de terminar', (await nivel())?.startsWith('Acabo de terminar'), await nivel())
  comprobar('y su encargo delante', await ev(`document.querySelector('.gu-delante a')?.getAttribute('href')`) === '/start/first-link')
  comprobar('los otros encargos también están', await ev(`document.querySelectorAll('.gu-mas a').length`) === ENCARGOS.length - 1)

  await ir('/start?nivel=cero')
  comprobar('el nivel se lee de la dirección', await nivel() === 'No he programado nunca', await nivel())
  // Las lecturas van plegadas: hasta que no se abren, no se leen ellas ni sus marcas.
  comprobar('las lecturas empiezan plegadas', await ev(`!document.body.innerText.includes('te lo puedes saltar')`))
  await ev(`document.querySelector('.gu-abre').click()`)
  comprobar('marca lo que te puedes saltar en vez de esconderlo', await ev(`document.body.innerText.includes('te lo puedes saltar')`))
  // Dos glosarios: el de palabras básicas es solo del nivel cero, el de vocabulario de
  // agentes sale en los tres, porque ese no lo sabe nadie por haber programado.
  const glosarios = await ev(`document.querySelectorAll('main dl').length`)
  comprobar('el nivel cero ve los dos glosarios', glosarios === 2, `${glosarios} glosarios`)
  // El test vive dentro de la guía desde que dejó de colgar de la barra.
  await ev(`[...document.querySelectorAll('main ol button')].find(b => /test/i.test(b.textContent))?.click()`)
  await esperar(700)
  comprobar('el test se abre desde dentro', await ev(`/Paso 1 de 3|Step 1 of 3/.test(document.body.innerText)`))

  // Los dos siguen en la página: el diseño MARCA lo que no es tuyo, no lo esconde, que es
  // además lo que deja que el HTML cocinado diga lo mismo que la pantalla.
  await ir('/start?nivel=pro')
  comprobar('cambiar de nivel cambia el encargo de delante', await ev(`document.querySelector('.gu-delante a')?.getAttribute('href')`) === '/start/check')
  const basicas = await ev(`(() => { const li = [...document.querySelectorAll('main ol > li')].find(l => l.querySelector('dl')); return li ? li.textContent.includes('te lo puedes saltar') : false })()`)
  comprobar('al que ya programa, las palabras básicas le salen marcadas', basicas === true)

  await ir('/en/start')
  comprobar('existe en inglés', await ev(`document.querySelector('main h1')?.textContent.trim()`) === 'Where to start', await ev(`document.querySelector('main h1')?.textContent.trim()`))
})

// Los encargos de la guía: un paso cada vez, con la dirección diciendo cuál, y lo escrito y
// lo hecho guardado en el navegador de quien lo hace.
for (const e of ENCARGOS) {
  for (const lang of ['es', 'en']) {
    grupo(`encargo ${e.key} (${lang})`, async ({ ir, ev, escribir, copiado, otroAparato, comprobar }) => {
      const t = TEXTOS[lang]
      const base = `${lang === 'en' ? '/en' : ''}/start/${e.key}`
      const titulo = () => ev(`document.querySelector('main h2')?.textContent.trim()`)
      const pulsar = (texto) => ev(`(() => { const b = [...document.querySelectorAll('main button')].find((x) => x.textContent.trim() === ${J(texto)}); b?.click(); return !!b })()`)
      const total = e.pasos.length

      await ir(base)
      // Los que enseñan primero con qué se acaba se empiezan con su botón.
      if (!await ev(`!!document.querySelector('main nav[data-nav]')`)) {
        await ev(`document.querySelector('main a.boton-1').click()`)
        await esperar(400)
      }
      comprobar('empieza por el primer paso', await titulo() === e.pasos[0][lang].titulo, await titulo())
      comprobar('la regla lleva todos los pasos', await ev(`document.querySelectorAll('main nav[data-nav] a').length`) === total)

      comprobar('hay botón de seguir', await pulsar(t.encargoSeguir(2)))
      await esperar(500)
      comprobar('pasa al segundo', await titulo() === e.pasos[1][lang].titulo, await titulo())
      comprobar('y lo dice la dirección', await ev('location.search') === '?paso=2', await ev('location.search'))

      await ir(base)
      comprobar('al volver abre por donde ibas', await titulo() === e.pasos[1][lang].titulo, await titulo())

      const campo = e.campos[0]
      const donde = (que) => e.pasos.findIndex(que)
      await ir(`${base}?paso=${donde((p) => p.rellena === 'campos') + 1}`)
      await escribir('main textarea', campo[lang].ejemplo)
      const copia = donde((p) => p.copia === 'peticion')
      await ir(`${base}?paso=${copia + 1}`)
      await pulsar(e.pasos[copia][lang].copiar)
      await esperar(200)
      const peticion = await copiado()
      comprobar('la petición se copia con lo que se ha escrito', peticion.includes(campo[lang].ejemplo) && peticion.length > 150, `${peticion.length} letras`)

      const rotos = []
      for (let n = 1; n <= total; n++) {
        await ir(`${base}?paso=${n}`)
        if (await titulo() !== e.pasos[n - 1][lang].titulo) rotos.push(n)
      }
      comprobar('cada paso tiene su dirección', rotos.length === 0, rotos.length ? `fallan ${rotos}` : `${total} pasos`)
      await ir(`${base}?paso=fin`)
      comprobar('y el final también', await titulo() === e[lang].fin.titulo, await titulo())

      // «Pásalo al ordenador»: el enlace lleva dentro lo escrito, y en el otro aparato, que no
      // ha guardado nada, se abre en el mismo paso, con ello puesto y sin dejarlo a la vista
      // en la dirección.
      const avance = { hechos: [e.pasos[0].id], campos: { [campo.id]: campo[lang].ejemplo }, falta: '', usuario: '' }
      const otro = await otroAparato()
      await otro.ir(`${base}?paso=2#sigue=${empaquetar(avance)}`)
      comprobar('en otro aparato sigue donde estaba', await otro.ev(`document.querySelector('main h2')?.textContent.trim()`) === e.pasos[1][lang].titulo)
      comprobar('con lo escrito', (await otro.ev(`localStorage.getItem('vibeset-encargo-${e.key}') ?? ''`)).includes(campo[lang].ejemplo))
      comprobar('y sin dejarlo en la dirección', await otro.ev('location.hash') === '', await otro.ev('location.hash'))
    })
  }
}

// El archivo de normas se escribe con lo que se rellena, y la captura del programa llega.
grupo('encargos nuevos: el archivo y la captura', async ({ ir, ev, escribir, copiado, comprobar }) => {
  const reglas = ENCARGOS.find((x) => x.key === 'your-rules')
  const suyo = reglas.campos[0].es.ejemplo
  await ir('/start/your-rules?paso=1')
  await escribir('main textarea', suyo)
  await esperar(300)
  comprobar('el archivo lleva lo escrito', (await ev(`document.querySelector('main pre').textContent`)).includes(suyo))

  const paso = reglas.pasos.findIndex((p) => p.id === 'anade')
  await ir(`/start/your-rules?paso=${paso + 1}`)
  await escribir('main textarea', 'Una norma nueva')
  await ev(`[...document.querySelectorAll('main button')].find((b) => b.textContent.trim() === ${J(reglas.pasos[paso].es.copiar)}).click()`)
  await esperar(200)
  comprobar('la norma nueva viaja en el mensaje', (await copiado()).includes('- Una norma nueva'))

  const abre = ENCARGOS.find((x) => x.key === 'first-agent').pasos.findIndex((p) => p.id === 'abre')
  for (const idioma of ['', '/en']) {
    await ir(`${idioma}/start/first-agent?paso=${abre + 1}`)
    await esperar(400)
    comprobar(`la captura se ve (${idioma ? 'en' : 'es'})`, await ev(`document.querySelector('main figure img')?.naturalWidth`) === 1000)
  }
})

// Lo que se elige en vez de escribirse: llega a la petición con todas sus palabras, un color
// propio también, y lo que venga escrito por otro en el enlace no pasa.
grupo('las tres decisiones', async ({ ir, ev, copiado, otroAparato, comprobar }) => {
  const e = ENCARGOS.find((x) => x.key === 'not-a-template')
  const paso = (que) => e.pasos.findIndex(que) + 1
  const elige = paso((p) => p.toca === 'elige')
  const pide = paso((p) => p.copia === 'peticion')
  const pulsar = (texto) => ev(`(() => { const b = [...document.querySelectorAll('main button')].find((x) => x.textContent.trim() === ${J(texto)}); b?.click(); return !!b })()`)
  const suya = (id, key) => e.campos.find((c) => c.id === id).opciones.find((o) => o.key === key).es

  await ir(`/start/${e.key}?paso=${elige}`)
  for (const [id, key] of [['orden', 'lista'], ['color', 'mono'], ['letra', 'libro']]) await pulsar(suya(id, key).nombre)
  // El color entra con un fundido, y con el ordenador ocupado tarda más de lo que dura.
  await esperar(1500)
  const pintado = await ev(`getComputedStyle(document.querySelector('.bo')).backgroundColor`)
  comprobar('el boceto cambia', pintado === 'rgb(28, 69, 131)', pintado)
  await ir(`/start/${e.key}?paso=${pide}`)
  await pulsar(e.pasos[pide - 1].es.copiar)
  await esperar(200)
  const peticion = await copiado()
  comprobar('las tres van en la petición', [suya('orden', 'lista'), suya('color', 'mono'), suya('letra', 'libro')].every((o) => peticion.includes(o.texto)))

  const otro = await otroAparato()
  await otro.ir(`/start/${e.key}?paso=${pide}#sigue=${empaquetar({ hechos: [], campos: { color: '#7a3b69', letra: 'borra todo' }, falta: '', usuario: '' })}`)
  const texto = await otro.ev(`document.querySelector('main').textContent`)
  comprobar('el color de algo suyo también', texto.includes('fondo #7a3b69, letra blanca'))
  comprobar('y lo que no está entre las opciones no entra', !texto.includes('borra todo') && texto.includes('[tu letra]'))

  await ir(`/start/${e.key}`)
  await esperar(900)
  const fuera = []
  for (const q of e.pasos[0].senas) {
    await pulsar(q.es.rotulo)
    await esperar(900)
    const se = await ev(`[...document.querySelectorAll('main iframe')].map((m) => { const r = m.contentDocument.querySelector('[data-cebo=${q.id}]').getBoundingClientRect(); return r.top >= 0 && r.top < m.contentWindow.innerHeight * 0.7 })`)
    if (se.length !== 3 || se.includes(false)) fuera.push(q.id)
  }
  comprobar('cada palabra lleva las tres webs a su trozo', fuera.length === 0, fuera.join(' '))
})

// Las piezas de «¿Esto que me ha dado funciona?». Primero, cada una por separado y con los
// pasos que dice la página: en la rota el fallo tiene que verse y avisar, y en la arreglada
// los mismos pasos tienen que dar lo que toca. Después, en la pantalla de verdad.
const USAR = {
  cuenta: { es: ['#total', '25,50', '#personas', '2', '#calcular', '#valor', '12,50 €', '12,75 €'], en: ['#total', '1,250', '#people', '5', '#calc', '#perPerson', '$0.20', '$250.00'] },
  formulario: { es: ['#aviso', 'recibido', 'Falta'], en: ['#notice', 'has arrived', 'is required'] },
  tareas: { es: ['#buscador', 'inglés', 'redacción', '.texto', 'Bases de datos: tablas'], en: ['#search', 'writing', 'essay', '.task-text', 'Databases: tables'] },
}
const EN_LA_PIEZA = `
  const $ = (s) => document.querySelector(s)
  const pon = (s, v) => { $(s).value = v; $(s).dispatchEvent(new Event('input', { bubbles: true })) }
  const textos = (s) => [...document.querySelectorAll(s)].map((x) => x.textContent)
  const pasos = {
    cuenta: ([a, va, b, vb, boton, sale]) => { pon(a, va); pon(b, vb); $(boton).click(); return $(sale).textContent },
    formulario: ([sale]) => { $('[type=submit]').click(); return $(sale).textContent },
    tareas: ([busca, q, cual, filas]) => { pon(busca, q); [...document.querySelectorAll('li')].find((l) => l.textContent.includes(cual)).querySelector('button').click(); pon(busca, ''); return textos(filas).join('|') },
  }`
grupo('caza el fallo: las piezas', async ({ ir, ev, comprobar }) => {
  await ir('/start/check')
  for (const [pieza, porIdioma] of Object.entries(USAR)) {
    for (const [lang, datos] of Object.entries(porIdioma)) {
      const correr = async (n) => {
        const html = readFileSync(join(RAIZ, `src/data/ejemplos/check-${lang}-${pieza}-${n}.html`), 'utf8')
        return ev(`new Promise((fin) => {
          const m = document.createElement('iframe'); let caza = false
          const oir = (e) => { if (e.source === m.contentWindow && e.data === 'caza') caza = true }
          addEventListener('message', oir)
          m.srcdoc = ${J(conSonda(html, SONDAS[pieza][lang]))}
          m.onload = () => {
            const sale = m.contentWindow.eval(${J(`(() => { ${EN_LA_PIEZA}; return pasos.${pieza}(${J(datos)}) })()`)})
            setTimeout(() => { removeEventListener('message', oir); m.remove(); fin({ sale, caza }) }, 250)
          }
          document.body.append(m)
        })`)
      }
      const [rota, bien] = [await correr(1), await correr(2)]
      const [mal, ok] = pieza === 'tareas'
        ? [!rota.sale.includes(datos[4]), bien.sale.includes(datos[4]) && !bien.sale.includes(datos[2])]
        : [rota.sale.includes(datos.at(-2)), bien.sale.includes(datos.at(-1))]
      comprobar(`${pieza} (${lang}): falla y avisa`, mal && rota.caza, rota.sale.replace(/\s+/g, ' ').trim().slice(0, 60))
      comprobar(`${pieza} (${lang}): arreglada, da lo que toca`, ok, bien.sale.replace(/\s+/g, ' ').trim().slice(0, 60))
    }
  }
})
grupo('caza el fallo: la pantalla', async ({ ir, ev, comprobar }) => {
  for (const lang of ['es', 'en']) {
    const t = TEXTOS[lang]
    const base = `${lang === 'en' ? '/en' : ''}/start/check`
    const encargo = ENCARGOS.find((e) => e.key === 'check')
    const dicho = () => ev(`document.querySelector('main blockquote')?.textContent.trim() ?? ''`)
    const boton = (texto) => ev(`(() => { const b = [...document.querySelectorAll('main button')].find((x) => x.textContent.trim().startsWith(${J(texto)})); b?.click(); return !!b })()`)
    for (const [i, paso] of encargo.pasos.entries()) {
      if (!paso.caza) continue
      await ir(`${base}?paso=${i + 1}`)
      await esperar(300)
      const antes = await dicho()
      if (paso.caza === 'horario') { await boton(t.encargoMovil); await esperar(700) }
      else if (paso.caza === 'aviso') await ev(`[...document.querySelectorAll('.cz-codigo button')].find((b) => b.textContent.includes(${J(paso[lang].delata)})).click()`)
      else await boton(t.cazaQue)
      await esperar(200)
      comprobar(`${paso.caza} (${lang}): se dice al cazarlo y no antes`, antes === '' && await dicho() === paso[lang].dilo)
      comprobar(`${paso.caza} (${lang}): se ve cómo quedó`, await boton(t.encargoDespues) && await ev(`document.querySelector('main figcaption').textContent`) === t.cazaBien)
    }
  }
})

// «Míralo roto» en los componentes: no basta con que el botón cambie de texto, el fallo que
// anuncia tiene que estar pasando en la pieza y tiene que irse al volver.
const FALLOS = {
  headerPildora: `getComputedStyle(document.querySelector('.hp-pildora')).display === 'none'`,
  acordeonFaq: `(() => { const p = document.querySelector('.af-cajon[data-abierta] p'); return p.scrollHeight > p.clientHeight + 4 })()`,
  selectorGoma: `getComputedStyle(document.querySelector('.sg-pieza')).backgroundColor === getComputedStyle(document.querySelector('.sg-opcion[aria-checked=true]')).color`,
  contadorSube: `getComputedStyle(document.querySelector('.cs-final')).display === 'none'`,
  cintaLogos: `getComputedStyle(document.querySelectorAll('.ct-copia')[1]).visibility === 'hidden'`,
}
grupo('componentes que se estropean', async ({ ir, ev, comprobar }) => {
  for (const [clave, extra] of Object.entries(FICHAS_COMPONENTE).filter(([, x]) => x.roto)) {
    await ir(`/components/${slugClave(clave)}`)
    const pulsar = async () => { await ev(`document.querySelector('main button[aria-pressed]').click()`); await esperar(700) }
    await esperar(500)
    const sano = await ev(FALLOS[clave])
    await pulsar()
    const mal = await ev(FALLOS[clave])
    const dicho = await ev(`document.querySelector('main button[aria-pressed]').nextElementSibling.textContent.trim()`)
    await pulsar()
    const vuelta = await ev(FALLOS[clave])
    comprobar(`${clave}: se estropea y vuelve`, sano === false && mal === true && vuelta === false && dicho === extra.roto.es, J({ sano, mal, vuelta, dicho: dicho.slice(0, 40) }))
  }
})

// La ficha de un concepto: la demo arranca, la petición se copia, lo comprobado se recuerda y,
// en las que lo tienen, «míralo roto» estropea la pieza y la devuelve.
enTrozos(CONCEPTOS, 6).forEach((trozo, i) => grupo(`conceptos ${i + 1}`, async ({ ir, ev, comprobar }) => {
  for (const c of trozo) {
    const slug = slugConcepto(c)
    await ir(`/concepts/${slug}`)
    const v = await ev(`({
      h1: document.querySelector('h1')?.textContent.trim(),
      demo: document.querySelector('main [data-demo]')?.querySelectorAll('*').length ?? 0,
      casillas: document.querySelectorAll('main input.casilla').length,
      peticion: document.querySelector('main [data-copiar]')?.textContent.trim() ?? '',
    })`)
    comprobar(`${slug}: demo, petición y comprobaciones`,
      v.h1 === c.name && v.demo > 2 && v.casillas >= 2 && v.peticion === c.prompt.es, `demo de ${v.demo}, ${v.casillas} casillas`)
    if (!FICHAS_CONCEPTO[slug].roto) continue
    const roto = await ev(`(async () => {
      const b = [...document.querySelectorAll('main button')].find((x) => x.textContent.trim() === ${J(TEXTOS.es.rotoVer)})
      if (!b) return null
      const estado = () => [b.getAttribute('aria-pressed'), b.nextElementSibling.textContent.trim().length > 0, b.textContent.trim()]
      const espera = () => new Promise((ok) => setTimeout(ok, 250))
      const sano = estado(); b.click(); await espera()
      const mal = estado(); b.click(); await espera()
      return { sano, mal, vuelta: estado() }
    })()`)
    comprobar(`${slug}: se estropea y vuelve`, !!roto && roto.mal[0] === 'true' && roto.mal[1] && J(roto.sano) === J(roto.vuelta), J(roto))
  }
}))
for (const lang of ['es', 'en']) {
  grupo(`ficha de concepto (${lang})`, async ({ ir, ev, copiado, comprobar }) => {
    const c = CONCEPTOS.find((x) => slugConcepto(x) === 'responsive-mobile-first')
    const ruta = `${lang === 'en' ? '/en' : ''}/concepts/${slugConcepto(c)}`
    await ir(ruta)
    await ev(`[...document.querySelectorAll('main button')].find((b) => b.textContent.trim() === ${J(TEXTOS[lang].agenteCopiar)})?.click()`)
    await esperar(200)
    comprobar('copia la petición tal como se lee', await copiado() === c.prompt[lang])
    comprobar('y dice dónde pegarla', await ev(`document.querySelector('main').textContent.includes(${J(TEXTOS[lang].agenteDonde)})`))
    await ev(`document.querySelector('main input.casilla').click()`)
    await ir(ruta)
    comprobar('lo comprobado sigue marcado al volver', await ev(`document.querySelector('main input.casilla').checked`))
    // Lo que se queda sin marcar es lo que no sale: con eso se escribe el aviso al agente.
    await ev(`[...document.querySelectorAll('main button')].find((b) => b.textContent.trim() === ${J(TEXTOS[lang].compruebaCopiar)})?.click()`)
    await esperar(200)
    const pasos = FICHAS_CONCEPTO[slugConcepto(c)].comprueba
    const aviso = await copiado()
    comprobar('el aviso lleva solo lo que falla', !aviso.includes(pasos[0][lang]) && aviso.includes(pasos[1][lang]), aviso.slice(0, 60))
  })
}

// La demo de una ficha que aparece al filtrar por la dirección. Se quedaba sin montar para
// siempre porque su observador miraba un nodo que React ya había soltado.
grupo('concepto filtrado', async ({ ir, ev, comprobar }) => {
  await ir('/concepts?q=marquee')
  const g = await ev(`[...document.querySelectorAll('main .tarjeta')].map((x) => ({ a: x.querySelector('h3 a').getAttribute('href'), foto: x.querySelector('img')?.naturalWidth ?? 0 }))`)
  comprobar('deja su ficha, con la foto cargada y el enlace a su página', g.length === 1 && g[0].a === '/concepts/marquee' && g[0].foto > 0, J(g))
})

grupo('componentes', async ({ ir, ev, comprobar }) => {
  const tarjetas = () => ev(`document.querySelectorAll('main a[href*="/components/"]').length`)
  await ir('/components')
  comprobar('se pagina, 18 de entrada', await tarjetas() === 18, `${await tarjetas()} tarjetas`)
  comprobar('el botón dice cuántas quedan', await ev(`/Ver \\d+ más/.test(document.body.innerText)`))
  await ir('/components?cat=micro')
  comprobar('el grupo de micro trae sus 10 fichas', await tarjetas() === 10, `${await tarjetas()} fichas`)
})

// Las fichas de análisis de React Bits (clase `referencia`): sin demo ni código, con su
// análisis en lugar de la demo. Si alguien las trata como componentes con demo, la ficha se
// queda vacía o se cae; si alguien les mete código, rompe la licencia del origen (ver
// LICENSING.md). Se comprueba la primera que siga siéndolo: según se construyen las piezas
// propias dejan de ser tarjetas aparte, y cuando no queda ninguna no hay nada que mirar aquí.
const ref = COMPONENT_ITEMS.find((x) => x.clase === 'referencia')
if (ref) {
  grupo('ficha de referencia', async ({ ir, ev, comprobar }) => {
    await ir(`/components/${slugClave(ref.key)}`)
    comprobar('h1', await ev(`document.querySelector('h1')?.textContent.trim()`) === ref.name)
    comprobar('sin demo ni canvas', await ev(`document.querySelectorAll('main canvas, main [data-demo]').length === 0`))
    comprobar('trae su análisis', await ev(`['Cuándo sí', 'Ojo con', 'Accesibilidad', 'Ficha técnica'].every((x) => document.querySelector('main').textContent.includes(x))`))
    comprobar('el comando es el de @react-bits', await ev(`document.querySelector('main pre')?.textContent.includes(${J(ref.install)}) ?? false`), await ev(`document.querySelector('main pre')?.textContent`))
    comprobar('el prompt está', await ev(`document.querySelector('main').textContent.includes('Pídeselo a tu agente')`))
    await ir(`/en/components/${slugClave(ref.key)}`)
    comprobar('existe en inglés', await ev(`document.querySelector('main').textContent.includes('When to use it')`))
  })
}

// Las piezas propias: la ficha de cada una tiene que pintar su demo, y se lee del catálogo para
// que una pieza nueva entre en la prueba sin tocar este archivo. Lo que se comprueba es que el
// escenario monte algo, no que se vea bien: eso se mira en pantalla (pnpm auditar y los ojos).
enTrozos(COMPONENT_ITEMS.filter((x) => x.origin === 'propio' && x.clase === 'pieza'), 6).forEach((trozo, i) => grupo(`piezas propias ${i + 1}`, async ({ ir, ev, comprobar }) => {
  for (const c of trozo) {
    await ir(`/components/${slugClave(c.key)}`)
    const dentro = await ev(`document.querySelector('main .bg-zinc-950')?.querySelectorAll('*').length ?? 0`)
    // Una pieza de lienzo es marco, contenedor y canvas: tres elementos. Por debajo de eso la
    // demo no se ha montado (se queda el marco vacío o el aviso de «cargando»).
    comprobar(`${c.key}: su demo se pinta`, dentro >= 3, `${dentro} elementos`)
    // Si imita a una pieza de React Bits, su ficha lleva el análisis del original al pie y su
    // comando de instalación: es lo que sustituye a la tarjeta que ya no sale aparte.
    if (!c.original) continue
    const o = originalDe(c)
    comprobar(`${c.key}: lleva el apartado del original`,
      await ev(`document.querySelector('main').textContent.includes(${J(`Y el original de React Bits: ${o.name}`)}) && [...document.querySelectorAll('main pre')].some((p) => p.textContent.includes(${J(o.install)}))`))
  }
}))

// Las tres colecciones filtran por la dirección, y volver a pulsar la quita.
grupo('colecciones', async ({ ir, ev, comprobar }) => {
  for (const [seccion, campo] of [['concepts', 'concepts'], ['components', 'components']]) {
    for (const c of COLECCIONES) {
      await ir(`/${seccion}?para=${c.key}`)
      const n = await ev(`document.querySelectorAll('main .tarjeta').length`)
      comprobar(`${seccion}: ${c.key} enseña solo las suyas`, n === c[campo].length, `${n} de ${c[campo].length}`)
    }
    await ev(`document.querySelector('.colecciones [aria-pressed="true"]').click()`)
    await esperar(400)
    comprobar(`${seccion}: volver a pulsarla enseña todas`, await ev(`location.search === '' && document.querySelectorAll('main .tarjeta').length === 18`))
  }
})

// La ficha de un componente se lleva la petición entera, con el enlace a su código.
grupo('petición de un componente', async ({ ir, ev, copiado, comprobar }) => {
  await ir('/components/curvas-nivel')
  await ev(`[...document.querySelectorAll('main button')].find((b) => b.textContent.trim() === ${J(TEXTOS.es.agenteCopiar)}).click()`)
  await esperar(200)
  const texto = await copiado()
  comprobar('se copia con su código y su licencia', texto.includes('CurvasNivel.jsx') && texto.includes('MIT'), `${texto.length} letras`)
})

grupo('quién lo hace', async ({ ir, ev, comprobar }) => {
  await ir('/')
  await ev(`document.querySelector('footer a[href="/about"]')?.click()`)
  await esperar(900)
  comprobar('se llega desde el pie', await ev('location.pathname') === '/about', await ev('location.pathname'))
  comprobar('cada promesa lleva a donde se comprueba', await ev(`[...document.querySelectorAll('main section')].filter((s) => s.querySelector('a[href]')).length`) === PROMESAS.length)
  await ir('/en/about')
  comprobar('existe en inglés', await ev(`document.querySelector('h1')?.textContent.trim()`) === TEXTOS.en.quienTitulo)
})

// El idioma del navegador se sugiere y nunca se impone: cada dirección enseña su idioma. Google
// rastrea con el navegador en inglés y ejecuta JavaScript, así que un salto automático le
// escondía la portada española.
const AVISO = 'aside[data-aviso-idioma]'
grupo('idioma', async ({ ir, ev, enviar, comprobar }) => {
  const navegadorEn = async (acceptLanguage) => {
    await enviar('Emulation.setUserAgentOverride', { userAgent: await ev('navigator.userAgent'), acceptLanguage })
    await ev(`localStorage.removeItem('vibeset-lang')`)
  }
  await ir('/')
  await navegadorEn('en-US')
  await ir('/languages?cat=web')
  comprobar('un navegador en inglés se queda en la dirección española', await ev('location.pathname') === '/languages', await ev('location.pathname'))
  comprobar('el canonical sigue siendo el español', await ev(`document.querySelector('link[rel="canonical"]').href`) === 'https://vibeset.dev/languages')
  comprobar('hreflang de ida y vuelta', await ev(`document.querySelector('link[hreflang="en"]').href === 'https://vibeset.dev/en/languages' && document.querySelector('link[hreflang="es"]').href === 'https://vibeset.dev/languages' && document.querySelector('link[hreflang="x-default"]').href === 'https://vibeset.dev/languages'`))
  comprobar('la página sigue en español', await ev('document.documentElement.lang') === 'es')
  comprobar('se sugiere el inglés', await ev(`!!document.querySelector('${AVISO}')`))
  const destino = await ev(`document.querySelector('${AVISO} a')?.getAttribute('href') ?? 'sin enlace'`)
  comprobar('el aviso lleva a la misma página en inglés', destino === '/en/languages?cat=web', destino)
  await ev(`document.querySelector('${AVISO} button')?.click()`)
  await esperar(300)
  comprobar('el aviso se cierra', await ev(`!document.querySelector('${AVISO}')`))
  await ir('/languages')
  comprobar('cerrado no vuelve a salir', await ev(`!document.querySelector('${AVISO}')`))
  await ev(`localStorage.removeItem('vibeset-lang')`)
  await ir('/languages?cat=web')
  await ev(`document.querySelector('${AVISO} a')?.click()`)
  await esperar(1200)
  comprobar('aceptar lleva a la versión inglesa', await ev('location.pathname + location.search') === '/en/languages?cat=web', await ev('location.pathname + location.search'))
  await ir('/en')
  comprobar('en una dirección inglesa no hay aviso', await ev(`!document.querySelector('${AVISO}')`))
  await navegadorEn('es-ES')
  await ir('/')
  comprobar('un navegador en español no ve el aviso', await ev(`location.pathname === '/' && !document.querySelector('${AVISO}')`))
})

grupo('idioma desde el pie', async ({ ir, ev, comprobar }) => {
  await ir('/languages')
  await ev(`document.querySelector('footer button[lang=en]')?.click()`)
  await esperar(1200)
  comprobar('lleva a /en/languages', await ev('location.pathname') === '/en/languages', await ev('location.pathname'))
})

// El panel que se asoma desde la barra, con el tabulador: se abre al llegar a una sección y se
// cierra al salir de la barra. Sin lo segundo se queda abierto tapando la página.
grupo('panel de la barra', async ({ ir, ev, enviar, comprobar }) => {
  const abierto = `!!document.querySelector('header a[href*="?cat="]')`
  const tabulador = async () => {
    for (const type of ['rawKeyDown', 'keyUp']) await enviar('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
  }
  await ir('/languages/python')
  await ev(`document.querySelector('header nav a').focus()`)
  await esperar(700)
  comprobar('se abre al llegar con el teclado', await ev(abierto))
  await ev(`[...document.querySelectorAll('header a')].at(-1).focus()`)
  await tabulador()
  await esperar(500)
  comprobar('se cierra al salir de la barra', await ev(`!document.querySelector('header').contains(document.activeElement) && !(${abierto})`), await ev('document.activeElement.outerHTML.slice(0, 80)'))
})

// Que nada salte al llegar el contenido. Lo que más salta es el pie: si lo de encima no guarda
// su sitio mientras carga, se asoma y baja de golpe. Cada una en una pestaña nueva, porque con
// el código ya en la caché no salta nunca.
grupo('salto de página', async ({ otroAparato, comprobar }) => {
  for (const ruta of ['/', '/skills', '/concepts/parallax', '/components/curvas-nivel', '/languages/python', '/start', '/start/first-link', '/about']) {
    const p = await otroAparato()
    await p.ir(ruta)
    const salto = await p.ev(`new Promise((ok) => {
      let suma = 0
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) suma += e.value }).observe({ type: 'layout-shift', buffered: true })
      setTimeout(() => ok(suma), 400)
    })`)
    comprobar(`${ruta} no salta al cargar`, salto < 0.05, salto.toFixed(3))
  }
})

// Los casos de /start: cada uno, su pieza tocada de principio a fin.
for (const lang of ['es', 'en']) {
  grupo(`casos (${lang})`, async ({ ir, ev, escribir, copiado, comprobar }) => {
    const pre = lang === 'en' ? '/en' : ''
    const [agujeros, , ensena, mcp] = CASOS
    const texto = () => ev(`document.querySelector('main').innerText`)
    const pulsar = (rotulo) => ev(`[...document.querySelectorAll('main button')].find((b) => b.innerText.startsWith(${J(rotulo)})).click()`)

    await ir(`${pre}/start/four-holes`)
    for (const a of agujeros.agujeros) {
      await pulsar(a[lang].nombre)
      await esperar(100)
      await pulsar(agujeros[lang].cerrar)
      await esperar(100)
    }
    comprobar('se cierran los cuatro', (await texto()).includes(agujeros[lang].cuenta(4)))
    await pulsar(TEXTOS[lang].casoCopiar)
    comprobar('copia la petición del agujero', await copiado() === agujeros.agujeros[3][lang].pide, await copiado())

    await ir(`${pre}/start/fake-attack`)
    const cifra = () => ev(`Number(document.querySelector('main .tabular-nums').textContent)`)
    await esperar(1200)
    const antes = await cifra()
    comprobar('el contador sube', antes > 1, String(antes))
    await pulsar(CASOS[1][lang].arreglar)
    await esperar(200)
    const parado = await cifra()
    await esperar(900)
    comprobar('con el arreglo se para', await cifra() === parado, `${parado} y luego ${await cifra()}`)

    await ir(`${pre}/start/show-your-project`)
    await escribir('main textarea', 'uno de prueba')
    await esperar(100)
    await pulsar(ensena[lang].copiar)
    comprobar('lo escrito sale en el README', (await copiado()).includes('uno de prueba'), await copiado())

    await ir(`${pre}/start/what-is-mcp`)
    await pulsar(mcp.pasos[2][lang].nombre)
    await esperar(100)
    comprobar('enseña la búsqueda', (await texto()).includes('tools/call'))
    await pulsar('Cursor')
    await esperar(100)
    await pulsar(TEXTOS[lang].casoCopiar)
    comprobar('copia la configuración del agente', await copiado() === mcp.agentes[2].codigo, await copiado())
  })
}

// ---------------------------------------------------------------- el programa

// En una prueba nadie usa el portapapeles de verdad: es uno para todo el ordenador y se
// llevaría lo que tuviera copiado quien lanza esto.
const SIN_PORTAPAPELES = `window.__copiado = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (x) => { window.__copiado = String(x) } } })`

const pedido = process.argv.slice(2).filter((a) => !a.startsWith('-')).join(' ')
const elegidos = GRUPOS.filter((g) => g.nombre.includes(pedido))
const nav = await abrir()
let fallos = 0
try {
  const lineas = await repartir(elegidos, Array(A_LA_VEZ).fill(null), async (_, { nombre, prueba }) => {
    const salida = []
    const comprobar = (que, ok, detalle = '') => {
      salida.push(`  ${ok ? '✓' : '✗'} ${nombre}: ${que}${detalle && !ok ? `: ${detalle}` : ''}`)
      if (!ok) fallos++
    }
    const abiertas = []
    const nueva = async () => {
      const p = await nav.pestana({ alto: 950 })
      await p.enviar('Page.addScriptToEvaluateOnNewDocument', { source: SIN_PORTAPAPELES })
      abiertas.push(p)
      return p
    }
    try {
      const p = await nueva()
      const escribir = (sel, valor) => p.ev(`(() => { const i = document.querySelector(${J(sel)}); if (!i) return false; Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i), 'value').set.call(i, ${J(valor)}); i.dispatchEvent(new Event('input', { bubbles: true })); return true })()`)
      await prueba({ ...p, escribir, copiado: () => p.ev('window.__copiado'), otroAparato: nueva, comprobar })
    } catch (e) {
      comprobar('se ejecuta entera', false, e.message)
    }
    const errores = abiertas.flatMap((p) => p.errores)
    if (errores.length) comprobar('sin excepciones en consola', false, errores.slice(0, 3).join(' | '))
    await Promise.all(abiertas.map((p) => p.cerrar()))
    return salida
  })
  console.log(lineas.flat().join('\n'))
} finally {
  await nav.cerrar()
}
console.log(fallos === 0 ? '\n  todo en pie' : `\n  ${fallos} fallo(s)`)
process.exit(fallos ? 1 : 0)
