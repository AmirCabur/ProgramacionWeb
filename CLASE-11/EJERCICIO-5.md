# Ejercicio 5 — Code review

1. El efecto se ejecuta despues de cada render. Dentro hace un `fetch` y, cuando llega la respuesta, `setDatos` cambia el estado. Ese cambio provoca otro render, que vuelve a ejecutar el efecto, que vuelve a pedir los datos y a llamar a `setDatos`. El ciclo no termina.

2. La pestaña no va lento, queda atrapada en un ciclo infinito de renders y pedidos. React no alcanza a estabilizarse y el navegador dedica todo el tiempo a repetir el mismo trabajo.

3. Si los datos solo se necesitan al aparecer el componente, el array debe ser `[]`. Si dependen de un valor, por ejemplo una búsqueda o un `id`, debe incluir ese valor: `[busqueda]`. Así el efecto corre al montarse y solo vuelve a correr cuando cambia esa dependencia.

4. "Siempre actualizado" no significa pedir datos en cada render. Se puede actualizar al montar, cuando cambia el parametro relevante, con un boton de refrescar, al recuperar el foco de la ventana o con un intervalo controlado. Lo importante es que el efecto tenga una condicion concreta para volver a ejecutarse y que su limpieza cancele el pedido anterior.
