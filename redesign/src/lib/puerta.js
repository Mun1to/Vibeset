import { useSyncExternalStore } from 'react'

// Si el botón grande de «Haz tu primera web» de la página está a la vista. Lo dice la portada
// y lo escucha la barra, que son dos ramas distintas del árbol: mientras se vea el grande,
// el de la barra no sale.
let aLaVista = false
const oyentes = new Set()

export function avisarPuerta(ahora) {
  if (ahora === aLaVista) return
  aLaVista = ahora
  oyentes.forEach((f) => f())
}

const suscribir = (f) => { oyentes.add(f); return () => oyentes.delete(f) }

export const usePuertaALaVista = () => useSyncExternalStore(suscribir, () => aLaVista, () => false)
