import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import Logo from '../Logo'
import { rutaDe } from '../../lib/rutas'

// La barra de las caras nuevas: el nombre, dónde está lo demás y la lupa. Nada más.
export default function Barra({ lang, t, textos, onBuscar }) {
  return (
    <header className="ca-barra">
      <Link to={rutaDe('home', null, lang)} aria-label="Vibeset" className="ca-marca"><Logo size={26} wide /><span>Vibeset</span></Link>
      <a href="#dentro">{textos.explora}</a>
      <button type="button" aria-label={t.buscarTodoPh} onClick={onBuscar}><Search size={21} strokeWidth={2.6} /></button>
    </header>
  )
}
