// Lo que dicen las tres portadas nada más entrar: qué se aprende, para quién es y qué es un
// agente, que es la palabra que hay que conocer para lo demás.
export default function Dicho({ p }) {
  return (
    <>
      <h1 className="titular">{p.titular}</h1>
      <div className="bajada">
        <p className="text-tinta">{p.para}</p>
        <p>{p.sub}</p>
      </div>
    </>
  )
}
