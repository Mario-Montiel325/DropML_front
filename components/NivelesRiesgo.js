import EncabezadoSeccion from '@/components/EncabezadoSeccion';
import estilos from '@/styles/Landing.module.css';

const NIVELES = [
    {
        nivel: 'Bajo',
        clase: 'riesgo-bajo',
        rango: 'R ≤ 0.70',
        significado: 'El drenaje desaloja con holgura el agua que llega.',
    },
    {
        nivel: 'Moderado',
        clase: 'riesgo-moderado',
        rango: '0.70 < R ≤ 1.00',
        significado: 'El drenaje está cerca de su límite; requiere vigilancia.',
    },
    {
        nivel: 'Alto',
        clase: 'riesgo-alto',
        rango: 'R > 1.00',
        significado: 'El agua que llega supera la capacidad de la tubería; zona de riesgo.',
    },
];

export default function NivelesRiesgo() {
    return (
        <section className={estilos.seccion}>
            <div className={`panel-vidrio ${estilos.panel}`}>
                <EncabezadoSeccion
                    etiqueta="Cómo leer el resultado"
                    titulo="Tres niveles de riesgo"
                    descripcion="R es el agua que llega entre el agua que la tubería puede desalojar."
                />
                <div className={`tarjeta ${estilos.tablaContenedor}`}>
                    <table className={estilos.tablaRiesgo}>
                        <thead>
                            <tr>
                                <th scope="col">Nivel</th>
                                <th scope="col">Relación R</th>
                                <th scope="col">Qué significa</th>
                            </tr>
                        </thead>
                        <tbody>
                            {NIVELES.map((n) => (
                                <tr key={n.nivel}>
                                    <td>
                                        <span className={`etiqueta-riesgo ${n.clase}`}>{n.nivel}</span>
                                    </td>
                                    <td className={estilos.rango}>{n.rango}</td>
                                    <td>{n.significado}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}