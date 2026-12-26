import { useEffect, useMemo, useRef, useState } from 'react'
import Elegida from './Elegida'
import { buscar, construirIndice } from '../../../data/buscador'
import { SKILL_ITEMS, skillPeticion } from '../../../data/skills'
import { noDiceNada } from '../../../lib/palabras'
import { piezaDe } from '../../../lib/piezas'
import { recordado, recordar } from '../../../lib/recuerdo'
import { slugNombre } from '../../../lib/rutas'

// Lo que sale al escribir: una sola cosa cada vez, la que mejor responde y ya en marcha. Las
// otras que también sirven van por su nombre, y la última es siempre la pregunta para el
// agente, por si no es ninguna. Se carga aparte: para buscar en todo hay que traer todo.
const FOTOS = import.meta.glob('../../../assets/piezas/{es,en}/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const WEBS = import.meta.glob('../../../assets/recursos/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })

const FALTA = 'https://github.com/Mun1to/Vibeset/issues/new?template=falta.yml&que='

const TOPE = 3
// De lo que se parece a la mejor menos de la mitad, nada: no acompaña, estorba.
const CORTE = 0.5

function fichaDe(r, lang, w) {
  if (r.seccion === 'components' || r.seccion === 'concepts') {
    const x = piezaDe(r.seccion, r.clave, lang)
    return { ...x, clase: w.seLlama, foto: FOTOS[`../../../assets/piezas/${lang}/${x.id}.webp`] }
  }
  const x = { id: `${r.seccion}-${r.clave}`, clave: r.clave, tipo: 'texto', nombre: r.titulo, dice: r.sub, ruta: r.ruta, url: r.url }
  if (r.seccion === 'resources') {
    const foto = WEBS[`../../../assets/recursos/${slugNombre(r.clave)}.webp`]
    return { ...x, clase: w.tipos.resources, ...(foto && { tipo: 'web', que: r.sub, foto }) }
  }
  if (r.seccion === 'skills') {
    return { ...x, clase: w.tipos.skills, peticion: skillPeticion(SKILL_ITEMS.find((s) => s.key === r.clave), lang) }
  }
  if (r.seccion === 'consejos') return { ...x, clase: w.tipos.consejos, nombre: r.sub, dice: r.titulo }
  return { ...x, clase: r.clave.includes('#') ? w.tipos.palabra : w.tipos[r.seccion] }
}

// Lo que se ve va delante de lo que se lee.
function conLaQueSeVeDelante(fichas) {
  const i = fichas.findIndex((x) => x.tipo === 'demo')
  return i > 0 ? [fichas[i], ...fichas.filter((x) => x !== fichas[i])] : fichas
}

export default function Resultados({ q, t, p, lang, estado, acciones, enSeguida, alContar, reposo }) {
  const w = p.pared
  const indice = useMemo(() => construirIndice(lang), [lang])
  const { fichas, falta, aviso } = useMemo(() => {
    const { lista, cerca, suelto, corregida } = buscar(indice, q, { tope: TOPE, corte: CORTE })
    const pregunta = { id: 'pregunta', tipo: 'pregunta', nombre: w.preguntar, dice: t.buscarPeticion(q).split('\n\n')[0], peticion: t.buscarPeticion(q), boton: w.preguntarBoton }
    if (!lista.length || cerca) {
      // «Eso que hace»: todavía no ha dicho qué busca.
      if (noDiceNada(q)) return { fichas: [], falta: false, aviso: w.masPalabras }
      const algo = !suelto && lista.length > 0
      return { fichas: [pregunta, ...(algo ? lista.slice(0, 2).map((r) => fichaDe(r, lang, w)) : [])], falta: true, aviso: w.nada }
    }
    return {
      fichas: [...conLaQueSeVeDelante(lista.map((r) => fichaDe(r, lang, w))), pregunta],
      falta: false,
      aviso: corregida ? t.buscarCorregida(corregida) : w.sale,
    }
  }, [indice, q, lang, t, w])

  const [cual, setCual] = useState(() => recordado('pieza'))
  const antes = useRef(q)
  useEffect(() => {
    if (antes.current === q) return
    antes.current = q
    setCual(null)
  }, [q])
  useEffect(() => recordar('pieza', cual), [cual])

  // Con teclado, el botón pulsado se va con la pieza que cambia: el foco pasa a la que sale.
  const lugar = useRef(null)
  const elegir = (id, ev) => { setCual(id); if (!ev.detail) lugar.current.focus({ preventScroll: true }) }
  const x = fichas.find((f) => f.id === cual) ?? fichas[0]
  useEffect(() => { alContar(aviso) }, [aviso, alContar])

  // La que sale se pone en marcha sola: con un ejemplo, en seguida; escribiendo, cuando se para.
  useEffect(() => {
    if (x?.tipo === 'demo') acciones.tocar(x.id, true, enSeguida || cual ? 60 : 220)
  }, [x?.id, x?.tipo, acciones, enSeguida, cual])

  if (!x) return reposo
  const otras = fichas.filter((f) => f !== x)
  return (
    <Elegida ref={lugar} x={x} p={p} lang={lang} estado={estado} acciones={acciones}>
      {falta && x.id === 'pregunta' && <a href={FALTA + encodeURIComponent(q)} target="_blank" rel="noopener" className="boton-2">{t.buscarFalta}</a>}
      {otras.length > 0 && (
        <div className="el-otras">
          <p>{falta ? w.cerca : w.noEsEsto}</p>
          <ul>{otras.map((f) => <li key={f.id}><button type="button" className="boton-2" onClick={(ev) => elegir(f.id, ev)}>{f.nombre}</button></li>)}</ul>
        </div>
      )}
    </Elegida>
  )
}
