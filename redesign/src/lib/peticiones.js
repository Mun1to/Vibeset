import { FICHAS_COMPONENTE } from '../data/componentesFicha.js'
import { nombreDe } from './nombreDe.js'

// Lo que se lleva «Copiar para tu agente» en un componente: qué es, dónde está el código,
// con qué licencia y lo que se suele perder al adaptarlo.
//
// Va el enlace y no el código pegado, porque una pieza son dos o tres archivos con sus
// comentarios. «Descarga los archivos enteros» está medido: sin decirlo, un agente abre el
// enlace con su herramienta de leer webs, que le devuelve un resumen, y se queda sin código.
// Y se le pide que lo diga si no puede, porque el fallo caro es que lo escriba de memoria.
//
// Lo del doble clic también: uno de cada seis lo dejaba como módulo, que en un HTML suelto
// abierto desde la carpeta no arranca, y no avisa.
const CARPETA = 'https://raw.githubusercontent.com/Mun1to/Vibeset/main/redesign/src/components/propios/'

// Los archivos de la casa que importa cada pieza además de los suyos. `pnpm registro` los
// compara con lo que de verdad importa el código.
const CON_LIENZO = ['ondasPuntos', 'mallaElastica', 'resplandorAscii', 'curvasNivel', 'hazLaser', 'pinturaMetal']
const CON_GL = ['curvasNivel', 'hazLaser', 'pinturaMetal']
const SIN_MOVIMIENTO = ['headerPildora', 'acordeonFaq', 'matrioska']

export const archivosDe = (item) => [
  `${item.component}.jsx`,
  `${item.component}.css`,
  ...(SIN_MOVIMIENTO.includes(item.key) ? [] : ['movimiento.js']),
  ...(CON_LIENZO.includes(item.key) ? ['lienzo.js'] : []),
  ...(CON_GL.includes(item.key) ? ['gl.js'] : []),
]

// Una frase para meter detrás de dos puntos: sin mayúscula al empezar.
const seguida = (texto) => texto.charAt(0).toLowerCase() + texto.slice(1)

const DE_LA_CASA = {
  es: (nombre, que, enlaces, trampa) => `Pon esto en mi web: ${nombre}. ${que}

Parte de este código, que es libre (licencia MIT). Descarga los archivos enteros, no un resumen:
${enlaces}

Está hecho en React: si mi proyecto usa otra cosa, pásalo sin quitarle nada de lo que hace. Si es HTML suelto, tiene que funcionar al abrir el archivo con doble clic. Pon mis textos y mis colores, y pregúntame lo que te falte. Deja un comentario con el enlace de donde sale. Si no puedes descargarlos, dímelo y no lo escribas de memoria.

Al acabar, comprueba esto: ${seguida(trampa)}`,
  en: (nombre, que, enlaces, trampa) => `Put this on my site: ${nombre}. ${que}

Start from this code, which is free to use (MIT license). Download the whole files, not a summary:
${enlaces}

It is written in React: if my project uses something else, port it without losing anything it does. If it is plain HTML, it has to work when I double-click the file. Use my text and my colors, and ask me for whatever is missing. Leave a comment with the link it comes from. If you cannot download them, tell me and do not write it from memory.

When you finish, check this: ${seguida(trampa)}`,
}

const DE_OTRO = {
  es: (nombre, que, casa, item, trampa) => `Pon esto en mi web: ${nombre}, de ${casa}. ${que}

${item.install ? `Se instala con este comando, en un proyecto de React con shadcn:\n${item.install}\n\nSu página, con las opciones que tiene:` : 'Su autor lo enseña y deja el código en su página:'}
${item.url}

Es de su autor: mira qué licencia tiene antes de usarlo en algo que se venda. Si no puedes abrir la página, dímelo y no lo escribas de memoria.

Al acabar, comprueba esto: ${seguida(trampa)}`,
  en: (nombre, que, casa, item, trampa) => `Put this on my site: ${nombre}, by ${casa}. ${que}

${item.install ? `This command installs it, in a React project with shadcn:\n${item.install}\n\nIts page, with every option it has:` : 'Its author shows it and shares the code on this page:'}
${item.url}

It belongs to its author: check its license before using it in something you sell. If you cannot open the page, tell me and do not write it from memory.

When you finish, check this: ${seguida(trampa)}`,
}

const CASAS = { canvasui: 'Canvas UI', arlan: 'Arlan' }

export function peticionComponente(item, lang) {
  const { que, trampa } = FICHAS_COMPONENTE[item.key]
  const nombre = nombreDe(item, lang)
  if (item.origin !== 'propio') return DE_OTRO[lang](nombre, que[lang], CASAS[item.origin], item, trampa[lang])
  return DE_LA_CASA[lang](nombre, que[lang], archivosDe(item).map((a) => CARPETA + a).join('\n'), trampa[lang])
}
