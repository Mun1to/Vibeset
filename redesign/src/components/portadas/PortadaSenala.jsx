import Cartel from './Cartel'
import DentroIndice from './DentroIndice'
import EnPila from './senala/EnPila'
import EnPlano from './senala/EnPlano'
import { Nudos } from '../Plano'
import { PORTADAS } from '../../data/portadas'
import { useVentana } from '../../lib/ventana'
import './cara.css'
import './senala.css'

// Portada 3, «Señala y te digo cómo se llama». Una web de ejemplo hecha con piezas del
// catálogo, dibujada como en un plano: cada parte con su línea y su nombre al lado. Al señalar
// una sale cómo se pide y dónde está su ficha.
export default function PortadaSenala({ t, lang }) {
  const p = PORTADAS[lang]
  const Web = useVentana().desde(1280) ? EnPlano : EnPila

  return (
    <div className="w-full papel-plano">
      <div className="lamina">
        <Nudos />
        <section className="c3">
          <Cartel p={p} t={t} lang={lang} className="c3-cabeza" />
          <Web t={t} p={p} lang={lang} />
        </section>
        <DentroIndice t={t} lang={lang} />
      </div>
    </div>
  )
}
