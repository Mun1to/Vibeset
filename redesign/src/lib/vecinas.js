// Las fichas que van detrás de una dentro de su mismo grupo, dando la vuelta al llegar al final:
// así ninguna se queda sin que otra la enlace. Lo usan la ficha y su HTML servido. Un lenguaje
// tiene varias categorías y manda la primera.
const grupoDe = (x, campo) => [x[campo]].flat()[0]

export function vecinasDe(lista, item, campo, cuantas = 4) {
  const suyas = lista.filter((x) => grupoDe(x, campo) === grupoDe(item, campo))
  const i = suyas.indexOf(item)
  return [...suyas.slice(i + 1), ...suyas.slice(0, i)].slice(0, cuantas)
}
