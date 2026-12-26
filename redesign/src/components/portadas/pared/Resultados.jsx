import { useEffect, useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import Casilla from './Casilla'
import { buscar, construirIndice } from '../../../data/buscador'
import { SKILL_ITEMS, skillPeticion } from '../../../data/skills'
import { useCopiar } from '../../../lib/copiar'
import { noDiceNada } from '../../../lib/palabras'
import { piezaDe } from '../../../lib/piezas'
import { slugNombre } from '../../../lib/rutas'

// La pared cuando se ha escrito algo: las tres casillas que mejor lo responden, la primera en
// la ancha y ya en marcha, y en lo que quede, la pregunta para el agente por si no es ninguna.
// Se carga aparte, porque para buscar en todo hay que traer todo.
const FOTOS = import.meta.glob('../../../assets/piezas/{es,en}/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const WEBS = import.meta.glob('../../../assets/recursos/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })

const FALTA = 'https://github.com/Mun1to/Vibeset/issues/new?template=falta.yml&que='

const TOPE = 3
// De lo que se parece a la mejor menos de la mitad, nada: no acompaña, estorba.
const CORTE = 0.5
// Dónde va cada una según cuántas salgan, y al final la pregunta. Si solo sale una, se queda
// la columna entera.
const SITIOS = [['abd', 'c'], ['c', 'a', 'bd'], ['c', 'a', 'b', 'd']]

function fichaDe(r, lang, w) {
  if (r.seccion === 'components' || r.seccion === 'concepts') {
    const x = piezaDe(r.seccion, r.clave, lang)
    return { ...x, foto: FOTOS[`../../../assets/piezas/${lang}/${x.id}.webp`] }
  }
  const x = { id: `${r.seccion}-${r.clave}`, seccion: r.seccion, tipo: 'texto', nombre: r.titulo, ruta: r.ruta, url: r.url }
  if (r.seccion === 'resources') {
    const foto = WEBS[`../../../assets/recursos/${slugNombre(r.clave)}.webp`]
    return { ...x, clase: w.tipos.resources, ...(foto && { tipo: 'web', foto }) }
  }
  if (r.seccion === 'skills') {
    return { ...x, clase: w.tipos.skills, peticion: skillPeticion(SKILL_ITEMS.find((s) => s.key === r.clave), lang) }
  }
  if (r.seccion === 'consejos') return { ...x, clase: w.tipos.consejos }
  return { ...x, clase: r.clave.includes('#') ? w.tipos.palabra : w.tipos[r.seccion] }
}

// La casilla ancha es para algo que se ve: si lo mejor es un texto y una de las que le siguen
// se ve, esa pasa delante.
function conLaQueSeVeDelante(fichas) {
  const i = fichas.findIndex((x) => x.tipo === 'demo')
  return i > 0 ? [fichas[i], ...fichas.filter((x) => x !== fichas[i])] : fichas
}

// Lo que se ha escrito, convertido en una pregunta para el agente. Ocupa las casillas que
// sobran, así que con ella no queda ningún hueco.
function Preguntar({ q, t, p, titulo, sitio, falta }) {
  const w = p.pared
  const [estado, copiar] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  useEffect(() => setCopiado(false), [q])

  return (
    <aside className={`cs cs-pregunta cs-${sitio}`}>
      <p role="status">{estado === 'fallo' ? t.buscarNoCopia : copiado ? `${p.copia.agenteCopiado}. ${p.copia.agenteDonde}` : titulo}</p>
      <div>
        <button type="button" className="cs-copiar" onClick={async () => { if (await copiar(t.buscarPeticion(q))) setCopiado(true) }}>
          {copiado ? <Check key={estado} size={18} className="brinca" /> : <Copy size={18} />}
          {w.preguntarBoton}
        </button>
        {falta && <a href={FALTA + encodeURIComponent(q)} target="_blank" rel="noopener" className="boton-2">{t.buscarFalta}</a>}
      </div>
    </aside>
  )
}

export default function Resultados({ q, t, p, lang, estado, acciones, enSeguida, alContar, pared }) {
  const w = p.pared
  const indice = useMemo(() => construirIndice(lang), [lang])
  const { fichas, falta, aviso } = useMemo(() => {
    const { lista, cerca, suelto, corregida } = buscar(indice, q, { tope: TOPE, corte: CORTE })
    if (!lista.length || cerca) {
      // «Eso que hace»: todavía no ha dicho qué busca.
      if (noDiceNada(q)) return { fichas: [], falta: false, aviso: w.masPalabras }
      const algo = !suelto && lista.length > 0
      return { fichas: algo ? lista.slice(0, 2).map((r) => fichaDe(r, lang, w)) : [], falta: true, aviso: algo ? w.parecido : w.nada }
    }
    return {
      fichas: conLaQueSeVeDelante(lista.map((r) => fichaDe(r, lang, w))),
      falta: false,
      aviso: corregida ? t.buscarCorregida(corregida) : w.salen(lista.length),
    }
  }, [indice, q, lang, t, w])

  const mejor = falta ? null : fichas[0]
  useEffect(() => { alContar(aviso) }, [aviso, alContar])

  // La mejor se pone en marcha sola: con un ejemplo, en seguida; escribiendo, cuando se para.
  useEffect(() => {
    if (mejor?.tipo === 'demo') acciones.tocar(mejor.id, true, enSeguida ? 60 : 220)
  }, [mejor?.id, mejor?.tipo, acciones, enSeguida])

  if (!fichas.length && !falta) return pared
  const comun = { p, lang, estado, acciones, conNombre: true }
  // De eso no hay nada: la pregunta va en la ancha, y al lado, lo más parecido o la pared.
  if (falta) {
    return (
      <>
        <Preguntar q={q} t={t} p={p} titulo={w.preguntar} sitio="c" falta />
        {fichas.map((x, i) => <Casilla key={x.id} {...comun} x={x} sitio={'ab'[i]} />)}
        {pared.slice(1 + fichas.length)}
      </>
    )
  }
  const sitios = SITIOS[fichas.length - 1]
  return (
    <>
      {fichas.map((x, i) => <Casilla key={x.id} {...comun} x={x} sitio={sitios[i]} />)}
      <Preguntar q={q} t={t} p={p} titulo={w.noEsEsto} sitio={sitios.at(-1)} />
    </>
  )
}
