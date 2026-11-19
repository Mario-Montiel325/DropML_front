import { useEffect, useState } from 'react';
import SeccionTuberia from './SeccionTuberia';
import SeccionZona from './SeccionZona';
import SeccionLluvia from './SeccionLluvia';
import SeccionPoblacion from './SeccionPoblacion';
import { validar } from '../lib/validaciones';

const VACIO = {
  diametroM: '', materialId: '', pendientePct: '', estadoTuberia: '',
  areaHa: '', superficieId: '',
  periodoRetorno: '', intensidadMmh: '',
  viviendasNuevas: '', densidadHabHa: '',
};

export default function FormularioSimulacion({ datosColonia, materiales = [], superficies = [], onAyuda }) {
  const [valores, setValores] = useState(VACIO);
  const [tocados, setTocados] = useState({});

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
    setTocados({});
  }, [datosColonia]);

  // Todos los errores, y solo los de los campos que el usuario ya tocó
  const errores = validar(valores);
  const erroresVisibles = {};
  for (const campo of Object.keys(errores)) {
    if (tocados[campo]) erroresVisibles[campo] = errores[campo];
  }
  const hayErrores = Object.keys(errores).length > 0; // lo usa el botón Simular (commit 9)

  function cambiar(nombre, valor) {
    setValores((actual) => ({ ...actual, [nombre]: valor }));
    setTocados((actual) => ({ ...actual, [nombre]: true }));
  }

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <SeccionTuberia valores={valores} onCambio={cambiar} errores={erroresVisibles} materiales={materiales} onAyuda={onAyuda} />
      <SeccionZona valores={valores} onCambio={cambiar} errores={erroresVisibles} superficies={superficies} onAyuda={onAyuda} />
      <SeccionLluvia valores={valores} onCambio={cambiar} errores={erroresVisibles} onAyuda={onAyuda} />
      <SeccionPoblacion valores={valores} onCambio={cambiar} errores={erroresVisibles} onAyuda={onAyuda} />
    </form>
  );
}