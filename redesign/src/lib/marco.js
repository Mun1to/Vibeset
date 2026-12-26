// Medir por dentro un marco (`iframe`) recién cargado.
//
// Safari avisa de que la página ha cargado antes de darle su ancho al marco, y medida en ese
// momento todo cae donde no es: las marcas de la portada señalaban otra casilla de la tabla.
// Se espera a que lo tenga, que es cosa de un fotograma, y entonces se llama a `hacer(doc)`.
export function conAncho(marco, ancho, hacer, quedan = 60) {
  const doc = marco?.contentDocument
  if (!doc) return
  if (doc.documentElement.clientWidth === ancho || !quedan) hacer(doc)
  else requestAnimationFrame(() => conAncho(marco, ancho, hacer, quedan - 1))
}
