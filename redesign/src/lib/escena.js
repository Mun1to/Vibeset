// Lo que mide de ancho, en píxeles, la caja para la que se compone una pieza en la pared de
// la portada (el alto son cinco octavos). La usan la pared y el script que hace las fotos: con
// la misma medida en los dos sitios, la pieza viva cae exactamente encima de su foto.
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

// La de una pieza que se enseña como en su página, al buscarla en la portada. El menú de ramas
// se abre hacia abajo y pide más alto.
export const enSuPaginaDe = (clave) => (clave === 'menuRamas' ? 680 : 600)

// Las grandes miden de alto lo que las de al lado, que son la mitad de anchas menos el hueco y
// los bordes que las separan: así los títulos de una fila quedan todos a la misma altura.
const SEPARA = 18
export const altoDe = (ancho, grande = false) => (grande ? (ancho - SEPARA) / 2 : ancho) * (5 / 8)
