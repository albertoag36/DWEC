import { CATEGORIAS, productos } from "./productos.js";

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
      [...productos].filter((producto) => producto.categoria === categoria)
        .length,
    ]),
  );

export const productosAgotados = (productos) =>
  [...productos].filter((producto) => producto.stock === 0);

export const productosEnOferta = (productos) =>
  [...productos].filter((producto) => producto.enOferta);

export const obtenerProductoPorId = (productos, id) =>
  [...productos].find((producto) => producto.id === id);

// export const aniadirProducto = (productos, producto) => [
//   ...productos,
//   producto,
// ];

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

// export const mostrarProductoPorNombre = (productos, nombre) =>
//   [...productos].find((producto) => producto.nombre === nombre);

// export const filtrarProductosCategoria = (productos, categoria) => {
//   if (!CATEGORIAS.includes(categoria)) return;
//   return [...productos].filter((producto) => producto.categoria === categoria);
// };

// export const ordenarNombre = (productos) =>
//   [...productos].sort((a, b) => a.nombre.localeCompare(b.nombre));

// export const ordenarPrecio = (productos) =>
//   [...productos].sort((a, b) => a.precio - b.precio);

// export const ordenarUnidades = (productos) =>
//   [...productos].sort((a, b) => a.stock - b.stock);
