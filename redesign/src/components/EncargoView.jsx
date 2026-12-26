import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Check, Copy } from 'lucide-react'
import { Banda, Canal } from './Plano'
import Comprueba from './Comprueba'
import CopiarAgente from './CopiarAgente'
import NoEncontrado from './NoEncontrado'
import Muestra, { Navegador } from './encargo/Muestras'
import Caza from './encargo/Caza'
import Elige from './encargo/Elige'
import Repite from './encargo/Repite'
import { ENCARGOS } from '../data/encargos'
import { TEXTOS } from '../data/i18nDentro'
import { esMac } from '../lib/atajos'
import { useCopiar } from '../lib/copiar'
import { fechaLarga } from '../lib/fecha'
import { metaDePagina, useMeta } from '../lib/meta'
import { rutaDe } from '../lib/rutas'
import {
  desempaquetar, empaquetar, guardarAvance, leerAvance, limpiarUsuario, mensajeFalta, peticionEntera, valoresDe,
} from '../lib/encargo'

// Un encargo de /start: un paso cada vez, en grande, con lo que hay que hacer a la
// izquierda y lo que tiene que salir a la derecha. Los demás son la regla de arriba.
//
// El paso va en la dirección (`?paso=3`), así que el botón de atrás vuelve al anterior.
// Sin él, se abre por el primero que falte.
export default function EncargoView({ lang, slug }) {
  const t = TEXTOS[lang]
  const encargo = ENCARGOS.find((e) => e.key === slug)
  const { pathname } = useLocation()
  useMeta({ ...metaDePagina({ vista: encargo ? 'guia' : '404', ficha: encargo, lang, t }), ruta: pathname })

  return (
    <main id="principal" className={`flex-1 min-w-0 overflow-clip${encargo ? '' : ' flex flex-col'}`}>
      {encargo
        ? <MotionConfig reducedMotion="user"><Encargo key={slug} encargo={encargo} lang={lang} t={t} /></MotionConfig>
        : <NoEncontrado t={t} lang={lang} />}
    </main>
  )
}

function Encargo({ encargo, lang, t }) {
  const d = encargo[lang]
  const { pasos } = encargo
  const total = pasos.length
  const irA = useNavigate()
  const { pathname, search, hash } = useLocation()
  const [params, setParams] = useSearchParams()
  const [avance, setAvance] = useState(() => leerAvance(encargo.key))

  // Quien abre el enlace en otro aparato trae detrás de la almohadilla lo que llevaba.
  // Se guarda aquí y se quita de la dirección, para que no se comparta sin querer.
  useEffect(() => {
    const traido = desempaquetar(hash)
    if (!traido) return
    setAvance(traido)
    guardarAvance(encargo.key, traido)
    irA({ pathname, search }, { replace: true })
  }, [hash, encargo.key, irA, pathname, search])

  const poner = (cambio) => setAvance((antes) => {
    const nuevo = { ...antes, ...cambio }
    guardarAvance(encargo.key, nuevo)
    return nuevo
  })

  const pedido = params.get('paso')
  const primero = pasos.findIndex((p) => !avance.hechos.includes(p.id))
  const actual = pedido === 'fin' ? total
    : /^\d{1,2}$/.test(pedido ?? '') ? Math.min(Math.max(Number(pedido), 1), total) - 1
    : primero < 0 ? total : primero
  const paso = pasos[actual]

  const direccion = (n) => {
    const p = new URLSearchParams(params)
    p.set('paso', n >= total ? 'fin' : n + 1)
    return `?${p}`
  }
  const seguir = () => {
    if (!avance.hechos.includes(paso.id)) poner({ hechos: [...avance.hechos, paso.id] })
    setParams(direccion(actual + 1).slice(1))
  }

  // Al cambiar de paso se empieza por su título. La pantalla solo se mueve si el paso
  // nuevo quedaría a medio ver, que es lo que pasa en un móvil.
  const regla = useRef(null)
  const titulo = useRef(null)
  const previo = useRef(actual)
  useEffect(() => {
    if (previo.current === actual) return
    previo.current = actual
    titulo.current?.focus({ preventScroll: true })
    const arriba = regla.current.getBoundingClientRect().top
    if (arriba < 56 || arriba > window.innerHeight * 0.45) window.scrollTo({ top: window.scrollY + arriba - 56 })
  }, [actual])

  // Los pasos que se hacen tocando llevan su propia pieza; los demás, lo que hay que hacer a
  // un lado y lo que tiene que salir al otro.
  const Tocar = paso?.caza ? Caza : TOCAR[paso?.toca]
  const empezado = actual > 0 || Boolean(pedido)
  // Si no hace falta nada, se dice en una frase y no en una tabla de «ninguna» y «nada».
  const nada = typeof d.necesitas === 'string'
  // Al entrar por primera vez se ve una sola cosa: con qué se acaba y el botón de empezar. Los
  // pasos vienen después.
  const cubierta = !empezado && !nada
  const siguiente = actual + 1 < total ? t.encargoSeguir(actual + 2) : d.acabar
  const cabeza = paso && (
    <>
      <h2 ref={titulo} tabIndex={-1} className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.15] text-balance outline-none">
        {paso[lang].titulo}
      </h2>
    </>
  )
  const usuario = avance.usuario || pasos.find((p) => p.rellena === 'usuario')?.[lang].hueco
  const llevar = () =>
    `${window.location.origin}${rutaDe('guia', encargo.key, lang)}${direccion(actual)}#sigue=${empaquetar(avance)}`

  return (
    <Banda>
      <Canal>
        {/* Lo que hace falta se dice antes de empezar y una sola vez: del segundo paso en
            adelante queda el nombre, y el sitio es para el paso. */}
        <header className={empezado ? 'flex items-center gap-x-3 px-5 sm:px-9 py-1.5' : `grid grid-cols-1 lg:grid-cols-2 px-5 sm:px-9 pt-3 ${nada ? 'gap-y-3 pb-6' : 'gap-y-8 pb-12 lg:pb-16 lg:items-center min-h-[calc(100vh-7.5rem)] content-center'}`}>
          <div className={empezado ? 'contents' : ''}>
            <Link
              to={rutaDe('guia', null, lang)}
              className="inline-flex items-center gap-1.5 min-h-11 min-w-11 text-sm text-tinta-suave hover:text-tinta transition-colors"
            >
              <ArrowLeft size={14} />
              <span className={empezado ? 'max-sm:sr-only' : ''}>{t.encargoVolver}</span>
            </Link>
            <h1 className={empezado ? 'sm:ml-auto text-sm font-semibold text-tinta' : 'mt-2 titulo-seccion'}>
              {d.nombre}
            </h1>
            {!empezado && !nada && (
              <>
                <p className="mt-4 text-lg sm:text-xl text-tinta max-w-[38ch] text-pretty">{d.frase}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link to={direccion(0)} className="boton-1 grande max-sm:w-full">{t.encargoEmpezar}</Link>
                  <span className="text-base text-tinta">{t.encargoCuantos(total)}</span>
                </div>
                <details className="falta-hace mt-5">
                  <summary>{t.encargoHaceFalta}</summary>
                  <dl className="text-sm">
                    {[...d.necesitas, [t.encargoComprobado, fechaLarga(encargo.revisado, lang)]].map(([que, dato]) => (
                      <div key={que} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 py-2 border-t border-linea">
                        <dt className="text-tinta-suave">{que}</dt>
                        <dd className="m-0 text-tinta text-pretty">{dato}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </>
            )}
          </div>
          {!empezado && nada && (
            <div className="lg:pl-9 lg:pt-3 lg:self-end max-w-[58ch]">
              <p className="text-base text-tinta text-pretty">{d.frase}</p>
              <p className="mt-1.5 text-sm text-tinta-suave text-pretty">{d.necesitas.replace('{fecha}', fechaLarga(encargo.revisado, lang))}</p>
            </div>
          )}
          {/* Lo primero que se enseña es con qué se acaba: sin eso, los pasos no se entienden. */}
          {!empezado && !nada && (
            <div className="lg:pl-9 lg:pt-3">{encargo.acabada && <Acabada encargo={encargo} usuario={usuario} lang={lang} t={t} />}</div>
          )}
        </header>

        {!cubierta && <>
        {/* Dónde estás y cuánto queda, en una línea. Cada tramo lleva a su paso. */}
        <nav ref={regla} data-nav aria-label={t.encargoPasos} className="flex items-center gap-3 sm:gap-4 px-5 sm:px-9">
          <p className="shrink-0 text-base font-bold text-tinta">
            {paso ? t.encargoPaso(actual + 1, total) : t.encargoHecho}
            {paso && <span className="max-sm:hidden font-medium text-tinta-suave"> · {paso[lang].verbo}</span>}
          </p>
          <ol className="flex-1 flex sm:-mx-[3px]">
            {pasos.map((p, i) => {
              const hecho = avance.hechos.includes(p.id)
              const aqui = i === actual
              return (
                <li key={p.id} className="flex-1">
                  <Link
                    to={direccion(i)}
                    aria-current={aqui ? 'step' : undefined}
                    title={`${i + 1}. ${p[lang].titulo}`}
                    aria-label={`${t.encargoPaso(i + 1, total)}: ${p[lang].titulo}${hecho ? `. ${t.encargoHecho}` : ''}`}
                    className="tramo"
                  >
                    <span className={aqui ? 'bg-tinta' : hecho ? 'bg-tinta-suave' : 'bg-linea-viva'} />
                  </Link>
                </li>
              )
            })}
          </ol>
        </nav>

        <motion.div
          key={actual}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className={`laminas grid grid-cols-1 lg:grid-cols-2${Tocar ? ' lg:grid-rows-[auto_1fr]' : ''}`}
        >
          {Tocar ? (
            <Tocar
              key={paso.id}
              encargo={encargo} paso={paso} avance={avance} poner={poner}
              seguir={seguir} siguiente={siguiente} lang={lang} t={t}
              cabeza={<>{cabeza}<p className="mt-3 text-base text-tinta max-w-[54ch] text-pretty">{paso[lang].texto}</p></>}
            />
          ) : paso ? (
            <>
              <div className="px-5 sm:px-9 py-8 lg:py-10 min-w-0">
                {cabeza}
                <Paso
                  key={paso.id}
                  encargo={encargo} paso={paso} avance={avance} poner={poner}
                  usuario={usuario} llevar={llevar} lang={lang} t={t}
                />
                <button
                  type="button" onClick={seguir}
                  className={`${tieneAccion(paso) ? 'boton-2' : 'boton-1'}${paso.ordenador ? ' cede' : ''} mt-8 w-full sm:w-auto`}
                >
                  {siguiente}
                </button>
              </div>
              <div className="lamina lg:self-start px-5 sm:px-9 py-8 lg:py-10 min-w-0">
                <div className="lg:sticky lg:top-20">
                  <Muestra
                    key={paso.id}
                    encargo={encargo} paso={paso} muestra={paso.muestra}
                    campos={avance.campos} usuario={usuario}
                    destino={paso.abre && enlaceDe(paso.abre[0], avance.usuario)}
                    lang={lang} t={t}
                  />
                </div>
              </div>
            </>
          ) : encargo.lista ? (
            <Repaso encargo={encargo} titulo={titulo} lang={lang} t={t} />
          ) : (
            <Final encargo={encargo} usuario={usuario} titulo={titulo} lang={lang} t={t} />
          )}
        </motion.div>
        </>}

        <p className="px-5 sm:px-9 py-4 border-t border-linea text-sm text-tinta-suave">
          {t.encargoFirma(fechaLarga(encargo.fecha, lang), encargo.probado)}
        </p>
      </Canal>
    </Banda>
  )
}

// La página acabada, en pequeño y en su navegador.
function Acabada({ encargo, usuario, lang, t }) {
  return (
    <div className="acabada" data-demo>
      <Navegador encargo={encargo} ejemplo={encargo.acabada} usuario={usuario} lang={lang} corta />
      <p>{t.encargoAcabaras}</p>
    </div>
  )
}

const TOCAR = { repite: Repite, elige: Elige }
const tieneAccion = (paso) => Boolean(paso.copia || paso.abre)
const enlaceDe = (x, usuario) => (x.sin && !usuario ? x.sin : x.url.replaceAll('{usuario}', usuario))

// ------------------------------------------------------------------ lo que se hace

function Paso({ encargo, paso, avance, poner, usuario, llevar, lang, t }) {
  const d = paso[lang]
  const [mac, setMac] = useState(false)
  useEffect(() => { setMac(esMac()) }, [])

  const valores = valoresDe(encargo, avance.campos, lang)
  const faltan = encargo.campos.filter((c) => !valores[c.id].trim()).length
  const escritos = encargo.campos.filter((c) => !c.opciones)
  // En qué paso se arregla lo primero que falta; nada, si es en este mismo.
  const falta = encargo.campos.find((c) => !valores[c.id].trim())
  const donde = encargo.pasos.findIndex((x) => (falta?.opciones ? x.toca === 'elige' : x.rellena === 'campos')) + 1
  const dondeFaltan = encargo.pasos[donde - 1] === paso ? null : donde
  const aviso = mac && d.avisoMac ? d.avisoMac : d.aviso

  return (
    <>
      {paso.ordenador && <Pasar llevar={llevar} titulo={encargo[lang].nombre} t={t} />}
      <p className="mt-3 text-base text-tinta max-w-[54ch] text-pretty">{d.texto}</p>

      {paso.rellena === 'campos' && (
        <div className={`mt-6 grid grid-cols-1 gap-5 items-start${escritos.length % 2 ? '' : ' sm:grid-cols-2'}`}>
          {escritos.map((c) => (
            <Campo
              key={c.id} rotulo={c[lang].rotulo} ejemplo={t.ejemplo(c[lang].ejemplo)}
              valor={avance.campos[c.id] ?? ''} tope={300}
              onCambio={(v) => poner({ campos: { ...avance.campos, [c.id]: v.replace(/\s*\n\s*/g, ' ') } })}
            />
          ))}
        </div>
      )}

      {paso.rellena === 'falta' && (
        <div className="mt-6 text-sm text-tinta">
          {/* El mensaje entero a la vista, con el hueco en medio: se copia lo que se lee. */}
          <p className="text-pretty">{d.mensaje.split('{falta}')[0].trim()}</p>
          <div className="my-3">
            <Campo
              rotulo={d.campo} oculto ejemplo={d.ejemplo} filas={4} tope={2000}
              valor={avance.falta} onCambio={(falta) => poner({ falta })}
            />
          </div>
          <p className="text-pretty">{d.mensaje.split('{falta}')[1].trim()}</p>
        </div>
      )}

      {paso.rellena === 'usuario' && (
        <div className="mt-6 max-w-md">
          <Campo
            rotulo={d.campo} ejemplo={d.ejemplo} detras=".github.io" tope={120}
            valor={avance.usuario} onCambio={(v) => poner({ usuario: limpiarUsuario(v) })}
          />
        </div>
      )}

      {paso.copia === 'peticion' && (
        <>
          <CopiarAgente t={t} texto={peticionEntera(encargo, avance.campos, lang)} etiqueta={d.copiar} enlace={llevar} className="mt-6" />
          {faltan > 0 && <p className="mt-2.5 text-sm text-tinta-suave text-pretty">{t.encargoFaltan(faltan, dondeFaltan)}</p>}
        </>
      )}
      {paso.copia === 'falta' && (
        <CopiarAgente t={t} texto={mensajeFalta(paso, avance.falta, lang)} etiqueta={d.copiar} enlace={llevar} className="mt-5" />
      )}

      {paso.abre && (
        <div className={`flex flex-wrap gap-2.5 ${paso.copia === 'peticion' ? 'mt-3' : 'mt-6'}`}>
          {paso.abre.map((x) => (
            <a
              key={x.url} href={enlaceDe(x, avance.usuario)} target="_blank" rel="noreferrer"
              className={`${x.principal ? 'boton-1' : 'boton-2'}${paso.ordenador ? ' cede' : ''} flex-1 min-w-[9.5rem]`}
            >
              {x[lang]}
            </a>
          ))}
        </div>
      )}

      {paso.copia === 'enlace' && <TuEnlace usuario={avance.usuario} muestra={usuario} etiqueta={d.copiar} t={t} />}

      {aviso && <p className="mt-5 text-sm text-tinta max-w-[58ch] text-pretty">{aviso}</p>}

      {paso.comprueba && (
        <Comprueba
          t={t} lang={lang} id={`start/${encargo.key}/${paso.id}`} pasos={paso.comprueba} como="h3"
          aviso={d.noSale && ((lista) => d.noSale.replace('{lista}', () => lista))}
          className="mt-8"
        />
      )}
    </>
  )
}

// Un campo que crece con lo que se escribe, para que nadie tenga que estirarlo.
function Campo({ rotulo, ejemplo, valor, onCambio, tope, filas = 1, oculto = false, detras }) {
  const id = useId()
  const area = useRef(null)
  useLayoutEffect(() => {
    const el = area.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [valor])

  return (
    <div>
      <label htmlFor={id} className={oculto ? 'sr-only' : 'block mb-1.5 text-sm font-semibold text-tinta text-pretty'}>{rotulo}</label>
      {detras ? (
        <div className="flex items-center">
          <input
            id={id} value={valor} maxLength={tope} placeholder={ejemplo} onChange={(e) => onCambio(e.target.value)}
            autoCapitalize="none" autoComplete="off" autoCorrect="off" spellCheck={false}
            className="campo min-w-0 flex-1"
          />
          <span className="ml-2.5 text-base text-tinta">{detras}</span>
        </div>
      ) : (
        <textarea
          id={id} ref={area} rows={filas} value={valor} maxLength={tope} placeholder={ejemplo}
          onChange={(e) => onCambio(e.target.value)}
          className="campo"
        />
      )}
    </div>
  )
}

// En un móvil, lo primero de un paso de ordenador es poder llevárselo hasta allí.
function Pasar({ llevar, titulo, t }) {
  const [estado, copiar] = useCopiar(6000)
  const pasar = async () => {
    const url = llevar()
    if (navigator.share) {
      try { await navigator.share({ title: titulo, url }); return } catch (e) { if (e.name === 'AbortError') return }
    }
    copiar(url)
  }
  return (
    <div className="solo-tactil flex-col items-stretch w-full mt-4">
      <p className="text-sm text-tinta">{t.encargoOrdenador}</p>
      <button type="button" onClick={pasar} className="boton-1 mt-2.5">{t.encargoPasar}</button>
      <p role="status" className="text-sm text-tinta">{estado === 'hecho' && <span className="block mt-2.5">{t.encargoPasado}</span>}</p>
    </div>
  )
}

function TuEnlace({ usuario, muestra, etiqueta, t }) {
  const [estado, copiar] = useCopiar()
  const url = `https://${muestra}.github.io`
  return (
    <div className="mt-7">
      <p className="text-sm text-tinta-suave">{t.encargoTuEnlace}</p>
      <p data-copiar className="mt-1 text-xl font-bold text-tinta break-all">{url}</p>
      {usuario ? (
        <button type="button" onClick={() => copiar(url)} className="boton-2 mt-3">
          {estado === 'hecho' ? <Check size={17} className="brinca" /> : <Copy size={17} />}
          {estado === 'hecho' ? t.agenteCopiado : etiqueta}
        </button>
      ) : (
        <p className="mt-1.5 text-sm text-tinta-suave text-pretty">{t.encargoSinUsuario}</p>
      )}
    </div>
  )
}

// El final de un encargo que enseña a comprobar: la lista para pasársela a lo propio, que se
// queda marcada en el navegador, y el mismo repaso pedido a un agente.
function Repaso({ encargo, titulo, lang, t }) {
  const { fin } = encargo[lang]
  return (
    <>
      <div className="px-5 sm:px-9 py-8 lg:py-10 min-w-0">
        <h2 ref={titulo} tabIndex={-1} className="text-3xl sm:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] outline-none">{fin.titulo}</h2>
        <p className="mt-4 text-base text-tinta max-w-[50ch] text-pretty">{fin.texto}</p>
        <Comprueba t={t} lang={lang} id={`start/${encargo.key}`} pasos={encargo.lista} como="h3" className="mt-7" />
      </div>
      <div className="lamina lg:self-start px-5 sm:px-9 py-8 lg:py-10 min-w-0">
        <h3 className="text-xl font-bold tracking-tight">{fin.agenteTitulo}</h3>
        <p className="mt-2 text-base text-tinta max-w-[54ch] text-pretty">{fin.agente}</p>
        <CopiarAgente t={t} texto={encargo.revisa[lang]} etiqueta={fin.copiar} className="mt-5" />
        <h3 className="mt-10 text-xl font-bold tracking-tight">{fin.entrevistaTitulo}</h3>
        <p className="mt-2 text-base text-tinta max-w-[54ch] text-pretty">{fin.entrevista}</p>
      </div>
    </>
  )
}

function Final({ encargo, usuario, titulo, lang, t }) {
  const { fin } = encargo[lang]
  const ultima = Math.max(...encargo.pasos.map((p) => p.muestra.ejemplo ?? 0))
  return (
    <>
      <div className="px-5 sm:px-9 py-8 lg:py-10 min-w-0">
        <h2 ref={titulo} tabIndex={-1} className="text-3xl sm:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] outline-none">{fin.titulo}</h2>
        <p className="mt-4 text-base text-tinta max-w-[50ch] text-pretty">{fin.texto}</p>
        <h3 className="mt-9 text-lg font-bold tracking-tight">{fin.entrevistaTitulo}</h3>
        <p className="mt-2 text-base text-tinta max-w-[50ch] text-pretty">{fin.entrevista}</p>
        <p className="mt-3 text-base text-tinta max-w-[50ch] text-pretty">{fin.ejemplo}</p>
        <Link to={rutaDe('guia', null, lang)} className="boton-1 mt-8">{t.encargoOtros}</Link>
      </div>
      <div className="lamina lg:self-start px-5 sm:px-9 py-8 lg:py-10 min-w-0">
        <Navegador encargo={encargo} ejemplo={ultima} usuario={usuario} lang={lang} />
      </div>
    </>
  )
}
