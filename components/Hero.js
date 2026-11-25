import { useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import estilos from '@/styles/Landing.module.css';
import { infoRiesgo } from '@/lib/formato';
import { coloniaConMasRiesgo } from '@/lib/riesgoAlcaldia';

const Mapa = dynamic(() => import('@/components/Mapa'), { ssr: false });
const CENTRO_MIGUEL_HIDALGO = [19.4285, -99.2045];

function TarjetaRiesgo({ resumen }) {
    if (resumen.estado === 'listo') {
        const info = infoRiesgo(resumen.riesgo);
        return (
            <>
                <div className={estilos.resultadoEncabezado}>
                    <span className="etiqueta-campo">A 10 años · {resumen.colonia}</span>
                    <span className={`etiqueta-riesgo riesgo-${resumen.riesgo}`}>Riesgo {info.texto.toLowerCase()}</span>
                </div>
                <p className={estilos.resultadoValor}>R = {Number(resumen.R).toFixed(2)}</p>
                <p className={estilos.resultadoAyuda}>
                    La colonia con más riesgo de {resumen.alcaldia} ({resumen.revisadas} revisadas)
                </p>
            </>
        );
    }

    let texto = 'Da clic en un pin del mapa para ver el riesgo real de esa alcaldía.';
    if (resumen.estado === 'cargando') texto = 'Calculando el riesgo de sus colonias…';
    if (resumen.estado === 'vacio') texto = 'Esta alcaldía todavía no tiene colonias.';
    if (resumen.estado === 'error') texto = 'No se pudo calcular. Intenta de nuevo en unos segundos.';

    return (
        <>
            <span className="etiqueta-campo">Riesgo a 10 años</span>
            <p className={resumen.estado === 'error' ? 'error' : estilos.resultadoAyuda}>{texto}</p>
        </>
    );
}

export default function Hero() {
    const [resumen, setResumen] = useState({ estado: 'inicio' });
    const ultimaPeticion = useRef(0);

    // Si dan clic a otro pin antes de que termine el cálculo, el resultado viejo se ignora
    async function verAlcaldia(alcaldiaId) {
        const peticion = ++ultimaPeticion.current;
        setResumen({ estado: 'cargando' });
        try {
            const resultado = await coloniaConMasRiesgo(alcaldiaId);
            if (peticion !== ultimaPeticion.current) return;
            setResumen(resultado ? { estado: 'listo', ...resultado } : { estado: 'vacio' });
        } catch {
            if (peticion === ultimaPeticion.current) setResumen({ estado: 'error' });
        }
    }

    return (
        <section className={estilos.hero}>
            <div className={estilos.heroTexto}>
                <p className={estilos.etiquetaSuperior}>Simulador de drenaje · CDMX</p>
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
                    <Mapa centro={CENTRO_MIGUEL_HIDALGO} zoom={13} onSeleccionarAlcaldia={verAlcaldia} />
                </div>
                <div className={estilos.resultadoEjemplo} aria-live="polite">
                    <TarjetaRiesgo resumen={resumen} />
                </div>
            </div>
        </section>
    );
}
