import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, Braces, Lightbulb, Sparkles, Terminal, Wrench } from 'lucide-react'
import LogoAscii from '../LogoAscii'
import CopiarAgente from '../CopiarAgente'
import AcordeonFaq from '../propios/AcordeonFaq'
import { DEMOS_PROPIOS } from '../propios/demos'
import { VITRINA } from '../../lib/vitrina'
import { ORDEN_MCP, PORTADA } from '../../data/portada'
import { TEXTOS } from '../../data/i18nDentro'
import { rutaDe } from '../../lib/rutas'
import { useEsOscuro } from '../../lib/tema'
import { avisarPuerta, useEmpezada } from '../../lib/puerta'
import { EJEMPLOS_PORTADA } from '../../lib/portada'
import { Nudos } from '../Plano'
import './portada.css'

const Seguro = lazy(() => import('./Seguro'))
const PIEZAS = import.meta.glob('../../assets/piezas/{es,en}/{components-pintura-metal,components-curvas-nivel,concepts-parallax}.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const WEBS = import.meta.glob('../../assets/recursos/gsap.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const foto = (lang, n) => PIEZAS[`../../assets/piezas/${lang}/${n}.webp`]

// Lo de debajo se monta al acercarse: la primera pantalla no paga lo que no se ve.
function Cerca({ children, className }) {
  const caja = useRef(null)
  const [cerca, setCerca] = useState(false)
  useEffect(() => {
    const ojo = new IntersectionObserver((v) => { if (v.at(-1).isIntersecting) { setCerca(true); ojo.disconnect() } }, { rootMargin: '120px' })
    ojo.observe(caja.current)
    return () => ojo.disconnect()
  }, [])
  return <div ref={caja} className={className}>{cerca && <Suspense fallback={null}>{children}</Suspense>}</div>
}

// La ventana con el producto de verdad: se cambia de pieza, se toca y se copia. La primera es
// una foto hasta que alguien pasa por encima: prepararla de entrada bloqueaba el móvil medio
// segundo largo, y solo responde a quien la señala.
function Vitrina({ p, lang, t }) {
  const [cual, setCual] = useState(0)
  const [viva, setViva] = useState(false)
  const despertar = () => setViva(true)
  const { piezas } = VITRINA[lang]
  const x = piezas[cual]
  const Demo = DEMOS_PROPIOS[x.clave]
  return (
    <div className="po-ventana">
      <div className="po-pestanas" role="group" aria-label={p.ventana}>
        {piezas.map((z, i) => (
          <button key={z.clave} type="button" aria-pressed={i === cual} onClick={() => { setCual(i); despertar() }}>{z.nombre}</button>
        ))}
      </div>
      <div className="po-escena" data-demo onPointerEnter={despertar} onPointerDown={despertar}>
        {!viva && <img src={foto(lang, 'components-curvas-nivel')} alt="" className="po-quieta" />}
        {viva && <Suspense fallback={null}><Demo key={x.clave} values={x.valores} lang={lang} t={t} /></Suspense>}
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
  const empezada = useEmpezada()
  // Mientras se ve el botón grande, el de la barra no sale.
  const grande = useRef(null)
  useEffect(() => {
    const ojo = new IntersectionObserver((v) => avisarPuerta(v.at(-1).isIntersecting))
    ojo.observe(grande.current)
    return () => { ojo.disconnect(); avisarPuerta(false) }
  }, [])

  const Tarjeta = ({ de, n, Icono, children }) => (
    <Link to={rutaDe(de, null, lang)} className="po-tarjeta">
      <div className="po-rotulo">
        <Icono size={22} aria-hidden="true" />
        <h3>{t.nav[de]}</h3><span>{n}</span>
        <ArrowRight size={18} aria-hidden="true" className="po-flecha" />
      </div>
      <p>{p.secciones[de]}</p>
      <div className="po-muestra" data-demo>{children}</div>
    </Link>
  )

  return (
    <div className="po">
      <section className="po-hero papel-plano">
        <div className="po-canal" aria-hidden="true"><Nudos /></div>
        <div className="po-cabeza">
          <div>
            <h1>{p.titulo.map((l) => <span key={l}>{l} </span>)}</h1>
            <p className="po-sub">{p.sub}</p>
            <div ref={grande} className="po-botones">
              <Link to={rutaDe('guia', 'first-link', lang)} className="boton-1">{empezada ? t.seguirWeb : p.empezar}</Link>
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
            <h2>{p.seguro.map((l) => <span key={l}>{l} </span>)}</h2>
            <p className="po-sub">{p.seguroSub}</p>
            <Link to={rutaDe('guia', 'check', lang)} className="boton-1 po-blanco">{p.seguroBoton}</Link>
          </div>
          <Cerca className="po-hueco"><Seguro p={p} lang={lang} /></Cerca>
        </div>
      </section>

      <section className="po-lamina po-papel">
        <h2 className="po-centro">{p.dentro}</h2>
        <div className="po-rejilla">
          <Tarjeta de="components" n={totals.comps} Icono={Boxes}><img src={foto(lang, 'components-pintura-metal')} alt="" loading="lazy" /></Tarjeta>
          <Tarjeta de="concepts" n={totals.concepts} Icono={Sparkles}><img src={foto(lang, 'concepts-parallax')} alt="" loading="lazy" /></Tarjeta>
          <Tarjeta de="skills" n={totals.skills} Icono={Terminal}><p className="po-orden"><b>/{skill.nombre}</b><span>{skill.que}</span></p></Tarjeta>
          <Tarjeta de="resources" n={totals.res} Icono={Wrench}>{Object.values(WEBS).map((u) => <img key={u} src={u} alt="" loading="lazy" />)}</Tarjeta>
          <Tarjeta de="consejos" n={totals.consejos} Icono={Lightbulb}><blockquote>{consejo.replaceAll('**', '')}</blockquote></Tarjeta>
          <Tarjeta de="languages" n={totals.langs} Icono={Braces}><pre>{['Python', 'JavaScript', 'Rust'].map((n) => <span key={n}>{EJEMPLOS_PORTADA[n][lang].example}</span>)}</pre></Tarjeta>
        </div>
      </section>

      <section className="po-lamina po-azul">
        <div className="po-igual">
          <div>
            <h2>{p.agentes}</h2>
            <p className="po-sub">{p.agentesSub}</p>
            <CopiarAgente t={dentro} texto={ORDEN_MCP} etiqueta={p.copiarOrden} pegar={p.pegarOrden} clase="boton-1 po-blanco" className="po-orden-mcp">
              <a href="/api/mcp" target="_blank" rel="noreferrer" className="boton-2 po-otros">{p.otros}</a>
            </CopiarAgente>
          </div>
          <div className="po-terminal">
            <p><i>$</i> {ORDEN_MCP}</p>
            <p><i>&gt;</i> {p.pregunta}</p>
            {p.respuesta.map((l, i) => <p key={l} className="po-dicho">{i ? '✓' : '·'} {l}</p>)}
          </div>
        </div>
      </section>

      <section className="po-lamina po-papel">
        <div className="po-dudas">
          <h2>{p.dudas}</h2>
          <AcordeonFaq items={p.faq} abiertaAlEmpezar={0} />
        </div>
      </section>
    </div>
  )
}
