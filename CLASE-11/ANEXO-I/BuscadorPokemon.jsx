import { useState } from 'react'
import { useFetch } from './useFetch.js'

export default function BuscadorPokemon() {
  const [nombre, setNombre] = useState('')
  const [url, setUrl] = useState(null)
  const { datos, cargando, error } = useFetch(url)

  function buscar() {
    const limpio = nombre.trim().toLowerCase()
    if (limpio) setUrl(`https://pokeapi.co/api/v2/pokemon/${limpio}`)
  }

  return (
    <div>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre del Pokémon"
      />
      <button onClick={buscar}>Buscar</button>

      {cargando && <p>Cargando...</p>}
      {error && <p>Hubo un error: {error}</p>}

      {datos && (
        <div>
          <img src={datos.sprites.front_default} alt={datos.name} width="96" />
          <h3>{datos.name}</h3>
          <p>{datos.types.map((tipo) => tipo.type.name).join(', ')}</p>
        </div>
      )}
    </div>
  )
}
