// servicio-huerto.js — TU SERVICIO (Parte A)
// Cada función tiene ahora un cuerpo provisional (return …) para que la página no falle:
// BÓRRALO y escribe el tuyo.

import { TIPOS } from "./plantas.js";

// ---------------------------------------------------------------------
// AYUDANTES (ya hechos)
// ---------------------------------------------------------------------

// El id puede llegar como número (3) o como texto ('3', desde la página)
const esLaPlanta = (planta, id) => planta.id === Number(id);

// Una planta necesita riego si lleva sin regarse tantos días como su frecuencia o más
export const necesitaRiego = (planta) => planta.diasSinRegar >= planta.frecuenciaRiego;

// ---------------------------------------------------------------------
// 1. CAMBIAR
// ---------------------------------------------------------------------

export const agregarPlanta = (plantas, datos) => {
  const diasSinRegar = datos.diasSinRegar
  const enFlor = datos.enFlor

  if (plantas.length === 0) {
    if (diasSinRegar === undefined) {
      if (enFlor === undefined) {
        plantas = [...plantas, { ...datos, id: 1, diasSinRegar: 0, enFlor: false }]
      } else {
        plantas = [...plantas, { ...datos, id: 1, diasSinRegar: 0 }]
      }
    } else {
      plantas = [...plantas, { ...datos, id: 1 }]
    }

  } else {
    if (diasSinRegar === undefined) {
      if (enFlor === undefined) {
        plantas = [...plantas, { ...datos, id: plantas[plantas.length - 1].id + 1, diasSinRegar: 0, enFlor: false }]
      } else {
        plantas = [...plantas, { ...datos, id: plantas[plantas.length - 1].id + 1, diasSinRegar: 0 }]
      }
    } else {
      plantas = [...plantas, { ...datos, id: plantas[plantas.length - 1].id + 1 }]
    }
  }

  console.log(plantas)
  return plantas; // TODO
};

export const eliminarPlanta = (plantas, id) => {
  plantas = plantas.filter(planta => planta.id !== id)
  return plantas; // TODO
};

export const regarPlanta = (plantas, id) => {
  plantas = plantas.map(planta =>
    planta.id === id ? { ...planta, diasSinRegar: 0 } : planta
  )
  return plantas; // TODO
};

// ---------------------------------------------------------------------
// 2. BUSCAR, FILTRAR Y ORDENAR
// ---------------------------------------------------------------------

export const obtenerPlantaPorId = (plantas, id) => {
  const planta = plantas.find(planta => planta.id === id)

  if (esLaPlanta(planta, id)) return planta
  return null; // TODO
};

export const buscarPlantas = (plantas, texto) => {
  if (texto.trim() !== '') plantas = plantas.filter(planta => planta.nombre
    .toLocaleLowerCase()
    .includes(texto.toLocaleLowerCase()))

  return plantas; // TODO
};

export const filtrarPorTipo = (plantas, tipo) => {
  if (tipo !== 'todos') plantas = plantas.filter(planta => planta.tipo === tipo)
  return plantas; // TODO
};

export const plantasSedientas = (plantas) => {
  plantas = plantas.filter(planta => necesitaRiego(planta))
  return plantas; // TODO
};

export const ordenarPlantas = (plantas, campo = 'nombre') => {
  if (campo !== 'nombre') {
    plantas = [...plantas].sort((a, b) => a.diasSinRegar - b.diasSinRegar)
  } else {
    plantas = [...plantas].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
  }
  return plantas; // TODO
};

// ---------------------------------------------------------------------
// 3. RESUMIR
// ---------------------------------------------------------------------

export const contarSedientas = (plantas) => {
  if (plantasSedientas(plantas).length !== 0) return plantasSedientas(plantas).length
  return 0; // TODO
};

export const contarPorTipo = (plantas) => {
  if (plantas.length !== 0) return Object.fromEntries(
    TIPOS.map((tipo) => [
      tipo,
      plantas.filter((producto) => producto.tipo === tipo).length,
    ]),
  );

  return {}; // TODO
};
