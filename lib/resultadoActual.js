const CLAVE = 'dropml_resultado';

export function guardarResultado(resultado) {
  try {
    sessionStorage.setItem(CLAVE, JSON.stringify(resultado));
  } catch {
    // Si el navegador no deja usar sessionStorage, la página no truena.
  }
}

export function leerResultado() {
  try {
    const texto = sessionStorage.getItem(CLAVE);
    return texto ? JSON.parse(texto) : null;
  } catch {
    return null;
  }
}

export function borrarResultado() {
  try {
    sessionStorage.removeItem(CLAVE);
  } catch {
    // na  q hacer
  }
}

// Cambia algunos campos del resultado guardado y regresa cómo quedó.
export function actualizarResultado(cambios) {
  const actual = leerResultado();
  if (!actual) return null;
  const nuevo = { ...actual, ...cambios };
  guardarResultado(nuevo);
  return nuevo;
}