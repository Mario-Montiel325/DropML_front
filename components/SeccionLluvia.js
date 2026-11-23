import CampoDato from './CampoDato';

export default function SeccionLluvia({ valores, onCambio, errores = {}, onAyuda }) {
  return (
    <fieldset className="seccion">
      <legend>Lluvia</legend>
      <CampoDato etiqueta="Periodo de retorno" nombre="periodoRetorno" unidad="años" ejemplo="10"
        valor={valores.periodoRetorno} onCambio={onCambio} error={errores.periodoRetorno} onAyuda={onAyuda} />
      <CampoDato etiqueta="Intensidad de lluvia" nombre="intensidadMmh" unidad="mm/h" ejemplo="80"
        valor={valores.intensidadMmh} onCambio={onCambio} error={errores.intensidadMmh} onAyuda={onAyuda} />
    </fieldset>
  );
}