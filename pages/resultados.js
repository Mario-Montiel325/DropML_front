import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import GraficaBarras from '../components/GraficaBarras';
import TablaProyeccion from '../components/TablaProyeccion';
import DetalleCalculo from '../components/DetalleCalculo';
import Reporte from '../components/Reporte';
import AvisoInvitado from '../components/AvisoInvitado';
import { api } from '../lib/api';
import { useHaySesion } from '../lib/useHaySesion';
import { leerResultado, actualizarResultado } from '../lib/resultadoActual';
import estilos from '../styles/Resultados.module.css';

export default function Resultados() {
  const router = useRouter();
  const haySesion = useHaySesion();
  const [resultado, setResultado] = useState(null);
  const [estadoGuardado, setEstadoGuardado] = useState(''); // '' | 'guardando' | 'listo' | 'error'
  const guardando = useRef(false); // candado para no guardar dos veces

  // sessionStorage solo existe en el navegador, por eso se lee en useEffect.
  useEffect(() => {
    const enStorage = leerResultado();
    if (!enStorage?.resultados?.length) {
      router.replace('/simular');
      return;
    }
    setResultado(enStorage);
  }, [router]);

  const guardarEnHistorial = useCallback(async (actual) => {
    guardando.current = true;
    setEstadoGuardado('guardando');
    try {
      const cuerpo = await api('/api/simulaciones/guardar', {
        metodo: 'POST',
        datos: { datos: actual.datos, resultados: actual.resultados },
      });
      const { id } = cuerpo?.datos ?? cuerpo;
      setResultado(actualizarResultado({ id, pendienteDeGuardar: false }));
      setEstadoGuardado('listo');
    } catch (e) {
      console.error(e);
      setEstadoGuardado('error');
    } finally {
      guardando.current = false;
    }
  }, []);

  // Si el invitado regresó de login/registro con una simulación pendiente, se guarda sola.
  useEffect(() => {
    if (haySesion && resultado?.pendienteDeGuardar && !resultado.id && !guardando.current) {
      guardarEnHistorial(resultado);
    }
  }, [haySesion, resultado, guardarEnHistorial]);

  if (!resultado) return <p className={estilos.cargando}>Cargando resultados…</p>;

  const { ubicacion } = resultado;

  return (
    <div className={estilos.pagina}>
      <header className={estilos.encabezado}>
        <h1>Resultados de la simulación</h1>
        {ubicacion && <p>{ubicacion.colonia}, {ubicacion.alcaldia}</p>}
      </header>

      {haySesion === false && <AvisoInvitado />}

      {estadoGuardado === 'guardando' && <p className={estilos.avisoChico}>Guardando en tu historial…</p>}
      {estadoGuardado === 'listo' && (
        <p className={estilos.exitoTexto}>Listo, la simulación quedó guardada en tu historial.</p>
      )}
      {estadoGuardado === 'error' && (
        <p className={estilos.errorTexto}>
          No se pudo guardar en tu historial.{' '}
          <button type="button" className={estilos.enlace} onClick={() => guardarEnHistorial(resultado)}>
            Reintentar
          </button>
        </p>
      )}

      <section className={estilos.bloque}>
        <h2>Agua que llega vs. capacidad de la tubería</h2>
        <GraficaBarras resultados={resultado.resultados} />
      </section>

      <section className={estilos.bloque}>
        <h2>Proyección a 5 y 10 años</h2>
        <TablaProyeccion resultados={resultado.resultados} />
      </section>

      <DetalleCalculo detalle={resultado.detalle} />

      <Reporte datos={resultado.datos} resultados={resultado.resultados} ubicacion={resultado.ubicacion} />

      <div className={estilos.acciones}>
        <Link href="/simular" className={estilos.boton}>Hacer otra simulación</Link>
        {haySesion && <Link href="/historial" className={estilos.botonSecundario}>Ver mi historial</Link>}
      </div>
    </div>
  );
}