import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import SeccionTuberia from './SeccionTuberia';
import SeccionZona from './SeccionZona';
import SeccionLluvia from './SeccionLluvia';
import SeccionPoblacion from './SeccionPoblacion';
import { validar } from '../lib/validaciones';
import { api } from '../lib/api';
import { guardarResultado } from '../lib/resultadoActual';

const VACIO = {
  coloniaId: '',
  diametroM: '', materialId: '', pendientePct: '', estadoTuberia: '',
  areaHa: '', superficieId: '',
  periodoRetorno: '', intensidadMmh: '',
  viviendasNuevas: '', densidadHabHa: '',
};

// datosColonia: lo que manda onDatos(datos) del SelectorColonia de Mario
// ubicacion: { colonia, alcaldia } para mostrarla en resultados (la manda la página)
// materiales y superficies: listas de GET /api/catalogos
// onAyuda(nombre): se llama al dar clic en el "?" de un campo (la página abre la guía)
export default function FormularioSimulacion({ datosColonia, ubicacion, materiales = [], superficies = [], onAyuda }) {
  const router = useRouter();
  const [valores, setValores] = useState(VACIO);
  const [tocados, setTocados] = useState({});
  const [calculando, setCalculando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState('');

  // Al elegir una colonia se llenan los campos; el usuario los puede seguir editando
  useEffect(() => {
    if (!datosColonia) { setValores(VACIO); setTocados({}); return; }
    setValores((actual) => {
      const nuevo = { ...actual };
      for (const campo of Object.keys(VACIO)) {
        const dato = datosColonia[campo];
        if (dato !== undefined && dato !== null) nuevo[campo] = String(dato);
      }
      // El id de la colonia puede venir como coloniaId o como id
      const idColonia = datosColonia.coloniaId ?? datosColonia.id;
      if (idColonia !== undefined && idColonia !== null) nuevo.coloniaId = String(idColonia);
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
  const hayErrores = Object.keys(errores).length > 0;

  function cambiar(nombre, valor) {
    setValores((actual) => ({ ...actual, [nombre]: valor }));
    setTocados((actual) => ({ ...actual, [nombre]: true }));
  }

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

      // api() manda el token si hay sesión; sin sesión va como invitado
      const respuesta = await api('/api/simulaciones', { metodo: 'POST', datos: cuerpo });

      // Lo que lee pages/resultados.js: resultados, detalle, datos y ubicacion
      guardarResultado({ ...respuesta, datos: cuerpo, ubicacion });
      router.push('/resultados');
    } catch (e) {
      setErrorGeneral(e.message || 'No se pudo calcular. Intenta de nuevo.');
    } finally {
      setCalculando(false);
    }
  }

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      {errores.coloniaId && <p className="texto-suave">Elige una colonia en el mapa para cargar sus datos.</p>}

      <SeccionTuberia valores={valores} onCambio={cambiar} errores={erroresVisibles} materiales={materiales} onAyuda={onAyuda} />
      <SeccionZona valores={valores} onCambio={cambiar} errores={erroresVisibles} superficies={superficies} onAyuda={onAyuda} />
      <SeccionLluvia valores={valores} onCambio={cambiar} errores={erroresVisibles} onAyuda={onAyuda} />
      <SeccionPoblacion valores={valores} onCambio={cambiar} errores={erroresVisibles} onAyuda={onAyuda} />

      <button type="button" className="boton" onClick={simular} disabled={hayErrores || calculando}>
        {calculando ? 'Calculando…' : 'Simular'}
      </button>
      {errorGeneral && <p className="error">{errorGeneral}</p>}
    </form>
  );
}