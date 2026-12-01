// main.js
// Prueba aquí tus funciones, de una en una, con console.log.
// Ejecutar: node main.js

import { rutas } from './rutas.js';
import { obtenerRutaPorId, agregarRuta, eliminarRuta, actualizarRuta, alternarRealizada, buscarRutas, filtrarPorDificultad, filtrarPorDistancia, ordenarRutas, contarPorDificultad, kilometrosRealizados, rutaMasLarga, calcularVelocidades, resumenRutas, obtenerProvincias } from './servicio-rutas.js';

// Espero: la ruta «Río Borosa»
// console.log(obtenerRutaPorId(rutas, 9));
// console.log(agregarRuta(rutas, rutaNueva))
// console.log(eliminarRuta(rutas, 9))
// console.log(alternarRealizada(rutas, 1))
// console.log(buscarRutas(rutas, 'Peñalara', 'nombre'))
// console.log(filtrarPorDificultad(rutas, 'fácil '))
// console.log(filtrarPorDistancia(rutas, 17))
// console.log(ordenarRutas(rutas, 'nombre'))
// console.log(contarPorDificultad(rutas))
// console.log(kilometrosRealizados(rutas))
// console.log(rutaMasLarga(rutas))
// console.log(calcularVelocidades(rutas))
// console.log(resumenRutas(rutas))
console.log(obtenerProvincias(rutas))
