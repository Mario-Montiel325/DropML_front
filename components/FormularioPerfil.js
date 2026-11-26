import { useState } from 'react';
import CampoFormulario from '@/components/CampoFormulario';
import { api } from '@/lib/api';
import { revisarContrasena } from '@/lib/contrasena';
import estilos from '@/styles/Formulario.module.css';

function validar(datos) {
    const errores = {};
    if (datos.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre';
    if (!datos.correo.trim()) errores.correo = 'Escribe tu correo';
    if (datos.contrasena) {
        const errorContrasena = revisarContrasena(datos.contrasena);
        if (errorContrasena) errores.contrasena = errorContrasena;
    }
    if (datos.contrasena !== datos.confirmacion) errores.confirmacion = 'Las contraseñas no coinciden';
    return errores;
}

export default function FormularioPerfil({ perfil, onGuardado, onCancelar }) {
    const [datos, setDatos] = useState({
        nombre: perfil.nombre,
        correo: perfil.correo,
        contrasena: '',
        confirmacion: '',
    });
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState('');
    const [guardando, setGuardando] = useState(false);

    function cambiar(evento) {
        const { name, value } = evento.target;
        setDatos({ ...datos, [name]: value });
    }

    async function guardar(evento) {
        evento.preventDefault();
        setMensaje('');

        const nuevos = validar(datos);
        setErrores(nuevos);
        if (Object.keys(nuevos).length > 0) return;

        const cambios = { nombre: datos.nombre, correo: datos.correo };
        if (datos.contrasena) cambios.contrasena = datos.contrasena;

        setGuardando(true);
        try {
            const respuesta = await api('/api/usuarios/perfil', { metodo: 'PUT', datos: cambios });
            onGuardado(respuesta.usuario);
        } catch (error) {
            if (error.estado === 409) {
                setErrores({ correo: error.message });
            } else {
                setErrores(error.errores);
                setMensaje(error.message);
            }
            setGuardando(false);
        }
    }

    return (
        <form className={estilos.formulario} onSubmit={guardar} noValidate>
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
                etiqueta="Contraseña nueva (opcional)"
                tipo="password"
                autoComplete="new-password"
                valor={datos.contrasena}
                error={errores.contrasena}
                onChange={cambiar}
            />
            <CampoFormulario
                id="confirmacion"
                etiqueta="Confirma la contraseña nueva"
                tipo="password"
                autoComplete="new-password"
                valor={datos.confirmacion}
                error={errores.confirmacion}
                onChange={cambiar}
            />

            <div className={estilos.botones}>
                <button type="button" className="boton boton-secundario" onClick={onCancelar} disabled={guardando}>
                    Cancelar
                </button>
                <button type="submit" className="boton" disabled={guardando}>
                    {guardando ? 'Guardando…' : 'Guardar'}
                </button>
            </div>
        </form>
    );
}