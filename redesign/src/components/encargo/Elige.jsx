import TresPartes from './TresPartes'
import { useAncho } from './ejemplos'
import { COLORES, LETRAS, tonosDe } from '../../data/decisiones'
import { useVentana } from '../../lib/ventana'
import './elige.css'

// Las tres decisiones que se toman antes de pedir, y un boceto que cambia con cada una y
// lleva las palabras de quien está leyendo. Lo que no se elige se queda sin hacer: el
// boceto sale en blanco y negro y la petición lo deja entre corchetes.
export default function Elige({ encargo, paso, cabeza, seguir, siguiente, avance, poner, lang }) {
  const { campos } = avance
  const elegir = (id, valor) => poner({ campos: { ...campos, [id]: valor } })
  const mias = encargo.campos.filter((c) => c.opciones)
  const hechas = mias.filter((c) => campos[c.id]).length

  return (
    <TresPartes
      cabeza={cabeza}
      pieza={
        <figure className="m-0 lg:sticky lg:top-20">
          <Boceto encargo={encargo} campos={campos} lang={lang} />
          <figcaption className="mt-4 text-sm text-tinta-suave text-pretty">{paso[lang].pie}</figcaption>
        </figure>
      }
      mandos={
        <>
          {mias.map((c) => (
            <fieldset key={c.id} className="mt-7 min-w-0">
              <legend className="text-base font-bold text-tinta">{c[lang].rotulo}</legend>
              <div className="mt-1 flex flex-wrap gap-x-6">
                {c.opciones.map((o) => (
                  <Opcion key={o.key} activa={campos[c.id] === o.key} onClick={() => elegir(c.id, o.key)}>
                    {c.id === 'color' && <Muestra tonos={COLORES[o.key]} />}
                    {o[lang].nombre}
                  </Opcion>
                ))}
                {c.id === 'color' && <Propio valor={campos.color} onCambio={(v) => elegir('color', v)} nombre={paso[lang].propio} />}
              </div>
            </fieldset>
          ))}
          <button type="button" onClick={seguir} className={`${hechas === mias.length ? 'boton-1' : 'boton-2'} mt-8 max-sm:w-full`}>{siguiente}</button>
        </>
      }
    />
  )
}

const CLASE_OPCION = 'inline-flex items-center gap-2 min-h-12 text-base cursor-pointer border-b-[3px] transition-colors'
const tono = (activa) => (activa ? 'font-bold text-tinta border-tinta' : 'font-medium text-tinta-fuerte border-transparent hover:border-linea-viva')

const Opcion = ({ activa, onClick, children }) => (
  <button type="button" aria-pressed={activa} onClick={onClick} className={`${CLASE_OPCION} ${tono(activa)}`}>{children}</button>
)

// El fondo y, dentro, el color del botón: lo que se va a ver.
const Muestra = ({ tonos }) => (
  <span aria-hidden="true" className="grid place-items-center w-7 h-7 border border-tinta" style={{ background: tonos.fondo }}>
    <span className="w-3 h-3" style={{ background: tonos.boton }} />
  </span>
)

// El color de algo suyo. El selector es el del propio aparato, que ya sabe usar.
function Propio({ valor, onCambio, nombre }) {
  const mio = tonosDe(valor)?.propio ? valor : null
  return (
    <label className={`relative ${CLASE_OPCION} ${tono(Boolean(mio))} focus-within:outline focus-within:outline-2 focus-within:outline-acento focus-within:outline-offset-2`}>
      <Muestra tonos={mio ? tonosDe(mio) : { fondo: 'transparent', boton: 'currentColor' }} />
      {nombre}
      <input
        type="color" value={mio ?? '#7a3b69'} aria-label={nombre}
        onClick={() => { if (!mio) onCambio('#7a3b69') }}
        onChange={(e) => onCambio(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
    </label>
  )
}

// ------------------------------------------------------------------ el boceto

const frase = (x) => x.charAt(0).toUpperCase() + x.slice(1)

// El cuerpo más grande con el que un texto cabe en su caja: el ancho medio de cada letra
// dice cuántas entran por renglón. Se queda algo corto a propósito, que las palabras no se
// parten.
const cuerpo = (texto, ancho, alto, letra, tope) =>
  Math.max(15, Math.min(tope, Math.sqrt((ancho * alto) / (texto.length * letra.ancho * letra.alto)) * 0.86))

function Boceto({ encargo, campos, lang }) {
  const [caja, w] = useAncho()
  const { h, desde } = useVentana()
  const alto = desde(1024) ? Math.max(380, Math.min(560, h - 300)) : Math.min(340, Math.round(w * 0.96)) || 340
  const dicho = (id) => frase((campos[id] ?? '').trim().replace(/[.\s]+$/, '') || encargo.campos.find((c) => c.id === id)[lang].ejemplo)
  const tonos = tonosDe(campos.color) ?? { fondo: '#ffffff', tinta: '#27272a', boton: '#ffffff', sobre: '#27272a' }
  const letra = LETRAS[campos.letra] ?? LETRAS.sistema
  const orden = campos.orden in ORDENES ? campos.orden : 'nada'
  const dato = dicho('dato')
  const dentro = w - 40
  const tam = {
    dato: cuerpo(dato, dentro, alto - 150, letra, 92),
    lista: cuerpo(dato, dentro, alto * 0.3, letra, 34),
    boton: cuerpo(dato, dentro, 74, letra, 24),
    nada: 17,
  }[orden]

  return (
    <div ref={caja} data-demo>
      <div
        className={`bo bo-${orden}${campos.color ? '' : ' bo-sin'}`}
        style={{ height: alto, background: tonos.fondo, color: tonos.tinta, fontFamily: letra.familia, fontWeight: letra.peso, '--bo-boton': tonos.boton, '--bo-sobre': tonos.sobre, '--bo-tinta': tonos.tinta }}
      >
        {ORDENES[orden].map((id) => (
          <p key={id} className={`bo-${id}`} style={id === 'dato' ? { fontSize: tam, lineHeight: letra.alto } : undefined}>
            {id === 'dato' && letra.mayusculas ? dato.toLocaleUpperCase(lang) : id === 'dato' ? dato : dicho(id)}
          </p>
        ))}
      </div>
    </div>
  )
}

// Qué va antes en cada forma de empezar la página.
const ORDENES = {
  nada: ['que', 'dato', 'accion'],
  dato: ['dato', 'accion', 'que'],
  lista: ['que', 'dato', 'accion'],
  boton: ['dato', 'accion', 'que'],
}
