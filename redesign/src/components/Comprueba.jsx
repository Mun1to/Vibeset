import { useId, useState } from 'react'
import { useCopiar } from '../lib/copiar'

// «Comprueba que ha salido bien»: dos o tres cosas que se HACEN y se miran, debajo
// de cada petición que se copia. Es la mitad del oficio que un agente no hace por
// ti, y vale igual para un concepto, un componente o un paso de /start.
//
// Lo marcado se guarda en este navegador, con una clave por ficha: quien prueba lo
// del móvil ahora y lo del ordenador por la noche encuentra las casillas como las
// dejó. No sale de aquí.
//
// Lo que se queda sin marcar es lo que no sale, así que con eso se escribe el
// mensaje para el agente. Nadie tiene que explicar el fallo de memoria.
const clave = (id) => `vibeset-comprobado-${id}`

function leer(id, cuantos) {
  try {
    const guardado = JSON.parse(localStorage.getItem(clave(id)) ?? '[]')
    return Array.isArray(guardado) ? guardado.filter((n) => n < cuantos) : []
  } catch { return [] }
}

// Quien lo pinta le pone `key={id}`: así, al pasar de una ficha a otra, se leen las
// casillas de la nueva y no se arrastran las de antes.
//
// `aviso` cambia el mensaje de lo que falla cuando no va para quien escribió el código:
// en un paso que es de otra web, por ejemplo. `como` es el nivel del título, que en un
// paso de /start va debajo del título del paso.
export default function Comprueba({ t, lang, id, pasos, aviso: avisar = t.compruebaAviso, como: Titulo = 'h2', className = '' }) {
  const titulo = useId()
  const [hechos, setHechos] = useState(() => leer(id, pasos.length))
  const [estado, copiar] = useCopiar()

  const alternar = (n) => {
    const nuevos = hechos.includes(n) ? hechos.filter((x) => x !== n) : [...hechos, n]
    setHechos(nuevos)
    try { localStorage.setItem(clave(id), JSON.stringify(nuevos)) } catch { /* sin almacenamiento */ }
  }

  const faltan = pasos.filter((_, i) => !hechos.includes(i))
  const aviso = avisar(faltan.map((p) => `- ${p[lang]}`).join('\n'))

  return (
    <section aria-labelledby={titulo} className={className}>
      <Titulo id={titulo} className="text-lg font-bold tracking-tight">{t.compruebaTitulo}</Titulo>

      <ul className="mt-2 border-b border-linea">
        {pasos.map((p, i) => (
          <li key={i} className="border-t border-linea">
            <label className="flex items-start gap-3 min-h-12 py-3 cursor-pointer">
              <input
                type="checkbox"
                className="casilla mt-px"
                checked={hechos.includes(i)}
                onChange={() => alternar(i)}
              />
              <span className="text-sm text-tinta text-pretty">
                {p[lang]}
                {p.solo === 'ordenador' && (
                  <span className="text-tinta-suave"> ({t.compruebaSolo})</span>
                )}
              </span>
            </label>
          </li>
        ))}
      </ul>

      {/* El sitio de esta línea es siempre el mismo, marques lo que marques: si
          apareciera y desapareciera, lo de debajo saltaría con cada casilla. */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 min-h-11 mt-3" role="status">
        {faltan.length === 0 ? (
          <p className="text-sm font-semibold text-tinta">{t.compruebaBien}</p>
        ) : (
          <>
            <p className="text-sm text-tinta-suave flex-1 min-w-[15rem] text-pretty">{t.compruebaFalla}</p>
            <button type="button" onClick={() => copiar(aviso)} className="boton-2">
              {estado === 'hecho' ? t.agenteCopiado : t.compruebaCopiar}
            </button>
          </>
        )}
      </div>
      {estado === 'fallo' && (
        <pre className="mt-3 p-3 border border-linea text-xs whitespace-pre-wrap">{aviso}</pre>
      )}
    </section>
  )
}
