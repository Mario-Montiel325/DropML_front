export async function exportarReporte(elemento, nombre = 'reporte-dropml') {
  if (!elemento) throw new Error('No hay reporte para exportar');

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  // "Foto" del reporte al doble de resolución para que se vea nítido.
  const lienzo = await html2canvas(elemento, { scale: 2, backgroundColor: '#ffffff' });

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margen = 10;
  const anchoUtil = pdf.internal.pageSize.getWidth() - margen * 2;
  const altoUtil = pdf.internal.pageSize.getHeight() - margen * 2;

  // Cuántos píxeles de la imagen caben en una hoja.
  const pxPorMm = lienzo.width / anchoUtil;
  const altoHojaPx = Math.floor(altoUtil * pxPorMm);

  // Si el reporte es más largo que una hoja, se corta en pedazos, uno por hoja.
  for (let inicio = 0, hoja = 0; inicio < lienzo.height; inicio += altoHojaPx, hoja++) {
    const altoPedazo = Math.min(altoHojaPx, lienzo.height - inicio);
    const pedazo = document.createElement('canvas');
    pedazo.width = lienzo.width;
    pedazo.height = altoPedazo;
    pedazo
      .getContext('2d')
      .drawImage(lienzo, 0, inicio, lienzo.width, altoPedazo, 0, 0, lienzo.width, altoPedazo);

    if (hoja > 0) pdf.addPage();
    pdf.addImage(pedazo.toDataURL('image/png'), 'PNG', margen, margen, anchoUtil, altoPedazo / pxPorMm);
  }

  pdf.save(`${limpiarNombre(nombre)}.pdf`);
}

// Quita acentos y caracteres raros para que el nombre del archivo no dé problemas.
function limpiarNombre(nombre) {
  const limpio = String(nombre)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9 _-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  return limpio || 'reporte-dropml';
}