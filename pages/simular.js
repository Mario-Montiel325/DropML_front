import { useCallback, useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import FormularioSimulacion from '../components/FormularioSimulacion';
import SelectorColonia from '../components/SelectorColonia';
import BuscadorCP from '../components/BuscadorCP';
import ModalGuia from '../components/ModalGuia';
import { api } from '../lib/api';
import estilos from '../styles/Simular.module.css';

// Leaflet usa "window", así que el mapa solo se carga en el navegador
const Mapa = dynamic(() => import('../components/Mapa'), {
  ssr: false,
  loading: () => <p className="texto-suave">Cargando mapa…</p>,
});

const PASOS = [
  'Escribe tu código postal o toca tu alcaldía en el mapa',
  'Elige tu colonia',
  'Revisa los datos que se cargan',
  'Presiona Simular',
];

export default function Simular() {
  const [catalogos, setCatalogos] = useState({ materiales: [], superficies: [] });
  const [errorCatalogos, setErrorCatalogos] = useState('');
  const [alcaldiaId, setAlcaldiaId] = useState(null);
  const [coloniaId, setColoniaId] = useState('');
  const [datosColonia, setDatosColonia] = useState(null); // null = ninguna colonia elegida
  const [errorColonia, setErrorColonia] = useState('');
  const ultimaPeticion = useRef(0);

  // Qué guía está abierta (la clave del campo, por ejemplo 'diametroM'), o null si ninguna
  const [guia, setGuia] = useState(null);
  // Función estable para cerrar (el modal la usa dentro de un useEffect)
  const cerrarGuia = useCallback(() => setGuia(null), []);

  // Materiales y superficies para los menús del formulario
  useEffect(() => {
    api('/api/catalogos')
      .then((c) => setCatalogos({ materiales: c.materiales ?? [], superficies: c.superficies ?? [] }))
      .catch(() => setErrorCatalogos('No se pudieron cargar los materiales y superficies. Recarga la página.'));
  }, []);

  // Pide los datos precargados de la colonia. Si eligen otra antes de que llegue la respuesta,
  // la respuesta vieja se ignora (por eso el contador ultimaPeticion).
  async function elegirColonia(id) {
    const peticion = ++ultimaPeticion.current;
    setColoniaId(String(id));
    setDatosColonia(null);
    setErrorColonia('');
    if (!id) return;

    try {
      const datos = await api(`/api/colonias/${id}`);
      if (peticion === ultimaPeticion.current) setDatosColonia({ ...datos, coloniaId: datos.id });
    } catch (error) {
      if (peticion === ultimaPeticion.current) setErrorColonia(error.message);
    }
  }

  // Al cambiar de alcaldía se descarta la colonia anterior
  function elegirAlcaldia(id) {
    setAlcaldiaId(id);
    elegirColonia('');
  }

  // Con el código postal se elige la alcaldía (su pin se pinta) y, si solo hay una colonia, también la colonia
  function usarCodigoPostal(colonias) {
    setAlcaldiaId(colonias[0].alcaldiaId);
    elegirColonia(colonias.length === 1 ? colonias[0].id : '');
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
        </header>

        <div className={`tarjeta ${estilos.bloqueMapa}`}>
          <ol className={estilos.pasos}>
            {PASOS.map((paso, i) => (
              <li key={paso}>
                <span className={estilos.numeroPaso} aria-hidden="true">{i + 1}</span>
                {paso}
              </li>
            ))}
          </ol>
          <div className={estilos.mapa}>
            <Mapa seleccionadaId={alcaldiaId} onSeleccionarAlcaldia={elegirAlcaldia} />
          </div>
          <div className={estilos.selector}>
            <BuscadorCP onEncontrado={usarCodigoPostal} />
            <SelectorColonia alcaldiaId={alcaldiaId} coloniaId={coloniaId} onElegir={elegirColonia} error={errorColonia} />
          </div>
        </div>

        {errorCatalogos && <p className="error">{errorCatalogos}</p>}

        <FormularioSimulacion
          datosColonia={datosColonia}
          ubicacion={ubicacion}
          materiales={catalogos.materiales}
          superficies={catalogos.superficies}
          onAyuda={setGuia}
        />
      </section>

      {/* La guía del campo elegido; se ve encima de todo */}
      <ModalGuia clave={guia} abierto={guia !== null} onCerrar={cerrarGuia} />
    </>
  );
}
