import { useState } from 'react'
import { useTareas } from './useTareas.js'

export default function ListaTareasCaminoB() {
  const { tareas, cargando, error, crear, alternar, borrar } = useTareas()
  const [texto, setTexto] = useState('')

  async function agregar() {
    if (!texto.trim()) return

    const salioBien = await crear(texto)
    if (salioBien) setTexto('')
  }

  return (
    <div>
      {error && <p>Hubo un error: {error}</p>}
      {cargando && <p>Cargando...</p>}

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={agregar}>Agregar</button>

      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id}>
            <input
              type="checkbox"
              checked={tarea.hecha}
              onChange={() => alternar(tarea)}
            />
            <span
              style={{
                textDecoration: tarea.hecha ? 'line-through' : 'none',
              }}
            >
              {tarea.texto}
            </span>
            <button onClick={() => borrar(tarea.id)}>Borrar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
