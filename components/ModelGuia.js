import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { GUIA_DATOS } from '../lib/guiaDatos';
import estilos from '../styles/Resultados.module.css';

// Uso (en CampoDato): <ModalGuia clave="diametroM" abierto={verGuia} onCerrar={() => setVerGuia(false)} />
// Se cierra con la X, con Escape o dando clic fuera de la ventana.
export default function ModalGuia({ clave, abierto, onCerrar }) {
  const refCerrar = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    refCerrar.current?.focus();
    function alPresionar(e) {
      if (e.key === 'Escape') onCerrar();
    }
    document.addEventListener('keydown', alPresionar);
    return () => document.removeEventListener('keydown', alPresionar);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  const dato = GUIA_DATOS[clave];

  return (
    <div className={estilos.fondoModal} onClick={onCerrar}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-guia"
        className={estilos.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={refCerrar} type="button" className={estilos.modalCerrar} onClick={onCerrar} aria-label="Cerrar">
          ×
        </button>

        {dato ? (
          <>
            <h2 id="titulo-guia">
              {dato.nombre}
              {dato.unidad && ` (${dato.unidad})`}
            </h2>
            <dl className={estilos.modalDato}>
              <dt>Qué es</dt>
              <dd>{dato.queEs}</dd>
              <dt>Dónde conseguirlo</dt>
              <dd>{dato.dondeConseguirlo}</dd>
              <dt>Valor de referencia</dt>
              <dd>{dato.referencia}</dd>
            </dl>
          </>
        ) : (
          <>
            <h2 id="titulo-guia">Guía</h2>
            <p>Todavía no hay guía para este dato.</p>
          </>
        )}

        <p className={estilos.ayuda}>
          <Link href="/ayuda#datos">Ver la guía de todos los datos</Link>
        </p>
      </div>
    </div>
  );
}