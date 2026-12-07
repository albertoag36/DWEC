// main.js
// =====================================================================
// Conecta los botones con el servicio y con la vista. Cada ejercicio:
//   1. Lee los datos de la página (inputs, selects).
//   2. Llama a la función del servicio.
//   3. Inserta lo que devuelve con las funciones de la vista.
// =====================================================================

import { productos, CATEGORIAS } from './productos.js';
// Importa aquí las funciones del servicio que vayas necesitando
import { valorAlmacen } from './servicio-productos.js';
// Importa aquí las funciones de la vista que vayas necesitando
import { formatearPrecio } from './vista.js';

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
$('btn-valor').addEventListener('click', () => {
  const valor = valorAlmacen(inventario);                // 2. llamar al servicio
  $('salida-valor').textContent = formatearPrecio(valor); // 3. insertar lo que devuelve
});

// Ejercicio 2


// Ejercicio 3


// Ejercicio 4


// Ejercicio 5


// Ejercicio 6


// Ejercicio 7


// Ejercicio 8


// Ejercicio 9


// Ejercicio 10


// Ejercicio 11


// Ejercicio 12


// =====================================================================
// PARTE 2 · MODIFICAR LA TABLA DEL ALMACÉN
// =====================================================================

// Ejercicio 13


// Ejercicio 14


// Ejercicio 15


// Ejercicio 16


// Ejercicio 17


// Ejercicio 18


// Ejercicio 19


// Ejercicio 20


// Ejercicio 21


// Ejercicio 22
