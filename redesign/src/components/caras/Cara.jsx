import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Buscador from '../Buscador'
import Barra from './Barra'
import Dentro from './Dentro'
import { CARAS } from '../../data/caras'
import './caras.css'

// Lo que comparten las tres: la barra suelta arriba, la pieza de cada una y la lámina que sube.
export default function Cara({ nombre, t, lang, children }) {
  const irA = useNavigate()
  const [cual] = useState(() => ({ actual: null }))
  // La paleta es la de siempre; su botón vive escondido y la lupa lo pulsa.
  const buscar = () => cual.actual?.querySelector('button')?.click()
  return (
    <div className={`cara cara-${nombre}`}>
      <Barra t={t} lang={lang} textos={CARAS[lang]} onBuscar={buscar} />
      <div hidden ref={(el) => { cual.actual = el }}>
        <Buscador t={t} lang={lang} onAbrir={(r) => (r.url ? window.open(r.url, '_blank', 'noopener') : irA(r.ruta))} />
      </div>
      {children}
      <Dentro t={t} lang={lang} />
    </div>
  )
}
