import CampoDato from './CampoDato';

// superficies: [{ id, nombre }] que viene de GET /api/catalogos
export default function SeccionZona({ valores, onCambio, errores = {}, superficies = [], onAyuda }) {
  const opcionesSuperficie = superficies.map((s) => ({ valor: s.id, texto: s.nombre }));

  return (
    <fieldset className="seccion">
      <legend>Zona</legend>
      <CampoDato etiqueta="Área de captación" nombre="area" unidad="ha" ejemplo="10"
        valor={valores.area} onCambio={onCambio} error={errores.area} onAyuda={onAyuda} />
      <CampoDato etiqueta="Tipo de superficie" nombre="superficie"
        opciones={opcionesSuperficie}
        valor={valores.superficie} onCambio={onCambio} error={errores.superficie} onAyuda={onAyuda} />
    </fieldset>
  );
}