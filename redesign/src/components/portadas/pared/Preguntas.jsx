import AcordeonFaq from '../../propios/AcordeonFaq'
import '../../propios/demos/roto.css'

// La escena de la primera pieza. Es la única que no lleva foto: un acordeón está quieto hasta
// que alguien lo pulsa, así que va él mismo, abierto por la respuesta más larga, que con `roto`
// se corta.
export default function Preguntas({ items, roto, alPulsar }) {
  return (
    <div data-demo data-roto={roto ? 'acordeonFaq' : undefined} className="pz-escena pz-preguntas" onClick={alPulsar}>
      <AcordeonFaq key={roto ? 'roto' : 'sano'} items={items} abiertaAlEmpezar={0} />
    </div>
  )
}
