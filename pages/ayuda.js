import Link from 'next/link';
import estilos from '../styles/Resultados.module.css';

export default function Ayuda() {
  return (
    <div className={estilos.pagina}>
      <header className={estilos.encabezado}>
        <h1>Ayuda</h1>
        <p>Cómo usar DropML, qué significa cada dato y cómo leer los resultados.</p>
      </header>

      <section className={estilos.bloque} id="pasos">
        <h2>1. Cómo hacer una simulación</h2>
        <ol className={estilos.pasosUso}>
          <li><strong>Elige la alcaldía</strong> dando clic en su pin del mapa.</li>
          <li><strong>Elige la colonia</strong> en el selector de colonias.</li>
          <li>
            <strong>Revisa los datos.</strong> El formulario se llena solo con los datos de la colonia; puedes
            cambiarlos si tienes datos más recientes. El botón <strong>?</strong> de cada campo explica qué significa.
          </li>
          <li><strong>Da clic en Simular.</strong></li>
          <li>
            <strong>Lee los resultados:</strong> la gráfica, la tabla de proyección a 5 y 10 años y el detalle del cálculo.
          </li>
        </ol>
        <p className={estilos.notaCuenta}>
          Simular no necesita cuenta. Para <strong>guardar</strong> tus simulaciones en el historial y{' '}
          <strong>exportar el reporte en PDF</strong> necesitas <Link href="/registro">crear una cuenta</Link> o{' '}
          <Link href="/login">iniciar sesión</Link>.
        </p>
        <Link href="/simular" className={estilos.boton}>Ir al simulador</Link>
      </section>

         <section className={estilos.bloque} id="datos">
        <h2>2. Qué significa cada dato</h2>
        <p className={estilos.ayuda}>
          Los datos vienen precargados por colonia. Si conoces un valor más reciente, cámbialo en el formulario.
        </p>
        <div className={estilos.tablaScroll}>
          <table className={estilos.tabla}>
            <thead>
              <tr>
                <th>Dato</th>
                <th>Qué significa</th>
                <th>Dónde conseguirlo</th>
                <th>Valor de referencia</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(GUIA_DATOS).map(([clave, dato]) => (
                <tr key={clave} id={`dato-${clave}`}>
                  <th scope="row">{dato.nombre}{dato.unidad ? ` (${dato.unidad})` : ''}</th>
                  <td>{dato.queEs}</td>
                  <td>{dato.dondeConseguirlo}</td>
                  <td>{dato.referencia}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCION 3 */}
    </div>
  );
}

import { GUIA_DATOS } from '../lib/guiaDatos';