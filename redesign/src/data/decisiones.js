// Los colores y las letras que se pueden elegir en `/start/not-a-template`, para pintar el
// boceto. Lo que se le dice al agente de cada uno está en `encargos.js`, en su campo.
//
// Cada color sale de algo que existe, que es lo que se le pide a quien lee. Los cuatro
// tonos de cada uno pasan el contraste de texto (4,5:1) en la página y en el botón.
export const COLORES = {
  nota: { fondo: '#ffe34d', tinta: '#141414', boton: '#141414', sobre: '#ffe34d' },
  mono: { fondo: '#1c4583', tinta: '#ffffff', boton: '#ffd21f', sobre: '#12305f' },
  cartel: { fondo: '#f5ebd6', tinta: '#2b160e', boton: '#ad2418', sobre: '#fff6e6' },
  pizarra: { fondo: '#21443a', tinta: '#f2efdf', boton: '#f4bdb8', sobre: '#1a382f' },
}

// El color que trae uno mismo: de la letra se ocupa la cuenta de contraste.
const HEX = /^#[0-9a-f]{6}$/i
const luz = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const esPropio = (color) => HEX.test(color ?? '')
export const conLetraBlanca = (color) => luz(color) < 0.179

// Lo que llega puede venir en un enlace escrito por cualquiera, así que solo pasan los
// cuatro nombres de arriba y un color de seis cifras.
export function tonosDe(color) {
  if (Object.hasOwn(COLORES, color ?? '')) return COLORES[color]
  if (!esPropio(color)) return null
  const tinta = conLetraBlanca(color) ? '#ffffff' : '#111111'
  return { fondo: color, tinta, boton: tinta, sobre: color, propio: true }
}

// `ancho` es lo que ocupa de media una letra, en cuerpos, y sirve para saber qué tamaño
// cabe. Las familias son las que ya trae cada aparato: aquí no se descarga ninguna.
export const LETRAS = {
  cartel: {
    familia: 'Impact, Haettenschweiler, "Avenir Next Condensed", "HelveticaNeue-CondensedBlack", sans-serif-condensed, "Arial Narrow", sans-serif',
    peso: 400, ancho: 0.52, alto: 1.02, mayusculas: true,
  },
  libro: { familia: 'Georgia, "Iowan Old Style", "Noto Serif", serif', peso: 400, ancho: 0.52, alto: 1.14 },
  sistema: { familia: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', peso: 700, ancho: 0.56, alto: 1.14 },
}
