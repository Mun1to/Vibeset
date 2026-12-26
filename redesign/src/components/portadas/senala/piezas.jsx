import AcordeonFaq from '../../propios/AcordeonFaq'
import BotonCristal from '../../propios/BotonCristal'
import CurvasNivel from '../../propios/CurvasNivel'
import GaleriaPaneles from '../../propios/GaleriaPaneles'
import HeaderPildora from '../../propios/HeaderPildora'
import TextoDestello from '../../propios/TextoDestello'
import { LogoVivo } from '../Trozos'

// Las partes de la web de ejemplo: los componentes del catálogo, tal cual, con los textos y
// los colores de una web que no es la nuestra. Es lo que haría quien se los lleva.
const FOTOS = import.meta.glob('../../../assets/senala/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const RUTAS = ['acantilado', 'cascada', 'prados', 'mirador'].map((n) => FOTOS[`../../../assets/senala/${n}.webp`])

export function Menu({ w }) {
  return <HeaderPildora items={w.menu} className="p3-menu" />
}

export function Titulo({ w }) {
  return (
    <TextoDestello disparo="hover" color="#f6f1e7" destello="#f59e0b" velocidad={1.6} className="p3-titulo">
      {w.titulo[0]}<br />{w.titulo[1]}
    </TextoDestello>
  )
}

// De cristal de verdad: sin color propio, con el mapa pasando por detrás.
export function Boton({ w }) {
  return <BotonCristal tono="rgb(255 255 255 / .1)" brillo={0.9} className="p3-boton">{w.boton}</BotonCristal>
}

export function Logo({ t }) {
  return <LogoVivo t={t} color="#e9e4d8" className="p3-logo" />
}

export function Galeria({ w }) {
  return (
    <GaleriaPaneles
      paneles={w.rutas.map((r, i) => ({ id: i, imagen: RUTAS[i], ...r }))}
      rotulo={w.menu[0]}
      className="p3-galeria"
    />
  )
}

export function Preguntas({ w, abierta = null }) {
  return <AcordeonFaq items={w.preguntas} abiertaAlEmpezar={abierta} className="p3-acordeon" />
}

// El fondo de la web: el mapa se queda quieto hasta que lo señalas.
export function Mapa({ vivo, children }) {
  return (
    <CurvasNivel
      niveles={14} escala={1.5} grosor={1.1} relieve={0.42} velocidad={0.8}
      color={vivo ? '#8fbf9f' : '#3c5a4a'} fondo="#0f1613" gain={vivo ? 1 : 0} className="p3-mapa"
    >
      {children}
    </CurvasNivel>
  )
}
