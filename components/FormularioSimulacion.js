import { useEffect, useState } from 'react';
import SeccionTuberia from './SeccionTuberia';
import SeccionZona from './SeccionZona';
import SeccionLluvia from './SeccionLluvia';
import SeccionPoblacion from './SeccionPoblacion';
import { validar } from '../lib/validaciones';
import { useRouter } from 'next/router';
import { guardarResultado } from '../lib/resultadoStorage';
import { api } from '../lib/api';

  const router = useRouter();

const VACIO = {
  diametroM: '', materialId: '', pendientePct: '', estadoTuberia: '',
  areaHa: '', superficieId: '',
  periodoRetorno: '', intensidadMmh: '',
  viviendasNuevas: '', densidadHabHa: '',
};

export default function FormularioSimulacion({ datosColonia, materiales = [], superficies = [], onAyuda }) {
  const [valores, setValores] = useState(VACIO);
  const [tocados, setTocados] = useState({});
    const [calculando, setCalculando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState('');

    async function simular() {
    if (hayErrores || calculando) return;
    setCalculando(true);
    setErrorGeneral('');
    try {
      // Los campos numéricos se mandan como número; el estado como texto
      const cuerpo = {};
      for (const [campo, valor] of Object.entries(valores)) {
        cuerpo[campo] = campo === 'estadoTuberia' ? valor : Number(valor);
      }

      // api() manda el token si hay sesión (si no, va como invitado)
      const respuesta = await api('/api/simulaciones', { method: 'POST', body: cuerpo });
      const datos = respuesta.datos ?? respuesta; // según cómo responda ok() del back

            guardarResultado(datos, cuerpo);
      router.push('/resultados'); // en el commit 10 se guarda y se navega
    } catch (e) {
      setErrorGeneral('No se pudo calcular. Revisa tus datos e intenta de nuevo.');
    } finally {
      setCalculando(false);
    }
  }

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
    <button type="button" className="btn-simular" onClick={simular} disabled={hayErrores || calculando}>
    {calculando ? 'Calculando…' : 'Simular'}
          </button>
      {errorGeneral && <p className="error">{errorGeneral}</p>}
    </form>
  );
}