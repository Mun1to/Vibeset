import ComponentDemo from '../../ComponentDemo'
import ConceptDemo from '../../ConceptDemo'
import { TEXTOS } from '../../../data/i18nDentro'

// La pieza de verdad, que se pone encima de su foto. Mientras llega no dice «cargando»: la
// foto sigue ahí debajo.
const T = Object.fromEntries(Object.entries(TEXTOS).map(([lang, t]) => [lang, { ...t, compLoading: '' }]))

export default function DemoPieza({ x, lang }) {
  if (x.seccion === 'concepts') return <ConceptDemo nombre={x.demo} lang={lang} suelta />
  return <ComponentDemo item={{ key: x.clave }} values={x.valores} lang={lang} compact={!x.entera} t={T[lang]} />
}
