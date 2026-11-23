import { useEffect, useState } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import FormularioSimulacion from '../components/FormularioSimulacion';
import SelectorColonia from '../components/SelectorColonia';
import { api } from '../lib/api';
import estilos from '../styles/Simular.module.css';

// Leaflet usa "window", así que el mapa solo se carga en el navegador
const Mapa = dynamic(() => import('../components/Mapa'), {
  ssr: false,
  loading: () => <p className="texto-suave">Cargando mapa…</p>,
});

export default function Simular() {
  const [catalogos, setCatalogos] = useState({ materiales: [], superficies: [] });
  const [errorCatalogos, setErrorCatalogos] = useState('');
  const [alcaldiaId, setAlcaldiaId] = useState(null);
  const [datosColonia, setDatosColonia] = useState(null); // null = ninguna colonia elegida

  // Materiales y superficies para los menús del formulario
  useEffect(() => {
    api('/api/catalogos')
      .then((c) => setCatalogos({ materiales: c.materiales ?? [], superficies: c.superficies ?? [] }))
      .catch(() => setErrorCatalogos('No se pudieron cargar los materiales y superficies. Recarga la página.'));
  }, []);

  // Al cambiar de alcaldía se descarta la colonia anterior
  function elegirAlcaldia(id) {
    setAlcaldiaId(id);
    setDatosColonia(null);
  }

  // Se muestra en la pantalla de resultados
  const ubicacion = datosColonia ? { colonia: datosColonia.nombre, alcaldia: datosColonia.alcaldia } : null;

  return (
    <>
      <Head>
        <title>Simular · DropML</title>
      </Head>

      <section className={estilos.pagina}>
        <header className={estilos.encabezado}>
          <h1>Simula tu drenaje</h1>
          <ol className={estilos.pasos}>
            <li>Elige una alcaldía en el mapa</li>
            <li>Elige tu colonia</li>
            <li>Revisa los datos que se cargan</li>
            <li>Presiona Simular</li>
          </ol>
        </header>

        <div className={`tarjeta ${estilos.bloqueMapa}`}>
          <div className={estilos.mapa}>
            <Mapa onSeleccionarAlcaldia={elegirAlcaldia} />
          </div>
          <div className={estilos.selector}>
            <SelectorColonia alcaldiaId={alcaldiaId} onDatos={setDatosColonia} />
          </div>
        </div>

        {errorCatalogos && <p className="error">{errorCatalogos}</p>}

        <FormularioSimulacion
          datosColonia={datosColonia}
          ubicacion={ubicacion}
          materiales={catalogos.materiales}
          superficies={catalogos.superficies}
        />
      </section>
    </>
  );
}