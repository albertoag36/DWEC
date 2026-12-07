// productos.js
// Datos de la tienda. NO modifiques este archivo.
// Están congelados con Object.freeze: si alguna de tus funciones intenta
// modificarlos (push, splice, sort, producto.stock = 0…), Node lanzará un TypeError.

export const CATEGORIAS = ['Accesorios', 'Audio', 'Monitores', 'Periféricos'];

export const productos = Object.freeze(
  [
    { id: 1, nombre: 'Teclado mecánico', categoria: 'Periféricos', precio: 59.9, stock: 12, enOferta: false },
    { id: 2, nombre: 'Ratón inalámbrico', categoria: 'Periféricos', precio: 24.5, stock: 0, enOferta: true },
    { id: 3, nombre: 'Monitor 27"', categoria: 'Monitores', precio: 289, stock: 4, enOferta: false },
    { id: 4, nombre: 'Auriculares Bluetooth', categoria: 'Audio', precio: 79.99, stock: 7, enOferta: true },
    { id: 5, nombre: 'Webcam HD', categoria: 'Periféricos', precio: 39, stock: 0, enOferta: false },
    { id: 6, nombre: 'Altavoces 2.1', categoria: 'Audio', precio: 65, stock: 3, enOferta: false },
    { id: 7, nombre: 'Monitor 24"', categoria: 'Monitores', precio: 159, stock: 9, enOferta: true },
    { id: 8, nombre: 'Alfombrilla XL', categoria: 'Accesorios', precio: 15, stock: 25, enOferta: false },
  ].map((producto) => Object.freeze(producto)),
);
