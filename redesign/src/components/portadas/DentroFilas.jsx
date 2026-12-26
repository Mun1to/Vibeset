import { Link } from 'react-router-dom'
import { Consejos, Lenguaje, Recursos, Rotulo, Skill } from './Trozos'
import { PORTADAS } from '../../data/portadas'
import { ASOMA } from '../../lib/pared'
import { rutaDe } from '../../lib/rutas'

// «Qué hay dentro» de la portada 1: un renglón por sección, de borde a borde, con su nombre a
// la izquierda y a la derecha lo que hay dentro, en fila.
const FOTOS = import.meta.glob(
  '../../assets/piezas/{es,en}/{concepts-parallax,concepts-glassmorphism,concepts-aurora-mesh-gradient,concepts-cursor-blend,components-haz-laser,components-carta-metal,components-menu-ramas,components-chroma-glow}.webp',
  { eager: true, query: '?url&no-inline', import: 'default' },
)

function Fotos({ seccion, lang }) {
  return (
    <div className="d1-fotos">
      {ASOMA[lang][seccion].map((x) => (
        <Link key={x.id} to={x.ruta}>
          <img src={FOTOS[`../../assets/piezas/${lang}/${x.id}.webp`]} alt="" width="720" height="450" loading="lazy" decoding="async" />
          <span>{x.nombre}</span>
        </Link>
      ))}
    </div>
  )
}

const TROZO = {
  concepts: ({ lang }) => <Fotos seccion="concepts" lang={lang} />,
  components: ({ lang }) => <Fotos seccion="components" lang={lang} />,
  skills: Skill,
  resources: Recursos,
  consejos: Consejos,
  languages: Lenguaje,
}

export default function DentroFilas({ t, lang }) {
  const p = PORTADAS[lang]
  return (
    <section className="d1">
      <h2 className="d1-titulo">{p.dentro.titulo}</h2>
      {Object.entries(TROZO).map(([seccion, Trozo]) => (
        <article key={seccion} className={`d1-fila d1-${seccion}`}>
          <Rotulo seccion={seccion} t={t} lang={lang} />
          <Trozo lang={lang} />
        </article>
      ))}
      <div className="d1-cierre">
        <p className="text-xl lg:text-2xl font-semibold leading-snug text-tinta text-balance">{p.cierre.frase}</p>
        <Link to={rutaDe('about', null, lang)} className="boton-2">{p.cierre.boton}</Link>
      </div>
    </section>
  )
}
