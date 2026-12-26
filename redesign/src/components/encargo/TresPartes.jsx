// Un paso que se hace tocando: lo que hay que hacer, la pieza y sus mandos.
//
// Son tres hijos de la misma rejilla y no dos columnas: en un móvil la pieza va justo
// debajo de lo que hay que hacer, con los mandos a mano, y en un ordenador, al lado.
export default function TresPartes({ cabeza, pieza, mandos }) {
  return (
    <>
      <div className="px-5 sm:px-9 pt-8 lg:pt-10 min-w-0">{cabeza}</div>
      <div className="px-5 sm:px-9 py-7 lg:py-8 min-w-0 bg-panel max-lg:mt-6 max-lg:border-y lg:border-l border-linea lg:col-start-2 lg:row-start-1 lg:row-span-2">
        {pieza}
      </div>
      <div className="px-5 sm:px-9 pb-8 lg:pb-10 min-w-0">{mandos}</div>
    </>
  )
}
