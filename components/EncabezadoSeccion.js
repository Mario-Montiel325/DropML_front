import estilos from '@/styles/Landing.module.css';

export default function EncabezadoSeccion({ etiqueta, titulo, descripcion }) {
    return (
        <div className={estilos.encabezadoSeccion}>
            <p className={estilos.etiquetaSuperior}>{etiqueta}</p>
            <h2 className={estilos.tituloSeccion}>{titulo}</h2>
            {descripcion && <p className={estilos.descripcionSeccion}>{descripcion}</p>}
        </div>
    );
}