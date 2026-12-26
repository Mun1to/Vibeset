import { useEffect, useRef, useState } from 'react'

// Copiar al portapapeles, y decir la verdad de cómo ha ido.
//
// `navigator.clipboard` no está en todas partes: el navegador que abren algunas
// aplicaciones de móvil al pulsar un enlace no lo trae, y ahí es donde llega
// buena parte de la gente. Por eso hay un segundo intento con un campo de texto,
// y si tampoco sale, el estado pasa a `fallo` para que la pantalla lo cuente en
// vez de decir «Copiado» con el portapapeles vacío.
async function alPortapapeles(texto) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch { /* se prueba de la otra forma */ }

  const campo = document.createElement('textarea')
  campo.value = texto
  campo.readOnly = true
  campo.style.cssText = 'position:fixed;top:0;left:0;opacity:0;resize:none'
  document.body.append(campo)
  campo.select()
  let salio = false
  try { salio = document.execCommand('copy') } catch { /* no hay forma */ }
  campo.remove()
  return salio
}

// Devuelve [estado, copiar]. El estado es '' | 'hecho' | 'fallo' y vuelve solo a
// '' pasado un rato, que es lo que devuelve el botón a su sitio.
export function useCopiar(ms = 2200) {
  const [estado, setEstado] = useState('')
  const reloj = useRef(0)

  useEffect(() => () => clearTimeout(reloj.current), [])

  const copiar = async (texto) => {
    const salio = await alPortapapeles(texto)
    setEstado(salio ? 'hecho' : 'fallo')
    clearTimeout(reloj.current)
    if (salio) reloj.current = setTimeout(() => setEstado(''), ms)
    return salio
  }

  return [estado, copiar]
}
