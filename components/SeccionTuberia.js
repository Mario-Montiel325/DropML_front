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
      <CampoDato etiqueta="Diámetro" nombre="diametro" unidad="m" ejemplo="0.6"
        valor={valores.diametro} onCambio={onCambio} error={errores.diametro} onAyuda={onAyuda} />
      <CampoDato etiqueta="Material" nombre="material"
        opciones={opcionesMaterial}
        valor={valores.material} onCambio={onCambio} error={errores.material} onAyuda={onAyuda} />
      <CampoDato etiqueta="Pendiente" nombre="pendiente" unidad="%" ejemplo="1.5"
        valor={valores.pendiente} onCambio={onCambio} error={errores.pendiente} onAyuda={onAyuda} />
      <CampoDato etiqueta="Estado de la tubería" nombre="estado"
        opciones={ESTADOS}
        valor={valores.estado} onCambio={onCambio} error={errores.estado} onAyuda={onAyuda} />
    </fieldset>
  );
}