import { Suspense, lazy, useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CodigoMarcado from '../CodigoMarcado'
import ConceptDemo from '../ConceptDemo'
import Texto from '../Texto'
import { TROZOS } from '../../lib/trozos'
import { rutaDe } from '../../lib/rutas'
import { PORTADAS, entreComillas } from '../../data/portadas'
import '../consejos.css'
import './trozos.css'

// Un trozo de verdad de cada sección, para «Qué hay dentro». Aquí está solo la pieza: cada
// portada decide dónde la pone y con qué tamaño.
//
// Todas están quietas hasta que se tocan. Lo que se dice de cada una sale del catálogo
// (`lib/trozos.js`), y las cuatro fotos son las mismas de la sección Recursos.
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

// El nombre de la sección, que es el enlace, y para qué sirve en una frase.
export function Rotulo({ seccion, t, lang, className = '' }) {
  return (
    <header className={className}>
      <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
        <Link to={rutaDe(seccion, null, lang)} className="rotulo">
          {seccion === 'concepts' ? t.conceptos : t.nav[seccion]}
        </Link>
      </h3>
      <p className="mt-1.5 text-tinta-fuerte text-pretty max-w-[44ch]">{PORTADAS[lang].dentro[seccion]}</p>
    </header>
  )
}

export function Concepto({ lang }) {
  const x = TROZOS[lang].concepto
  return (
    <div className="tz-concepto">
      <Cerca className="tz-demo"><ConceptDemo nombre={x.clave} lang={lang} suelta /></Cerca>
      <div className="tz-nombre">
        <h4 className="font-semibold text-tinta">
          <Link to={rutaDe('concepts', x.slug, lang)} className="rotulo">{PORTADAS[lang].dentro.seLlama(x.nombre)}</Link>
        </h4>
        <p className="text-tinta-fuerte text-pretty">{entreComillas(x.peticion, lang)}</p>
      </div>
    </div>
  )
}

export function Skill({ lang, cuantos = 3 }) {
  const x = TROZOS[lang].skill
  return (
    <div className="tz-skill">
      <p className="font-mono text-tinta break-words"><span className="text-tinta-suave select-none">&gt; </span>{x.escribes}</p>
      <ol>
        {x.contesta.slice(0, cuantos).map((r, i) => {
          // De cada fallo, lo que pasa: el arreglo entero se lee en la ficha.
          const [que] = r.split(/\. (?=[A-ZÁÉÍÓÚ`*])/)
          return (
            <li key={r}>
              <span className="tabular-nums font-semibold text-tinta">{i + 1}.</span>
              <span><Texto texto={`${que.replace(/\.$/, '')}.`} /></span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function Componente({ lang }) {
  return (
    <Cerca className="tz-componente">
      <Suspense fallback={null}>
        <AcordeonFaq items={PORTADAS[lang].preguntas} abiertaAlEmpezar={0} style={{ height: '100%' }} />
      </Suspense>
    </Cerca>
  )
}

export function Lenguaje({ lang }) {
  const x = TROZOS[lang].lenguaje
  return (
    <div className="tz-lenguaje">
      <h4>
        <Link to={rutaDe('languages', x.slug, lang)} className="rotulo font-semibold text-tinta">{x.nombre}</Link>
        <span className="text-tinta-fuerte">: {x.sirve.charAt(0).toLowerCase() + x.sirve.slice(1)}</span>
      </h4>
      <CodigoMarcado {...x.codigo} />
      <p className="text-tinta text-pretty"><Texto texto={x.revisa} /></p>
    </div>
  )
}

export function Recursos({ lang }) {
  return (
    <div className="tz-webs">
      {TROZOS[lang].recursos.map((w) => (
        <a key={w.nombre} href={w.url} target="_blank" rel="noopener">
          <img src={fotoDe(w.nombre)} alt="" width="640" height="400" loading="lazy" decoding="async" />
          <span className="block mt-2 text-sm text-tinta-fuerte"><b className="font-semibold text-tinta">{w.nombre}.</b> {w.que}</span>
        </a>
      ))}
    </div>
  )
}

export function Consejos({ lang, cuantos }) {
  return (
    <div className="tz-notas">
      {TROZOS[lang].consejos.slice(0, cuantos).map((c) => (
        <p key={c.id} className="cj-nota" data-grupo={c.grupo}><span><Texto texto={c.texto} /></span></p>
      ))}
    </div>
  )
}

// El logo, que es lo único que se mueve solo en toda la portada.
export function LogoVivo({ t, color, className }) {
  return (
    <Cerca className={className} margen="200px">
      <Suspense fallback={null}><LogoAscii color={color} t={t} /></Suspense>
    </Cerca>
  )
}
