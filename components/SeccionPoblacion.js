import CampoDato from './CampoDato';

export default function SeccionPoblacion({ valores, onCambio, errores = {}, onAyuda }) {
  return (
    <fieldset className="seccion">
      <legend>Población</legend>
      <CampoDato etiqueta="Viviendas nuevas por año" nombre="viviendasPorAnio" unidad="viviendas/año" ejemplo="100"
        valor={valores.viviendasPorAnio} onCambio={onCambio} error={errores.viviendasPorAnio} onAyuda={onAyuda} />
      <CampoDato etiqueta="Densidad de población" nombre="densidad" unidad="hab/ha" ejemplo="250"
        valor={valores.densidad} onCambio={onCambio} error={errores.densidad} onAyuda={onAyuda} />
    </fieldset>
  );
}