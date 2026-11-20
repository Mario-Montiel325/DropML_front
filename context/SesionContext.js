import { createContext, useContext, useMemo, useSyncExternalStore } from 'react';
import Router from 'next/router';
import { CLAVE_TOKEN, CLAVE_USUARIO, EVENTO_SESION, borrarSesion, guardarSesion } from '@/lib/api';

const SesionContext = createContext(null);

function suscribirse(avisar) {
    window.addEventListener(EVENTO_SESION, avisar);
    return () => window.removeEventListener(EVENTO_SESION, avisar);
}

function leerSesion() {
    if (!sessionStorage.getItem(CLAVE_TOKEN)) return null;
    return sessionStorage.getItem(CLAVE_USUARIO);
}

function leerEnServidor() {
    return undefined;
}

export function SesionProvider({ children }) {
    const guardado = useSyncExternalStore(suscribirse, leerSesion, leerEnServidor);

    const usuario = useMemo(() => {
        if (!guardado) return null;
        try {
            return JSON.parse(guardado);
        } catch {
            return null;
        }
    }, [guardado]);

    function iniciarSesion({ token, usuario }) {
        guardarSesion(token, usuario);
    }

    function actualizarUsuario(cambios) {
        guardarSesion(sessionStorage.getItem(CLAVE_TOKEN), { ...usuario, ...cambios });
    }

    function cerrarSesion() {
        borrarSesion();
        Router.push('/');
    }

    const valor = {
        usuario,
        cargando: guardado === undefined,
        esAdmin: usuario?.rol === 'admin',
        iniciarSesion,
        actualizarUsuario,
        cerrarSesion,
    };

    return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

export function useSesion() {
    return useContext(SesionContext);
}