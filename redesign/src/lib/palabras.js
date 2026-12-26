// Comparar lo que alguien escribe con lo que pone en una ficha, palabra por palabra.
//
// Por palabras y no buscando un trozo dentro del texto: así «git» no encuentra Verilog,
// que habla de circuitos «digitales», y «botón de cristal» encuentra la ficha aunque se
// escriba «boton cristal».

export const limpiar = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

// Una palabra puede llevar puntos dentro y símbolos detrás: «agents.md», «c++», «c#».
const PALABRA = /[a-z0-9]+(?:\.[a-z0-9]+)*[+#]*/g

export const palabrasDe = (texto) => limpiar(texto).match(PALABRA) ?? []

// Las de una ficha, sin repetir. Lo que lleva puntos entra además por partes, para que
// «agents md» y «nodejs» encuentren «agents.md» y «node.js».
export const palabrasDeFicha = (texto) => [...new Set(palabrasDe(texto).flatMap((p) =>
  p.includes('.') ? [p, p.replaceAll('.', ''), ...p.split('.')] : [p]))]

// Las que no dicen de qué se habla. Sin ellas, «eso que se despliega» es «despliega» y
// «how do I publish my site» es «publish site».
const VACIAS = new Set((
  'a al algo alguna alguno ante aqui asi como con cosa cosas crear cual cuando de del desde donde e el ella en encima ' +
  'entre era eres es esa ese eso esta estan estas este esto estoy hace hacen hacer hago hay la las le lo los mas ' +
  'me mi mis muy necesito ni o para pero poner por porque puede puedo que quiero se sea ser si sobre son soy su ' +
  'sus tambien te tener tengo tiene tu tus un una unas uno unos usar uso y ya yo ' +
  'an and any are as at be been by can could create did do does for from get go had has have how i if in into is it ' +
  'its let make me my need not of off on or our should so some something that the their them then there these ' +
  'thing things this those to use using want was we were what when where which who why will with would you your'
).split(' '))

// «has» a secas no dice nada, pero «:has()» es el nombre de algo.
const DE_CODIGO = /[:({<@]/
export const noDiceNada = (texto) => !DE_CODIGO.test(texto) && palabrasDe(texto).every((p) => VACIAS.has(p))

export function palabrasQueCuentan(texto) {
  const todas = palabrasDe(texto)
  const utiles = todas.filter((p) => !VACIAS.has(p))
  return utiles.length ? utiles : todas
}

// Dicen poco cuando hay otra al lado: en «chatbot para mi web» manda «chatbot», y en
// «curso de python», «python».
const FLOJAS = new Set((
  'app aplicacion web webs sitio pagina proyecto nuevo nueva bonito bonita efecto lenguaje aprender curso cursos ' +
  'tutorial programar programa gratis ejemplo ejemplos mejor ' +
  'application site website page project new nice effect language learn learning course courses programming code ' +
  'coding free example examples best'
).split(' '))
export const esFloja = (palabra) => FLOJAS.has(palabra)
export const pesoDe = (palabra) => (esFloja(palabra) ? 0.3 : 1)

const singulares = (p) =>
  p.length < 4 || !p.endsWith('s') ? [p] : p.endsWith('es') ? [p, p.slice(0, -1), p.slice(0, -2)] : [p, p.slice(0, -1)]

// Cuánto se parecen dos palabras, de 0 a 1: la misma, su plural, el principio de la otra
// (quien busca todavía está escribiendo) o la misma raíz («desplegar» y «desplegable»).
export function parecido(escrita, ficha, letras = 3) {
  if (escrita === ficha) return 1
  const suyas = singulares(ficha)
  if (singulares(escrita).some((p) => p.length > 2 && suyas.includes(p))) return 0.95
  if (escrita.length >= letras && ficha.startsWith(escrita)) return 0.7
  let igual = 0
  while (igual < escrita.length && escrita[igual] === ficha[igual]) igual++
  return igual >= Math.max(6, escrita.length - 2) && ficha.length - igual <= 5 ? 0.5 : 0
}

// Letras de diferencia entre dos palabras. Dos cambiadas de sitio cuentan como una, que es
// el error más corriente al escribir deprisa.
function distancia(a, b) {
  const filas = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) filas[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      filas[i][j] = Math.min(
        filas[i - 1][j] + 1,
        filas[i][j - 1] + 1,
        filas[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        filas[i][j] = Math.min(filas[i][j], filas[i - 2][j - 2] + 1)
      }
    }
  }
  return filas[a.length][b.length]
}

// La palabra conocida más cercana a una mal escrita, o nada si está bien o si ninguna se le
// parece. En una corta se perdona una letra y en una larga, dos. El principio de una palabra
// conocida está bien: quien ha escrito «boto» todavía no ha terminado.
export function corregir(palabra, conocidas) {
  if (palabra.length < 4) return null
  const margen = palabra.length > 6 ? 2 : 1
  let mejor = null
  let menos = margen + 1
  for (const c of conocidas) {
    if (parecido(palabra, c)) return null
    if (c.length < 4 || Math.abs(c.length - palabra.length) > margen) continue
    const d = distancia(palabra, c)
    if (d < menos) { mejor = c; menos = d }
  }
  return mejor
}
