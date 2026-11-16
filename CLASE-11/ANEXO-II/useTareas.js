import { useEffect, useState } from 'react'

const URL = 'http://localhost:3000/tareas'

export function useTareas() {
  const [tareas, setTareas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false

    async function traer() {
      try {
        setCargando(true)
        setError(null)

        const respuesta = await fetch(URL)
        if (!respuesta.ok) throw new Error(`Respondió ${respuesta.status}`)

        const datos = await respuesta.json()
        if (!cancelado) setTareas(datos)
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

  async function crear(texto) {
    try {
      const respuesta = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto, hecha: false }),
      })
      if (!respuesta.ok) throw new Error(`No se pudo crear: ${respuesta.status}`)

      const nueva = await respuesta.json()
      setTareas((anteriores) => [...anteriores, nueva])
      setError(null)
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  async function alternar(tarea) {
    try {
      const respuesta = await fetch(`${URL}/${tarea.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hecha: !tarea.hecha }),
      })
      if (!respuesta.ok) {
        throw new Error(`No se pudo modificar: ${respuesta.status}`)
      }

      const actualizada = await respuesta.json()
      setTareas((anteriores) =>
        anteriores.map((t) => (t.id === actualizada.id ? actualizada : t)),
      )
      setError(null)
    } catch (e) {
      setError(e.message)
    }
  }

  async function borrar(id) {
    try {
      const respuesta = await fetch(`${URL}/${id}`, { method: 'DELETE' })
      if (!respuesta.ok) throw new Error(`No se pudo borrar: ${respuesta.status}`)

      setTareas((anteriores) => anteriores.filter((t) => t.id !== id))
      setError(null)
    } catch (e) {
      setError(e.message)
    }
  }

  return { tareas, cargando, error, crear, alternar, borrar }
}
