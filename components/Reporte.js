import { useEffect, useRef, useState } from 'react';
import GraficaBarras from './GraficaBarras';
import { api } from '../lib/api';
import { exportarReporte } from '../lib/pdf';
import { useHaySesion } from '../lib/useHaySesion';
import { infoRiesgo, nombreEscenario, formatoNumero, formatoFecha, ESTADOS_TUBERIA } from '../lib/formato';
import estilos from '../styles/Resultados.module.css';

// Datos que salen en el reporte. 'clave' es el nombre del campo en `datos`:
// si en las secciones de César se llaman distinto, cámbialo aquí.
const CAMPOS = [
  { clave: 'diametroM', etiqueta: 'Diámetro de la tubería', unidad: 'm' },
  { clave: 'materialId', etiqueta: 'Material', catalogo: 'materiales' },
  { clave: 'pendientePct', etiqueta: 'Pendiente', unidad: '%' },
  { clave: 'estadoTuberia', etiqueta: 'Estado de la tubería', catalogo: 'estados' },
  { clave: 'areaHa', etiqueta: 'Área de la zona', unidad: 'ha' },
  { clave: 'superficieId', etiqueta: 'Tipo de superficie', catalogo: 'superficies' },
  { clave: 'periodoRetorno', etiqueta: 'Periodo de retorno', unidad: 'años' },
  { clave: 'intensidadMmh', etiqueta: 'Intensidad de lluvia', unidad: 'mm/h' },
  { clave: 'viviendasNuevas', etiqueta: 'Viviendas nuevas por año' },
  { clave: 'densidadHabHa', etiqueta: 'Densidad de población', unidad: 'hab/ha' },
];

// Trae materiales y superficies para mostrar nombres en vez de ids.
function useCatalogos() {
  const [catalogos, setCatalogos] = useState({ materiales: [], superficies: [] });

  useEffect(() => {
    let vigente = true;
    api('/api/catalogos')
      .then((datos) => {
        if (vigente && datos?.materiales) setCatalogos(datos);
      })
      .catch(() => {}); // si falla, el reporte muestra los ids
    return () => {
      vigente = false;
    };
  }, []);

  return catalogos;
}

function valorDe(campo, datos, catalogos) {
  const valor = datos?.[campo.clave];
  if (valor === undefined || valor === null || valor === '') return '—';
  if (campo.catalogo === 'estados') return ESTADOS_TUBERIA[valor] ?? String(valor);
  if (campo.catalogo) {
    const item = (catalogos[campo.catalogo] ?? []).find((x) => String(x.id) === String(valor));
    return item ? item.nombre : String(valor);
  }
  return campo.unidad ? `${formatoNumero(valor)} ${campo.unidad}` : formatoNumero(valor);
}

export default function Reporte({ datos, resultados, ubicacion, fecha }) {
  const catalogos = useCatalogos();
  const haySesion = useHaySesion();
  const refReporte = useRef(null);
  const [exportando, setExportando] = useState(false);
  const [errorPdf, setErrorPdf] = useState('');

  const escenarios = [...(resultados ?? [])].sort((a, b) => a.anios - b.anios);
  const final = escenarios[escenarios.length - 1];
  const riesgoFinal = infoRiesgo(final?.riesgo);

  async function exportar() {
    setExportando(true);
    setErrorPdf('');
    try {
      await exportarReporte(refReporte.current, `reporte-dropml-${ubicacion?.colonia ?? 'simulacion'}`);
    } catch (e) {
      console.error(e);
      setErrorPdf('No se pudo generar el PDF. Intenta de nuevo.');
    } finally {
      setExportando(false);
    }
  }

  return (
    <>
      <div className={estilos.acciones}>
        <button
          type="button"
          className={estilos.boton}
          onClick={exportar}
          disabled={!haySesion || exportando}
        >
          {exportando ? 'Generando PDF…' : 'Exportar PDF'}
        </button>
        {haySesion === false && <p className={estilos.ayuda}>Inicia sesión para exportar el reporte en PDF.</p>}
        {errorPdf && <p className={estilos.errorTexto}>{errorPdf}</p>}
      </div>

      <article className={estilos.reporte} ref={refReporte}>
        <header className={estilos.reporteEncabezado}>
          <div>
            <p className={estilos.marca}>DropML</p>
            <h2>Reporte de simulación</h2>
          </div>
          <dl className={estilos.meta}>
            <div><dt>Alcaldía</dt><dd>{ubicacion?.alcaldia ?? '—'}</dd></div>
            <div><dt>Colonia</dt><dd>{ubicacion?.colonia ?? '—'}</dd></div>
            <div><dt>Fecha</dt><dd>{formatoFecha(fecha ?? Date.now())}</dd></div>
          </dl>
        </header>

        {final && (
          <section className={estilos.veredicto} style={{ borderColor: riesgoFinal.color, background: riesgoFinal.fondo }}>
            <p>Nivel de riesgo a {final.anios} años</p>
            <p className={estilos.veredictoNivel} style={{ color: riesgoFinal.color }}>{riesgoFinal.texto}</p>
            <p>{riesgoFinal.explicacion}</p>
          </section>
        )}

        <section>
          <h3>Datos ingresados</h3>
          <table className={estilos.tabla}>
            <tbody>
              {CAMPOS.map((campo) => (
                <tr key={campo.clave}>
                  <th scope="row">{campo.etiqueta}</th>
                  <td>{valorDe(campo, datos, catalogos)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h3>Resultados por escenario</h3>
          <div className={estilos.tablaScroll}>
            <table className={estilos.tabla}>
              <thead>
                <tr>
                  <th>Escenario</th>
                  <th>Viviendas</th>
                  <th>C</th>
                  <th>Q llegada (m³/s)</th>
                  <th>Q capacidad (m³/s)</th>
                  <th>R</th>
                  <th>Riesgo</th>
                </tr>
              </thead>
              <tbody>
                {escenarios.map((r) => {
                  const info = infoRiesgo(r.riesgo);
                  return (
                    <tr key={r.anios}>
                      <td>{nombreEscenario(r.anios)}</td>
                      <td>{formatoNumero(r.viviendas, 0)}</td>
                      <td>{formatoNumero(r.coef, 3)}</td>
                      <td>{formatoNumero(r.qLlegada, 4)}</td>
                      <td>{formatoNumero(r.qCapacidad, 4)}</td>
                      <td>{formatoNumero(r.R, 3)}</td>
                      <td>
                        <span className={estilos.etiquetaRiesgo} style={{ color: info.color, background: info.fondo }}>
                          {info.texto}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h3>Gráfica</h3>
          <GraficaBarras resultados={escenarios} />
        </section>

        <p className={estilos.nota}>
          Estimación con el Método Racional y la ecuación de Manning. Sirve como referencia y no sustituye un estudio de ingeniería.
        </p>
      </article>
    </>
  );
}