
import React, { useState } from 'react';
import { MOCK_TOURISTS, MOCK_ZONES, CRIME_HEATMAP_DATA, DENSITY_HEATMAP_DATA } from '../constants';
import { Tourist, GeoZone, HeatmapPoint } from '../types';

type HeatmapType = 'none' | 'crime' | 'density';

const TouristMarker: React.FC<{ tourist: Tourist, mapDimensions: {w: number, h: number} }> = ({ tourist, mapDimensions }) => {
    // These are approximate conversions for Delhi map area
    const mapLatStart = 28.72, mapLatEnd = 28.48;
    const mapLngStart = 77.10, mapLngEnd = 77.35;
    
    const top = ((mapLatStart - tourist.location.lat) / (mapLatStart - mapLatEnd)) * mapDimensions.h;
    const left = ((tourist.location.lng - mapLngStart) / (mapLngEnd - mapLngStart)) * mapDimensions.w;

    const color = tourist.status === 'Safe' ? 'bg-green-500' : tourist.status === 'Warning' ? 'bg-yellow-500' : 'bg-red-500';

    return (
        <div 
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg group cursor-pointer`}
            style={{ top: `${top}px`, left: `${left}px` }}
        >
             <div className={`w-4 h-4 rounded-full ${color} transition-transform group-hover:scale-125`}></div>
             <div className="absolute bottom-full mb-2 w-48 bg-white p-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <p className="font-bold text-sm">{tourist.name}</p>
                <p className="text-xs text-gray-600">Score: {tourist.safetyScore}</p>
                <p className="text-xs text-gray-600">Status: {tourist.status}</p>
             </div>
        </div>
    );
};

const HeatmapOverlay: React.FC<{ data: HeatmapPoint[], mapDimensions: {w: number, h: number}, color: string }> = ({ data, mapDimensions, color }) => {
    const mapLatStart = 28.72, mapLatEnd = 28.48;
    const mapLngStart = 77.10, mapLngEnd = 77.35;

    return (
        <>
            {data.map((point, i) => {
                const top = ((mapLatStart - point.lat) / (mapLatStart - mapLatEnd)) * mapDimensions.h;
                const left = ((point.lng - mapLngStart) / (mapLngEnd - mapLngStart)) * mapDimensions.w;
                return (
                    <div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            top: `${top}px`,
                            left: `${left}px`,
                            width: `${point.intensity * 50}px`,
                            height: `${point.intensity * 50}px`,
                            backgroundColor: color,
                            transform: 'translate(-50%, -50%)',
                        }}
                    ></div>
                );
            })}
        </>
    );
};


const MapView: React.FC = () => {
    const [heatmap, setHeatmap] = useState<HeatmapType>('none');
    const mapDimensions = { w: 800, h: 600 }; // The intrinsic size of our map image

    return (
        <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-700">Live Tourist Map</h3>
                <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">Heatmap:</span>
                    <select value={heatmap} onChange={e => setHeatmap(e.target.value as HeatmapType)} className="p-2 border rounded-md text-sm">
                        <option value="none">None</option>
                        <option value="crime">Crime</option>
                        <option value="density">Tourist Density</option>
                    </select>
                </div>
            </div>
            <div className="relative w-full overflow-hidden" style={{ paddingTop: `${(mapDimensions.h / mapDimensions.w) * 100}%` }}>
                <div className="absolute top-0 left-0 w-full h-full">
                    <img src="https://i.imgur.com/7b1b1Yq.png" alt="Map of Delhi" className="w-full h-full object-cover" />
                     <div className="absolute top-0 left-0 w-full h-full">
                        {heatmap === 'crime' && <HeatmapOverlay data={CRIME_HEATMAP_DATA} mapDimensions={mapDimensions} color="rgba(239, 68, 68, 0.3)" />}
                        {heatmap === 'density' && <HeatmapOverlay data={DENSITY_HEATMAP_DATA} mapDimensions={mapDimensions} color="rgba(59, 130, 246, 0.3)" />}
                        {MOCK_TOURISTS.map(tourist => (
                            <TouristMarker key={tourist.id} tourist={tourist} mapDimensions={mapDimensions} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MapView;
