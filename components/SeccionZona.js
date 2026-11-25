import CampoDato from './CampoDato';

// superficies: [{ id, nombre }] que viene de GET /api/catalogos
export default function SeccionZona({ valores, onCambio, errores = {}, superficies = [], onAyuda }) {
  const opcionesSuperficie = superficies.map((s) => ({ valor: s.id, texto: s.nombre }));

  return (
    <fieldset className="seccion">
      <legend>Zona</legend>
      <CampoDato etiqueta="Área de captación" nombre="areaHa" unidad="ha" ejemplo="10"
        valor={valores.areaHa} onCambio={onCambio} error={errores.areaHa} onAyuda={onAyuda} />
      <CampoDato etiqueta="Tipo de superficie" nombre="superficieId"
        opciones={opcionesSuperficie}
        valor={valores.superficieId} onCambio={onCambio} error={errores.superficieId} onAyuda={onAyuda} />
    </fieldset>
  );
}