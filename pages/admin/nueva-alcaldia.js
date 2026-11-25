import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import CampoFormulario from '@/components/CampoFormulario';
import RutaProtegida from '@/components/RutaProtegida';
import { api } from '@/lib/api';
import estilos from '@/styles/Formulario.module.css';

// Mismas reglas que el back (pages/api/admin/alcaldias/index.js)
const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ.]+( [A-Za-zÁÉÍÓÚÜÑáéíóúüñ.]+)*$/;
const VACIO = { nombre: '', latitud: '', longitud: '' };

function limpiarNombre(texto) {
  return texto.trim().replace(/\s+/g, ' ');
}

// Regresa { campo: 'mensaje' }; si no hay errores, regresa {}
function validar(datos) {
  const errores = {};

  const nombre = limpiarNombre(datos.nombre);
  if (nombre.length < 2 || nombre.length > 60 || !REGEX_NOMBRE.test(nombre)) {
    errores.nombre = 'El nombre debe tener de 2 a 60 letras';
  }

  const latitud = Number(datos.latitud);
  if (datos.latitud.trim() === '' || !Number.isFinite(latitud) || latitud < 19.04 || latitud > 19.6) {
    errores.latitud = 'La latitud debe estar entre 19.04 y 19.60 (CDMX)';
  }

  const longitud = Number(datos.longitud);
  if (datos.longitud.trim() === '' || !Number.isFinite(longitud) || longitud < -99.37 || longitud > -98.94) {
    errores.longitud = 'La longitud debe estar entre -99.37 y -98.94 (CDMX)';
  }

  return errores;
}

function ContenidoNuevaAlcaldia() {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState('');
  const [creada, setCreada] = useState('');
  const [enviando, setEnviando] = useState(false);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setMensaje('');
    setCreada('');

    const nuevos = validar(datos);
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return;

    setEnviando(true);
    try {
      // Latitud y longitud se mandan como número, no como texto
      const respuesta = await api('/api/admin/alcaldias', {
        metodo: 'POST',
        datos: {
          nombre: limpiarNombre(datos.nombre),
          latitud: Number(datos.latitud),
          longitud: Number(datos.longitud),
        },
      });
      setCreada(respuesta.alcaldia.nombre);
      setDatos(VACIO);
    } catch (error) {
      setErrores(error.errores ?? {});
      setMensaje(error.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <Head>
        <title>Nueva alcaldía · DropML</title>
      </Head>
      <section className={estilos.pagina}>
        <form className={`tarjeta ${estilos.formulario}`} onSubmit={enviar} noValidate>
          <h1>Nueva alcaldía</h1>
          <p className="texto-suave">
            Escribe su nombre y las coordenadas del pin. Aparecerá en el mapa del simulador.
          </p>

          {creada && (
            <p className={estilos.aviso} role="status">
              Se creó la alcaldía {creada}. Ya aparece en el mapa.
            </p>
          )}
          {mensaje && (
            <p className="error" role="alert">
              {mensaje}
            </p>
          )}

          <CampoFormulario id="nombre" etiqueta="Nombre" valor={datos.nombre} error={errores.nombre} onChange={cambiar} />
          <CampoFormulario id="latitud" etiqueta="Latitud" valor={datos.latitud} error={errores.latitud} onChange={cambiar} />
          <CampoFormulario id="longitud" etiqueta="Longitud" valor={datos.longitud} error={errores.longitud} onChange={cambiar} />

          <button type="submit" className="boton" disabled={enviando}>
            {enviando ? 'Guardando…' : 'Crear alcaldía'}
          </button>

          <p className={estilos.pie}>
            <Link href="/admin">Volver al panel</Link>
          </p>
        </form>
      </section>
    </>
  );
}

export default function NuevaAlcaldia() {
  return (
    <RutaProtegida soloAdmin>
      <ContenidoNuevaAlcaldia />
    </RutaProtegida>
  );
}