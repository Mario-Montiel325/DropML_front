import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useSesion } from '@/context/SesionContext';
import { api } from '@/lib/api';
import estilos from '@/styles/Formulario.module.css';

function formatearFecha(iso) {
    return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Perfil() {
    const { usuario, cargando } = useSesion();
    const [perfil, setPerfil] = useState(null);
    const [mensaje, setMensaje] = useState('');

    useEffect(() => {
        if (!usuario) return;
        api('/api/auth/yo')
            .then((respuesta) => setPerfil(respuesta.usuario))
            .catch((error) => setMensaje(error.message));
    }, [usuario]);

    let contenido;
    if (cargando) {
        contenido = <p className="texto-suave">Cargando…</p>;
    } else if (!usuario) {
        contenido = (
            <p>
                Inicia sesión para ver tu perfil. <Link href="/login?volver=/perfil">Iniciar sesión</Link>
            </p>
        );
    } else if (mensaje) {
        contenido = (
            <p className="error" role="alert">
                {mensaje}
            </p>
        );
    } else if (!perfil) {
        contenido = <p className="texto-suave">Cargando tu perfil…</p>;
    } else {
        contenido = (
            <dl className={estilos.datos}>
                <div>
                    <dt className="etiqueta-campo">Nombre</dt>
                    <dd>{perfil.nombre}</dd>
                </div>
                <div>
                    <dt className="etiqueta-campo">Correo</dt>
                    <dd>{perfil.correo}</dd>
                </div>
                <div>
                    <dt className="etiqueta-campo">Miembro desde</dt>
                    <dd>{formatearFecha(perfil.creado_en)}</dd>
                </div>
            </dl>
        );
    }

    return (
        <>
            <Head>
                <title>Mi perfil · DropML</title>
            </Head>
            <section className={estilos.pagina}>
                <div className={`tarjeta ${estilos.formulario}`}>
                    <h1>Mi perfil</h1>
                    {contenido}
                </div>
            </section>
        </>
    );
}