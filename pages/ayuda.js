import Link from 'next/link';
import estilos from '../styles/Resultados.module.css';
import { infoRiesgo } from '../lib/formato';
import { GUIA_DATOS } from '../lib/guiaDatos';

const NIVELES = [
  { clave: 'bajo', rango: 'R ≤ 0.70' },
  { clave: 'moderado', rango: '0.70 < R ≤ 1.00' },
  { clave: 'alto', rango: 'R > 1.00' },
];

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

      <section className={estilos.bloque} id="resultados">
        <h2>3. Cómo leer los resultados</h2>
        <p>
          DropML compara el agua que <strong>llega</strong> a la tubería con la que la tubería{' '}
          <strong>puede llevar</strong>. Dividir una entre la otra da <strong>R</strong>:
        </p>
        <p className={estilos.formula}>R = caudal que llega ÷ capacidad de la tubería</p>

        <div className={estilos.tablaScroll}>
          <table className={estilos.tabla}>
            <thead>
              <tr>
                <th>Nivel</th>
                <th>Cuándo</th>
                <th>Qué significa</th>
              </tr>
            </thead>
            <tbody>
              {NIVELES.map(({ clave, rango }) => {
                const info = infoRiesgo(clave);
                return (
                  <tr key={clave}>
                    <td>
                      <span className={estilos.etiquetaRiesgo} style={{ color: info.color, background: info.fondo }}>
                        {info.texto}
                      </span>
                    </td>
                    <td>{rango}</td>
                    <td>{info.explicacion}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h3>La gráfica</h3>
        <ul className={estilos.pasosUso}>
          <li>Hay tres grupos de barras: <strong>actual</strong>, <strong>a 5 años</strong> y <strong>a 10 años</strong>.</li>
          <li>En cada grupo, una barra es el agua que llega (su color indica el riesgo) y la otra es lo que puede llevar la tubería.</li>
          <li>Si la barra de lo que llega es más alta que la de capacidad, la tubería se satura en ese escenario.</li>
          <li>A 5 y 10 años llega más agua porque las viviendas nuevas cubren suelo y la lluvia ya no se absorbe.</li>
        </ul>

        <h3>La tabla y el detalle</h3>
        <p>
          La tabla de proyección muestra los números de cada escenario. El detalle del cálculo muestra cada fórmula
          con los valores que se usaron, por si quieres revisar de dónde sale el resultado.
        </p>
      </section>

    </div>
  );
}

