import { useState } from 'react'
import Revisada from './Revisada'
import Texto from '../Texto'
import { fechaLarga } from '../../lib/fecha'
import { useVentana } from '../../lib/ventana'
import './skill.css'

// Lo que contestó, partido en sus párrafos y en sus puntos numerados. No se cambia ni una
// palabra: cada punto trae lo que pasa, por qué y el arreglo, y aquí va una frase por línea.
function partes(texto) {
  return texto.split('\n\n').map((parrafo) => {
    const n = /^(\d+)\. ([^]*)$/.exec(parrafo)
    if (!n) return { texto: parrafo }
    const [, que, resto] = /^(\*\*.*?\*\*,?[^`]*`[^`]*`\.) ([^]*)$/.exec(n[2])
    const corte = resto.search(/\*\*(Arreglo|Fix):\*\*/)
    const porque = resto.slice(0, corte).trim().split(/(?<=\.) (?=[A-ZÁÉÍÓÚ`])/)
    return { numero: n[1], que, sigue: [...porque, resto.slice(corte)] }
  })
}

// Un uso de verdad: lo que se escribe, lo que contesta y la página de la que habla.
export default function EjemploSkill({ ejemplo, lang, t }) {
  const [cual, poner] = useState(null)
  const { w, letra, desde } = useVentana()
  const { escribes, contesta } = ejemplo[lang]
  // En el ordenador la página se ve entera; en un móvil, hasta donde se ven los dos fallos
  // gordos.
  const movil = !desde(640)
  const escala = movil ? (w - letra * (2 * (w < 380 ? 16 : 24) + 52)) / 390 : w < 1536 ? 0.86 : 1

  let punto = -1
  return (
    <section className="sk-ejemplo">
      <div className="sk-escribes">
        <h2>{t.skillEscribes}</h2>
        <p className="font-mono"><span aria-hidden="true">&gt; </span>{escribes}</p>
      </div>

      <Revisada
        ejemplo={ejemplo} lang={lang} escala={escala} tope={movil ? 400 : undefined}
        cual={cual} poner={poner} titulo={t.skillPagina} cota={t.skillAncho}
      />

      <div className="sk-contesta">
        <h2>{t.skillContesta}</h2>
        {partes(contesta).map((p) => {
          if (!p.numero) return <p key={p.texto} className="sk-suelto"><Texto texto={p.texto} /></p>
          const i = ++punto
          return (
            <div
              key={p.numero}
              className="sk-punto"
              data-activo={cual === i || undefined}
              onPointerEnter={() => poner(i)}
              onPointerLeave={() => poner(null)}
            >
              <span className="sk-numero">{p.numero}.</span>
              <div>
                <p className="sk-que"><Texto texto={p.que} /></p>
                {p.sigue.map((frase) => <p key={frase}><Texto texto={frase} /></p>)}
              </div>
            </div>
          )
        })}
        <p className="sk-quien">{t.skillQuien(ejemplo.modelo, fechaLarga(ejemplo.fecha, lang))}</p>
      </div>
    </section>
  )
}
