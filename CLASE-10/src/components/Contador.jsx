import { useState } from 'react'

export default function Contador() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Sumar</button>
      <button onClick={() => setCount(Math.max(count - 1, 0))}>Restar</button>
      <button onClick={() => setCount(0)}>Reiniciar</button>
    </div>
  )
}
