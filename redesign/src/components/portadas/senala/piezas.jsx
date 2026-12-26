import AcordeonFaq from '../../propios/AcordeonFaq'
import BotonCristal from '../../propios/BotonCristal'
import GaleriaPaneles from '../../propios/GaleriaPaneles'
import HeaderPildora from '../../propios/HeaderPildora'
import TextoDestello from '../../propios/TextoDestello'

// Las partes de la web de ejemplo: los componentes del catálogo, tal cual, con los textos y
// los colores de una web que no es la nuestra. Es lo que haría quien se los lleva.
//
// Es la de una casa rural inventada. Las fotos son las de la galería del catálogo.
const FOTOS = import.meta.glob('../../../assets/galeria/{cascada,prado,canal}.webp', { eager: true, query: '?url&no-inline', import: 'default' })

function Titulo({ w }) {
  return (
    <TextoDestello disparo="hover" color="#f6f1e7" destello="#f59e0b" ancho={0.2} velocidad={1.6} className="p3-titulo">
      {w.titulo[0]}<br />{w.titulo[1]}
    </TextoDestello>
  )
}

function Boton({ w }) {
  return <BotonCristal tono="rgb(255 255 255 / .16)" brillo={0.7} className="p3-boton">{w.boton}</BotonCristal>
}

function Menu({ w }) {
  return <HeaderPildora items={w.menu} className="p3-menu" />
}

function Galeria({ w }) {
  return (
    <GaleriaPaneles
      paneles={w.fotos.map(([id, etiqueta]) => ({ id, etiqueta, imagen: FOTOS[`../../../assets/galeria/${id}.webp`] }))}
      rotulo={w.alrededor}
      carga="eager"
      className="p3-galeria"
    />
  )
}

function Preguntas({ w }) {
  return <AcordeonFaq items={w.preguntas} className="p3-acordeon" />
}

// Cada parte, con el nombre de la pieza del catálogo que es.
const PARTES = {
  galeriaPaneles: Galeria,
  acordeonFaq: Preguntas,
  headerPildora: Menu,
  botonCristal: Boton,
  textoDestello: Titulo,
}

export default function Parte({ id, ...resto }) {
  const Suya = PARTES[id]
  return <Suya {...resto} />
}
