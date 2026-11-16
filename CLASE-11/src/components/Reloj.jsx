import { useEffect, useState } from 'react'

export default function Reloj() {
  const [hora, setHora] = useState(() => new Date().toLocaleTimeString('es-AR'))

  useEffect(() => {
    const id = setInterval(() => {
      console.log('tic')
      setHora(new Date().toLocaleTimeString('es-AR'))
    }, 1000)

    return () => clearInterval(id)
  }, [])

  return <p>{hora}</p>
}
