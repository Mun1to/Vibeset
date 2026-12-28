import { useState } from 'react'
import { useEjemplo } from '../encargo/ejemplos'

// La calculadora de `/start/check`, ya usada: la que dio la IA y la arreglada, con la misma
// cuenta hecha. Va aislada, sin acceso a esta página, y se puede tocar. Delante de la mala se
// pregunta y no se cuenta: el botón de al lado invita a cazar justo ese fallo.
const pieza = { key: 'check' }
export default function Seguro({ p, lang }) {
  const [bien, setBien] = useState(false)
  const html = useEjemplo(pieza, lang, `cuenta-${bien ? 2 : 1}`)
  const { campos, boton } = p.cuenta
  const usada = html && `${html}<script>${Object.entries(campos).map(([id, v]) => `document.querySelector('${id}').value='${v}';`).join('')}document.querySelector('${boton}').click()</script>`
  return (
    <div className="po-prueba">
      <div className="po-dos" role="group" aria-label={p.cuenta.nombre}>
        {p.cuenta.lados.map((l, i) => <button key={l} type="button" aria-pressed={bien === Boolean(i)} onClick={() => setBien(Boolean(i))}>{l}</button>)}
      </div>
      <div className="po-calcula" data-demo>
        {usada && <iframe key={String(bien)} title={p.cuenta.nombre} srcDoc={usada} sandbox="allow-scripts allow-forms" />}
      </div>
      <p role="status" className={bien ? 'po-bien' : undefined}>{p.cuenta.dice[Number(bien)]}</p>
    </div>
  )
}
