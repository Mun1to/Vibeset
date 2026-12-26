import { trozosDe } from '../lib/marcado'

// Una frase del catálogo con lo poco que se le permite dentro: **negrita** y `código`.
export default function Texto({ texto }) {
  return trozosDe(texto).map((x, i) =>
    x.tipo === 'fuerte' ? <b key={i} className="font-semibold text-tinta">{x.texto}</b>
      : x.tipo === 'codigo' ? <code key={i} className="font-mono text-[0.92em]">{x.texto}</code>
      : <span key={i}>{x.texto}</span>
  )
}
