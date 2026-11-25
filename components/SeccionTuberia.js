import CampoDato from './CampoDato';

const ESTADOS = [
  { valor: 'nueva', texto: 'Nueva' },
  { valor: 'antigua', texto: 'Antigua' },
  { valor: 'danada', texto: 'Dañada' },
];

// materiales: [{ id, nombre }] que viene de GET /api/catalogos
export default function SeccionTuberia({ valores, onCambio, errores = {}, materiales = [], onAyuda }) {
  const opcionesMaterial = materiales.map((m) => ({ valor: m.id, texto: m.nombre }));

  return (
    <fieldset className="seccion">
      <legend>Tubería</legend>
      <CampoDato etiqueta="Diámetro" nombre="diametroM" unidad="m" ejemplo="0.6"
        valor={valores.diametroM} onCambio={onCambio} error={errores.diametroM} onAyuda={onAyuda} />
      <CampoDato etiqueta="Material" nombre="materialId"
        opciones={opcionesMaterial}
        valor={valores.materialId} onCambio={onCambio} error={errores.materialId} onAyuda={onAyuda} />
      <CampoDato etiqueta="Pendiente" nombre="pendientePct" unidad="%" ejemplo="1.5"
        valor={valores.pendientePct} onCambio={onCambio} error={errores.pendientePct} onAyuda={onAyuda} />
      <CampoDato etiqueta="Estado de la tubería" nombre="estadoTuberia"
        opciones={ESTADOS}
        valor={valores.estadoTuberia} onCambio={onCambio} error={errores.estadoTuberia} onAyuda={onAyuda} />
    </fieldset>
  );
}