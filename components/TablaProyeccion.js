import estilos from '../styles/Proyecciones.module.css';

const RIESGOS = {
  bajo: { texto: 'Bajo', color: '#2e7d32', fondo: '#e8f5e9' },
  moderado: { texto: 'Moderado', color: '#b26a00', fondo: '#fff8e1' },
  alto: { texto: 'Alto', color: '#c62828', fondo: '#ffebee' },
};

function nombreEscenario(anios) {
  return Number(anios) === 0 ? 'Actual' : `A ${anios} años`;
}

function numero(valor, decimales) {
  const n = Number(valor);
  if (valor === null || valor === undefined || !Number.isFinite(n)) return '—';
  return n.toLocaleString('es-MX', { maximumFractionDigits: decimales });
}

// resultados: [{ anios, viviendas, coef, qLlegada, qCapacidad, R, riesgo }, ...] (los 3 escenarios)
export default function TablaProyeccion({ resultados }) {
  const filas = [...(resultados ?? [])].sort((a, b) => a.anios - b.anios);

  if (filas.length === 0) {
    return <p className={estilos.vacio}>No hay resultados para mostrar.</p>;
  }

  return (
    <div>
      <div className={estilos.scroll}>
        <table className={estilos.tabla}>
          <thead>
            <tr>
              <th>Escenario</th>
              <th>Viviendas acumuladas</th>
              <th>Coeficiente C</th>
              <th>Caudal de llegada (m³/s)</th>
              <th>Capacidad del tubo (m³/s)</th>
              <th>R</th>
              <th>Riesgo</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((r) => {
              const riesgo = RIESGOS[r.riesgo] ?? { texto: r.riesgo ?? '—', color: '#555555', fondo: '#f2f2f2' };
              return (
                <tr key={r.anios}>
                  <td>{nombreEscenario(r.anios)}</td>
                  <td>{numero(r.viviendas, 0)}</td>
                  <td>{numero(r.coef, 3)}</td>
                  <td>{numero(r.qLlegada, 4)}</td>
                  <td>{numero(r.qCapacidad, 4)}</td>
                  <td>{numero(r.R, 3)}</td>
                  <td>
                    <span className={estilos.riesgo} style={{ color: riesgo.color, background: riesgo.fondo }}>
                      {riesgo.texto}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className={estilos.explicacion}>
        <strong>¿Cómo se lee?</strong> R es el agua que llega dividida entre la que el tubo puede llevar.
        Si R es de 0.70 o menos, el riesgo es bajo; entre 0.70 y 1.00, moderado; y arriba de 1.00 llega
        más agua de la que cabe, así que el riesgo es alto. Las filas de 5 y 10 años suman las viviendas
        nuevas: cubren más suelo, la lluvia ya no se absorbe y llega más agua a la tubería.
      </p>
    </div>
  );
}