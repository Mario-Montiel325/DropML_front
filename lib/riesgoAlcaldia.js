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

// Colonia de ejemplo de cada alcaldía en la landing: una en riesgo bajo, una moderado y una alto,
// para que se note la diferencia entre alcaldías. Si una alcaldía no tiene ninguna, se usa la mediana.
const COLONIAS_EJEMPLO = ['Lomas de Chapultepec', 'San Alvaro', 'Santa Martha Acatitla'];

export async function ejemploDeAlcaldia(alcaldiaId) {
    const colonias = await api(`/api/alcaldias/${alcaldiaId}/colonias`);
    if (colonias.length === 0) return null;

    const ejemplo = colonias.find((c) => COLONIAS_EJEMPLO.includes(c.nombre));
    if (ejemplo) return simularColonia(ejemplo);

    const resultados = await Promise.all(colonias.map(simularColonia));
    resultados.sort((a, b) => a.R - b.R);
    return resultados[Math.floor(resultados.length / 2)];
}
