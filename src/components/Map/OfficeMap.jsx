import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Исправление иконки для Leaflet (стандартная проблема с путями)
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

const OfficeMap = () => {
  const officePosition = [51.505, -0.09]; // Замените на ваши координаты
  const metroPosition = [51.51, -0.1];
  const route = [metroPosition, officePosition];

  return (
    <MapContainer center={officePosition} zoom={13} style={{ height: '400px', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      
      {/* Маркер офиса */}
      <Marker position={officePosition}>
        <Popup>Офис Wanderlust: ул. Туристическая, 1. Работаем с 10:00 до 20:00.</Popup>
      </Marker>

      {/* Маркер метро */}
      <Marker position={metroPosition}>
        <Popup>Ближайшая станция метро</Popup>
      </Marker>

      {/* Маршрут */}
      <Polyline positions={route} color="blue" />
    </MapContainer>
  );
};

export default OfficeMap;