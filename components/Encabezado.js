import Link from 'next/link';
import estilos from '@/styles/Landing.module.css';

export default function Encabezado() {
    return (
        <header className={estilos.encabezado}>
            <Link href="/" className={estilos.logo}>
                DropML
            </Link>

            <nav className={estilos.navegacion}>
                <a href="#como-funciona">Cómo funciona</a>
                <Link href="/ayuda">Ayuda</Link>
            </nav>

            <div className={estilos.acciones}>
                <Link href="/login" className={`boton boton-chico ${estilos.botonBorde}`}>
                    Iniciar sesión
                </Link>
                <Link href="/registro" className={`boton boton-chico ${estilos.botonClaro}`}>
                    Crear cuenta
                </Link>
            </div>
        </header>
    );
}