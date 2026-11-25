import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import CampoDato from '@/components/CampoDato';
import CampoFormulario from '@/components/CampoFormulario';
import FormularioDatosColonia from '@/components/FormularioDatosColonia';
import RutaProtegida from '@/components/RutaProtegida';
import { api } from '@/lib/api';
import adminEstilos from '@/styles/Admin.module.css';
import formEstilos from '@/styles/Formulario.module.css';

// Mismas reglas que el back (pages/api/admin/colonias/index.js)
const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ.]+( [A-Za-zÁÉÍÓÚÜÑáéíóúüñ.]+)*$/;

function limpiarNombre(texto) {
  return texto.trim().replace(/\s+/g, ' ');
}

function ContenidoNuevaColonia() {
  const [alcaldias, setAlcaldias] = useState([]);
  const [catalogos, setCatalogos] = useState({ materiales: [], superficies: [] });
  const [errorCarga, setErrorCarga] = useState('');
  const [nombre, setNombre] = useState('');
  const [alcaldiaId, setAlcaldiaId] = useState('');
  const [erroresExtra, setErroresExtra] = useState({});
  const [erroresServidor, setErroresServidor] = useState({});
  const [mensaje, setMensaje] = useState('');
  const [creada, setCreada] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [version, setVersion] = useState(0); // al cambiar, el formulario de datos se limpia

  useEffect(() => {
    Promise.all([api('/api/alcaldias'), api('/api/catalogos')])
      .then(([lista, c]) => {
        setAlcaldias(lista);
        setCatalogos({ materiales: c.materiales ?? [], superficies: c.superficies ?? [] });
      })
      .catch((error) => setErrorCarga(error.message));
  }, []);

  // Revisa el nombre y la alcaldía; el formulario de datos revisa los otros 10 campos
  function validarExtra() {
    const nuevos = {};
    const limpio = limpiarNombre(nombre);
    if (limpio.length < 2 || limpio.length > 100 || !REGEX_NOMBRE.test(limpio)) {
      nuevos.nombre = 'El nombre debe tener de 2 a 100 letras';
    }
    if (!alcaldiaId) nuevos.alcaldiaId = 'Selecciona la alcaldía';
    setErroresExtra(nuevos);
    return Object.keys(nuevos).length === 0;
  }

  async function crear(cuerpo) {
    setMensaje('');
    setCreada('');
    setErroresServidor({});
    setEnviando(true);
    try {
      const respuesta = await api('/api/admin/colonias', {
        metodo: 'POST',
        datos: { nombre: limpiarNombre(nombre), alcaldiaId: Number(alcaldiaId), ...cuerpo },
      });
      setCreada(respuesta.colonia.nombre);
      setNombre('');
      setVersion((v) => v + 1); // limpia los 10 datos; la alcaldía se queda elegida
    } catch (error) {
      const del = error.errores ?? {};
      setErroresServidor(del);
      setErroresExtra({ nombre: del.nombre, alcaldiaId: del.alcaldiaId });
      setMensaje(error.message);
    } finally {
      setEnviando(false);
    }
  }

  const opcionesAlcaldia = alcaldias.map((a) => ({ valor: a.id, texto: a.nombre }));

  return (
    <>
      <Head>
        <title>Nueva colonia · DropML</title>
      </Head>
      <section className={adminEstilos.pagina}>
        <h1>Nueva colonia</h1>
        <p className="texto-suave">
          Agrega una colonia a una alcaldía con sus datos precargados. Aparecerá al elegir esa alcaldía en el simulador.
        </p>

        {errorCarga && (
          <p className="error" role="alert">
            {errorCarga}
          </p>
        )}

        <FormularioDatosColonia
          key={version}
          materiales={catalogos.materiales}
          superficies={catalogos.superficies}
          textoBoton="Crear colonia"
          enviando={enviando}
          erroresServidor={erroresServidor}
          validarExtra={validarExtra}
          onEnviar={crear}
          encabezado={
            <fieldset className="seccion">
              <legend>Colonia</legend>
              <CampoFormulario
                id="nombre"
                etiqueta="Nombre"
                valor={nombre}
                error={erroresExtra.nombre}
                onChange={(evento) => setNombre(evento.target.value)}
              />
              <CampoDato
                etiqueta="Alcaldía"
                nombre="alcaldiaId"
                opciones={opcionesAlcaldia}
                valor={alcaldiaId}
                onCambio={(_, valor) => setAlcaldiaId(valor)}
                error={erroresExtra.alcaldiaId}
              />
            </fieldset>
          }
          pie={
            <>
              {creada && (
                <p className={formEstilos.aviso} role="status">
                  Se creó la colonia {creada}. Ya aparece en el simulador.
                </p>
              )}
              {mensaje && (
                <p className="error" role="alert">
                  {mensaje}
                </p>
              )}
            </>
          }
        />

        <p>
          <Link href="/admin">Volver al panel</Link>
        </p>
      </section>
    </>
  );
}

export default function NuevaColonia() {
  return (
    <RutaProtegida soloAdmin>
      <ContenidoNuevaColonia />
    </RutaProtegida>
  );
}