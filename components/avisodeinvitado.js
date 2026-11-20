import Link from 'next/link';
import estilos from '../styles/Resultados.module.css';

export default function AvisoInvitado() {
  return (
    <aside className={estilos.avisoInvitado}>
      <p>Crea una cuenta o inicia sesión para guardar y exportar</p>
      <div className={estilos.acciones}>
        <Link href="/login" className={estilos.boton}>Iniciar sesión</Link>
        <Link href="/registro" className={estilos.botonSecundario}>Crear cuenta</Link>
      </div>
    </aside>
  );
}