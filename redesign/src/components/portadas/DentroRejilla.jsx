import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import ConceptDemo from '../ConceptDemo'
import { Cerca, Consejos, Lenguaje, LogoVivo, Recursos, Rotulo, Skill } from './Trozos'
import { PORTADAS, entreComillas } from '../../data/portadas'
import { rutaDe } from '../../lib/rutas'
import { EN_DENTRO } from '../../lib/senaladas'
import { useEsOscuro } from '../../lib/tema'

// «Qué hay dentro» de la portada 3: seis casillas iguales y en cada una un trozo de verdad de su
// sección. Arriba las tres que se miran y debajo las tres que se leen, que miden lo mismo entre
// ellas. Abajo del todo, el logo.
const CodigoCasillas = lazy(() => import('../propios/CodigoCasillas'))

function Concepto({ lang }) {
  const { demo, ruta } = EN_DENTRO[lang].concepto
  const { concepto, pideConcepto } = PORTADAS[lang].senala
  return (
    <div className="d3-pieza">
      <Cerca className="tz-demo"><ConceptDemo nombre={demo} lang={lang} suelta /></Cerca>
      <div>
        <h4 className="font-semibold text-tinta text-pretty"><Link to={ruta} className="rotulo">{concepto}</Link></h4>
        <p className="mt-1.5 text-tinta-fuerte text-pretty">{entreComillas(pideConcepto, lang)}</p>
      </div>
    </div>
  )
}

function Componente({ lang }) {
  const { nombre, ruta, luego } = EN_DENTRO[lang].componente
  return (
    <div className="d3-pieza">
      <Cerca className="d3-casillas">
        <Suspense fallback={null}><CodigoCasillas valorInicial="246" rotulo={nombre} idioma={lang} /></Suspense>
      </Cerca>
      <div>
        <h4 className="font-semibold text-tinta text-pretty"><Link to={ruta} className="rotulo">{nombre}</Link></h4>
        <p className="mt-1.5 text-tinta-fuerte text-pretty">{luego}</p>
      </div>
    </div>
  )
}

const TROZO = {
  concepts: Concepto,
  components: Componente,
  resources: Recursos,
  skills: Skill,
  consejos: ({ lang }) => <Consejos lang={lang} cuantos={3} />,
  languages: Lenguaje,
}

export default function DentroRejilla({ t, lang }) {
  const p = PORTADAS[lang]
  const oscuro = useEsOscuro()
  return (
    <section className="d3">
      <h2 className="d3-titulo">{p.dentro.titulo}</h2>
      <p className="d3-bajada">{p.senala.dentro}</p>
      <div className="d3-rejilla">
        {Object.entries(TROZO).map(([seccion, Trozo]) => (
          <article key={seccion} className={`d3-casa d3-${seccion}`}>
            <Rotulo seccion={seccion} t={t} lang={lang} />
            <Trozo lang={lang} />
          </article>
        ))}
      </div>
      <div className="d3-cierre">
        <div>
          <p className="text-xl lg:text-2xl font-semibold leading-snug text-tinta text-balance">{p.cierre.frase}</p>
          <Link to={rutaDe('about', null, lang)} className="boton-2 mt-5">{p.cierre.boton}</Link>
        </div>
        <LogoVivo t={t} color={oscuro ? '#fafafa' : '#18181b'} className="d3-logo" />
      </div>
    </section>
  )
}
