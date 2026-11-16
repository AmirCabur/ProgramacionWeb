export default function Perfil({ nombre, rol, lenguajes }) {
  return (
    <div>
      <h3>{nombre}</h3>
      <p>{rol}</p>
      <ul>
        {lenguajes.map((lenguaje) => (
          <li key={lenguaje}>{lenguaje}</li>
        ))}
      </ul>
    </div>
  )
}
