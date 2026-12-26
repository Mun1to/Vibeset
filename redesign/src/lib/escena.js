// Lo que mide de ancho, en píxeles, la caja para la que se compone una pieza en la pared de
// la portada (el alto son cinco octavos, y cinco séptimos en las dos grandes, que es lo que
// dan de sí sus cuatro casillas). La usan la pared y el script que hace las fotos: con la
// misma medida en los dos sitios, la pieza viva cae exactamente encima de su foto.
//
// 320 es la caja más pequeña en la que cabe casi cualquiera. Como en la pantalla se ve a ese
// tamaño o ampliada, la letra que lleva dentro no se queda más pequeña de lo que es.
const JUSTA = 320

// Las que ahí no caben.
const ANCHAS = {
  tarjetaHolo: 384, textoCae: 384, textoOrbita: 384, matrioska: 384, galeriaPaneles: 384,
  menuRamas: 360, miraCursor: 440, headerPildora: 440, cintaLogos: 440, panelFichas: 360,
}

export const escenaDe = (clave) => ANCHAS[clave] ?? JUSTA
export const altoDe = (ancho, grande = false) => ancho * 5 / (grande ? 7 : 8)
