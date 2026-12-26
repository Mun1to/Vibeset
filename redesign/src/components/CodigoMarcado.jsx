import './codigo.css'

// Un trozo de código con la numeración de su archivo y las líneas de las que se habla,
// marcadas. Oscuro en los dos temas, como todas las ventanas de código de la web.
export default function CodigoMarcado({ archivo, desde, marca, texto }) {
  return (
    <figure className="lg-codigo">
      <figcaption>{archivo}</figcaption>
      <pre>
        <code>
          {texto.split('\n').map((linea, i) => {
            const n = desde + i
            const marcada = marca.includes(n)
            const Linea = marcada ? 'mark' : 'span'
            return (
              <Linea key={n} className="lg-linea">
                <span aria-hidden="true" className="lg-numero">{n}</span>
                <span>{linea || ' '}</span>
              </Linea>
            )
          })}
        </code>
      </pre>
    </figure>
  )
}
