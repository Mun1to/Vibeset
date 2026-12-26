// Cómo se sabe que alguien ha dado con el fallo de cada pieza de /start/check.
//
// Las piezas son `data/ejemplos/check-<idioma>-<pieza>-1.html` (con el fallo puesto) y
// `-2.html` (como la dejó el agente al decírselo). Aquí va lo que se mira dentro de la
// rota: un trozo de JavaScript que corre en ELLA, no en Vibeset, y devuelve `true` cuando
// el fallo está a la vista. Se mira después de cada clic, de cada tecla y de cada envío.
//
// A mano dentro del trozo: `$(id)`, `vacio` (se ha enviado un formulario con algo
// obligatorio sin rellenar) y `borradas` (los textos de las filas en las que se ha pulsado
// el botón de borrar).
export const SONDAS = {
  // Con una coma en el total, lo que sale no es lo que toca.
  cuenta: {
    es: `const n = (s) => parseFloat(s.replace(/[^\\d,.]/g, '').replace(',', '.'))
      return /,\\d/.test($('total').value) && +$('personas').value > 1
        && Math.abs(n($('valor').textContent) - n($('total').value) / $('personas').value) > .02`,
    en: `const n = (s) => parseFloat(s.replace(/[^\\d.]/g, ''))
      return /,\\d/.test($('total').value) && +$('people').value > 1
        && Math.abs(n($('perPerson').textContent) - n($('total').value) / $('people').value) > .02`,
  },
  formulario: { es: 'return vacio', en: 'return vacio' },
  // Con el buscador vacío otra vez, falta una fila que no se ha tocado.
  tareas: {
    es: `const estan = [...document.querySelectorAll('.texto')].map((x) => x.textContent)
      return $('buscador').value === '' && todas.some((x) => !estan.includes(x) && !borradas.includes(x))`,
    en: `const estan = [...document.querySelectorAll('.task-text')].map((x) => x.textContent)
      return $('search').value === '' && todas.some((x) => !estan.includes(x) && !borradas.includes(x))`,
  },
}

const FILAS = '.texto, .task-text'

// La pieza rota con su vigilante al final. Lo único que sale de ella es la palabra «caza».
export const conSonda = (html, sonda) => html.replace('</body>', () => `<script>
(() => {
  const $ = (id) => document.getElementById(id)
  const todas = [...document.querySelectorAll('${FILAS}')].map((x) => x.textContent)
  const borradas = []
  let vacio = false
  const mira = () => setTimeout(() => { if ((() => { ${sonda} })()) parent.postMessage('caza', '*') }, 60)
  addEventListener('submit', (e) => { vacio = [...e.target.elements].some((x) => x.required && !x.value.trim()); mira() }, true)
  addEventListener('click', (e) => {
    const fila = e.target.closest?.('button') && e.target.closest('li')?.querySelector('${FILAS}')
    if (fila) borradas.push(fila.textContent)
    mira()
  }, true)
  addEventListener('input', mira)
})()
</script></body>`)
