import { useEffect, useState } from 'react'

const medir = () => ({ w: document.documentElement.clientWidth, h: window.innerHeight })

// El tamaño de la ventana, para lo que se calcula en JavaScript y no en CSS. En un móvil la
// barra del navegador aparece y desaparece al bajar y cambia el alto a cada rato, así que
// ahí el alto solo se vuelve a mirar si cambia también el ancho (al girar el aparato).
export function useVentana() {
  const [v, setV] = useState(medir)
  useEffect(() => {
    const alCambiar = () => setV((antes) => {
      const ahora = medir()
      const soloAlto = ahora.w === antes.w
      return soloAlto && (ahora.w < 1024 || ahora.h === antes.h) ? antes : ahora
    })
    window.addEventListener('resize', alCambiar)
    return () => window.removeEventListener('resize', alCambiar)
  }, [])
  return v
}
