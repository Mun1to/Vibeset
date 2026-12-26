import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy } from 'lucide-react'
import Escena from './Escena'
import { seMueve } from './tocada'
import { LLENAN } from '../../../data/pared'
import { useCopiar } from '../../../lib/copiar'

const Nombre = ({ x }) => {
  if (x.url) return <a href={x.url} target="_blank" rel="noopener">{x.nombre}</a>
  return x.ruta ? <Link to={x.ruta}>{x.nombre}</Link> : x.nombre
}

// Lo único que enseña la portada 1 debajo de la caja: una pieza en grande y, al lado, cómo se
// llama, qué es, qué se comprueba y lo que se copia para el agente. Lo que no se ve (una skill,
// un lenguaje, la pregunta para el agente) lleva en el sitio de la pieza lo que dice. `children`
// son las otras que también servirían.
export default function Elegida({ ref, x, p, lang, estado, acciones, children }) {
  const w = p.pared
  const [salio, copiar] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  useEffect(() => setCopiado(false), [x.id])

  const seVe = x.tipo === 'demo' || x.tipo === 'web'
  const llena = LLENAN.includes(x.clave)
  return (
    <article ref={ref} tabIndex={-1} className="el" data-pieza={x.id}>
      <div
        className={`el-pieza el-${x.tipo} ${llena ? 'el-llena' : ''}`}
        onPointerMove={(e) => { if (seMueve(e)) acciones.tocar(x.id, true) }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') acciones.soltar(x.id) }}
      >
        {seVe
          ? <Escena key={x.id} x={x} p={p} lang={lang} estado={estado} acciones={acciones} />
          : <p key={x.id} className="entra">{x.dice}</p>}
      </div>

      <div className="el-dice">
        <div key={x.id} className="entra">
          {x.clase && <p>{x.clase}</p>}
          <h2><Nombre x={x} /></h2>
          {x.que && <p>{x.que}</p>}
        </div>
        {x.luego && <p key={`${x.id} luego`} className="el-luego entra"><b>{p.copia.compruebalo}</b> {x.luego}</p>}
        {x.peticion && (
          <button type="button" className="c-negro" onClick={async () => { if (await copiar(x.peticion)) setCopiado(true) }}>
            {copiado ? <Check key={salio} size={18} className="brinca" /> : <Copy size={18} />}
            {x.boton ?? w.copiar}
          </button>
        )}
        {!x.peticion && x.url && <a href={x.url} target="_blank" rel="noopener" className="c-negro">{w.abrirWeb}</a>}
        {!x.peticion && !x.url && <Link to={x.ruta} className="c-negro">{w.verEntero}</Link>}
        <p role="status" className="el-donde">{salio === 'fallo' ? w.noCopia : copiado ? `${p.copia.agenteCopiado}. ${p.copia.agenteDonde}` : ''}</p>
        {copiado && x.ruta && <AlOrdenador p={p} ruta={x.ruta} />}
        {children}
      </div>
    </article>
  )
}

// El enlace de la ficha, para seguir en el ordenador. Solo en un aparato que se toca.
function AlOrdenador({ p, ruta }) {
  const [estado, copiar] = useCopiar()
  return (
    <button type="button" className="solo-tactil el-ordenador" onClick={() => copiar(new URL(ruta, window.location.origin).href)}>
      {estado === 'hecho' ? p.copia.enlaceCopiado : p.copia.ordenadorCopiar}
    </button>
  )
}
