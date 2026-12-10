import { CATEGORIAS } from "./productos.js";

/**
 * Descripción breve de lo que hace.
 *@param{Object[]} productos
 *@param{number|string} id
 *@returns {Object[]} Qué devuelve
 */
export const nombreDeLaFuncion = (productos, id) => {
  // Se programa en el paso 4
};

// Si la función…	            Devuelve
// cambia, filtra u ordena	    Object[] nuevo ([] si no hay ninguno)
// busca un producto concreto	el producto o null
// resume	                    un number o un objeto
// valida	                    string[] con los errores ([] si todo es correcto)

export const valorAlmacen = (productos) =>
  productos.reduce(
    (acumulador, producto) => acumulador + producto.precio * producto.stock,
    0,
  );

export const precioMedio = (productos) =>
  productos.reduce((acumulador, producto) => acumulador + producto.precio, 0) /
  productos.length;

export const productoMasCaro = (productos) =>
  [...productos].sort((a, b) => b.precio - a.precio)[0];

export const contarPorCategoria = (productos) =>
  Object.fromEntries(
    CATEGORIAS.map((categoria) => [
      categoria,
      productos.filter((producto) => producto.categoria === categoria)
        .length,
    ]),
  );

export const productosAgotados = (productos) =>
  productos.filter((producto) => producto.stock === 0);

export const productosEnOferta = (productos) =>
  productos.filter((producto) => producto.enOferta);

export const obtenerProductoPorId = (productos, id) =>
  productos.find((producto) => producto.id === id);

export const buscarProductos = (productos, nombre) =>
  nombre.trim() === '' ? productos :
    productos.filter((producto) => producto.nombre.toLocaleLowerCase().includes(nombre.toLocaleLowerCase()));

export const filtrarPorCategoria = (productos, categoria) =>
  categoria === 'Todas' ? productos : productos.filter((producto) => producto.categoria === categoria);

export const ordenarProductos = (productos, campo) => {
  switch (campo) {
    case 'nombre':
      return [...productos].sort((a, b) => a.nombre.localeCompare(b.nombre)).map(producto => producto.nombre);
    case 'precio':
      return [...productos].sort((a, b) => a.precio - b.precio).map(producto => producto.nombre);
    case 'stock':
      return [...productos].sort((a, b) => a.stock - b.stock).map(producto => producto.nombre + '(' + producto.stock + ' uds.)');
    default:
      return
  }
}

export const resumenTienda = (productos) => {
  return {
    productos: productos.length,
    unidadesStock: productos.reduce((acumulador, producto) => acumulador + producto.stock, 0),
    agotados: productosAgotados(productos).length,
    enOferta: productosEnOferta(productos).length,
    valorAlmacen: valorAlmacen(productos),
    precioMedio: precioMedio(productos)
  }
}

export const agregarProducto = (productos, producto) => {
  if (!validarProducto(producto)) return

  return productos.length === 0 ? [
    ...productos,
    { ...producto, id: 1, enOferta: false }
  ] : [
    ...productos,
    { ...producto, id: productos[productos.length - 1].id + 1, enOferta: false }
  ];
}

export const validarProducto = (producto) => {
  if (producto.nombre.trim() === '') return false
  if (!CATEGORIAS.includes(producto.categoria)) return false
  if (producto.precio < 0) return false
  if (producto.stock < 0) return false

  return true
}

// export const editarProducto = (productos, producto) => {
//   const cambios = {};

//   if ("nombre" in producto) cambios.nombre = producto.nombre;
//   if ("categoria" in producto) cambios.categoria = producto.categoria;
//   if ("precio" in producto) cambios.precio = producto.precio;
//   if ("stock" in producto) cambios.stock = producto.stock;
//   if ("enOferta" in producto) cambios.enOferta = producto.enOferta;

//   return [...productos].map((p) =>
//     p.id === producto.id ? { ...p, ...cambios } : p,
//   );
// };

// export const eliminarProducto = (productos, id) =>
//   [...productos].filter((producto) => producto.id !== id);

// export const aniadirStock = (productos, id, cantidad) =>
//   [...productos].map((producto) =>
//     producto.id === id
//       ? { ...producto, stock: producto.stock + cantidad }
//       : producto,
//   );

// export const ponerProductoOferta = (productos, id) =>
//   [...productos].map((producto) =>
//     producto.id === id ? { ...producto, enOferta: true } : producto,
//   );

// export const quitarProductoOferta = (productos, id) =>
//   [...productos].map((producto) =>
//     producto.id === id ? { ...producto, enOferta: false } : producto,
//   );

// export const aplicarDescuentoCategoria = (productos, categoria, descuento) => {
//   if (!CATEGORIAS.includes(categoria)) return;
//   [...productos].map((producto) =>
//     producto.categoria === categoria
//       ? {
//           ...producto,
//           precio: producto.precio - (producto.precio - descuento / 100),
//         }
//       : producto,
//   );
// };