import { useEffect, useState } from 'react'

export default function Ficha({ nombre, rol }) {
  const clave = `favorito-${nombre}`
  const [favorito, setFavorito] = useState(
    () => localStorage.getItem(clave) === 'true',
  )

  useEffect(() => {
    localStorage.setItem(clave, String(favorito))
  }, [clave, favorito])

  return (
    <div>
      <h3>{nombre}</h3>
      <p>{rol}</p>
      <button onClick={() => setFavorito(!favorito)}>
        {favorito ? '★ Favorito' : '☆ Favorito'}
      </button>
    </div>
  )
}
