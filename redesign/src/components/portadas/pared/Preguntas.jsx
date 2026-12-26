import AcordeonFaq from '../../propios/AcordeonFaq'
import '../../propios/demos/roto.css'

// La escena de la primera pieza. Es la única que no lleva foto: un acordeón está quieto hasta
// que alguien lo pulsa, así que va él mismo, abierto por la respuesta más larga, que con `roto`
// se corta. El botón que lo estropea va dentro, para que se vea a la vez que lo que cambia.
export default function Preguntas({ items, roto, romper, alPulsar, t }) {
  return (
    <div className="pz-escena pz-preguntas">
      <div data-demo data-roto={roto ? 'acordeonFaq' : undefined} className="pz-acordeon" onClick={alPulsar}>
        <AcordeonFaq key={roto ? 'roto' : 'sano'} items={items} abiertaAlEmpezar={0} />
      </div>
      <div className="pz-romper">
        <button type="button" aria-pressed={roto} onClick={() => romper(!roto)}>{roto ? t.rotoVolver : t.rotoVer}</button>
        <p>{t.rotoPara}</p>
      </div>
    </div>
  )
}
