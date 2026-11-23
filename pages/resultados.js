import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import GraficaBarras from '../components/GraficaBarras';
import TablaProyeccion from '../components/TablaProyeccion';
import DetalleCalculo from '../components/DetalleCalculo';
import Reporte from '../components/Reporte';
import AvisoInvitado from '../components/AvisoInvitado';
import { useHaySesion } from '../lib/useHaySesion';
import { leerResultado } from '../lib/resultadoActual';
import estilos from '../styles/Resultados.module.css';

export default function Resultados() {
  const router = useRouter();
  const [resultado, setResultado] = useState(null);
  const haySesion = useHaySesion();

  // sessionStorage solo existe en el navegador, por eso se lee en useEffect.
  useEffect(() => {
    const guardado = leerResultado();
    if (!guardado?.resultados?.length) {
      router.replace('/simular');
      return;
    }
    setResultado(guardado);
  }, [router]);

  if (!resultado) return <p className={estilos.cargando}>Cargando resultados…</p>;

  const { ubicacion } = resultado;

  return (
    <div className={estilos.pagina}>
      <header className={estilos.encabezado}>
        {!haySesion == false && <avisodeinvitado />}
        <h1>Resultados de la simulación</h1>
        {ubicacion && <p>{ubicacion.colonia}, {ubicacion.alcaldia}</p>}
      </header>
       {haySesion === false && <AvisoInvitado />}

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
      </div>
    </div>
  );
}