import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

// La página decide qué colonia está elegida: así también la puede elegir la búsqueda por código postal.
export default function SelectorColonia({ alcaldiaId, coloniaId = '', onElegir, error = '' }) {
  const [resultado, setResultado] = useState({ alcaldiaId: null, colonias: [], error: '' });

  useEffect(() => {
    if (!alcaldiaId) return;
    let vigente = true;

    api(`/api/alcaldias/${alcaldiaId}/colonias`)
      .then((colonias) => {
        if (vigente) setResultado({ alcaldiaId, colonias, error: '' });
      })
      .catch((error) => {
        if (vigente) setResultado({ alcaldiaId, colonias: [], error: error.message });
      });

    return () => {
      vigente = false;
    };
  }, [alcaldiaId]);

  const listas = resultado.alcaldiaId === alcaldiaId;
  const colonias = listas ? resultado.colonias : [];

  let textoVacio = 'Elige tu colonia';
  if (!alcaldiaId) textoVacio = 'Primero elige una alcaldía en el mapa';
  else if (!listas) textoVacio = 'Cargando colonias…';
  else if (colonias.length === 0) textoVacio = 'Esta alcaldía todavía no tiene colonias';

  return (
    <div className="campo">
      <label htmlFor="colonia">Colonia</label>
      <select
        id="colonia"
        value={String(coloniaId)}
        onChange={(evento) => onElegir(evento.target.value)}
        disabled={colonias.length === 0}
      >
        <option value="">{textoVacio}</option>
        {colonias.map((colonia) => (
          <option key={colonia.id} value={String(colonia.id)}>
            {colonia.nombre}
          </option>
        ))}
      </select>
      {listas && resultado.error && <p className="error">{resultado.error}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}
