import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../lib/api';
import { useHaySesion } from '../lib/useHaySesion';
import { infoRiesgo, formatoFecha } from '../lib/formato';
import estilos from '../styles/Resultados.module.css';

// Del back (GET /api/simulaciones): [{ id, fecha, alcaldia, colonia, riesgo10 }], la más reciente primero.
export default function Historial() {
  const haySesion = useHaySesion();
  const [lista, setLista] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!haySesion) return;
    let vigente = true;
    api('/api/simulaciones')
      .then((cuerpo) => {
        const datos = cuerpo?.datos ?? cuerpo;
        if (vigente) setLista(Array.isArray(datos) ? datos : []);
      })
      .catch((e) => {
        if (vigente) setError(e.message);
      });
    return () => {
      vigente = false;
    };
  }, [haySesion]);

  if (haySesion === null) return <p className={estilos.cargando}>Cargando…</p>;

  if (haySesion === false) {
    return (
      <div className={estilos.pagina}>
        <h1>Historial</h1>
        <div className={estilos.avisoInvitado}>
          <p>Inicia sesión para ver tus simulaciones guardadas.</p>
          <div className={estilos.acciones}>
            <Link href="/login?volver=/historial" className={estilos.boton}>Iniciar sesión</Link>
            <Link href="/registro" className={estilos.botonSecundario}>Crear cuenta</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={estilos.pagina}>
      <header className={estilos.encabezado}>
        <h1>Historial</h1>
        <p>Tus simulaciones guardadas, la más reciente primero.</p>
      </header>

      {error && <p className={estilos.errorTexto}>{error}</p>}
      {!error && lista === null && <p className={estilos.cargando}>Cargando historial…</p>}

      {lista?.length === 0 && (
        <div className={estilos.bloque}>
          <p>Todavía no tienes simulaciones guardadas.</p>
          <Link href="/simular" className={estilos.boton}>Hacer una simulación</Link>
        </div>
      )}

      {lista?.length > 0 && (
        <div className={`${estilos.bloque} ${estilos.tablaScroll}`}>
          <table className={estilos.tabla}>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Colonia</th>
                <th>Alcaldía</th>
                <th>Riesgo a 10 años</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {lista.map((s) => {
                const info = infoRiesgo(s.riesgo10);
                return (
                  <tr key={s.id}>
                    <td>{formatoFecha(s.fecha)}</td>
                    <td>{s.colonia ?? '—'}</td>
                    <td>{s.alcaldia ?? '—'}</td>
                    <td>
                      <span className={estilos.etiquetaRiesgo} style={{ color: info.color, background: info.fondo }}>
                        {info.texto}
                      </span>
                    </td>
                    <td><Link href={`/historial/${s.id}`}>Ver</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}