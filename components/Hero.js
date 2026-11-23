import Link from 'next/link';
import estilos from '@/styles/Landing.module.css';
const Mapa = dynamic(() => import('@/components/Mapa'), { ssr: false });
const CENTRO_MIGUEL_HIDALGO = [19.4285, -99.2045];
import dynamic from 'next/dynamic';

export default function Hero() {
    return (
        <section className={estilos.hero}>
            <div className={estilos.heroTexto}>
                <p className={estilos.etiquetaSuperior}>Simulador de drenaje · Miguel Hidalgo, CDMX</p>
                <h1 className={estilos.heroTitulo}>¿El drenaje de tu colonia aguanta la lluvia?</h1>
                <p className={estilos.heroSubtitulo}>
                    Simula hoy y a 5 y 10 años si el drenaje de tu colonia puede desalojar el agua de lluvia,
                    tomando en cuenta la tubería, la zona, la lluvia y el crecimiento de la población.
                </p>
                <div className={estilos.heroBotones}>
                    <Link href="/simular" className="boton">
                        Simular ahora
                    </Link>
                    <a href="#como-funciona" className="boton boton-secundario">
                        Cómo funciona
                    </a>
                </div>
                <p className={estilos.heroNota}>Sin crear cuenta · Resultados en menos de 10 segundos</p>
            </div>

            <div className={estilos.vistaPrevia}>
                <div className={estilos.mapaPrevia}>
                    <Mapa centro={CENTRO_MIGUEL_HIDALGO} zoom={13} />
                </div>
                <div className={estilos.resultadoEjemplo}>
                    <div className={estilos.resultadoEncabezado}>
                        <span className="etiqueta-campo">A 10 años · Polanco</span>
                        <span className="etiqueta-riesgo riesgo-alto">Riesgo alto</span>
                    </div>
                    <p className={estilos.resultadoValor}>R = 1.14</p>
                </div>
            </div>
        </section>
    );
}