import { useEffect, useState } from 'react'

const URL = 'http://localhost:3000/tareas'

export default function ListaTareasCaminoA() {
  const [tareas, setTareas] = useState([])
  const [texto, setTexto] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  async function traerTareas() {
    try {
      const respuesta = await fetch(URL)
      if (!respuesta.ok) throw new Error(`Respondió ${respuesta.status}`)

      setTareas(await respuesta.json())
      setError(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    let cancelado = false

    async function traer() {
      try {
        const respuesta = await fetch(URL)
        if (!respuesta.ok) throw new Error(`Respondió ${respuesta.status}`)

        const datos = await respuesta.json()
        if (!cancelado) {
          setTareas(datos)
          setError(null)
        }
      } catch (e) {
        if (!cancelado) setError(e.message)
      } finally {
        if (!cancelado) setCargando(false)
      }
    }

    traer()

    return () => {
      cancelado = true
    }
  }, [])

  async function agregar() {
    if (!texto.trim()) return

    try {
      const respuesta = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto, hecha: false }),
      })
      if (!respuesta.ok) throw new Error(`Respondió ${respuesta.status}`)

      setTexto('')
      await traerTareas()
    } catch (e) {
      setError(e.message)
    }
  }

  async function alternar(tarea) {
    try {
      const respuesta = await fetch(`${URL}/${tarea.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hecha: !tarea.hecha }),
      })
      if (!respuesta.ok) throw new Error(`Respondió ${respuesta.status}`)

      await traerTareas()
    } catch (e) {
      setError(e.message)
    }
  }

  async function borrar(id) {
    try {
      const respuesta = await fetch(`${URL}/${id}`, { method: 'DELETE' })
      if (!respuesta.ok) throw new Error(`Respondió ${respuesta.status}`)

      await traerTareas()
    } catch (e) {
      setError(e.message)
    }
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
