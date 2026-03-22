'use client';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet icon not showing correctly in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function InteractiveMap() {
  const position: [number, number] = [-6.200000, 106.816666]; // Default to Jakarta
  
  return (
    <MapContainer center={position} zoom={14} scrollWheelZoom={false} className="w-full h-full z-0 relative">
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {/* 3km Radius Geofencing boundary */}
      <Circle center={position} pathOptions={{ fillColor: '#d97706', color: '#d97706', fillOpacity: 0.1 }} radius={3000} />

      <Marker position={position}>
        <Popup>
          <div className="text-center">
            <strong>Your Location</strong><br />
            <span className="text-xs text-stone-500">Scanning 3km radius</span>
          </div>
        </Popup>
      </Marker>

      {/* Mock Nearby Task Pin */}
      <Marker position={[-6.205, 106.82]}>
        <Popup>
          <strong>Beli Kopi & Fotocopy</strong><br />Rp 25.000
        </Popup>
      </Marker>
    </MapContainer>
  );
}
