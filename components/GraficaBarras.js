import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { nombreEscenario } from '../lib/formato';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const COLORES = { bajo: '#2e7d32', moderado: '#f9a825', alto: '#c62828' };
const COLOR_CAPACIDAD = '#90a4ae';
const COLOR_SIN_RIESGO = '#607d8b';

// Se crean una sola vez porque no cambian entre renders
const OPCIONES = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (contexto) =>
          `${contexto.dataset.label}: ${contexto.parsed.y.toLocaleString('es-MX', { maximumFractionDigits: 4 })} m³/s`,
      },
    },
  },
  scales: {
    x: { title: { display: true, text: 'Escenario' } },
    y: { title: { display: true, text: 'Caudal (m³/s)' }, beginAtZero: true },
  },
};

// resultados: [{ anios, qLlegada, qCapacidad, riesgo, ... }] (los 3 escenarios que regresa el back)
export default function GraficaBarras({ resultados }) {
  const escenarios = [...(resultados ?? [])].sort((a, b) => a.anios - b.anios);

  if (escenarios.length === 0) {
    return <p className="texto-suave">No hay resultados para graficar.</p>;
  }

  const datos = {
    labels: escenarios.map((r) => nombreEscenario(r.anios)),
    datasets: [
      {
        label: 'Agua que llega',
        data: escenarios.map((r) => Number(r.qLlegada)),
        // Cada barra de llegada toma el color de su nivel de riesgo
        backgroundColor: escenarios.map((r) => COLORES[r.riesgo] ?? COLOR_SIN_RIESGO),
      },
      {
        label: 'Capacidad de la tubería',
        data: escenarios.map((r) => Number(r.qCapacidad)),
        backgroundColor: COLOR_CAPACIDAD,
      },
    ],
  };

  return (
    <div>
      <div style={{ position: 'relative', height: 300 }}>
        <Bar
          data={datos}
          options={OPCIONES}
          role="img"
          aria-label="Gráfica del agua que llega contra la capacidad de la tubería en cada escenario"
        />
      </div>
      <ul
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          justifyContent: 'center',
          margin: '12px 0 0',
          padding: 0,
          listStyle: 'none',
        }}
      >
        {Object.entries(COLORES).map(([nivel, color]) => (
          <li key={nivel}>
            <Muestra color={color} />
            Llega · riesgo {nivel}
          </li>
        ))}
        <li>
          <Muestra color={COLOR_CAPACIDAD} />
          Capacidad de la tubería
        </li>
      </ul>
    </div>
  );
}

function Muestra({ color }) {
  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-block', width: 12, height: 12, marginRight: 6, background: color, borderRadius: 2 }}
    />
  );
}
