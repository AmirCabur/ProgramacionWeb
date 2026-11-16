import { useContadorGuardado } from '../hooks/useContadorGuardado.js'

export default function ContadorDeCafes() {
  const { cuenta, sumar } = useContadorGuardado('cafes')

  return (
    <div>
      <p>Cafés: {cuenta}</p>
      <button onClick={sumar}>Sumar café</button>
    </div>
  )
}
