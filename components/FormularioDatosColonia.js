import { useState } from 'react';
import SeccionTuberia from './SeccionTuberia';
import SeccionZona from './SeccionZona';
import SeccionLluvia from './SeccionLluvia';
import SeccionPoblacion from './SeccionPoblacion';
import { validarDatos } from '../lib/validaciones';
import estilos from '../styles/AdminFormulario.module.css';

// Los 10 datos precargados de una colonia (los mismos nombres que usa el back)
const CAMPOS = [
  'diametroM', 'materialId', 'pendientePct', 'estadoTuberia',
  'areaHa', 'superficieId',
  'periodoRetorno', 'intensidadMmh',
  'viviendasNuevas', 'densidadHabHa',
];

function construirValores(inicial) {
  const valores = {};
  for (const campo of CAMPOS) {
    const dato = inicial?.[campo];
    valores[campo] = dato === undefined || dato === null ? '' : String(dato);
  }
  return valores;
}

// inicial: datos de la colonia (vacío para un alta). Se lee solo al montar el componente,
//          por eso la página lo monta hasta tener los datos (o cambia su "key" para limpiarlo).
// encabezado y pie: contenido extra arriba del formulario y encima del botón.
// validarExtra: función de la página que revisa sus propios campos y regresa true/false.
// onEnviar(cuerpo): recibe los 10 datos listos para mandar al back.
export default function FormularioDatosColonia({
  inicial,
  materiales = [],
  superficies = [],
  textoBoton,
  enviando = false,
  erroresServidor = {},
  encabezado = null,
  pie = null,
  validarExtra,
  onEnviar,
}) {
  const [valores, setValores] = useState(() => construirValores(inicial));
  const [tocados, setTocados] = useState({});

  // Todos los errores, y solo los de los campos que ya se tocaron
  const errores = validarDatos(valores);
  const visibles = {};
  for (const campo of Object.keys(errores)) {
    if (tocados[campo]) visibles[campo] = errores[campo];
  }

  function cambiar(nombre, valor) {
    setValores((actual) => ({ ...actual, [nombre]: valor }));
    setTocados((actual) => ({ ...actual, [nombre]: true }));
  }

  function enviar(evento) {
    evento.preventDefault();

    const extraBien = validarExtra ? validarExtra() : true;

    // Al intentar guardar se muestran todos los errores
    const todos = {};
    for (const campo of CAMPOS) todos[campo] = true;
    setTocados(todos);

    if (!extraBien || Object.keys(errores).length > 0) return;

    // Los números se mandan como número; el estado, como texto
    const cuerpo = {};
    for (const campo of CAMPOS) {
      cuerpo[campo] = campo === 'estadoTuberia' ? valores[campo] : Number(valores[campo]);
    }
    onEnviar(cuerpo);
  }

  const mostrados = { ...visibles, ...erroresServidor };

  return (
    <form className={estilos.formulario} onSubmit={enviar} noValidate>
      {encabezado}

      <SeccionTuberia valores={valores} onCambio={cambiar} errores={mostrados} materiales={materiales} />
      <SeccionZona valores={valores} onCambio={cambiar} errores={mostrados} superficies={superficies} />
      <SeccionLluvia valores={valores} onCambio={cambiar} errores={mostrados} />
      <SeccionPoblacion valores={valores} onCambio={cambiar} errores={mostrados} />

      {pie}

      <button type="submit" className="boton" disabled={enviando}>
        {enviando ? 'Guardando…' : textoBoton}
      </button>
    </form>
  );
}