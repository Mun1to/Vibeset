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

// Hasta dónde se enseña una página que no cabe entera: el último sitio por debajo de `tope`
// donde no se parte ni una línea de texto ni una caja. Una web cortada a media frase parece
// rota, no recortada.
export function corteLimpio(doc, tope) {
  const cajas = []
  for (const el of doc.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect()
    if (!r.height || r.top > tope) continue
    const e = doc.defaultView.getComputedStyle(el)
    const pinta = e.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(e.borderTopWidth) > 0
    const escribe = [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())
    // Lo que envuelve a la página desde arriba se corta siempre: eso no cuenta.
    if (escribe || el.matches('img, svg, input, button') || (pinta && r.top > tope * 0.15)) cajas.push(r)
  }
  const cortes = cajas.map((r) => r.bottom).filter((y) => y <= tope && !cajas.some((r) => r.top < y - 1 && r.bottom > y + 1))
  return cortes.length ? Math.ceil(Math.max(...cortes)) + 1 : tope
}
