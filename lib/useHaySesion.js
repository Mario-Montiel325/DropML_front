import { useSesion } from '../context/SesionContext';

// null mientras todavía no se sabe (primer render), luego true o false.
// Usa el SesionContext, así se actualiza solo al iniciar o cerrar sesión.
export function useHaySesion() {
  const { usuario, cargando } = useSesion();
  if (cargando) return null;
  return Boolean(usuario);
}
