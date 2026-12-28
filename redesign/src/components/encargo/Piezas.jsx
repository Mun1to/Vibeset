import { huecosDe, trozosDePlantilla, valoresDe } from '../../lib/encargo'
import captura_es from '../../assets/vscode-es.webp'
import captura_en from '../../assets/vscode-en.webp'

// Un archivo que se escribe solo con lo que se va rellenando. Lo que falta, entre corchetes.
export function Archivo({ encargo, muestra, campos, lang }) {
  const huecos = huecosDe(encargo, lang)
  const valores = valoresDe(encargo, campos, lang)
  const lineas = encargo.peticion.map((p) => p[lang].texto).join('\n\n').split('\n')
  return (
    <figure className="m-0 border border-linea-viva">
      <figcaption className="px-4 py-2 border-b border-linea-viva text-sm font-bold text-tinta">{muestra.archivo}</figcaption>
      <pre data-copiar className="m-0 p-4 text-sm leading-[1.6] text-tinta whitespace-pre-wrap break-words">
        {lineas.map((linea, n) => (
          <span key={n} className="block min-h-[1.6em]">
            {trozosDePlantilla(linea, valores, huecos).map((x, i) =>
              !x.id ? <span key={i}>{x.texto}</span>
                : <span key={i} className={x.lleno ? 'border-b-2 border-tinta' : 'border-b border-dashed border-tinta-suave text-tinta-suave'}>{x.texto}</span>
            )}
          </span>
        ))}
      </pre>
    </figure>
  )
}

export function Captura({ paso, lang }) {
  return (
    <figure className="m-0">
      <img
        src={lang === 'en' ? captura_en : captura_es} width="1000" height="640"
        alt={lang === 'en' ? 'VS Code welcome screen with the Open Folder button' : 'Pantalla de bienvenida de VS Code con el botón Abrir carpeta'}
        className="block w-full h-auto outline outline-1 outline-tinta"
      />
      <figcaption className="mt-4 text-sm text-tinta-suave text-pretty">{paso[lang].pie}</figcaption>
    </figure>
  )
}
