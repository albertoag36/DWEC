// main.js
// =====================================================================
// Conecta los botones con el servicio y con la vista. Cada ejercicio:
//   1. Lee los datos de la página (inputs, selects).
//   2. Llama a la función del servicio.
//   3. Inserta lo que devuelve con las funciones de la vista.
// =====================================================================

import { productos, CATEGORIAS } from "./productos.js";
// Importa aquí las funciones del servicio que vayas necesitando
import * as servicio from "./servicio-productos.js";
// Importa aquí las funciones de la vista que vayas necesitando
import * as vista from "./vista.js";

// El estado de la tienda. Empieza con los productos originales y, cada vez
// que una función del servicio devuelva una lista nueva, la guardaremos aquí.
let inventario = productos;

// Atajo para no repetir document.getElementById(...)
const $ = (id) => document.getElementById(id);

// =====================================================================
// PARTE 1 · MOSTRAR LO QUE DEVUELVEN LAS FUNCIONES
// =====================================================================

// Ejercicio 1 · RESUELTO COMO MODELO
// addEventListener('click', función) ejecuta la función cada vez que se pulsa el botón
$("btn-valor").addEventListener("click", () => {
  const valor = servicio.valorAlmacen(inventario); // 2. llamar al servicio
  $("salida-valor").textContent = vista.formatearPrecio(valor); // 3. insertar lo que devuelve
});

// Ejercicio 2
$("btn-media").addEventListener("click", () => {
  const media = servicio.precioMedio(inventario);
  $("salida-media").textContent = vista.formatearPrecio(media);
});

// Ejercicio 3
$("btn-caro").addEventListener("click", () => {
  const caro = servicio.productoMasCaro(inventario);
  !caro
    ? ($("salida-caro").textContent = "No hay productos")
    : ($("salida-caro").textContent =
      caro.nombre + " · " + vista.formatearPrecio(caro.precio));
});
// Ejercicio 4
$("btn-categorias").addEventListener("click", () => {
  const categorias = servicio.contarPorCategoria(inventario);
  vista.mostrarLista(
    $("lista-categorias"),
    CATEGORIAS.map((categoria) => categoria + ": " + categorias[categoria]),
    "No hay productos agotados",
  );
});
// Ejercicio 5
$("btn-agotados").addEventListener("click", () => {
  const agotados = servicio.productosAgotados(inventario);
  vista.mostrarLista(
    $("lista-agotados"),
    agotados.map((producto) => producto.nombre),
    "No hay productos agotados",
  );
});
// Ejercicio 6
$("btn-ofertas").addEventListener("click", () => {
  const oferta = servicio.productosEnOferta(inventario);
  vista.mostrarLista($("lista-ofertas"),
    oferta.map(producto => producto.nombre)
  );
});
// Ejercicio 7
$('btn-ficha').addEventListener('click', () => {
  const id = Number($('id-ficha').value);
  const producto = servicio.obtenerProductoPorId(inventario, id);

  if (!producto) {
    vista.mostrarPares($('ficha'), [
      ['Error', `No existe ningún producto con id ${id}`],
    ]);
    return;
  }

  vista.mostrarPares($('ficha'), [
    ['Nombre', producto.nombre],
    ['Categoría', producto.categoria],
    ['Precio', vista.formatearPrecio(producto.precio)],
    ['Stock', `${producto.stock} uds.`],
    ['En oferta', producto.oferta ? 'Sí' : 'No'],
  ]);
});
// Ejercicio 8
$('btn-buscar').addEventListener('click', () => {
  const nombres = servicio.buscarProductos(inventario, $('texto-busqueda').value)
  vista.mostrarLista(
    $("lista-busqueda"),
    nombres.map(producto => producto.nombre)
  );
})
// Ejercicio 9
const categoria = $('select-categoria')
vista.rellenarSelect(categoria, CATEGORIAS)
$('btn-filtrar').addEventListener('click', () => {
  const productosCategoria = servicio.filtrarPorCategoria(inventario, categoria.value)
  vista.mostrarLista($('lista-filtrada'),
    productosCategoria.map(producto => producto.nombre))
})
// Ejercicio 10
document.querySelectorAll('.btn-ordenar').forEach(boton => {
  boton.addEventListener('click', () => {
    const campo = boton.dataset.campo
    const listaOrdenada = servicio.ordenarProductos(inventario, campo)
    vista.mostrarLista(
      $("lista-ordenada"),
      listaOrdenada.map(producto => producto)
    );
  })
})
// Ejercicio 11
$('btn-resumen').addEventListener('click', () => {
  const resumen = servicio.resumenTienda(inventario)
  vista.mostrarTablaPares($('tabla-resumen'), [
    ['Productos ', resumen.productos],
    ['Unidades en stock', resumen.unidadesStock],
    ['Agotados ', resumen.agotados],
    ['En oferta', resumen.enOferta],
    ['Valor del almacén ', vista.formatearPrecio(resumen.valorAlmacen)],
    ['Precio medio ', vista.formatearPrecio(resumen.precioMedio)]])
})
// Ejercicio 12
const categoria12 = $('alta-categoria')
CATEGORIAS.forEach(valor => categoria12.appendChild(vista.crearElemento('option', valor)))
$('btn-alta').addEventListener('click', () => {
  const agregarProducto = servicio.agregarProducto(inventario, {
    nombre: $('alta-nombre').value,
    categoria: $('alta-categoria').value,
    precio: Number($('alta-precio').value),
    stock: Number($('alta-stock').value)
  })

  if (!agregarProducto) {
    const li = vista.crearElemento('li', 'Alta errónea')
    vista.marcarResultado(li, false)
    $('salida-alta').appendChild(li)
  } else {
    inventario = agregarProducto
    const productoAgregado = inventario[inventario.length - 1]

    const li = vista.crearElemento('li', `Alta correcta: ${productoAgregado.nombre} con id ${productoAgregado.id}`)
    vista.marcarResultado(li, true)
    $('salida-alta').appendChild(li)
  }
})
// =====================================================================
// PARTE 2 · MODIFICAR LA TABLA DEL ALMACÉN
// =====================================================================

// Ejercicio 13
vista.pintarTabla(inventario)
// Ejercicio 14
// main.js
const agotados = servicio.productosAgotados(inventario)
const idsAgotados = agotados.map((producto) => producto.id)

document.querySelectorAll('#tabla-productos tbody tr').forEach((tr) => {
  tr.classList.toggle('agotado', idsAgotados.includes(Number(tr.dataset.id)))
})
// Ejercicio 15

// Ejercicio 16

// Ejercicio 17

// Ejercicio 18

// Ejercicio 19

// Ejercicio 20

// Ejercicio 21

// Ejercicio 22
