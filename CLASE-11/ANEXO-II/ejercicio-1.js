const URL = 'http://localhost:3000/tareas'

async function pedir(url, opciones, leerCuerpo = true) {
  const respuesta = await fetch(url, opciones)
  if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`)
  if (!leerCuerpo || respuesta.status === 204) return null
  return respuesta.json()
}

async function main() {
  try {
    const creadas = []

    for (const texto of ['Tarea uno', 'Tarea dos', 'Tarea tres']) {
      const tarea = await pedir(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto, hecha: false }),
      })
      creadas.push(tarea)
      console.log('Creada:', tarea.id, tarea.texto)
    }

    const [primera, segunda, tercera] = creadas

    const marcada = await pedir(`${URL}/${primera.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hecha: true }),
    })
    console.log('PATCH:', marcada)

    const reemplazada = await pedir(`${URL}/${segunda.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...segunda, texto: 'Tarea dos editada' }),
    })
    console.log('PUT:', reemplazada)

    await pedir(`${URL}/${tercera.id}`, { method: 'DELETE' }, false)
    console.log('DELETE:', tercera.id)

    console.log('Lista final:', await pedir(URL))
  } catch (error) {
    console.log('Falló:', error.message)
  }
}

main()
