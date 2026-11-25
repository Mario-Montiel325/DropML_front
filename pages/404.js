import Link from 'next/link';
import estilos from '../styles/Resultados.module.css';

export default function NoEncontrada() {
  return (
    <div className={estilos.pagina}>
      <div className={estilos.bloque} style={{ textAlign: 'center' }}>
        <h1>Esta página no existe</h1>
        <p className={estilos.ayuda}>Revisa la dirección o regresa al simulador.</p>
        <Link href="/simular" className={estilos.boton}>Ir al simulador</Link>
      </div>
    </div>
  );
}