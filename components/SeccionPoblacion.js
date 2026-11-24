import CampoDato from './CampoDato';

export default function SeccionPoblacion({ valores, onCambio, errores = {}, onAyuda }) {
  return (
    <fieldset className="seccion">
      <legend>Población</legend>
      <CampoDato etiqueta="Viviendas nuevas por año" nombre="viviendasNuevas" unidad="viviendas/año" ejemplo="100"
        valor={valores.viviendasNuevas} onCambio={onCambio} error={errores.viviendasNuevas} onAyuda={onAyuda} />
      <CampoDato etiqueta="Densidad de población" nombre="densidadHabHa" unidad="hab/ha" ejemplo="250"
        valor={valores.densidadHabHa} onCambio={onCambio} error={errores.densidadHabHa} onAyuda={onAyuda} />
    </fieldset>
  );
}