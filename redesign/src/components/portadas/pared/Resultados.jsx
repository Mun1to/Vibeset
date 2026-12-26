import { useEffect, useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import Mejor from './Mejor'
import Pieza from './Pieza'
import { buscar, construirIndice } from '../../../data/buscador'
import { SKILL_ITEMS, skillPeticion } from '../../../data/skills'
import { useCopiar } from '../../../lib/copiar'
import { noDiceNada } from '../../../lib/palabras'
import { piezaDe } from '../../../lib/piezas'
import { slugNombre } from '../../../lib/rutas'

// La pared cuando se ha escrito algo: se queda con lo que sirve, y lo que mejor responde va
// a todo lo ancho y ya en marcha. Se carga aparte, porque para buscar en todo hay que traer
// todo.
const FOTOS = import.meta.glob('../../../assets/piezas/{es,en}/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const WEBS = import.meta.glob('../../../assets/recursos/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })

const FALTA = 'https://github.com/Mun1to/Vibeset/issues/new?template=falta.yml&que='

// La mejor y dos renglones más. Y de lo que se parece a la mejor menos de la mitad, nada: al
// lado de lo que se ha pedido, eso no acompaña, estorba.
const TOPE = 9
const CORTE = 0.5

function fichaDe(r, lang, w) {
  if (r.seccion === 'components' || r.seccion === 'concepts') {
    const x = piezaDe(r.seccion, r.clave, lang)
    return { ...x, foto: FOTOS[`../../../assets/piezas/${lang}/${x.id}.webp`] }
  }
  const x = { id: `${r.seccion}-${r.clave}`, seccion: r.seccion, tipo: 'texto', nombre: r.titulo, que: r.sub, ruta: r.ruta, url: r.url }
  if (r.seccion === 'resources') {
    const foto = WEBS[`../../../assets/recursos/${slugNombre(r.clave)}.webp`]
    return { ...x, clase: w.tipos.resources, ...(foto && { tipo: 'web', foto }) }
  }
  if (r.seccion === 'skills') {
    return { ...x, clase: w.tipos.skills, peticion: skillPeticion(SKILL_ITEMS.find((s) => s.key === r.clave), lang) }
  }
  if (r.seccion === 'consejos') return { ...x, nombre: w.tipos.consejos, que: r.titulo, clase: r.sub }
  return { ...x, clase: r.clave.includes('#') ? w.tipos.palabra : w.tipos[r.seccion] }
}

// El sitio grande es para algo que se ve: si lo mejor es un texto y una de las dos que le
// siguen se ve, esa pasa delante.
function conLaQueSeVeDelante(fichas) {
  const i = fichas.slice(0, 3).findIndex((x) => x.tipo === 'demo')
  return i > 0 ? [fichas[i], ...fichas.filter((x) => x !== fichas[i])] : fichas
}

// Lo que ocupa la última casilla para que el último renglón acabe en línea recta.
const hueco = (n, columnas) => columnas - (n % columnas)

// Lo que se ha escrito, convertido en una pregunta para el agente. Cierra los resultados por
// si no es ninguno, y cuando de eso no hay nada es la respuesta, así que va delante. Ocupa las
// casillas que sobran, así que con ella no queda ningún hueco.
function Preguntar({ q, t, p, titulo, primera, n }) {
  const w = p.pared
  const [estado, copiar] = useCopiar()
  const [copiado, setCopiado] = useState(false)
  useEffect(() => setCopiado(false), [q])

  return (
    <aside
      className={`pregunta ${hueco(n, 4) > 2 ? 'pregunta-larga' : ''}`}
      style={{ '--c4': hueco(n, 4), '--c2': hueco(n, 2) }}
    >
      <div>
        <p className="pregunta-titulo">{titulo}</p>
        <p role="status">
          {estado === 'fallo' ? t.buscarNoCopia : copiado ? `${p.copia.agenteCopiado}. ${p.copia.agenteDonde}` : w.preguntarSub}
        </p>
      </div>
      <div className="pregunta-botones">
        <button
          type="button"
          className={primera ? 'mejor-boton' : 'boton-2'}
          onClick={async () => { if (await copiar(t.buscarPeticion(q))) setCopiado(true) }}
        >
          {copiado ? <Check key={estado} size={18} className="shrink-0 brinca" /> : <Copy size={18} className="shrink-0" />}
          {copiado ? p.copia.agenteCopiado : w.preguntarBoton}
        </button>
        {primera && <a href={FALTA + encodeURIComponent(q)} target="_blank" rel="noopener" className="boton-2">{t.buscarFalta}</a>}
      </div>
    </aside>
  )
}

export default function Resultados({ q, t, p, lang, estado, acciones, enSeguida, traer, alContar, children }) {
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
      aviso: corregida ? t.buscarCorregida(corregida) : t.buscarCuantos(lista.length),
    }
  }, [indice, q, lang, t, w])

  const mejor = falta ? null : fichas[0]
  const otras = falta ? fichas : fichas.slice(1)
  const comun = { p, lang, estado, acciones }

  useEffect(() => { alContar(aviso) }, [aviso, alContar])

  // La mejor se pone en marcha sola: con un ejemplo, en seguida; escribiendo, cuando se para.
  useEffect(() => {
    if (mejor?.tipo === 'demo') acciones.tocar(mejor.id, true, enSeguida ? 60 : 220)
  }, [mejor?.id, mejor?.tipo, acciones, enSeguida])

  return (
    <>
      {(mejor || falta) && (
        <div className="resultados">
          {mejor && <Mejor key={mejor.id} x={mejor} {...comun} traer={enSeguida ? traer : null} />}
          <div className="pared">
            {falta && <Preguntar q={q} t={t} p={p} titulo={w.preguntar} n={otras.length} primera />}
            {otras.map((x) => <Pieza key={x.id} {...comun} x={x} className="pz-fila" />)}
            {mejor && <Preguntar q={q} t={t} p={p} titulo={w.noEsEsto} n={otras.length} />}
          </div>
        </div>
      )}
      {!fichas.length && children}
    </>
  )
}
