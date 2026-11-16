import PanelReloj from './components/PanelReloj.jsx'
import ContadorRenders from './components/ContadorRenders.jsx'
import Ficha from './components/Ficha.jsx'
import ContadorDeVisitas from './components/ContadorDeVisitas.jsx'
import ContadorDeCafes from './components/ContadorDeCafes.jsx'
import PerfilGitHub from '../ANEXO-I/PerfilGitHub.jsx'
import BuscadorPokemon from '../ANEXO-I/BuscadorPokemon.jsx'
import ListaTareasCaminoA from '../ANEXO-II/ListaTareasCaminoA.jsx'
import ListaTareasCaminoB from '../ANEXO-II/ListaTareasCaminoB.jsx'
import './App.css'

function App() {
  return (
    <main>
      <h1>Clase 11</h1>

      <section className="ejercicio">
        <h2>Ejercicio 1</h2>
        <PanelReloj />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 2</h2>
        <ContadorRenders />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 3</h2>
        <Ficha nombre="Ana" rol="Desarrolladora" />
        <Ficha nombre="Luis" rol="Diseñador" />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 4</h2>
        <ContadorDeVisitas />
        <ContadorDeCafes />
      </section>

      <section className="ejercicio">
        <h2>Ejercicio 5</h2>
        <p>Las respuestas están en EJERCICIO-5.md.</p>
      </section>

      <section className="ejercicio">
        <h2>Anexo I</h2>
        <PerfilGitHub />
        <BuscadorPokemon />
      </section>

      <section className="ejercicio">
        <h2>Anexo II</h2>
        <h3>Camino A</h3>
        <ListaTareasCaminoA />
        <h3>Camino B</h3>
        <ListaTareasCaminoB />
      </section>
    </main>
  )
}

export default App
