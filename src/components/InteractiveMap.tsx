'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to update map view when location changes
function ChangeView({ center, zoom }: { center: [number, number]; zoom: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, zoom);
    }, [center, zoom, map]);
    return null;
}

export default function InteractiveMap({
    latitude = 21.8853,
    longitude = -102.2916,
    locationName = 'Aguascalientes'
}: {
    latitude?: number;
    longitude?: number;
    locationName?: string;
}) {
    const position: [number, number] = [latitude, longitude];

    return (
        <div className="lg:col-span-2 xl:col-span-3 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden group h-full">
            <MapContainer
                center={position}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                className="rounded-2xl z-0"
            >
                <ChangeView center={position} zoom={13} />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                    <Popup>
                        <div className="text-center">
                            <p className="font-bold text-slate-900">{locationName}</p>
                            <p className="text-xs text-slate-600">
                                {latitude.toFixed(4)}°, {longitude.toFixed(4)}°
                            </p>
                        </div>
                    </Popup>
                </Marker>
            </MapContainer>

            {/* Map Controls Floating */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                <button
                    className="glass-panel size-10 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-700/90 shadow-lg transition-all"
                    title="Layers"
                >
                    <span className="material-symbols-outlined">layers</span>
                </button>
            </div>

            {/* Bottom Legend */}
            <div className="absolute bottom-4 left-4 glass-panel px-4 py-2 rounded-xl flex items-center gap-4 shadow-lg z-10">
                <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-primary"></span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Urban</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-accent"></span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Rural</span>
                </div>
            </div>
        </div>
    );
}
