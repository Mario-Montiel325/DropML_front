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

export default function Mapa({ centro = CENTRO_CDMX, zoom = 11, onSeleccionarAlcaldia }) {
    const mapaRef = useRef(null);
    const [alcaldias, setAlcaldias] = useState([]);
    const [seleccionadaId, setSeleccionadaId] = useState(null);

    useEffect(() => {
        api('/api/alcaldias')
            .then(setAlcaldias)
            .catch((error) => console.error(error.message));
    }, []);

    function seleccionar(alcaldia) {
        setSeleccionadaId(alcaldia.id);
        mapaRef.current?.flyTo([alcaldia.latitud, alcaldia.longitud], 13);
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
                    icon={alcaldia.id === seleccionadaId ? ICONO_SELECCIONADO : ICONO}
                    eventHandlers={{ click: () => seleccionar(alcaldia) }}
                >
                    <Tooltip>{alcaldia.nombre}</Tooltip>
                </Marker>
            ))}
        </MapContainer>
    );
}