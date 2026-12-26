import Texto from './Texto'

// El botón que estropea a propósito la demo de encima, y qué hay que mirar para verlo.
// Lo llevan las fichas de «Para tu primera web»: quien empieza aprende antes a reconocer un
// fallo viéndolo que leyendo una lista. El hueco del texto está siempre, porque si
// apareciera y desapareciera, lo de debajo daría un salto con cada pulsación.
export default function MiraloRoto({ roto, poner, texto, t }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3">
      <button type="button" aria-pressed={roto} onClick={() => poner(!roto)} className="boton-2">
        {roto ? t.rotoVolver : t.rotoVer}
      </button>
      <p role="status" className="text-sm text-tinta flex-1 min-w-[14rem] text-pretty">
        {roto && <Texto texto={texto} />}
      </p>
    </div>
  )
}
