// Lo que se ha elegido en una página, guardado en su entrada del historial: al volver con
// «atrás» sigue elegido, y al entrar de nuevo se empieza de cero. No sale del navegador.
export const recordado = (clave) => window.history.state?.[clave] ?? null

export const recordar = (clave, valor) => {
  if (recordado(clave) !== valor) window.history.replaceState({ ...window.history.state, [clave]: valor }, '')
}
