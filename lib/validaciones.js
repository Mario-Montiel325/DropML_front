// Mismos rangos que lib/validacion/simulacion.js del back.
// Los 4 primeros vienen del plan; CONFIRMA los demás con el archivo de Yair y ajusta los números.
export const RANGOS = {
  diametroM:      { min: 0.1,  max: 3,     etiqueta: 'El diámetro',            unidad: 'm' },
  pendientePct:   { min: 0.01, max: 20,    etiqueta: 'La pendiente',           unidad: '%' },
  areaHa:         { min: 0.1,  max: 500,   etiqueta: 'El área',                unidad: 'ha' },
  intensidadMmh:  { min: 1,    max: 300,   etiqueta: 'La intensidad',          unidad: 'mm/h' },
  periodoRetorno: { min: 1,    max: 100,   etiqueta: 'El periodo de retorno',  unidad: 'años' },
  viviendasNuevas:{ min: 0,    max: 10000, etiqueta: 'Las viviendas nuevas',   unidad: 'por año' },
  densidadHabHa:  { min: 1,    max: 2000,  etiqueta: 'La densidad',            unidad: 'hab/ha' },
};

const SELECTS = ['materialId', 'superficieId', 'estadoTuberia'];
const ESTADOS_VALIDOS = ['nueva', 'antigua', 'danada'];

// Regresa un objeto { campo: 'mensaje' }; si no hay errores, regresa {}
export function validar(valores) {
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
    if (numero < r.min || numero > r.max) {
      errores[campo] = `${r.etiqueta} debe estar entre ${r.min} y ${r.max} ${r.unidad}`;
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