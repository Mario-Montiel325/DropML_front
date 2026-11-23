import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import CampoFormulario from '@/components/CampoFormulario';
import { useSesion } from '@/context/SesionContext';
import { api } from '@/lib/api';
import estilos from '@/styles/Formulario.module.css';

function destinoSeguro(volver) {
    if (typeof volver !== 'string') return null;
    if (!volver.startsWith('/') || volver.startsWith('//')) return null;
    return volver;
}

export default function Login() {
    const router = useRouter();
    const { iniciarSesion } = useSesion();
    const [datos, setDatos] = useState({ correo: '', contrasena: '' });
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

        const nuevos = {};
        if (!datos.correo.trim()) nuevos.correo = 'Escribe tu correo';
        if (!datos.contrasena) nuevos.contrasena = 'Escribe tu contraseña';
        setErrores(nuevos);
        if (Object.keys(nuevos).length > 0) return;

        setEnviando(true);
        try {
            const respuesta = await api('/api/auth/login', { metodo: 'POST', datos });
            iniciarSesion(respuesta);

            if (respuesta.usuario.rol === 'admin') router.push('/admin');
            else router.push(destinoSeguro(router.query.volver) || '/simular');
        } catch (error) {
            setMensaje(error.message);
            setEnviando(false);
        }
    }

    return (
        <>
            <Head>
                <title>Iniciar sesión · DropML</title>
            </Head>
            <section className={estilos.pagina}>
                <form className={`tarjeta ${estilos.formulario}`} onSubmit={enviar} noValidate>
                    <h1>Iniciar sesión</h1>
                    <p className="texto-suave">Entra para ver tu historial y exportar tus reportes.</p>

                    {mensaje && (
                        <p className="error" role="alert">
                            {mensaje}
                        </p>
                    )}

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
                        autoComplete="current-password"
                        valor={datos.contrasena}
                        error={errores.contrasena}
                        onChange={cambiar}
                    />

                    <button type="submit" className="boton" disabled={enviando}>
                        {enviando ? 'Entrando…' : 'Iniciar sesión'}
                    </button>

                    <p className={estilos.pie}>
                        ¿No tienes cuenta? <Link href="/registro">Crea una</Link>
                    </p>
                </form>
            </section>
        </>
    );
}