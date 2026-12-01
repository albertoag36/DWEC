// rutas.js
// Datos del examen. NO modifiques este archivo.
// Están congelados con Object.freeze: si una función intenta modificarlos
// (push, splice, sort, ruta.realizada = true…), Node lanzará un TypeError.
// Las distancias, desniveles y tiempos son orientativos.

export const DIFICULTADES = ['Fácil', 'Media', 'Difícil'];

export const rutas = Object.freeze(
  [
    { id: 1, nombre: 'Ruta del Cares', provincia: 'Asturias', dificultad: 'Media', distanciaKm: 12, desnivel: 400, horas: 4.5, circular: false, realizada: true },
    { id: 2, nombre: 'Caminito del Rey', provincia: 'Málaga', dificultad: 'Fácil', distanciaKm: 7.7, desnivel: 100, horas: 3, circular: false, realizada: true },
    { id: 3, nombre: 'Lagos de Covadonga', provincia: 'Asturias', dificultad: 'Fácil', distanciaKm: 6, desnivel: 250, horas: 2.5, circular: true, realizada: false },
    { id: 4, nombre: 'Pico Veleta', provincia: 'Granada', dificultad: 'Difícil', distanciaKm: 18, desnivel: 1200, horas: 8, circular: false, realizada: false },
    { id: 5, nombre: 'Cascada del Purgatorio', provincia: 'Madrid', dificultad: 'Media', distanciaKm: 16, desnivel: 450, horas: 5, circular: false, realizada: true },
    { id: 6, nombre: 'Ordesa y Cola de Caballo', provincia: 'Huesca', dificultad: 'Media', distanciaKm: 17, desnivel: 550, horas: 6.5, circular: false, realizada: false },
    { id: 7, nombre: 'Senda del Oso', provincia: 'Asturias', dificultad: 'Fácil', distanciaKm: 20, desnivel: 150, horas: 4.5, circular: false, realizada: true },
    { id: 8, nombre: 'Subida al Mulhacén', provincia: 'Granada', dificultad: 'Difícil', distanciaKm: 20, desnivel: 1350, horas: 9, circular: false, realizada: false },
    { id: 9, nombre: 'Río Borosa', provincia: 'Jaén', dificultad: 'Media', distanciaKm: 22, desnivel: 700, horas: 7, circular: false, realizada: true },
    { id: 10, nombre: 'Hoces del Duratón', provincia: 'Segovia', dificultad: 'Fácil', distanciaKm: 9, desnivel: 150, horas: 3, circular: true, realizada: false },
    { id: 11, nombre: 'Laguna Negra y Urbión', provincia: 'Soria', dificultad: 'Media', distanciaKm: 11, desnivel: 600, horas: 4.5, circular: true, realizada: false },
    { id: 12, nombre: 'Montserrat: Sant Jeroni', provincia: 'Barcelona', dificultad: 'Media', distanciaKm: 10, desnivel: 500, horas: 4, circular: true, realizada: true },
    { id: 13, nombre: 'Subida al Aneto', provincia: 'Huesca', dificultad: 'Difícil', distanciaKm: 20, desnivel: 1600, horas: 11, circular: false, realizada: false },
    { id: 14, nombre: 'Cañón del Río Lobos', provincia: 'Soria', dificultad: 'Fácil', distanciaKm: 9.5, desnivel: 100, horas: 3, circular: true, realizada: true },
    { id: 15, nombre: 'Ruta de las Xanas', provincia: 'Asturias', dificultad: 'Media', distanciaKm: 8, desnivel: 400, horas: 3.5, circular: false, realizada: false },
    { id: 16, nombre: 'Peñalara', provincia: 'Madrid', dificultad: 'Media', distanciaKm: 12, desnivel: 600, horas: 4.5, circular: true, realizada: true },
    { id: 17, nombre: 'Roque Nublo', provincia: 'Las Palmas', dificultad: 'Fácil', distanciaKm: 5, desnivel: 200, horas: 2, circular: true, realizada: true },
    { id: 18, nombre: 'Subida al Teide', provincia: 'Santa Cruz de Tenerife', dificultad: 'Difícil', distanciaKm: 17, desnivel: 1350, horas: 8.5, circular: false, realizada: false },
    { id: 19, nombre: 'Monte Perdido', provincia: 'Huesca', dificultad: 'Difícil', distanciaKm: 21, desnivel: 1700, horas: 10, circular: false, realizada: false },
    { id: 20, nombre: 'Selva de Irati', provincia: 'Navarra', dificultad: 'Fácil', distanciaKm: 10, desnivel: 200, horas: 3, circular: true, realizada: false },
  ].map((ruta) => Object.freeze(ruta)),
);