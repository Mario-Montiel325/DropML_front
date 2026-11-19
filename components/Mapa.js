import { MapContainer, TileLayer } from 'react-leaflet';

const CENTRO_CDMX = [19.4326, -99.1332];

export default function Mapa({ centro = CENTRO_CDMX, zoom = 11 }) {
    return (
        <MapContainer center={centro} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
        </MapContainer>
    );
}