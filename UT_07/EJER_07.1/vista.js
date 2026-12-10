// vista.js
// =====================================================================
// FUNCIONES DE LA VISTA
// Solo saben pintar en la página: no calculan nada sobre los productos
// (eso lo hace el servicio) y ninguna usa la variable inventario.
//
// Las firmas ya están escritas. Programa cada función cuando la necesites
// en main.js. Puedes añadir más si lo ves útil.
// =====================================================================

/**
 * Da formato de euros a un número: 4435.73 → "4435,73 €".
 * (Se entrega hecha: toLocaleString con estilo 'currency' pone la coma
 * decimal, dos decimales y el símbolo del euro.)
 * @param {number} numero
 * @returns {string}
 */
export const formatearPrecio = (numero) =>
  numero.toLocaleString("es-ES", { style: "currency", currency: "EUR" });

/**
 * Crea un elemento con un texto dentro, sin insertarlo en la página.
 * @param {string} etiqueta  'li', 'td', 'option', 'span'…
 * @param {string|number} texto
 * @returns {HTMLElement}
 */
export const crearElemento = (etiqueta, texto) => {
  // Ejercicio 4 o 5
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
};

/**
 * Sustituye el contenido de una lista (<ul> u <ol>) por un <li> por cada texto.
 * Si no hay textos, muestra un único <li> con el mensaje de vacío.
 * @param {HTMLElement} lista
 * @param {string[]} textos
 * @param {string} [mensajeVacio='Sin resultados']
 */
export const mostrarLista = (
  lista,
  textos,
  mensajeVacio = "Sin resultados",
) => {
  // Ejercicio 4 o 5
  lista.innerHTML = "";

  if (textos.length === 0) {
    lista.append(crearElemento("li", mensajeVacio));
    return;
  }

  textos.forEach((texto) => {
    lista.append(crearElemento("li", texto));
  });
};

/**
 * Rellena un <dl> con parejas [término, definición]: un <dt> y un <dd> por pareja.
 * @param {HTMLElement} dl
 * @param {Array<[string, string]>} pares
 */
export const mostrarPares = (dl, pares) => {
  // Ejercicio 7
  dl.innerHTML = "";

  pares.forEach(([termino, valor]) => {
    dl.append(crearElemento("dt", termino), crearElemento("dd", valor));
  });
};

/**
 * Añade a un <select> una <option> por cada valor (texto y value iguales).
 * @param {HTMLSelectElement} select
 * @param {string[]} valores
 */
export const rellenarSelect = (select, valores) => {
  // Ejercicio 9
  const todas = crearElemento("option", "Todas");
  valores.forEach((valor) =>
    select.appendChild(crearElemento("option", valor)),
  );
  select.prepend(todas);
};

/**
 * Rellena el <tbody> de una tabla de dos columnas con parejas [clave, valor].
 * @param {HTMLTableSectionElement} cuerpo
 * @param {Array<[string, string|number]>} pares
 */
export const mostrarTablaPares = (cuerpo, pares) => {
  // Ejercicio 11
  cuerpo.innerHTML = "";
  pares.forEach(([termino, valor]) => {
    const row = cuerpo.insertRow(-1);
    row.insertCell(0).textContent = termino;
    row.insertCell(1).textContent = valor;
  });
};

/**
 * Marca un elemento como correcto (clase .valido) o como error (clase .invalido).
 * @param {HTMLElement} elemento
 * @param {boolean} esCorrecto
 */
export const marcarResultado = (elemento, esCorrecto) => {
  // Ejercicio 12
  esCorrecto
    ? elemento.classList.add("valido")
    : elemento.classList.add("invalido");
};

// =====================================================================
// TABLA DEL ALMACÉN (parte 2)
// =====================================================================

/**
 * Crea la fila <tr> de un producto, con:
 *   - el atributo data-id="<id del producto>"
 *   - cinco <td>: id, nombre, categoría, precio con formato y stock
 *   - las clases celda-nombre, celda-precio y celda-stock en sus celdas
 * @param {Object} producto
 * @returns {HTMLTableRowElement}
 */
export const crearFila = (producto) => {
  // Ejercicio 13
  const tr = crearElemento("tr", "");
  tr.dataset.id = producto.id;

  const tdId = crearElemento("td", producto.id);

  const tdNombre = crearElemento("td", producto.nombre);
  tdNombre.classList.add("celda-nombre");

  const tdCategoria = crearElemento("td", producto.categoria);

  const tdPrecio = crearElemento("td", formatearPrecio(producto.precio));
  tdPrecio.classList.add("celda-precio");

  const tdStock = crearElemento("td", producto.stock);
  tdStock.classList.add("celda-stock");

  tr.append(tdId, tdNombre, tdCategoria, tdPrecio, tdStock);

  return tr;
};

/**
 * Sustituye todas las filas del <tbody> de #tabla-productos por las de los productos recibidos.
 * @param {Object[]} productos
 */
export const pintarTabla = (productos) => {
  // Ejercicio 13
  const tbody = document.querySelector("#tabla-productos tbody");
  tbody.innerHTML = "";
  tbody.append(...productos.map(crearFila));
};

/**
 * Pone o quita la insignia <span class="insignia">Oferta</span>
 * en la celda del nombre de un producto. Nunca debe quedar duplicada.
 * @param {number|string} id
 * @param {boolean} enOferta
 */
export const ponerInsignia = (id, enOferta) => {
  // Ejercicios 15 y 19
  const celda = document.querySelector(
    `#tabla-productos tbody tr[data-id="${id}"] .celda-nombre`,
  );
  if (!celda) return;

  const insignia = celda.querySelector(".insignia");

  if (enOferta && !insignia) {
    const span = crearElemento("span", "Oferta");
    span.classList.add("insignia");
    celda.append(span);
  } else if (!enOferta && insignia) {
    insignia.remove();
  }
};

/**
 * Escribe un mensaje en #mensaje-tabla y lo marca como correcto o como error.
 * @param {string} texto
 * @param {boolean} [esCorrecto=true]
 */
export const mostrarMensaje = (texto, esCorrecto = true) => {
  // Ejercicio 16
  const mensajeTabla = document.getElementById("mensaje-tabla");
  mensajeTabla.textContent = texto;
  esCorrecto
    ? (mensajeTabla.style.color = "black")
    : (mensajeTabla.style.color = "red");
};

/**
 * Devuelve la fila de un producto o null si no está en la tabla.
 * Pista: selector de atributo  tr[data-id="3"]
 * @param {number|string} id
 * @returns {HTMLTableRowElement|null}
 */
export const filaDe = (id) => {
  // Ejercicio 16
  return document.querySelector(`#tabla-productos tbody tr[data-id="${id}"]`);
};
