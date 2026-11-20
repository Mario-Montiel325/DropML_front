import Link from 'next/link';
import { useSesion } from '@/context/SesionContext';
import estilos from '@/styles/Landing.module.css';

export default function Encabezado() {
    const { usuario, cargando, esAdmin, cerrarSesion } = useSesion();

    let acciones = null;
    if (!cargando && usuario) {
        acciones = (
            <>
                <Link href={esAdmin ? '/admin' : '/perfil'} className={`boton boton-chico ${estilos.botonBorde}`}>
                    {esAdmin ? 'Panel' : 'Mi perfil'}
                </Link>
                <button type="button" onClick={cerrarSesion} className={`boton boton-chico ${estilos.botonClaro}`}>
                    Cerrar sesión
                </button>
            </>
        );
    } else if (!cargando) {
        acciones = (
            <>
                <Link href="/login" className={`boton boton-chico ${estilos.botonBorde}`}>
                    Iniciar sesión
                </Link>
                <Link href="/registro" className={`boton boton-chico ${estilos.botonClaro}`}>
                    Crear cuenta
                </Link>
            </>
        );
    }

    return (
        <header className={estilos.encabezado}>
            <Link href="/" className={estilos.logo}>
                DropML
            </Link>

            <nav className={estilos.navegacion}>
                <Link href="/simular">Simular</Link>
                <Link href="/#como-funciona">Cómo funciona</Link>
                {usuario && <Link href="/historial">Historial</Link>}
                <Link href="/ayuda">Ayuda</Link>
            </nav>

            <div className={estilos.acciones}>{acciones}</div>
        </header>
    );
}