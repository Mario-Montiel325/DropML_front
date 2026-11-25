import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import RutaProtegida from '@/components/RutaProtegida';
import { api } from '@/lib/api';
import adminEstilos from '@/styles/Admin.module.css';
import estilos from '@/styles/AdminTabla.module.css';

const ESTADOS = { nueva: 'Nueva', antigua: 'Antigua', danada: 'Dañada' };

// El back ya las manda ordenadas por alcaldía y nombre; aquí solo se agrupan para mostrarlas
function agruparPorAlcaldia(colonias) {
  const grupos = new Map();
  for (const colonia of colonias) {
    const nombre = colonia.alcaldia ?? 'Sin alcaldía';
    if (!grupos.has(nombre)) grupos.set(nombre, []);
    grupos.get(nombre).push(colonia);
  }
  return [...grupos.entries()];
}

function valor(dato) {
  return dato === null || dato === undefined ? '—' : dato;
}

function ContenidoColonias() {
  const [colonias, setColonias] = useState(null); // null = cargando
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    api('/api/admin/colonias')
      .then((respuesta) => setColonias(respuesta.colonias))
      .catch((error) => {
        setMensaje(error.message);
        setColonias([]);
      });
  }, []);

  const grupos = colonias ? agruparPorAlcaldia(colonias) : [];

  return (
    <>
      <Head>
        <title>Datos precargados · DropML</title>
      </Head>
      <section className={adminEstilos.pagina}>
        <h1>Datos precargados</h1>
        <p className="texto-suave">
          Datos de tubería, zona, lluvia y población de cada colonia. Son los que se cargan al elegirla en el simulador.
        </p>

        {mensaje && (
          <p className="error" role="alert">
            {mensaje}
          </p>
        )}

        {colonias === null && <p className="texto-suave">Cargando colonias…</p>}

        {colonias !== null && colonias.length === 0 && !mensaje && (
          <p className="texto-suave">Todavía no hay colonias registradas.</p>
        )}

        {grupos.map(([alcaldia, lista]) => (
          <div key={alcaldia}>
            <h2>{alcaldia}</h2>
            <div className={`tarjeta ${estilos.desplazable}`}>
              <table className={estilos.tabla}>
                <thead>
                  <tr>
                    <th>Colonia</th>
                    <th>Diámetro (m)</th>
                    <th>Material</th>
                    <th>Pendiente (%)</th>
                    <th>Estado</th>
                    <th>Área (ha)</th>
                    <th>Superficie</th>
                    <th>Periodo (años)</th>
                    <th>Lluvia (mm/h)</th>
                    <th>Viviendas/año</th>
                    <th>Densidad (hab/ha)</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {lista.map((colonia) => (
                    <tr key={colonia.id}>
                      <td>{colonia.nombre}</td>
                      <td>{valor(colonia.diametroM)}</td>
                      <td>{valor(colonia.material)}</td>
                      <td>{valor(colonia.pendientePct)}</td>
                      <td>{ESTADOS[colonia.estadoTuberia] ?? valor(colonia.estadoTuberia)}</td>
                      <td>{valor(colonia.areaHa)}</td>
                      <td>{valor(colonia.superficie)}</td>
                      <td>{valor(colonia.periodoRetorno)}</td>
                      <td>{valor(colonia.intensidadMmh)}</td>
                      <td>{valor(colonia.viviendasNuevas)}</td>
                      <td>{valor(colonia.densidadHabHa)}</td>
                      <td>
                        <Link href={`/admin/colonias/${colonia.id}`}>Editar</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        <p>
          <Link href="/admin">Volver al panel</Link>
        </p>
      </section>
    </>
  );
}

export default function Colonias() {
  return (
    <RutaProtegida soloAdmin>
      <ContenidoColonias />
    </RutaProtegida>
  );
}