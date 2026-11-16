# Ejercicio 2 — Romperlo a propósito

| Qué rompés | Código de estado | ¿Qué quedó en `db.json`? |
| --- | --- | --- |
| Un `POST` sin `JSON.stringify` en el `body` | `500` | Nada nuevo. El cuerpo llegó como `"[object Object]"` y no es JSON válido. |
| Un `PUT` mandando solo `{ hecha: true }` | `200` | La tarea 1 quedó como `{ "hecha": true, "id": "1" }`. Se perdió `texto`. |
| Un `DELETE` a un `id` que no existe | `404` | Sin cambios. |
| El mismo `DELETE`, dos veces seguidas | `404` las dos veces | Sin cambios. |
| Un `PATCH` a `/tareas`, sin `id` | `404` | Sin cambios. |

## Preguntas

- El `catch` no se disparó en ninguno de estos casos: para `fetch`, hubo respuesta del servidor aunque el código fuera `4xx` o `5xx`. Hubo que revisar `respuesta.ok` para detectar los errores.
- El `PUT` con solo `hecha` no devolvió error: el servidor reemplazó la tarea por el objeto incompleto. Salió "bien" para el servidor, pero se perdió información.
- Sin `JSON.stringify`, el objeto se convirtió a texto con `String(objeto)`, que da `"[object Object]"`. Ese fue el cuerpo que recibió el servidor.
