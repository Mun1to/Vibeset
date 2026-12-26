import { Check, Copy } from 'lucide-react'
import { useCopiar } from '../lib/copiar'

// Un comando para pegar, con su botón. Van sueltos y no juntos porque Claude Code lee el
// primero y toma lo que venga detrás como si fuera parte de él.
export default function Orden({ t, texto }) {
  const [estado, copiar] = useCopiar()
  return (
    <button type="button" data-copiar onClick={() => copiar(texto)} className="mt-1.5 flex w-full min-h-12 items-center gap-3 rounded-[12px] border border-linea-viva bg-panel px-3.5 text-left cursor-pointer hover:border-tinta transition-colors">
      <code className="min-w-0 flex-1 font-mono text-[13px] break-words">{texto}</code>
      {estado === 'hecho' ? <Check size={16} className="text-esmeralda brinca shrink-0" /> : <Copy size={16} className="shrink-0" />}
      <span className="sr-only">{t.compCopy}</span>
    </button>
  )
}
