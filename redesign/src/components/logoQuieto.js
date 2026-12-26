// El logo tal y como lo pinta `AsciiObject` en su primer instante, letra a letra: se sacó
// leyendo la rejilla de letras que calcula la pieza, no dibujándolo a mano. Es lo que se ve
// en la portada desde que abre hasta que llega el que gira, y pesa medio kilobyte.
//
// La pieza reparte la caja en celdas de 7 px de alto y 4,2 de ancho, y mide su alto desde
// abajo. Por eso el dibujo guarda cuántas filas le quedan debajo (`ABAJO`) y en qué columna
// cae el centro de la caja (`CENTRO`): con eso se coloca encima sin que se note el cambio.
// Si se cambia el logo o las opciones de `LogoAscii`, hay que volver a sacarlo.
export const FILAS_DE_LA_CAJA = 57.143
export const ABAJO = 18
export const CENTRO = 33.34

export const LOGO_QUIETO = [
  '                  ,g@g,                     ,g@g,',
  '                 g@@@@@p                   g@@@@@g_',
  '                g@@@@@@@y                 q@@@@@@@g',
  '               q@@@@@@@@@_               >@@@@@@@@@p',
  '              ;@@@@``4@@@g              .@@@@F \'$@@@y',
  '             .@@@@-c.-d@@@y             q@@@E: :\'@@@@,',
  '             @@@@~:/` \'@@@@_           >@@@@-  :.^@@@g',
  '            g@@@F:/`   7@@@g          .@@@@@   `:.J@@@p',
  '           y@@@B.c-     d@@@L         q@@@@@y   `:.$@@@L',
  '          .@@@$-/r .,   \'@@@@_       >@@@@@@@g,  ::\'@@@@_',
  '         .@@M* \'Lyg@@:   7@@@p       @@@@^7@@@@@y,.-`*#@g',
  '         d*` .yg@@@@@-L  `$@@@L     q@@@E-.\'f$@@@@@g,. \'*k',
  '          .yg@@@@@@M`:~   "@@@@.   ;@@@$- `:.`"M@@@@@@y,.',
  '        ,g@@@@@@M*..:`     4@@@p  .@@@@~    `\':.`*M@@@@@@y_',
  '     ,g@@@@@@M*..:\'`       `$@@B  g@@@E        `\':.\'*#@@@@@gy_',
  '  .g@@@@@@M*..:\'`           ^@@:`;@@@$-           `\':.\'*#@@@@@gy_',
  '  @@@@@M* .:\'`               dF:.@@@@~               `\':.\'*0@@@@p',
  '  $@@@@gy_                   -- g@@@F                    Lyg@@@@@',
  '  \'M$@@@@@gy_                  u@@@$                  .yg@@@@@@#`',
  '    `"M@@@@@@g,_              .@@@@~               .,g@@@@@@#*`',
  '  qg;._\'*#@@@@@@g,            g@@@F             .,g@@@@@@0*`.-;g;',
  ' .@@@@\'!- \'*0@@@@@gy.        y@@@B            .y@@@@@@0P\' -^:@@@@_',
  ' @@@@F::     "M$@@@@y\\      .@@@@-           :g@@@@@P"    `:.d@@@p',
  '>@@@@-::       `@@@@E:      @@@@F           `.@@@@E        ::!@@@@.',
  'd@@@p.;:       g@@@@-:     q@@@$             -d@@@@,       ::`@@@@L',
  'J@@@@,!L_   _y@@@@@^:     .@@@@-             `.#@@@@g_     ;:;@@@@L',
  '\'@@@@@gyyyg@@@@@@#-\'     .@@@@F               `-7@@@@@@gyy;yg@@@@@`',
  ' "&@@@@@@@@@@@@M^-       q@@@B                   \'*0@@@@@@@@@@@@@^',
  '   "M#&$$$#M*"           0@@#`                      "*M0@@@@@$M*',
  '                                                         ````',
].join('\n')
