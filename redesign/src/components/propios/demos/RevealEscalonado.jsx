import { useState } from 'react'
import RevealEscalonado from '../RevealEscalonado'
import './demos.css'

const TEXTO = {
  es: { repetir: 'Repetir', filas: ['Primero el titular', 'Luego la explicación', 'Después la prueba', 'Y al final el botón'] },
  en: { repetir: 'Replay', filas: ['First the headline', 'Then the explanation', 'After that the proof', 'And the button last'] },
}

export default function DemoRevealEscalonado({ values, compact, lang }) {
  // Cambiar la clave vuelve a montar el grupo: así se ve entrar otra vez sin recargar.
  const [vuelta, setVuelta] = useState(0)
  const d = TEXTO[lang] ?? TEXTO.es
  return (
    <div className={`pd-marco${compact ? ' pd-compacto' : ''}`}>
      <div className="pd-pila">
        <RevealEscalonado key={vuelta} {...values}>
          {(compact ? d.filas.slice(0, 3) : d.filas).map((fila, i) => (
            <p key={fila} style={{ margin: '0 0 .5rem', fontSize: i ? '1.05rem' : '1.6rem', fontWeight: i ? 500 : 800, textAlign: 'center', color: '#f4f4f5' }}>{fila}</p>
          ))}
        </RevealEscalonado>
        {!compact && (
          <button type="button" className="pd-boton" onClick={() => setVuelta((v) => v + 1)}>{d.repetir}</button>
        )}
      </div>
    </div>
  )
}
