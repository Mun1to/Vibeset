import { Suspense, lazy, useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CodigoMarcado from '../CodigoMarcado'
import ConceptDemo from '../ConceptDemo'
import Texto from '../Texto'
import { TROZOS } from '../../lib/trozos'
import { rutaDe } from '../../lib/rutas'
import { useEsOscuro } from '../../lib/tema'
import { PORTADAS } from '../../data/portadas'
import '../consejos.css'
import './trozos.css'

// Un trozo de verdad de cada sección, para «Qué hay dentro». Aquí está solo la pieza, que
// llena el sitio que le den: cada portada decide dónde la pone y con qué tamaño.
//
// Todas están quietas hasta que se tocan. Lo que dicen sale del catálogo (`lib/trozos.js`), y
// las cuatro fotos son las mismas de la sección Recursos.
const FOTOS = import.meta.glob(
  '../../assets/recursos/{mdn-web-docs,realtime-colors,lucide,hyperui}.webp',
  { eager: true, query: '?url&no-inline', import: 'default' },
)
const fotoDe = (nombre) => FOTOS[`../../assets/recursos/${nombre.toLowerCase().replace(/\W+/g, '-')}.webp`]

const AcordeonFaq = lazy(() => import('../propios/AcordeonFaq'))
const LogoAscii = lazy(() => import('../LogoAscii'))

// Lo que pesa llega cuando la sección se acerca a la pantalla, no con la portada.
export function Cerca({ children, className, margen = '300px' }) {
  const [cerca, setCerca] = useState(false)
  const vigia = useRef(null)
  const observar = useCallback((el) => {
    vigia.current?.disconnect()
    if (!el) return
    vigia.current = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setCerca(true); vigia.current.disconnect() } }, { rootMargin: margen })
    vigia.current.observe(el)
  }, [margen])
  return <div ref={observar} className={className}>{cerca && children}</div>
}

// El nombre de la sección, que es el enlace, y para qué sirve en una línea.
export function Rotulo({ seccion, t, lang }) {
  return (
    <header className="rotulo">
      <h3><Link to={rutaDe(seccion, null, lang)}>{seccion === 'concepts' ? t.conceptos : t.nav[seccion]}</Link></h3>
      <p>{PORTADAS[lang].dentro[seccion]}</p>
    </header>
  )
}

export const Concepto = ({ lang }) => (
  <Cerca className="tz tz-demo"><ConceptDemo nombre={TROZOS[lang].concepto} lang={lang} suelta /></Cerca>
)

export const Componente = ({ lang }) => (
  <Cerca className="tz tz-componente">
    <Suspense fallback={null}><AcordeonFaq items={PORTADAS[lang].preguntas.slice(0, 3)} abiertaAlEmpezar={0} style={{ height: '100%' }} /></Suspense>
  </Cerca>
)

export function Skill({ lang }) {
  const x = TROZOS[lang].skill
  return (
    <div className="tz tz-skill">
      <p className="font-mono">{x.escribes}</p>
      <p><Texto texto={x.encontro} /></p>
    </div>
  )
}

export const Lenguaje = ({ lang }) => <div className="tz tz-lenguaje"><CodigoMarcado {...TROZOS[lang].codigo} /></div>

export const Recursos = ({ lang }) => (
  <div className="tz tz-webs">
    {TROZOS[lang].recursos.map((w) => (
      <a key={w.nombre} href={w.url} target="_blank" rel="noopener" aria-label={w.nombre}>
        <img src={fotoDe(w.nombre)} alt="" width="640" height="400" loading="lazy" decoding="async" />
      </a>
    ))}
  </div>
)

export function Consejo({ lang }) {
  const c = TROZOS[lang].consejo
  return <p className="tz cj-nota tz-nota" data-grupo={c.grupo}><span><Texto texto={c.texto} /></span></p>
}

// El final de las tres: el logo, que es lo único que se mueve solo en toda la portada, y quién
// está detrás.
export function Cierre({ t, lang }) {
  const p = PORTADAS[lang]
  const oscuro = useEsOscuro()
  return (
    <div className="cierre">
      <Cerca className="cierre-logo" margen="200px">
        <Suspense fallback={null}><LogoAscii color={oscuro ? '#fafafa' : '#18181b'} t={t} /></Suspense>
      </Cerca>
      <div>
        <p>{p.cierre.frase}</p>
        <Link to={rutaDe('about', null, lang)} className="boton-2">{p.cierre.boton}</Link>
      </div>
    </div>
  )
}
