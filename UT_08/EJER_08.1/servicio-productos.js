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
      productos.filter((producto) => producto.categoria === categoria).length,
    ]),
  );

export const productosAgotados = (productos) =>
  productos.filter((producto) => producto.stock === 0);

export const productosEnOferta = (productos) =>
  productos.filter((producto) => producto.enOferta);

export const obtenerProductoPorId = (productos, id) =>
  productos.find((producto) => producto.id === id);

export const buscarProductos = (productos, nombre) =>
  nombre.trim() === ""
    ? productos
    : productos.filter((producto) =>
        producto.nombre
          .toLocaleLowerCase()
          .includes(nombre.toLocaleLowerCase()),
      );

export const filtrarPorCategoria = (productos, categoria) =>
  categoria === "todas"
    ? productos
    : productos.filter((producto) => producto.categoria === categoria);

export const ordenarProductos = (productos, campo, checked = false) => {
  let listaOrdenada = []
  switch (campo) {
    case "nombre":
      listaOrdenada = [...productos]
        .sort((a, b) => a.nombre.localeCompare(b.nombre))
      break
    case "precio":
      listaOrdenada = [...productos]
        .sort((a, b) => a.precio - b.precio)
      break
    case "stock":
      listaOrdenada = [...productos]
        .sort((a, b) => a.stock - b.stock)
      break
    default:
      listaOrdenada = []
  }
  return checked ? listaOrdenada.reverse() : listaOrdenada
}

export const resumenTienda = (productos) => {
  return {
    productos: productos.length,
    unidadesStock: productos.reduce(
      (acumulador, producto) => acumulador + producto.stock,
      0,
    ),
    agotados: productosAgotados(productos).length,
    enOferta: productosEnOferta(productos).length,
    valorAlmacen: valorAlmacen(productos),
    precioMedio: precioMedio(productos),
  };
};

export const agregarProducto = (productos, producto) => {
  if (!validarProducto(producto)) return;

  return productos.length === 0
    ? [...productos, { ...producto, id: 1, enOferta: false }]
    : [
        ...productos,
        {
          ...producto,
          id: productos[productos.length - 1].id + 1,
          enOferta: false,
        },
      ];
};

export const validarProducto = (producto) => {
  let errores = []

  if (producto.nombre.trim() === "") errores = [...errores, 'El nombre no puede estar vacío'];
  if (producto.precio < 0) errores = [...errores, 'El precio no puede ser negativo'];
  if (!producto.precio) errores = [...errores, 'Debes indicar la cantidad del precio del producto'];
  if (producto.stock < 0) errores = [...errores, 'Las unidades en stock no pueden ser negativas'];

  return errores;
};

export const eliminarProducto = (productos, id) => {
  return {
    eliminado: productos.find((producto) => producto.id === id),
    arrayActualizado: productos.filter((producto) => producto.id !== id),
  };
};

export const gestionarStock = (productos, id, unidades, vender) =>{
  const producto = obtenerProductoPorId(productos, id)

  if (!producto) return
  if (vender && (unidades > producto.stock || unidades <= 0)) return
  if (!vender && unidades <= 0) return

  return productos.map((producto) =>
    producto.id === id
      ? (vender ? { ...producto, stock: producto.stock - unidades } : { ...producto, stock: producto.stock + unidades })
      : producto,
  );
}

export const aplicarDescuento= (productos, categoria, descuento) => {
  if (descuento < 1 && descuento > 100) return;
  return productos.map((producto) =>
    producto.categoria === categoria
      ? {
          ...producto,
          precio: producto.precio - (producto.precio - descuento / 100),
        }
      : producto,
  );
};

export const cambiarOferta = (productos, id) =>
  productos.map((producto) =>
    producto.id === id ? { ...producto, enOferta: !producto.enOferta } : producto,
  );

export const editarProducto = (productos, producto) => {
  const cambios = {};

  if ("nombre" in producto) cambios.nombre = producto.nombre;
  if ("categoria" in producto) cambios.categoria = producto.categoria;
  if ("precio" in producto) cambios.precio = producto.precio;
  if ("stock" in producto) cambios.stock = producto.stock;
  if ("enOferta" in producto) cambios.enOferta = producto.enOferta;

  return [...productos].map((p) =>
    p.id === producto.id ? { ...p, ...cambios } : p,
  );
};