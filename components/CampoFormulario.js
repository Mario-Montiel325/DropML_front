export default function CampoFormulario({ id, etiqueta, tipo = 'text', autoComplete, valor, error, onChange }) {
    return (
        <div className="campo">
            <label htmlFor={id}>{etiqueta}</label>
            <input
                id={id}
                name={id}
                type={tipo}
                autoComplete={autoComplete}
                value={valor}
                onChange={onChange}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
            />
            {error && (
                <p id={`${id}-error`} className="error">
                    {error}
                </p>
            )}
        </div>
    );
}