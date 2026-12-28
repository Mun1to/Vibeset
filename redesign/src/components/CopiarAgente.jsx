import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useCopiar } from '../lib/copiar'

// El botón principal de una ficha: se lleva la petición entera, tal como se lee.
//
// Al copiar aparece dónde se pega, que es lo que se pregunta quien lo hace por
// primera vez. Y en un aparato que se toca, además, el enlace para seguir en el
// ordenador: quien llega desde el móvil lee aquí y construye allí.
//
// `enlace` es la dirección que se lleva: la de la página, salvo en un encargo, donde
// viaja además lo que se ha escrito.
//
// `children` es otro botón que va a su lado. En el móvil, donde uno cae debajo del otro,
// lo que dice dónde se pega se queda pegado al que se ha pulsado.
//
// `pegar` dice dónde va lo copiado cuando no es en un chat: una orden va en la terminal.
export default function CopiarAgente({ t, texto, etiqueta, pegar, enlace: destino, clase = 'boton-1 w-full', className = '', children }) {
  const [estado, copiar] = useCopiar()
  const [enlace, copiarEnlace] = useCopiar()
  // Una vez copiado, la línea se queda: si se fuera a los dos segundos, el que lee
  // despacio se quedaría sin saber qué hacer con lo que lleva en el portapapeles.
  const [copiado, setCopiado] = useState(false)
  const donde = useRef(null)
  // Sale debajo del botón: si ahí ya no se ve, se acerca.
  useEffect(() => { if (copiado) donde.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [copiado])

  // «Copiado» es más corto que lo que ponía: sin guardar el ancho, el botón se encoge bajo el
  // dedo y el de al lado se le echa encima.
  const [ancho, setAncho] = useState()
  const pulsar = async (e) => {
    setAncho(e.currentTarget.offsetWidth)
    if (await copiar(texto)) setCopiado(true)
  }

  return (
    <div className={`flex flex-wrap gap-x-3 ${className}`}>
      <button type="button" onClick={pulsar} className={clase} style={estado === 'hecho' ? { minWidth: ancho } : undefined}>
        {estado === 'hecho' ? <Check size={17} className="brinca" /> : <Copy size={17} />}
        {estado === 'hecho' ? t.agenteCopiado : (etiqueta ?? t.agenteCopiar)}
      </button>
      {children && <div className="max-sm:order-1 max-sm:w-full max-sm:mt-3">{children}</div>}

      <div ref={donde} className="w-full scroll-mb-4">
        <div role="status">
          {estado === 'fallo' && <p className="mt-2.5 text-sm text-tinta">{t.agenteManual}</p>}
          {copiado && estado !== 'fallo' && (
            <p className="mt-2.5 text-sm text-tinta">{pegar ?? t.agenteDonde}</p>
          )}
        </div>
        {copiado && (
          <button
            type="button"
            onClick={() => copiarEnlace(destino?.() ?? window.location.href)}
            className="solo-tactil min-h-11 items-center text-sm text-left text-tinta underline decoration-linea-viva underline-offset-4 cursor-pointer"
          >
            {enlace === 'hecho' ? t.enlaceCopiado : t.ordenadorCopiar}
          </button>
        )}
      </div>
    </div>
  )
}
