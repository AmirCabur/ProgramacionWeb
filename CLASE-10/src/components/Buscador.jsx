import { useState } from 'react'

const frutas = ['manzana', 'pera', 'naranja', 'banana', 'kiwi', 'mango']

export default function Buscador() {
  const [busqueda, setBusqueda] = useState('')
  const filtradas = frutas.filter((fruta) =>
    fruta.toLowerCase().includes(busqueda.toLowerCase()),
  )

  return (
    <div>
      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar fruta..."
      />
      <ul>
        {filtradas.map((fruta) => (
          <li key={fruta}>{fruta}</li>
        ))}
      </ul>
    </div>
  )
}
