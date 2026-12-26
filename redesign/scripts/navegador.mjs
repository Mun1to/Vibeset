// El navegador de las comprobaciones: sirve el `dist` con las reglas de Cloudflare Pages,
// abre el Chromium que haya en el equipo y da pestañas independientes, para que lo que no
// depende entre sí se mire a la vez.
//
// Lo usan `auditar.mjs`, que mira si la web se VE bien, y `humo.mjs`, que mira si FUNCIONA.
//
// **No hay ninguna dependencia nueva y es a propósito.** Puppeteer o Playwright harían esto
// en veinte líneas, pero se traen un navegador de varios cientos de megas a un repositorio
// cuyo build corre en Cloudflare, donde no hace falta para nada. Node 22 en adelante trae
// `WebSocket` de serie, y el protocolo de Chrome se habla con unos pocos mensajes.
//
// Los puertos los elige el sistema: dos copias del repositorio se pueden comprobar a la vez.
import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import { readFile, stat, mkdtemp, rm } from 'node:fs/promises'
import { createReadStream, existsSync } from 'node:fs'
import { join, extname, dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { availableParallelism, tmpdir } from 'node:os'

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const DIST = join(RAIZ, 'dist')

// La mitad de los núcleos, y nunca más de seis pestañas: el ordenador es de quien lanza
// esto y sigue trabajando mientras corre.
export const A_LA_VEZ = Math.min(6, Math.max(2, Math.floor(availableParallelism() / 2)))

export const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms))

// ---------------------------------------------------------------- el servidor
//
// `/languages` se resuelve a `languages.html`, porque el build escribe un archivo plano por
// ruta y no una carpeta con índice, y lo que no existe es un 404 con la página de 404.
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
}
const existe = async (p) => { try { return (await stat(p)).isFile() } catch { return false } }

async function servir() {
  const server = createServer(async (req, res) => {
    const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    for (const c of [join(DIST, ruta), join(DIST, `${ruta}.html`), join(DIST, ruta, 'index.html')]) {
      if (!c.startsWith(DIST + sep)) continue // nada de subir por encima del dist
      if (!(await existe(c))) continue
      res.writeHead(200, { 'content-type': TIPOS[extname(c)] ?? 'application/octet-stream' })
      createReadStream(c).pipe(res)
      return
    }
    res.writeHead(404, { 'content-type': TIPOS['.html'] })
    createReadStream(join(DIST, '404.html')).pipe(res)
  })
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
  return server
}

// ---------------------------------------------------------------- el navegador
const CANDIDATOS = [
  process.env.NAVEGADOR,
  'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean)

async function lanzar(perfil) {
  const exe = CANDIDATOS.find((p) => existsSync(p))
  if (!exe) {
    console.error('  No encuentro Chrome, Brave ni Edge. Pon la ruta en la variable NAVEGADOR.')
    process.exit(2)
  }
  // Perfil de usar y tirar, nunca el de la persona que lanza esto: así no hay sesiones
  // abiertas ni extensiones que cambien lo que se mide.
  const proc = spawn(exe, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--force-device-scale-factor=1', // el escalado de Windows falsearía los tamaños
    // Una pestaña que el navegador da por tapada deja de pintar, y con ella se paran los
    // observadores y las animaciones: con varias a la vez, todas tienen que contar como vistas.
    '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding',
    'about:blank',
  ], { stdio: 'ignore' })

  // Con el puerto a cero, el navegador deja escrito en su perfil cuál ha cogido.
  for (let i = 0; i < 80; i++) {
    const [puerto, camino] = (await readFile(join(perfil, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n')
    if (camino) return { proc, ws: `ws://127.0.0.1:${puerto}${camino.trim()}` }
    await esperar(250)
  }
  proc.kill()
  throw new Error('el navegador no abrió su puerto de depuración en 20 s')
}

// Un cliente del protocolo de Chrome. Cada mensaje lleva su número y se resuelve cuando
// vuelve con ese mismo número; los que llegan sin él son avisos, y cada uno dice de qué
// pestaña es.
//
// Se insiste al abrir porque el navegador deja escrito su puerto un instante antes de
// atenderlo: con el ordenador cargado, la primera llamada a veces no la coge nadie.
async function conectar(url) {
  let ws
  for (let i = 0; ; i++) {
    ws = new WebSocket(url)
    if (await new Promise((ok) => { ws.onopen = () => ok(true); ws.onerror = () => ok(false) })) break
    if (i === 40) throw new Error('el navegador no atiende la conexión')
    await esperar(250)
  }
  const pendientes = new Map()
  const oyentes = new Set()
  let n = 0
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data)
    if (m.id && pendientes.has(m.id)) {
      const { ok, mal } = pendientes.get(m.id)
      pendientes.delete(m.id)
      if (m.error) mal(new Error(m.error.message))
      else ok(m.result)
    } else if (m.method) {
      for (const f of oyentes) f(m)
    }
  }
  const enviar = (method, params = {}, sessionId) => new Promise((ok, mal) => {
    const id = ++n
    pendientes.set(id, { ok, mal })
    ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }))
  })
  return { enviar, oyentes, cerrar: () => ws.close() }
}

// Con `web: false` solo se abre el navegador: es para mirar páginas de fuera.
export async function abrir({ web = true } = {}) {
  if (web && !existsSync(join(DIST, 'index.html'))) {
    console.error('  No hay dist. Lanza `pnpm build` antes.')
    process.exit(2)
  }
  const perfil = await mkdtemp(join(tmpdir(), 'vibeset-prueba-'))
  const server = web ? await servir() : null
  const { proc, ws } = await lanzar(perfil)
  const cdp = await conectar(ws)
  const base = server ? `http://127.0.0.1:${server.address().port}` : ''

  // Cada pestaña es un visitante distinto: su propia ventana y su propio almacenamiento,
  // para que lo que marca una prueba no lo encuentre la de al lado.
  async function pestana({ ancho = 1440, alto = 900 } = {}) {
    const { browserContextId } = await cdp.enviar('Target.createBrowserContext')
    const { targetId } = await cdp.enviar('Target.createTarget', { url: 'about:blank', browserContextId, newWindow: true })
    const { sessionId } = await cdp.enviar('Target.attachToTarget', { targetId, flatten: true })
    const enviar = (metodo, params) => cdp.enviar(metodo, params, sessionId)

    const errores = []
    cdp.oyentes.add((m) => {
      if (m.sessionId !== sessionId || m.method !== 'Runtime.exceptionThrown') return
      const d = m.params.exceptionDetails
      errores.push(`${d?.text ?? ''} ${d?.exception?.description ?? ''}`.trim())
    })
    const evento = (nombre, ms = 25_000) => new Promise((ok, mal) => {
      const fin = (f) => { clearTimeout(reloj); cdp.oyentes.delete(oye); f() }
      const oye = (m) => { if (m.sessionId === sessionId && m.method === nombre) fin(() => ok(m.params)) }
      const reloj = setTimeout(() => fin(() => mal(new Error(`no llegó ${nombre}`))), ms)
      cdp.oyentes.add(oye)
    })

    const ev = async (expresion) => {
      const { result, exceptionDetails: e } = await enviar('Runtime.evaluate', {
        expression: expresion, returnByValue: true, awaitPromise: true,
      })
      if (e) throw new Error(`${e.text} ${e.exception?.description ?? ''}`)
      return result.value
    }

    // El HTML llega con el contenido escrito dentro y React lo sustituye al montar: mirar
    // antes sería medir algo que nadie ve más de un instante. Después se espera a que la
    // página se quede quieta, porque un control a medio aparecer no mide lo que mide luego.
    const ir = async (ruta) => {
      const cargada = evento('Page.loadEventFired')
      cargada.catch(() => {})
      const { errorText } = await enviar('Page.navigate', { url: base + ruta })
      if (errorText) throw new Error(`${ruta}: ${errorText}`)
      await cargada
      for (let i = 0; i < 80; i++) {
        if (await ev(`(document.querySelector('#principal')?.childElementCount ?? 0) > 0 && !document.querySelector('#pre')`)) break
        await esperar(100)
      }
      await quieta()
    }

    // Quieta es que no entren elementos ni cambie el alto durante medio segundo. Con un tope,
    // porque hay demos que no paran nunca.
    const quieta = async () => {
      let antes = ''
      let iguales = 0
      for (let i = 0; i < 16 && iguales < 3; i++) {
        await esperar(170)
        const ahora = await ev(`document.querySelectorAll('#root *').length + ' ' + document.documentElement.scrollHeight`)
        iguales = ahora === antes ? iguales + 1 : 0
        antes = ahora
      }
    }

    const pantalla = (w, h) => enviar('Emulation.setDeviceMetricsOverride', {
      width: w, height: h, deviceScaleFactor: 1, mobile: w < 768,
    })
    // El tema se emula en el navegador y ANTES de cargar la página: forzarlo desde dentro
    // da cientos de fallos inventados.
    const tema = (valor) => enviar('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-color-scheme', value: valor }],
    })

    await Promise.all([enviar('Page.enable'), enviar('Runtime.enable'), pantalla(ancho, alto)])
    return {
      enviar, ev, ir, pantalla, tema, errores,
      cerrar: () => cdp.enviar('Target.disposeBrowserContext', { browserContextId }).catch(() => {}),
    }
  }

  async function cerrar() {
    cdp.cerrar()
    proc.kill()
    server?.close()
    server?.closeAllConnections()
    // En Windows el navegador sigue con sus archivos abiertos un momento después de morir:
    // sin esperar y reintentar, el borrado falla en silencio y cada ejecución deja su perfil
    // (unos 47 MB) en Temp. Se llegaron a juntar 173, unos 8 GB.
    await new Promise((ok) => { if (proc.exitCode !== null) return ok(); proc.once('exit', ok); setTimeout(ok, 3000) })
    await rm(perfil, { recursive: true, force: true, maxRetries: 15, retryDelay: 300 }).catch(() => {})
  }

  return { base, pestana, cerrar }
}

// Reparte las tareas entre los trabajadores que haya: cada uno coge la siguiente en cuanto
// acaba la suya. Lo que devuelve cada una sale en el orden de la lista, no en el que acabaron.
export async function repartir(tareas, trabajadores, hacer) {
  const resultados = new Array(tareas.length)
  let siguiente = 0
  await Promise.all(trabajadores.map(async (trabajador) => {
    while (siguiente < tareas.length) {
      const i = siguiente++
      resultados[i] = await hacer(trabajador, tareas[i])
    }
  }))
  return resultados
}
