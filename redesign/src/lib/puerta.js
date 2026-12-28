import { useEffect, useState, useSyncExternalStore } from 'react'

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

// Si ya tiene su primera web a medias, el botón lleva al mismo sitio pero lo dice. Se lee aquí
// y no con `leerAvance` porque eso trae los textos de los encargos a todas las páginas.
// `cuando` es lo que hace que se vuelva a mirar: la barra no se desmonta al cambiar de página.
export function useEmpezada(cuando) {
  const [empezada, setEmpezada] = useState(false)
  useEffect(() => {
    try { setEmpezada(JSON.parse(localStorage.getItem('vibeset-encargo-first-link'))?.hechos?.length > 0) } catch { setEmpezada(false) }
  }, [cuando])
  return empezada
}
