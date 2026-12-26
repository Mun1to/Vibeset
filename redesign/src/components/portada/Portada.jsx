import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, Braces, Lightbulb, Sparkles, Terminal, Wrench } from 'lucide-react'
import LogoAscii from '../LogoAscii'
import CopiarAgente from '../CopiarAgente'
import { DEMOS_PROPIOS } from '../propios/demos'
import { VITRINA, LENGUAJES } from '../../lib/vitrina'
import { PORTADA } from '../../data/portada'
import { TEXTOS } from '../../data/i18nDentro'
import { rutaDe } from '../../lib/rutas'
import { useEsOscuro } from '../../lib/tema'
import { avisarPuerta } from '../../lib/puerta'
import Cinta from './Cinta'
import './portada.css'

const Comparador = lazy(() => import('./Comparador'))
const PIEZAS = import.meta.glob('../../assets/piezas/{es,en}/{components-galeria-paneles,components-haz-laser,components-tarjeta-holo,concepts-aurora-mesh-gradient}.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const WEBS = import.meta.glob('../../assets/recursos/{gsap,lucide,coolors,shadcn-ui}.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const foto = (lang, n) => PIEZAS[`../../assets/piezas/${lang}/${n}.webp`]

// Lo de debajo se monta al acercarse: la primera pantalla no paga lo que no se ve.
function Cerca({ children, className }) {
  const caja = useRef(null)
  const [cerca, setCerca] = useState(false)
  useEffect(() => {
    const ojo = new IntersectionObserver((v) => { if (v.at(-1).isIntersecting) { setCerca(true); ojo.disconnect() } }, { rootMargin: '500px' })
    ojo.observe(caja.current)
    return () => ojo.disconnect()
  }, [])
  return <div ref={caja} className={className}>{cerca && <Suspense fallback={null}>{children}</Suspense>}</div>
}

// La ventana con el producto de verdad: se cambia de pieza, se toca y se copia.
function Vitrina({ p, lang, t }) {
  const [cual, setCual] = useState(0)
  const { piezas } = VITRINA[lang]
  const x = piezas[cual]
  const Demo = DEMOS_PROPIOS[x.clave]
  return (
    <div className="po-ventana">
      <div className="po-pestanas" role="group" aria-label={p.ventana}>
        {piezas.map((z, i) => (
          <button key={z.clave} type="button" aria-pressed={i === cual} onClick={() => setCual(i)}>{z.nombre}</button>
        ))}
      </div>
      <div className="po-escena" data-demo>
        <Suspense fallback={null}><Demo key={x.clave} values={x.valores} lang={lang} t={t} /></Suspense>
      </div>
      <div className="po-pie">
        <p><b>{x.nombre}.</b> {x.que}</p>
        <CopiarAgente key={x.clave} t={t} texto={x.peticion} etiqueta={p.copiar} clase="boton-1" className="justify-end">
          <Link to={x.ruta} className="boton-2">{p.ficha}</Link>
        </CopiarAgente>
      </div>
    </div>
  )
}

export default function Portada({ t, lang, totals }) {
  const p = PORTADA[lang]
  const oscuro = useEsOscuro()
  const dentro = { ...t, ...TEXTOS[lang] }
  const { skill, consejo } = VITRINA[lang]
  // Mientras se ve el botón grande, el de la barra no sale.
  const grande = useRef(null)
  useEffect(() => {
    const ojo = new IntersectionObserver((v) => avisarPuerta(v.at(-1).isIntersecting))
    ojo.observe(grande.current)
    return () => { ojo.disconnect(); avisarPuerta(false) }
  }, [])

  const Tarjeta = ({ de, n, Icono, clase = '', children }) => (
    <Link to={rutaDe(de, null, lang)} className={`po-tarjeta ${clase}`}>
      <div className="po-rotulo">
        <Icono size={22} aria-hidden="true" />
        <h3>{t.nav[de]}</h3><span>{n}</span>
        <ArrowRight size={18} aria-hidden="true" className="po-flecha" />
      </div>
      <p>{p.secciones[de]}</p>
      {children}
    </Link>
  )

  return (
    <div className="po">
      <section className="po-hero">
        <div className="po-cabeza">
          <div>
            <h1>{p.titulo.map((l) => <span key={l}>{l} </span>)}</h1>
            <p className="po-sub">{p.sub}</p>
            <div ref={grande} className="po-botones">
              <Link to={rutaDe('guia', 'first-link', lang)} className="boton-1">{p.empezar}</Link>
              <Link to={rutaDe('components', null, lang)} className="boton-2">{p.ver}</Link>
            </div>
            <p className="po-promesa">{p.promesa}</p>
          </div>
          <div className="po-logo"><LogoAscii color={oscuro ? '#fafafa' : '#18181b'} t={t} /></div>
        </div>
        <Vitrina p={p} lang={lang} t={dentro} />
      </section>

      <section className="po-lamina po-azul">
        <div className="po-igual">
          <div>
            <h2>{p.igual.map((l) => <span key={l}>{l} </span>)}</h2>
            <p className="po-sub">{p.igualSub}</p>
            <Link to={rutaDe('guia', 'not-a-template', lang)} className="boton-1 po-blanco">{p.igualBoton}</Link>
          </div>
          <Cerca className="po-compara"><Comparador lang={lang} t={dentro} /></Cerca>
        </div>
      </section>

      <section className="po-lamina po-papel">
        <h2 className="po-centro">{p.dentro}</h2>
        <div className="po-rejilla">
          <Tarjeta de="components" n={totals.comps} Icono={Boxes} clase="po-4">
            <div className="po-fotos">
              {['galeria-paneles', 'haz-laser', 'tarjeta-holo'].map((n) => <img key={n} src={foto(lang, `components-${n}`)} alt="" loading="lazy" />)}
            </div>
          </Tarjeta>
          <Tarjeta de="concepts" n={totals.concepts} Icono={Sparkles} clase="po-2">
            <div className="po-fotos"><img src={foto(lang, 'concepts-aurora-mesh-gradient')} alt="" loading="lazy" /></div>
          </Tarjeta>
          <Tarjeta de="skills" n={totals.skills} Icono={Terminal} clase="po-2">
            <div className="po-orden"><b>/{skill.nombre}</b>{skill.que}</div>
          </Tarjeta>
          <Tarjeta de="resources" n={totals.res} Icono={Wrench} clase="po-4">
            <div className="po-fotos">{Object.values(WEBS).map((u) => <img key={u} src={u} alt="" loading="lazy" />)}</div>
          </Tarjeta>
          <Tarjeta de="consejos" n={totals.consejos} Icono={Lightbulb} clase="po-3">
            <blockquote>{consejo.replaceAll('**', '')}</blockquote>
          </Tarjeta>
          <Tarjeta de="languages" n={totals.langs} Icono={Braces} clase="po-3">
            <div className="po-nombres" aria-hidden="true">{LENGUAJES.slice(0, 40).join('  ')}</div>
          </Tarjeta>
        </div>
      </section>

      <Cinta titulo={p.agentes} />
    </div>
  )
}
