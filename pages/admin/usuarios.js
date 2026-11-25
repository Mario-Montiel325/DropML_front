import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import RutaProtegida from '@/components/RutaProtegida';
import { useSesion } from '@/context/SesionContext';
import { api } from '@/lib/api';
import adminEstilos from '@/styles/Admin.module.css';
import estilos from '@/styles/AdminTabla.module.css';

function formatoFecha(texto) {
  const fecha = new Date(texto);
  return Number.isNaN(fecha.getTime()) ? '—' : fecha.toLocaleDateString('es-MX');
}

function ContenidoUsuarios() {
  const { usuario: yo } = useSesion();
  const [usuarios, setUsuarios] = useState(null); // null = cargando
  const [mensaje, setMensaje] = useState('');
  const [cambiando, setCambiando] = useState(null); // id de la cuenta que se está cambiando

  useEffect(() => {
    api('/api/admin/usuarios')
      .then((respuesta) => setUsuarios(respuesta.usuarios))
      .catch((error) => {
        setMensaje(error.message);
        setUsuarios([]);
      });
  }, []);

  async function cambiarEstado(cuenta) {
    if (cuenta.activo && !window.confirm(`¿Desactivar la cuenta de ${cuenta.nombre}? Ya no podrá iniciar sesión.`)) {
      return;
    }

    setMensaje('');
    setCambiando(cuenta.id);
    try {
      const respuesta = await api(`/api/admin/usuarios/${cuenta.id}`, {
        metodo: 'PATCH',
        datos: { activo: !cuenta.activo },
      });
      setUsuarios((lista) =>
        lista.map((u) => (u.id === cuenta.id ? { ...u, activo: respuesta.usuario.activo } : u))
      );
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCambiando(null);
    }
  }

  return (
    <>
      <Head>
        <title>Cuentas · DropML</title>
      </Head>
      <section className={adminEstilos.pagina}>
        <h1>Cuentas</h1>
        <p className="texto-suave">Activa o desactiva el acceso de los usuarios registrados.</p>

        {mensaje && (
          <p className="error" role="alert">
            {mensaje}
          </p>
        )}

        {usuarios === null && <p className="texto-suave">Cargando cuentas…</p>}

        {usuarios !== null && usuarios.length === 0 && !mensaje && (
          <p className="texto-suave">Todavía no hay cuentas registradas.</p>
        )}

        {usuarios !== null && usuarios.length > 0 && (
          <div className={`tarjeta ${estilos.desplazable}`}>
            <table className={estilos.tabla}>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Creada</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((cuenta) => {
                  const esMia = cuenta.id === yo?.id;
                  return (
                    <tr key={cuenta.id}>
                      <td>{cuenta.nombre}</td>
                      <td>{cuenta.correo}</td>
                      <td>{cuenta.rol}</td>
                      <td>
                        <span className={`${estilos.estado} ${cuenta.activo ? estilos.activa : estilos.inactiva}`}>
                          {cuenta.activo ? 'Activa' : 'Desactivada'}
                        </span>
                      </td>
                      <td>{formatoFecha(cuenta.creado_en)}</td>
                      <td>
                        <button
                          type="button"
                          className="boton boton-chico boton-secundario"
                          onClick={() => cambiarEstado(cuenta)}
                          disabled={esMia || cambiando === cuenta.id}
                          title={esMia ? 'No puedes desactivar tu propia cuenta' : undefined}
                        >
                          {cuenta.activo ? 'Desactivar' : 'Activar'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p>
          <Link href="/admin">Volver al panel</Link>
        </p>
      </section>
    </>
  );
}

export default function Usuarios() {
  return (
    <RutaProtegida soloAdmin>
      <ContenidoUsuarios />
    </RutaProtegida>
  );
}