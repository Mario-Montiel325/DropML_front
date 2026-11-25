// Mismos rangos que REGLAS en lib/validacion/simulacion.js del back
export const RANGOS = {
  diametroM:       { min: 0.1,  max: 3,    etiqueta: 'El diámetro',                unidad: 'm' },
  pendientePct:    { min: 0.01, max: 20,   etiqueta: 'La pendiente',               unidad: '%' },
  areaHa:          { min: 0.1,  max: 500,  etiqueta: 'El área',                    unidad: 'ha' },
  periodoRetorno:  { min: 1,    max: 100,  etiqueta: 'El periodo de retorno',      unidad: 'años', entero: true },
  intensidadMmh:   { min: 1,    max: 300,  etiqueta: 'La intensidad',              unidad: 'mm/h' },
  viviendasNuevas: { min: 0,    max: 5000, etiqueta: 'Las viviendas nuevas por año', unidad: '', entero: true },
  densidadHabHa:   { min: 0,    max: 2000, etiqueta: 'La densidad',                unidad: 'hab/ha' },
};

const SELECTS = ['materialId', 'superficieId', 'estadoTuberia'];
const ESTADOS_VALIDOS = ['nueva', 'antigua', 'danada'];

// Valida los 10 datos de una colonia. Regresa { campo: 'mensaje' }; si no hay errores, regresa {}
export function validarDatos(valores) {
  const errores = {};

  for (const [campo, r] of Object.entries(RANGOS)) {
    const texto = String(valores[campo] ?? '').trim();
    if (texto === '') {
      errores[campo] = 'Este dato es obligatorio';
      continue;
    }
    const numero = Number(texto);
    if (!Number.isFinite(numero)) {
      errores[campo] = 'Escribe un número válido';
      continue;
    }
    if (r.entero && !Number.isInteger(numero)) {
      errores[campo] = 'Debe ser un número entero';
      continue;
    }
    if (numero < r.min || numero > r.max) {
      errores[campo] = `${r.etiqueta} debe estar entre ${r.min} y ${r.max} ${r.unidad}`.trim();
    }
  }

  for (const campo of SELECTS) {
    if (!valores[campo]) errores[campo] = 'Elige una opción';
  }
  if (valores.estadoTuberia && !ESTADOS_VALIDOS.includes(valores.estadoTuberia)) {
    errores.estadoTuberia = 'Estado no válido';
  }

  return errores;
}

// Para la simulación: además exige haber elegido una colonia en el mapa
export function validar(valores) {
  const errores = validarDatos(valores);
  if (!valores.coloniaId) errores.coloniaId = 'Elige una colonia en el mapa';
  return errores;
}