import EncabezadoSeccion from '@/components/EncabezadoSeccion';
import estilos from '@/styles/Landing.module.css';

const FACTORES = [
    {
        titulo: 'Tubería',
        datos: 'Diámetro · material · pendiente · estado',
        descripcion: 'Define cuánta agua puede desalojar el drenaje (ecuación de Manning).',
    },
    {
        titulo: 'Zona',
        datos: 'Área · tipo de superficie',
        descripcion: 'Entre más pavimento, menos agua se absorbe y más llega al drenaje.',
    },
    {
        titulo: 'Lluvia',
        datos: 'Periodo de retorno · intensidad',
        descripcion: 'Qué tan fuerte es la lluvia con la que se prueba el drenaje.',
    },
    {
        titulo: 'Población',
        datos: 'Viviendas nuevas · densidad',
        descripcion: 'Proyecta cómo cambia el agua que llega a 5 y 10 años.',
    },
];

export default function Factores() {
    return (
        <section className={estilos.seccion}>
            <div className={`panel-vidrio ${estilos.panel}`}>
                <EncabezadoSeccion
                    etiqueta="Qué toma en cuenta"
                    titulo="Cuatro datos de tu zona"
                    descripcion="Con ellos se compara el agua que llega con la que la tubería puede desalojar."
                />
                <ul className={estilos.factores}>
                    {FACTORES.map((factor) => (
                        <li key={factor.titulo} className={`tarjeta ${estilos.factor}`}>
                            <span className={estilos.acento} aria-hidden="true" />
                            <h3 className={estilos.factorTitulo}>{factor.titulo}</h3>
                            <p className={estilos.factorDatos}>{factor.datos}</p>
                            <p className={estilos.factorDescripcion}>{factor.descripcion}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}