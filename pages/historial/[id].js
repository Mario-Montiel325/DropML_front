import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import GraficaBarras from '../../components/GraficaBarras';
import TablaProyeccion from '../../components/TablaProyeccion';
import Reporte from '../../components/Reporte';
import { api } from '../../lib/api';
import { useHaySesion } from '../../lib/useHaySesion';
import { formatoFecha } from '../../lib/formato';
import estilos from '../../styles/Resultados.module.css';

// Del back (GET /api/simulaciones/[id]): { id, fecha, alcaldia, colonia, datos, resultados }
export default function DetalleHistorial() {
  const router = useRouter();
  const { id } = router.query;
  const haySesion = useHaySesion();
  const [simulacion, setSimulacion] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!router.isReady || !haySesion) return;
    if (!/^\d+$/.test(String(id))) {
      setError('Esa simulación no existe.');
      return;
    }
    let vigente = true;
    api(`/api/simulaciones/${id}`)
      .then((cuerpo) => {
        if (vigente) setSimulacion(cuerpo?.datos ?? cuerpo);
      })
      .catch((e) => {
        if (!vigente) return;
        setError(e.estado === 404 ? 'Esa simulación no existe o no es tuya.' : e.message);
      });
    return () => {
      vigente = false;
    };
  }, [router.isReady, id, haySesion]);

  if (haySesion === false) {
    return (
      <div className={estilos.pagina}>
        <div className={estilos.avisoInvitado}>
          <p>Inicia sesión para ver tus simulaciones guardadas.</p>
          <Link href="/login?volver=/historial" className={estilos.boton}>Iniciar sesión</Link>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={estilos.pagina}>
        <p className={estilos.errorTexto}>{error}</p>
        <Link href="/historial" className={estilos.boton}>Volver al historial</Link>
      </div>
    );
  }

  if (!simulacion) return <p className={estilos.cargando}>Cargando simulación…</p>;

  const ubicacion = { alcaldia: simulacion.alcaldia, colonia: simulacion.colonia };

  return (
    <div className={estilos.pagina}>
      <p><Link href="/historial">← Volver al historial</Link></p>

      <header className={estilos.encabezado}>
        <h1>Simulación del {formatoFecha(simulacion.fecha)}</h1>
        <p>{simulacion.colonia ?? '—'}, {simulacion.alcaldia ?? '—'}</p>
      </header>

      <section className={estilos.bloque}>
        <h2>Agua que llega vs. capacidad de la tubería</h2>
        <GraficaBarras resultados={simulacion.resultados} />
      </section>

      <section className={estilos.bloque}>
        <h2>Proyección a 5 y 10 años</h2>
        <TablaProyeccion resultados={simulacion.resultados} />
      </section>

      <Reporte
        datos={simulacion.datos}
        resultados={simulacion.resultados}
        ubicacion={ubicacion}
        fecha={simulacion.fecha}
      />
    </div>
  );
}