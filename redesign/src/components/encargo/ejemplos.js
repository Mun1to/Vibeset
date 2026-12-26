import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Las páginas de ejemplo son las que contestó el agente, enteras y sin retocar. Las
// de /start/check llevan además un fallo puesto a propósito (ver `data/caza.js`). Van
// dentro del código y no en una dirección propia para que ningún buscador indexe el
// currículum de una persona inventada.
const EJEMPLOS = import.meta.glob('../../data/ejemplos/*.{html,txt}', { query: '?raw', import: 'default' })

export function useEjemplo({ key }, lang, n) {
  const [html, setHtml] = useState('')
  useEffect(() => {
    let vivo = true
    const nombre = `../../data/ejemplos/${key}-${lang}-${n}`
    ;(EJEMPLOS[`${nombre}.html`] ?? EJEMPLOS[`${nombre}.txt`])?.().then((x) => { if (vivo) setHtml(x) })
    return () => { vivo = false }
  }, [key, lang, n])
  return html
}

export function useAncho() {
  const ref = useRef(null)
  const [ancho, setAncho] = useState(0)
  useLayoutEffect(() => {
    const medir = () => setAncho(ref.current?.clientWidth ?? 0)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, ancho]
}
