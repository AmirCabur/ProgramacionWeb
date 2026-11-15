// Ejercicio 1
const soloNombres = productos.map(p => p.nombre);

// Ejercicio 2
const preciosConIVA = productos.map(p => ({
  nombre: p.nombre,
  precioFinal: Math.round(p.precio * 1.21)
}));

// Ejercicio 3
const nombresMuebles = productos
  .filter(p => p.categoria === "Muebles")
  .map(p => p.nombre);

// Ejercicio 4
const producto6 = productos.find(p => p.id === 6);
console.log(`${producto6.nombre} — $${producto6.precio}`);

// Ejercicio 5
const mouse = productos.find(p => p.nombre.includes("Mouse"));
if (mouse) {
  console.log(`Encontrado: ${mouse.nombre}`);
} else {
  console.log("No encontrado");
}

// Ejercicio 6
// 1
const hayMayorA100k = productos.some(p => p.precio > 100000);

// 2
const todosConId = productos.every(p => p.id !== undefined);

// 3
const hayInactivo = productos.some(p => p.activo === false);

// 4
const electronicaConStock = productos
  .filter(p => p.categoria === "Electrónica")
  .every(p => p.stock > 0);

// Ejercicio 7
const valorInventarioConStock = productos
  .filter(p => p.stock > 0)
  .reduce((acc, p) => acc + p.precio * p.stock, 0);

// Ejercicio 8
const nombresFiltrados = productos
  .filter(p => p.activo && p.stock > 0 && p.precio < 20000)
  .map(p => p.nombre);

// Ejercicio 9
const activosPorCategoria = productos
  .filter(p => p.activo)
  .reduce((acc, p) => {
    if (acc[p.categoria] === undefined) {
      acc[p.categoria] = 0;
    }
    acc[p.categoria] = acc[p.categoria] + 1;
    return acc;
  }, {});

// Ejercicio 10
function resumirInventario(productos) {
  return {
    total: productos.length,
    activos: productos.filter(p => p.activo).length,
    sinStock: productos.filter(p => p.stock === 0).length,
    valorTotal: productos.reduce((acc, p) => acc + p.precio * p.stock, 0),
    categorias: productos.reduce((acc, p) => {
      if (acc[p.categoria] === undefined) {
        acc[p.categoria] = 0;
      }
      acc[p.categoria] = acc[p.categoria] + 1;
      return acc;
    }, {})
  };
}
