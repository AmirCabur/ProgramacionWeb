import { useEffect, useState } from 'react'

export function useContadorGuardado(clave, inicial = 0) {
  const [cuenta, setCuenta] = useState(() => {
    const guardado = localStorage.getItem(clave)
    return guardado === null ? inicial : Number(guardado)
  })

  useEffect(() => {
    localStorage.setItem(clave, String(cuenta))
  }, [clave, cuenta])

  function sumar() {
    setCuenta((actual) => actual + 1)
  }

  return { cuenta, sumar }
}
