import Perfil from './components/Perfil.jsx'
import TarjetaPelicula from './components/TarjetaPelicula.jsx'
import Contador from './components/Contador.jsx'
import Acordeon from './components/Acordeon.jsx'
import Buscador from './components/Buscador.jsx'
import ListaCompras from './components/ListaCompras.jsx'
import './App.css'

const peliculas = [
  { id: 1, titulo: 'Interstellar', año: 2014, vista: false },
  { id: 2, titulo: 'The Dark Knight', año: 2008, vista: true },
  { id: 3, titulo: 'Inception', año: 2010, vista: false },
  { id: 4, titulo: 'Oppenheimer', año: 2023, vista: true },
]

function App() {
  return (
    <main>
      <section className="ejercicio">
        <h1>Amir</h1>
        <p>Desarrollador</p>
        <ul>
          <li>JavaScript</li>
          <li>React</li>
          <li>CSS</li>
        </ul>
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 2</h2>
        <Perfil
          nombre="Ana"
          rol="Desarrolladora"
          lenguajes={['JavaScript', 'React', 'CSS']}
        />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 3</h2>
        <ul>
          {peliculas.map((pelicula) => (
            <TarjetaPelicula
              key={pelicula.id}
              titulo={pelicula.titulo}
              año={pelicula.año}
              vista={pelicula.vista}
            />
          ))}
        </ul>
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 4</h2>
        <Contador />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 5</h2>
        <Acordeon
          titulo="¿Qué es React?"
          contenido="Una biblioteca para construir interfaces de usuario."
        />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 6</h2>
        <Buscador />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 7</h2>
        <ListaCompras />
      </section>
    </main>
  )
}

export default App
