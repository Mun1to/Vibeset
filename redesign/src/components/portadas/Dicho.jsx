// Lo que dicen las tres portadas nada más entrar: qué se aprende, para quién es y qué es un
// agente, que es la palabra que hay que conocer para lo demás. `sinAgente`, cuando la portada
// lo explica más abajo, donde hace falta. Lo de «gratis» va al lado del botón, y en el
// teléfono, donde el botón está en la barra, sigue la misma frase.
export default function Dicho({ p, sinAgente }) {
  return (
    <>
      <h1 className="titular">{p.titular}</h1>
      <div className="bajada">
        <p className="text-tinta">{p.para}<span className="lg:hidden"> {p.gratis}.</span></p>
        {!sinAgente && <p>{p.sub}</p>}
      </div>
    </>
  )
}
