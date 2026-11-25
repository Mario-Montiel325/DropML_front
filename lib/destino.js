// Solo acepta rutas de esta misma página ("/resultados"), nunca otro dominio
// ("https://…" o "//…"), para que un enlace no pueda mandar al usuario a un sitio falso.
export function destinoSeguro(volver) {
  if (typeof volver !== 'string') return null;
  if (!volver.startsWith('/') || volver.startsWith('//')) return null;
  return volver;
}
