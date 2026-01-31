"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { School } from "@/lib/mock-schools";

// Fix default marker in Next.js
const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapBounds({ school }: { school: School }) {
  const map = useMap();
  const points: [number, number][] = [
    [school.lat, school.lng],
    ...school.pickupPoints.map((p) => [p.lat, p.lng] as [number, number]),
    ...school.dropoffPoints.map((p) => [p.lat, p.lng] as [number, number]),
  ];
  const bounds = L.latLngBounds(points as L.LatLngExpression[]);
  map.fitBounds(bounds.pad(0.1));
  return null;
}

export default function SchoolMapClient({ school }: { school: School }) {
  return (
    <MapContainer
      center={[school.lat, school.lng]}
      zoom={16}
      className="h-[300px] w-full rounded-[var(--radius)] z-0"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapBounds school={school} />
      <Marker position={[school.lat, school.lng]} icon={defaultIcon}>
        <Popup>{school.nameEn}</Popup>
      </Marker>
      {school.pickupPoints.map((p, i) => (
        <Marker
          key={`pickup-${i}`}
          position={[p.lat, p.lng]}
          icon={L.divIcon({
            className: "custom-marker",
            html: `<div style="background:#059669;width:12px;height:12px;border-radius:50%;border:2px solid white;box-shadow:0 1px 3px rgba(0,0,0,0.3)"></div>`,
          })}
        >
          <Popup>Pickup: {p.label}</Popup>
        </Marker>
      ))}
      {school.dropoffPoints.map((p, i) => (
        <Marker
          key={`dropoff-${i}`}
          position={[p.lat, p.lng]}
          icon={L.divIcon({
            className: "custom-marker",
            html: `<div style="background:#c9a227;width:12px;height:12px;border-radius:50%;border:2px solid white;box-shadow:0 1px 3px rgba(0,0,0,0.3)"></div>`,
          })}
        >
          <Popup>Drop-off: {p.label}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
