// plantas.js — Datos del huerto. NO modifiques este archivo.
// Están congelados con Object.freeze: si alguna de tus funciones intenta
// modificarlos (push, splice, sort, planta.diasSinRegar = 0…), se lanzará un TypeError.

export const TIPOS = ['aromática', 'flor', 'hortaliza'];

export const plantas = Object.freeze(
  [
    { id: 1, nombre: 'Tomate cherry', tipo: 'hortaliza', diasSinRegar: 1, frecuenciaRiego: 2, enFlor: true },
    { id: 2, nombre: 'Albahaca', tipo: 'aromática', diasSinRegar: 3, frecuenciaRiego: 2, enFlor: false },
    { id: 3, nombre: 'Lavanda', tipo: 'aromática', diasSinRegar: 2, frecuenciaRiego: 7, enFlor: true },
    { id: 4, nombre: 'Lechuga', tipo: 'hortaliza', diasSinRegar: 2, frecuenciaRiego: 2, enFlor: false },
    { id: 5, nombre: 'Geranio', tipo: 'flor', diasSinRegar: 5, frecuenciaRiego: 4, enFlor: true },
    { id: 6, nombre: 'Menta', tipo: 'aromática', diasSinRegar: 0, frecuenciaRiego: 3, enFlor: false },
    { id: 7, nombre: 'Pimiento', tipo: 'hortaliza', diasSinRegar: 4, frecuenciaRiego: 3, enFlor: false },
    { id: 8, nombre: 'Margarita', tipo: 'flor', diasSinRegar: 1, frecuenciaRiego: 5, enFlor: true },
  ].map((planta) => Object.freeze(planta)),
);
