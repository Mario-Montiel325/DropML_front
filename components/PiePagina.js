import estilos from '@/styles/Landing.module.css';

export default function PiePagina() {
    return (
        <footer className={estilos.pie}>
            <div className={estilos.pieBloque}>
                <p className={estilos.pieLogo}>DropML</p>
                <p>Equipo DropML · CECyT 9 · Grupo 5IV7</p>
            </div>

            <div className={`${estilos.pieBloque} ${estilos.pieCreditos}`}>
                <p>Datos de referencia: SACMEX e INEGI</p>
                <p>
                    Mapa: Leaflet ·{' '}
                    <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
                        © OpenStreetMap
                    </a>
                </p>
            </div>
        </footer>
    );
}