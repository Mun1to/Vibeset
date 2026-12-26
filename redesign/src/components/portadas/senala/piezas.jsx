import AcordeonFaq from '../../propios/AcordeonFaq'
import BotonCristal from '../../propios/BotonCristal'
import CintaLogos from '../../propios/CintaLogos'
import GaleriaPaneles from '../../propios/GaleriaPaneles'
import TarjetaHolo from '../../propios/TarjetaHolo'
import TextoDestello from '../../propios/TextoDestello'

// Las partes de la web de ejemplo: los componentes del catálogo, tal cual, con los textos y
// los colores de una web que no es la nuestra. Es lo que haría quien se los lleva.
//
// Es la página de quien acaba de terminar, la misma que se hace en el primer encargo. Los
// cuatro proyectos son pantallas que hizo un agente (LICENSING.md dice cuál y cuándo).
const FOTOS = import.meta.glob('../../../assets/senala/{es,en}/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const PROYECTOS = ['turnos', 'piso', 'cita', 'recetas']

function Titulo({ w }) {
  return (
    <TextoDestello disparo="hover" color="#f6f1e7" destello="#f59e0b" ancho={0.2} velocidad={1.6} className="p3-titulo">
      {w.titulo[0]}<br />{w.titulo[1]}
    </TextoDestello>
  )
}

function Boton({ w }) {
  return <BotonCristal tono="#b45309" className="p3-boton">{w.boton}</BotonCristal>
}

function Carne({ w, lang }) {
  return <TarjetaHolo nombre={w.nombre} cargo={w.cargo} usuario={w.con} estado={w.estado} disposicion="horizontal" idioma={lang} className="p3-carne" />
}

function Galeria({ w, lang }) {
  return (
    <GaleriaPaneles
      paneles={w.proyectos.map((x, i) => ({ id: PROYECTOS[i], imagen: FOTOS[`../../../assets/senala/${lang}/${PROYECTOS[i]}.webp`], ...x }))}
      rotulo={w.hecho}
      className="p3-galeria"
    />
  )
}

function Preguntas({ w, abierta = null }) {
  return <AcordeonFaq items={w.preguntas} abiertaAlEmpezar={abierta} className="p3-acordeon" />
}

// La cinta está parada hasta que se señala: en la portada solo se mueve solo el logo.
function Cinta({ w, lang }) {
  return <CintaLogos items={w.sabe.map((nombre) => ({ nombre }))} rotulo={w.usa} idioma={lang} hueco={40} alPasar="sigue" botonPausa={false} className="p3-cinta" />
}

// Cada parte, con el nombre de la pieza del catálogo que es.
const PARTES = {
  galeriaPaneles: Galeria,
  acordeonFaq: Preguntas,
  tarjetaHolo: Carne,
  cintaLogos: Cinta,
  botonCristal: Boton,
  textoDestello: Titulo,
}

export default function Parte({ id, ...resto }) {
  const Suya = PARTES[id]
  return <Suya {...resto} />
}
