import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons
export const createCustomIcon = (emoji, color = '#ff6b35') => {
    return L.divIcon({
        className: 'custom-marker',
        html: `
      <div style="
        background: ${color};
        width: 40px;
        height: 40px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid rgba(255, 255, 255, 0.3);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
      ">
        <span style="
          transform: rotate(45deg);
          font-size: 20px;
        ">${emoji}</span>
      </div>
    `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40],
    });
};

// Component to auto-fit bounds
function AutoFitBounds({ bounds }) {
    const map = useMap();

    useEffect(() => {
        if (bounds && bounds.length > 0) {
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [bounds, map]);

    return null;
}

export default function Map({
    center = [28.6139, 77.2090], // Default: New Delhi
    zoom = 13,
    markers = [],
    polyline = null,
    height = '400px',
    onMapClick = null,
    autoBounds = false
}) {
    const bounds = autoBounds && markers.length > 0
        ? markers.map(m => m.position)
        : null;

    return (
        <div className="map-container" style={{ height, borderRadius: '12px', overflow: 'hidden' }}>
            <MapContainer
                center={center}
                zoom={zoom}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {markers.map((marker, index) => (
                    <Marker
                        key={index}
                        position={marker.position}
                        icon={marker.icon || createCustomIcon('📍')}
                    >
                        {marker.popup && (
                            <Popup className="custom-popup">
                                <div dangerouslySetInnerHTML={{ __html: marker.popup }} />
                            </Popup>
                        )}
                    </Marker>
                ))}

                {polyline && (
                    <Polyline
                        positions={polyline}
                        color="#ff6b35"
                        weight={4}
                        opacity={0.8}
                        dashArray="10, 10"
                    />
                )}

                {bounds && <AutoFitBounds bounds={bounds} />}
            </MapContainer>
        </div>
    );
}
