import { api } from '@/lib/api';

const CAMPOS_SIMULACION = [
    'diametroM', 'materialId', 'pendientePct', 'estadoTuberia', 'areaHa',
    'superficieId', 'periodoRetorno', 'intensidadMmh', 'viviendasNuevas', 'densidadHabHa',
];

// Simula una colonia con sus datos precargados y regresa su resultado a 10 años.
// sinSesion: así no se guarda en el historial aunque el usuario haya iniciado sesión.
async function simularColonia(colonia) {
    const precargados = await api(`/api/colonias/${colonia.id}`);
    const datos = { coloniaId: precargados.id };
    for (const campo of CAMPOS_SIMULACION) datos[campo] = precargados[campo];

    const { resultados } = await api('/api/simulaciones', { metodo: 'POST', datos, sinSesion: true });
    const aDiezAnios = resultados.find((r) => r.anios === 10) ?? resultados[resultados.length - 1];
    return { colonia: precargados.nombre, alcaldia: precargados.alcaldia, R: aDiezAnios.R, riesgo: aDiezAnios.riesgo };
}

// Simula todas las colonias de la alcaldía y regresa la de mayor riesgo (o null si no tiene colonias).
export async function coloniaConMasRiesgo(alcaldiaId) {
    const colonias = await api(`/api/alcaldias/${alcaldiaId}/colonias`);
    if (colonias.length === 0) return null;

    const resultados = await Promise.all(colonias.map(simularColonia));
    const peor = resultados.reduce((mayor, actual) => (actual.R > mayor.R ? actual : mayor));
    return { ...peor, revisadas: resultados.length };
}
