import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import FormularioDatosColonia from '@/components/FormularioDatosColonia';
import RutaProtegida from '@/components/RutaProtegida';
import { api } from '@/lib/api';
import adminEstilos from '@/styles/Admin.module.css';
import formEstilos from '@/styles/Formulario.module.css';

function ContenidoEditar() {
  const router = useRouter();
  const { id } = router.query;
  const [colonia, setColonia] = useState(null);
  const [catalogos, setCatalogos] = useState({ materiales: [], superficies: [] });
  const [errorCarga, setErrorCarga] = useState('');
  const [erroresServidor, setErroresServidor] = useState({});
  const [mensaje, setMensaje] = useState('');
  const [guardada, setGuardada] = useState(false);
  const [enviando, setEnviando] = useState(false);

  // La colonia y los catálogos de los menús se piden juntos
  useEffect(() => {
    if (!router.isReady) return;
    Promise.all([api(`/api/colonias/${id}`), api('/api/catalogos')])
      .then(([datos, c]) => {
        setColonia(datos);
        setCatalogos({ materiales: c.materiales ?? [], superficies: c.superficies ?? [] });
      })
      .catch((error) => setErrorCarga(error.message));
  }, [router.isReady, id]);

  async function guardar(cuerpo) {
    setMensaje('');
    setGuardada(false);
    setErroresServidor({});
    setEnviando(true);
    try {
      await api(`/api/admin/colonias/${id}`, { metodo: 'PUT', datos: cuerpo });
      setGuardada(true);
    } catch (error) {
      setErroresServidor(error.errores ?? {});
      setMensaje(error.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <Head>
        <title>Editar colonia · DropML</title>
      </Head>
      <section className={adminEstilos.pagina}>
        {errorCarga && (
          <p className="error" role="alert">
            {errorCarga}
          </p>
        )}

        {!colonia && !errorCarga && <p className="texto-suave">Cargando colonia…</p>}

        {colonia && (
          <>
            <h1>Editar {colonia.nombre}</h1>
            <p className="texto-suave">
              {colonia.alcaldia}. Estos datos se cargan en el simulador al elegir la colonia. El nombre y la
              alcaldía no se cambian aquí.
            </p>

            <FormularioDatosColonia
              key={colonia.id}
              inicial={colonia}
              materiales={catalogos.materiales}
              superficies={catalogos.superficies}
              textoBoton="Guardar cambios"
              enviando={enviando}
              erroresServidor={erroresServidor}
              onEnviar={guardar}
              pie={
                <>
                  {guardada && (
                    <p className={formEstilos.aviso} role="status">
                      Los datos de {colonia.nombre} se guardaron.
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
          </>
        )}

        <p>
          <Link href="/admin/colonias">Volver a datos precargados</Link>
        </p>
      </section>
    </>
  );
}

export default function EditarColonia() {
  return (
    <RutaProtegida soloAdmin>
      <ContenidoEditar />
    </RutaProtegida>
  );
}