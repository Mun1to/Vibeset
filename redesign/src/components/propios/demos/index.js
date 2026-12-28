import { lazy } from 'react'

// Las demos de las piezas propias nuevas, por la clave de su ficha. Van perezosas
// por lo mismo que el resto: nadie mira cuarenta demos a la vez. Cada demo es el
// escenario de una pieza (su contenido de muestra, hecho con datos reales del
// catálogo) y vive aparte de la pieza para que esta se pueda copiar sola.
export const DEMOS_PROPIOS = {
  textoDestello: lazy(() => import('./TextoDestello')),
  contadorSube: lazy(() => import('./ContadorSube')),
  focoPalabras: lazy(() => import('./FocoPalabras')),
  marcaEstado: lazy(() => import('./MarcaEstado')),
  botonMantener: lazy(() => import('./BotonMantener')),
  deslizaConfirma: lazy(() => import('./DeslizaConfirma')),
  corazonLatido: lazy(() => import('./CorazonLatido')),
  notaAsoma: lazy(() => import('./NotaAsoma')),
  codigoCasillas: lazy(() => import('./CodigoCasillas')),
  menuRamas: lazy(() => import('./MenuRamas')),
  cintaLogos: lazy(() => import('./CintaLogos')),
  tarjetaHolo: lazy(() => import('./TarjetaHolo')),
  galeriaPaneles: lazy(() => import('./GaleriaPaneles')),
  panelFichas: lazy(() => import('./PanelFichas')),
  textoOrbita: lazy(() => import('./TextoOrbita')),
  selectorGoma: lazy(() => import('./SelectorGoma')),
  lineaPensando: lazy(() => import('./LineaPensando')),
  botonMecha: lazy(() => import('./BotonMecha')),
  miraCursor: lazy(() => import('./MiraCursor')),
  botonCristal: lazy(() => import('./BotonCristal')),
  cartaMetal: lazy(() => import('./CartaMetal')),
  textoCae: lazy(() => import('./TextoCae')),
  resplandorAscii: lazy(() => import('./ResplandorAscii')),
  ondasPuntos: lazy(() => import('./OndasPuntos')),
  mallaElastica: lazy(() => import('./MallaElastica')),
  curvasNivel: lazy(() => import('./CurvasNivel')),
  hazLaser: lazy(() => import('./HazLaser')),
  pinturaMetal: lazy(() => import('./PinturaMetal')),
  revealEscalonado: lazy(() => import('./RevealEscalonado')),
}
