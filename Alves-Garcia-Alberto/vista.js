// vista.js — PARTE B: lo programas tú.
// La vista SOLO pinta: recibe datos y los coloca en la página.
// No guarda datos, no modifica el array de plantas y no llama a las funciones que cambian la lista.
// Puedes usar innerHTML con plantillas literales (`...${dato}...`) o createElement.

import { necesitaRiego } from "./servicio-huerto.js";

export const crearElemento = (etiqueta, texto = "") => {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  return elemento;
};

export function pintarTabla(lista, cuerpoTabla) {
  // TODO
  cuerpoTabla.innerHTML = "";
  lista.forEach((planta) => {
    const tr = crearElemento("tr");
    tr.className = necesitaRiego(planta) ? "Sedienta" : "Bien";

    const tdNombre = crearElemento("td", planta.nombre);
    const tdTipo = crearElemento("td", planta.tipo);
    const tdDiasSinRegar = crearElemento("td", `${planta.diasSinRegar} días`);
    const tdFrecuenciaRiego = crearElemento(
      "td",
      `${planta.frecuenciaRiego} días`,
    );
    const tdEnFlor = crearElemento("td", planta.enFlor ? "Sí" : "No");
    const tdEstado = crearElemento(
      "td",
      necesitaRiego(planta) ? "Sedienta" : "Bien",
    );
    tdEstado.className = "estado";

    const tdBotones = crearElemento("td");
    const regar = crearElemento("button", "Regar");
    regar.dataset.accion = "regar";
    regar.dataset.id = planta.id;
    const arrancar = crearElemento("button", "Arrancar");
    arrancar.dataset.accion = "arrancar";
    arrancar.dataset.id = planta.id;

    tdBotones.append(regar, arrancar);
    cuerpoTabla.append(
      tr,
      tdNombre,
      tdTipo,
      tdDiasSinRegar,
      tdFrecuenciaRiego,
      tdEnFlor,
      tdEstado,
      tdBotones,
    );
  });
}

export function pintarResumen(mostradas, total, sedientas, elemento) {
  // TODO
  elemento.textContent = `Mostrando ${mostradas} de ${total} plantas · Necesitan riego: ${sedientas}.`;
}

export function pintarPorTipo(conteo, elemento) {
  // TODO
  elemento.textContent = "Por tipo: ";

  if (!conteo || Object.keys(conteo).length === 0) {
    elemento.textContent = "sin plantas";
    return;
  }

  for (const tipo in conteo) {
    elemento.textContent += `${tipo} ${conteo[tipo]} · `;
  }
}
