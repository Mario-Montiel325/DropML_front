import Head from 'next/head';
import Link from 'next/link';
import RutaProtegida from '@/components/RutaProtegida';
import { useSesion } from '@/context/SesionContext';
import estilos from '@/styles/Admin.module.css';

const OPCIONES = [
    {
        href: '/admin/colonias',
        titulo: 'Datos precargados',
        descripcion: 'Consulta y corrige los datos de tubería, zona, lluvia y población de cada colonia.',
    },
    {
        href: '/admin/nueva-alcaldia',
        titulo: 'Nueva alcaldía',
        descripcion: 'Da de alta una alcaldía con su ubicación para que aparezca en el mapa.',
    },
    {
        href: '/admin/nueva-colonia',
        titulo: 'Nueva colonia',
        descripcion: 'Agrega una colonia a una alcaldía con todos sus datos precargados.',
    },
    {
        href: '/admin/usuarios',
        titulo: 'Cuentas',
        descripcion: 'Revisa las cuentas registradas y activa o desactiva usuarios.',
    },
];

function ContenidoAdmin() {
    const { usuario } = useSesion();

    return (
        <>
            <Head>
                <title>Panel de administración · DropML</title>
            </Head>
            <section className={estilos.pagina}>
                <h1>Panel de administración</h1>
                <p className="texto-suave">Hola, {usuario.nombre}. Desde aquí mantienes los datos del simulador.</p>

                <ul className={estilos.opciones}>
                    {OPCIONES.map((opcion) => (
                        <li key={opcion.href}>
                            <Link href={opcion.href} className={`tarjeta ${estilos.opcion}`}>
                                <h2 className={estilos.opcionTitulo}>{opcion.titulo}</h2>
                                <p className="texto-suave">{opcion.descripcion}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
}

export default function Admin() {
    return (
        <RutaProtegida soloAdmin>
            <ContenidoAdmin />
        </RutaProtegida>
    );
}