import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function SelectorColonia({ alcaldiaId, onDatos }) {
  const [resultado, setResultado] = useState({ alcaldiaId: null, colonias: [], error: '' });
  const [seleccion, setSeleccion] = useState({ alcaldiaId: null, coloniaId: '' });
  const [errorDatos, setErrorDatos] = useState('');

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
  const coloniaId = seleccion.alcaldiaId === alcaldiaId ? seleccion.coloniaId : '';

  let textoVacio = 'Elige tu colonia';
  if (!alcaldiaId) textoVacio = 'Primero elige una alcaldía en el mapa';
  else if (!listas) textoVacio = 'Cargando colonias…';
  else if (colonias.length === 0) textoVacio = 'Esta alcaldía todavía no tiene colonias';

  async function elegir(evento) {
    const id = evento.target.value;
    setSeleccion({ alcaldiaId, coloniaId: id });
    setErrorDatos('');

    if (!id) {
      onDatos(null);
      return;
    }

    try {
      const datos = await api(`/api/colonias/${id}`);
      onDatos({ ...datos, coloniaId: datos.id });
    } catch (error) {
      setErrorDatos(error.message);
    }
  }

  return (
    <div className="campo">
      <label htmlFor="colonia">Colonia</label>
      <select id="colonia" value={coloniaId} onChange={elegir} disabled={colonias.length === 0}>
        <option value="">{textoVacio}</option>
        {colonias.map((colonia) => (
          <option key={colonia.id} value={colonia.id}>
            {colonia.nombre}
          </option>
        ))}
      </select>
      {listas && resultado.error && <p className="error">{resultado.error}</p>}
      {errorDatos && <p className="error">{errorDatos}</p>}
    </div>
  );
}
