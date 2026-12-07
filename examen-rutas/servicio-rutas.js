// servicio-rutas.js
// =====================================================================
// EXAMEN · SERVICIO DE RUTAS DE SENDERISMO
// Programa aquí las 15 funciones del enunciado.
// Decide tú los parámetros y lo que devuelve cada una.
// Recuerda: funciones puras, sin modificar nunca el array ni las rutas.
// =====================================================================


// ---------------------------------------------------------------------
// Si necesitas funciones auxiliares, escríbelas aquí (sin export)
// ---------------------------------------------------------------------

// =====================================================================
// 1. obtenerRutaPorId
// =====================================================================
export const obtenerRutaPorId = (rutas, id) => {
  // Tu código aquí
  return [...rutas].find(ruta => ruta.id === id)
};

// =====================================================================
// 2. agregarRuta
// =====================================================================
export const agregarRuta = (rutas, rutaNueva) => {
  // Tu código aquí
  return rutas.length === 0 ? [...rutas, { id: 1, ...rutaNueva }] : [...rutas, { id: rutas[rutas.length - 1].id + 1, ...rutaNueva }]
};

// =====================================================================
// 3. eliminarRuta
// =====================================================================
export const eliminarRuta = (rutas, id) => {
  // Tu código aquí
  return [...rutas].filter(ruta => ruta.id !== id)
};

// =====================================================================
// 4. actualizarRuta
// =====================================================================
export const actualizarRuta = (rutas, datos) => {
  // Tu código aquí
  return [...rutas].map(ruta => {
    if (ruta.id === datos.id) {
      return [ruta.id, ...datos, ...ruta]
    }
    return ruta
  })
};

// =====================================================================
// 5. alternarRealizada
// =====================================================================
export const alternarRealizada = (rutas, id) => {
  // Tu código aquí
  return [...rutas].map(ruta => {
    if (ruta.id === id) {
      return [...ruta, { realizada: realizada ? false : true }]
    }
    return ruta
  })
};

// =====================================================================
// 6. buscarRutas
// =====================================================================
export const buscarRutas = (rutas, texto, categoria) => {
  // Tu código aquí
  if (texto.trim() === '') return rutas
  if (categoria.toLocaleLowerCase().trim() === 'provincia') return [...rutas].filter(ruta => ruta.provincia.toLocaleLowerCase() === texto.toLocaleLowerCase())
  if (categoria.toLocaleLowerCase().trim() === 'nombre') return [...rutas].filter(ruta => ruta.nombre.toLocaleLowerCase() === texto.toLocaleLowerCase())
};

// =====================================================================
// 7. filtrarPorDificultad
// =====================================================================
export const filtrarPorDificultad = (rutas, dificultad) => {
  // Tu código aquí
  if (dificultad.toLocaleLowerCase().trim() === 'todas') return rutas
  return [...rutas].filter(ruta => ruta.dificultad.toLocaleLowerCase() === dificultad.toLocaleLowerCase().trim())
};

// =====================================================================
// 8. filtrarPorDistancia
// =====================================================================
export const filtrarPorDistancia = (rutas, minimo, maximo = 0) => {
  // Tu código aquí
  return maximo === 0 ? [...rutas].filter(ruta => ruta.distanciaKm >= minimo) : [...rutas].filter(ruta => ruta.distanciaKm >= minimo && ruta.distanciaKm <= maximo)
};

// =====================================================================
// 9. ordenarRutas
// =====================================================================
export const ordenarRutas = (rutas, campo, orden = 'ascendente') => {
  // Tu código aquí
  switch (campo.toLocaleLowerCase().trim()) {
    case 'nombre':
      if (orden.toLocaleLowerCase().trim() === 'ascendente') return [...rutas].sort((a, b) => a.nombre.localeCompare(b.nombre))
      if (orden.toLocaleLowerCase().trim() === 'descendente') return [...rutas].sort((a, b) => b.nombre.localeCompare(a.nombre))
      return rutas
    case 'provincia':
      if (orden.toLocaleLowerCase().trim() === 'ascendente') return [...rutas].sort((a, b) => a.provincia.localeCompare(b.provincia))
      if (orden.toLocaleLowerCase().trim() === 'descendente') return [...rutas].sort((a, b) => b.provincia.localeCompare(a.provincia))
      return rutas
    case 'distanciaKm':
      if (orden.toLocaleLowerCase().trim() === 'ascendente') return [...rutas].sort((a, b) => a.distanciaKm - b.distanciaKm)
      if (orden.toLocaleLowerCase().trim() === 'descendente') return [...rutas].sort((a, b) => b.distanciaKm - a.distanciaKm)
      return rutas
    case 'desnivel':
      if (orden.toLocaleLowerCase().trim() === 'ascendente') return [...rutas].sort((a, b) => a.desnivel - b.desnivel)
      if (orden.toLocaleLowerCase().trim() === 'descendente') return [...rutas].sort((a, b) => b.desnivel - a.desnivel)
      return rutas
    case 'horas':
      if (orden.toLocaleLowerCase().trim() === 'ascendente') return [...rutas].sort((a, b) => a.horas - b.horas)
      if (orden.toLocaleLowerCase().trim() === 'descendente') return [...rutas].sort((a, b) => b.horas - a.horas)
      return rutas
    default:
      return rutas
  }
};

// =====================================================================
// 10. obtenerProvincias
// =====================================================================
export const obtenerProvincias = (rutas) => {
  // Tu código aquí
  return [...rutas]
    .map((ruta) => ruta.provincia)
    .filter((provincia, i, provincias) => provincias.indexOf(provincia) === i)
    .sort((a, b) => a.localeCompare(b))
};

// =====================================================================
// 11. contarPorDificultad
// =====================================================================
export const contarPorDificultad = (rutas) => {
  // Tu código aquí
  return {
    Fácil: [...rutas].filter(ruta => ruta.dificultad === 'Fácil').length,
    Media: [...rutas].filter(ruta => ruta.dificultad === 'Media').length,
    Difícil: [...rutas].filter(ruta => ruta.dificultad === 'Difícil').length,
  }
};

// =====================================================================
// 12. kilometrosRealizados
// =====================================================================
export const kilometrosRealizados = (rutas) => {
  // Tu código aquí
  return [...rutas].reduce((acumulador, ruta) => acumulador + ruta.distanciaKm, 0).toFixed(1)
};

// =====================================================================
// 13. rutaMasLarga
// =====================================================================
export const rutaMasLarga = (rutas) => {
  // Tu código aquí
  return rutas.length !== 0 ? [...rutas].sort((a, b) => b.distanciaKm - a.distanciaKm)[0] : null
};

// =====================================================================
// 14. calcularVelocidades
// =====================================================================
export const calcularVelocidades = (rutas) => {
  // Tu código aquí
  return [...rutas].map(ruta => ruta ? { ...ruta, velocidad: (ruta.distanciaKm / ruta.horas).toFixed(1) } : ruta)
};

// =====================================================================
// 15. resumenRutas
// =====================================================================
export const resumenRutas = (rutas) => {
  // Tu código aquí
  return {
    total: rutas.length,
    realizadas: [...rutas].filter(ruta => ruta.realizada).length,
    pendientes: [...rutas].filter(ruta => !ruta.realizada).length,
    kmTotales: kilometrosRealizados(rutas),
    desnivelMedio: rutas.length === 0 ? 0 : Math.round([...rutas].reduce((acumulador, ruta) => acumulador + ruta.desnivel, 0) / rutas.length)
  }
};
