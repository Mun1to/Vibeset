import { useEffect, useMemo } from 'react'
import Pieza, { Llevar } from './Pieza'
import { buscar, construirIndice } from '../../../data/buscador'
import { SKILL_ITEMS, skillPeticion } from '../../../data/skills'
import { piezaDe } from '../../../lib/piezas'
import { slugNombre } from '../../../lib/rutas'
import { useVentana } from '../../../lib/ventana'
import { PORTADAS } from '../../../data/portadas'

// La pared cuando se ha escrito algo: se queda con lo que sirve, y lo que mejor responde va
// en grande y ya en marcha. Se carga aparte, porque para buscar en todo hay que traer todo.
const FOTOS = import.meta.glob('../../../assets/piezas/{es,en}/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const WEBS = import.meta.glob('../../../assets/recursos/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })

const FALTA = 'https://github.com/Mun1to/Vibeset/issues/new?template=falta.yml&que='
const TOPE = 8

function fichaDe(r, lang) {
  if (r.seccion === 'components' || r.seccion === 'concepts') {
    const x = piezaDe(r.seccion, r.clave, lang)
    return { ...x, foto: FOTOS[`../../../assets/piezas/${lang}/${x.id}.webp`] }
  }
  const x = { id: `${r.seccion}-${r.clave}`, seccion: r.seccion, tipo: 'texto', nombre: r.titulo, que: r.sub, ruta: r.ruta, url: r.url }
  if (r.seccion === 'resources') return { ...x, tipo: 'web', foto: WEBS[`../../../assets/recursos/${slugNombre(r.clave)}.webp`] }
  if (r.seccion === 'skills') return { ...x, peticion: skillPeticion(SKILL_ITEMS.find((s) => s.key === r.clave), lang) }
  if (r.seccion === 'consejos') return { ...x, nombre: PORTADAS[lang].pared.consejo, que: r.titulo }
  return x
}

// El sitio grande es para algo que se ve: si lo mejor es un texto y una de las dos que le
// siguen se ve, esa pasa delante.
function conLaQueSeVeDelante(fichas) {
  const i = fichas.slice(0, 3).findIndex((x) => x.tipo === 'demo')
  return i > 0 ? [fichas[i], ...fichas.filter((x) => x !== fichas[i])] : fichas
}

// Cuánto ocupa la última casilla para que la pared acabe siempre en línea recta, en cuatro
// columnas y en dos. La primera se lleva cuatro sitios si se ve y dos si es texto, y cuando
// son dos y se ven, la segunda sale igual de grande.
function huecos(n, seVe, dosGrandes) {
  const c2 = n % 2 || !n ? 2 : 1
  if (!n || dosGrandes) return { c4: 4, f4: 1, c2 }
  if (seVe && n < 3) return { c4: 2, f4: n === 1 ? 2 : 1, c2 }
  return { c4: seVe && n < 5 ? 5 - n : 4 - (((seVe ? 4 : 2) + n - 1) % 4), f4: 1, c2 }
}

export default function Resultados({ q, t, p, lang, estado, acciones, enSeguida, alContar, children }) {
  const w = p.pared
  const v = useVentana()
  const indice = useMemo(() => construirIndice(lang), [lang])
  const { fichas, aviso } = useMemo(() => {
    const { lista, cerca, corregida } = buscar(indice, q, { tope: TOPE })
    return {
      fichas: conLaQueSeVeDelante(lista.map((r) => fichaDe(r, lang))),
      aviso: !lista.length ? t.buscarNada
        : cerca ? t.buscarCerca(corregida)
          : corregida ? t.buscarCorregida(corregida) : t.buscarCuantos(lista.length),
    }
  }, [indice, q, lang, t])

  const [mejor, ...otras] = fichas
  const seVe = mejor?.tipo === 'demo'
  const n = fichas.length

  useEffect(() => { alContar(aviso) }, [aviso, alContar])

  // La mejor se pone en marcha sola: con un ejemplo, en seguida; escribiendo, cuando se para.
  useEffect(() => {
    if (mejor?.tipo === 'demo') acciones.tocar(mejor.id, !mejor.rueda, enSeguida ? 120 : 500)
  }, [mejor?.id, mejor?.tipo, mejor?.rueda, acciones, enSeguida])

  const dosGrandes = seVe && n === 2 && otras[0].tipo !== 'texto'
  const { c4, f4, c2 } = huecos(n, seVe, dosGrandes)
  const comun = { p, lang, estado, acciones, etiqueta: w.copiar, conFrase: true }
  // En grande, un componente se enseña como en su ficha y a su tamaño. En un móvil no cabe.
  const entera = v.w >= 640 && mejor?.seccion === 'components'

  return (
    <>
      <div className="pared pared-suya">
        {mejor && (
          <Pieza
            {...comun}
            x={entera ? { ...mejor, entera: true, ancho: null } : mejor}
            foto={mejor.foto}
            amplia
            traer={enSeguida}
            className={seVe ? 'pz-grande pz-primera' : 'pz-ancha pz-primera'}
          />
        )}
        {otras.map((x) => (
          <Pieza key={x.id} {...comun} x={x} foto={x.foto} className={`pz-fila ${dosGrandes ? 'pz-grande' : seVe && n === 2 ? 'pz-ancha' : ''}`} />
        ))}
        <aside
          className={`pz-otra ${c4 > 1 && f4 === 1 ? 'pz-otra-larga' : ''}`}
          style={{ '--c4': c4, '--f4': f4, '--c2': c2 }}
        >
          <div>
            <p className="pz-otra-titulo">{n ? w.noEsEsto : w.preguntar}</p>
            <p className="pz-que">{w.preguntarSub}</p>
          </div>
          <Llevar p={p} etiqueta={w.preguntarBoton} texto={t.buscarPeticion(q)} />
          {!n && <a href={FALTA + encodeURIComponent(q)} target="_blank" rel="noopener" className="boton-2">{t.buscarFalta}</a>}
        </aside>
      </div>
      {!n && children}
    </>
  )
}
