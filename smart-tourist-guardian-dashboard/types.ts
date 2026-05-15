
export interface Tourist {
  id: string;
  name: string;
  nationality: string;
  digitalId: string; // Blockchain ID
  location: {
    lat: number;
    lng: number;
  };
  safetyScore: number; // 0-100
  status: 'Safe' | 'Warning' | 'Danger';
  itinerary: ItineraryItem[];
  lastSeen: string;
}

export interface ItineraryItem {
  day: number;
  plan: string;
  location: string;
}

export interface SosAlert {
  id: string;
  touristId: string;
  touristName: string;
  location: {
    lat: number;
    lng: number;
  };
  timestamp: string;
  type: 'Manual SOS' | 'Voice SOS' | 'Anomaly Detected';
  status: 'Active' | 'Resolved';
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number; // e.g., crime rate or tourist density
}

export interface GeoZone {
    id: string;
    name: string;
    type: 'Restricted' | 'High-Crime' | 'Safe-Zone';
    coordinates: { lat: number, lng: number }[]; // for polygon
}
