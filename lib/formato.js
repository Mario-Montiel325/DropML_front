export const RIESGOS = {
  bajo: {
    texto: 'Bajo',
    color: '#2e7d32',
    fondo: '#e8f5e9',
    explicacion: 'La tubería tiene capacidad de sobra para el agua que le llega.',
  },
  moderado: {
    texto: 'Moderado',
    color: '#b26a00',
    fondo: '#fff8e1',
    explicacion: 'La tubería trabaja cerca de su límite; con lluvias más fuertes o más construcción podría saturarse.',
  },
  alto: {
    texto: 'Alto',
    color: '#c62828',
    fondo: '#ffebee',
    explicacion: 'Llega más agua de la que la tubería puede desalojar: hay riesgo de encharcamientos e inundación.',
  },
};

export const ESTADOS_TUBERIA = { nueva: 'Nueva', antigua: 'Antigua', danada: 'Dañada' };

export function infoRiesgo(riesgo) {
  return RIESGOS[riesgo] ?? { texto: riesgo ? String(riesgo) : '—', color: '#555555', fondo: '#f2f2f2', explicacion: '' };
}

export function nombreEscenario(anios) {
  if (anios === null || anios === undefined) return 'Cálculo';
  if (Number(anios) === 0) return 'Actual';
  return `A ${anios} años`;
}

export function formatoNumero(valor, decimales = 4) {
  if (valor === null || valor === undefined || valor === '') return '—';
  const n = Number(valor);
  if (!Number.isFinite(n)) return String(valor);
  return n.toLocaleString('es-MX', { maximumFractionDigits: decimales });
}

export function formatoFecha(fecha) {
  const d = new Date(fecha);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' });
}