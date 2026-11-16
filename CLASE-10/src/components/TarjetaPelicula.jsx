export default function TarjetaPelicula({ titulo, año, vista }) {
  return (
    <li>
      <h3>
        {titulo}
        {vista && " ✓"}
      </h3>
      <p>{año}</p>
    </li>
  )
}
