import { useEffect, useState } from 'react';
import SeccionTuberia from './SeccionTuberia';
import SeccionZona from './SeccionZona';
import SeccionLluvia from './SeccionLluvia';
import SeccionPoblacion from './SeccionPoblacion';

const VACIO = {
  diametroM: '', materialId: '', pendientePct: '', estadoTuberia: '',
  areaHa: '', superficieId: '',
  periodoRetorno: '', intensidadMmh: '',
  viviendasNuevas: '', densidadHabHa: '',
};

// datosColonia: lo que manda onDatos(datos) del SelectorColonia
// materiales y superficies: listas de GET /api/catalogos
export default function FormularioSimulacion({ datosColonia, materiales = [], superficies = [], onAyuda }) {
  const [valores, setValores] = useState(VACIO);

  // Al elegir una colonia se llenan los campos; el usuario los puede seguir editando
  useEffect(() => {
    if (!datosColonia) return;
    setValores((actual) => {
      const nuevo = { ...actual };
      for (const campo of Object.keys(VACIO)) {
        const dato = datosColonia[campo];
        if (dato !== undefined && dato !== null) nuevo[campo] = String(dato);
      }
      return nuevo;
    });
  }, [datosColonia]);

  function cambiar(nombre, valor) {
    setValores((actual) => ({ ...actual, [nombre]: valor }));
  }

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <SeccionTuberia valores={valores} onCambio={cambiar} materiales={materiales} onAyuda={onAyuda} />
      <SeccionZona valores={valores} onCambio={cambiar} superficies={superficies} onAyuda={onAyuda} />
      <SeccionLluvia valores={valores} onCambio={cambiar} onAyuda={onAyuda} />
      <SeccionPoblacion valores={valores} onCambio={cambiar} onAyuda={onAyuda} />
    </form>
  );
}