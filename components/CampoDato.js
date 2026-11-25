export default function CampoDato({
  etiqueta,
  nombre,
  unidad,
  ejemplo,
  valor,
  onCambio,
  error,
  onAyuda,
  opciones, // si viene, se dibuja un <select> en vez de un <input>
}) {
  return (
    <div className="campo">
      <label htmlFor={nombre}>
        {etiqueta} {unidad && <span className="unidad">({unidad})</span>}
      </label>

      <div className="campo-control">
        {opciones ? (
          <select
            id={nombre}
            value={valor ?? ''}
            onChange={(e) => onCambio(nombre, e.target.value)}
          >
            <option value="">Selecciona…</option>
            {opciones.map((o) => (
              <option key={o.valor} value={o.valor}>
                {o.texto}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={nombre}
            type="number"
            step="any"
            value={valor ?? ''}
            placeholder={ejemplo ? `Ej. ${ejemplo}` : ''}
            onChange={(e) => onCambio(nombre, e.target.value)}
          />
        )}

        {onAyuda && (
          <button
            type="button"
            className="btn-ayuda"
            aria-label={`Ayuda sobre ${etiqueta}`}
            onClick={() => onAyuda(nombre)}
          >
            ?
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}
    </div>
  );
}