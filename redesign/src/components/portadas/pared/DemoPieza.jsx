import ComponentDemo from '../../ComponentDemo'
import ConceptDemo from '../../ConceptDemo'
import { TEXTOS } from '../../../data/i18nDentro'
import '../../propios/demos/roto.css'

// La pieza de verdad, que se pone encima de su foto. Mientras llega no dice «cargando»: la
// foto sigue ahí debajo. Con `roto` lleva el fallo que enseña «Míralo roto», y al cambiar
// empieza de cero, como en su ficha.
const T = Object.fromEntries(Object.entries(TEXTOS).map(([lang, t]) => [lang, { ...t, compLoading: '' }]))

export default function DemoPieza({ x, lang, roto }) {
  if (x.seccion === 'concepts') return <ConceptDemo nombre={x.demo} lang={lang} suelta roto={roto} />
  return (
    <div className="absolute inset-0" data-roto={roto ? x.clave : undefined}>
      <ComponentDemo
        key={roto ? 'roto' : 'sano'} item={{ key: x.clave }} values={x.valores} lang={lang} compact={!x.entera} t={T[lang]}
      />
    </div>
  )
}
