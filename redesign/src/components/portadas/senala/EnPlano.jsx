import { useMemo, useRef, useState } from 'react'
import Tarjeta from './Tarjeta'
import { Boton, Galeria, Logo, Mapa, Menu, Preguntas, Titulo } from './piezas'
import { camino, useMedidas, useSenalar } from './senalar'
import { Encuadre, Nudos } from '../../Plano'
import { PORTADAS } from '../../../data/portadas'
import { SENALADAS } from '../../../lib/senaladas'
import { useVentana } from '../../../lib/ventana'

// Dónde va el nombre de cada parte, por qué punto de su ancho baja la línea y de qué lado de
// la tarjeta sale la suya. Están elegidos para que ninguna línea cruce otra ni pise un texto.
const LINEAS = {
  textoDestello: { fila: 'arriba', en: 1, lado: 'izquierda' },
  headerPildora: { fila: 'arriba', en: 0.5, lado: 'arriba' },
  asciiObject: { fila: 'arriba', en: 0.3, lado: 'derecha' },
  botonCristal: { fila: 'arriba', en: 0.14, lado: 'arriba' },
  galeriaPaneles: { fila: 'abajo', en: 0.03, lado: 'abajo' },
  curvasNivel: { fila: 'abajo', en: 0.5, lado: 'abajo' },
  acordeonFaq: { fila: 'abajo', en: 0.32, lado: 'abajo' },
}
// En una ventana estrecha los dos nombres de la derecha no caben seguidos: uno va antes de su
// línea y el otro después.
const ESTRECHA = { ...LINEAS, asciiObject: { ...LINEAS.asciiObject, en: 0.42, antes: true } }

const medio = (v) => Math.round(v) + 0.5

function Zona({ id, activa, senalar, nodo, className = '', children }) {
  const ref = useMemo(() => nodo(id), [nodo, id])
  return (
    <div
      ref={ref}
      data-demo
      className={`p3-zona ${className}`}
      onPointerMove={(e) => senalar.mover(id, e)}
      onPointerLeave={senalar.salir}
      onClick={() => senalar.fijar(id)}
      onFocus={() => senalar.fijar(id)}
    >
      {children}
      {activa === id && <span className="p3-marcas"><Encuadre tono="border-white" /></span>}
    </div>
  )
}

function Nombres({ fila, lineas, lang, activa, senalar, medidas, alTeclado, nodo, children }) {
  const ref = useMemo(() => nodo(fila), [nodo, fila])
  const f = medidas[fila]
  return (
    <div ref={ref} className={`p3-nombres p3-${fila}`}>
      {children}
      {Object.entries(lineas).filter(([, l]) => l.fila === fila).map(([id, { en, antes }]) => {
        const z = medidas[id]
        return (
          <button
            key={id}
            type="button"
            aria-pressed={activa === id}
            className={`p3-nombre ${antes ? 'p3-antes' : ''}`}
            style={z && f ? { left: Math.round(z.x + z.w * en - f.x) } : { visibility: 'hidden' }}
            onPointerMove={(e) => senalar.mover(id, e)}
            onPointerLeave={senalar.salir}
            onClick={(e) => { senalar.fijar(id); if (!e.detail) alTeclado() }}
          >
            {SENALADAS[lang][id].nombre}
          </button>
        )
      })}
    </div>
  )
}

export default function EnPlano({ t, lang, cabeza, children }) {
  const p = PORTADAS[lang].senala
  const w = p.web
  const [activa, setActiva] = useState('acordeonFaq')
  const respuesta = useRef(null)
  const senalar = useSenalar(setActiva, respuesta)
  const { plano, nodo, medidas: m } = useMedidas(lang)
  const ventana = useVentana()
  const lineas = ventana.w < 1280 ? ESTRECHA : LINEAS
  // Con la primera pregunta abierta se entiende antes lo que es, si hay sitio para ella.
  const abierta = ventana.h >= 860 ? 0 : null

  const refWeb = useMemo(() => nodo('web'), [nodo])
  const refPunto = useMemo(() => nodo('curvasNivel'), [nodo])
  const refTarjeta = useMemo(() => {
    const suyo = nodo('tarjeta')
    return (el) => { respuesta.current = el; suyo(el) }
  }, [nodo])

  const comun = { activa, senalar, nodo }
  const nombres = { lang, lineas, ...comun, medidas: m, alTeclado: () => respuesta.current?.querySelector('button')?.focus() }
  const hilo = camino(lineas[activa].lado, m.tarjeta, m[activa])

  return (
    <div ref={plano} className="p3-plano papel-plano">
      <div className="lamina">
        <Nudos />
        {cabeza}
        <Nombres fila="arriba" {...nombres}><p className="p3-pista">{p.pista}</p></Nombres>
      </div>

      <section ref={refWeb} className="p3-web" aria-label={p.ejemplo}>
        <Mapa vivo={activa === 'curvasNivel'}>
          <div className="p3-dentro">
            <div className="p3-barra">
              <span className="p3-marca" data-demo>{w.marca}</span>
              <Zona id="headerPildora" {...comun}><Menu w={w} /></Zona>
              <Zona id="botonCristal" {...comun}><Boton w={w} /></Zona>
            </div>
            <div className="p3-medio">
              <div className="p3-texto">
                <Zona id="textoDestello" {...comun}><Titulo w={w} /></Zona>
                <p className="p3-sub" data-demo>{w.sub}</p>
              </div>
              <Tarjeta t={t} lang={lang} clave={activa} nodo={refTarjeta} />
              <Zona id="asciiObject" className="p3-objeto" {...comun}><Logo t={t} /></Zona>
            </div>
            <div className="p3-abajo">
              <Zona id="galeriaPaneles" {...comun}><Galeria w={w} /></Zona>
              <span
                ref={refPunto}
                aria-hidden="true"
                className="p3-punto"
                onPointerMove={(e) => senalar.mover('curvasNivel', e)}
                onPointerLeave={senalar.salir}
                onClick={() => senalar.fijar('curvasNivel')}
              />
              <Zona id="acordeonFaq" className="p3-preguntas" {...comun}><Preguntas w={w} abierta={abierta} /></Zona>
            </div>
          </div>
        </Mapa>
      </section>

      <div className="lamina">
        <Nudos />
        <Nombres fila="abajo" {...nombres} />
        {children}
      </div>

      <svg aria-hidden="true" className="p3-lineas">
        {m.web && Object.entries(lineas).map(([id, { fila, en }]) => {
          const z = m[id]
          const f = m[fila]
          if (!z || !f) return null
          const x = medio(z.x + z.w * en)
          const [borde, nace, llega] = fila === 'arriba' ? [m.web.y, f.y + 12, z.y - 9] : [m.web.bajo, f.bajo - 12, z.bajo + 9]
          return (
            <g key={id} className={activa === id ? 'p3-suya' : ''}>
              <path d={`M${x} ${nace} V${borde}`} className="p3-guia" />
              <path d={`M${x} ${borde} V${llega}`} className="p3-guia p3-guia-web" />
            </g>
          )
        })}
        {hilo && <path key={activa} d={hilo} pathLength="1" className="p3-hilo" />}
      </svg>
    </div>
  )
}
