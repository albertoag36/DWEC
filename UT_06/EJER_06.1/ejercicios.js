import { libros, tareas, temperaturas, jugadores, alumnos } from "./datos.js";

/**
 * -- BLOQUE A -------------------------------
 *
 * Ejercicio 1.1
 */

libros.forEach((libro) =>
  console.log(`El libro ${libro.titulo} tiene ${libro.paginas} páginas.`),
);

/**
 * Ejercicio 1.1
 */

const titulosYAutores = libros.map(({ titulo, autor }) => ({ titulo, autor }));
console.log(titulosYAutores);

/**
 * Ejercicio 2.1
 */

const librosDeFiccion = libros.filter((libro) => libro.categoria === "Ficción");
console.log(librosDeFiccion);

/**
 * Ejercicio 2.2
 */

const libroBarato = libros.find((libro) => libro.precio <= 15);
console.log(libroBarato);

/**
 * Ejercicio 3.1
 */

const totalPaginas = libros.reduce(
  (acumulador, libros) => acumulador + libros.paginas,
  0,
);
console.log(totalPaginas);

/**
 * Ejercicio 3.2
 */

const todosSonLargos = libros.every((libro) => libro.paginas > 200);
console.log(todosSonLargos);

const algunoEsCaro = libros.some((libro) => libro.precio > 28);
console.log(algunoEsCaro);

/**
 * Ejercicio 4.1
 */

const resultadoCadena = libros
  .filter((libro) => libro.paginas > 400)
  .map((libro) => libro.titulo)
  .join(" | ");
console.log(resultadoCadena);

/**
 * -- BLOQUE B -------------------------------
 *
 * Ejercicio 1.1
 */

const tareasConNueva = [
  ...tareas,
  { id: 5, descripcion: "Investigar nueva librería JS", completada: false },
];
console.log(tareasConNueva);

/**
 * Ejercicio 2.1
 */

const pendientes = tareas.filter((tarea) => tarea.completada === false);
console.log(pendientes);

/**
 * Ejercicio 2.2
 */

const tareaEspecifica = tareas.find((tarea) => tarea.id === 3);
console.log(tareaEspecifica);

/**
 * Ejercicio 3.1
 */

const tareasActualizadas = tareas.map((tarea) =>
  tarea.id === 4 ? { ...tarea, completada: true } : tarea,
);
console.log(tareasActualizadas);

/**
 * Ejercicio 4.1
 */

const tareasRestantes = tareas.filter((tarea) => tarea.id !== 2);
console.log(tareasRestantes);

/**
 * Ejercicio 5.1
 */

const pendientesUrgentes = tareas
  .map((tarea) => (!tarea.completada ? { ...tarea, urgente: true } : tarea))
  .filter((tarea) => tarea.completada !== true);
console.log(pendientesUrgentes);

const descripcionesUrgentes = tareas
  .map((tarea) => (!tarea.completada ? { ...tarea, urgente: true } : tarea))
  .filter((tarea) => tarea.completada !== true)
  .map((tarea) => tarea.descripcion);
console.log(descripcionesUrgentes);

/**
 * -- BLOQUE C -------------------------------
 *
 * Ejercicio 1
 */

const copiaTemperaturasOrdenadas = [...temperaturas].sort()
console.log(copiaTemperaturasOrdenadas)

copiaTemperaturasOrdenadas.sort((a, b) => a - b)
console.log(copiaTemperaturasOrdenadas)

/**
 * Ejercicio 2
 */
const ranking = [...jugadores].sort((a, b) => b.puntos - a.puntos)
console.log(ranking)


/**
 * Ejercicio 3
 */
const listadoOficial  = [...alumnos].sort((a, b) => a.localeCompare(b))
console.log(listadoOficial)