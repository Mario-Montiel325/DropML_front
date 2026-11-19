import EncabezadoSeccion from '@/components/EncabezadoSeccion';
import estilos from '@/styles/Landing.module.css';

const PASOS = [
    { titulo: 'Elige tu alcaldía', descripcion: 'Da clic en su pin dentro del mapa de la CDMX.' },
    { titulo: 'Elige tu colonia', descripcion: 'Los datos de tubería, zona, lluvia y población se llenan solos.' },
    { titulo: 'Presiona Simular', descripcion: 'Puedes ajustar cualquier valor antes de calcular.' },
    { titulo: 'Revisa tu riesgo', descripcion: 'Ve el resultado de hoy, a 5 y a 10 años con su gráfica.' },
];

export default function ComoFunciona() {
    return (
        <section id="como-funciona" className={estilos.seccion}>
            <div className={`panel-vidrio ${estilos.panel}`}>
                <EncabezadoSeccion
                    etiqueta="Cómo funciona"
                    titulo="Simula en 4 pasos"
                    descripcion="No necesitas saber de hidráulica: los datos de tu colonia ya vienen cargados y puedes cambiarlos si conoces los de tu calle."
                />
                <ol className={estilos.pasos}>
                    {PASOS.map((paso, i) => (
                        <li key={paso.titulo} className={`tarjeta ${estilos.paso}`}>
                            <span className={estilos.numero}>{i + 1}</span>
                            <h3>{paso.titulo}</h3>
                            <p>{paso.descripcion}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}