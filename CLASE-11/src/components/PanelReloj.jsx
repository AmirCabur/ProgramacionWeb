import { useState } from 'react'
import Reloj from './Reloj.jsx'

export default function PanelReloj() {
  const [visible, setVisible] = useState(true)

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Ocultar reloj' : 'Mostrar reloj'}
      </button>
      {visible && <Reloj />}
    </div>
  )
}
