# Ejercicio 5 — Code review

1. **Escritura dentro de un `useEffect`.** El `POST` de bienvenida se ejecuta al montar el componente. En desarrollo, `StrictMode` monta dos veces, así que crea notas que el usuario no pidió. Debe ir en la función de un evento, no en un efecto.

2. **`body` sin `JSON.stringify`.** El objeto se envía como `"[object Object]"`, el servidor no puede interpretarlo y responde `500`. Hay que convertir el objeto a texto con `JSON.stringify`.

3. **Mutación del estado con `push`.** `notas.push(nueva)` modifica el mismo array y `setNotas(notas)` recibe la misma referencia. React no detecta el cambio y la pantalla no se actualiza. Hay que crear un array nuevo: `setNotas((anteriores) => [...anteriores, nueva])`.

4. **`.json()` sobre la respuesta de un `DELETE`.** Muchos servidores responden `204 No Content`, con el cuerpo vacío. Llamar a `.json()` ahí lanza `SyntaxError: Unexpected end of JSON input`. En un `DELETE` no hace falta leer el cuerpo; si se lee, hay que contemplar el `204`.

5. **Falta chequear `respuesta.ok` y faltan `try`/`catch` en todos los pedidos.** Un `4xx` o `5xx` no hace que `fetch` rechace la promesa. Sin el chequeo, el código sigue como si hubiera funcionado y el error pasa desapercibido. Cada pedido debe verificar `respuesta.ok` y manejar el error.
