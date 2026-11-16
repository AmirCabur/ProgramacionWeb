import { useState } from 'react'

export default function ListaCompras() {
  const [items, setItems] = useState([])
  const [nuevo, setNuevo] = useState('')

  function agregar() {
    if (!nuevo.trim()) return
    setItems([...items, { id: Date.now(), nombre: nuevo, comprado: false }])
    setNuevo('')
  }

  function toggle(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, comprado: !item.comprado } : item,
      ),
    )
  }

  function eliminar(id) {
    setItems(items.filter((item) => item.id !== id))
  }

  const faltan = items.filter((item) => !item.comprado).length

  return (
    <div>
      <input
        type="text"
        value={nuevo}
        onChange={(e) => setNuevo(e.target.value)}
        placeholder="Nuevo ítem..."
        onKeyDown={(e) => e.key === 'Enter' && agregar()}
      />
      <button onClick={agregar}>Agregar</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <input
              type="checkbox"
              checked={item.comprado}
              onChange={() => toggle(item.id)}
            />
            <span
              style={{
                textDecoration: item.comprado ? 'line-through' : 'none',
              }}
            >
              {item.nombre}
            </span>
            <button onClick={() => eliminar(item.id)}>✕</button>
          </li>
        ))}
      </ul>
      <p>Faltan comprar: {faltan}</p>
    </div>
  )
}
