import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import FormularioPerfil from '@/components/FormularioPerfil';
import { useSesion } from '@/context/SesionContext';
import { api } from '@/lib/api';
import estilos from '@/styles/Formulario.module.css';

function formatearFecha(iso) {
    return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Perfil() {
    const { usuario, cargando, actualizarUsuario } = useSesion();
    const [perfil, setPerfil] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const [editando, setEditando] = useState(false);
    const [aviso, setAviso] = useState('');

    useEffect(() => {
        if (!usuario) return;
        api('/api/auth/yo')
            .then((respuesta) => setPerfil(respuesta.usuario))
            .catch((error) => setMensaje(error.message));
    }, [usuario]);

    function alGuardar(actualizado) {
        setPerfil(actualizado);
        actualizarUsuario({ nombre: actualizado.nombre, correo: actualizado.correo });
        setEditando(false);
        setAviso('Tus datos se guardaron');
    }

    function empezarEdicion() {
        setAviso('');
        setEditando(true);
    }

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
    } else if (editando) {
        contenido = <FormularioPerfil perfil={perfil} onGuardado={alGuardar} onCancelar={() => setEditando(false)} />;
    } else {
        contenido = (
            <>
                {aviso && (
                    <p className={estilos.aviso} role="status">
                        {aviso}
                    </p>
                )}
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
                <button type="button" className="boton boton-secundario" onClick={empezarEdicion}>
                    Editar datos
                </button>
            </>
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