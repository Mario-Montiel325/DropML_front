import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useSesion } from '@/context/SesionContext';
import estilos from '@/styles/Formulario.module.css';

export default function RutaProtegida({ soloAdmin = false, children }) {
    const router = useRouter();
    const { usuario, cargando, esAdmin } = useSesion();
    const permitido = Boolean(usuario) && (!soloAdmin || esAdmin);

    useEffect(() => {
        if (cargando || permitido) return;
        if (!usuario) router.replace(`/login?volver=${encodeURIComponent(router.asPath)}`);
        else router.replace('/');
    }, [cargando, permitido, usuario, router]);

    if (!permitido) {
        return (
            <section className={estilos.pagina}>
                <p className="texto-suave">Cargando…</p>
            </section>
        );
    }

    return children;
}