import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// PROVISIONAL: el cambiador de portadas mientras se elige una. Se borra entero, con
// `Cambiador.jsx`, en cuanto esté elegida.
//
// La elegida viaja en `?opcion=` y se recuerda en la pestaña, para que el menú que lleva
// cada portada siga puesto al entrar en una sección.
const CLAVE = 'vibeset-opcion'

const guardada = () => {
  try { return sessionStorage.getItem(CLAVE) } catch { return null }
}

export function useOpcion() {
  const { search } = useLocation()
  const pedida = new URLSearchParams(search).get('opcion')
  const valida = /^[0-3]$/.test(pedida ?? '')

  useEffect(() => {
    if (!valida) return
    try { sessionStorage.setItem(CLAVE, pedida) } catch { /* sin memoria, vale la dirección */ }
  }, [valida, pedida])

  if (valida) return Number(pedida)
  const antes = guardada()
  return antes === null ? null : Number(antes)
}

export function useElegirOpcion() {
  const irA = useNavigate()
  const { pathname } = useLocation()
  return (n) => irA(`${pathname}?opcion=${n}`, { replace: true })
}
