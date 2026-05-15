
import { Tourist, SosAlert, HeatmapPoint, GeoZone } from './types';

export const MOCK_TOURISTS: Tourist[] = [
  { id: 'T001', name: 'Alice Johnson', nationality: 'USA', digitalId: '0x123...abc', location: { lat: 28.6139, lng: 77.2090 }, safetyScore: 95, status: 'Safe', itinerary: [{day: 1, plan: 'Visit India Gate', location: 'India Gate, New Delhi'}], lastSeen: '2 minutes ago' },
  { id: 'T002', name: 'Bob Williams', nationality: 'UK', digitalId: '0x456...def', location: { lat: 28.6562, lng: 77.2410 }, safetyScore: 75, status: 'Warning', itinerary: [{day: 2, plan: 'Explore Chandni Chowk', location: 'Chandni Chowk, Delhi'}], lastSeen: '15 minutes ago' },
  { id: 'T003', name: 'Charlie Brown', nationality: 'Canada', digitalId: '0x789...ghi', location: { lat: 28.5245, lng: 77.1855 }, safetyScore: 45, status: 'Danger', itinerary: [{day: 1, plan: 'Qutub Minar sightseeing', location: 'Qutub Minar, New Delhi'}], lastSeen: '1 hour ago' },
  { id: 'T004', name: 'Diana Miller', nationality: 'Australia', digitalId: '0xabc...123', location: { lat: 28.6304, lng: 77.2177 }, safetyScore: 98, status: 'Safe', itinerary: [{day: 3, plan: 'Shopping at Connaught Place', location: 'Connaught Place, New Delhi'}], lastSeen: '5 minutes ago' },
  { id: 'T005', name: 'Ethan Garcia', nationality: 'Spain', digitalId: '0xdef...456', location: { lat: 28.5562, lng: 77.2423 }, safetyScore: 88, status: 'Safe', itinerary: [{day: 2, plan: 'Visit Lotus Temple', location: 'Lotus Temple, New Delhi'}], lastSeen: '10 minutes ago' },
];

export const MOCK_ALERTS: SosAlert[] = [
  { id: 'A01', touristId: 'T003', touristName: 'Charlie Brown', location: { lat: 28.5245, lng: 77.1855 }, timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(), type: 'Anomaly Detected', status: 'Active' },
  { id: 'A02', touristId: 'T002', touristName: 'Bob Williams', location: { lat: 28.6570, lng: 77.2420 }, timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), type: 'Manual SOS', status: 'Active' },
  { id: 'A03', touristId: 'T001', touristName: 'Alice Johnson', location: { lat: 28.6129, lng: 77.2295 }, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), type: 'Voice SOS', status: 'Resolved' },
];

export const CRIME_HEATMAP_DATA: HeatmapPoint[] = Array.from({ length: 50 }, () => ({
  lat: 28.5 + Math.random() * 0.2,
  lng: 77.1 + Math.random() * 0.25,
  intensity: Math.random(),
}));

export const DENSITY_HEATMAP_DATA: HeatmapPoint[] = Array.from({ length: 80 }, () => ({
  lat: 28.5 + Math.random() * 0.2,
  lng: 77.1 + Math.random() * 0.25,
  intensity: Math.random(),
}));


export const MOCK_ZONES: GeoZone[] = [
    {
        id: 'Z01',
        name: 'Restricted Military Zone',
        type: 'Restricted',
        coordinates: [{lat: 28.68, lng: 77.15}, {lat: 28.70, lng: 77.18}, {lat: 28.67, lng: 77.20}],
    },
    {
        id: 'Z02',
        name: 'Known Pickpocket Area',
        type: 'High-Crime',
        coordinates: [{lat: 28.65, lng: 77.24}, {lat: 28.66, lng: 77.25}, {lat: 28.64, lng: 77.26}],
    },
    {
        id: 'Z03',
        name: 'Tourist Help Center Zone',
        type: 'Safe-Zone',
        coordinates: [{lat: 28.61, lng: 77.21}, {lat: 28.62, lng: 77.22}, {lat: 28.60, lng: 77.23}],
    }
];
