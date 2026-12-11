// vista.js — SE ENTREGA HECHO. Solo pinta: recibe datos y los coloca en la página.
// No calcula nada sobre los productos y no usa el estado de la aplicación.

function formatearPrecio(numero) {
  return numero.toFixed(2).replace('.', ',') + ' €';
}

// Añade una <option> por cada categoría
export function rellenarSelect(select, categorias) {
  for (const categoria of categorias) {
    select.innerHTML += `<option value="${categoria}">${categoria}</option>`;
  }
}

export function pintarTabla(lista, cuerpoTabla) {
  let filas = '';

  if (lista.length === 0) {
    filas = '<tr><td colspan="6">No hay productos</td></tr>';
  }

  for (const p of lista) {
    let textoOferta = 'No';
    if (p.enOferta) {
      textoOferta = 'Oferta';
    }
    let claseFila = '';
    if (p.stock === 0) {
      claseFila = 'agotado';
    }
    filas += `<tr class="${claseFila}">
      <td>${p.nombre}</td>
      <td>${p.categoria}</td>
      <td>${formatearPrecio(p.precio)}</td>
      <td>${p.stock}</td>
      <td>${textoOferta}</td>
      <td>
        <button data-accion="oferta" data-id="${p.id}">Oferta</button>
        <button data-accion="borrar" data-id="${p.id}">Borrar</button>
      </td>
    </tr>`;
  }

  cuerpoTabla.innerHTML = filas;
}

export function pintarResumen(mostrados, total, valor, elemento) {
  elemento.textContent = 'Mostrando ' + mostrados + ' de ' + total + ' productos · Valor del almacén: ' + formatearPrecio(valor);
}

// Escribe un <li> por cada error (y deja la lista vacía si no hay errores)
export function pintarErrores(errores, lista) {
  let elementos = '';
  for (const error of errores) {
    elementos += `<li>${error}</li>`;
  }
  lista.innerHTML = elementos;
}
