import { useState } from 'react';
import { nombreEscenario, formatoNumero } from '../lib/formato';
import estilos from '../styles/Resultados.module.css';

function agrupar(detalle) {
  if (!Array.isArray(detalle) || detalle.length === 0) return [];
  if (Array.isArray(detalle[0]?.pasos)) return detalle;
  return [{ anios: null, pasos: detalle }];
}

function textoValores(paso) {
  if (typeof paso.sustitucion === 'string') return paso.sustitucion;
  if (paso.valores && typeof paso.valores === 'object') {
    return Object.entries(paso.valores)
      .map(([nombre, valor]) => `${nombre} = ${formatoNumero(valor)}`)
      .join(',  ');
  }
  return '';
}

function textoResultado(valor) {
  return typeof valor === 'number' ? formatoNumero(valor) : String(valor ?? '—');
}

export default function DetalleCalculo({ detalle }) {
  const [activo, setActivo] = useState(0);
  const grupos = agrupar(detalle);
  if (grupos.length === 0) return null;

  const grupo = grupos[Math.min(activo, grupos.length - 1)];

  return (
    <section className={estilos.bloque}>
      <h2>Detalle del cálculo</h2>
      <p className={estilos.ayuda}>Cada paso muestra la fórmula, los valores que se usaron y el resultado.</p>

      {grupos.length > 1 && (
        <div className={estilos.pestanas}>
          {grupos.map((g, i) => (
            <button
              key={g.anios ?? i}
              type="button"
              className={i === activo ? estilos.pestanaActiva : estilos.pestana}
              onClick={() => setActivo(i)}
            >
              {nombreEscenario(g.anios)}
            </button>
          ))}
        </div>
      )}

      <ol className={estilos.pasos}>
        {grupo.pasos.map((paso, i) => (
          <li key={i} className={estilos.paso}>
            <h3>{paso.nombre}</h3>
            {paso.formula && <p className={estilos.formula}>{paso.formula}</p>}
            {textoValores(paso) && <p className={estilos.valores}>{textoValores(paso)}</p>}
            <p className={estilos.resultadoPaso}>
              = <strong>{textoResultado(paso.resultado)}</strong> {paso.unidad}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}