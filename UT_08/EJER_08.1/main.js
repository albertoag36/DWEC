// main.js — CONECTA la página con el servicio y la vista.
// Cada evento sigue tres pasos: 1) leer la página, 2) llamar al servicio, 3) pintar con la vista.

import { CATEGORIAS, productos } from './productos.js';
import {
  agregarProducto,
  eliminarProducto,
  cambiarOferta,
  buscarProductos,
  filtrarPorCategoria,
  ordenarProductos,
  valorAlmacen,
  validarProducto
} from './servicio-productos.js';
import * as vista from './vista.js';

// --- Elementos de la página ---
const formulario = document.querySelector('#formulario');
const campoNombre = document.querySelector('#nombre');
const campoCategoria = document.querySelector('#categoria');
const campoPrecio = document.querySelector('#precio');
const campoStock = document.querySelector('#stock');
const campoOferta = document.querySelector('#oferta');
const listaErrores = document.querySelector('#errores');
const buscador = document.querySelector('#buscador');
const filtroCategoria = document.querySelector('#filtro-categoria');
const orden = document.querySelector('#orden');
const resumen = document.querySelector('#resumen');
const cuerpoTabla = document.querySelector('#tabla-productos');

// --- Estado de la aplicación: el array vive aquí, no en el servicio ---
let inventario = productos;

// Aplica búsqueda, filtro y orden, y vuelve a pintar la tabla
function actualizarVista() {
  let lista = buscarProductos(inventario, buscador.value);
  // TODO 2: filtra la lista por la categoría elegida en filtroCategoria
  lista = filtrarPorCategoria(lista, filtroCategoria.value)
  // TODO 3: ordena la lista por el campo elegido en orden
  lista = ordenarProductos(lista, orden.value)
  vista.pintarTabla(lista, cuerpoTabla);
  vista.pintarResumen(lista.length, inventario.length, valorAlmacen(inventario), resumen);
}

// --- Arranque: rellenar las categorías y pintar la tabla ---
vista.rellenarSelect(campoCategoria, CATEGORIAS);
vista.rellenarSelect(filtroCategoria, CATEGORIAS);
actualizarVista();

// --- Ejercicio 1 (resuelto, sirve de modelo): buscar por nombre ---
buscador.addEventListener('input', actualizarVista);

// --- Ejercicio 2: filtrar por categoría ---
// TODO: escucha el evento 'change' de filtroCategoria
filtroCategoria.addEventListener('change', actualizarVista)
// --- Ejercicio 3: ordenar ---
// TODO: escucha el evento 'change' de orden
orden.addEventListener('change', actualizarVista)
// --- Ejercicio 4: borrar y cambiar oferta (delegación en la tabla) ---
// TODO: un solo escuchador 'click' en cuerpoTabla
cuerpoTabla.addEventListener('click', (evento) => {
  const accion = evento.target.getAttribute('data-accion')
  if (!accion) return

  const id = Number(evento.target.getAttribute('data-id'))

  if (accion === 'oferta') {
    inventario = cambiarOferta(inventario, id)
  }

  if (accion === 'borrar') {
    inventario = eliminarProducto(inventario, id).arrayActualizado
  }

  actualizarVista()
})
// --- Ejercicio 5: agregar un producto ---
// TODO: escucha el evento 'submit' de formulario
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const datos = {
    nombre: campoNombre.value.trim(),
    categoria: campoCategoria.value,
    precio: Number(campoPrecio.value),
    stock: Number(campoStock.value),
    enOferta: campoOferta.checked
  }

  const errores = validarProducto(datos)
  if (errores.length === 0) {
    inventario = agregarProducto(inventario,datos)
    formulario.reset()
    actualizarVista()
  }else {
    vista.pintarErrores(errores, listaErrores)
  }
})