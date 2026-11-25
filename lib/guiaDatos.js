// Guía de cada dato del formulario. La usan pages/ayuda.js (sección 2) y components/ModalGuia.js.
// Las claves son las mismas que usa el formulario (diametroM, materialId…).
// OJO: revisa los "dónde conseguirlo" y "referencia" contra el DOCREQ y ajústalos si dice otra cosa.
export const GUIA_DATOS = {
  diametroM: {
    nombre: 'Diámetro de la tubería',
    unidad: 'm',
    queEs: 'Qué tan ancho es por dentro el tubo de drenaje que recibe el agua de la zona. Un tubo más ancho lleva más agua.',
    dondeConseguirlo: 'Viene precargado por colonia. También aparece en los planos de la red de drenaje.',
    referencia: 'DropML acepta de 0.1 a 3 m. Ejemplo: 0.9 m.',
  },
  materialId: {
    nombre: 'Material',
    unidad: '',
    queEs: 'De qué está hecho el tubo. Define su rugosidad (n de Manning): entre más rugoso, más lento corre el agua y menos cabe.',
    dondeConseguirlo: 'Viene precargado por colonia; elige el material en la lista.',
    referencia: 'Valores típicos de n: PVC 0.009 a 0.010, concreto 0.013.',
  },
  pendientePct: {
    nombre: 'Pendiente',
    unidad: '%',
    queEs: 'Cuánto baja el tubo por cada 100 m de largo. Más pendiente = el agua corre más rápido = cabe más.',
    dondeConseguirlo: 'Viene precargado por colonia. Se calcula con la diferencia de altura entre dos puntos del tubo.',
    referencia: 'DropML acepta de 0.01 a 20 %. Ejemplo: 0.5 % = baja 50 cm cada 100 m.',
  },
  estadoTuberia: {
    nombre: 'Estado de la tubería',
    unidad: '',
    queEs: 'Qué tan desgastado está el tubo. Un tubo viejo o dañado es más rugoso y lleva menos agua.',
    dondeConseguirlo: 'Viene precargado por colonia. Si sabes que el tubo se cambió o está dañado, ajústalo.',
    referencia: 'Nueva (n × 1.00), antigua (n × 1.15), dañada (n × 1.30).',
  },
  areaHa: {
    nombre: 'Área de la zona',
    unidad: 'ha',
    queEs: 'Superficie de terreno cuya lluvia termina en ese tubo. 1 hectárea = 10,000 m².',
    dondeConseguirlo: 'Viene precargado por colonia. Se puede medir en un mapa.',
    referencia: 'DropML acepta de 0.1 a 500 ha.',
  },
  superficieId: {
    nombre: 'Tipo de superficie',
    unidad: '',
    queEs: 'De qué está cubierto el suelo. Define el coeficiente C: qué parte de la lluvia escurre en vez de absorberse.',
    dondeConseguirlo: 'Viene precargado por colonia; elige el tipo que más se parezca en la lista.',
    referencia: 'C típicos: asfalto 0.70 a 0.95, techos 0.75 a 0.95, pasto 0.05 a 0.35.',
  },
  periodoRetorno: {
    nombre: 'Periodo de retorno',
    unidad: 'años',
    queEs: 'Cada cuántos años, en promedio, cae una lluvia así de fuerte. Más años = lluvia más fuerte y más rara.',
    dondeConseguirlo: 'Lo fijan los criterios de diseño de drenaje que se usen. Viene precargado por colonia.',
    referencia: 'DropML acepta de 1 a 100 años. Ejemplo: 10 años.',
  },
  intensidadMmh: {
    nombre: 'Intensidad de lluvia',
    unidad: 'mm/h',
    queEs: 'Qué tan fuerte llueve: cuántos milímetros de agua caen en una hora.',
    dondeConseguirlo: 'Viene precargado por colonia. Sale de las curvas de intensidad de lluvia de la zona.',
    referencia: 'DropML acepta de 1 a 300 mm/h.',
  },
  viviendasNuevas: {
    nombre: 'Viviendas nuevas por año',
    unidad: '',
    queEs: 'Cuántas casas o departamentos nuevos se construyen al año en la zona. Cada una cubre 0.01 ha (100 m²) de suelo.',
    dondeConseguirlo: 'Viene precargado por colonia. Se puede estimar con las licencias de construcción de la alcaldía.',
    referencia: 'DropML acepta de 0 a 5,000 por año.',
  },
  densidadHabHa: {
    nombre: 'Densidad de población',
    unidad: 'hab/ha',
    queEs: 'Cuántas personas viven por hectárea en la zona.',
    dondeConseguirlo: 'Viene precargado por colonia. Se calcula con datos del censo.',
    referencia: 'DropML acepta de 0 a 2,000 hab/ha.',
  },
};