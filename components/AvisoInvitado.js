import { useRouter } from 'next/router';
import { actualizarResultado } from '../lib/resultadoActual';
import estilos from '../styles/Resultados.module.css';

// Antes de ir a login/registro se marca la simulación como pendiente,
// para guardarla en el historial cuando regrese con sesión.
export default function AvisoInvitado() {
  const router = useRouter();

  function ir(ruta) {
    actualizarResultado({ pendienteDeGuardar: true });
    router.push(`${ruta}?volver=/resultados`);
  }

  return (
    <aside className={estilos.avisoInvitado}>
      <p>Crea una cuenta o inicia sesión para guardar y exportar</p>
      <div className={estilos.acciones}>
        <button type="button" className={estilos.boton} onClick={() => ir('/login')}>
          Iniciar sesión
        </button>
        <button type="button" className={estilos.botonSecundario} onClick={() => ir('/registro')}>
          Crear cuenta
        </button>
      </div>
    </aside>
  );
}