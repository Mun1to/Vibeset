import { useEffect, useState } from 'react'

// `desde` y `alta` son los umbrales, y cuentan con la letra de quien lee igual que los `rem`
// de una consulta de CSS: con la letra al doble, una ventana de 1440 se compone como una de 720.
const medir = () => {
  const w = document.documentElement.clientWidth
  const h = window.innerHeight
  const letra = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16
  return { w, h, letra, desde: (px) => w / letra >= px, alta: (px) => h / letra >= px }
}

// El tamaño de la ventana, para lo que se calcula en JavaScript y no en CSS. En un móvil la
// barra del navegador aparece y desaparece al bajar y cambia el alto a cada rato, así que
// ahí el alto solo se vuelve a mirar si cambia también el ancho (al girar el aparato).
export function useVentana() {
  const [v, setV] = useState(medir)
  useEffect(() => {
    const alCambiar = () => setV((antes) => {
      const ahora = medir()
      const soloAlto = ahora.w === antes.w
      return soloAlto && (!ahora.desde(1024) || ahora.h === antes.h) ? antes : ahora
    })
    window.addEventListener('resize', alCambiar)
    return () => window.removeEventListener('resize', alCambiar)
  }, [])
  return v
}
