import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import CampoFormulario from '@/components/CampoFormulario';
import { useSesion } from '@/context/SesionContext';
import { api } from '@/lib/api';
import { destinoSeguro } from '@/lib/destino';
import { revisarContrasena } from '@/lib/contrasena';
import estilos from '@/styles/Formulario.module.css';

const VACIO = { nombre: '', correo: '', contrasena: '', confirmacion: '' };

function validar(datos) {
    const errores = {};
    if (datos.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre';
    if (!datos.correo.trim()) errores.correo = 'Escribe tu correo';
    const errorContrasena = revisarContrasena(datos.contrasena);
    if (errorContrasena) errores.contrasena = errorContrasena;
    if (datos.confirmacion !== datos.contrasena) errores.confirmacion = 'Las contraseñas no coinciden';
    return errores;
}

export default function Registro() {
    const router = useRouter();
    const volver = destinoSeguro(router.query.volver);
    const { iniciarSesion } = useSesion();
    const [datos, setDatos] = useState(VACIO);
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState('');
    const [enviando, setEnviando] = useState(false);

    function cambiar(evento) {
        const { name, value } = evento.target;
        setDatos({ ...datos, [name]: value });
    }

    async function enviar(evento) {
        evento.preventDefault();
        setMensaje('');

        const nuevos = validar(datos);
        setErrores(nuevos);
        if (Object.keys(nuevos).length > 0) return;

        setEnviando(true);
        try {
            const respuesta = await api('/api/auth/registro', {
                metodo: 'POST',
                datos: { nombre: datos.nombre, correo: datos.correo, contrasena: datos.contrasena },
            });
            iniciarSesion(respuesta);
            router.push(volver || '/simular');
        } catch (error) {
            if (error.estado === 409) {
                setErrores({ correo: error.message });
            } else {
                setErrores(error.errores);
                setMensaje(error.message);
            }
            setEnviando(false);
        }
    }

    return (
        <>
            <Head>
                <title>Crear cuenta · DropML</title>
            </Head>
            <section className={estilos.pagina}>
                <form className={`tarjeta ${estilos.formulario}`} onSubmit={enviar} noValidate>
                    <h1>Crear cuenta</h1>
                    <p className="texto-suave">Guarda tu historial de simulaciones y exporta tus reportes en PDF.</p>

                    {mensaje && (
                        <p className="error" role="alert">
                            {mensaje}
                        </p>
                    )}

                    <CampoFormulario
                        id="nombre"
                        etiqueta="Nombre"
                        autoComplete="name"
                        valor={datos.nombre}
                        error={errores.nombre}
                        onChange={cambiar}
                    />
                    <CampoFormulario
                        id="correo"
                        etiqueta="Correo"
                        tipo="email"
                        autoComplete="email"
                        valor={datos.correo}
                        error={errores.correo}
                        onChange={cambiar}
                    />
                    <CampoFormulario
                        id="contrasena"
                        etiqueta="Contraseña"
                        tipo="password"
                        autoComplete="new-password"
                        valor={datos.contrasena}
                        error={errores.contrasena}
                        onChange={cambiar}
                    />
                    <CampoFormulario
                        id="confirmacion"
                        etiqueta="Confirma tu contraseña"
                        tipo="password"
                        autoComplete="new-password"
                        valor={datos.confirmacion}
                        error={errores.confirmacion}
                        onChange={cambiar}
                    />

                    <button type="submit" className="boton" disabled={enviando}>
                        {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
                    </button>

                    <p className={estilos.pie}>
                        ¿Ya tienes cuenta? <Link href={volver ? `/login?volver=${encodeURIComponent(volver)}` : '/login'}>Inicia sesión</Link>
                    </p>
                </form>
            </section>
        </>
    );
}