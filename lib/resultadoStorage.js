const CLAVE = 'dropml_resultado';

// Guarda lo que se ingresó y lo que calculó el back: { entrada, resultados, detalle, id }
export function guardarResultado(datos, entrada) {
  try {
    sessionStorage.setItem(CLAVE, JSON.stringify({ entrada, ...datos }));
  } catch (e) {
    console.error('No se pudo guardar el resultado', e);
  }
}

// Regresa el resultado guardado, o null si no hay
export function leerResultado() {
  try {
    const texto = sessionStorage.getItem(CLAVE);
    return texto ? JSON.parse(texto) : null;
  } catch (e) {
    return null;
  }
}