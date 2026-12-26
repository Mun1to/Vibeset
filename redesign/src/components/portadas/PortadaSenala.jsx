import DentroRejilla from './DentroRejilla'
import Dicho from './Dicho'
import Empezar from './Empezar'
import EnPila from './senala/EnPila'
import EnPlano from './senala/EnPlano'
import { PORTADAS } from '../../data/portadas'
import { useVentana } from '../../lib/ventana'
import './portadas.css'
import './senala.css'

// Portada 3, «Señala y te digo cómo se llama». Una web de ejemplo hecha con piezas del
// catálogo, a todo lo ancho: el plano pone el nombre de cada parte y su línea, y al señalar
// una sale cómo se pide y dónde está su ficha. En el teléfono, cada parte es una fila.
export default function PortadaSenala({ t, lang }) {
  const p = PORTADAS[lang]
  const Web = useVentana().desde(1024) ? EnPlano : EnPila

  return (
    <Web
      t={t}
      lang={lang}
      cabeza={(
        <header className="p3-cabeza">
          <div><Dicho p={p} /></div>
          <Empezar t={t} lang={lang} gratis={p.gratis} className="p3-accion" />
        </header>
      )}
    >
      <DentroRejilla t={t} lang={lang} />
    </Web>
  )
}
