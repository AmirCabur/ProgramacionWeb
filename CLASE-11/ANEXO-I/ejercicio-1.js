const URL = 'https://jsonplaceholder.typicode.com/users'

function traerConThen(url) {
  fetch(url)
    .then((respuesta) => {
      if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`)
      return respuesta.json()
    })
    .then((usuarios) => {
      console.log(
        'Con .then():',
        usuarios.map((usuario) => usuario.name),
      )
    })
    .catch((error) => console.log('Falló con .then():', error.message))
}

async function traerConAsyncAwait(url) {
  try {
    const respuesta = await fetch(url)
    if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`)

    const usuarios = await respuesta.json()
    console.log(
      'Con async/await:',
      usuarios.map((usuario) => usuario.name),
    )
  } catch (error) {
    console.log('Falló con async/await:', error.message)
  }
}

traerConThen(URL)
traerConAsyncAwait(URL)
traerConThen(`${URL}/no-existe`)
