import { ENCARGOS } from '../../data/encargos'
import { Compara } from '../encargo/Muestras'

// El antes y el después del encargo «Que no se note hecha en cinco minutos», tal cual.
const encargo = ENCARGOS.find((e) => e.key === 'not-a-template')
const paso = encargo.pasos.find((p) => p.muestra?.tipo === 'compara')
export default function Comparador({ lang, t }) {
  return <Compara encargo={encargo} muestra={paso.muestra} paso={paso} lang={lang} t={t} />
}
