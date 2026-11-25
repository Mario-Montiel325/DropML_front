import { useEffect, useRef, useState } from 'react';
import { MapContainer, Marker, TileLayer, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { api } from '@/lib/api';

const CENTRO_CDMX = [19.4326, -99.1332];

const OPCIONES_ICONO = {
    iconUrl: '/img/leaflet/marker-icon.png',
    iconRetinaUrl: '/img/leaflet/marker-icon-2x.png',
    shadowUrl: '/img/leaflet/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41],
};

const ICONO = L.icon(OPCIONES_ICONO);
const ICONO_SELECCIONADO = L.icon({ ...OPCIONES_ICONO, className: 'pin-seleccionado' });

// seleccionadaId es opcional: si la página lo manda, ella decide qué pin está elegido
// (por ejemplo, al buscar por código postal). Si no lo manda, el mapa lo controla solo.
export default function Mapa({ centro = CENTRO_CDMX, zoom = 11, seleccionadaId, onSeleccionarAlcaldia }) {
    const mapaRef = useRef(null);
    const [alcaldias, setAlcaldias] = useState([]);
    const [seleccionInterna, setSeleccionInterna] = useState(null);
    const controlado = seleccionadaId !== undefined;
    const elegidaId = controlado ? seleccionadaId : seleccionInterna;

    useEffect(() => {
        api('/api/alcaldias')
            .then(setAlcaldias)
            .catch((error) => console.error(error.message));
    }, []);

    // Cada vez que cambia la alcaldía elegida (por clic o por código postal) el mapa vuela hacia ella
    useEffect(() => {
        const alcaldia = alcaldias.find((a) => a.id === elegidaId);
        if (alcaldia) mapaRef.current?.flyTo([alcaldia.latitud, alcaldia.longitud], 13);
    }, [elegidaId, alcaldias]);

    function seleccionar(alcaldia) {
        if (!controlado) setSeleccionInterna(alcaldia.id);
        onSeleccionarAlcaldia?.(alcaldia.id);
    }

    return (
        <MapContainer
            ref={mapaRef}
            center={centro}
            zoom={zoom}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {alcaldias.map((alcaldia) => (
                <Marker
                    key={alcaldia.id}
                    position={[alcaldia.latitud, alcaldia.longitud]}
                    icon={alcaldia.id === elegidaId ? ICONO_SELECCIONADO : ICONO}
                    eventHandlers={{ click: () => seleccionar(alcaldia) }}
                >
                    <Tooltip>{alcaldia.nombre}</Tooltip>
                </Marker>
            ))}
        </MapContainer>
    );
}