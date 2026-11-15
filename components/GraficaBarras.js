import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const DATOS_PRUEBA = [
  { etiqueta: "Actual", llegada: 40, capacidad: 100, riesgo: "bajo" },
  { etiqueta: "5 años", llegada: 85, capacidad: 100, riesgo: "moderado" },
  { etiqueta: "10 años", llegada: 130, capacidad: 100, riesgo: "alto" },
];

export default function GraficaBarras({ escenarios = DATOS_PRUEBA }) {
  const data = {
    labels: escenarios.map((e) => e.etiqueta),
    datasets: [
      { label: "Caudal de llegada", data: escenarios.map((e) => e.llegada) },
      { label: "Capacidad", data: escenarios.map((e) => e.capacidad) },
    ],
  };

  return <Bar data={data} options={options} />;
  const options = {
  responsive: true,
  scales: {
    x: { title: { display: true, text: "Escenario" } },
    y: { title: { display: true, text: "Caudal" }, beginAtZero: true },
  },
};

}

