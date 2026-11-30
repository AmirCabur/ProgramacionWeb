export function buscarPorTitulo(juegos, texto) {
  const consulta = texto.toLowerCase();
  return juegos.filter((juego) => juego.titulo.toLowerCase().includes(consulta));
}

export function filtrarPorGenero(juegos, genero) {
  if (genero === "Todos") {
    return juegos.filter(() => true);
  }
  return juegos.filter((juego) => juego.genero === genero);
}

export function buscarPorId(juegos, id) {
  return juegos.find((juegos) => juego.id === id);
}

export function hayNoDisponibles(juegos) {
  return juegos.some((juego)=> !juego.disponible)
}

export function todosConPuntajeMinimo(juegos, minimo) {
  return juegos.every((juegos)=> juego.puntaje>= minimo)
}

export function obtenerGeneros(juegos) {

}
