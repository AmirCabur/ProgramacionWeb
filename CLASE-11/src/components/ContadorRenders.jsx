import { useRef, useState } from 'react'

export default function ContadorRenders() {
  const [clicks, setClicks] = useState(0)
  const renders = useRef(0)

  renders.current += 1

  return (
    <div>
      <p>Clicks: {clicks}</p>
      <p>Renders: {renders.current}</p>
      <button onClick={() => setClicks(clicks + 1)}>Hacer click</button>
    </div>
  )
}
