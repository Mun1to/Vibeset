import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Escena from './Escena'
import { AlOrdenador, Nombre } from './Pieza'
import MiraloRoto from '../../MiraloRoto'
import { TEXTOS } from '../../../data/i18nDentro'
import { useCopiar } from '../../../lib/copiar'
import { enSuPaginaDe } from '../../../lib/escena'
import { useVentana } from '../../../lib/ventana'

// Lo que se copia, dónde se pega y, debajo, qué hay que mirar cuando el agente la dé hecha.
function Peticion({ x, p }) {
  const w = p.pared
  const [estado, copiar] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  const pie = estado === 'fallo' ? w.noCopia : copiado ? p.copia.agenteDonde : w.queCopia

  return (
    <div className="mejor-copia">
      <button type="button" className="mejor-boton" onClick={async () => { if (await copiar(x.peticion)) setCopiado(true) }}>
        {copiado ? <Check key={estado} size={20} className="shrink-0 brinca" /> : <Copy size={20} className="shrink-0" />}
        {copiado ? p.copia.agenteCopiado : w.copiar}
      </button>
      <p role="status" className="mejor-pie">{pie}</p>
      {copiado && <AlOrdenador p={p} ruta={x.ruta} />}
    </div>
  )
}

// La que mejor responde, a todo lo ancho y en marcha: a la izquierda se prueba, y a la
// derecha está lo que se copia y cómo se sabe si ha salido bien. Las que se pueden estropear
// a propósito llevan el botón al pie de las comprobaciones, que es como se aprende a reconocer
// el fallo.
export default function Mejor({ x, p, lang, estado, acciones, traer }) {
  const w = p.pared
  const v = useVentana()
  const caja = useRef(null)
  const [roto, setRoto] = useState(false)
  const seVe = x.tipo !== 'texto'
  const enDos = v.desde(1024)

  // `traer`: que se vea entera.
  useEffect(() => { traer?.(caja.current) }, [traer])

  const alPulsar = () => setTimeout(() => caja.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)
  const romper = (si) => {
    setRoto(si)
    acciones.pulsar(x.id)
    if (si && !enDos) caja.current.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }

  // Un componente se enseña como en su página, en una caja que se amplía si hay sitio, y un
  // concepto, en la suya de siempre. En el teléfono van todos ajustados a su caja, menos el
  // acordeón, que tiene que salir abierto.
  const enSuTamano = x.seccion === 'components' && (v.desde(640) || x.clave === 'acordeonFaq')
  const suya = enSuTamano ? { ...x, entera: true, ancho: v.desde(1024) ? enSuPaginaDe(x.clave) : null } : x
  const clase = x.tipo === 'web' ? 'mejor-web' : enSuTamano ? 'mejor-suya' : ''
  // «Míralo roto» va al pie de lo que se comprueba, y si esa columna es estrecha, debajo de la
  // pieza. En el teléfono cierra la ficha, y al pulsarlo sube junto a la pieza, con lo que hay
  // que mirarle: abajo no se vería ni lo uno ni lo otro.
  const alPie = v.desde(1280)
  const rota = x.roto && <MiraloRoto roto={roto} poner={romper} texto={x.roto} t={TEXTOS[lang]} />

  return (
    <article ref={caja} className={`mejor ${seVe ? '' : 'mejor-texto'}`}>
      {seVe && (
        <div className="mejor-pieza">
          <Escena x={suya} p={p} lang={lang} estado={estado} acciones={acciones} roto={roto} prisa alPulsar={alPulsar} className={clase} />
          {enDos && !alPie && rota}
        </div>
      )}
      <div className="mejor-dicho">
        <div>
          <h2 className="mejor-nombre"><Nombre x={x} className="mejor-enlace" /></h2>
          <p className="mejor-que">{x.que}</p>
        </div>
        {x.peticion ? <Peticion x={x} p={p} />
          : x.url
            ? <a href={x.url} target="_blank" rel="noopener" className="boton-2 mejor-abre">{w.abrirWeb} <ArrowUpRight size={18} /></a>
            : <Link to={x.ruta} className="boton-2 mejor-abre">{w.abrir}</Link>}
        {x.comprueba && (
          <div className="mejor-comprueba">
            <p className="font-semibold text-tinta">{w.comprueba}</p>
            <ul>
              {x.comprueba.slice(0, v.desde(1600) ? 3 : v.desde(1024) ? 2 : 1).map((c) => (
                <li key={c.texto}>{c.texto}{c.solo && <span className="text-tinta-fuerte"> ({w.solo})</span>}</li>
              ))}
            </ul>
            {alPie && rota}
          </div>
        )}
      </div>
      {!enDos && rota && <div className={`mejor-rota ${roto ? 'mejor-rota-arriba' : ''}`}>{rota}</div>}
    </article>
  )
}
