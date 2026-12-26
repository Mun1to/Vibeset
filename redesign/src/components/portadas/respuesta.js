// La respuesta del agente por dentro: a qué ancho se pinta, dónde cae cada cosa de la que se
// habla y por dónde se puede cortar.

// El ancho de un móvil de los de ahora, en píxeles de CSS. La respuesta del agente se
// pinta a ese ancho de verdad y luego se escala, para que falle igual que en la mano.
export const ANCHO = 390

const caja = (r) => ({ x: r.left, y: r.top, w: r.width, h: r.height, der: r.right, aba: r.bottom })

// Dónde está cada cosa de la que se habla, en píxeles de la página del agente.
export function medir(doc) {
  const estilo = (e) => doc.defaultView.getComputedStyle(e)
  const tabla = doc.querySelector('table')
  const filas = [...tabla.querySelectorAll('tr')]
  const columnas = [...filas[0].children].map((c) => caja(c.getBoundingClientRect()))
  let marco = tabla.parentElement
  const recorta = (e) => /auto|scroll|hidden/.test(estilo(e).overflowX)
  while (marco !== doc.body && !recorta(marco)) marco = marco.parentElement
  const corte = marco === doc.body ? ANCHO : marco.getBoundingClientRect().right
  const letra = doc.createRange()
  letra.selectNodeContents(doc.body)
  return {
    alto: Math.ceil(doc.body.getBoundingClientRect().bottom),
    fondo: estilo(doc.body).backgroundColor,
    tabla: caja(tabla.getBoundingClientRect()),
    precio: caja(filas[1].getBoundingClientRect()),
    // Los renglones que van encima de la tabla, y dónde se puede cortar por abajo sin partir
    // nada: al final de cada fila o al final de todo.
    encima: [...doc.querySelectorAll('h1, h1 + p')].map((e) => caja(e.getBoundingClientRect())),
    cortes: [...filas.map((f) => f.getBoundingClientRect().bottom), Math.ceil(letra.getBoundingClientRect().bottom) + 14],
    columnas,
    corte,
    // De la tercera columna, lo que asoma: es la que decide si caben los tres planes.
    fuera: Math.max(0, Math.round(columnas[3].der - corte)),
  }
}

// Hasta dónde se enseña una respuesta que no cabe entera: el último corte bueno antes de
// `limite`, para que ningún renglón quede partido por la mitad.
export const hastaDonde = (geo, limite) => geo.cortes.filter((c, i) => i === 0 || c <= limite).at(-1)
