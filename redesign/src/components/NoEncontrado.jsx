import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { atajoBuscar, esMac } from '../lib/atajos'
import { rutaDe } from '../lib/rutas'

// Con enlaces de verdad hacen falta callejones sin salida de verdad: una
// dirección equivocada tiene que decirlo, no dejar la portada como si nada.
export default function NoEncontrado({ t, lang }) {
  // En un efecto y no al pintar: esta página también se cocina en el build, y
  // el HTML servido tiene que coincidir con el primer pintado del cliente.
  const [mac, setMac] = useState(false)
  useEffect(() => { setMac(esMac()) }, [])

  return (
    // `mx-auto` y `my-auto`: la columna se centra en el hueco, a lo ancho y a lo
    // alto (quien la envuelve es una columna flex solo cuando hay un 404). Con
    // solo `max-w-2xl` quedaba pegada a la izquierda con medio monitor vacío a la
    // derecha, igual que pasaba con las fichas.
    <section className="px-6 sm:px-10 py-24 max-w-2xl w-fit mx-auto my-auto">
      <h1 className="titulo-seccion">{t.noHayTitulo}</h1>
      <p className="text-lg text-tinta mt-3">{t.noHayTexto}</p>

      <Link
        to={rutaDe('home', null, lang)}
        className="boton-1 mt-7"
      >
        {t.noHayVolver}
      </Link>

      <div className="text-sm text-tinta-suave mt-4">{t.noHayBuscar(atajoBuscar(mac))}</div>
    </section>
  )
}
