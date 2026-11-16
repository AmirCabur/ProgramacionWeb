import { useContadorGuardado } from '../hooks/useContadorGuardado.js'

export default function ContadorDeVisitas() {
  const { cuenta, sumar } = useContadorGuardado('visitas')

  return (
    <div>
      <p>Visitas: {cuenta}</p>
      <button onClick={sumar}>Sumar visita</button>
    </div>
  )
}
