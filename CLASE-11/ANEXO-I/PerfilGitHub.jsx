import { useFetch } from './useFetch.js'

const URL = 'https://api.github.com/users/AmirCabur'

export default function PerfilGitHub() {
  const { datos, cargando, error } = useFetch(URL)

  if (cargando) return <p>Cargando...</p>
  if (error) return <p>Hubo un error: {error}</p>

  return (
    <div>
      <img src={datos.avatar_url} alt={datos.login} width="96" />
      <h3>{datos.name ?? datos.login}</h3>
      <p>{datos.public_repos} repositorios públicos</p>
    </div>
  )
}
