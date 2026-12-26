import { useState } from 'react'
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
export default function CopiarAgente({ t, texto, etiqueta, enlace: destino, className = '' }) {
  const [estado, copiar] = useCopiar()
  const [enlace, copiarEnlace] = useCopiar()
  // Una vez copiado, la línea se queda: si se fuera a los dos segundos, el que lee
  // despacio se quedaría sin saber qué hacer con lo que lleva en el portapapeles.
  const [copiado, setCopiado] = useState(false)

  const pulsar = async () => { if (await copiar(texto)) setCopiado(true) }

  return (
    <div className={className}>
      <button type="button" onClick={pulsar} className="boton-1 w-full">
        {estado === 'hecho' ? <Check size={17} className="brinca" /> : <Copy size={17} />}
        {estado === 'hecho' ? t.agenteCopiado : (etiqueta ?? t.agenteCopiar)}
      </button>

      <div role="status">
        {estado === 'fallo' && <p className="mt-2.5 text-sm text-tinta">{t.agenteManual}</p>}
        {copiado && estado !== 'fallo' && (
          <p className="mt-2.5 text-sm text-tinta">{t.agenteDonde}</p>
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
  )
}
