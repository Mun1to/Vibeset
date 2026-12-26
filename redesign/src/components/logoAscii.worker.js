import { createAsciiObject } from './canvasui/AsciiObject'
import { LOGO_TRAZO } from './logoTrazo'

// El logo de la portada se dibuja en este hilo aparte. Arrancarlo cuesta segundos en un
// móvil (WebGL, el atlas de letras y la geometría del logo) y en el hilo principal esos
// segundos dejaban la página sin responder.
//
// `createAsciiObject` es la pieza de canvasui tal cual: lo que no existe en un worker se
// le da aquí con lo mínimo, y lo que pasa en la página llega por mensajes desde `LogoAscii`.
let alCambiarTamano = null
let alCambiarVisibilidad = null

self.window = self
self.document = { createElement: () => new OffscreenCanvas(1, 1) }
// La pieza pregunta si hay que moverse menos; aquí eso ya lo decide `LogoAscii`, que es
// quien sabe si el logo está parado.
self.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
self.ResizeObserver = class {
  constructor(aviso) { alCambiarTamano = aviso }
  observe() {}
  disconnect() {}
}
self.IntersectionObserver = class {
  constructor(aviso) { alCambiarVisibilidad = aviso }
  observe() {}
  disconnect() {}
}

// El SVG del logo no se puede decodificar en un worker, así que se rasteriza su trazo al
// mismo tamaño al que lo hace la pieza con un SVG (2048 de lado) y se le entrega en PNG.
const LADO_SVG = 512
const LADO_RASTER = 2048

async function logoEnPng() {
  const lienzo = new OffscreenCanvas(LADO_RASTER, LADO_RASTER)
  const ctx = lienzo.getContext('2d')
  ctx.scale(LADO_RASTER / LADO_SVG, LADO_RASTER / LADO_SVG)
  ctx.fillStyle = '#ffffff'
  ctx.fill(new Path2D(LOGO_TRAZO), 'evenodd')
  return URL.createObjectURL(await lienzo.convertToBlob({ type: 'image/png' }))
}

// OrbitControls espera un elemento del DOM: se le da lo que lee de él.
function comoElemento(lienzo, documento) {
  lienzo.style = {
    set cursor(valor) { self.postMessage({ tipo: 'cursor', valor }) },
    touchAction: 'none',
  }
  lienzo.ownerDocument = documento
  lienzo.getRootNode = () => documento
  lienzo.setPointerCapture = () => {}
  lienzo.releasePointerCapture = () => {}
  lienzo.getBoundingClientRect = () => ({
    left: 0, top: 0, width: lienzo.clientWidth, height: lienzo.clientHeight,
  })
}

function medir(lienzo, { ancho, alto, dpr }) {
  lienzo.clientWidth = ancho
  lienzo.clientHeight = alto
  self.devicePixelRatio = dpr
}

let lienzo = null
let documento = null
let pieza = null

// Parado, el logo no se dibuja: se queda el último fotograma y no gasta. Solo vuelve a
// pintar mientras alguien lo gira con la mano y un momento cuando cambia algo que obliga
// (ha cargado, el tamaño, el color del tema).
const UN_MOMENTO = 400
let visible = true
let parado = false
let girando = false
let pintarHasta = 0
let aviso = 0

function revisar() {
  const pinta = visible && (!parado || girando || performance.now() < pintarHasta)
  alCambiarVisibilidad?.([{ isIntersecting: pinta }])
}

function pintarUnMomento() {
  pintarHasta = performance.now() + UN_MOMENTO
  clearTimeout(aviso)
  aviso = setTimeout(revisar, UN_MOMENTO + 20)
  revisar()
}

async function iniciar({ lienzo: recibido, opciones, ...medida }) {
  lienzo = recibido
  documento = new EventTarget()
  medir(lienzo, medida)
  comoElemento(lienzo, documento)

  pieza = createAsciiObject({ canvas: lienzo }, {
    ...opciones,
    src: await logoEnPng(),
    onLoad: () => {
      pintarUnMomento()
      self.postMessage({ tipo: 'listo' })
    },
    onError: () => self.postMessage({ tipo: 'fallo' }),
  })
  if (!pieza) self.postMessage({ tipo: 'fallo' })
}

function puntero({ evento, datos }) {
  if (evento === 'pointerdown') girando = true
  else if (evento !== 'pointermove') girando = false
  const suceso = Object.assign(new Event(evento), datos)
  // Mientras se arrastra, OrbitControls escucha el movimiento y el final en el documento.
  const destino = evento === 'pointermove' || evento === 'pointerup' ? documento : lienzo
  destino?.dispatchEvent(suceso)
  if (parado) pintarUnMomento()
}

self.onmessage = ({ data }) => {
  if (data.tipo === 'iniciar') {
    iniciar(data).catch(() => self.postMessage({ tipo: 'fallo' }))
  } else if (data.tipo === 'tamano' && lienzo) {
    medir(lienzo, data)
    alCambiarTamano?.()
    pintarUnMomento()
  } else if (data.tipo === 'visible') {
    visible = data.visible
    revisar()
  } else if (data.tipo === 'pausa') {
    parado = data.parado
    revisar()
  } else if (data.tipo === 'opciones') {
    pieza?.setOptions(data.opciones)
    pintarUnMomento()
  } else if (data.tipo === 'puntero') {
    puntero(data)
  }
}
