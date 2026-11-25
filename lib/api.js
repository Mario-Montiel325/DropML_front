import Router from 'next/router';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Nombres con que se guarda la sesión en sessionStorage (los usa también el SesionContext del #9).
export const CLAVE_TOKEN = 'dropml_token';
export const CLAVE_USUARIO = 'dropml_usuario';
export const EVENTO_SESION = 'dropml_sesion';

// Error con el código HTTP y los errores por campo del back, para mostrarlos en el formulario.
export class ErrorApi extends Error {
    constructor(estado, mensaje, errores) {
        super(mensaje);
        this.estado = estado;
        this.errores = errores || {};
    }
}

// En el servidor de Next no existe sessionStorage; solo se lee en el navegador.
function leerToken() {
    if (typeof window === 'undefined') return null;
    return sessionStorage.getItem(CLAVE_TOKEN);
}

export function guardarSesion(token, usuario) {
    sessionStorage.setItem(CLAVE_TOKEN, token);
    sessionStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
    window.dispatchEvent(new Event(EVENTO_SESION));
}

export function borrarSesion() {
    sessionStorage.removeItem(CLAVE_TOKEN);
    sessionStorage.removeItem(CLAVE_USUARIO);
    window.dispatchEvent(new Event(EVENTO_SESION));
}

function cerrarSesion() {
    borrarSesion();
    Router.push('/login');
}

// Uso: await api('/api/auth/login', { metodo: 'POST', datos: { correo, contrasena } })
// sinSesion: true no manda el token (por ejemplo, para simular de muestra sin guardar en el historial).
export async function api(ruta, { metodo = 'GET', datos, sinSesion = false } = {}) {
    const token = sinSesion ? null : leerToken();
    const headers = {};
    if (datos !== undefined) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = `Bearer ${token}`;

    let respuesta;
    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method: metodo,
            headers,
            body: datos !== undefined ? JSON.stringify(datos) : undefined,
        });
    } catch {
        throw new ErrorApi(0, 'No se pudo conectar con el servidor');
    }

    // Si el back no regresa JSON (por ejemplo un 404 de Next), no truena.
    const cuerpo = await respuesta.json().catch(() => ({}));

    // 401 CON token = la sesión venció o la cuenta se desactivó -> se cierra.
    // 401 SIN token = login con contraseña mala -> no se redirige, solo se muestra el error.
    if (respuesta.status === 401 && token) {
        cerrarSesion();
        throw new ErrorApi(401, 'Tu sesión terminó, inicia sesión otra vez');
    }

    if (!respuesta.ok) {
        throw new ErrorApi(respuesta.status, cuerpo.error || 'Error del servidor', cuerpo.errores);
    }

    return cuerpo;
}