import { lazy, Suspense, useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import TopBar from './components/TopBar'
import AvisoIdioma from './components/AvisoIdioma'
import LandingView from './components/LandingView'
import NoEncontrado from './components/NoEncontrado'
import Pie from './components/Pie'
import { leerRuta, rutaDe, traducirRuta } from './lib/rutas'
import { guardarIdioma } from './lib/idioma'
import { useTema } from './lib/tema'
import { metaDePagina, useMeta } from './lib/meta'
import { I18N } from './data/i18n'
import { TOTALES } from './lib/totales'
import { useOpcion } from './lib/opcion'
import Cambiador from './components/portadas/Cambiador'

// El catálogo entero, con sus seis secciones y sus datos, en su propio trozo.
//
// Aquí está el reparto del peso de esta web: `Catalogo` arrastra los cien
// lenguajes, las dieciocho skills y el resto del contenido, que son 374 KB (128
// ya comprimidos). La portada no enseña ninguna ficha, así que quien entra y se
// queda mirando el logo no tiene por qué bajarse el catálogo entero. Se carga en
// cuanto se pisa una sección, que es cuando hace falta de verdad.
//
// La guía va aparte por lo mismo, y además se lleva dentro el test de lenguajes,
// que antes colgaba de un botón de la barra y ahora vive donde su respuesta
// significa algo.
const Catalogo = lazy(() => import('./Catalogo'))
const Guia = lazy(() => import('./components/GuiaView'))
// Los encargos de la guía traen sus pasos y sus ejemplos, así que viajan por su cuenta:
// ni la portada ni la propia guía los necesitan para pintarse.
const Encargo = lazy(() => import('./components/EncargoView'))
const Glosario = lazy(() => import('./components/GlosarioView'))
const Quien = lazy(() => import('./components/QuienView'))
// PROVISIONAL: las tres portadas entre las que se elige. Ver `lib/opcion.js`.
const PORTADAS_NUEVAS = {
  1: lazy(() => import('./components/portadas/PortadaPared')),
  2: lazy(() => import('./components/portadas/PortadaPeticion')),
  3: lazy(() => import('./components/portadas/PortadaSenala')),
}

// Lo que ocupa el contenido mientras llega: la ventana entera. Si no, el pie se asoma un
// instante y baja de golpe, que es el salto de página que mide Google (llegó a 0,32, y lo
// bueno acaba en 0,1).
const ESPERANDO = <main id="principal" className="flex-1 min-w-0 min-h-screen" />
const HUECO = <div className="min-h-screen" />

export default function App() {
  // Ya no devuelve nada: el tema sigue al sistema en vivo y no hay interruptor
  // que necesite su estado. Ver `lib/tema.js`.
  useTema()

  // Dónde estamos lo dice la URL y nada más: así se puede enlazar cualquier
  // ficha, el botón atrás del navegador funciona y Google ve el catálogo entero.
  const location = useLocation()
  const irA = useNavigate()
  // El idioma es parte de la dirección desde que el inglés vive en `/en`: la
  // mitad inglesa del sitio tiene ahora sus propias direcciones, que es lo que
  // hace falta para que un buscador pueda indexarla. Y como el resto del estado
  // de esta aplicación, se lee de la URL en vez de guardarse aparte, para que no
  // pueda haber dos versiones de la verdad.
  const { seccion, ficha, lang } = leerRuta(location.pathname)
  const t = I18N[lang]
  const activeNav = seccion ?? 'home'
  const rutaRota = seccion === null
  const enGuia = seccion === 'guia'
  const enPaginaDeGuia = enGuia && ficha !== null
  const enQuien = seccion === 'about'
  const opcion = useOpcion()
  const Portada = PORTADAS_NUEVAS[opcion]
  const enCatalogo = !rutaRota && !enGuia && !enQuien && activeNav !== 'home'

  // Cada cambio de página empieza arriba, como en cualquier sitio con enlaces.
  useEffect(() => { window.scrollTo({ top: 0 }) }, [location.pathname])

  // El idioma declarado en el html tiene que seguir al que se está leyendo:
  // es lo que usan los lectores de pantalla y los traductores del navegador.
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  // Aquí solo se calcula el meta de lo que esta pantalla sabe pintar: la portada
  // y el «aquí no hay nada». El de las secciones y las fichas lo pone `Catalogo`,
  // porque para titular `/languages/rust` hay que tener el lenguaje delante y
  // los datos viven allí. Nunca se pisan: o se monta uno, o el otro.
  const meta = useMemo(
    () => metaDePagina({ vista: rutaRota ? '404' : enGuia ? 'guia' : 'home', ficha: null, lang, t }),
    [rutaRota, enGuia, lang, t],
  )
  // Y se calla mientras delante hay una pantalla que se titula sola: si escribiera
  // siempre, machacaría su título en cuanto algo lo hiciera repintar.
  useMeta({ ...meta, ruta: location.pathname, activo: !enCatalogo && !enPaginaDeGuia && !enQuien })

  // Cambiar de idioma es ir a la MISMA página en la otra dirección, no cambiar
  // un estado: si solo cambiara el estado, la barra de direcciones seguiría
  // diciendo español con la página en inglés, y ese enlace compartido llegaría
  // al idioma equivocado.
  const cambiarIdioma = () => {
    const nuevo = lang === 'es' ? 'en' : 'es'
    // Se recuerda porque es una elección explícita: a partir de aquí ya no se le
    // sugiere el otro idioma aunque su navegador lo pida.
    guardarIdioma(nuevo)
    irA(traducirRuta(location.pathname, nuevo) + location.search)
  }

  const irAlInicio = () => irA(rutaDe('home', null, lang))
  const irALaGuia = () => irA(rutaDe('guia', null, lang))

  // Un resultado del buscador trae puesta su dirección. Los recursos son sitios de
  // fuera, así que se abren en otra pestaña, igual que en su propia sección.
  const abrirResultado = (r) => (r.url ? window.open(r.url, '_blank', 'noopener') : irA(r.ruta))

  return (
    // Columna con el contenido a `flex-1`: en una página más corta que la ventana
    // (el 404, una búsqueda sin resultados) el pie baja al final en vez de
    // quedarse a media pantalla con el vacío debajo.
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-tinta">
      <TopBar
        t={t} lang={lang} onToggleLang={cambiarIdioma} activeNav={activeNav}
        totales={TOTALES}
        onLogoClick={irAlInicio}
        onAbrirResultado={abrirResultado}
        onQuizClick={irALaGuia}
        nuevo={opcion > 0}
        // PROVISIONAL: la portada 1 ya es una caja grande donde escribir.
        sinCaja={opcion === 1 && activeNav === 'home'}
      />
      <AvisoIdioma lang={lang} />
      <div className="flex flex-1">
        {enCatalogo ? (
          // Sin nada mientras carga: el trozo pesa lo que pesa pero llega en un
          // parpadeo desde la caché del navegador, y una pantalla de «cargando»
          // que aparece y desaparece se lee peor que un instante en blanco.
          <Suspense fallback={ESPERANDO}>
            <Catalogo lang={lang} />
          </Suspense>
        ) : enPaginaDeGuia ? (
          <Suspense fallback={ESPERANDO}>
            {ficha === 'glossary' ? <Glosario lang={lang} /> : <Encargo lang={lang} slug={ficha} />}
          </Suspense>
        ) : enQuien ? (
          <Suspense fallback={ESPERANDO}>
            <Quien lang={lang} />
          </Suspense>
        ) : (
          // En un 404 la columna del contenido se vuelve flex para que el aviso
          // se centre en el hueco que deja la ventana. En el resto no cambia nada.
          <main id="principal" className={`flex-1 min-w-0 overflow-hidden${rutaRota ? ' flex flex-col' : ''}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                className={rutaRota ? 'flex flex-col flex-1' : undefined}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                {rutaRota
                  ? <NoEncontrado t={t} lang={lang} />
                  : enGuia
                    ? <Suspense fallback={HUECO}><Guia lang={lang} /></Suspense>
                    : Portada
                      ? <Suspense fallback={HUECO}><Portada t={t} lang={lang} totals={TOTALES} /></Suspense>
                      : <LandingView t={t} lang={lang} totals={TOTALES} onQuiz={irALaGuia} />}
              </motion.div>
            </AnimatePresence>
          </main>
        )}
      </div>

      {/* Fuera del flex: el pie cruza de lado a lado por debajo de la barra
          lateral, que es pegajosa y termina donde termina la ventana. */}
      {/* El idioma baja aquí desde la barra: en la barra era un control que casi
          nadie toca ocupando sitio de primera fila. Pero tiene que seguir estando
          en algún lado, porque es la forma de cambiar de idioma cuando ya no hay
          aviso que lo ofrezca. */}
      <Pie t={t} lang={lang} onToggleLang={cambiarIdioma} />

      {opcion !== null && <Cambiador opcion={opcion} />}

    </div>
  )
}
