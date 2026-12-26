import { Suspense, lazy, useState } from 'react'
import { Link } from 'react-router-dom'
import ConceptDemo from '../ConceptDemo'
import Revisada from '../skill/Revisada'
import { useSenalar } from './senala/senalar'
import { Cerca, Consejos, Lenguaje, Recursos, Skill } from './Trozos'
import { PORTADAS, entreComillas } from '../../data/portadas'
import { rutaDe } from '../../lib/rutas'
import { EN_DENTRO } from '../../lib/senaladas'
import { TROZOS } from '../../lib/trozos'
import { useVentana } from '../../lib/ventana'

// «Qué hay dentro» de la portada 3: seis nombres a la izquierda y, al señalar uno, su trozo de
// verdad a la derecha. En el teléfono cada nombre se abre debajo.
const CodigoCasillas = lazy(() => import('../propios/CodigoCasillas'))

function Pieza({ ruta, nombre, texto, children }) {
  return (
    <div className="tz-concepto">
      {children}
      <div className="tz-nombre">
        <h4 className="font-semibold text-tinta text-pretty"><Link to={ruta} className="rotulo">{nombre}</Link></h4>
        <p className="text-tinta-fuerte text-pretty">{texto}</p>
      </div>
    </div>
  )
}

function Concepto({ lang }) {
  const { demo, ruta, peticion } = EN_DENTRO[lang].concepto
  return (
    <Pieza ruta={ruta} nombre={PORTADAS[lang].senala.concepto} texto={entreComillas(peticion, lang)}>
      <Cerca className="tz-demo"><ConceptDemo nombre={demo} lang={lang} suelta /></Cerca>
    </Pieza>
  )
}

function Componente({ lang }) {
  const { nombre, ruta, que } = EN_DENTRO[lang].componente
  return (
    <Pieza ruta={ruta} nombre={nombre} texto={que}>
      <Cerca className="d3-pieza"><Suspense fallback={null}><CodigoCasillas valorInicial="246" rotulo={nombre} idioma={lang} /></Suspense></Cerca>
    </Pieza>
  )
}

// La respuesta de la skill y, donde cabe, la página que revisó con cada fallo señalado.
function Revision({ lang }) {
  const { w } = useVentana()
  const { revisada, cota } = PORTADAS[lang].dentro
  return (
    <div className="d3-revision">
      <Skill lang={lang} />
      {w >= 1280 && (
        <Revisada ejemplo={TROZOS[lang].skill} lang={lang} escala={w < 1600 ? 0.74 : 0.84} tope={320} titulo={revisada} cota={cota} />
      )}
    </div>
  )
}

const TROZO = {
  concepts: Concepto,
  components: Componente,
  skills: Revision,
  resources: Recursos,
  consejos: Consejos,
  languages: Lenguaje,
}

export default function DentroIndice({ t, lang }) {
  const p = PORTADAS[lang]
  const ancho = useVentana().w >= 1024
  const [abierta, setAbierta] = useState('concepts')
  const senalar = useSenalar(setAbierta)

  return (
    <section className="d3">
      <h2 className="d3-titulo">{p.dentro.titulo}</h2>
      <p className="d3-bajada">{p.senala.dentro}</p>
      <div className="d3-indice">
        {Object.entries(TROZO).map(([seccion, Trozo]) => {
          const nombre = seccion === 'concepts' ? t.conceptos : t.nav[seccion]
          const suya = abierta === seccion
          return (
            <article key={seccion} className="d3-seccion">
              <h3 className="d3-nombre">
                <button
                  type="button"
                  aria-expanded={suya}
                  onPointerMove={(e) => senalar.mover(seccion, e)}
                  onPointerLeave={senalar.salir}
                  onClick={() => senalar.fijar(suya && !ancho ? null : seccion)}
                >
                  {nombre}
                  <span aria-hidden="true" className={`cruz-abrir lg:hidden ${suya ? 'abierta' : ''}`} />
                </button>
              </h3>
              {suya && (
                <div className={`d3-trozo d3-${seccion}`}>
                  <div>
                    <p className="d3-para">{p.dentro[seccion]}</p>
                    <Trozo lang={lang} />
                    <Link to={rutaDe(seccion, null, lang)} className="boton-2 justify-self-start">{p.dentro.abrir(nombre)}</Link>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
      <div className="d3-cierre">
        <p className="text-xl lg:text-2xl font-semibold leading-snug text-tinta text-balance">{p.cierre.frase}</p>
        <Link to={rutaDe('about', null, lang)} className="boton-2">{p.cierre.boton}</Link>
      </div>
    </section>
  )
}
